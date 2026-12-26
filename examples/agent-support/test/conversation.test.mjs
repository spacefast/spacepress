import assert from "node:assert/strict";
import { test } from "node:test";
import { conversation } from "../components/conversation.ts";

const script = { textContent: JSON.stringify({ root: "/wp-json/", api: "/spacepress/v1", nonce: "test", user: 7 }) };
const turn = { approvalId: "pending", decision: "approve" };
const finished = { messages: [], pending: null, running: false };

for (const stage of ["request", "response body"]) {
  test(`a stalled ${stage} times out and reload only reads the conversation`, async (t) => {
    let deadline = new AbortController();
    const mount = new AbortController();
    t.mock.method(AbortSignal, "timeout", (ms) => {
      assert.equal(ms, 120_000);
      return deadline.signal;
    });
    const document = globalThis.document;
    globalThis.document = { getElementById: () => script };
    t.after(() => { globalThis.document = document; });
    const requests = [];
    t.mock.method(globalThis, "fetch", async (url, { method, signal, body }) => {
      requests.push({ url, method, body });
      if (method === "GET") return Response.json({ data: finished });
      const stall = () => new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
        deadline.abort();
      });
      return stage === "request" ? stall() : { ok: true, json: stall };
    });
    await assert.rejects(conversation(turn, mount.signal), /Reload the conversation/);
    assert.equal(mount.signal.aborted, false);
    deadline = new AbortController();
    assert.deepEqual(await conversation(), finished);
    const url = "/wp-json/spacepress/v1/agents/support";
    assert.deepEqual(requests, [
      { url, method: "POST", body: JSON.stringify(turn) },
      { url, method: "GET", body: undefined },
    ]);
  });
}
