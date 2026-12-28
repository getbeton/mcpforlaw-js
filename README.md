<p align="center">
  <a href="https://mcpforlaw.com/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js"><img src="https://raw.githubusercontent.com/getbeton/mcpforlaw-js/main/assets/header.png" alt="MCP for Law for JavaScript and TypeScript: US law for AI agents and developers" width="100%"></a>
</p>

<h1 align="center">MCP for Law for JavaScript</h1>

<p align="center">Typed TypeScript client, CLI and stdio MCP bridge for the MCP for Law API: US statutes, regulations, court rules, opinions and SEC documents. No dependencies.</p>

<p align="center">
  <a href="https://mcpforlaw.com/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js"><b>Website</b></a> ·
  <a href="https://mcpforlaw.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js"><b>Docs</b></a> ·
  <a href="https://github.com/getbeton/mcpforlaw-api-reference"><b>API reference</b></a> ·
  <a href="https://mcpforlaw.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js"><b>Pricing</b></a> ·
  <a href="https://github.com/getbeton/mcpforlaw-js/blob/main/AGENTS.md"><b>For AI agents</b></a>
</p>

<p align="center">
  <a href="https://github.com/getbeton/mcpforlaw-js/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="license: MIT"></a>
  <a href="https://github.com/getbeton/mcpforlaw-js/actions/workflows/test.yml"><img src="https://github.com/getbeton/mcpforlaw-js/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <a href="https://www.npmjs.com/package/mcpforlaw"><img src="https://img.shields.io/npm/v/mcpforlaw?color=2563eb&label=npm" alt="npm: mcpforlaw"></a>
  <a href="#install"><img src="https://img.shields.io/badge/node-20%2B-020817" alt="Node 20+"></a>
  <a href="#install"><img src="https://img.shields.io/badge/dependencies-0-020817" alt="no dependencies"></a>
  <a href="https://glama.ai/mcp/servers/getbeton/mcpforlaw-js"><img src="https://glama.ai/mcp/servers/getbeton/mcpforlaw-js/badges/score.svg" alt="getbeton/mcpforlaw-js MCP server"></a>
</p>

