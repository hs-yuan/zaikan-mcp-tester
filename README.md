# zaikan-mcp-tester

Zero-dependency **Streamable HTTP MCP diagnostic CLI** (Node.js 22+). Verifies `initialize`, `tools/list`, `get_wallet_balance`, and `list_models` — handling both JSON and SSE responses plus `Mcp-Session-Id` — before you debug Cursor, Claude Desktop, or n8n.

Defaults to `https://api.zaikan.design/mcp/v1`. Create a free test key (`im_test_...`) at [zaikan.design/agent](https://zaikan.design/agent).

- **Chinese README**: [README.zh-CN.md](./README.zh-CN.md)

## Usage

```bash
export ZAIKAN_API_KEY="im_test_YOUR_KEY"
node check.mjs
```

Against another Streamable HTTP MCP endpoint:

```bash
MCP_URL="https://example.com/mcp/v1" ZAIKAN_API_KEY="YOUR_KEY" node check.mjs
```

## Example output

```text
Checking MCP endpoint: https://api.zaikan.design/mcp/v1

[PASS] initialize (HTTP 200, 180ms) — zaikan
[PASS] tools/list (HTTP 200, 120ms) — 14 tools
[PASS] get_wallet_balance (HTTP 200, 145ms)
[PASS] list_models (HTTP 200, 160ms)

All checks passed.
```

## License

[MIT License](./LICENSE)
