import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { createReadStream } from "node:fs";
import { chmod, copyFile, mkdir, readFile, writeFile, rm, mkdtemp, symlink } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { tmpdir } from "node:os";
import { parseArgs } from "node:util";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { probes, combined, popularCombined, applicationCombined, hash } from "./cases.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const { values: options } = parseArgs({ options: {
  "report-only": { type: "boolean", default: false },
  isolated: { type: "boolean", default: false },
  only: { type: "string", multiple: true },
} });
const work = options.isolated ? await mkdtemp(path.join(tmpdir(), "spacepress-compiler-npm-")) : path.join(root, ".work");
const modules = path.resolve(process.env.NPM_COMPAT_NODE_MODULES ?? path.join(root, "node_modules"));
const compiler = path.resolve(process.env.SP_BIN ?? path.resolve(root, "../../target/debug/spacepress"));
const first = path.join(work, process.platform === "win32" ? "spacepress.exe" : "first");
const run = (command, args) => {
  const result = spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
};
function adaptModule(probe, source) {
  if (probe.format === "esm") return source;
  const [from, to] =
    probe.format === "cjs-named-function"
      ? [`module.exports = ${probe.binding};`, `export default ${probe.binding};`]
      : ["module.exports = function", `export default function ${probe.binding}`];
  assert.equal(source.split(from).length, 2, "CJS adapter requires exactly one known export");
  return source.replace(from, to);
}
const importLine = (entry, specifier) =>
  `import ${entry.named ? "{" + entry.binding + "}" : entry.binding} from ${JSON.stringify(specifier)};`;
