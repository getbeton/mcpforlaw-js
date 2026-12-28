import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable, Writable } from "node:stream";
import { McpForLaw, McpForLawError, TOOL_NAMES, keyFile, saveKey } from "../src/index.js";
import { forward, runBridge } from "../src/bridge.js";
import { main } from "../bin/mcpforlaw.js";

const TOOLS = JSON.parse(readFileSync(new URL("../tools.json", import.meta.url), "utf8")).tools;
let srv, url, calls, plan;

before(async () => {
  srv = createServer(async (req, res) => {
    let raw = "";
    for await (const c of req) raw += c;
    const body = raw ? JSON.parse(raw) : undefined;
    calls.push({ method: req.method, path: req.url, body, auth: req.headers.authorization, ua: req.headers["user-agent"], sid: req.headers["mcp-session-id"] });
    const q = plan[req.url] || [[200, { ok: true }]];
    const [status, out, headers = {}] = q.length > 1 ? q.shift() : q[0];
    res.writeHead(status, { "Content-Type": "application/json", ...headers });
    res.end(typeof out === "string" ? out : JSON.stringify(out));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  url = `http://127.0.0.1:${srv.address().port}`;
});
after(() => srv.close());
beforeEach(() => {
  calls = [];
  plan = {};
  process.env.XDG_CONFIG_HOME = mkdtempSync(join(tmpdir(), "mfl-"));
  process.env.MCPFORLAW_BASE_URL = url;
  delete process.env.MCPFORLAW_API_KEY;
});

const camel = (s) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());

test("every tool is a camelCase method that posts its arguments", async () => {
  const law = new McpForLaw({ apiKey: "mfl_test" });
  assert.equal(TOOL_NAMES.length, TOOLS.length);
  for (const t of TOOLS) {
    const args = Object.fromEntries((t.input_schema.required || []).map((p) => [p, "x"]));
    await law[camel(t.name)](args);
    const c = calls.at(-1);
    assert.deepEqual([c.method, c.path, c.body, c.auth], ["POST", `/api/v1/${t.name}`, args, "Bearer mfl_test"]);
    assert.match(c.ua, /^mcpforlaw-js\//);
  }
});

test("undefined and null arguments are left out", async () => {
  await new McpForLaw({ apiKey: "k" }).search({ q: "x", limit: 3, mode: undefined, filters: null });
  assert.deepEqual(calls.at(-1).body, { q: "x", limit: 3 });
});

test("errors carry status, code and nextStep", async () => {
  const law = new McpForLaw({ apiKey: "k" });
  for (const [status, code] of [[400, "bad_arguments"], [402, "paid_plan_required"], [404, "not_found"], [429, "free_limit"], [503, "search_unavailable"]]) {
    plan["/api/v1/search"] = [[status, { error: { code, message: "m", next_step: "pay", checkout_tool: "create_checkout_link" } }]];
    await assert.rejects(law.search({ q: "x" }), (e) => e instanceof McpForLawError && e.status === status && e.code === code && e.nextStep === "pay");
  }
});

test("network error", async () => {
  const law = new McpForLaw({ apiKey: "k", baseUrl: "http://127.0.0.1:9", timeoutMs: 2000 });
  await assert.rejects(law.search({ q: "x" }), (e) => e.status === 0 && e.code === "network_error");
});

test("tools() needs no key; key from env then file", async () => {
  plan["/api/v1/tools"] = [[200, { tools: [{ name: "search" }] }]];
  assert.deepEqual(await new McpForLaw({ apiKey: "k" }).tools(), [{ name: "search" }]);
  assert.equal(calls.at(-1).auth, undefined);
  assert.equal(new McpForLaw().apiKey, null);
  saveKey("mfl_file");
  assert.equal(new McpForLaw().apiKey, "mfl_file");
  process.env.MCPFORLAW_API_KEY = "mfl_env";
  assert.equal(new McpForLaw().apiKey, "mfl_env");
});

test("device login polls until approved and stores the key with mode 600", async () => {
  plan["/api/v1/agent/device"] = [[200, { device_code: "d", user_code: "ABCD-EFGH", verification_uri: "u", verification_uri_complete: "u?c", expires_in: 30, interval: 0 }]];
  plan["/api/v1/agent/device/token"] = [[400, { error: "authorization_pending", error_description: "w" }], [400, { error: "slow_down", error_description: "s" }], [200, { api_key: "mfl_new", token_type: "api_key" }]];
  const seen = [];
  const key = await new McpForLaw().deviceLogin({ onCode: (s) => seen.push(s.user_code) });
  assert.equal(key, "mfl_new");
  assert.deepEqual(seen, ["ABCD-EFGH"]);
  assert.equal(readFileSync(keyFile(), "utf8").trim(), "mfl_new");
  assert.equal(statSync(keyFile()).mode & 0o777, 0o600);
});

test("device login denied", async () => {
  plan["/api/v1/agent/device"] = [[200, { device_code: "d", user_code: "X", verification_uri: "u", verification_uri_complete: "u", expires_in: 30, interval: 0 }]];
  plan["/api/v1/agent/device/token"] = [[400, { error: "access_denied", error_description: "no" }]];
  await assert.rejects(new McpForLaw().deviceLogin(), (e) => e.code === "access_denied");
});

// CLI
async function cli(argv, stdin = "") {
  const out = [], err = [];
  const log = console.log, error = console.error;
  console.log = (...a) => out.push(a.join(" "));
  console.error = (...a) => err.push(a.join(" "));
  try {
    const code = await main(argv, { stdin: Readable.from([stdin]) });
    return { code, out: out.join("\n"), err: err.join("\n") };
  } finally {
    console.log = log;
    console.error = error;
  }
}

test("cli: no key -> 2", async () => {
  const r = await cli(["search", "x"]);
  assert.equal(r.code, 2);
  assert.match(r.err, /mcpforlaw login/);
});

test("cli: search prints hits and sends filters", async () => {
  process.env.MCPFORLAW_API_KEY = "k";
  plan["/api/v1/search"] = [[200, { total: 1, offset: 0, hits: [{ citation: "8 Del. C. § 141", title: "Board", doc_type: "statute", jurisdiction: "us-delaware", url_path: "/a/" }] }]];
  const r = await cli(["search", "board", "-j", "us-delaware", "-t", "statute", "-n", "3"]);
  assert.equal(r.code, 0);
  assert.match(r.out, /8 Del\. C\. § 141/);
  assert.match(r.out, /https:\/\/mcpforlaw\.com\/a\//);
  assert.deepEqual(calls.at(-1).body, { q: "board", filters: { jurisdiction: ["us-delaware"], type: ["statute"] }, limit: 3 });
});

test("cli: verify from stdin prints one line per citation", async () => {
  process.env.MCPFORLAW_API_KEY = "k";
  plan["/api/v1/verify_citations"] = [[200, { found: 1, not_found: 1, wrong: 0, citations: [
    { text: "8 Del. C. § 141(a)", verdict: "found", document: { citation: "8 Del. C. § 141" } },
    { text: "999 F.3d 99999", verdict: "not_found", document: null }] }]];
  const r = await cli(["verify", "-"], "See 8 Del. C. § 141(a).");
  assert.deepEqual(calls.at(-1).body, { text: "See 8 Del. C. § 141(a)." });
  assert.match(r.out, /ok {5}8 Del\. C\. § 141\(a\) {2}-> {2}8 Del\. C\. § 141/);
  assert.match(r.out, /1 found, 1 not found, 0 wrong/);
});

test("cli: exit codes", async () => {
  process.env.MCPFORLAW_API_KEY = "k";
  assert.equal((await cli(["call", "get_section", "nope"])).code, 2);
  assert.equal((await cli(["call", "get_section", "[1]"])).code, 2);
  assert.equal((await cli(["call", "get_section", '{"citation":"x"}'])).code, 0);
  assert.equal((await cli(["search", "x", "-n", "zero"])).code, 2);
  assert.equal((await cli(["nope"])).code, 2);
  plan["/api/v1/search"] = [[429, { error: { code: "free_limit", message: "m", next_step: "upgrade" } }]];
  const r = await cli(["search", "x"]);
  assert.equal(r.code, 2);
  assert.match(r.err, /next step: upgrade/);
  plan["/api/v1/search"] = [[503, { error: { code: "search_unavailable", message: "m" } }]];
  assert.equal((await cli(["search", "x"])).code, 1);
});

// Bridge
test("bridge: forwards in order, keeps the session id, drops notifications, reads SSE", async () => {
  plan["/api/mcp"] = [
    [200, { jsonrpc: "2.0", id: 1, result: { protocolVersion: "2025-06-18", serverInfo: { name: "mcpforlaw" } } }, { "Mcp-Session-Id": "s1" }],
    [202, ""],
    [200, 'event: message\ndata: {"jsonrpc":"2.0","id":2,"result":{"tools":[]}}\n\n', { "Content-Type": "text/event-stream" }],
  ];
  const lines = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/list" },
  ].map((m) => JSON.stringify(m)).join("\n") + "\n";
  const out = [];
  const output = new Writable({ write(c, _e, cb) { out.push(...c.toString().split("\n").filter(Boolean)); cb(); } });
  await runBridge({ input: Readable.from([lines]), output, client: new McpForLaw({ apiKey: "mfl_k" }) });
  assert.deepEqual(out.map((l) => JSON.parse(l).id), [1, 2]);
  const mcp = calls.filter((c) => c.path === "/api/mcp");
  assert.equal(mcp.length, 3);
  assert.equal(mcp[0].auth, "Bearer mfl_k");
  assert.equal(mcp[2].sid, "s1");
});

test("bridge: a 401 on a tool call gets the request id and a sign-in hint; initialize and tools/list answer locally", async () => {
  const e401 = [401, { jsonrpc: "2.0", id: null, error: { code: -32000, message: "invalid access token" } }];
  plan["/api/mcp"] = [e401, e401, e401, e401];
  const opts = { url: `${url}/api/mcp`, apiKey: "mfl_dummy_placeholder_key_1234567890", session: {} };
  const init = await forward({ jsonrpc: "2.0", id: 0, method: "initialize", params: {} }, opts);
  assert.equal(init[0].result.serverInfo.name, "mcpforlaw");
  assert.deepEqual(await forward({ jsonrpc: "2.0", method: "notifications/initialized" }, opts), []);
  const list = await forward({ jsonrpc: "2.0", id: 1, method: "tools/list" }, opts);
  assert.ok(list[0].result.tools.length >= 20);
  const r = await forward({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "search", arguments: {} } }, opts);
  assert.equal(r[0].id, 7);
  assert.match(r[0].error.message, /mcpforlaw login/);
});

test("bridge: bad JSON line -> parse error", async () => {
  const out = [];
  const output = new Writable({ write(c, _e, cb) { out.push(c.toString()); cb(); } });
  await runBridge({ input: Readable.from(["not json\n"]), output, client: new McpForLaw({ apiKey: "k" }) });
  assert.equal(JSON.parse(out[0]).error.code, -32700);
});

test("bridge without a key: initialize and tools/list from tools.json, no network; a tool call asks for the key", async () => {
  const before = calls.length;
  const s = {};
  const init = await forward({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }, { url: `${url}/api/mcp`, apiKey: null, session: s });
  assert.equal(init[0].result.serverInfo.name, "mcpforlaw");
  assert.deepEqual(await forward({ jsonrpc: "2.0", method: "notifications/initialized" }, { url: `${url}/api/mcp`, apiKey: null, session: s }), []);
  const list = await forward({ jsonrpc: "2.0", id: 2, method: "tools/list" }, { url: `${url}/api/mcp`, apiKey: null, session: s });
  const tools = list[0].result.tools;
  assert.ok(tools.length >= 20);
  for (const t of tools) assert.ok(t.inputSchema && typeof t.annotations.readOnlyHint === "boolean", t.name);
  assert.equal(tools.find((t) => t.name === "delete_list").annotations.destructiveHint, true);
  assert.equal(tools.find((t) => t.name === "search").annotations.readOnlyHint, true);
  const call = await forward({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "search", arguments: { q: "x" } } }, { url: `${url}/api/mcp`, apiKey: null, session: s });
  assert.match(call[0].error.message, /MCPFORLAW_API_KEY/);
  const ph = await forward({ jsonrpc: "2.0", id: 5, method: "tools/list" }, { url: `${url}/api/mcp`, apiKey: "your-api-key", session: s });
  assert.ok(ph[0].result.tools.length >= 20); // a placeholder key is no key
  const res = await forward({ jsonrpc: "2.0", id: 4, method: "resources/list" }, { url: `${url}/api/mcp`, apiKey: null, session: s });
  assert.equal(res[0].error.code, -32601);
  assert.equal(calls.length, before);
});
