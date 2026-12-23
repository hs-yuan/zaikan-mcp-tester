# zaikan-mcp-tester

零依赖的 **Streamable HTTP MCP 连通性诊断脚本**（Node.js 22+）。自动检测 `initialize`、`tools/list`、`get_wallet_balance`、`list_models`，同时兼容 JSON 和 SSE 响应及 `Mcp-Session-Id`，排查 Cursor / Claude / n8n 接入问题非常省事。

默认地址为 `https://api.zaikan.design/mcp/v1`，可在 [zaikan.design/agent](https://zaikan.design/agent) 创建免费 `im_test_...` 测试密钥。

- **English README**: [README.md](./README.md)

## 使用方法

```bash
export ZAIKAN_API_KEY="im_test_你的测试密钥"
node check.mjs
```

也可以指定其他兼容 Streamable HTTP 的 MCP 地址：

```bash
MCP_URL="https://example.com/mcp/v1" ZAIKAN_API_KEY="你的密钥" node check.mjs
```

## 许可

[MIT License](./LICENSE)
