#!/usr/bin/env node
// mcpforlaw: search and read US law from the terminal, or run the stdio MCP bridge. Not legal advice.
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { McpForLaw, McpForLawError, VERSION, keyFile } from "../src/index.js";
import { runBridge } from "../src/bridge.js";

const HELP = `mcpforlaw ${VERSION}: MCP for Law from the terminal (US statutes, regulations, court rules, opinions).

Usage:
  mcpforlaw login                              sign in with the device flow; stores the key (mode 600)
  mcpforlaw search <q> [-j us-delaware] [-t opinion] [-n 10] [--mode phrase]
  mcpforlaw cite "<citation>"                  resolve a citation, e.g. "8 Del. C. § 141"
  mcpforlaw verify <file | ->                  check every citation in a text
  mcpforlaw text <id>                          read a document
  mcpforlaw call <tool> '<json>'               call any tool
  mcpforlaw tools                              list the tools
  mcpforlaw mcp                                stdio MCP server (bridge to app.mcpforlaw.com/api/mcp)

Options: --json (raw answer), -h, -v. Key: MCPFORLAW_API_KEY or \`mcpforlaw login\`.
Exit codes: 0 ok, 1 network or server error, 2 bad input or an API refusal.`;

function show(obj, json) {
  if (json || !obj || typeof obj !== "object") return console.log(JSON.stringify(obj, null, 2));
  if (Array.isArray(obj.citations)) {
    const mark = { found: "ok", not_found: "miss", wrong: "WRONG" };
    for (const c of obj.citations) {
      let line = `${(mark[c.verdict] || c.verdict || "?").padEnd(6)} ${c.text}`;
      if (c.document?.citation && c.verdict !== "not_found") line += `  ->  ${c.document.citation}`;
      if (c.expected) line += `  (expected: ${typeof c.expected === "string" ? c.expected : JSON.stringify(c.expected)})`;
      console.log(line);
    }
    return console.log(`\n${obj.found ?? 0} found, ${obj.not_found ?? 0} not found, ${obj.wrong ?? 0} wrong`);
  }
  const hits = obj.hits ?? obj.matches;
  if (Array.isArray(hits)) {
    if ("total" in obj) console.log(`${obj.total} results`);
    hits.forEach((h, i) => {
      console.log(`${String(i + 1 + Number(obj.offset || 0)).padStart(3)}. ${h.citation || h.title}`);
      if (h.citation && h.title && h.title !== h.citation) console.log(`     ${h.title.slice(0, 110)}`);
      const meta = [h.doc_type, h.jurisdiction, h.published_at].filter(Boolean).join(" · ");
      if (meta) console.log(`     ${meta}`);
      if (h.url_path) console.log(`     https://mcpforlaw.com${h.url_path}`);
    });
    if (obj.plan_note) console.log(`\n${obj.plan_note}`);
    return;
  }
  console.log(JSON.stringify(obj, null, 2));
}

export async function main(argv = process.argv.slice(2), io = { stdin: process.stdin }) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv, allowPositionals: true, strict: true,
      options: {
        json: { type: "boolean" }, help: { type: "boolean", short: "h" }, version: { type: "boolean", short: "v" },
        jurisdiction: { type: "string", short: "j", multiple: true }, type: { type: "string", short: "t", multiple: true },
        limit: { type: "string", short: "n" }, mode: { type: "string" },
      },
    });
  } catch (e) {
    console.error(`mcpforlaw: ${e.message}`);
    return 2;
  }
  const { values: o, positionals: [cmd, ...rest] } = parsed;
  if (o.version) { console.log(`mcpforlaw ${VERSION}`); return 0; }
  if (o.help || !cmd) { console.log(HELP); return cmd ? 0 : 2; }
  const law = new McpForLaw();
  try {
    if (cmd === "mcp") { await runBridge({ client: law }); return 0; }
    if (cmd === "login") {
      await law.deviceLogin({ onCode: (s) => console.error(`Open ${s.verification_uri_complete}\nand approve the code ${s.user_code} (it expires in ${Math.round(s.expires_in / 60)} minutes).`) });
      console.error(`Signed in. The key is in ${keyFile()} (mode 600).`);
      return 0;
    }
    if (cmd === "tools") {
      const tools = await law.tools();
      if (o.json) show(tools, true); else for (const t of tools) console.log(`${t.name.padEnd(24)} ${t.title || ""}`);
      return 0;
    }
    if (!law.apiKey) { console.error("No API key. Run `mcpforlaw login`, or set MCPFORLAW_API_KEY."); return 2; }
    let out;
    if (cmd === "search") {
      if (!rest[0]) { console.error("search: give a query"); return 2; }
      const filters = {};
      if (o.jurisdiction) filters.jurisdiction = o.jurisdiction;
      if (o.type) filters.type = o.type;
      if (o.mode && !["keyword", "phrase", "fuzzy"].includes(o.mode)) { console.error("--mode: keyword, phrase or fuzzy"); return 2; }
      const limit = Number(o.limit ?? 10);
      if (!Number.isInteger(limit) || limit < 1) { console.error("-n: a positive whole number"); return 2; }
      out = await law.search({ q: rest.join(" "), mode: o.mode, filters: Object.keys(filters).length ? filters : undefined, limit });
    } else if (cmd === "cite") {
      out = await law.resolveCitation({ citation: rest.join(" ") });
    } else if (cmd === "verify") {
      if (!rest[0]) { console.error("verify: give a file or -"); return 2; }
      const text = rest[0] === "-" ? await readAll(io.stdin) : readFileSync(rest[0], "utf8");
      out = await law.verifyCitations({ text });
    } else if (cmd === "text") {
      out = await law.getText({ id: rest[0] });
    } else if (cmd === "call") {
      let args;
      try { args = JSON.parse(rest[1] ?? "{}"); } catch (e) { console.error(`args: not JSON (${e.message})`); return 2; }
      if (!args || typeof args !== "object" || Array.isArray(args)) { console.error("args: send a JSON object"); return 2; }
      out = await law.call(rest[0], args);
    } else {
      console.error(`mcpforlaw: unknown command "${cmd}" (mcpforlaw --help)`);
      return 2;
    }
    show(out, o.json);
    return 0;
  } catch (e) {
    if (!(e instanceof McpForLawError)) throw e;
    console.error(`mcpforlaw: ${e.message}`);
    if (e.nextStep) console.error(`next step: ${e.nextStep}`);
    return e.status >= 400 && e.status < 500 ? 2 : 1;
  }
}

async function readAll(stream) {
  let s = "";
  for await (const chunk of stream) s += chunk;
  return s;
}

const isMain = process.argv[1] && import.meta.url === new URL(`file://${(await import("node:fs")).realpathSync(process.argv[1])}`).href;
if (isMain) process.exitCode = await main();
