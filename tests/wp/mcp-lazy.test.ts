import { test } from "node:test";
import assert from "node:assert/strict";
import { wpEvalFile } from "./env.ts";

test("MCP discovery and internal dispatch work without eager projections", () => {
  assert.equal(wpEvalFile(new URL("./fixtures/mcp-lazy.php", import.meta.url)), "MCP lazy projection passed");
});
