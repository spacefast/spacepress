import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { test } from "node:test";
import { action } from "../env.ts";

test("migrated ctx.crypto calls give 0.8's digests and MACs, checked against Node", async () => {
  // Multi-byte UTF-8, so the digest is proven over bytes, not code units.
  const text = "first 0.8 → v2 ✓ 😀";
  assert.equal(await action("digest", { text }), createHash("sha256").update(text, "utf8").digest("hex"));
  const payload = '{"event":"paid","amount":1900}';
  // WEBHOOK_SECRET is a wp-config constant with surrounding spaces; 0.8 trimmed named keys.
  assert.deepEqual(await action("sign", { payload }), {
    inline: createHmac("sha256", "Jefe").update(payload).digest("hex"),
    named: createHmac("sha256", "lane-secret").update(payload).digest("hex"),
  });
  const good = createHmac("sha256", "lane-secret").update(payload).digest("hex");
  assert.equal(await action("verify", { body: payload, given: good }), true);
  assert.equal(await action("verify", { body: payload, given: good.slice(0, -1) + "0" }), false);
  assert.equal(await action("verify", { body: payload, given: "" }), false);
});
