#!/usr/bin/env node
/**
 * Zero-dependency diagnostic tool for Streamable HTTP MCP servers.
 * Usage:
 *   ZAIKAN_API_KEY="im_test_YOUR_KEY" node check.mjs
 * Optional:
 *   MCP_URL="https://api.zaikan.design/mcp/v1"
 */

const endpoint = process.env.MCP_URL ?? "https://api.zaikan.design/mcp/v1";
const apiKey = process.env.ZAIKAN_API_KEY ?? "";

if (!apiKey) {
  console.error("Missing ZAIKAN_API_KEY. Create a free test key (im_test_...) at https://zaikan.design/agent");
  process.exit(1);
}

let sessionId = null;

async function rpc(id, method, params = {}) {
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;

  const started = Date.now();
  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  const ms = Date.now() - started;

  const nextSession = res.headers.get("mcp-session-id");
  if (nextSession) sessionId = nextSession;

  const raw = await res.text();
  let json;
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("text/event-stream")) {
    const dataLine = raw
      .split(/\r?\n/)
      .find((line) => line.startsWith("data:"));
    json = dataLine ? JSON.parse(dataLine.slice(5).trim()) : null;
  } else {
    json = raw ? JSON.parse(raw) : null;
  }

  return { ok: res.ok, status: res.status, ms, contentType, json };
}

function report(label, result, detail = "") {
  const mark = result.ok && !result.json?.error ? "PASS" : "FAIL";
  const extra = detail ? ` — ${detail}` : result.json?.error ? ` — ${JSON.stringify(result.json.error)}` : "";
  console.log(`[${mark}] ${label} (HTTP ${result.status}, ${result.ms}ms)${extra}`);
  return mark === "PASS";
}

let allOk = true;
console.log(`Checking MCP endpoint: ${endpoint}\n`);

const init = await rpc(1, "initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "zaikan-mcp-tester", version: "0.1.0" },
});
allOk = report("initialize", init, init.json?.result?.serverInfo?.name ?? "") && allOk;

const list = await rpc(2, "tools/list");
const tools = list.json?.result?.tools ?? [];
allOk = report("tools/list", list, `${tools.length} tools`) && allOk;

const balance = await rpc(3, "tools/call", { name: "get_wallet_balance", arguments: {} });
allOk = report("get_wallet_balance", balance) && allOk;

const models = await rpc(4, "tools/call", { name: "list_models", arguments: { limit: 5 } });
allOk = report("list_models", models) && allOk;

console.log(allOk ? "\nAll checks passed." : "\nOne or more checks failed. Check your API key, scope, or network.");
process.exit(allOk ? 0 : 1);