<!-- ask-ai:start -->
<p align="center"><sub>Ask AI about this repo</sub></p>
<p align="center">
  <a href="https://claude.ai/new?q=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/Claude-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BQ2xhdWRlPC90aXRsZT48cGF0aCBkPSJNNC43MDkgMTUuOTU1bDQuNzItMi42NDcuMDgtLjIzLS4wOC0uMTI4SDkuMmwtLjc5LS4wNDgtMi42OTgtLjA3My0yLjMzOS0uMDk3LTIuMjY2LS4xMjItLjU3MS0uMTIxTDAgMTEuNzg0bC4wNTUtLjM1Mi40OC0uMzIxLjY4Ni4wNiAxLjUyLjEwMyAyLjI3OC4xNTggMS42NTIuMDk3IDIuNDQ5LjI1NWguMzg5bC4wNTUtLjE1Ny0uMTM0LS4wOTgtLjEwMy0uMDk3LTIuMzU4LTEuNTk2LTIuNTUyLTEuNjg4LTEuMzM2LS45NzItLjcyNC0uNDkxLS4zNjQtLjQ2Mi0uMTU4LTEuMDA4LjY1Ni0uNzIyLjg4MS4wNi4yMjUuMDYxLjg5My42ODYgMS45MDggMS40NzYgMi40OTEgMS44MzMuMzY1LjMwNC4xNDUtLjEwMy4wMTktLjA3My0uMTY0LS4yNzQtMS4zNTUtMi40NDYtMS40NDYtMi40OS0uNjQ0LTEuMDMyLS4xNy0uNjE5YTIuOTcgMi45NyAwIDAxLS4xMDQtLjcyOUw2LjI4My4xMzQgNi42OTYgMGwuOTk2LjEzNC40Mi4zNjQuNjIgMS40MTQgMS4wMDIgMi4yMjkgMS41NTUgMy4wMy40NTYuODk4LjI0My44MzIuMDkxLjI1NWguMTU4VjkuMDFsLjEyOC0xLjcwNi4yMzctMi4wOTUuMjMtMi42OTUuMDgtLjc2LjM3Ni0uOTEuNzQ3LS40OTIuNTg0LjI4LjQ4LjY4NS0uMDY3LjQ0NC0uMjg2IDEuODUxLS41NTkgMi45MDMtLjM2NCAxLjk0MmguMjEybC4yNDMtLjI0Mi45ODUtMS4zMDYgMS42NTItMi4wNjQuNzMtLjgyLjg1LS45MDQuNTQ3LS40MzFoMS4wMzNsLjc2IDEuMTI5LS4zNCAxLjE2Ni0xLjA2NCAxLjM0Ny0uODgxIDEuMTQyLTEuMjY0IDEuNy0uNzkgMS4zNi4wNzMuMTEuMTg4LS4wMiAyLjg1Ni0uNjA2IDEuNTQzLS4yOCAxLjg0MS0uMzE1LjgzMy4zODguMDkxLjM5NS0uMzI4LjgwNy0xLjk2OS40ODYtMi4zMDkuNDYyLTMuNDM5LjgxMy0uMDQyLjAzLjA0OS4wNjEgMS41NDkuMTQ2LjY2Mi4wMzZoMS42MjJsMy4wMi4yMjUuNzkuNTIyLjQ3NC42MzgtLjA3OS40ODUtMS4yMTUuNjItMS42NC0uMzg5LTMuODI5LS45MS0xLjMxMi0uMzI5aC0uMTgydi4xMWwxLjA5MyAxLjA2OCAyLjAwNiAxLjgxIDIuNTA5IDIuMzMuMTI3LjU3OC0uMzIyLjQ1NS0uMzQtLjA0OS0yLjIwNS0xLjY1Ny0uODUxLS43NDctMS45MjYtMS42MmgtLjEyOHYuMTdsLjQ0NC42NDkgMi4zNDUgMy41MjEuMTIyIDEuMDgtLjE3LjM1My0uNjA4LjIxMy0uNjY4LS4xMjItMS4zNzQtMS45MjUtMS40MTUtMi4xNjctMS4xNDMtMS45NDMtLjE0LjA4LS42NzQgNy4yNTQtLjMxNi4zNy0uNzI5LjI4LS42MDctLjQ2MS0uMzIyLS43NDcuMzIyLTEuNDc2LjM4OS0xLjkyNC4zMTUtMS41My4yODYtMS45LjE3LS42MzItLjAxMi0uMDQyLS4xNC4wMTgtMS40MzQgMS45NjctMi4xOCAyLjk0NS0xLjcyNiAxLjg0NS0uNDE0LjE2NC0uNzE3LS4zNy4wNjctLjY2Mi40MDEtLjU4OSAyLjM4OC0zLjAzNiAxLjQ0LTEuODgyLjkzLTEuMDg2LS4wMDYtLjE1OGgtLjA1NUw0LjEzMiAxOC41NmwtMS4xMy4xNDYtLjQ4Ny0uNDU2LjA2MS0uNzQ2LjIzMS0uMjQzIDEuOTA4LTEuMzEyLS4wMDYuMDA2eiI%2BPC9wYXRoPjwvc3ZnPg%3D%3D" alt="Ask Claude about this repo" height="28"></a>
  <a href="https://chatgpt.com/?q=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/ChatGPT-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BT3BlbkFJPC90aXRsZT48cGF0aCBkPSJNOS4yMDUgOC42NTh2LTIuMjZjMC0uMTkuMDcyLS4zMzMuMjM4LS40MjhsNC41NDMtMi42MTZjLjYxOS0uMzU3IDEuMzU2LS41MjMgMi4xMTctLjUyMyAyLjg1NCAwIDQuNjYyIDIuMjEyIDQuNjYyIDQuNTY2IDAgLjE2NyAwIC4zNTctLjAyNC41NDdsLTQuNzEtMi43NTlhLjc5Ny43OTcgMCAwMC0uODU2IDBsLTUuOTcgMy40NzN6bTEwLjYwOSA4LjhWMTIuMDZjMC0uMzMzLS4xNDMtLjU3LS40MjktLjczN2wtNS45Ny0zLjQ3MyAxLjk1LTEuMTE4YS40MzMuNDMzIDAgMDEuNDc2IDBsNC41NDMgMi42MTdjMS4zMDkuNzYgMi4xODkgMi4zNzggMi4xODkgMy45NDggMCAxLjgwOC0xLjA3IDMuNDczLTIuNzYgNC4xNjN6TTcuODAyIDEyLjcwM2wtMS45NS0xLjE0MmMtLjE2Ny0uMDk1LS4yMzktLjIzOC0uMjM5LS40MjhWNS44OTljMC0yLjU0NSAxLjk1LTQuNDcyIDQuNTkxLTQuNDcyIDEgMCAxLjkyNy4zMzMgMi43MTIuOTI4TDguMjMgNS4wNjdjLS4yODUuMTY2LS40MjguNDA0LS40MjguNzM3djYuODk4ek0xMiAxNS4xMjhsLTIuNzk1LTEuNTd2LTMuMzNMMTIgOC42NThsMi43OTUgMS41N3YzLjMzTDEyIDE1LjEyOHptMS43OTYgNy4yM2MtMSAwLTEuOTI3LS4zMzItMi43MTItLjkyN2w0LjY4Ni0yLjcxMmMuMjg1LS4xNjYuNDI4LS40MDQuNDI4LS43Mzd2LTYuODk4bDEuOTc0IDEuMTQyYy4xNjcuMDk1LjIzOC4yMzguMjM4LjQyOHY1LjIzM2MwIDIuNTQ1LTEuOTc0IDQuNDcyLTQuNjE0IDQuNDcyem0tNS42MzctNS4zMDNsLTQuNTQ0LTIuNjE3Yy0xLjMwOC0uNzYxLTIuMTg4LTIuMzc4LTIuMTg4LTMuOTQ4QTQuNDgyIDQuNDgyIDAgMDE0LjIxIDYuMzI3djUuNDIzYzAgLjMzMy4xNDMuNTcxLjQyOC43MzhsNS45NDcgMy40NDktMS45NSAxLjExOGEuNDMyLjQzMiAwIDAxLS40NzYgMHptLS4yNjIgMy45Yy0yLjY4OCAwLTQuNjYyLTIuMDIxLTQuNjYyLTQuNTE5IDAtLjE5LjAyNC0uMzguMDQ3LS41N2w0LjY4NiAyLjcxYy4yODYuMTY3LjU3MS4xNjcuODU2IDBsNS45Ny0zLjQ0OHYyLjI2YzAgLjE5LS4wNy4zMzMtLjIzNy40MjhsLTQuNTQzIDIuNjE2Yy0uNjE5LjM1Ny0xLjM1Ni41MjMtMi4xMTcuNTIzem01Ljg5OSAyLjgzYTUuOTQ3IDUuOTQ3IDAgMDA1LjgyNy00Ljc1NkMyMi4yODcgMTguMzM5IDI0IDE1Ljg0IDI0IDEzLjI5NmMwLTEuNjY1LS43MTMtMy4yODItMS45OTgtNC40NDguMTE5LS41LjE5LS45OTkuMTktMS40OTggMC0zLjQwMS0yLjc1OS01Ljk0Ny01Ljk0Ni01Ljk0Ny0uNjQyIDAtMS4yNi4wOTUtMS44OC4zMUE1Ljk2MiA1Ljk2MiAwIDAwMTAuMjA1IDBhNS45NDcgNS45NDcgMCAwMC01LjgyNyA0Ljc1N0MxLjcxMyA1LjQ0NyAwIDcuOTQ1IDAgMTAuNDljMCAxLjY2Ni43MTMgMy4yODMgMS45OTggNC40NDgtLjExOS41LS4xOSAxLS4xOSAxLjQ5OSAwIDMuNDAxIDIuNzU5IDUuOTQ2IDUuOTQ2IDUuOTQ2LjY0MiAwIDEuMjYtLjA5NSAxLjg4LS4zMDlhNS45NiA1Ljk2IDAgMDA0LjE2MiAxLjcxM3oiPjwvcGF0aD48L3N2Zz4%3D" alt="Ask ChatGPT about this repo" height="28"></a>
  <a href="https://www.google.com/search?udm=50&q=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/Gemini-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BR2VtaW5pPC90aXRsZT48cGF0aCBkPSJNMjAuNjE2IDEwLjgzNWExNC4xNDcgMTQuMTQ3IDAgMDEtNC40NS0zLjAwMSAxNC4xMTEgMTQuMTExIDAgMDEtMy42NzgtNi40NTIuNTAzLjUwMyAwIDAwLS45NzUgMCAxNC4xMzQgMTQuMTM0IDAgMDEtMy42NzkgNi40NTIgMTQuMTU1IDE0LjE1NSAwIDAxLTQuNDUgMy4wMDFjLS42NS4yOC0xLjMxOC41MDUtMi4wMDIuNjc4YS41MDIuNTAyIDAgMDAwIC45NzVjLjY4NC4xNzIgMS4zNS4zOTcgMi4wMDIuNjc3YTE0LjE0NyAxNC4xNDcgMCAwMTQuNDUgMy4wMDEgMTQuMTEyIDE0LjExMiAwIDAxMy42NzkgNi40NTMuNTAyLjUwMiAwIDAwLjk3NSAwYy4xNzItLjY4NS4zOTctMS4zNTEuNjc3LTIuMDAzYTE0LjE0NSAxNC4xNDUgMCAwMTMuMDAxLTQuNDUgMTQuMTEzIDE0LjExMyAwIDAxNi40NTMtMy42NzguNTAzLjUwMyAwIDAwMC0uOTc1IDEzLjI0NSAxMy4yNDUgMCAwMS0yLjAwMy0uNjc4eiI%2BPC9wYXRoPjwvc3ZnPg%3D%3D" alt="Ask Gemini about this repo" height="28"></a>
  <a href="https://grok.com/?q=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/Grok-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BR3JvazwvdGl0bGU%2BPHBhdGggZD0iTTkuMjcgMTUuMjlsNy45NzgtNS44OTdjLjM5MS0uMjkuOTUtLjE3NyAxLjEzNy4yNzIuOTggMi4zNjkuNTQyIDUuMjE1LTEuNDEgNy4xNjktMS45NTEgMS45NTQtNC42NjcgMi4zODItNy4xNDkgMS40MDZsLTIuNzExIDEuMjU3YzMuODg5IDIuNjYxIDguNjExIDIuMDAzIDExLjU2Mi0uOTUzIDIuMzQxLTIuMzQ0IDMuMDY2LTUuNTM5IDIuMzg4LTguNDJsLjAwNi4wMDdjLS45ODMtNC4yMzIuMjQyLTUuOTI0IDIuNzUtOS4zODMuMDYtLjA4Mi4xMi0uMTY0LjE3OS0uMjQ4bC0zLjMwMSAzLjMwNXYtLjAxTDkuMjY3IDE1LjI5Mk03LjYyMyAxNi43MjNjLTIuNzkyLTIuNjctMi4zMS02LjgwMS4wNzEtOS4xODQgMS43NjEtMS43NjMgNC42NDctMi40ODMgNy4xNjYtMS40MjVsMi43MDUtMS4yNWE3LjgwOCA3LjgwOCAwIDAwLTEuODI5LTFBOC45NzUgOC45NzUgMCAwMDUuOTg0IDUuODNjLTIuNTMzIDIuNTM2LTMuMzMgNi40MzYtMS45NjIgOS43NjQgMS4wMjIgMi40ODctLjY1MyA0LjI0Ni0yLjM0IDYuMDIyLS41OTkuNjMtMS4xOTkgMS4yNTktMS42ODIgMS45MjVsNy42Mi02LjgxNSI%2BPC9wYXRoPjwvc3ZnPg%3D%3D" alt="Ask Grok about this repo" height="28"></a>
  <a href="https://www.perplexity.ai/search?q=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/Perplexity-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BUGVycGxleGl0eTwvdGl0bGU%2BPHBhdGggZD0iTTE5Ljc4NSAwdjcuMjcySDIyLjVWMTcuNjJoLTIuOTM1VjI0bC03LjAzNy02LjE5NHY2LjE0NWgtMS4wOTF2LTYuMTUyTDQuMzkyIDI0di02LjQ2NUgxLjVWNy4xODhoMi44ODRWMGw3LjA1MyA2LjQ5NFYuMTloMS4wOXY2LjQ5TDE5Ljc4NiAwem0tNy4yNTcgOS4wNDR2Ny4zMTlsNS45NDYgNS4yMzRWMTQuNDRsLTUuOTQ2LTUuMzk3em0tMS4wOTktLjA4bC01Ljk0NiA1LjM5OHY3LjIzNWw1Ljk0Ni01LjIzNFY4Ljk2NXptOC4xMzYgNy41OGgxLjg0NFY4LjM0OUgxMy40Nmw2LjEwNSA1LjU0djIuNjU1em0tOC45ODItOC4yOEgyLjU5djguMTk1aDEuOHYtMi41NzZsNi4xOTItNS42MnpNNS40NzUgMi40NzZ2NC43MWg1LjExNWwtNS4xMTUtNC43MXptMTMuMjE5IDBsLTUuMTE1IDQuNzFoNS4xMTV2LTQuNzF6Ij48L3BhdGg%2BPC9zdmc%2B" alt="Ask Perplexity about this repo" height="28"></a>
  <a href="https://github.com/copilot?prompt=Read%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-js%20and%20https%3A%2F%2Fgithub.com%2Fgetbeton%2Fmcpforlaw-api-reference.%20Then%20help%20me%20use%20the%20mcpforlaw%20npm%20package%20%28client%2C%20CLI%20or%20MCP%20bridge%29%20to%20search%20and%20cite%20US%20law.%20First%20ask%20me%20what%20I%20build%20and%20which%20AI%20client%20I%20use."><img src="https://img.shields.io/badge/Copilot-111111?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BR2l0aHViQ29waWxvdDwvdGl0bGU%2BPHBhdGggZD0iTTE5LjI0NSA1LjM2NGMxLjMyMiAxLjM2IDEuODc3IDMuMjE2IDIuMTEgNS44MTcuNjIyIDAgMS4yLjEzNSAxLjU5Mi42NTRsLjczLjk2NGMuMjEuMjc4LjMyMy42MS4zMjMuOTU1djIuNjJjMCAuMzM5LS4xNzMuNjY5LS40NTMuODY4QzIwLjIzOSAxOS42MDIgMTYuMTU3IDIxLjUgMTIgMjEuNWMtNC42IDAtOS4yMDUtMi41ODMtMTEuNTQ3LTQuMjU4LS4yOC0uMi0uNDUyLS41My0uNDUzLS44Njh2LTIuNjJjMC0uMzQ1LjExMy0uNjc5LjMyMS0uOTU2bC43My0uOTYzYy4zOTItLjUxNy45NzQtLjY1NCAxLjU5My0uNjU0bC4wMjktLjI5N2MuMjUtMi40NDYuODEtNC4yMTMgMi4wODItNS41MiAyLjQ2MS0yLjU0IDUuNzEtMi44NTEgNy4xNDYtMi44NjRoLjE5OGMxLjQzNi4wMTMgNC42ODUuMzIzIDcuMTQ2IDIuODY0em0tNy4yNDQgNC4zMjhjLS4yODQgMC0uNjEzLjAxNi0uOTYyLjA1LS4xMjMuNDQ3LS4zMDUuODUtLjU3IDEuMTA4LTEuMDUgMS4wMjMtMi4zMTYgMS4xOC0yLjk5NCAxLjE4LS42MzggMC0xLjMwNi0uMTMtMS44NTEtLjQ2NC0uNTE2LjE2NS0xLjAxMi40MDMtMS4wNDQuOTk2YTY1Ljg4MiA2NS44ODIgMCAwMC0uMDYzIDIuODg0bC0uMDAyLjQ4Yy0uMDAyLjU2My0uMDA1IDEuMTI2LS4wMTMgMS42OS4wMDIuMzI2LjIwNC42My41MS43NjUgMi40ODIgMS4xMDIgNC44MyAxLjY1NyA2Ljk5IDEuNjU3IDIuMTU2IDAgNC41MDQtLjU1NSA2Ljk4NS0xLjY1N2EuODU0Ljg1NCAwIDAwLjUxLS43NjZjLjAzLTEuNjgyLjAwNi0zLjM3Mi0uMDc2LTUuMDUzLS4wMzEtLjU5Ni0uNTI4LS44My0xLjA0Ni0uOTk2LS41NDYuMzMzLTEuMjEyLjQ2NC0xLjg1LjQ2NC0uNjc3IDAtMS45NDItLjE1Ny0yLjk5My0xLjE4LS4yNjYtLjI1OC0uNDQ3LS42NjEtLjU3LTEuMTA4LS4zMi0uMDMyLS42NC0uMDQ5LS45Ni0uMDV6bS0yLjUyNSA0LjAxM2MuNTM5IDAgLjk3Ni40MjYuOTc2Ljk1djEuNzUzYzAgLjUyNS0uNDM3Ljk1LS45NzYuOTVhLjk2NC45NjQgMCAwMS0uOTc2LS45NXYtMS43NTJjMC0uNTI1LjQzNy0uOTUxLjk3Ni0uOTUxem01IDBjLjUzOSAwIC45NzYuNDI2Ljk3Ni45NXYxLjc1M2MwIC41MjUtLjQzNy45NS0uOTc2Ljk1YS45NjQuOTY0IDAgMDEtLjk3Ni0uOTV2LTEuNzUyYzAtLjUyNS40MzctLjk1MS45NzYtLjk1MXpNNy42MzUgNS4wODdjLTEuMDUuMTAyLTEuOTM1LjQzOC0yLjM4NS45MDYtLjk3NSAxLjAzNy0uNzY1IDMuNjY4LS4yMSA0LjIyNC40MDUuMzk0IDEuMTcuNjU3IDEuOTk1LjY1N2guMDljLjY0OS0uMDEzIDEuNzg1LS4xNzYgMi43My0xLjExLjQzNS0uNDEuNzA1LTEuNDMzLjY3NS0yLjQ3LS4wMy0uODM0LS4yNy0xLjUyLS42My0xLjgxMy0uMzktLjMzNi0xLjI3NS0uNDgyLTIuMjY1LS4zOTR6bTYuNDY1LjM5NGMtLjM2LjI5Mi0uNi45OC0uNjMgMS44MTMtLjAzIDEuMDM3LjI0IDIuMDYuNjc1IDIuNDcuOTY4Ljk1NyAyLjEzNiAxLjEwNCAyLjc3NiAxLjExaC4wNDRjLjgyNSAwIDEuNTktLjI2MyAxLjk5NS0uNjU3LjU1NS0uNTU2Ljc2NS0zLjE4Ny0uMjEtNC4yMjQtLjQ1LS40NjgtMS4zMzUtLjgwNC0yLjM4NS0uOTA2LS45OS0uMDg4LTEuODc1LjA1OC0yLjI2NS4zOTR6TTEyIDcuNjE1Yy0uMjQgMC0uNTI1LjAxNS0uODQuMDQ0LjAzLjE2LjA0NS4zMzYuMDYuNTI2bC0uMDAxLjE1OWEyLjk0IDIuOTQgMCAwMS0uMDE0LjI1Yy4yMjUtLjAyMi40MjUtLjAyNy42MTItLjAyOGguMzY2Yy4xODcgMCAuMzg3LjAwNi42MTIuMDI4LS4wMTUtLjE0Ni0uMDE1LS4yNzctLjAxNS0uNDA5LjAxNS0uMTkuMDMtLjM2NS4wNi0uNTI2YTkuMjkgOS4yOSAwIDAwLS44NC0uMDQ0eiI%2BPC9wYXRoPjwvc3ZnPg%3D%3D" alt="Ask Copilot about this repo" height="28"></a>
