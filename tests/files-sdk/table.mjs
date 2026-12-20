// Print the `spacepress check --json` diagnostics of both probe variants as one
// stable Markdown table: count per (code, message), largest first. Locations
// are left out so two runs diff cleanly.
//
//   SP_BIN=/abs/sp node table.mjs [--probes] [--json out.json] [--label "main 15bea535"]
//
// --probes adds a second section: one small app per host API (probes.mjs), in
// typed TS and in imported JS, because the syntax pass hides that layer.
import { realpathSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { buildRawSrc } from "./raw-src.mjs";
import { probeTable, runProbes } from "./probes.mjs";
import { binary, cell, runCheck } from "./util.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));

export function check(first, app) {
  const { report, stderr, status, error } = runCheck(first, app);
  if (error) throw error;
  if (!report) throw new Error(`spacepress check printed no JSON (exit ${status}):\n${stderr}`);
  return { ok: report.ok === true, compilerVersion: report.compilerVersion, diagnostics: report.diagnostics };
}

// One check at a time: each `spacepress check` peaks at several GB.
export async function measure(first) {
  const dist = check(first, path.join(root, "app"));
  return { dist, raw: check(first, await buildRawSrc()) };
}

export function table(results, label) {
  const rows = new Map();
  for (const variant of ["dist", "raw"])
    for (const diagnostic of results[variant].diagnostics) {
      const key = `${diagnostic.code}\u0000${diagnostic.message}`;
      const row = rows.get(key) ?? { code: diagnostic.code, message: diagnostic.message, dist: 0, raw: 0 };
      row[variant] += 1;
      rows.set(key, row);
    }
  const sorted = [...rows.values()].sort(
    (a, b) =>
      b.dist + b.raw - (a.dist + a.raw) ||
      b.dist - a.dist ||
      (a.code < b.code ? -1 : a.code > b.code ? 1 : 0) ||
      (a.message < b.message ? -1 : a.message > b.message ? 1 : 0),
  );
  const lines = [];
  if (label) lines.push(`**${label}**`, "");
  lines.push("| dist | raw | code | message |", "| ---: | ---: | --- | --- |");
  for (const row of sorted) lines.push(`| ${row.dist} | ${row.raw} | ${row.code} | ${cell(row.message)} |`);
  const status = (r) => (r.ok ? "compiles" : `${r.diagnostics.length} diagnostics`);
  lines.push(
    `| **${results.dist.diagnostics.length}** | **${results.raw.diagnostics.length}** | | total (dist ${status(results.dist)}, raw ${status(results.raw)}) |`,
  );
  return lines.join("\n");
}

if (realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({
    options: { json: { type: "string" }, label: { type: "string" }, probes: { type: "boolean", default: false } },
  });
  const first = binary();
  const results = await measure(first);
  if (values.probes) results.probes = await runProbes(first, path.join(root, ".work/probes"));
  if (values.json) await writeFile(values.json, JSON.stringify(results, null, 2) + "\n");
  console.log(table(results, values.label ?? `first ${results.dist.compilerVersion}`));
  if (results.probes) console.log(`\n**Host APIs** (one probe app each, \`spacepress check\`)\n\n${probeTable(results.probes)}`);
}
