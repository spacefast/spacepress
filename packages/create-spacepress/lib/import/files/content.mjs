// Reads the app's content files and writes what its getters make of them, which the site then looks up. PHP can't run
// a getter's npm parsers, and a site doesn't ship the content folder. It also runs the route handlers that Next.js ran
// in its build, and writes their answers. "npm run build" starts this first. "npm run dev" gives it the command to
// run, and it writes the content again when a file changes.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import net from "node:net";
import { join, relative, resolve, sep } from "node:path";

const root = process.cwd();
const only = process.argv[2] === "--content";
const command = only ? [] : process.argv.slice(2);
/** Where an imported image has its address on the site, which isn't known here. */
const IMAGE = "/spacepress-image/";
/** The files and folders a getter asked for during one call, or undefined between calls. */
let opened;
/** Whether the files of the getters are loading. */
let loading = false;
/** What a getter did that it can't do here. Kept, because the getter may catch the error. */
let stopped;
function stop(why) { stopped ??= new Error(why); throw stopped; }
const real = { read: fs.readdirSync, write: fs.writeFileSync, file: fs.readFileSync, watch: fs.watch };
const local = (path) => relative(root, resolve(String(path))).split(sep).join("/");

/** Every file getters open is noted, and they can't write one or use the network. */
function guard() {
  for (const from of [fs, fs.promises]) {
    for (const name of ["readFileSync", "readFile", "readdirSync", "readdir", "existsSync", "statSync", "stat", "lstatSync", "lstat", "accessSync", "access"]) {
      const own = from[name];
      if (typeof own === "function") from[name] = function (path, ...rest) { opened?.push(local(path)); return own.call(this, path, ...rest); };
    }
    for (const name of ["writeFileSync", "writeFile", "appendFileSync", "appendFile", "mkdirSync", "mkdir", "rmSync", "rm", "unlinkSync", "unlink", "renameSync", "rename"]) {
      const own = from[name];
      if (typeof own === "function") from[name] = function (...args) { if (opened) stop(`a getter calls ${name}(), and content can only be read here`); return own.apply(this, args); };
    }
  }
  syncBuiltinESMExports();
  const NETWORK = "a getter that reads content files also uses the network, which would only run here";
  const { connect } = net.Socket.prototype;
  net.Socket.prototype.connect = function (...args) { if (opened) stop(NETWORK); return connect.apply(this, args); };
  const { fetch } = globalThis;
  globalThis.fetch = (...args) => { if (opened) stop(NETWORK); return fetch(...args); };
  // A variable differs between this machine and the site, and the clock between now and a visit, so an answer can't
  // depend on them, nor on a value that a file made from one when it loaded. A package's own settings, such as one for
  // its debug output, are left to it.
  const env = process.env;
  const own = () => !/[\\/]node_modules[\\/]|node:/.test(new Error().stack.split("\n")[3] ?? "");
  const NOW = "a getter that reads content files also reads the clock, and the site would keep the answer of this moment. Read the time in the function that calls it";
  globalThis.Date = new Proxy(Date, {
    construct(target, args, made) { if (!args.length && (opened || (loading && own()))) stop(NOW); return Reflect.construct(target, args, made === globalThis.Date ? target : made); },
    apply(target) { if (opened || (loading && own())) stop(NOW); return target(); },
    get(target, name) { if (name === "now" && (opened || (loading && own()))) stop(NOW); return target[name]; },
  });
  const { random } = Math;
  Math.random = () => { if ((opened || loading) && !/[\\/]node_modules[\\/]|node:/.test(new Error().stack.split("\n")[2] ?? "")) stop("a getter that reads content files also uses a random value, which would be the same for every visitor"); return random(); };
  process.env = new Proxy(env, { get(target, name) { if ((opened || loading) && typeof name === "string" && name !== "NODE_ENV" && own()) stop(`a getter that reads content files also reads ${name}, whose value here isn't the site's`); return target[name]; } });
}

