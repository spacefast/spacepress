// Runs the functions that read content files, in a process of their own. The site keeps their answers, so an answer
// may depend on the app's code, its packages and its files, and on nothing else: not on this machine, its variables,
// the clock, chance or the network. Every built-in module and global is therefore one of three things here: it gives
// the same everywhere and is listed below, it has a stand-in that does, or using it stops the build.
// The app has a made-up place here, the same on every machine: its files, its packages and this one are below ROOT for
// all code that runs, in process.cwd(), import.meta, __dirname and errors too.
// data/content.mjs starts this twice, with other values for what is left to chance inside Node and for Node's version,
// and twice more when a package has asked for the time or a random value, and compares the answers.
import nodeFs from "node:fs";
import { Module, createRequire, registerHooks } from "node:module";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const home = nodeFs.realpathSync(process.cwd());
process.cwd = () => ROOT;
const real = { process, Error, Proxy, Date, JSON, nextTick: process.nextTick, builtin: process.getBuiltinModule, setImmediate, clearImmediate };
// Next.js builds on a server, whose clock has no time zone of its own.
process.env.TZ = "UTC";
const windows = process.platform === "win32";
/** `list`: the scripts and their getters. `set`: names of variables this machine or the app's .env files give a value. `names`: source files by script. `pass`: 1 to 4. */
const { list, set, names, pass } = JSON.parse(nodeFs.readFileSync(0, "utf8"));
const given = new Set(set);
/** Where an imported image has its address on the site, which isn't known here. */
const IMAGE = "/spacepress-image/";
/** The files and folders a getter asked for during one call, or undefined between calls. */
let opened;
/** What a getter did that it can't do here. Kept, because the getter may catch the error. */
let stopped;

const slashes = (path) => path.split(sep).join("/");
/** The places in the code that is running, the innermost first, without Node's own. */
function places() {
  const { prepareStackTrace, stackTraceLimit } = real.Error;
  real.Error.prepareStackTrace = (_, sites) => sites;
  real.Error.stackTraceLimit = 50;
  const sites = new real.Error().stack;
  Object.assign(real.Error, { prepareStackTrace, stackTraceLimit });
  return sites.map((site) => ({ file: site.getFileName() ?? "", line: site.getLineNumber(), column: site.getColumnNumber() }))
    .filter(({ file }) => file && !file.startsWith("node:") && file !== import.meta.url)
    .map((at) => ({ ...at, file: slashes(at.file.startsWith("file:") ? fileURLToPath(at.file) : at.file) }));
}
/** The npm package a file below ROOT belongs to. */
const packaged = (file = "") => /.*\/node_modules\/((?:@[^/.][^/]*\/)?[^/.@][^/]*)\//.exec(slashes(file.startsWith("file:") ? fileURLToPath(file) : file))?.[1];
/** Code that isn't plainly a package's counts as the app's own. */
const own = () => !packaged(places()[0]?.file);
function stop(why, at = places()) {
  if (!stopped) {
    const files = at.map(({ file }) => file);
    const app = files.find((file) => !packaged(file));
    const path = app && below(ROOT, app);
    const by = packaged(files[0]);
    const place = [by && `the package ${by}`, path && (names[path] ?? path)].filter(Boolean).join(", called in ");
    stopped = new real.Error(`${why}${by ? `. If the package ${by} always does, use it in that function too, or another package here` : ""}${place ? ` (${place})` : ""}`);
  }
  throw stopped;
}
const CLOCK = "a getter that reads content files also reads the clock, and the site would keep the answer of this moment. Read the time in the function that calls it";
const CHANCE = "a getter that reads content files also uses a random value, which would be the same for every visitor";
const TURN = "a getter that reads content files also waits with setImmediate(), and what else is done by then is chance. Await the work itself";
const NETWORK = "a getter that reads content files also uses the network, which would only run here";
const machine = (what) => `a getter that reads content files also uses ${what}, which can differ between this machine and the next. Leave that to the function that calls it`;
const variable = (name) => `a getter that reads content files also reads ${name}, whose value here isn't the site's. Read it in the function that calls it`;

// ------------------------------------------------------------------ what stops the build

/** Stands in for a value of Node's: loading code may look at it, and using it stops the build. */
function closed(value, why) {
  if (typeof value === "function") {
    return new real.Proxy(function () {}, {
      apply: () => stop(why), construct: () => stop(why), set: () => stop(why), defineProperty: () => stop(why),
      get: (target, key) => (key in target ? target[key] : typeof key === "string" && Object.hasOwn(value, key) ? closed(value[key], why) : undefined),
    });
  }
  return new real.Proxy({}, {
    get(target, key) {
      if (typeof key === "symbol" || !(key in value)) return undefined;
      if (key in target) return target[key];
      const found = value[key];
      return found !== null && (typeof found === "function" || typeof found === "object") ? closed(found, why) : stop(why);
    },
    has: (_, key) => key in value,
    ownKeys: () => stop(why), getOwnPropertyDescriptor: () => stop(why), set: () => stop(why), defineProperty: () => stop(why), deleteProperty: () => stop(why),
  });
}

