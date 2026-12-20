// A Streamable HTTP MCP client (protocol 2025-11-25) for the test suites: initialize, keep the
// session id, then numbered JSON-RPC calls on that session. The caller passes the server's URL and
// its own auth headers.
import assert from "node:assert/strict";

export interface McpSession {
  /** The server's initialize result. */
  server: any;
  /** One JSON-RPC request; asserts the response has a `result` and returns it. */
  call(method: string, params?: unknown): Promise<any>;
}

export async function connectMcp(url: string, auth: Record<string, string>): Promise<McpSession> {
  let headers: Record<string, string> = { ...auth, "content-type": "application/json", accept: "application/json, text/event-stream" };
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify({
    jsonrpc: "2.0", id: 0, method: "initialize",
    params: { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "spacepress-tests", version: "1" } },
  }) });
  const body = await res.json();
  assert.equal(res.status, 200, JSON.stringify(body));
  assert.ok("result" in body, `initialize: ${JSON.stringify(body)}`);
  const session = res.headers.get("mcp-session-id");
  assert.ok(session, "initialize returns an Mcp-Session-Id");
  headers = { ...headers, "mcp-session-id": session, "mcp-protocol-version": body.result.protocolVersion };
  await fetch(url, { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) });
  let id = 0;
  return {
    server: body.result,
    async call(method, params) {
      const res = await fetch(url, { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }) });
      const body = await res.json();
      assert.ok("result" in body, `${method}: ${JSON.stringify(body)}`);
      return body.result;
    },
  };
}