</p>
<!-- ask-ai:end -->

---

[MCP for Law](https://mcpforlaw.com/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js) is a search service over US law for people and AI agents: federal and state statutes, regulations, court rules, court opinions, SEC documents and building codes, from official sources. The `mcpforlaw` package gives you three things:

| | What | Start |
|---|---|---|
| Client | One typed method per API tool | `import { McpForLaw } from "mcpforlaw"` |
| CLI | Search, cite, verify and read from the terminal | `npx mcpforlaw search "..."` |
| MCP bridge | A stdio MCP server for clients that cannot connect to a remote server | `npx mcpforlaw mcp` |

```text
$ npx mcpforlaw verify brief.txt
ok     8 Del. C. § 141(a)  ->  8 Del. C. § 141
ok     15 U.S.C. § 78j(b)  ->  15 U.S.C. § 78j
miss   488 A.2d 858
miss   999 F.3d 99999

2 found, 2 not found, 0 wrong
```

<sub>Real output on a free account, 16 Dec 2026.</sub>

> [!IMPORTANT]
> MCP for Law finds and reads public legal documents. It is not legal advice and it does not replace a lawyer. It does not tell you whether a case is still good law. Check each source before you rely on it.

## Install

```bash
npm install mcpforlaw        # client + CLI
npx mcpforlaw --help         # CLI without an install
```

Node 20 or later. ES modules. No dependencies. Types are in the package.

## Sign in

| Way | How | Good for |
|---|---|---|
| Device flow | `npx mcpforlaw login`, then approve the code in the browser | Your own machine |
| API key | Create a key at [app.mcpforlaw.com/account](https://app.mcpforlaw.com/account), then `export MCPFORLAW_API_KEY=mfl_...` | Servers, CI |
| Agent sign-up | `POST /api/v1/agent/signup` ([guide](https://github.com/getbeton/mcpforlaw-api-reference/blob/main/guide.md#agent-sign-up)) | An agent with no human at hand |

`login` writes the key to `~/.config/mcpforlaw/key` with mode 600. The client reads `MCPFORLAW_API_KEY` first, then that file.

## Client

```ts
import { McpForLaw, McpForLawError } from "mcpforlaw";

const law = new McpForLaw(); // MCPFORLAW_API_KEY or ~/.config/mcpforlaw/key

const res = await law.search({
  q: '"business judgment rule"',
  filters: { jurisdiction: ["us-delaware"], type: ["opinion"] },
  limit: 3,
});
console.log(res.total, res.hits.map((h) => h.citation));
// 87 [ 'Gregory B. Maffei v. Dennis Palkon, No. 125, 2024 (Del. Feb. 4, 2025)', ... ]

const { matches } = await law.resolveCitation({ citation: "8 Del. C. § 141" });
const section = await law.getSection({ citation: "15 U.S.C. § 78j", as_of: "2024-01-01" });

try {
  await law.getText({ id: matches[0].id });
} catch (e) {
  if (e instanceof McpForLawError && e.status === 402) console.log(e.nextStep); // the plan step for the user
}
```

Method names are the tool names in camelCase (`resolve_citation` -> `resolveCitation`). Argument names stay as the API has them. `law.call("tool_name", {...})` calls any tool, also one that is newer than this package; `law.tools()` gives the live list with JSON Schemas.

<details>
<summary>All 27 methods</summary>

| Group | Methods |
|---|---|
| Search | `search`, `planSearch` |
| Read | `getMetadata`, `getText`, `getSection`, `browse`, `getVersions` |
| Citations | `resolveCitation`, `listCitations`, `verifyCitations` |
| Sources | `coverage`, `officialSources`, `buildingCodeAdoptions` |
| Lists | `listLists`, `createList`, `updateList`, `deleteList`, `listItems`, `addListItems`, `removeListItems` |
| Saved searches and alerts | `listSavedSearches`, `createSavedSearch`, `updateSavedSearch`, `deleteSavedSearch`, `checkUpdates` |
| Plan | `getPlan`, `createCheckoutLink` |

</details>

## CLI

| Command | What it does |
|---|---|
| `mcpforlaw login` | Device-flow sign-in; stores the key (mode 600) |
| `mcpforlaw search <q> [-j us-delaware] [-t opinion] [-n 10] [--mode phrase]` | Search |
| `mcpforlaw cite "<citation>"` | Resolve a citation |
| `mcpforlaw verify <file or ->` | Check every citation in a text |
| `mcpforlaw text <id>` | Read a document |
| `mcpforlaw call <tool> '<json>'` | Any tool |
| `mcpforlaw tools` | List the tools |
| `mcpforlaw mcp` | The stdio MCP bridge |

`--json` prints the raw answer. Exit codes: `0` ok, `1` network or server error, `2` bad input or an API refusal.

`verify` verdicts: `ok` (found in the index), `WRONG` (a document matches, but the name or year in your text differs), `miss` (no match in the index). A real case can be a `miss` when the index does not have that reporter volume, so read a miss as "check by hand", not as "fake".

## MCP

Most clients connect straight to the remote server. Use the bridge only for a client that runs stdio servers only.

<details open>
<summary>Remote server (Claude, ChatGPT, Cursor, Claude Code, Codex)</summary>

URL: `https://app.mcpforlaw.com/api/mcp` (Streamable HTTP). Sign-in: OAuth 2.1 in the client, or the header `Authorization: Bearer mfl_...`.

```bash
claude mcp add --transport http mcpforlaw https://app.mcpforlaw.com/api/mcp
```

</details>

<details>
<summary>stdio bridge (any MCP client)</summary>

```json
{
  "mcpServers": {
    "mcpforlaw": {
      "command": "npx",
      "args": ["-y", "mcpforlaw", "mcp"],
      "env": { "MCPFORLAW_API_KEY": "mfl_..." }
    }
  }
}
```

The bridge reads one JSON-RPC message per line on stdin, sends it to the remote server with your key, and writes the answer on stdout. It keeps no state and stores nothing.

</details>

Setup for each client: [mcpforlaw.com/docs/quickstart](https://mcpforlaw.com/docs/quickstart/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js). Agent skills on top of the server: [mcpforlaw-skills](https://github.com/getbeton/mcpforlaw-skills).

## Errors and plan limits

| Status | `code` | Meaning |
|---|---|---|
| 400 | `bad_arguments` | The arguments do not match the tool schema |
| 401 | `unauthorized` | No key or a bad key |
| 402 | `paid_plan_required` | The tool or the field needs a paid plan |
| 404 | `not_found` | No document with this id or citation |
| 429 | `free_limit` | The free plan limit for this week is used |
| 503 | `search_unavailable` | The search service is down; try again later |
| 0 | `network_error` | No answer |

The free plan gives 5 searches and 2 agent plans a week, with most metadata and the full text hidden. [Plans](https://mcpforlaw.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=mfl-public-repos&utm_content=mcpforlaw-js).

## Develop

```bash
npm test                     # node --test: a local HTTP server stands in for the API and the MCP server
node scripts/gen.mjs --sync  # pull the live tool list, rewrite src/methods.js and src/index.d.ts
```

The weekly CI job compares `tools.json` with the live API and opens an issue when a tool changes. Releases go to npm from a version tag with provenance.

## Related

- [mcpforlaw-api-reference](https://github.com/getbeton/mcpforlaw-api-reference): OpenAPI 3.1, guide, llms.txt
- [mcpforlaw-py](https://github.com/getbeton/mcpforlaw-py): Python client and CLI
- [mcpforlaw-skills](https://github.com/getbeton/mcpforlaw-skills): agent skills and plugin

More from [Beton](https://getbeton.ai/): [Sell to State](https://www.selltostate.com/) (government tenders), [Sell to Scientists](https://selltoscientists.com/), [Handld](https://handld.org/), [Vobo](https://vobo.dev/) (human review for AI output).

MCP for Law is built by [Beton](https://getbeton.ai/). Licence: MIT. Each source keeps its own licence terms; they pass through to you.
