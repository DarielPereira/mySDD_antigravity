# Workspace MCP Template Plugin

Antigravity loads repository-scoped MCP servers through plugins under `.agents/plugins/<name>/`.
This template plugin ships **disabled by default** (`"disabled": true` in `plugin.json`) so it never spawns unused servers until you configure it.

## Included Transport Examples (`mcp_config.json`)

1. **Stdio (Local)**: `context7` — fetches up-to-date library documentation via `npx`.
2. **Streamable HTTP (Remote)**: `remote-example` — placeholder showing the standard `"url"` format (legacy SSE is not supported).

## How to Enable

1. Edit `mcp_config.json` to keep only the MCP servers your project needs (remove `remote-example` or replace it with your real endpoint).
2. Never hardcode API keys or secrets in `mcp_config.json`; pass them through shell environment variables instead.
3. Enable the plugin with Antigravity CLI:
   ```bash
   agy plugin enable mcp-template
   ```
   Or set `"disabled": false` in `plugin.json` if every team member should load it automatically.