/** Everything below a folder, without hidden files. */
function below(folder) {
  const out = [];
  for (const entry of real.read(join(root, folder), { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    out.push(`${folder}/${entry.name}`);
    if (entry.isDirectory()) out.push(...below(`${folder}/${entry.name}`));
  }
  return out;
}

/** What JSON can't carry, or undefined. */
function lost(value, at = "it") {
  if (value === null || ["string", "boolean", "undefined"].includes(typeof value)) return undefined;
  if (typeof value === "number") return Number.isFinite(value) ? undefined : `${at} is ${value}`;
  if (value instanceof Date) return `${at} is a Date. Return it as text, such as its toISOString()`;
  if (typeof value !== "object") return `${at} is a ${typeof value}`;
  if (Array.isArray(value)) { for (const [i, item] of value.entries()) { const found = item === undefined ? `${at}[${i}] is undefined` : lost(item, `${at}[${i}]`); if (found) return found; } return undefined; }
  if (![Object.prototype, null].includes(Object.getPrototypeOf(value))) return `${at} is a ${value.constructor?.name ?? "special object"}`;
  for (const [key, item] of Object.entries(value)) { const found = lost(item, `${at}.${key}`); if (found) return found; }
  return undefined;
}

/** One call: the answer as JSON text, `null` for undefined, or the error it threw. */
async function ask(getter, args) {
  opened = [];
  try {
    const value = await getter.run(...args);
    const paths = opened;
    opened = undefined;
    if (stopped) throw stopped;
    const why = lost(value);
    if (JSON.stringify(value)?.includes(IMAGE)) throw Object.assign(new Error(`${getter.name}() answers with the address of an imported image, which is only known on the site. Name the image by its path in public/`), { fatal: true });
    if (why) throw Object.assign(new Error(`${getter.name}(${args.map((item) => JSON.stringify(item)).join(", ")}): ${why}`), { fatal: true });
    return { text: value === undefined ? null : JSON.stringify(value), value, paths };
  } catch (error) {
    const paths = opened ?? [];
    opened = undefined;
    if (stopped) throw stopped;
    if (error.fatal) throw error;
    return { error, paths };
  }
}

const watched = new Set();
const inside = (path) => path && !path.startsWith("../") && !path.split("/").some((part) => part.startsWith(".") || part === "node_modules");
const plain = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every answer a getter can give. Its arguments become part of a path, so the files there say which ones exist. */
async function answers(getter) {
  const count = getter.params;
  if (!count) {
    const only = await ask(getter, []);
    if (only.error) throw new Error(`${getter.name}() failed: ${only.error.message}`);
    for (const path of only.paths) { if (!inside(path)) throw new Error(`${getter.name}() reads ${path}, which isn't a content file of this project`); watched.add(path.split("/")[0]); }
    return { found: new Map([["", only]]), missing: only };
  }
  // Made-up arguments show where each one goes in a path, and what a missing file answers.
  const marks = Array.from({ length: count }, (_, i) => `spprobe${i}zz`);
  const probe = await ask(getter, marks);
  const path = probe.paths.find((one) => marks.every((mark) => one.includes(mark)));
  if (!path) throw new Error(`can't tell which values ${getter.name}() takes, because ${count === 1 ? "its argument doesn't" : "not all of its arguments"} become part of a file's path. Give the file's name to a function that only reads it, and work with the rest in another`);
  const order = marks.map((mark, i) => [path.indexOf(mark), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  const folder = path.slice(0, path.indexOf(marks[order[0]])).replace(/\/?[^/]*$/, "");
  if (!inside(folder)) throw new Error(`${getter.name}() can read any file of this project. Keep its files in one folder, and start the path with that`);
  watched.add(folder.split("/")[0]);
  const test = new RegExp(`^${plain(path).replace(new RegExp(marks.join("|"), "g"), "(.+)")}$`);
  const after = path.slice(path.indexOf(marks[order.at(-1)]) + marks[order.at(-1)].length);
  const lists = [];
  for (const entry of below(folder)) {
    const match = test.exec(entry);
    if (!match) continue;
    const args = [];
    order.forEach((i, at) => { args[i] = match[at + 1]; });
    lists.push(args);
    // `slug.replace(/\.md$/, "")` takes the name with its ending too.
    if (after && !after.includes("/")) lists.push(args.map((item, i) => (i === order.at(-1) ? item + after : item)));
  }
  if (count === 1 && path === `${folder}/${marks[0]}`) lists.push([""]);
  const others = [];
  for (const odd of ["No such/Name", "zz.spprobe", "-"]) others.push(await ask(getter, marks.map(() => odd)));
  const same = (a, b) => Boolean(a.error) === Boolean(b.error) && (a.error || a.text === b.text);
  if (others.some((other) => !same(other, probe))) throw new Error(`what ${getter.name}() answers for a missing file depends on the name it gets. Check the name in another function, and give this one only names it can look up`);
  const found = new Map();
  for (const args of lists) {
    const own = await ask(getter, args);
    for (const one of own.paths) if (!inside(one)) throw new Error(`${getter.name}(${JSON.stringify(args[0])}) reads ${one}, which isn't a content file of this project`);
    if (!same(own, probe)) found.set(args.join("\n"), own);
  }
  if (!found.size) throw new Error(`${getter.name}() found nothing in ${folder}/`);
  return { found, missing: probe };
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

async function write({ out, getters, failed: broken }) {
  if (broken) throw broken;
  const parts = ["// Written by data/content.mjs from the app's content files. Change those instead.\n"];
  for (const getter of getters) {
    const { found, missing } = await answers(getter);
    const { as } = getter;
    const kept = [...found].filter(([, own]) => !own.error);
    const failed = missing.error ? [] : [...found].filter(([, own]) => own.error);
    const values = [...kept.map(([, own]) => own), missing].filter((own) => !own.error).map((own) => own.value);
    if (getter.untyped) parts.push(`export type ${as}Value = ${shape(values.filter((value) => value !== undefined))}${values.includes(undefined) ? " | undefined" : ""};\n`);
    const names = Array.from({ length: getter.params }, (_, i) => `part${i}`);
    const answer = missing.error ? `throw new Error(${literal(`${getter.name}() found no such file`)});` : `return ${missing.text === null ? "undefined" : literal(missing.text)};`;
    const result = kept.some(([, own]) => own.text === null) || missing.text === null ? "string | undefined" : "string";
    if (!getter.params) { parts.push(`export function ${as}(): ${result} {\n  ${answer}\n}\n`); continue; }
    parts.push(`const ${as}Texts: Record<string, string> = {\n${kept.filter(([, own]) => own.text !== null).map(([key, own]) => entry(key, own.text)).join("")}};\n`);
    if (failed.length) parts.push(`const ${as}Errors: Record<string, string> = {\n${failed.map(([key, own]) => entry(key, own.error.message)).join("")}};\n`);
    parts.push(`export function ${as}(${names.map((name) => `${name}: string`).join(", ")}): ${result} {\n  const key = ${names.length === 1 ? names[0] : `[${names.join(", ")}].join("\\n")`};\n  if (Object.hasOwn(${as}Texts, key)) return ${as}Texts[key] ?? "null";\n${failed.length ? `  if (Object.hasOwn(${as}Errors, key)) throw new Error(${as}Errors[key] ?? "");\n` : ""}  ${answer}\n}\n`);
  }
  save(out, parts.join("\n"));
}
function save(out, text) {
  // An unchanged file keeps its date, so "spacepress dev" has nothing to build.
  let before;
  try { before = real.file(join(root, out), "utf8"); } catch { /* The first run. */ }
  if (text !== before) real.write(join(root, out), text);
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
  guard();
  const { files, routes } = await import("./content-list.mjs");
  // The getters' files load first and alone: handlers may read this machine's variables.
  for (const file of files) {
    stopped = undefined;
    loading = true;
    try { const made = await file.load(); if (stopped) throw stopped; for (const getter of file.getters) getter.run = made[getter.name]; } catch (error) { file.failed = stopped ?? error; }
    loading = false;
  }
  for (const route of routes) if (!only && !process.send) route.load = await route.load();
  for (const [list, work] of [[files, write], [only || process.send ? [] : routes, run]]) for (const file of list) {
    stopped = undefined;
    try { await work(file); } catch (error) { console.error(`${file.from}: ${error.message}`); process.exitCode = 1; }
  }
  if (process.send) process.send([...watched]);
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
  const look = (folders) => { for (const name of folders) if (!seen.has(name)) seen.set(name, real.watch(join(root, name), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(async () => look((await again()).folders), 100); })); };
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

if (command.length) serve(); else await build();
