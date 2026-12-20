#!/usr/bin/env node
// Runs evals/guidance/cases.json through `spacepress check --json`.
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");
const bin =
  process.env.SPACEPRESS_BIN ||
  (existsSync(join(repoRoot, "target/release/spacepress"))
    ? join(repoRoot, "target/release/spacepress")
    : join(repoRoot, "target/debug/spacepress"));

if (!existsSync(bin)) {
  console.error(`spacepress binary not found at ${bin}; build it with \`cargo build --release\` or set SPACEPRESS_BIN`);
  process.exit(1);
}

const cases = JSON.parse(readFileSync(join(here, "cases.json"), "utf8"));

/** One case, checked in its own directory: whether it passed, and what to print for it. */
async function check(c) {
  const dir = mkdtempSync(join(tmpdir(), `sp-eval-${c.id}-`));
  try {
    for (const [rel, content] of Object.entries(c.files)) {
      const target = join(dir, rel);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content, "utf8");
    }
    // `check` exits 1 when the project has errors; the JSON report is on stdout either way.
    const res = await run(bin, ["check", dir, "--json"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
      .catch((error) => ({ stdout: error.stdout ?? "", stderr: error.stderr ?? String(error) }));
    let report = null;
    try {
      report = JSON.parse(res.stdout);
    } catch {
      return { ok: false, log: [`FAIL ${c.id}: invalid JSON output:\n${res.stdout}\n${res.stderr}`] };
    }
    const okMatch = Boolean(report.ok) === Boolean(c.expectOk);
    const errorMatch = !c.expectErrorCode || (report.diagnostics || []).some(
      (d) => d.severity === "error" && d.code === c.expectErrorCode,
    );
    const warnings = [
      ...(report.warnings || []),
      ...(report.diagnostics || []).filter((d) => d.severity === "warning"),
    ];
    const warnMatch = c.expectWarningCode
      ? warnings.some((w) => w.code === c.expectWarningCode || w.rule === c.expectWarningCode)
      : true;

    if (okMatch && warnMatch && errorMatch) return { ok: true, log: [`PASS ${c.id}`] };
    return {
      ok: false,
      log: [`FAIL ${c.id}: expected ok=${c.expectOk}${c.expectErrorCode ? ` error=${c.expectErrorCode}` : ""}${c.expectWarningCode ? ` warning=${c.expectWarningCode}` : ""}, got ok=${report.ok}`, report.diagnostics],
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The cases are independent: check them all at once, then report in cases.json order.
const results = await Promise.all(cases.map(check));
let passed = 0;
for (const { ok, log } of results) {
  if (ok) {
    passed += 1;
    console.log(...log);
  } else {
    console.error(...log);
  }
}

console.log(`\n${passed}/${cases.length} guidance eval cases passed`);
if (passed !== cases.length) process.exit(1);
