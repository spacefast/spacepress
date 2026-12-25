// Runs the functions that read content files, in a process of their own. The site keeps their answers, so an answer
// may depend on the app's code, its packages and its files, and on nothing else: not on this machine, its variables,
// the clock, chance or the network. Every built-in module and global is therefore one of three things here: it gives
// the same everywhere and is listed below, it has a stand-in that does, or using it stops the build.
// data/content.mjs starts this twice, with other seeds for what is left to chance inside Node, and compares the answers.
import nodeFs from "node:fs";
import { registerHooks } from "node:module";
import { join, relative, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const realRoot = nodeFs.realpathSync(root);
const real = { process, Error, Proxy, Date, JSON, nextTick: process.nextTick, builtin: process.getBuiltinModule };
// Next.js builds on a server, whose clock has no time zone of its own.
process.env.TZ = "UTC";
const windows = process.platform === "win32";
/** `list`: the scripts and their getters. `set`: names of variables this machine or the app's .env files give a value. `names`: source files by script. */
const { list, set, names } = JSON.parse(nodeFs.readFileSync(0, "utf8"));
const given = new Set(set);
/** Where an imported image has its address on the site, which isn't known here. */
const IMAGE = "/spacepress-image/";
/** The files and folders a getter asked for during one call, or undefined between calls. */
let opened;
/** What a getter did that it can't do here. Kept, because the getter may catch the error. */
let stopped;

/** The files whose code is running, the innermost first, without Node's own. */
function running() {
  const { prepareStackTrace, stackTraceLimit } = real.Error;
  real.Error.prepareStackTrace = (_, sites) => sites;
  real.Error.stackTraceLimit = 50;
  const sites = new real.Error().stack;
  Object.assign(real.Error, { prepareStackTrace, stackTraceLimit });
  return sites.map((site) => site.getFileName() ?? "").filter((file) => file && !file.startsWith("node:") && file !== import.meta.url)
    .map((file) => (file.startsWith("file:") ? fileURLToPath(file) : file).split(sep).join("/"));
}
/** The npm package a file belongs to. The project itself may be below a node_modules folder. */
function packaged(file = "") {
  const path = file.startsWith("file:") ? fileURLToPath(file).split(sep).join("/") : file;
  const home = `${root.split(sep).join("/")}/`;
  return /.*\/node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(path.startsWith(home) ? path.slice(home.length - 1) : path)?.[1];
}
/** Code that isn't plainly a package's counts as the app's own. */
const own = () => !packaged(running()[0]);
function stop(why) {
  if (!stopped) {
    const files = running();
    const app = files.find((file) => !packaged(file));
    const path = app && relative(root, app).split(sep).join("/");
    const place = [packaged(files[0]) && `the package ${packaged(files[0])}`, path && (names[path] ?? path)].filter(Boolean).join(", called in ");
    stopped = new real.Error(`${why}${place ? ` (${place})` : ""}`);
  }
  throw stopped;
}
const CLOCK = "a getter that reads content files also reads the clock, and the site would keep the answer of this moment. Read the time in the function that calls it";
const CHANCE = "a getter that reads content files also uses a random value, which would be the same for every visitor";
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
    const { value } = Object.getOwnPropertyDescriptor(module, name);
    out[name] = closed(value !== null && /^(function|object)$/.test(typeof value) ? value : {}, why(name));
  }
  return Object.assign(out, open);
}
const pick = (module, list) => Object.fromEntries(list.filter((name) => name in module).map((name) => [name, module[name]]));

// ------------------------------------------------------------------ files

