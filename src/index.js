// MCP for Law: JavaScript client for the mcpforlaw.com API (US law for AI agents). No dependencies.
//   import { McpForLaw } from "mcpforlaw";
//   const law = new McpForLaw();   // key from MCPFORLAW_API_KEY or ~/.config/mcpforlaw/key
//   await law.search({ q: '"business judgment rule"', filters: { jurisdiction: ["us-delaware"] }, limit: 3 });
// Not legal advice: the API finds and reads public legal documents.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { addToolMethods, TOOL_NAMES } from "./methods.js";

export const VERSION = "0.1.2";
export { TOOL_NAMES };
export const DEFAULT_BASE_URL = "https://app.mcpforlaw.com";

/** The key file of `mcpforlaw login`: $XDG_CONFIG_HOME/mcpforlaw/key (default ~/.config/mcpforlaw/key). */
export function keyFile() {
  return join(process.env.XDG_CONFIG_HOME || join(homedir(), ".config"), "mcpforlaw", "key");
}

/** MCPFORLAW_API_KEY, else the key file, else null. */
export function storedKey() {
  const env = (process.env.MCPFORLAW_API_KEY || "").trim();
  if (env) return env;
  try {
    return readFileSync(keyFile(), "utf8").trim() || null;
  } catch {
    return null;
  }
}

/** Write the key file with mode 600 (the folder with mode 700). */
export function saveKey(key) {
  const f = keyFile();
  mkdirSync(dirname(f), { recursive: true, mode: 0o700 });
  chmodSync(dirname(f), 0o700);
  writeFileSync(f, key + "\n", { mode: 0o600 });
  chmodSync(f, 0o600);
  return f;
}

export class McpForLawError extends Error {
  constructor(status, code, message, body = {}) {
    super(status ? `${code} (${status}): ${message}` : `${code}: ${message}`);
    this.name = "McpForLawError";
    this.status = status;
    this.code = code;
    this.body = body;
    const err = body && typeof body.error === "object" && body.error ? body.error : {};
    this.nextStep = err.next_step;
    this.checkoutTool = err.checkout_tool;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class McpForLaw {
  constructor(options = {}) {
    this.apiKey = options.apiKey !== undefined ? options.apiKey : storedKey();
    this.baseUrl = (options.baseUrl || process.env.MCPFORLAW_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs ?? 60000;
    this.fetch = options.fetch || globalThis.fetch;
    this.userAgent = options.userAgent || `mcpforlaw-js/${VERSION}`;
  }

  async request(method, path, body, auth = true) {
    const headers = { Accept: "application/json", "User-Agent": this.userAgent };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (auth && this.apiKey) headers.Authorization = `Bearer ${this.apiKey}`;
    let r;
    try {
      r = await this.fetch(this.baseUrl + path, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (e) {
      throw new McpForLawError(0, "network_error", e?.cause?.message || e?.message || String(e));
    }
    const text = await r.text();
    let parsed = {};
    try {
      parsed = text ? JSON.parse(text) : {};
    } catch {
      parsed = { raw: text.slice(0, 500) };
    }
    if (r.ok) return parsed;
    const err = parsed?.error;
    if (err && typeof err === "object") throw new McpForLawError(r.status, String(err.code || "error"), String(err.message || ""), parsed);
    if (typeof err === "string") throw new McpForLawError(r.status, err, String(parsed.error_description || ""), parsed);
    throw new McpForLawError(r.status, "http_error", `HTTP ${r.status}`, parsed);
  }

  /** Call one tool by name. Arguments with the value undefined or null are left out. */
  call(tool, args = {}) {
    const body = Object.fromEntries(Object.entries(args || {}).filter(([, v]) => v !== undefined && v !== null));
    return this.request("POST", `/api/v1/${tool}`, body);
  }

  /** GET /api/v1/tools: every tool with its JSON Schema (no key needed). */
  async tools() {
    return (await this.request("GET", "/api/v1/tools", undefined, false)).tools;
  }

  deviceStart(clientName = "mcpforlaw-js") {
    return this.request("POST", "/api/v1/agent/device", { client_name: clientName }, false);
  }

  devicePoll(deviceCode) {
    return this.request("POST", "/api/v1/agent/device/token", { device_code: deviceCode }, false);
  }

  /** Run the whole device flow and return the key. */
  async deviceLogin({ clientName = "mcpforlaw-js", onCode, save = true } = {}) {
    const start = await this.deviceStart(clientName);
    if (onCode) onCode(start);
    let interval = Number(start.interval ?? 5) * 1000;
    const deadline = Date.now() + Number(start.expires_in ?? 900) * 1000;
    while (Date.now() < deadline) {
      await sleep(interval);
      try {
        const { api_key: key } = await this.devicePoll(start.device_code);
        this.apiKey = key;
        if (save) saveKey(key);
        return key;
      } catch (e) {
        if (e.code === "authorization_pending") continue;
        if (e.code === "slow_down") { interval += 2000; continue; }
        throw e;
      }
    }
    throw new McpForLawError(400, "expired_token", "The code expired. Start again.");
  }
}

addToolMethods(McpForLaw);
export default McpForLaw;
