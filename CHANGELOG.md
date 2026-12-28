# Changelog

## 0.1.3 (2026-12-28)

- Bridge: when the server rejects the key (401), initialize and tools/list answer from tools.json; a tool call still returns the 401 error. Glama's build test uses a placeholder key that starts with mfl_.

## 0.1.2 (2026-12-28)

- Bridge: a key that does not start with mfl_ (a placeholder in a directory build test) counts as no key, so initialize and tools/list still answer.

## 0.1.1 (2026-12-28)

- Bridge: without a key it answers initialize and tools/list from tools.json (tool annotations included), so MCP directories and new users can list the tools before sign-in. Tool calls still need the key.
- glama.json (maintainer) and a Dockerfile for directories that build the server.

## 0.1.0 (2026-12-16)

- First release: `McpForLaw` client with one camelCase method per tool of `GET /api/v1/tools` (27 tools), `call()` for any tool, `McpForLawError`, TypeScript types generated from the tool schemas.
- Device-flow sign-in with a mode-600 key file.
- CLI: `login`, `search`, `cite`, `verify`, `text`, `call`, `tools`, `mcp`.
- `mcpforlaw mcp`: stdio bridge to the remote MCP server.