// Each case builds this app and runs only its action in PHP: no admin plugin to write and zip.
const config = (handler, action = "query", specifier = "./sp/run") => `import {defineConfig, ${action}} from "spacepress";
import {run} from ${JSON.stringify(specifier)};
export const probe = ${action}({ access: "anyone" }, ${handler});
export default defineConfig({name: "npm-compat", admin: false});
`;
if (!options.isolated) await rm(work, { recursive: true, force: true });
await mkdir(work, { recursive: true });
await symlink(modules, path.join(work, "node_modules"), "dir");
// A snapshot of the compiler, so a rebuild during the run can't change what it measures.
await copyFile(compiler, first);
await chmod(first, 0o700);
const binaryHash = createHash("sha256");
await pipeline(createReadStream(first), binaryHash);
const provenance = JSON.parse(await readFile(path.join(root, "provenance.json"), "utf8"));
const report = { compiler, snapshot: first, binarySha256: binaryHash.digest("hex"), packages: [], probes: [] };
/** Each probe's published source, read once. */
const sources = new Map();
for (const probe of probes) {
  const packageRoot = path.join(modules, probe.name);
  const metadata = JSON.parse(await readFile(path.join(packageRoot, "package.json"), "utf8"));
  assert.equal(metadata.version, probe.version, "probe source version must remain pinned");
  const source = await readFile(path.join(packageRoot, probe.entry), "utf8");
  sources.set(probe.name, source);
  const sourceSha256 = hash(source);
  const pinned = provenance.packages.find(entry => entry.name === probe.name);
  assert.equal(pinned?.version, probe.version, "provenance version must remain pinned");
  assert.equal(sourceSha256, pinned.selectedSourceSha256, "published source hash differs from provenance");
  report.packages.push({
    name: probe.name,
    version: probe.version,
    entry: probe.entry,
    license: metadata.license,
    sourceBytes: Buffer.byteLength(source),
    sourceSha256,
    adaptation:
      probe.bareOnly
        ? "imported installed package unchanged"
        : probe.format === "esm"
          ? "copied source bytes unchanged"
          : "module.exports → export default only; algorithm unchanged",
  });
}
const selected = [...probes, combined, popularCombined, applicationCombined].filter(probe => !options.only || options.only.includes(probe.name));
if (options.only?.some(name => !selected.some(probe => probe.name === name))) throw new Error("Unknown probe name");
for (const probe of selected) {
  const libraries = probe.libraries
    ? probes.filter((entry) => probe.libraries.includes(entry.name))
    : [probe];
  const result = { name: probe.name, fixtureSha256: probe.fixture ? hash(probe.fixture) : null, bodySha256: hash(probe.body), oracle: null, routes: [] };
  const oracleDirectory = path.join(work, probe.name);
  await mkdir(oracleDirectory, { recursive: true });
  const bareLines = libraries.map((entry) => importLine(entry, entry.specifier ?? entry.name));
  const bareImports = bareLines.join("\n");
  const fixtureImport = probe.fixture ? `import {fixture} from "./fixture.mjs";\n` : "";
  if (probe.fixture) await writeFile(path.join(oracleDirectory, "fixture.mjs"), probe.fixture);
  const functionSource = (typeAnnotation = "") => fixtureImport + (probe.inputType
    ? `export async function run(input${typeAnnotation}) { ${probe.body} }\n`
    : `export function run() { ${probe.body} }\n`);
  const oracleBindings = probe.prepare ? `export { ${probe.binding} };\n` : "";
  await writeFile(path.join(oracleDirectory, "oracle.mjs"), bareImports + "\n" + oracleBindings + functionSource());
  const oracle = await import(pathToFileURL(path.join(oracleDirectory, "oracle.mjs")).href);
  const { input, compare = assert.deepEqual } = (await probe.prepare?.(oracle)) ?? {};
  result.oracle = JSON.parse(JSON.stringify(await oracle.run(input)));
  for (const mode of probe.bareOnly ? ["bare"] : [
    "bare",
    "source",
    ...(libraries.some((entry) => entry.typed) ? ["typed-source", "typed-installed"] : []),
  ]) {
    const directory = path.join(oracleDirectory, mode);
    // App code the config imports lives under sp/ (#229); copied library sources sit beside it.
    const app = path.join(directory, "sp");
    await mkdir(app, { recursive: true });
    if (probe.fixture) await writeFile(path.join(app, "fixture.mjs"), probe.fixture);
    const handler = probe.inputType
      ? `async (_ctx, input: ${probe.inputType}) => await run(input)`
      : "() => run()";
    // Use a JS caller only for missing declarations or calls outside the declared
    // API (e.g. urlJoin with a number). Typed adapters always use a TS caller.
    const typed = mode.startsWith("typed-");
    const javascript = !typed && probe.javascript?.includes(mode);
    const specifier = javascript ? "./sp/run.mjs" : undefined;
    await writeFile(path.join(directory, "spacepress.config.ts"), config(handler, probe.action, specifier));
    const imports = mode === "bare" ? [...bareLines] : [];
    for (const entry of mode === "bare" ? [] : libraries) {
      const extension = typed ? ".ts" : path.extname(entry.entry);
      const slug = entry.name.replaceAll("/", "-").replaceAll("@", "");
      const filename = `${slug}${extension}`;
      const adapted = adaptModule(entry, sources.get(entry.name));
      // A typed mode runs the source with the probe's annotations added (cases.mjs `typed`).
      const written = typed ? (entry.typed?.(adapted) ?? adapted) : adapted;
      await writeFile(path.join(app, filename), written);
      let specifier = "./" + filename;
      if (mode === "typed-installed") {
        const packageName = "@spacepress-npm-compat/" + slug;
        const packageDirectory = path.join(directory, "node_modules", packageName);
        await mkdir(packageDirectory, { recursive: true });
        await writeFile(
          path.join(packageDirectory, "package.json"),
          JSON.stringify({
            name: packageName,
            private: true,
            type: "module",
            exports: { ".": { import: "./index.ts" } },
          }),
        );
        await writeFile(path.join(packageDirectory, "index.ts"), written);
        specifier = packageName;
      }
      imports.push(importLine(entry, specifier));
    }
    const typeAnnotation = probe.inputType && !javascript ? `: ${probe.inputType}` : "";
    const runFile = javascript ? "run.mjs" : "run.ts";
    await writeFile(path.join(app, runFile), imports.join("\n") + "\n" + functionSource(typeAnnotation));
    const checked = run(first, ["check", directory, "--json"]);
    const route = {
      mode,
      inputDirectory: directory,
      check: checked,
      diagnostic: null,
      build: null,
      php: null,
      status: "blocked",
    };
    try {
      route.diagnostic = JSON.parse(checked.stdout);
    } catch {
      /* Retain malformed output verbatim. */
    }
    if (checked.status === 0) {
      const output = path.join(directory, `out-${mode}`);
      route.build = run(first, ["build", directory, "--out", output]);
      if (route.build.status === 0) {
        const phpArgs = [path.join(root, "run-php.php"), output];
        if (input !== undefined) phpArgs.push(JSON.stringify(input));
        route.php = run("php", phpArgs);
        if (route.php.status === 0) {
          try {
            await compare(JSON.parse(route.php.stdout), result.oracle);
            route.status = "pass";
          } catch (error) {
            route.status = "mismatch";
            route.mismatch = error.message;
          }
        } else route.status = "runtime-error";
      } else route.status = "build-error";
    }
    const typeError = route.diagnostic?.typeDiagnostics?.find((d) => d.severity === "error");
    const issue = route.diagnostic?.diagnostics?.[0] ?? typeError;
    const message = issue?.message ?? "";
    route.failureKind =
      route.status === "pass"
        ? null
        : route.status !== "blocked"
          ? route.status
          : message.includes("CommonJS")
            ? "module-format"
            : issue?.code === "F1003"
              ? "module-resolution"
              : typeError || message.includes("needs a type") || message.startsWith("unknown type")
                ? "typing"
                : message.includes("SpacePress code doesn't support")
                  ? "language"
                  : "typing-or-runtime-capability";
    result.routes.push(route);
    const diagnostic =
      (issue && `${issue.code}: ${issue.message}`) ??
      route.mismatch ??
      route.php?.stderr ??
      route.build?.stderr ??
      checked.stderr;
    console.log(
      `${probe.name}\t${mode}\t${route.status}\t${route.status === "pass" ? "matches Node" : diagnostic.trim()}`,
    );
  }
  report.probes.push(result);
}
await writeFile(path.join(work, "report.json"), JSON.stringify(report, null, 2) + "\n");
const passed = report.probes.every((probe) =>
  probe.routes.every((route) => route.status === "pass"),
);
console.log(
  `${passed ? "PASS" : "ISSUES"}: raw diagnostics, Node outcomes, PHP output, and source hashes: ${path.join(work, "report.json")}`,
);
if (!passed && !options["report-only"]) process.exitCode = 1;
