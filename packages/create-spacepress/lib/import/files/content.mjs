// Reads the app's content files and writes what its getters make of them, which the site then looks up. PHP can't run
// a getter's npm parsers, and a site doesn't ship the content folder. The getters run in data/getters.mjs. This also
// runs the route handlers that Next.js ran in its build, and writes their answers. "npm run build" starts this first.
// "npm run dev" gives it the command to run, and it writes the content again when a file changes.
import { spawn } from "node:child_process";
import fs from "node:fs";
import module from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";

const root = process.cwd();
const only = process.argv[2] === "--content";
const command = only ? [] : process.argv.slice(2);
/** Where an imported image has its address on the site, which isn't known here. */
const IMAGE = "/spacepress-image/";

/** The names of the variables that this machine or a file Next.js reads them from has set. */
function variables() {
  const names = new Set(Object.keys(process.env));
  for (const file of [".env", ".env.local", ".env.production", ".env.production.local", ".env.development", ".env.development.local"]) {
    try { for (const name of Object.keys(parseEnv(fs.readFileSync(join(root, file), "utf8")))) names.add(name); } catch { /* No such file. */ }
  }
  names.delete("NODE_ENV");
  return [...names];
}

/** Runs data/getters.mjs as if the project were in one folder on every machine. */
async function getters() {
  const at = process.platform === "win32" ? "file:///C:/spacepress-app/data/getters.mjs" : "file:///spacepress-app/data/getters.mjs";
  const text = fs.readFileSync(new URL("./getters.mjs", import.meta.url));
  module.registerHooks({
    resolve: (name, context, next) => (name === at ? { url: at, format: "module", shortCircuit: true } : next(name, context)),
    load: (url, context, next) => (url === at ? { format: "module", source: text, shortCircuit: true } : next(url, context)),
  });
  await import(at);
}

/** Every answer of every getter, worked out where nothing of this machine can be seen. `pass`: 1 to 4, each with a time and random values of its own. */
function answers(input, pass) {
  return new Promise((done, fail) => {
    // Node's own lock on writing, other programs and add-ons, behind the one in data/getters.mjs.
    const child = spawn(process.execPath, ["--permission", "--allow-fs-read=*", "--zero-fill-buffers", `--random-seed=${pass}`, `--hash-seed=${pass}`, ...(pass > 1 ? ["--stack-size=800"] : []), "--disable-warning=DeprecationWarning", "--disable-warning=ExperimentalWarning", fileURLToPath(import.meta.url), "--getters"], { cwd: root, env: { NODE_ENV: "production" }, stdio: ["pipe", "pipe", "inherit"] });
    const parts = [];
    child.stdout.on("data", (part) => parts.push(part));
    child.on("error", fail);
    child.on("close", (code) => { if (code === 0 && parts.length) done(JSON.parse(Buffer.concat(parts).toString())); else fail(new Error("data/getters.mjs ended before it had every answer")); });
    child.stdin.end(JSON.stringify({ ...input, pass }));
  });
}

/** A TypeScript type that fits all of these values. */
function shape(values) {
  const kinds = new Set();
  const lists = values.filter(Array.isArray);
  const objects = values.filter((value) => value && typeof value === "object" && !Array.isArray(value));
  for (const value of values) if (value === null || typeof value !== "object") kinds.add(value === null ? "null" : typeof value);
  if (lists.length) { const items = lists.flat(); kinds.add(items.length ? `(${shape(items)})[]` : "string[]"); }
  if (objects.length) {
    const keys = [...new Set(objects.flatMap((value) => Object.keys(value)))];
    kinds.add(`{ ${keys.map((key) => { const held = objects.filter((value) => value[key] !== undefined).map((value) => value[key]); return `${JSON.stringify(key)}${held.length < objects.length ? "?" : ""}: ${held.length ? shape(held) : "string"}`; }).join("; ")} }`);
  }
  return [...kinds].join(" | ") || "null";
}

const literal = (value) => JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) => `\\u${char.charCodeAt(0).toString(16)}`);
const entry = (key, value) => `  ${key === "__proto__" ? '["__proto__"]' : literal(key)}: ${literal(value)},\n`;

function write({ out, getters }, [first, ...others], takers) {
  const failed = [first, ...others].find((one) => one.failed);
  if (failed) throw new Error(failed.failed);
  const parts = ["// Written by data/content.mjs from the app's content files. Change those instead.\n"];
  if (getters.some((getter) => getter.params)) parts.push('/// <reference lib="es2022.object" />');
  for (const [i, getter] of getters.entries()) {
    const { found, missing } = first.getters[i];
    if (others.some((other) => JSON.stringify(first.getters[i]) !== JSON.stringify(other.getters[i]))) throw new Error(`${getter.name}() answers something else when it runs again at another time. Its answer has to come from the files alone${takers.length ? `, and not from the time or random value that the package ${takers.join(" or ")} reads. Use the package in the function that calls it` : ""}`);
    const { as } = getter;
    const kept = [...found].filter(([, own]) => !own.error);
    const errors = missing.error ? [] : [...found].filter(([, own]) => own.error);
    const values = [...kept.map(([, own]) => own), missing].filter((own) => !own.error).map((own) => (own.text === null ? undefined : JSON.parse(own.text)));
    if (getter.untyped) parts.push(`export type ${as}Value = ${shape(values.filter((value) => value !== undefined))}${values.includes(undefined) ? " | undefined" : ""};\n`);
    const names = Array.from({ length: getter.params }, (_, i) => `part${i}`);
    const answer = missing.error ? `throw new Error(${literal(`${getter.name}() found no such file`)});` : `return ${missing.text === null ? "undefined" : literal(missing.text)};`;
    const result = kept.some(([, own]) => own.text === null) || missing.text === null ? "string | undefined" : "string";
    if (!getter.params) { parts.push(`export function ${as}(): ${result} {\n  ${answer}\n}\n`); continue; }
    parts.push(`const ${as}Texts: Record<string, string> = {\n${kept.filter(([, own]) => own.text !== null).map(([key, own]) => entry(key, own.text)).join("")}};\n`);
    if (errors.length) parts.push(`const ${as}Errors: Record<string, string> = {\n${errors.map(([key, own]) => entry(key, own.error)).join("")}};\n`);
    parts.push(`export function ${as}(${names.map((name) => `${name}: string`).join(", ")}): ${result} {\n  const key = ${names.length === 1 ? names[0] : `[${names.join(", ")}].join("\\n")`};\n  if (Object.hasOwn(${as}Texts, key)) return ${as}Texts[key] ?? "null";\n${errors.length ? `  if (Object.hasOwn(${as}Errors, key)) throw new Error(${as}Errors[key] ?? "");\n` : ""}  ${answer}\n}\n`);
  }
  save(out, parts.join("\n"));
}
function save(out, text) {
  // An unchanged file keeps its date, so "spacepress dev" has nothing to build.
  let before;
  try { before = fs.readFileSync(join(root, out), "utf8"); } catch { /* The first run. */ }
  if (text !== before) fs.writeFileSync(join(root, out), text);
}