const inside = (path) => path && path !== ".." && !path.startsWith("../") && !/^([A-Za-z]:|\/)/.test(path) && !path.split("/").some((part) => part.startsWith(".") || part === "node_modules");
const below = (top, path) => relative(top, path).split(sep).join("/");
/** The path as given, once it is known to be a content file or part of a package. */
function allowed(path) {
  if (typeof path === "number") stop(machine("an open file"));
  const full = resolve(root, path instanceof URL ? fileURLToPath(path) : String(path));
  let actual;
  try { actual = nodeFs.realpathSync(full); } catch { /* No such file. */ }
  if (packaged(full.split(sep).join("/")) && (!actual || packaged(actual.split(sep).join("/")))) return full;
  const name = below(root, full);
  opened?.push(name);
  if (!inside(name) || (actual && !inside(below(realRoot, actual)))) stop(`a getter reads ${name || "the project's folder"}, which isn't a content file of this project`);
  return full;
}
const TIMES = ["dev", "ino", "mode", "nlink", "uid", "gid", "rdev", "blksize", "blocks", "atime", "mtime", "ctime", "birthtime", "atimeMs", "mtimeMs", "ctimeMs", "birthtimeMs", "atimeNs", "mtimeNs", "ctimeNs", "birthtimeNs"];
/** What a file is and how long. When it was written, and by whom, differs between two copies of a project. */
function facts(stat) {
  if (!stat) return stat;
  const out = { size: stat.size };
  for (const name of ["isFile", "isDirectory", "isSymbolicLink", "isFIFO", "isSocket", "isBlockDevice", "isCharacterDevice"]) out[name] = () => stat[name]();
  for (const name of TIMES) Object.defineProperty(out, name, { enumerable: true, get: () => stop(/^(a|m|c|birth)time/.test(name) ? CLOCK : machine(`a file's \`${name}\``)) });
  return out;
}
const reads = {
  readFile: (path, options) => nodeFs.readFileSync(allowed(path), options),
  readdir: (path, options) => nodeFs.readdirSync(allowed(path), options),
  stat: (path, options) => facts(nodeFs.statSync(allowed(path), options)),
  lstat: (path, options) => facts(nodeFs.lstatSync(allowed(path), options)),
  access: (path) => nodeFs.accessSync(allowed(path)),
  realpath: (path) => { allowed(path); return nodeFs.realpathSync(path); },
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
function createReadStream(path, options) {
  const { encoding, start = 0, end = Infinity } = typeof options === "string" ? { encoding: options } : options ?? {};
  const full = allowed(path);
  return new Readable({ encoding, read() { try { this.push(nodeFs.readFileSync(full).subarray(start, end + 1)); this.push(null); } catch (error) { this.destroy(error); } } });
}
const WRITES = /^(write|append|mkdir|mkdtemp|rm|unlink|rename|copy|cp|chmod|chown|lchown|lutimes|utimes|link|symlink|truncate|createWrite)/;
const files = (name) => (WRITES.test(name) ? `a getter calls ${name}(), and content can only be read here` : `a getter that reads content files also uses fs.${name}. Here it can use ${Object.keys(reads).join(", ")}, existsSync and createReadStream`);
const promises = face(nodeFs.promises, { ...promised, constants: nodeFs.constants }, files);
const fs = face(nodeFs, { ...called, ...synced, existsSync: (path) => nodeFs.existsSync(allowed(path)), createReadStream, constants: nodeFs.constants, promises }, files);

// ------------------------------------------------------------------ the clock and chance

// A package can keep what it reads while it loads, so there is no moment at which these may answer.
const now = () => stop(CLOCK);
const chance = () => stop(CHANCE);
real.Date.now = () => now();
const FixedDate = new real.Proxy(real.Date, {
  construct: (target, args, type) => Reflect.construct(target, args.length ? args : [now()], type === FixedDate ? target : type),
  apply: () => now(),
});
real.Date.prototype.constructor = FixedDate;
Math.random = () => chance();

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
Object.defineProperty(dates, "format", { configurable: true, get() { const own = Reflect.apply(format, this, []); return (date) => own(date === undefined ? now() : date); } });
dates.formatToParts = function (date) { return Reflect.apply(formatToParts, this, [date === undefined ? now() : date]); };
if (globalThis.Temporal) for (const name of Object.getOwnPropertyNames(Temporal.Now)) Temporal.Now[name] = () => stop(CLOCK);
Object.defineProperty(Event.prototype, "timeStamp", { configurable: true, get: () => stop(CLOCK) });
AbortSignal.timeout = () => stop(CLOCK);
URL.createObjectURL = () => stop(CHANCE);
Atomics.waitAsync = () => stop(CLOCK);
/** A timer a package sets while it loads, such as one that clears a cache, never runs. */
const timer = () => { if (opened || !packaged(running()[0])) stop(CLOCK); const made = { ref: () => made, unref: () => made, hasRef: () => false, refresh: () => made, close: () => made }; return made; };

// ------------------------------------------------------------------ process

/** Asking for all variables gives this machine's, or none where the original site had some. */
const WHOLE = "a getter that reads content files also goes through all of process.env, which differs between this machine and the site. Read single variables, in the function that calls it";
const env = (read) => {
  const named = (value) => ({ value, writable: true, enumerable: true, configurable: true });
  return new real.Proxy({ NODE_ENV: "production" }, {
    get: (target, name) => read(target, name),
    has: (target, name) => read(target, name) !== undefined,
    getOwnPropertyDescriptor(target, name) { const value = read(target, name, true); return value === undefined ? undefined : named(value); },
    ownKeys: () => stop(WHOLE),
    set: (target, name, value) => { if (own()) stop(machine(`process.env.${String(name)}`)); target[name] = String(value); return true; },
  });
};
/** The app's own code gets NODE_ENV alone, wherever it passes the object on to. */
const ownEnv = env((target, name) => (name === "NODE_ENV" || typeof name === "symbol" ? target[name] : stop(variable(name))));
/** A package may ask for a setting of its own that is set nowhere. */
const packageEnv = env((target, name, only) => (Object.hasOwn(target, name) || typeof name === "symbol" ? target[name] : own() || given.has(windows ? name.toUpperCase() : name) ? stop(variable(name)) : only ? undefined : target[name]));
const output = { isTTY: false, writable: true, write: (text) => { real.process.stderr.write(text); return true; }, on: () => output, once: () => output };
const shared = { cwd: () => root };
const ownProcess = new real.Proxy({}, {
  get: (_, name) => (name === "env" ? ownEnv : name === "cwd" ? shared.cwd : typeof name === "symbol" ? undefined : stop(machine(`process.${name}`))),
  has: (_, name) => stop(machine(`process.${String(name)}`)), ownKeys: () => stop(machine("process")), set: (_, name) => stop(machine(`process.${String(name)}`)),
  getOwnPropertyDescriptor: (_, name) => stop(machine(`process.${String(name)}`)), defineProperty: (_, name) => stop(machine(`process.${String(name)}`)),
});
const quiet = () => packageProcess;
const parts = Object.assign(Object.create(null), {
  ...shared, env: packageEnv, platform: windows ? "win32" : "linux", version: process.version, versions: { ...process.versions }, release: { name: "node" }, title: "node", [Symbol.toStringTag]: "process", arch: "x64", pid: 1, argv: ["node", "getters"], argv0: "node", execArgv: [],
  stdout: output, stderr: output, nextTick: (...args) => real.nextTick.apply(real.process, args), emitWarning: () => {}, getBuiltinModule: (name) => builtin(name, false),
  ...Object.fromEntries(["on", "once", "off", "addListener", "removeListener", "removeAllListeners", "prependListener", "setMaxListeners"].map((name) => [name, quiet])), listeners: () => [], listenerCount: () => 0,
});
parts.hrtime = Object.assign(() => now(), { bigint: () => now() });
parts.uptime = () => now();
/** What a package may ask of its process. Only Node's version is this machine's. */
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
  http: ["STATUS_CODES", "METHODS"], module: ["createRequire", "builtinModules", "isBuiltin"],
};
const timers = { setTimeout: timer, setInterval: timer, setImmediate, clearTimeout() {}, clearInterval() {}, clearImmediate };
const write = (...args) => output.write(`${real.builtin("node:util").format(...args)}\n`);
const quietly = Object.fromEntries(Object.keys(console).map((name) => [name, () => {}]));
const logger = { ...quietly, ...Object.fromEntries(["log", "info", "warn", "error", "debug", "trace"].map((name) => [name, write])) };
const STANDINS = {
  fs: () => fs, "fs/promises": () => promises, console: () => logger,
  os: (module) => face(module, { EOL: "\n", platform: () => parts.platform }, (name) => machine(`os.${name}`)),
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

const { isBuiltin } = real.builtin("node:module");
const PREFIX = "spacepress-builtin:";
const FACE = Symbol.for("spacepress.builtin");
registerHooks({
  resolve(name, context, next) {
    if (!isBuiltin(name)) {
      const found = next(name, context);
      if (/\.node$/.test(found.url)) stop(machine("a compiled add-on"));
      return found;
    }
    const by = packaged(context.parentURL) ? "package" : "app";
    const process = /^(node:)?process$/.test(name);
    // Importing takes a name out of the module, and reading this one's names is what stops the build.
    const format = process && context.conditions.includes("import") ? "module" : "commonjs";
    return { url: `${PREFIX}${name.replace(/^node:/, "")}?${by}-${format}`, format, shortCircuit: true };
  },
  load(url, context, next) {
    if (!url.startsWith(PREFIX)) return next(url, context);
    const [id, by, format] = url.slice(PREFIX.length).split(/[?-]/);
    const made = `globalThis[Symbol.for("spacepress.builtin")](${JSON.stringify(id)}, ${by === "app"})`;
    if (format === "module") return { format, shortCircuit: true, source: `const made = ${made};\nexport default made;\nexport const { ${by === "app" ? "cwd, env" : Object.keys(parts).join(", ")} } = made;` };
    const names = Object.keys(real.builtin(`node:${id}`)).filter((name) => /^[A-Za-z_$][\w$]*$/.test(name) && name !== "default");
    // The second line only tells an import statement which names there are.
    return { format, shortCircuit: true, source: `module.exports = ${made};\n0 && (module.exports = { ${names.join(", ")} });` };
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
  WritableStreamDefaultController WritableStreamDefaultWriter ByteLengthQueuingStrategy CountQueuingStrategy TextEncoderStream TextDecoderStream`.split(/\s+/));
/** Newer Node versions have these, and code that asks whether they are there goes on without. */
const ABSENT = ["navigator", "Navigator", "localStorage", "sessionStorage", "Storage", "gc"];
const performance = { now, mark: () => ({}), measure: () => ({}), clearMarks() {}, clearMeasures() {}, get timeOrigin() { return now(); } };
const standins = {
  ...timers, console: logger, performance, Date: FixedDate,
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
  for (const entry of nodeFs.readdirSync(join(root, folder), { withFileTypes: true })) {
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
    if (JSON.stringify(value)?.includes(JSON.stringify(root).slice(1, -1))) throw Object.assign(new Error(`${getter.name}() answers with the project's path on this machine. Answer with a path below the project instead`), { fatal: true });
    if (why) throw Object.assign(new Error(`${getter.name}(${args.map((item) => JSON.stringify(item)).join(", ")}): ${why}`), { fatal: true });
    return { text: value === undefined ? null : JSON.stringify(value), paths };
  } catch (error) {
    const paths = opened ?? [];
    opened = undefined;
    if (stopped) throw stopped;
    if (error.fatal) throw error;
    return { error: String(error?.message ?? error).split(root + sep).join(""), paths };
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
real.process.stdout.write(JSON.stringify({ files: out, watched: [...watched] }), () => real.process.exit());
