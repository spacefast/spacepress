// Host-API probes. The syntax pass stops the files-sdk build at its first
// layer, so these show what's next: one tiny app per API, each compiled twice,
// as authored TypeScript in spacepress.config.ts and as an imported JavaScript package
// (the way files-sdk's own code reaches the compiler). A probe passes when
// `spacepress check` reports no diagnostics.
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { cell, mapLimit, runCheck } from "./util.mjs";

// [name, typed TS body, JS body (null when it is the TS body), module-scope declarations].
// Each body returns a string, number or boolean. Declarations are shared by both variants and sit at
// module scope, so a class probe measures the class, not "class inside a function".
export const PROBES = [
  ["Symbol", 'const k = Symbol("k"); return String(k.description) + typeof k;', null],
  ["Symbol.for / well-known", 'return Symbol.for("a") === Symbol.for("a") && typeof Symbol.iterator === "symbol";', null],
  ["WeakMap", "const k = {}; const m = new WeakMap<object, number>(); m.set(k, 1); return m.get(k) ?? 0;", "const k = {}; const m = new WeakMap(); m.set(k, 1); return m.get(k);"],
  ["globalThis", 'return typeof globalThis.fetch;', null],
  ["Promise.all", "const r = await Promise.all([Promise.resolve(1), Promise.resolve(2)]); return r.length;", "return Promise.all([Promise.resolve(1), Promise.resolve(2)]).then((r) => r.length);"],
  ["new Promise", "const v = await new Promise<number>((resolve) => resolve(3)); return v;", "return new Promise((resolve) => resolve(3));"],
  ["for await", "let n = 0; for await (const x of [1, 2]) n += x; return n;", "return (async () => { let n = 0; for await (const x of [1, 2]) n += x; return n; })();"],
  ["async generator", "let n = 0; for await (const x of g()) n += x; return n;", "return (async () => { let n = 0; for await (const x of g()) n += x; return n; })();", "async function* g() { yield 1; yield 2; }"],
  ["generator", "let n = 0; for (const x of g()) n += x; return n;", null, "function* g() { yield 1; yield 2; }"],
  ["URL", 'return new URL("https://x.test/a?b=1").pathname;', null],
  ["AbortController", "const c = new AbortController(); c.abort(); return c.signal.aborted;", null],
  ["ReadableStream", "const s = new ReadableStream<Uint8Array>({ start(c) { c.close(); } }); return typeof s;", "const s = new ReadableStream({ start(c) { c.close(); } }); return typeof s;"],
  ["Blob", 'return new Blob(["ab"]).size;', null],
  ["TextEncoder / Uint8Array", 'return new TextEncoder().encode("é").length;', null],
  ["Response / Headers", 'const h = new Headers(); h.set("a", "b"); return h.get("a") ?? "";', 'const h = new Headers(); h.set("a", "b"); return h.get("a");'],
  ["setTimeout", "await new Promise<void>((r) => setTimeout(r, 1)); return 1;", "return new Promise((r) => setTimeout(() => r(1), 1));"],
  ["Map / Set", 'const m = new Map<string, number>([["a", 1]]); const s = new Set<number>([1]); return (m.get("a") ?? 0) + s.size;', 'const m = new Map([["a", 1]]); const s = new Set([1]); return m.get("a") + s.size;'],
  ["private fields", "return new A().get();", null, "class A { #x = 1; #y() { return this.#x; } get() { return this.#y(); } }"],
  ["getters / setters", "const o = new A(); o.v = 2; return o.v;", null, "class A { _v = 0; get v() { return this._v; } set v(x) { this._v = x * 2; } }"],
  ["class extends Error", "let caught = false; try { throw new E(\"m\"); } catch (e) { caught = e instanceof E; } return caught;", "try { throw new E(\"m\"); } catch (e) { return e instanceof E; }", 'class E extends Error { code = "c"; }'],
  ["class inside a function", "function make() { class A { v() { return 1; } } return new A(); } return make().v();", null],];

const config = (body) => `import { defineConfig, text, query } from "spacepress";
${body.imports ?? ""}
export const a = query({ access: "anyone" }, async (input: { s: string }) => {
${body.handler}
});
export default defineConfig({ name: "probe" });
`;

async function verdict(first, dir) {
  const { report, stderr } = await runCheck(first, dir);
  if (!report) return { ok: false, first: (stderr || "no JSON").trim().split("\n")[0] };
  if (report.ok) return { ok: true, first: "" };
  const d = report.diagnostics[0];
  return { ok: false, first: d ? `${d.code} ${d.message}` : "failed without diagnostics" };
}

export async function runProbes(first, work) {
  await rm(work, { recursive: true, force: true });
  const apps = [];
  for (const [index, [name, ts, jsBody, declarations = ""]] of PROBES.entries()) {
    const js = jsBody ?? ts;
    const tsDir = path.join(work, `${index}-ts`);
    await mkdir(tsDir, { recursive: true });
    // The body runs directly in the handler, so only the API itself is measured.
    await writeFile(
      path.join(tsDir, "spacepress.config.ts"),
      config({ imports: declarations, handler: ts.replace(/return ([^;]+);(?![\s\S]*return )/, "return { v: String($1) };") }),
    );
    const jsDir = path.join(work, `${index}-js`);
    await mkdir(path.join(jsDir, "node_modules/probe-lib"), { recursive: true });
    await writeFile(path.join(jsDir, "node_modules/probe-lib/package.json"), '{"name":"probe-lib","type":"module","exports":"./index.js"}');
    await writeFile(path.join(jsDir, "node_modules/probe-lib/index.js"), `${declarations}\nexport function run(s) { ${js} }\n`);
    await writeFile(
      path.join(jsDir, "spacepress.config.ts"),
      config({
        imports: 'import { run } from "probe-lib";',
        handler: /Promise|async|setTimeout/.test(js)
          ? "return { v: String(await run(input.s)) };"
          : "return { v: String(run(input.s)) };",
      }),
    );
    apps.push(tsDir, jsDir);
  }
  // Every probe app is written; check them in parallel. Results keep PROBES order.
  const verdicts = await mapLimit(apps, (dir) => verdict(first, dir));
  return PROBES.map(([name], index) => ({ name, ts: verdicts[2 * index], js: verdicts[2 * index + 1] }));
}

export function probeTable(rows) {
  const lines = ["| host API | typed TS | imported JS | first diagnostic |", "| --- | --- | --- | --- |"];
  for (const { name, ts, js } of rows) {
    const first = [...new Set([ts.first, js.first].filter(Boolean))].map((text) => cell(text).slice(0, 110)).join(" / ");
    lines.push(`| ${name} | ${ts.ok ? "ok" : "refused"} | ${js.ok ? "ok" : "refused"} | ${first} |`);
  }
  const pass = (key) => rows.filter((row) => row[key].ok).length;
  lines.push(`| **total** | **${pass("ts")}/${rows.length}** | **${pass("js")}/${rows.length}** | |`);
  return lines.join("\n");
}