/** Runs a handler for each address it lists, as `next build` did, and writes its answers. */
async function run({ out, path, params, load }) {
  const list = params.length ? await load.generateStaticParams({ params: {} }) : [{}];
  const rows = [];
  for (const given of list) {
    const own = Object.fromEntries(params.map(({ name, rest }) => [name, rest ? [given[name] ?? []].flat().map(String) : String(given[name])]));
    const address = path.replace(/\[+(?:\.\.\.)?([^\]]+)\]+/g, (_, name) => [own[name]].flat().map(encodeURIComponent).join("/"));
    const answer = await load.GET(new Request(new URL(address, "http://localhost")), { params: Promise.resolve(own) });
    if (!(answer instanceof Response)) throw new Error(`GET ${address} doesn't answer with a Response`);
    if (answer.status >= 500) throw new Error(`GET ${address} answers ${answer.status}`);
    const body = Buffer.from(await answer.arrayBuffer());
    if (body.includes(IMAGE)) throw new Error(`GET ${address} answers with the address of an imported image, which is only known on the site. Name the image by its path in public/`);
    if (answer.headers.has("set-cookie")) throw new Error(`GET ${address} sets a cookie, which every visitor would share`);
    rows.push(entry(params.map(({ name }) => [own[name]].flat().join("/")).join("\n"), { status: answer.status, headers: Object.fromEntries(answer.headers), body: body.toString("base64") }));
  }
  save(out, `// Written by data/content.mjs, which runs the handler this answers for.\nexport const answers: Record<string, { status: number; headers: Record<string, string>; body: string }> = {\n${rows.join("")}};\n`);
}

async function build() {
  process.env.NODE_ENV = "production";
  const { files, routes, names } = await import("./content-list.mjs");
  const attempt = async (from, work) => { try { await work(); } catch (error) { console.error(`${from}: ${error.message}`); process.exitCode = 1; } };
  let watched = [];
  if (files.length) {
    if (!module.registerHooks) throw new Error(`data/content.mjs needs Node 22.15 or newer, and this is ${process.version}`);
    const input = { list: files.map(({ load, getters }) => ({ load, getters })), names, set: variables() };
    const all = (passes) => Promise.all(passes.map((pass) => answers(input, pass)));
    const runs = await all([1, 2]);
    const takers = [...new Set(runs.flatMap((one) => one.takers))];
    if (takers.length) runs.push(...await all([3, 4]));
    watched = runs[0].watched;
    for (const [i, file] of files.entries()) await attempt(file.from, () => write(file, runs.map((one) => one.files[i]), takers));
  }
  // Handlers answer as in the build of the original site, so they may read this machine's variables.
  if (!only && !process.send) for (const route of routes) await attempt(route.from, async () => run({ ...route, load: await route.load() }));
  if (process.send) process.send(watched);
}

/** Runs the command and writes the answers again when content changes. Each time in a new process: getters keep values. */
function serve() {
  const again = (stdio = ["ignore", "inherit", "inherit", "ipc"]) => new Promise((done) => {
    const child = spawn(process.execPath, [process.argv[1]], { stdio });
    let folders = [];
    child.on("message", (list) => { folders = list; });
    child.on("exit", (code) => done({ code, folders }));
  });
  const seen = new Map();
  let timer;
  const look = (folders) => { for (const name of folders) if (!seen.has(name)) seen.set(name, fs.watch(join(root, name), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(async () => look((await again()).folders), 100); })); };
  // The handlers run once. Then the getters, which say what to watch.
  void again(["ignore", "inherit", "inherit"]).then(({ code }) => code ? { code } : again()).then(({ code, folders }) => {
    if (code) { process.exitCode = code; return; }
    look(folders);
    const child = spawn(command[0], command.slice(1), { stdio: "inherit", shell: process.platform === "win32" });
    const stop = () => { clearTimeout(timer); for (const one of seen.values()) one.close(); };
    for (const name of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(name, () => { stop(); child.kill(name); });
    child.on("error", (error) => { stop(); console.error(error.message); process.exitCode = 1; });
    child.on("exit", (code, signal) => { stop(); process.exitCode = code ?? (signal ? 1 : 0); });
  });
}

if (process.argv[2] === "--getters") await getters(); else if (command.length) serve(); else await build();
