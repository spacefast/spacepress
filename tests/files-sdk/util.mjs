// Small helpers the files-sdk harness modules share.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** The spacepress binary under test: SP_BIN, else the checkout's debug build. */
export const binary = () => path.resolve(process.env.SP_BIN ?? path.join(root, "../../target/debug/spacepress"));

export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/**
 * Run `spacepress check <app> --json`. Resolves to its parsed report, or to `{ report: null, stderr }`
 * when it printed no JSON. A check that finds diagnostics exits non-zero; that is still a report.
 */
export function runCheck(first, app) {
  return new Promise((resolve, reject) => {
    execFile(first, ["check", app, "--json"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }, (error, stdout, stderr) => {
      if (typeof error?.code === "string") return reject(error); // it never started
      try {
        resolve({ report: JSON.parse(stdout), stderr, status: error?.code ?? 0 });
      } catch {
        resolve({ report: null, stderr, status: error?.code ?? 0 });
      }
    });
  });
}

/** Map `items` through async `fn` with at most one call per core at a time, keeping their order. */
export async function mapLimit(items, fn, limit = availableParallelism()) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

/** Text safe inside one Markdown table cell. */
export const cell = (text) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
