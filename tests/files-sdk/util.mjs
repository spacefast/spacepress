// Small helpers the files-sdk harness modules share.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** The spacepress binary under test: SP_BIN, else the checkout's debug build. */
export const binary = () => path.resolve(process.env.SP_BIN ?? path.join(root, "../../target/debug/spacepress"));

export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// Run one compiler at a time. Full SDK checks can use several GB each.
export function runCheck(first, app, maxBuffer = 64 * 1024 * 1024) {
  const { stdout, stderr, status, error } = spawnSync(first, ["check", app, "--json"], { encoding: "utf8", maxBuffer });
  try {
    return { report: JSON.parse(stdout), stderr, status };
  } catch {
    return { report: null, stderr, status, error };
  }
}

/** Text safe inside one Markdown table cell. */
export const cell = (text) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
