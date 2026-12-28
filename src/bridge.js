// stdio MCP bridge: an MCP client that speaks only stdio (one JSON-RPC message per line) gets the remote
// MCP server https://app.mcpforlaw.com/api/mcp (Streamable HTTP, stateless, JSON answers).
//   mcpforlaw mcp          (key: MCPFORLAW_API_KEY or ~/.config/mcpforlaw/key)
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { McpForLaw, VERSION } from "./index.js";

// Without a key, the bridge answers initialize and tools/list itself from tools.json, so a directory (Glama, Smithery)
// or a new user can list the tools before sign-in. A tool call still needs the key. The REST tool list has no
// destructive flag; these are the tools that delete or overwrite (the remote server's annotations).
const DESTRUCTIVE = new Set(["delete_list", "remove_list_items", "delete_saved_search", "update_list", "update_saved_search"]);
const NO_KEY = "No API key. Run `mcpforlaw login` or set MCPFORLAW_API_KEY (free account: https://app.mcpforlaw.com/sign-in).";

export function localTools() {
  const { tools } = JSON.parse(readFileSync(new URL("../tools.json", import.meta.url), "utf8"));
  return tools.map((t) => ({
    name: t.name,
    title: t.title,
    description: t.description,
    inputSchema: t.input_schema,
    annotations: { title: t.title, readOnlyHint: Boolean(t.read_only), destructiveHint: DESTRUCTIVE.has(t.name), openWorldHint: false },
  }));
}

/** The answer of the bridge itself when there is no key, or null to forward the message. */
export function answerWithoutKey(message) {
  if (!("id" in message)) return []; // a notification
  const ok = (result) => [{ jsonrpc: "2.0", id: message.id, result }];
  if (message.method === "initialize") {
    return ok({
      protocolVersion: message.params?.protocolVersion || "2025-06-18",
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: "mcpforlaw", version: VERSION },
      instructions: `US law for AI agents: statutes, regulations, court rules, court opinions and agency documents, with citations. ${NO_KEY}`,
    });
  }
  if (message.method === "tools/list") return ok({ tools: localTools() });
  if (message.method === "ping") return ok({});
  // Only a tool call needs the key; any other method (resources/list, prompts/list, ...) is not on this server.
  if (message.method !== "tools/call") return [{ jsonrpc: "2.0", id: message.id, error: { code: -32601, message: `Method not found: ${message.method}` } }];
  return [{ jsonrpc: "2.0", id: message.id, error: { code: -32001, message: NO_KEY } }];
}

/** Forward one JSON-RPC message; returns the answer messages (none for a notification). */
export async function forward(message, { url, apiKey, fetchImpl = globalThis.fetch, session }) {
  // A key that is not an MCP for Law key ("mfl_...") counts as no key: a directory build test sets a placeholder.
  if (!apiKey || !String(apiKey).startsWith("mfl_")) return answerWithoutKey(message);
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `mcpforlaw-js-bridge/${VERSION}`,
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  if (session.id) headers["Mcp-Session-Id"] = session.id;
  if (session.protocol) headers["MCP-Protocol-Version"] = session.protocol;
  const r = await fetchImpl(url, { method: "POST", headers, body: JSON.stringify(message) });
  const sid = r.headers.get("mcp-session-id");
  if (sid) session.id = sid;
  if (message.method === "initialize") session.init = true;
  // A rejected key (expired, revoked, a directory's placeholder): the tool list is public, so answer it here.
  // A tool call still gets the 401 error with the sign-in hint.
  if (r.status === 401 && ["initialize", "tools/list", "ping"].includes(message.method)) return answerWithoutKey(message);
  if (!r.ok && !("id" in message)) return []; // a notification gets no answer, not even an error
  const text = await r.text();
  if (r.status === 202 || !text.trim()) return [];
  if ((r.headers.get("content-type") || "").includes("text/event-stream")) {
    return text.split(/\r?\n\r?\n/).flatMap((ev) => {
      const data = ev.split(/\r?\n/).filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trimStart()).join("\n");
      return data ? [JSON.parse(data)] : [];
    });
  }
  let out;
  try {
    out = JSON.parse(text);
  } catch {
    out = null;
  }
  // An HTTP-level JSON-RPC error has no request id (id null): give it the id of the request, or the client waits forever.
  if (out && out.jsonrpc && out.id === null && "id" in message) {
    out.id = message.id;
    if (r.status === 401 && out.error) out.error.message += ". Run `mcpforlaw login` or set MCPFORLAW_API_KEY.";
  }
  if (!r.ok && !(out && out.jsonrpc)) {
    const msg = r.status === 401 ? "No valid API key. Run `mcpforlaw login` or set MCPFORLAW_API_KEY." : `HTTP ${r.status} from ${url}`;
    return "id" in message ? [{ jsonrpc: "2.0", id: message.id, error: { code: -32001, message: msg } }] : [];
  }
  if (message.method === "initialize" && out?.result?.protocolVersion) session.protocol = out.result.protocolVersion;
  return Array.isArray(out) ? out : [out];
}

export async function runBridge({ input = process.stdin, output = process.stdout, client = new McpForLaw(), fetchImpl } = {}) {
  const url = `${client.baseUrl}/api/mcp`;
  const session = {};
  const rl = createInterface({ input, crlfDelay: Infinity });
  let chain = Promise.resolve();
  for await (const line of rl) {
    if (!line.trim()) continue;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      output.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
      continue;
    }
    // In order: the MCP client expects the initialize answer before the next answers.
    chain = chain.then(async () => {
      try {
        for (const m of await forward(msg, { url, apiKey: client.apiKey, fetchImpl: fetchImpl || client.fetch, session })) output.write(JSON.stringify(m) + "\n");
      } catch (e) {
        if ("id" in msg) output.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id, error: { code: -32002, message: `Bridge: ${e.message}` } }) + "\n");
      }
    });
  }
  await chain;
}
