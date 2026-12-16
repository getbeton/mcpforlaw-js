# Changelog

## 0.1.0 (2026-12-16)

- First release: `McpForLaw` client with one camelCase method per tool of `GET /api/v1/tools` (27 tools), `call()` for any tool, `McpForLawError`, TypeScript types generated from the tool schemas.
- Device-flow sign-in with a mode-600 key file.
- CLI: `login`, `search`, `cite`, `verify`, `text`, `call`, `tools`, `mcp`.
- `mcpforlaw mcp`: stdio bridge to the remote MCP server.
