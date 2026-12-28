# For MCP directories that build the server (Glama): the stdio bridge, no dependencies.
# Without MCPFORLAW_API_KEY it answers initialize and tools/list; tool calls need the key.
FROM node:22-alpine
WORKDIR /app
COPY package.json tools.json ./
COPY bin ./bin
COPY src ./src
ENTRYPOINT ["node", "bin/mcpforlaw.js", "mcp"]