/** A module with only the listed parts open. */
function face(module, open, why) {
  const out = {};
  for (const name of Object.keys(module)) {
    if (Object.hasOwn(open, name)) continue;
    const value = module[name];
    out[name] = closed(value !== null && /^(function|object)$/.test(typeof value) ? value : {}, why(name));
  }
  return Object.assign(out, open);
}
const pick = (module, list) => Object.fromEntries(list.filter((name) => name in module).map((name) => [name, module[name]]));

// ------------------------------------------------------------------ files

const below = (top, path) => slashes(relative(top, path));
const inside = (path) => path && path !== ".." && !path.startsWith("../") && !/^([A-Za-z]:|\/)/.test(path) && !path.split("/").some((part) => part.startsWith(".") || part === "node_modules");
const under = (top, path) => path === top || path.startsWith(top.endsWith(sep) ? top : top + sep);
/** Packages that lie outside the project, as in a workspace or a shared store: [the folder, its place below ROOT]. */
const linked = [];
/** Where a file lies on this machine, or undefined for one that isn't below ROOT. */
function actual(path) {
  const link = linked.find(([, at]) => under(at, path));
  return link ? link[0] + path.slice(link[1].length) : under(ROOT, path) ? home + path.slice(ROOT.length) : undefined;
}
/** The place of a file of this machine below ROOT. `name`: it was found as this package. */
function placed(file, name) {
  if (under(home, file)) return ROOT + file.slice(home.length);
  let link = linked.find(([folder]) => under(folder, file));
  if (!link && name) {
    let folder = dirname(file);
    while (!nodeFs.existsSync(join(folder, "package.json")) && folder !== dirname(folder)) folder = dirname(folder);
    // A folder in the package can have a package.json too.
    const top = /^(.*[\\/]node_modules[\\/](?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(file)?.[1];
    link = [top ?? folder, join(ROOT, "node_modules", ".linked", String(linked.length), "node_modules", ...name.split("/").slice(0, name.startsWith("@") ? 2 : 1))];
    linked.push(link);
  }
  return link && link[1] + file.slice(link[0].length);
}
/** Text that Node wrote, without this machine's folders. */
const cleaned = (text) => [...linked, [home, ROOT]].reduce((out, [from, to]) => out.replaceAll(pathToFileURL(from).href, pathToFileURL(to).href).replaceAll(from, to), text);
function cleanError(error, from, to) {
  for (const key of ["message", "stack", "path", "url"]) if (typeof error?.[key] === "string") error[key] = cleaned(from ? error[key].replaceAll(from, to) : error[key]);
  if (error?.requireStack) error.requireStack = error.requireStack.map(cleaned);
  return error;
}
const outside = (name) => stop(`a getter reads ${name || "the project's folder"}, which isn't a content file of this project`);
/** Where a file lies on this machine, once it is known to be a content file or part of a package. */
function allowed(path, folder = false) {
  if (typeof path === "number") stop(machine("an open file"));
  const full = resolve(ROOT, path instanceof URL ? fileURLToPath(path) : String(path));
  const file = actual(full);
  const name = below(ROOT, full);
  if (!file) outside(slashes(full));
  // That the project is a folder is no secret. What else lies in it is.
  if (folder && !name) return file;
  let there;
  try { there = nodeFs.realpathSync(file); } catch { /* No such file. */ }
  const by = packaged(`${full}/`);
  if (by) {
    const top = file.slice(0, slashes(file).lastIndexOf(`/node_modules/${by}`) + `/node_modules/${by}`.length);
    if (!there || linked.some(([one]) => under(one, there)) || under(nodeFs.realpathSync(top), there)) return file;
    outside(name);
  }
  opened?.push(name);
  if (!inside(name) || (there && !inside(below(home, there)))) outside(name);
  return file;
}
/** Runs `use` with a file's own place. What it throws names the path the getter gave. */
function at(path, use, folder) {
  const file = allowed(path, folder);
  try { return use(file); } catch (error) { throw cleanError(error, file, path instanceof URL ? fileURLToPath(path) : String(path)); }
}
const TIMES = ["dev", "ino", "mode", "nlink", "uid", "gid", "rdev", "blksize", "blocks", "atime", "mtime", "ctime", "birthtime", "atimeMs", "mtimeMs", "ctimeMs", "birthtimeMs", "atimeNs", "mtimeNs", "ctimeNs", "birthtimeNs"];
/** What a file is and how long. When it was written, and by whom, differs between two copies of a project. */
function facts(stat) {
  if (!stat) return stat;
  const out = {};
  Object.defineProperty(out, "size", { enumerable: true, get: () => (stat.isDirectory() ? stop(machine("a folder's `size`")) : stat.size) });
  for (const name of ["isFile", "isDirectory", "isSymbolicLink", "isFIFO", "isSocket", "isBlockDevice", "isCharacterDevice"]) out[name] = () => stat[name]();
  for (const name of TIMES) Object.defineProperty(out, name, { enumerable: true, get: () => unused(/^(a|m|c|birth)time/.test(name) ? CLOCK : machine(`a file's \`${name}\``), stat[name]) });
  return out;
}
/** A folder's entries, each with the path it was asked by. */
function entries(path, options) {
  const base = path instanceof URL ? fileURLToPath(path) : String(path);
  return at(path, (file) => {
    const list = nodeFs.readdirSync(file, options);
    for (const one of list) if (one instanceof nodeFs.Dirent) {
      const parent = one.parentPath === file ? base : join(base, relative(file, one.parentPath));
      for (const name of ["parentPath", "path"]) if (one[name] !== undefined) Object.defineProperty(one, name, { value: parent, writable: true, enumerable: Object.hasOwn(one, name), configurable: true });
    }
    return list;
  });
}
const reads = {
  readFile: (path, options) => at(path, (file) => nodeFs.readFileSync(file, options)),
  readdir: entries,
  stat: (path, options) => at(path, (file) => facts(nodeFs.statSync(file, options)), true),
  lstat: (path, options) => at(path, (file) => facts(nodeFs.lstatSync(file, options)), true),
  access: (path) => at(path, (file) => nodeFs.accessSync(file), true),
  realpath: (path) => at(path, (file) => { const found = nodeFs.realpathSync(file); return placed(found, packaged(`${resolve(ROOT, String(path))}/`)) ?? outside(String(path)); }, true),
};
// One after the other: the order in which the system finishes several reads is chance.
const promised = Object.fromEntries(Object.entries(reads).map(([name, run]) => [name, async (...args) => run(...args)]));
const called = Object.fromEntries(Object.entries(reads).map(([name, run]) => [name, (...args) => {
  const done = args.pop();
  let result;
  try { result = [null, run(...args)]; } catch (error) { if (stopped) throw error; result = [error]; }
  real.nextTick.call(real.process, done, ...result);
}]));
const synced = Object.fromEntries(Object.entries(reads).map(([name, run]) => [`${name}Sync`, run]));
/** Called without `new` too, as by packages that extend it the old way. */
function ReadStream(path, options) {
  if (!(this instanceof ReadStream)) return new ReadStream(path, options);
  const { encoding, start = 0, end = Infinity } = typeof options === "string" ? { encoding: options } : options ?? {};
  Readable.call(this, { encoding, read() { try { this.push(at(path, (file) => nodeFs.readFileSync(file)).subarray(start, end + 1)); this.push(null); } catch (error) { this.destroy(error); } } });
  this.path = path;
}
Object.setPrototypeOf(ReadStream.prototype, Readable.prototype);
Object.setPrototypeOf(ReadStream, Readable);
const createReadStream = (path, options) => new ReadStream(path, options);
const WRITES = /^(write|append|mkdir|mkdtemp|rm|unlink|rename|copy|cp|chmod|chown|lchown|lutimes|utimes|link|symlink|truncate|createWrite)/;
const files = (name) => (WRITES.test(name) ? `a getter calls ${name}(), and content can only be read here` : `a getter that reads content files also uses fs.${name}. Here it can use ${Object.keys(reads).join(", ")}, existsSync and createReadStream`);
for (const run of [synced.realpathSync, called.realpath]) run.native = run;
const promises = face(nodeFs.promises, { ...promised, constants: nodeFs.constants }, files);
const fs = face(nodeFs, { ...called, ...synced, existsSync: (path) => nodeFs.existsSync(allowed(path, true)), createReadStream, ReadStream, constants: nodeFs.constants, promises }, files);

// ------------------------------------------------------------------ the clock and chance

/** The code around a call, without spaces, where in it the call is, and the package it is in. */
function calling(at) {
  const by = at && packaged(at.file);
  if (!by) return undefined;
  const lines = nodeFs.readFileSync(actual(resolve(at.file)), "utf8").split("\n");
  const squeeze = (text) => text.replace(/\s+/g, "");
  const before = squeeze([...lines.slice(Math.max(0, at.line - 9), at.line - 1), lines[at.line - 1].slice(0, at.column - 1)].join("\n")).slice(-160);
  return { by, here: before.length, text: before + squeeze([lines[at.line - 1].slice(at.column - 1), ...lines.slice(at.line, at.line + 9)].join("\n")).slice(0, 160) };
}
/**
 * Uses in packages that were read and can't change an answer. Any other package may take a time or a random value and
 * keep it, but not look at it: comparing the answers of two runs isn't enough, as two times can give the same one.
 */
const HARMLESS = {
  // How long something took, compared with a limit alone. NaN is over no limit.
  clock: [[/^lodash/, /(\w+)=\w+\(\),(\w+)=\w+-\(\1-(\w+)\)/], [/(^|\/)vscode-textmate$/, /(\w+)=Date\.now\(\)[;,].{0,80}Date\.now\(\)-\1(>|;if\(\w+>)/]],
  // A mark no text contains, taken out again before the answer.
  chance: [[/./, /["'`](\\0|\0)[A-Z]+["'`]\+Math\.random\(\)/]],
  // How much to do at once, where reads come one after the other anyway.
  cpus: [[/^fast-glob$/, /CPU_COUNT=Math\.max\(os\.cpus\(\)\.length,1\)/]],
  // Only names that start with "debug_".
  names: [[/^debug$/, /Object\.keys\(process\.env\)\.filter\(.{1,24}return\/\^debug_\/i\.test\(/]],
};
const judged = new Map();
function harmless(kind) {
  const [at] = places();
  const key = at && `${kind} ${at.file}:${at.line}:${at.column}`;
  if (!judged.has(key)) {
    const call = calling(at);
    // The form has to be around this call, and not only near it.
    const around = (form) => { const from = new RegExp(form.source, `${form.flags}y`); for (let i = 0; i <= call.here; i++) { from.lastIndex = i; if (from.test(call.text) && from.lastIndex > call.here) return true; } return false; };
    judged.set(key, Boolean(call) && HARMLESS[kind].some(([name, form]) => name.test(call.by) && around(form)));
  }
  return judged.get(key);
}
/** The packages that got one. */
const takers = new Set();
/**
 * What a package gets that asks for such a value, and the app's own code can't even ask for. The first run stops when
 * anything looks into it. The second has a real one, as `typeof` and `Number.isFinite()` can't be seen: they then give
 * another answer there.
 */
function unused(why, value) {
  if (own()) stop(why);
  takers.add(packaged(places()[0].file));
  if (pass > 1) return value;
  // The message names who asked for it.
  const from = places();
  const no = () => stop(why, from);
  return new real.Proxy(Object.create(Object(value) === value ? Object.getPrototypeOf(value) : Object.prototype), { get: no, set: no, has: no, ownKeys: no, getOwnPropertyDescriptor: no, defineProperty: no, deleteProperty: no });
}
/** A package can look at the kind of a value without using it, and take another way in the first run. So the others are far in the past, far ahead, and now: an answer that holds between two dates differs in one of them. */
const MOMENT = [1e12, 1e12, Date.UTC(9999, 0), real.Date.now()][pass - 1];
const LUCK = [1 / 3, 1 / 3, 0.95, 0.02][pass - 1];
const time = () => (harmless("clock") ? NaN : unused(CLOCK, MOMENT));
const chance = () => (harmless("chance") ? pass / 5 : unused(CHANCE, LUCK));
real.Date.now = time;
const FixedDate = new real.Proxy(real.Date, {
  construct: (target, args, type) => (args.length ? Reflect.construct(target, args, type === FixedDate ? target : type) : unused(CLOCK, Reflect.construct(target, [MOMENT], type === FixedDate ? target : type))),
  apply: () => stop(CLOCK),
});
real.Date.prototype.constructor = FixedDate;
Math.random = chance;

/** `en-US` where code names no locale, as on a server. A desktop computer has its owner's. */
const LOCALE = "en-US";
for (const name of Object.getOwnPropertyNames(Intl)) {
  const own = Intl[name];
  if (typeof own !== "function" || !own.supportedLocalesOf) continue;
  const made = new real.Proxy(own, { construct: (target, [locale, ...rest], type) => Reflect.construct(target, [locale ?? LOCALE, ...rest], type === made ? target : type), apply: (target, that, [locale, ...rest]) => Reflect.apply(target, that, [locale ?? LOCALE, ...rest]) });
  own.prototype.constructor = made;
  Intl[name] = made;
}
for (const [type, at, names] of [[String, 0, ["toLocaleLowerCase", "toLocaleUpperCase"]], [String, 1, ["localeCompare"]], [Number, 0, ["toLocaleString"]], [BigInt, 0, ["toLocaleString"]], [Array, 0, ["toLocaleString"]], [Object.getPrototypeOf(Uint8Array), 0, ["toLocaleString"]], [real.Date, 0, ["toLocaleString", "toLocaleDateString", "toLocaleTimeString"]]]) for (const name of names) {
  const own = type.prototype[name];
  type.prototype[name] = { [name](...args) { args[at] ??= LOCALE; return Reflect.apply(own, this, args); } }[name];
}
const dates = Intl.DateTimeFormat.prototype;
const { get: format } = Object.getOwnPropertyDescriptor(dates, "format");
const { formatToParts } = dates;
Object.defineProperty(dates, "format", { configurable: true, get() { const own = Reflect.apply(format, this, []); return (date) => own(date === undefined ? stop(CLOCK) : date); } });
dates.formatToParts = function (date) { return Reflect.apply(formatToParts, this, [date === undefined ? stop(CLOCK) : date]); };
if (globalThis.Temporal) for (const name of Object.getOwnPropertyNames(Temporal.Now)) Temporal.Now[name] = () => stop(CLOCK);
Object.defineProperty(Event.prototype, "timeStamp", { configurable: true, get: () => stop(CLOCK) });
AbortSignal.timeout = () => stop(CLOCK);
URL.createObjectURL = () => stop(CHANCE);
// In the background these end at any moment.
const { Module: Wasm, Instance } = WebAssembly;
WebAssembly.compile = async (bytes) => new Wasm(bytes);
WebAssembly.instantiate = async (from, imports) => { if (from instanceof Wasm) return new Instance(from, imports); const module = new Wasm(from); return { module, instance: new Instance(module, imports) }; };
for (const name of ["compileStreaming", "instantiateStreaming"]) WebAssembly[name] = () => stop(NETWORK);
Atomics.waitAsync = () => stop(CLOCK);
/** A timer a package sets while it loads, such as one that clears a cache, never runs. */
const timer = () => { if (opened || own()) stop(CLOCK); const made = { ref: () => made, unref: () => made, hasRef: () => false, refresh: () => made, close: () => made }; return made; };

// ------------------------------------------------------------------ process

/** Asking for all variables gives this machine's, or none where the original site had some. */
const WHOLE = "a getter that reads content files also goes through all of process.env, which differs between this machine and the site. Read single variables, in the function that calls it";
const env = (read) => {
  const named = (value) => ({ value, writable: true, enumerable: true, configurable: true });
  return new real.Proxy({ NODE_ENV: "production" }, {
    get: (target, name) => read(target, name),
    has: (target, name) => read(target, name) !== undefined,
    getOwnPropertyDescriptor(target, name) { const value = read(target, name, true); return value === undefined ? undefined : named(value); },
    ownKeys: () => (harmless("names") ? ["NODE_ENV", ...[...given].filter((name) => /^debug_/i.test(name))] : stop(WHOLE)),
    set: (target, name, value) => { if (own()) stop(machine(`process.env.${String(name)}`)); target[name] = String(value); return true; },
  });
};
/** The app's own code gets NODE_ENV alone, wherever it passes the object on to. */
const ownEnv = env((target, name) => (name === "NODE_ENV" || typeof name === "symbol" ? target[name] : stop(variable(name))));
/** What a terminal can show, and whether this is a build server. Neither is here, whatever this machine is. */
const TERMINAL = /^(CI|TERM|COLORTERM|TERM_PROGRAM|TERM_PROGRAM_VERSION|FORCE_COLOR|NO_COLOR|FORCE_HYPERLINK)$/;
/** A package may ask for a setting of its own that is set nowhere. */
const packageEnv = env((target, name, only) => (Object.hasOwn(target, name) || TERMINAL.test(String(name)) || typeof name === "symbol" ? target[name] : own() || given.has(windows ? name.toUpperCase() : name) ? stop(variable(name)) : only ? undefined : target[name]));
const output = { isTTY: false, writable: true, write: (text) => { real.process.stderr.write(text); return true; }, on: () => output, once: () => output };
const shared = { cwd: () => ROOT };
/** Another version of Node after the first run, so none gets into an answer. */
const version = (text) => (pass > 1 ? text.replace(/\d+(?=\D*$)/, (last) => Number(last) + 1) : text);
const ownProcess = new real.Proxy({}, {
  get: (_, name) => (name === "env" ? ownEnv : name === "cwd" ? shared.cwd : typeof name === "symbol" ? undefined : stop(machine(`process.${name}`))),
  has: (_, name) => stop(machine(`process.${String(name)}`)), ownKeys: () => stop(machine("process")), set: (_, name) => stop(machine(`process.${String(name)}`)),
  getOwnPropertyDescriptor: (_, name) => stop(machine(`process.${String(name)}`)), defineProperty: (_, name) => stop(machine(`process.${String(name)}`)),
});
const quiet = () => packageProcess;
const parts = Object.assign(Object.create(null), {
  ...shared, env: packageEnv, platform: windows ? "win32" : "linux", version: version(process.version), versions: Object.fromEntries(Object.entries(process.versions).map(([name, text]) => [name, version(text)])), release: { name: "node" }, title: "node", [Symbol.toStringTag]: "process", arch: "x64", pid: 1, argv: ["node", "getters"], argv0: "node", execArgv: [],
  stdout: output, stderr: output, nextTick: (...args) => real.nextTick.apply(real.process, args), emitWarning: () => {}, getBuiltinModule: (name) => builtin(name, false),
  ...Object.fromEntries(["on", "once", "off", "addListener", "removeListener", "removeAllListeners", "prependListener", "setMaxListeners"].map((name) => [name, quiet])), listeners: () => [], listenerCount: () => 0,
});
parts.hrtime = Object.assign(() => unused(CLOCK, [MOMENT / 1000, 0]), { bigint: () => unused(CLOCK, BigInt(MOMENT) * 1_000_000n) });
parts.uptime = time;
/** What a package may ask of its process. */
const packageProcess = new real.Proxy(parts, {
  get(target, name) {
    if (name in target) return target[name];
    if (typeof name === "symbol" || !(name in real.process)) return undefined;
    const why = machine(`process.${name}`);
    return typeof real.process[name] === "function" ? closed(real.process[name], why) : stop(why);
  },
  has: (_, name) => name in real.process,
  ownKeys: () => stop(machine("process")),
});

// ------------------------------------------------------------------ modules

const WHOLE_MODULES = ["assert", "assert/strict", "diagnostics_channel", "events", "path", "path/posix", "path/win32", "punycode", "querystring", "stream", "stream/consumers", "stream/promises", "stream/web", "string_decoder", "url", "util/types"];
const LISTED = {
  async_hooks: ["AsyncLocalStorage", "AsyncResource"],
  crypto: ["createHash", "Hash", "createHmac", "Hmac", "hash", "getHashes", "timingSafeEqual", "createSecretKey", "createCipheriv", "createDecipheriv", "pbkdf2Sync", "scryptSync", "hkdfSync", "constants"],
  buffer: ["Buffer", "Blob", "atob", "btoa", "constants", "kMaxLength", "kStringMaxLength", "INSPECT_MAX_BYTES", "isUtf8", "isAscii", "transcode"],
  zlib: ["constants", "codes", "crc32", ...["deflate", "inflate", "gzip", "gunzip", "deflateRaw", "inflateRaw", "unzip", "brotliCompress", "brotliDecompress"].map((name) => `${name}Sync`)],
  http: ["STATUS_CODES", "METHODS"], http2: ["constants"], readline: ["createInterface"], module: ["createRequire", "builtinModules", "isBuiltin"],
};
/** Later after the first run, so what counts these gets another answer there. */
function soon(run, ...args) {
  if (own()) stop(TURN);
  if (pass === 1) return real.setImmediate(run, ...args);
  const made = { ref: () => made, unref: () => made, hasRef: () => true, next: real.setImmediate(() => { made.next = real.setImmediate(run, ...args); }) };
  return made;
}
const timers = { setTimeout: timer, setInterval: timer, setImmediate: soon, clearTimeout() {}, clearInterval() {}, clearImmediate: (one) => real.clearImmediate(one?.next ?? one) };
const write = (...args) => output.write(`${real.builtin("node:util").format(...args)}\n`);
const quietly = Object.fromEntries(Object.keys(console).map((name) => [name, () => {}]));
const logger = { ...quietly, ...Object.fromEntries(["log", "info", "warn", "error", "debug", "trace"].map((name) => [name, write])) };
const STANDINS = {
  fs: () => fs, "fs/promises": () => promises, console: () => logger,
  os: (module) => face(module, { EOL: "\n", platform: () => parts.platform, cpus: () => (harmless("cpus") ? [{}] : stop(machine("os.cpus"))) }, (name) => machine(`os.${name}`)),
  // Says that an object can't go to another thread, and there is none.
  worker_threads: (module) => face(module, { markAsUncloneable() {}, markAsUntransferable() {} }, (name) => machine(`${name} from node:worker_threads`)),
  tty: (module) => face(module, { isatty: () => false }, (name) => machine(`tty.${name}`)),
  timers: (module) => face(module, timers, () => CLOCK),
  // The place of the code on this machine.
  util: (module) => face(module, pick(module, Object.keys(module).filter((name) => name !== "getCallSites")), () => machine("util.getCallSites")),
};
const reason = (id) => (/^(net|tls|https?|http2|dns|dgram)(\/|$)|^_(http|tls)/.test(id) ? NETWORK : /^(perf_hooks|timers)/.test(id) ? CLOCK : undefined);
const made = new Map();
function builtin(name, ownCode) {
  const id = String(name).replace(/^node:/, "");
  if (id === "process") return ownCode ? ownProcess : packageProcess;
  if (!made.has(id)) {
    const module = real.builtin(`node:${id}`);
    const why = (part) => (id === "crypto" && /random|generate|webcrypto|subtle/i.test(part) ? CHANCE : reason(id) ?? machine(`${part} from node:${id}`));
    made.set(id, id in STANDINS ? STANDINS[id](module) : WHOLE_MODULES.includes(id) ? module : face(module, pick(module, LISTED[id] ?? []), why));
  }
  return made.get(id);
}

const { isBuiltin } = Module;
const PREFIX = "spacepress-builtin:";
const FACE = Symbol.for("spacepress.builtin");
const importing = (context) => [...context.conditions ?? []].includes("import");
/** The text of a module that exports these names of the object `value` stands for. */
const exporting = (value, names) => `const all = ${value};\nexport default all;\n${names.map((name, i) => `const v${i} = all[${JSON.stringify(name)}];\nexport { v${i} as ${JSON.stringify(name)} };`).join("\n")}`;
const named = (value) => Object.keys(Object(value)).filter((name) => /^[A-Za-z_$][\w$]*$/.test(name) && name !== "default");
/** What a module asks for, with its own place on this machine. A package's name stays as it is. */
function wanted(name, from) {
  const path = name.startsWith("file:") ? fileURLToPath(name) : isAbsolute(name) ? name : /^\.\.?(\/|\\|$)/.test(name) && from ? resolve(dirname(from), name) : undefined;
  return path === undefined ? undefined : actual(path) ?? outside(slashes(path));
}
/** Where a found module is for the code here. */
const shown = (file, name) => placed(file, name) ?? outside(cleaned(file));
// Every require() asks this, and require.resolve() too.
const { _resolveFilename: find, _resolveLookupPaths: lookup } = Module;
let finding = false;
Module._resolveFilename = (name, parent, isMain, options) => {
  if (isBuiltin(name)) return find.call(Module, name, parent, isMain, options);
  const from = parent?.filename ?? join(ROOT, "data", "getters.mjs");
  const filename = actual(from) ?? outside(slashes(from));
  const path = wanted(name, from);
  finding = true;
  try {
    return shown(find.call(Module, path === undefined ? name : path + (/[\\/]$/.test(name) ? sep : ""), { id: filename, filename, paths: Module._nodeModulePaths(dirname(filename)) }, false, options?.paths ? { ...options, paths: options.paths.map((one) => actual(resolve(ROOT, one)) ?? outside(one)) } : options), path === undefined ? name : undefined);
  } catch (error) { throw stopped ?? cleanError(error); } finally { finding = false; }
};
// Without the folders that this machine keeps modules for every project in.
Module._resolveLookupPaths = (name, parent) => lookup.call(Module, name, parent)?.filter((path) => (finding ? basename(path) === "node_modules" || /^\.\.?([\\/]|$)/.test(name) : under(ROOT, path))) ?? null;
// `module.constructor` in a CommonJS file.
const { load } = Module.prototype;
Module.prototype.load = function (...args) {
  Object.defineProperty(this, "constructor", { value: builtin("module"), writable: true, configurable: true });
  return Reflect.apply(load, this, args);
};
Module.globalPaths = [];
registerHooks({
  resolve(name, context, next) {
    if (isBuiltin(name)) return { url: `${PREFIX}${name.replace(/^node:/, "")}?${packaged(context.parentURL) ? "package" : "app"}-${importing(context) ? "module" : "commonjs"}`, format: importing(context) ? "module" : "commonjs", shortCircuit: true };
    if (!importing(context) || /^data:/.test(name)) return next(name, context);
    const from = context.parentURL?.startsWith("file:") ? fileURLToPath(context.parentURL) : undefined;
    const path = wanted(name, from);
    try {
      const found = next(path === undefined ? name : pathToFileURL(path).href, { ...context, parentURL: from ? pathToFileURL(actual(from)).href : context.parentURL });
      return { ...found, url: pathToFileURL(shown(fileURLToPath(found.url), path === undefined ? name : undefined)).href, shortCircuit: true };
    } catch (error) { throw stopped ?? cleanError(error); }
  },
  load(url, context, next) {
    if (url.startsWith(PREFIX)) {
      const [id, by, format] = url.slice(PREFIX.length).split(/[?-]/);
      const made = `globalThis[Symbol.for("spacepress.builtin")](${JSON.stringify(id)}, ${by === "app"})`;
      // Reading the names of the app's own process is what stops the build.
      return { format, shortCircuit: true, source: format === "commonjs" ? `module.exports = ${made};` : exporting(made, id !== "process" ? named(real.builtin(`node:${id}`)) : by === "app" ? ["cwd", "env"] : Object.keys(parts)) };
    }
    if (!url.startsWith("file:")) return next(url, context);
    const path = fileURLToPath(url);
    // The app's scripts and data, or a package's. A script isn't content.
    const count = opened?.length;
    const file = allowed(path);
    if (opened && !/\.json$/.test(file)) opened.length = count;
    if (/\.node$/.test(file)) stop(machine("a compiled add-on"));
    let loaded;
    try { loaded = next(pathToFileURL(file).href, context); } catch (error) { throw stopped ?? cleanError(error); }
    if (loaded.format?.startsWith("commonjs") && importing(context)) {
      // require() finds its modules by the names above. An import of this kind of file has its own way in some versions.
      const value = createRequire(path)(path);
      return { format: "module", shortCircuit: true, source: `import { createRequire } from "node:module";\n${exporting(`createRequire(import.meta.url)(${JSON.stringify(path)})`, named(value))}` };
    }
    return { format: loaded.format, source: loaded.source ?? nodeFs.readFileSync(file), shortCircuit: true };
  },
});

// ------------------------------------------------------------------ globals

const SAME = new Set(`Object Function Array Number parseFloat parseInt Infinity NaN undefined Boolean String Symbol Promise RegExp Error AggregateError
  EvalError RangeError ReferenceError SyntaxError TypeError URIError SuppressedError globalThis global JSON Math Intl Temporal ArrayBuffer SharedArrayBuffer Atomics
  Uint8Array Int8Array Uint16Array Int16Array Uint32Array Int32Array Float16Array Float32Array Float64Array Uint8ClampedArray BigUint64Array BigInt64Array
  DataView Map BigInt Set Iterator WeakMap WeakSet Proxy Reflect DisposableStack AsyncDisposableStack decodeURI decodeURIComponent encodeURI encodeURIComponent
  escape unescape eval isFinite isNaN WebAssembly queueMicrotask structuredClone atob btoa URL URLSearchParams URLPattern TextEncoder TextDecoder
  AbortController AbortSignal EventTarget Event CustomEvent DOMException Buffer Blob Headers ReadableStream ReadableStreamDefaultReader ReadableStreamBYOBReader
  ReadableStreamBYOBRequest ReadableByteStreamController ReadableStreamDefaultController TransformStream TransformStreamDefaultController WritableStream
  WritableStreamDefaultController WritableStreamDefaultWriter ByteLengthQueuingStrategy CountQueuingStrategy TextEncoderStream TextDecoderStream
  Response`.split(/\s+/));
/** Newer Node versions have these, and code that asks whether they are there goes on without. */
const ABSENT = ["navigator", "Navigator", "localStorage", "sessionStorage", "Storage", "gc"];
const performance = { now: time, mark: () => ({}), measure: () => ({}), clearMarks() {}, clearMeasures() {}, get timeOrigin() { return time(); } };
/** These work in the background, so which of two ends first is chance. Packages use them one at a time. */
const background = (type) => new real.Proxy(type, { construct: (target, args) => (own() ? stop(machine(type.name)) : Reflect.construct(target, args)) });
const standins = {
  ...timers, CompressionStream: background(CompressionStream), DecompressionStream: background(DecompressionStream), console: logger, performance, Date: FixedDate,
  // When memory is freed is chance too.
  WeakRef: class WeakRef { #value; constructor(value) { this.#value = value; } deref() { return this.#value; } },
  FinalizationRegistry: class FinalizationRegistry { register() {} unregister() { return false; } },
};
for (const name of ABSENT) delete globalThis[name];
const define = (name, value) => Object.defineProperty(globalThis, name, { value, writable: true, configurable: true, enumerable: false });
for (const name of Object.getOwnPropertyNames(globalThis)) {
  if (SAME.has(name) || name === "process") continue;
  define(name, Object.hasOwn(standins, name) ? standins[name] : closed(globalThis[name], /^(crypto|Crypto|SubtleCrypto)/.test(name) ? CHANCE : /fetch|Socket|EventSource|Request|Response/.test(name) ? NETWORK : /^Performance/.test(name) ? CLOCK : machine(name)));
}
Object.defineProperty(globalThis, "process", { configurable: true, enumerable: false, get: () => (own() ? ownProcess : packageProcess), set: () => stop(machine("process")) });
Object.defineProperty(globalThis, FACE, { value: builtin });

// ------------------------------------------------------------------ answers

/** Everything below a folder, without hidden files. */
function listed(folder) {
  const out = [];
  for (const entry of nodeFs.readdirSync(join(home, folder), { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    out.push(`${folder}/${entry.name}`);
    if (entry.isDirectory()) out.push(...listed(`${folder}/${entry.name}`));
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
    if (JSON.stringify(value)?.includes(JSON.stringify(ROOT).slice(1, -1))) throw Object.assign(new Error(`${getter.name}() answers with the path of the project's folder, which the site doesn't have. Answer with a path below the project instead`), { fatal: true });
    if (why) throw Object.assign(new Error(`${getter.name}(${args.map((item) => JSON.stringify(item)).join(", ")}): ${why}`), { fatal: true });
    return { text: value === undefined ? null : JSON.stringify(value), paths };
  } catch (error) {
    const paths = opened ?? [];
    opened = undefined;
    if (stopped) throw stopped;
    if (error.fatal) throw error;
    return { error: String(error?.message ?? error).split(ROOT + sep).join(""), paths };
  }
}

const watched = new Set();
const plain = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every answer a getter can give. Its arguments become part of a path, so the files there say which ones exist. */
async function answers(getter) {
  const count = getter.params;
  if (!count) {
    const only = await ask(getter, []);
    if (only.error) throw new Error(`${getter.name}() failed: ${only.error}`);
    for (const path of only.paths) watched.add(path.split("/")[0]);
    return { found: [["", only]], missing: only };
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
  for (const entry of listed(folder)) {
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
    if (!same(own, probe)) found.set(args.join("\n"), own);
  }
  if (!found.size) throw new Error(`${getter.name}() found nothing in ${folder}/`);
  return { found: [...found], missing: probe };
}

const out = [];
/** Stopped while loading. Another file may find the same module loaded, with what it made of that. */
let broken;
for (const { load, getters } of list) {
  stopped = broken;
  try {
    const made = await import(new URL(load, import.meta.url)).finally(() => { broken = stopped; });
    if (stopped) throw stopped;
    const answered = [];
    for (const { name, params } of getters) answered.push(await answers({ name, params, run: made[name] }));
    out.push({ getters: answered.map(({ found, missing }) => { const bare = ({ text, error }) => ({ text, error }); return { found: found.map(([key, one]) => [key, bare(one)]), missing: bare(missing) }; }) });
  } catch (error) { out.push({ failed: String((stopped ?? error)?.message ?? error) }); }
}
// Whatever a package left running ends here.
real.process.stdout.write(JSON.stringify({ files: out, watched: [...watched], takers: [...takers] }), () => real.process.exit());
