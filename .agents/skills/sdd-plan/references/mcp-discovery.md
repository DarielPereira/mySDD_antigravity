# MCP Server Discovery & Vetting Guide

Use this reference during `sdd-plan` **only** when a feature clearly benefits from an MCP server (e.g., querying a database, calling a third-party SaaS/API, running browser E2E checks, or consulting fast-changing SDK docs) and no active MCP already covers it.

## 1. Trusted Registry Sources (Check in Order)

Use web search (`search_web`) to check authoritative sources first:

1. **Official MCP Registry** — `https://registry.modelcontextprotocol.io` (public API: `/v0.1/servers?search=<keyword>`)
2. **Official MCP Reference Servers** — `https://github.com/modelcontextprotocol/servers`
3. **Official Vendor Documentation** — the target tool/platform's own documented MCP server (e.g., Stripe, Supabase, GitHub, Playwright, PostgreSQL)

Avoid unverified or abandoned community packages when an official/reference server exists.

## 2. Antigravity Compatibility & Security Checklist

Before recommending any server (limit to 1–3 highest-value options), verify:

- **Transport**: Must use **Stdio** (`command` + `args`) or **Streamable HTTP** (`url`). Antigravity does **not** support legacy HTTP+SSE; if a server only offers SSE, note that it requires a stdio bridge (e.g., `mcp-remote`).
- **Publisher Trust & Cost**: Prefer free, local, official vendor, or `modelcontextprotocol` servers over paid third-party wrappers; verify package name and repository link.
- **Least Privilege**: Prefer read-only modes/scopes when the agent only needs inspection or docs.
- **Secrets Hygiene**: Document any required API keys/tokens in `.env.example` and pass via environment variables — **never** hardcode credentials in `mcp_config.json`.

## 3. Approval & Wiring Protocol

- **Never** install, modify, or enable an MCP server without explicit user approval.
- Present candidates in `specs/NNN-<slug>/plan.md` under **Recommended MCP Servers (Optional)**.
- If the user approves one or more servers:
  1. Add the server entry to `.agents/plugins/mcp-template/mcp_config.json`.
  2. Document required environment variables in `.env.example` (if any).
  3. Remind the user to enable the workspace plugin with `agy plugin enable mcp-template` (and restart/reload session if needed).
