// Values Node kept from one request to the next, such as a request counter or a used-code list. PHP starts
// fresh each time, so a limit counted in one never triggers. This runs the server code on paper: it works out
// which objects each expression can hold, and whether each was made while files load or for one request.
// Request code that changes an object or a variable from loading is refused.
import traversal from '@babel/traverse';
import { isFunction, keyOf, line, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { origin, through } from './serverjs.mjs';

const traverse = traversal.default ?? traversal;
const CHANGES = /^(push|pop|shift|unshift|splice|reverse|fill|copyWithin|set|add|delete|clear|append|set[A-Z]\w*)$/;
/** Packages that keep their values in memory. Others keep them in a database or only hold a connection. */
const REMOTE = /redis|upstash|valkey|memcached|dynamo|[-/]kv\b/i;
const HOLDS = /(^|[-/@])(cache|memoize|limit|rate|throttle|quota|memory|bottleneck|keyv|map|ttl\w*|queue|zustand|redux|reduxjs|rxjs|xstate|memoizee|lokijs|nedb\w*|pglite|slow-down|brute|bloom\w*|denque|mnemonist|sql\.js|yjs|react-query|unstorage|minisearch|async-mutex|discordjs|dataloader|tsyringe|awilix|inversify|lowdb|conf|store|nanostores|valtio|jotai)([-/].*)?$|lru|ratelimit|rate-limit|limiter|node-cache/i;
const MEMORY = { test: (spec) => HOLDS.test(spec) && !REMOTE.test(spec) };
/** lodash's helpers that count their calls or remember an answer. */
const COUNTS = /^(lodash|underscore|ramda)\b.*[/#.](before|after|throttle|debounce)$/;
const REMEMBERS = /^(lodash|underscore|ramda)\b.*[/#.](memoize|once|before|after|throttle|debounce)$/;
const LIMITS = /limit|rate|throttle|quota|bottleneck|slow-down|brute/i;
const READS = /^(get|has|peek|keys|values|entries|size|getTtl|on|once)$/;
/** Package functions that answer for one visitor, or change what they are given. */
const ASKS = /^next(\/|$)|auth|clerk|kinde|session|cookie|^@tanstack\/.*start/i;
const FILLS = /^(set|update|unset|push|pull\w*|remove|reverse|fill|assign\w*|merge\w*|defaults\w*|extend|append|add|insert)$/;
/** Package functions that give back what they were given, or something in it. */
const PICKS = /^(find\w*|head|first|last|nth|at|sample|get|prop|path|max\w*|min\w*|identity|tap|result)$/;
/** Methods that leave the object they are called on as it was. */
const PURE = /^(get\w*|has\w*|is[A-Z]\w*|to[A-Z]\w*|format\w*|resolvedOptions|select|of|compare|segment|supportedLocalesOf|encode|decode|test|exec|match\w*|replace\w*|split|trim\w*|pad\w*|starts\w*|ends\w*|substr\w*|char\w*|code\w*|repeat|normalize|search|localeCompare|read(?!er)\w*|sub\w*|equals|includes|indexOf|lastIndexOf|join|size|union|intersection|difference|symmetricDifference|valueOf|json|text|arrayBuffer|blob|formData|clone|stringify|parse|description|url|href|log|info|warn|error|debug)$/;
const COPIES = /clone|copy/i;
/** Package functions that answer with a new list or object holding what they were given. */
const LISTS = /^(\w+By|filter|map\w*|flatMap|uniq\w*|chunk|compact|partition|shuffle|take\w*|drop\w*|slice|concat|flatten\w*|difference\w*|intersection\w*|union\w*|zip\w*|reject|sampleSize|values|entries|tail|initial|without|pick|omit|sort\w*|toPairs|fromPairs)$/;
/** Packages that answer with random text. */
const RANDOM = /^(uuid|nanoid|ulid|short-uuid|@paralleldrive\/cuid2|cuid2?|crypto-random-string|randomstring|unique-names-generator)(\/|$)/;
const CRYPTO = /^(node:)?crypto$/;
/** React only runs these in the browser. */
const LATER = /^use(Effect|LayoutEffect|InsertionEffect|ImperativeHandle|Callback)$/;
/** Methods of clients and what they make that only make, connect or read something. */
const MAKES = /^(connect|init|initialize|open|start|ready|on|once|use|plugin|extend|ping|authenticate|then|catch|finally|get\w*|from\w*|with\w*|\$extends|db|collection|model|schema|define|promise|promises|default|parse|safeParse|find\w*|list|load|read\w*|json|text|arrayBuffer|blob|select|all|values|entries|keys|map|filter|forEach|reduce|to[A-Z]\w*|string|number|boolean|object|optional|nullable|min|max|url|email|array|enum|config\w*|credential\w*|cert|applicationDefault|app|apps|auth|firestore|storage|database)$/;
/** What code calls to change something elsewhere, such as a row, a queue or a mailbox. */
const EFFECTS = /^(create(Many)?|insert\w*|update\w*|upsert\w*|delete\w*|destroy|remove\w*|save\w*|put\w*|patch|post|send\w*|publish|enqueue|dispatch|emit|notify|charge|incr\w*|decr\w*|increment|decrement|write\w*|append\w*|exec\w*|\$executeRaw\w*|track|capture\w*|unlink|mkdir|rename|truncate|drop\w*)$/;
const CLIENTS = /(Client|Pool|Connection|Cluster|Transport(er)?|Store|Instance|Api|App|Server|Engine|SDK|AI|Cache|Context|Schema|Config|Logger|Database|Db|Adapter|Handler|Router|Caller|Storage|Loader|Yoga|Provider)$/i;
const logs = (node) => node.type === 'ExpressionStatement' && unwrap(node.expression).type === 'CallExpression' && unwrap(node.expression).callee.object?.name === 'console';
const HOST = new Set(['Object', 'Array', 'Promise', 'JSON', 'Reflect', 'Math', 'Date', 'crypto', 'performance', 'console', 'structuredClone', 'setTimeout', 'setInterval', 'queueMicrotask', 'process', 'Symbol', 'Map', 'Set', 'fetch', 'URL']);
const LASTS = 'this keeps a value between requests, such as a counter or a cache. PHP starts fresh for each request, so a limit counted here would never be reached. Keep it in a table or a WordPress transient';

/** Refuses each line of server code that changes a kept value. Runs last: any file can hand one to a shared helper. */
export function lasting({ project, serverCode, block }) {
  const flow = new Flow(project, serverCode);
  const lines = flow.changes();
  if (!lines) { block([...serverCode.keys()][0], 'the server code is too tangled to tell whether it keeps values between requests, which PHP forgets. Import it in smaller parts'); return; }
  for (const node of lines) { const { file } = flow.home.get(node); block(`${file}:${line(project.module(file).text, node.start)}`, LASTS); }
}

/** How many values may be passed along before giving up, which takes a few seconds. */
const MAX = 5e7;
/** The scope being worked through, which has another look when a set it read grows. */
let reader;
class Values extends Set {
  [Symbol.iterator]() { if (reader) (this.readers ??= new Set()).add(reader); return super[Symbol.iterator](); }
}
const NOTHING = new Set();
const method = (node) => /Method$/.test(node?.type ?? '');
const runnable = (node) => isFunction(node) || method(node);
const isClass = (node) => /^Class(Declaration|Expression)$/.test(node?.type ?? '');
const union = (...sets) => { const full = sets.filter((set) => set?.size); if (full.length < 2) return full[0] ?? NOTHING; const out = new Set(); for (const set of full) for (const item of set) out.add(item); return out; };

class Flow {
  /** `code` holds the parts of each file that the site runs. The rest runs in the browser or before the build. */
  constructor(project, code) {
    this.project = project;
    this.code = code;
    this.home = new WeakMap();
    this.files = new Map();
    this.ids = new WeakMap();
    this.made = new Map();
    this.twins = [];
    this.work = 0;
    this.running = new Set();
    /** The functions a request starts. */
    this.entries = new Set();
    /** What is written while files load. */
    this.filled = [];
    this.again = new Set();
    this.functions = new Set();
    this.called = new Set();
    this.said = new Set();
    this.world = this.thing('object', true);
    /** What came with a request, or changes by itself, such as the time. */
    this.asked = this.thing('request', false, { whole: true });
    this.request = new Set([this.asked]);
    /** The time or a random value from when the files loaded, which PHP works out again for each request. */
    this.start = this.thing('start', true, { whole: true });
    this.started = new Set([this.start]);
    /** The time or a random value now. */
    this.clock = this.thing('clock', false, { whole: true });
    this.now = new Set([this.asked, this.clock]);
    /** Whatever code throws or rejects with. Any handler may be the one that gets it. */
    this.thrown = new Values();
  }

  // ------------------------------------------------------------------ objects

  /** `kept` is whether it was there before the request. `whole` stands for everything inside it too. */
  thing(kind, kept, more) { return { kind, kept, names: new Map(), any: new Values(), gets: new Map(), sets: new Map(), over: new Values(), ...more }; }
  id(item) { if (!this.ids.has(item)) this.ids.set(item, this.next = (this.next ?? 0) + 1); return this.ids.get(item); }
  /** The object one place in the code makes, once per scope it runs in. */
  make(node, env, kind, more, part = '') {
    const key = `${this.id(node)}:${this.id(env)}:${kind}${part}`;
    if (!this.made.has(key)) this.made.set(key, this.thing(kind, env.kept, { node, ...more }));
    return this.made.get(key);
  }
  into(set, values) { if (!values) return; this.work += values.size; let more = false; for (const item of values) if (!set.has(item)) { set.add(item); more = true; } if (more) this.grew(set); }
  grew(set) { this.moved = true; if (set.readers) { for (const one of set.readers) this.again.add(one); set.readers.clear(); } }
  place(map, name) { if (!map.has(name)) map.set(name, new Values()); return map.get(name); }

  /** The same object as later requests would find it. */
  keep(values) {
    let own = true;
    for (const item of values) if (!item.kept && item !== this.asked) own = false;
    return own ? values : new Set([...values].map((item) => this.twin(item)));
  }
  twin(item) {
    if (item.kept || item === this.asked) return item;
    if (!item.twin) {
      item.twin = this.thing(item.kind, true, { node: item.node, whole: item.whole, memory: item.memory, limits: item.limits, name: item.name, owner: item.owner, fn: item.fn, on: item.on, bound: item.bound, from: item });
      if (item.env) item.twin.env = this.lasting(item.env);
      if (item.fn && !item.env) this.functions.add(item.twin);
      this.twins.push([item, item.twin]);
      this.moved = true;
    }
    return item.twin;
  }
  lasting(env) {
    if (env.kept) return env;
    const kept = this.scope(env.fn, env.up && this.lasting(env.up), true);
    if (!env.linked) { env.linked = true; this.twins.push([env, kept]); }
    return kept;
  }
  /** Copies what a request put in an object to the kept side of it. */
  sync() {
    for (const [from, to] of this.twins) {
      if (from.vars) { for (const [name, values] of from.vars) this.into(this.place(to.vars, name), this.keep(values)); this.into(to.self, this.keep(from.self)); continue; }
      for (const part of ['names', 'gets', 'sets']) for (const [name, values] of from[part]) this.into(this.place(to[part], name), this.keep(values));
      this.into(to.any, this.keep(from.any));
      this.into(to.over, this.keep(from.over));
    }
  }

  /** Everything an object leads to. `all` includes what its functions can see, which only they can reach. */
  deep(values, all, own, until) {
    const seen = new Set(values);
    for (const item of seen) {
      if (item === until) break;
      // Functions a package was given earlier were called then.
      if (own && item.kind === 'package') continue;
      for (const set of [item.any, ...item.names.values(), ...item.gets.values()]) for (const one of set) seen.add(one);
      if (all && item.env && item.fn) for (const binding of this.captures(item.fn)) for (const one of this.variable(binding, item.env)) seen.add(one);
      if (all && item.bound) for (const set of [item.bound.self, item.bound.args.rest, ...item.bound.args.list]) for (const one of set) seen.add(one);
    }
    this.work += seen.size;
    return seen;
  }
  captures(fn) {
    if (!fn.captures) {
      const names = this.home.get(fn).names;
      const found = new Set();
      walk(fn, (node) => { const binding = names.get(node); if (binding && !(binding.path.node.start >= fn.start && binding.path.node.end <= fn.end)) found.add(binding); });
      Object.defineProperty(fn, 'captures', { value: found, enumerable: false });
    }
    return fn.captures;
  }
  asks(values, all = true) { return this.deep(values, all, false, this.asked).has(this.asked); }
  /** A number or text worked out from these: from the request, or nothing worth following. */
  plain(...sets) {
    const out = new Set();
    for (const set of sets) for (const item of set) for (const one of [this.asked, this.start, this.clock]) if (item === one || (item.whole && item.any.has(one))) out.add(one);
    return out;
  }
  /** The time, or a random value. */
  chance(env) { return env.kept ? this.started : this.now; }

  // ------------------------------------------------------------------ files, scopes and names

  scope(fn, up, kept) {
    const owner = up ?? this;
    owner.inner ??= new Map();
    const key = `${this.id(fn)}:${kept}`;
    if (!owner.inner.has(key)) owner.inner.set(key, { fn, up, kept, vars: new Map(), self: new Values(), given: new Values(), gives: new Values(), yields: new Values(), of: undefined });
    return owner.inner.get(key);
  }
  file(name) {
    if (this.files.has(name)) return this.files.get(name);
    const { program, text } = this.project.module(name);
    const info = { file: name, program, text, names: new Map(), parents: new Map(), own: new Map(), main: new Values() };
    this.files.set(name, info);
    const scoped = (path) => { const binding = path.scope.getBinding(path.node.name); if (binding) info.names.set(path.node, binding); };
    traverse({ type: 'File', program, comments: [], tokens: [] }, { 'Identifier|JSXIdentifier': scoped, Program(path) { for (const [key, binding] of Object.entries(path.scope.bindings)) info.own.set(key, binding); } });
    walk(program, (node, [parent]) => { info.parents.set(node, parent); this.home.set(node, info); });
    info.env = this.scope(program, undefined, true);
    info.env.sure = true;
    this.running.add(info.env);
    this.again.add(info.env);
    this.moved = true;
    for (const item of this.project.module(name).imports) if (!item.typeOnly && this.code.has(item.target)) this.file(item.target);
    return info;
  }
  /** Whether the site runs this code. */
  runs(node, file = this.home.get(node).file) { const kept = this.code.get(file); return Boolean(kept) && (kept.has('all') || [...kept].some((unit) => unit.start <= node.start && unit.end >= node.end)); }
  parent(node) { return this.home.get(node)?.parents.get(node); }
  text(node) { return this.home.get(node).text.slice(node.start, node.end).replace(/\s/g, ''); }

  owner(binding) { binding.home ??= binding.scope.getFunctionParent()?.block ?? binding.scope.getProgramParent().block; return binding.home; }
  holder(binding, env) {
    const fn = this.owner(binding);
    for (let at = env; at; at = at.up) if (at.fn === fn) return at;
    return this.home.get(binding.identifier)?.env ?? env;
  }
  variable(binding, env) {
    if (binding.kind === 'module') return this.imported(through(this.project, this.home.get(binding.identifier).file, { statement: binding.path.parent, specifier: binding.path.node }));
    return this.place(this.holder(binding, env).vars, binding);
  }
  name(node, binding, env) {
    if (!this.last || env.kept) return;
    if (binding.kind !== 'module') { this.read(node, this.holder(binding, env), binding, env); return; }
    const from = through(this.project, this.home.get(binding.identifier).file, { statement: binding.path.parent, specifier: binding.path.node });
    const info = from?.file && from.local && this.code.has(from.file) && this.file(from.file);
    if (info && info.own.has(from.local)) this.read(node, info.env, info.own.get(from.local), env);
  }
  imported(from) {
    if (!from) return NOTHING;
    if (from.asset) return /\.json$/.test(from.asset) ? this.lone(`file ${from.asset}`, 'data', { whole: true }) : NOTHING;
    if (from.spec) return this.lone(`package ${from.spec}#${from.name}`, 'package', { whole: true, name: from.name, spec: from.spec, memory: MEMORY.test(from.spec) || REMEMBERS.test(from.spec) || REMEMBERS.test(`${from.spec}#${from.name}`), stores: /async_hooks$/.test(from.spec), limits: COUNTS.test(`${from.spec}#${from.name}`) || COUNTS.test(from.spec) || (MEMORY.test(from.spec) && LIMITS.test(from.spec)) });
    if (!this.code.has(from.file)) return this.lone(`browser ${from.file}`, 'package', { whole: true });
    if (from.namespace) return this.lone(`module ${from.file}`, 'module', { file: from.file });
    const info = this.file(from.file);
    return info.own.has(from.local) ? this.variable(info.own.get(from.local), info.env) : info.main;
  }
  lone(key, kind, more) { if (!this.made.has(key)) this.made.set(key, new Set([this.thing(kind, true, more)])); return this.made.get(key); }
  host(name) { return /^(globalThis|global|window|self)$/.test(name) ? new Set([this.world]) : /^(undefined|NaN|Infinity)$/.test(name) ? NOTHING : this.lone(`host ${name}`, 'host', { name }); }

  // ------------------------------------------------------------------ reading and writing

  /** Finds a name on an object, its class and the classes under that. */
  find(item, name, part = 'names', seen = new Set()) {
    if (seen.has(item)) return NOTHING;
    seen.add(item);
    const own = item[part].get(name);
    return own?.size ? own : union(...[...item.over].map((one) => this.find(one, name, part, seen)));
  }
  over(item, test, seen = new Set()) { if (seen.has(item)) return undefined; seen.add(item); return test(item) ? item : [...item.over].map((one) => this.over(one, test, seen)).find(Boolean); }
  /** `name` is undefined when it isn't known. */
  get(values, name, env, node) {
    const out = [];
    for (const item of values) {
      this.read(node, item, name, env);
      if (item.kind === 'module') { if (this.last && !env.kept) { const from = name && origin(this.project, item.file, name); const info = from?.file && this.code.has(from.file) && this.file(from.file); if (info) this.read(node, info.env, from.local && info.own.get(from.local), env); else if (!name) this.read(node, this.file(item.file).env, undefined, env); } if (name) out.push(this.imported(origin(this.project, item.file, name))); else for (const key of this.file(item.file).own.keys()) out.push(this.imported(origin(this.project, item.file, key))); continue; }
      if (item === this.world && HOST.has(name)) { out.push(this.host(name)); continue; }
      if (item.kind === 'host') { if (item.name !== 'process.env') out.push(name && /^\w+(\.prototype)?$/.test(item.name) ? this.host(`${item.name}.${name}`) : new Set([item])); out.push(item.names.get(name) ?? NOTHING); continue; }
      if (item.whole) out.push(new Set([item]));
      if (item.fn && name === 'prototype') { out.push(new Set([this.prototype(item)])); continue; }
      const own = name === undefined ? union(...item.names.values()) : this.find(item, name);
      // Functions a package was given aren't its properties. They ran when it got them.
      out.push(own, item.kind === 'package' && name ? new Set([...item.any].filter((one) => !one.fn || one.kind === 'class')) : item.any);
      for (const getter of name === undefined ? union(...item.gets.values()) : this.find(item, name, 'gets')) out.push(this.call(new Set([getter]), new Set([item]), { list: [], rest: NOTHING }, env, node));
      // `const put = seen.push`
      if (!own.size && name && !item.whole && item.kind !== 'method' && (CHANGES.test(name) || /^(call|apply|bind)$/.test(name))) { const key = `method ${this.id(item)} ${name}`; if (!this.made.has(key)) this.made.set(key, this.thing('method', item.kept, { name, on: item })); out.push(new Set([this.made.get(key)])); }
    }
    return union(...out);
  }
  prototype(item) { if (!item.proto) { item.proto = this.thing('object', item.kept); this.place(item.proto.names, 'constructor').add(item); this.moved = true; } return item.proto; }
  put(item, name, values) {
    // One object stands for the whole request, so it only remembers what was there before it, and functions.
    if (item.whole && !item.kept) {
      const lasts = (one) => one.kept || (one.fn && one.kind !== 'class');
      this.into(name === undefined ? item.any : this.place(item.names, name), new Set([...values].filter((one) => lasts(one) || (!one.whole && [...this.deep(new Set([one]))].some(lasts)))));
      return;
    }
    this.into(name === undefined ? item.any : this.place(item.names, name), item.kept ? this.keep(values) : values);
  }
  /** What a loop over these, or a spread of them, gives. */
  items(values, env, node) {
    const out = [];
    for (const item of values) {
      // An iterator is used up as it is read.
      if (item.kind === 'iterator') this.change(node, item, env);
      this.read(node, item, undefined, env);
      if (item.whole) out.push(new Set([item]));
      if (item.memory) out.push(this.pairs(item, env, node));
      out.push(item.kind === 'map' ? this.pairs(item, env, node) : item.any);
      for (const maker of union(this.find(item, '@@iterator'), this.find(item, '@@asyncIterator'))) { const list = this.call(new Set([maker]), new Set([item]), { list: [], rest: NOTHING }, env, node); out.push(...[...list].map((one) => one.any), this.get(this.method(list, 'next', { list: [], rest: NOTHING }, env, node), 'value', env, node)); }
    }
    return union(...out);
  }
  /** A map's `[key, value]` lists. */
  pairs(item, env, node) { return this.list(node, env, union(item.any, this.keys(item)), 'pair'); }
  keys(item) { return item.names.get('@@keys') ?? NOTHING; }
  iterator(node, env, values, part) { const made = this.make(node, env, 'iterator', undefined, part); this.into(made.any, values); return new Set([made]); }
  list(node, env, values, part) { const made = this.make(node, env, 'array', undefined, part); this.into(made.any, values); return new Set([made]); }

  /** Records that this line changes these objects. They are checked once everything is known. */
  change(node, item, env, more) {
    if (this.last && env.kept && more?.target) this.filled.push({ node, item, name: more.name });
    if (!this.last || env.kept || item === this.start) return;
    if (item.kept) this.writes.push({ node, item, ...more }); else this.alters.push({ node, item });
  }
  /** Records objects asked whether they are the same one. */
  compare(env, a, b) { if (this.last && !env.kept && a.size && b.size) for (const item of union(a, b)) if (!item.whole) this.compared.add(item); }
  ran(node, what, env) { if (!this.last || env.kept) return; if (!this.runsAt.has(node)) this.runsAt.set(node, new Set()); this.runsAt.get(node).add(what); }
  /** Records that this line reads `name` of a kept object or scope, or all of it. */
  read(node, item, name, env) { if (this.last && !env.kept && item.kept && node) { if (!this.reads.has(node)) this.reads.set(node, []); this.reads.get(node).push({ item, name }); } }

  // ------------------------------------------------------------------ calls

  bindAll(params, args, env, node) {
    params.forEach((param, i) => {
      const at = param.type === 'TSParameterProperty' ? param.parameter : param;
      const values = at.type === 'RestElement' ? this.list(at, env, union(...args.list.slice(i), args.rest)) : union(args.list[i], args.rest);
      this.bind(at.type === 'RestElement' ? at.argument : at, values, env, node);
      if (param.type === 'TSParameterProperty') { const name = at.left?.name ?? at.name; for (const item of env.self) this.put(item, name, values); }
    });
  }
  /** Calls whatever these values are. Returns what they can give back. */
  call(values, self, args, env, node) {
    const out = [];
    const packages = [];
    for (const item of values) {
      if (item.kind !== 'bound') this.ran(node, item.kind === 'function' ? item.fn : item, env);
      if (item.kind === 'function') {
        const { fn } = item;
        this.called.add(fn);
        if (this.entering) this.entries.add(fn);
        const inner = this.scope(fn, item.env, env.kept);
        inner.of = item.owner ?? inner.of;
        if (env.sure && !this.handing && !inner.sure) { inner.sure = true; this.again.add(inner); this.moved = true; }
        if (!this.running.has(inner)) { this.running.add(inner); this.again.add(inner); this.moved = true; }
        if (fn.type !== 'ArrowFunctionExpression') this.into(inner.self, self);
        this.into(inner.given, union(...args.list, args.rest));
        if (fn.id && fn.type === 'FunctionExpression') { const binding = this.home.get(fn).names.get(fn.id); if (binding && this.owner(binding) === fn) this.into(this.place(inner.vars, binding), new Set([item])); }
        this.bindAll(fn.params, args, inner, node);
        out.push(fn.generator ? this.iterator(fn, inner, union(inner.yields, inner.gives), 'yields') : inner.gives);
      } else if (item.kind === 'bound') out.push(this.call(item.bound.values, item.bound.self, this.join(item.bound.args, args), env, node));
      else if (item.kind === 'resolve') { if (!item.from && item.sure) this.change(node, item, env); this.into(item.any, args.list[0] ?? args.rest); }
      else if (item.kind === 'method') out.push(/^(call|apply|bind)$/.test(item.name) ? this.method(new Set([item.on]), item.name, args, env, node) : this.builtin(item.on.kept || !self.size ? new Set([item.on]) : self, item.name, args, env, node));
      else if (item.kind === 'host') out.push(this.global(item.name, self, args, env, node));
      else if (item === this.asked) { this.hand(args, env, node, this.request); out.push(this.request); }
      else if (item.whole) packages.push([item, item]);
    }
    if (packages.length) out.push(this.foreign(packages, undefined, args, env, node));
    return union(...out);
  }
  join(a, b) { return a.rest.size ? { list: a.list, rest: union(a.rest, ...b.list, b.rest) } : { list: [...a.list, ...b.list], rest: b.rest }; }
  every(args) { return union(...args.list, args.rest); }

  /** Functions handed to code we can't read. It may call them now, or once for each request. */
  hand(args, env, node, gives) {
    const out = [];
    const { handing } = this;
    const run = (item, self) => {
      this.handing = true;
      out.push(this.call(new Set([item]), self, { list: [], rest: gives }, env, node));
      this.handing = handing;
      if (env.kept) this.enter(new Set([item]), self, this.later(env), node);
    };
    for (const item of this.deep(this.every(args), false, true)) {
      this.read(node, item, undefined, env);
      if (item.kind === 'bound' || (item.fn && item.kind !== 'class')) run(item, NOTHING);
      // An object of the site's own class: its methods can be called too.
      else if (item.kind === 'object') for (const fn of this.methods(item)) run(fn, new Set([item]));
    }
    return union(...out);
  }
  /** Calls a function the way a request would. */
  enter(values, self, env, node) { this.entering = true; this.call(values, self, { list: [], rest: this.request }, env, node); this.entering = false; }
  methods(item, seen = new Set()) {
    const out = [];
    for (const over of item.over) if (!seen.has(over)) {
      seen.add(over);
      for (const part of ['names', 'gets', 'sets']) for (const [name, set] of over[part]) if (name !== 'constructor') for (const one of set) if (one.kind === 'function') out.push(one);
      out.push(...this.methods(over, seen));
    }
    return out;
  }
  /** `new Database(":memory:")`, however the name gets there. */
  inMemory(node) { return Boolean(node.arguments?.length) && (/:memory:/.test(this.text(node)) || this.has(node, (item) => { const binding = item.type === 'Identifier' && this.home.get(item).names.get(item); const init = binding && binding.path.node.init; return init?.type === 'StringLiteral' && /:memory:/.test(init.value); })); }
  /** The scope of a request that starts from this one. */
  later(env) { return env.kept ? this.scope(env.fn, env.up, false) : env; }

  /** Packages' functions, or methods of things they made. `pairs` holds each value with the package object behind it. */
  foreign(pairs, name, args, env, node) {
    const out = [];
    if (pairs.every(([, base]) => /^(react|preact\/hooks)$/.test(base.spec ?? '') && LATER.test(name ?? base.name))) return args.list[0] ?? args.rest;
    const given = this.every(args);
    const items = [...new Set(pairs.map(([, base]) => base))];
    const any = (test) => items.some(test);
    for (const item of items) this.ran(node, item, env);
    for (const item of items) if (item.memory && (name ? !READS.test(name) : item.limits && item.node)) this.change(node, item, env);
    for (const one of given) if (one.limits && one.node && this.last) this.writes.push({ node });
    // `door.once("claim", …)` answers the first visitor only.
    for (const item of items) { if (env.kept && name === 'once') item.single = true; if (name === 'emit' && item.single) this.change(node, item, env); }
    const first = items.filter((item) => item.spec && !item.node);
    const says = first.map((item) => name ?? item.name ?? '');
    // It may write to a Map, a Set or an empty list it is given, and `set(object, …)` says that it does.
    if (first.length) for (const one of given) if (/^(map|set)$/.test(one.kind) || (/^(array|object)$/.test(one.kind) && one.node && !(one.node.elements ?? one.node.properties ?? [0]).length) || (says.some((word) => FILLS.test(word)) && args.list[0]?.has(one) && !one.whole)) this.change(node, one, env);
    const [memory, limits] = [any((item) => item.memory) || this.inMemory(node), any((item) => item.limits)];
    // What a method answers belongs with the object it was called on, unless that one is kept and this isn't.
    const same = name && items.find((item) => item.node && item.kept === env.kept && item.memory === memory && item.limits === limits);
    const made = same || this.make(node, env, 'package', { whole: true, memory, limits }, `${memory}${limits}`);
    if (this.asks(given, false) || (!env.kept && first.some((item) => ASKS.test(item.spec)))) this.into(made.any, this.request);
    if (items.some((item) => item.random) || first.some((item, i) => RANDOM.test(item.spec) || (CRYPTO.test(item.spec) && /^random/.test(says[i])))) { this.into(made.any, this.chance(env)); made.random = true; }
    out.push(new Set([made]));
    const inner = union(...items.map((item) => item.any));
    const wrapped = new Set([...inner].filter((one) => one.fn && one.kind !== 'class'));
    if (wrapped.size && !name) out.push(this.call(wrapped, NOTHING, args, env, node));
    // `store.run(value, work)` lets work read the value back.
    for (const item of items) if (item.stores) { made.stores = true; this.into(item.any, new Set([...given].filter((one) => !one.fn))); out.push(inner); }
    if (memory && /^(entries|forEach)$/.test(name ?? '')) out.push(this.list(node, env, this.list(node, env, inner, 'pair'), 'pairs'));
    if (memory) { for (const item of items) if (item.memory && !(item.spec && !item.node)) this.into(item.any, item.kept ? this.keep(given) : given); out.push(inner); }
    this.into(made.any, new Set([...given].filter((one) => one.fn || one.limits)));
    // What it was given, and what was directly in that.
    // `merge(target, …)` gives back its target, with the rest in it.
    const fills = says.some((word) => FILLS.test(word));
    const copies = says.length > 0 && says.every((word) => COPIES.test(word));
    const inOne = (one) => [...one.any, ...[...one.names.values()].flatMap((set) => [...set])];
    const held = copies ? [] : [...given].flatMap((one) => [one, ...inOne(one)]);
    const passed = new Set([made, ...held.filter((one) => !one.fn && (one.memory || (one.kind !== 'package' && (one.kept || !one.whole))))]);
    // Its own object, such as a store or a session, is a new one for each request that asks.
    const answers = this.hand(args, env, node, env.kept ? new Set([...passed].filter((one) => one !== made)) : passed);
    if (this.asks(answers, false)) this.into(made.any, this.request);
    out.push(answers);
    // `find(codes, …)` gives back one of the codes. A client's own method answers from elsewhere.
    if (first.length && node.type !== 'NewExpression' && !copies) {
      if (fills) { const to = args.list[0] ?? args.rest; out.push(to); for (const one of to) if (!one.whole) for (const from of given) if (from !== one) this.into(one.any, one.kept ? this.keep(new Set(inOne(from))) : new Set(inOne(from))); }
      else if (says.some((word) => PICKS.test(word))) { if (args.list[0]?.size || args.rest.size || first.some((item) => /ramda|rambda|remeda|\/fp/.test(item.spec))) out.push(passed); }
      // An unknown function may give back one of a list. Its answer may hold what its options held.
      else { out.push(new Set([...given].filter((one) => one.memory))); const lists = says.every((word) => LISTS.test(word)) ? [] : [...given].filter((one) => /^(array|map|set|iterator)$/.test(one.kind)); out.push(new Set(lists.flatMap(inOne).filter((one) => passed.has(one)))); if (!first.some((item) => ASKS.test(item.spec))) this.into(made.any, new Set([...passed].filter((one) => one !== made && !given.has(one)))); }
    }
    return union(...out);
  }

  /** `values.name(…)` */
  method(values, name, args, env, node) {
    const out = [];
    const packages = [];
    const rest = new Set();
    if (!values.size) rest.add(undefined);
    for (const item of values) {
      this.read(node, item, name, env);
      if (item === this.asked) { this.hand(args, env, node, this.request); out.push(this.request); out.push(this.call(item.names.get(name) ?? NOTHING, new Set([item]), args, env, node)); continue; }
      if (/^(module|host)$/.test(item.kind) || item === this.world) { const found = this.get(new Set([item]), name, env, node); if (item.kind === 'host' && /^(call|apply|bind)$/.test(name) && /\./.test(item.name)) out.push(this.borrow(item.name.split('.').at(-1), name, args, env, node)); else out.push(this.call(found, item === this.world ? new Set([item]) : NOTHING, args, env, node)); continue; }
      const own = name === undefined ? union(...item.names.values(), item.any) : this.find(item, name);
      const gets = name === undefined ? NOTHING : this.find(item, name, 'gets');
      if (own.size || gets.size) { if (this.last && !env.kept) this.straight.add(node); out.push(this.call(gets.size ? this.get(new Set([item]), name, env, node) : own, new Set([item]), args, env, node)); if (name !== undefined) continue; }
      if (/^(function|class|bound|method|resolve)$/.test(item.kind) && /^(call|apply|bind)$/.test(name)) {
        const [first = args.rest, ...list] = args.list;
        const to = name === 'apply' ? { list: [], rest: this.items(union(list[0], args.rest), env, node) } : { list, rest: args.rest };
        if (name === 'bind') { const made = this.make(node, env, 'bound'); made.bound ??= { values: new Set(), self: new Set(), args: { list: list.map(() => new Set()), rest: new Set() } }; this.into(made.bound.values, new Set([item])); this.into(made.bound.self, first); list.forEach((set, i) => this.into(made.bound.args.list[i] ?? made.bound.args.rest, set)); this.into(made.bound.args.rest, args.rest); out.push(new Set([made])); }
        else out.push(item.kind === 'method' ? this.builtin(first, item.name, to, env, node) : this.call(new Set([item]), first, to, env, node));
        continue;
      }
      const base = item.kind === 'package' ? item : this.over(item, (one) => one.kind === 'package');
      if (base && base !== item && base.memory && !READS.test(name ?? '')) this.change(node, item, env);
      if (base) { if (/^(then|catch|finally)$/.test(name)) out.push(this.builtin(new Set([item]), name, args, env, node)); else packages.push([item, base]); continue; }
      rest.add(item);
    }
    if (packages.length) out.push(this.foreign(packages, name ?? '*', args, env, node));
    if (rest.size) { rest.delete(undefined); out.push(this.builtin(rest, name, args, env, node)); }
    return union(...out);
  }
  borrow(name, how, args, env, node) {
    const [self = args.rest, ...list] = args.list;
    if (how === 'bind') { const made = this.make(node, env, 'bound'); made.bound ??= { values: new Set([...self].map((on) => this.thing('method', on.kept, { name, on }))), self, args: { list, rest: args.rest } }; return new Set([made]); }
    return this.builtin(self, name, how === 'apply' ? { list: [], rest: this.items(union(list[0], args.rest), env, node) } : { list, rest: args.rest }, env, node);
  }

  /** JavaScript's own methods for lists, maps, promises, dates and the rest. */
  builtin(all, name, args, env, node) {
    if (name === 'valueOf') return all;
    // A plain object or a function has no `push` of its own.
    const on = /^(then|catch|finally)$/.test(name) ? all : new Set([...all].filter((item) => !/^(object|function|class|bound|method)$/.test(item.kind) || this.over(item, (one) => one.kind === 'host')));
    if (all.size && !on.size) { for (const item of all) this.read(node, item, undefined, env); return this.plain(this.every(args)); }
    const [first = args.rest, second = args.rest] = args.list;
    const run = (...given) => this.call(first, NOTHING, { list: given, rest: NOTHING }, env, node);
    const [maps, rest] = [[...on].filter((item) => item.kind === 'map'), new Set([...on].filter((item) => item.kind !== 'map'))];
    const inside = () => this.items(on, env, node);
    /** A map's values without their keys, or a list's items. */
    const held = () => union(...maps.map((item) => item.any), this.items(rest, env, node));
    const keys = () => union(...maps.map((item) => this.keys(item)));
    const lazy = [...on].some((item) => item.kind === 'iterator');
    const many = (values) => lazy ? this.iterator(node, env, values, 'next') : this.list(node, env, values);
    for (const item of on) { if (name === undefined || CHANGES.test(name) || item.kind === 'iterator' || /^getOrInsert/.test(name)) this.change(node, item, env); }
    // `/a/g` starts its next search where the last one ended.
    for (const item of on) if (item.steps && /^(test|exec)$/.test(name) && !this.loops(node)) this.change(node, item, env);
    const add = (values) => { for (const item of on) if (!item.whole || item.kept) this.into(item.any, item.kept ? this.keep(values) : values); };
    switch (name) {
      case 'then': return union(run(on), second.size ? this.call(second, NOTHING, { list: [this.thrown], rest: NOTHING }, env, node) : NOTHING, first.size ? NOTHING : on);
      case 'catch': return union(on, run(this.thrown));
      case 'finally': run(); return on;
      case 'push': case 'unshift': case 'add': case 'append': case 'fill': add(this.every(args)); return on;
      case 'set': add(second); for (const item of maps) this.into(this.place(item.names, '@@keys'), item.kept ? this.keep(first) : first); return on;
      case 'getOrInsert': add(second); return held();
      case 'getOrInsertComputed': add(this.call(second, NOTHING, { list: [first], rest: NOTHING }, env, node)); return held();
      case 'join': case 'toString': case 'toLocaleString': return union(this.plain(on, inside()), this.written(inside(), env, node));
      case 'includes': case 'indexOf': case 'lastIndexOf': case 'has': this.compare(env, first, union(held(), keys())); return this.plain(on, first);
      case 'splice': add(union(...args.list.slice(2), args.rest)); return this.list(node, env, inside());
      case 'find': case 'findLast': { const items = inside(); run(items, NOTHING, on); return items; }
      case 'at': case 'get': case 'pop': case 'shift': case 'deref': return union(held(), this.plain(on));
      case 'map': return many(run(inside(), NOTHING, on));
      case 'flatMap': { const got = run(inside(), NOTHING, on); return many(union(got, this.items(got, env, node))); }
      case 'filter': { const items = inside(); run(items, NOTHING, on); return many(items); }
      case 'take': case 'drop': return many(inside());
      case 'toArray': case 'union': case 'intersection': case 'difference': case 'symmetricDifference': return this.list(node, env, union(inside(), this.items(this.every(args), env, node)));
      case 'forEach': case 'some': case 'every': case 'findIndex': case 'findLastIndex': { const items = held(); return this.plain(run(items, keys(), on), items); }
      case 'sort': run(inside(), inside()); return on;
      case 'toSorted': { const items = inside(); run(items, items); return this.list(node, env, items); }
      case 'reduce': case 'reduceRight': { const items = inside(); const total = this.list(node, env, NOTHING, 'total'); const held = [...total][0]; this.into(held.any, args.list.length > 1 ? second : items); this.into(held.any, run(held.any, items, NOTHING, on)); return held.any; }
      case 'slice': case 'toReversed': case 'toSpliced': case 'with': return this.list(node, env, union(inside(), name === 'with' || name === 'toSpliced' ? this.every(args) : NOTHING));
      case 'flat': return this.list(node, env, union(inside(), this.items(inside(), env, node)));
      case 'concat': return this.list(node, env, union(inside(), this.every(args), this.items(this.every(args), env, node)));
      case 'values': return this.iterator(node, env, held(), 'values');
      case 'matchAll': return this.iterator(node, env, this.plain(on, this.every(args)), 'matches');
      case 'keys': return this.iterator(node, env, keys(), 'keys');
      case '@@iterator': return this.iterator(node, env, inside(), 'all');
      case 'entries': return this.iterator(node, env, this.list(node, env, union(held(), keys()), 'pair'), 'entries');
      case 'reverse': return on;
      case 'next': { const made = this.make(node, env, 'object'); this.put(made, 'value', inside()); return new Set([made]); }
      default: {
        // A method no one here knows may change what it is called on, such as `buffer.writeUInt8()`.
        if (!PURE.test(name)) for (const item of on) if (item.kind === 'data' && !item.json) this.change(node, item, env);
        // `text.replace(/x/, work)` runs work.
        const got = this.hand(args, env, node, this.plain(on, this.every(args)));
        return union(this.plain(on, this.every(args), got), new Set([...on].filter((item) => item.kind === 'data')).size ? this.fresh(node, env, on, args) : NOTHING);
      }
    }
  }
  /** `while ((m = RE.exec(text)))` goes on until nothing is left, which starts the expression again. */
  loops(node) { for (let at = this.parent(node), from = node; at && !runnable(at); from = at, at = this.parent(at)) if (at.type === 'WhileStatement') return at.test === from && !this.has(at.body, (item) => /^(Break|Return|Throw)Statement$/.test(item.type)); return false; }
  /** A new object from the browser's or Node's own classes, such as a URL. */
  fresh(node, env, ...from) {
    const same = from[0] instanceof Set && [...from[0]].find((item) => item.kind === 'data' && item.kept === env.kept);
    const made = same || this.make(node, env, 'data', { whole: true });
    if (from.some((item) => this.asks(item.list ? this.every(item) : item))) this.into(made.any, this.request);
    this.into(made.any, this.plain(...from.map((item) => item.list ? this.every(item) : item)));
    return new Set([made]);
  }

  /** `Object.assign(…)`, `new Map(…)`, `setTimeout(…)` and other names every script has. */
  global(name, self, args, env, node) {
    const [first = args.rest, second = args.rest, third = args.rest] = args.list;
    const all = this.every(args);
    if (/^(Object\.(?!freeze|seal|prevent|setP|is\b|assign|define)|JSON\.|Reflect\.|structuredClone)/.test(name)) for (const item of all) this.read(node, item, undefined, env);
    if (name === 'Object.assign') for (const item of union(...args.list.slice(1), args.rest)) this.read(node, item, undefined, env);
    const contents = (values) => union(...[...values].flatMap((item) => [item.any, ...item.names.values(), item.whole ? new Set([item]) : NOTHING]), ...[...values].flatMap((item) => [...item.gets.keys()].map((key) => this.get(new Set([item]), key, env, node))));
    switch (name) {
      case 'Object': case 'Object.freeze': case 'Object.seal': case 'Object.preventExtensions': case 'Promise.resolve': return first;
      case 'Object.assign': case 'Object.setPrototypeOf': for (const item of first) { this.change(node, item, env); for (const from of union(...args.list.slice(1), args.rest)) name === 'Object.assign' ? this.spread(item, from, env, node) : this.into(item.over, new Set([from])); } return first;
      case 'Object.defineProperty': case 'Reflect.set': case 'Reflect.defineProperty': case 'Reflect.deleteProperty': case 'Object.defineProperties': for (const item of first) { this.change(node, item, env); this.put(item, undefined, name === 'Reflect.set' ? third : union(contents(third), contents(contents(second)))); } return first;
      case 'Object.create': { const made = this.make(node, env, 'object'); this.into(made.over, first); this.into(made.any, contents(contents(second))); return new Set([made]); }
      case 'Object.values': return this.list(node, env, contents(first));
      case 'Object.entries': return this.list(node, env, this.list(node, env, contents(first), 'pair'));
      case 'Object.fromEntries': { const made = this.make(node, env, 'object'); this.into(made.any, this.items(this.items(first, env, node), env, node)); return new Set([made]); }
      case 'Object.groupBy': case 'Map.groupBy': { const items = this.items(first, env, node); const by = this.call(second, NOTHING, { list: [items], rest: NOTHING }, env, node); const made = this.make(node, env, name[0] === 'M' ? 'map' : 'object'); if (name[0] === 'M') this.into(this.place(made.names, '@@keys'), by); this.into(made.any, this.list(node, env, items, 'group')); return new Set([made]); }
      case 'Object.getOwnPropertyDescriptor': case 'Object.getOwnPropertyDescriptors': { const made = this.make(node, env, 'object'); this.into(made.any, contents(first)); if (name.endsWith('s')) this.into(made.any, new Set([made])); return new Set([made]); }
      case 'Object.is': this.compare(env, first, second); return this.plain(all);
      case 'Object.getPrototypeOf': return union(...[...first].map((item) => item.over));
      case 'Object.keys': case 'Object.getOwnPropertyNames': return this.list(node, env, this.plain(first));
      case 'Array.fromAsync': case 'Array.from': { const items = this.items(first, env, node); return this.list(node, env, second.size ? this.call(second, NOTHING, { list: [items], rest: NOTHING }, env, node) : items); }
      case 'Array.of': case 'Array': return this.list(node, env, all);
      case 'Map': case 'WeakMap': { const made = this.make(node, env, 'map'); const both = this.items(this.items(first, env, node), env, node); this.into(made.any, both); this.into(this.place(made.names, '@@keys'), both); return new Set([made]); }
      case 'Set': case 'WeakSet': { this.compare(env, this.items(first, env, node), this.items(first, env, node)); const made = this.make(node, env, 'set'); this.into(made.any, this.items(first, env, node)); return new Set([made]); }
      case 'WeakRef': return this.list(node, env, first);
      case 'Proxy': this.hand({ list: [second], rest: NOTHING }, env, node, first); return first;
      case 'Promise': { const made = this.make(node, env, 'resolve'); made.sure ||= env.sure; this.call(first, NOTHING, { list: [new Set([made]), this.rejecter(node, env)], rest: NOTHING }, env, node); return made.any; }
      case 'Promise.withResolvers': { const [made, go] = [this.make(node, env, 'object'), this.make(node, env, 'resolve')]; go.sure ||= env.sure; this.put(made, 'promise', go.any); this.put(made, 'resolve', new Set([go])); this.put(made, 'reject', this.rejecter(node, env)); return new Set([made]); }
      case 'Promise.reject': this.into(this.thrown, first); return NOTHING;
      case 'Promise.try': return this.call(first, NOTHING, { list: args.list.slice(1), rest: args.rest }, env, node);
      case 'Iterator.from': return this.iterator(node, env, this.items(first, env, node));
      case 'Promise.all': return this.list(node, env, this.items(first, env, node));
      case 'Promise.race': case 'Promise.any': return this.items(first, env, node);
      case 'Promise.allSettled': { const made = this.make(node, env, 'object'); this.put(made, 'value', this.items(first, env, node)); this.put(made, 'reason', this.thrown); return this.list(node, env, new Set([made])); }
      case 'Reflect.apply': return this.call(first, second, { list: [], rest: this.items(third, env, node) }, env, node);
      case 'Reflect.construct': return this.construct(first, { list: [], rest: this.items(second, env, node) }, env, node);
      case 'Reflect.get': return union(contents(first), first);
      case 'JSON.parse': case 'structuredClone': { this.hand(args, env, node, NOTHING); const made = this.fresh(node, env, args); for (const one of made) one.json = true; return made; }
      case 'require': return NOTHING;
      case 'RegExp': { const made = this.fresh(node, env, args); if (!/^[a-fh-xz]*$/.test(node.arguments?.[1]?.type === 'StringLiteral' ? node.arguments[1].value : node.arguments?.[1] ? 'g' : '')) for (const one of made) one.steps = true; return made; }
      case 'Date': return args.list.length || args.rest.size ? this.fresh(node, env, args) : union(this.chance(env), this.fresh(node, env, this.chance(env)));
      case 'Date.now': case 'Math.random': return this.chance(env);
      case 'Atomics.load': return this.plain(all);
      case 'Boolean': return this.plain(all);
      case 'String': case 'Number': case 'BigInt': case 'parseInt': case 'parseFloat': return union(this.plain(all), this.written(all, env, node));
      default: {
        if (/^(crypto|performance|process\.(hrtime|uptime|memoryUsage))\b/.test(name)) { if (name === 'crypto.getRandomValues') for (const item of first) this.change(node, item, env); return name.startsWith('crypto.subtle') ? this.fresh(node, env, args) : this.chance(env); }
        if (/^Atomics\./.test(name)) for (const item of first) this.change(node, item, env);
        if (/\.prototype\.\w+$/.test(name)) return this.builtin(self, name.split('.').at(-1), args, env, node);
        this.hand(args, env, node, this.asks(all) ? this.request : NOTHING);
        return this.fresh(node, env, args);
      }
    }
  }
  rejecter(node, env) { return new Set([this.make(node, env, 'resolve', { any: this.thrown }, 'reject')]); }
  construct(values, args, env, node) {
    const out = [];
    for (const item of values) {
      if (item.kind === 'host') { out.push(this.global(item.name, NOTHING, args, env, node)); continue; }
      if (item === this.asked || item.kind === 'package') { out.push(this.call(new Set([item]), NOTHING, args, env, node)); continue; }
      if (item.kind === 'bound') { out.push(this.construct(item.bound.values, this.join(item.bound.args, args), env, node)); continue; }
      if (!item.fn) continue;
      const made = this.make(node, env, 'object', undefined, this.id(item));
      this.into(made.over, new Set([this.prototype(item)]));
      this.begin(item, new Set([made]), args, env, node);
      if (item.kind === 'function') out.push(this.scope(item.fn, item.env, env.kept).gives);
      out.push(new Set([made]));
    }
    return union(...out);
  }
  /** Runs a class's fields and constructor for a new object. */
  begin(item, self, args, env, node, seen = new Set()) {
    if (seen.has(item)) return;
    seen.add(item);
    if (item.kind === 'function') { this.call(new Set([item]), self, args, env, node); return; }
    if (item.kind !== 'class') return;
    this.ran(node, item.fn, env);
    this.called.add(item.fn);
    const first = item.fn.body.body.find((one) => one.kind === 'constructor');
    const fields = this.scope(item.fn, item.env, env.kept);
    this.into(fields.self, self);
    for (const field of item.fn.body.body) if (/Property$/.test(field.type) && !field.static && field.value) { const values = this.value(field.value, fields); for (const one of self) this.put(one, this.key(field, fields), values); }
    if (first) this.call(new Set([this.function(first, item.env, item)]), self, args, env, node);
    else for (const parent of item.over) this.begin(parent, self, args, env, node, seen);
    for (const one of self) for (const parent of item.over) if (parent.kind === 'package') this.into(one.over, new Set([parent]));
  }

  // ------------------------------------------------------------------ expressions

  function(fn, env, owner) { const made = this.make(fn, env, 'function', { fn, env, owner }); this.functions.add(made); return made; }
  class(node, env) {
    const made = this.make(node, env, 'class', { fn: node, env });
    if (node.superClass) { const parents = this.value(node.superClass, env); this.into(made.over, parents); for (const one of parents) if (one.fn) this.into(this.prototype(made).over, new Set([this.prototype(one)])); else if (/^(package|host)$/.test(one.kind)) this.into(this.prototype(made).over, new Set([one])); }
    const fields = this.scope(node, env, env.kept);
    this.into(fields.self, new Set([made]));
    if (node.id) { const binding = this.home.get(node).names.get(node.id); if (binding) this.into(this.variable(binding, env), new Set([made])); }
    for (const item of node.body.body) {
      const to = item.static ? made : this.prototype(made);
      if (method(item) && item.body && item.kind !== 'constructor') { const fn = new Set([this.function(item, env, made)]); if (item.kind === 'get' || item.kind === 'set') this.into(this.place(item.kind === 'get' ? to.gets : to.sets, this.key(item, env)), fn); else this.put(to, this.key(item, env), fn); }
      else if (item.type === 'StaticBlock') for (const one of item.body) this.run(one, fields);
      else if (/Property$/.test(item.type) && item.static && item.value) this.put(made, this.key(item, env), this.value(item.value, fields));
    }
    return new Set([made]);
  }
  /** A property's name, or undefined when it is worked out. */
  key(node, env) {
    const at = node.computed ? unwrap(node.key ?? node.property) : node.key ?? node.property;
    if (at.type === 'PrivateName') return `#${at.id.name}`;
    if (!node.computed) return String(at.name ?? at.value);
    if (at.type === 'StringLiteral') return at.value;
    if (at.type === 'TemplateLiteral' && !at.expressions.length) return at.quasis[0].value.cooked;
    if (at.type === 'MemberExpression' && at.object.name === 'Symbol') return `@@${at.property.name}`;
    this.written(this.value(at, env), env, at);
    return undefined;
  }
  self(env) { let at = env; while (at && at.fn.type === 'ArrowFunctionExpression') at = at.up; return at?.self ?? NOTHING; }
  args(list, env) {
    const args = { list: [], rest: new Set() };
    let spread = false;
    for (const item of list) {
      if (item.type === 'SpreadElement') { spread = true; for (const one of this.items(this.value(item.argument, env), env, item)) args.rest.add(one); } else if (spread) for (const one of this.value(item, env)) args.rest.add(one);
      else args.list.push(this.value(item, env));
    }
    return args;
  }
  spread(to, from, env, node) {
    this.read(node, from, undefined, env);
    if (from.whole) this.into(to.any, new Set([from]));
    this.into(to.any, to.kept ? this.keep(from.any) : from.any);
    for (const [name, values] of from.names) this.put(to, name, values);
    for (const name of from.gets.keys()) this.put(to, name, this.get(new Set([from]), name, env, node));
  }
  /** Turning an object into text runs its toString. */
  written(values, env, node) {
    const out = [];
    for (const item of values) if (item.kind === 'object') for (const name of ['toString', 'valueOf', 'toJSON', '@@toPrimitive']) { const own = this.find(item, name); if (own.size) out.push(this.call(own, new Set([item]), { list: [], rest: NOTHING }, env, node)); }
    return this.plain(...out);
  }

  value(raw, env) {
    const node = unwrap(raw);
    if (!node) return NOTHING;
    const values = this.evaluate(node, env);
    if (this.last && !env.kept && this.plain(values).has(this.asked)) this.asking.add(node);
    return values;
  }
  evaluate(node, env) {
    switch (node.type) {
      case 'Identifier': case 'JSXIdentifier': {
        const binding = this.home.get(node).names.get(node);
        if (binding) { this.name(node, binding, env); return this.variable(binding, env); }
        if (node.name === 'arguments') { let at = env; while (at.up && at.fn.type === 'ArrowFunctionExpression') at = at.up; return this.list(at.fn, at, at.given, 'arguments'); }
        return this.host(node.name);
      }
      case 'ThisExpression': return this.self(env);
      case 'Super': { let at = env; while (at && !at.of) at = at.up; return at ? new Set([...(method(at.fn) && at.fn.static ? at.of.over : this.prototype(at.of).over)]) : NOTHING; }
      case 'FunctionExpression': case 'ArrowFunctionExpression': case 'FunctionDeclaration': return new Set([this.function(node, env)]);
      case 'ClassExpression': case 'ClassDeclaration': return this.class(node, env);
      case 'MemberExpression': case 'OptionalMemberExpression': {
        const on = this.value(node.object, env);
        const name = this.key(node, env);
        return union(this.get(on, name, env, node), node.computed && name === undefined ? this.plain(this.value(node.property, env)) : NOTHING);
      }
      case 'AwaitExpression': {
        const values = this.value(node.argument, env);
        const out = [values];
        // Waiting for an object with its own `then` calls it.
        for (const item of values) { const then = this.find(item, 'then'); if (then.size) { const made = this.make(node, env, 'resolve', undefined, this.id(item)); this.call(then, new Set([item]), { list: [new Set([made]), this.rejecter(node, env)], rest: NOTHING }, env, node); out.push(made.any); } }
        return union(...out);
      }
      case 'ChainExpression': return this.value(node.expression, env);
      case 'YieldExpression': { const values = this.value(node.argument, env); this.into(env.yields, node.delegate ? this.items(values, env, node) : values); return this.request; }
      case 'SequenceExpression': return node.expressions.map((item) => this.value(item, env)).at(-1);
      case 'ConditionalExpression': this.value(node.test, env); return union(this.value(node.consequent, env), this.value(node.alternate, env));
      case 'LogicalExpression': { const left = this.value(node.left, env); const right = this.value(node.right, env); return node.operator === '&&' ? union(right, this.plain(left)) : union(left, right); }
      case 'UnaryExpression': {
        const values = this.value(node.argument, env);
        if (node.operator === 'delete') { const at = unwrap(node.argument); if (/MemberExpression$/.test(at.type)) for (const item of this.value(at.object, env)) this.change(node, item, env); }
        return /^[-+~]$/.test(node.operator) ? union(this.plain(values), this.written(values, env, node)) : this.plain(values);
      }
      case 'BinaryExpression': { if (node.operator === 'in') for (const item of this.value(node.right, env)) this.read(node, item, undefined, env); if (node.operator === 'instanceof') for (const item of this.value(node.right, env)) this.call(this.find(item, '@@hasInstance'), new Set([item]), { list: [this.value(node.left, env)], rest: NOTHING }, env, node); const [a, b] = [this.value(node.left, env), this.value(node.right, env)];
        // `Date.now() - start`: how long the server has been running, which PHP starts again each time.
        const [one, two] = [this.plain(a), this.plain(b)];
        if (/^[!=]==?$/.test(node.operator)) this.compare(env, a, b);
        const late = /^([-<>]=?)$/.test(node.operator) ? this.clock : /^[!=]==?$/.test(node.operator) ? this.asked : undefined;
        // Only the value itself is compared, not everything a client that uses one holds.
        const early = (set) => [...set].some((item) => item === this.start || (item.random && item.any.has(this.start)) || (late === this.clock && item.kind === 'data' && item.any.has(this.start)));
        // Numbers from both times on both sides are sums that say nothing about how long it has been.
        const mixed = one.has(this.start) && two.has(this.start) && one.has(late) && two.has(late);
        if (this.last && !env.kept && late && !mixed && ((early(a) && two.has(late)) || (early(b) && one.has(late)))) this.writes.push({ node });
        return union(this.plain(a, b), this.written(union(a, b), env, node)); }
      case 'TemplateLiteral': { const values = union(...node.expressions.map((item) => this.value(item, env))); return union(this.plain(values), this.written(values, env, node)); }
      case 'UpdateExpression': return this.assign(node.argument, NOTHING, env, node, true);
      case 'AssignmentExpression': return this.assignment(node, env);
      case 'ArrayExpression': { const made = this.make(node, env, 'array'); for (const item of node.elements) if (item) this.into(made.any, item.type === 'SpreadElement' ? this.items(this.value(item.argument, env), env, item) : this.value(item, env)); return new Set([made]); }
      case 'ObjectExpression': {
        const made = this.make(node, env, 'object');
        for (const item of node.properties) {
          if (item.type === 'SpreadElement') { for (const from of this.value(item.argument, env)) this.spread(made, from, env, item); continue; }
          const name = this.key(item, env);
          if (item.type === 'ObjectMethod' && item.kind !== 'method') { const to = item.kind === 'get' ? made.gets : made.sets; this.into(this.place(to, name), new Set([this.function(item, env)])); continue; }
          this.put(made, name, item.type === 'ObjectMethod' ? new Set([this.function(item, env)]) : this.value(item.value, env));
        }
        return new Set([made]);
      }
      case 'TaggedTemplateExpression': return this.apply(node, node.tag, { list: [NOTHING, ...node.quasi.expressions.map((item) => this.value(item, env))], rest: NOTHING }, env);
      case 'NewExpression': { const values = this.value(node.callee, env); const args = this.args(node.arguments, env); return this.construct(values, args, env, node); }
      case 'ImportExpression': return this.dynamic(node.source, env);
      case 'CallExpression': case 'OptionalCallExpression': {
        const callee = unwrap(node.callee);
        if (callee.type === 'Import' || (callee.name === 'require' && !this.home.get(callee).names.has(callee))) return this.dynamic(node.arguments[0], env, callee.type !== 'Import');
        const args = this.args(node.arguments, env);
        if (callee.type === 'Super') { let at = env; while (at && !at.of) at = at.up; if (at) for (const parent of at.of.over) { this.begin(parent, this.self(env), args, env, node); if (parent.kind === 'package') for (const one of this.self(env)) this.into(one.over, new Set([parent])); } return NOTHING; }
        return this.apply(node, callee, args, env);
      }
      case 'JSXElement': return this.element(node, env);
      case 'JSXFragment': return union(...node.children.map((item) => this.value(item, env)));
      case 'JSXExpressionContainer': case 'JSXSpreadChild': return this.value(node.expression, env);
      case 'JSXMemberExpression': return this.get(this.value(node.object, env), node.property.name, env, node);
      case 'TSInstantiationExpression': case 'TSTypeAssertion': return this.value(node.expression, env);
      case 'RegExpLiteral': { if (!/[gy]/.test(node.flags)) return NOTHING; const made = this.make(node, env, 'data'); made.steps = true; return new Set([made]); }
      case 'MetaProperty': return NOTHING;
      default: return NOTHING;
    }
  }
  dynamic(source, env, required) {
    const at = unwrap(source);
    const spec = at?.type === 'StringLiteral' ? at.value : at?.type === 'TemplateLiteral' && !at.expressions.length ? at.quasis[0].value.cooked : undefined;
    if (spec === undefined) { this.value(at, env); return NOTHING; }
    const target = this.project.resolve(this.home.get(at).file, spec);
    if (target && isScript(target) && !this.code.has(target) && (required || /^Template/.test(at.type)) && this.last) this.writes.push({ node: at });
    return this.imported(!target ? { spec, name: '*' } : isScript(target) ? { file: target, namespace: true } : { asset: target, name: 'default' });
  }
  apply(node, raw, args, env) {
    const callee = unwrap(raw);
    if (/MemberExpression$/.test(callee.type)) {
      const on = this.value(callee.object, env);
      const name = this.key(callee, env);
      this.said.add(name);
      // `super.up()` runs the parent's method on this object.
      return callee.object.type === 'Super' ? this.call(this.get(on, name, env, node), this.self(env), args, env, node) : this.method(on, name, args, env, node);
    }
    const values = this.value(callee, env);
    if (this.last && !env.kept) this.straight.add(node);
    return this.call(values, NOTHING, args, env, node);
  }
  /** `<Card item={…}>` runs Card with these props. */
  element(node, env) {
    const props = this.make(node, env, 'object');
    for (const item of node.openingElement.attributes) {
      if (item.type === 'JSXSpreadAttribute') for (const from of this.value(item.argument, env)) this.spread(props, from, env, item);
      else if (item.value) this.put(props, item.name.name.name ?? item.name.name, this.value(item.value, env));
    }
    this.put(props, 'children', union(...node.children.map((item) => this.value(item, env))));
    const { name } = node.openingElement;
    if (name.type === 'JSXIdentifier' && /^[a-z]/.test(name.name)) return NOTHING;
    if (name.type !== 'JSXNamespacedName') this.call(this.value(name, env), NOTHING, { list: [new Set([props])], rest: NOTHING }, env, node);
    return NOTHING;
  }

  // ------------------------------------------------------------------ assignments

  /** Gives a pattern's names their values. `write` is set when the names were there already. */
  bind(pattern, values, env, node, write) {
    const at = unwrap(pattern);
    if (!at) return;
    if (at.type === 'AssignmentPattern') { this.bind(at.left, union(values, this.value(at.right, env)), env, node, write); return; }
    if (at.type === 'ObjectPattern') { for (const item of at.properties) if (item.type === 'RestElement') { const made = this.make(item, env, 'object'); for (const from of values) this.spread(made, from, env, node); this.bind(item.argument, new Set([made]), env, node, write); } else this.bind(item.value, this.get(values, this.key(item, env), env, node), env, node, write); return; }
    if (at.type === 'ArrayPattern') { const items = this.items(values, env, node); for (const item of at.elements) if (item) this.bind(item.type === 'RestElement' ? item.argument : item, item.type === 'RestElement' ? this.list(item, env, items) : items, env, node, write); return; }
    if (write) { this.assign(at, values, env, node, true); return; }
    const binding = at.type === 'Identifier' && this.home.get(at).names.get(at);
    if (binding) { const holder = this.holder(binding, env); this.into(this.place(holder.vars, binding), holder.kept ? this.keep(values) : values); }
  }
  /** `sure` marks a write that can't be a value made once, such as `n++`. */
  assign(raw, values, env, node, sure) {
    const at = unwrap(raw);
    const more = { target: at, values, sure };
    if (this.last && !env.kept) this.sets.push({ node, at });
    if (at.type === 'Identifier') {
      const binding = this.home.get(at).names.get(at);
      if (!binding) { more.name = at.name; this.change(node, this.world, env, more); this.put(this.world, at.name, values); return values; }
      if (binding.kind === 'module') return values;
      const holder = this.holder(binding, env);
      more.name = binding;
      this.change(node, holder, env, more);
      const held = holder.kept ? this.keep(values) : values;
      this.into(this.place(holder.vars, binding), held);
      return union(held, sure ? this.plain(this.place(holder.vars, binding)) : NOTHING);
    }
    if (!/MemberExpression$/.test(at.type)) return values;
    const name = this.key(at, env);
    more.name = name;
    if (name === undefined) more.asks = this.plain(this.value(at.property, env)).size > 0;
    let kept = false;
    for (const item of this.value(at.object, env)) {
      if (item.kind === 'module') continue;
      const setters = name === undefined ? NOTHING : this.find(item, name, 'sets');
      if (setters.size) { this.call(setters, new Set([item]), { list: [values], rest: NOTHING }, env, node); continue; }
      this.change(node, item, env, more);
      if (item.fn && name === 'prototype') { for (const one of values) this.into(this.prototype(item).over, new Set([one])); continue; }
      this.put(item, name, values);
      kept ||= item.kept;
    }
    return kept ? this.keep(values) : values;
  }
  assignment(node, env) {
    const values = this.value(node.right, env);
    if (/Pattern$/.test(node.left.type)) { this.bind(node.left, values, env, node, true); return values; }
    if (node.operator === '=') return this.assign(node.left, values, env, node);
    const before = this.value(node.left, env);
    if (/^(\?\?|\|\|)=$/.test(node.operator)) return union(before, this.assign(node.left, values, env, node));
    this.written(union(before, values), env, node);
    this.assign(node.left, node.operator === '&&=' ? values : this.plain(before, values), env, node, true);
    return this.plain(before, values);
  }

  // ------------------------------------------------------------------ statements

  run(node, env) {
    switch (node?.type) {
      case undefined: case 'ImportDeclaration': case 'ExportAllDeclaration': case 'EmptyStatement': return;
      case 'ExpressionStatement': this.value(node.expression, env); return;
      case 'VariableDeclaration': for (const item of node.declarations) if (item.init) { const values = this.value(item.init, env); this.bind(item.id, values, env, item); if (/using/.test(node.kind)) for (const one of values) this.call(union(this.find(one, '@@dispose'), this.find(one, '@@asyncDispose')), new Set([one]), { list: [], rest: NOTHING }, env, item); } return;
      case 'FunctionDeclaration': if (node.id) this.bind(node.id, new Set([this.function(node, env)]), env, node); return;
      case 'ClassDeclaration': this.class(node, env); return;
      case 'ReturnStatement': this.into(env.gives, this.value(node.argument, env)); return;
      case 'ExportNamedDeclaration': if (node.declaration) this.run(node.declaration, env); return;
      case 'ExportDefaultDeclaration': { const { main } = this.home.get(node); if (/^(Function|Class)Declaration$/.test(node.declaration.type) && node.declaration.id) this.run(node.declaration, env); this.into(main, this.value(node.declaration, env)); return; }
      case 'ForOfStatement': case 'ForInStatement': {
        const values = this.value(node.right, env);
        if (node.type === 'ForInStatement') for (const item of values) this.read(node.right, item, undefined, env);
        const items = node.type === 'ForOfStatement' ? this.items(values, env, node) : this.plain(values);
        if (node.left.type === 'VariableDeclaration') this.bind(node.left.declarations[0].id, items, env, node); else this.bind(node.left, items, env, node, true);
        this.run(node.body, env);
        return;
      }
      case 'IfStatement': {
        const on = this.server(node.test);
        if (on !== undefined) { this.run(on ? node.consequent : node.alternate, env); return; }
      }
      // falls through
      case 'WhileStatement': case 'DoWhileStatement': case 'ForStatement':
        if (node.init) if (node.init.type === 'VariableDeclaration') this.run(node.init, env); else this.value(node.init, env);
        if (node.test) { this.value(node.test, env); }
        this.value(node.update, env);
        for (const part of [node.consequent, node.alternate, node.body]) if (part) this.run(part, env);
        return;
      case 'SwitchStatement': { const on = this.value(node.discriminant, env); for (const item of node.cases) { this.compare(env, on, this.value(item.test, env)); for (const one of item.consequent) this.run(one, env); } return; }
      case 'ThrowStatement': this.into(this.thrown, this.value(node.argument, env)); return;
      case 'TryStatement': this.run(node.block, env); if (node.handler) { if (node.handler.param) this.bind(node.handler.param, this.thrown, env, node); this.run(node.handler.body, env); } if (node.finalizer) this.run(node.finalizer, env); return;
      case 'BlockStatement': for (const item of node.body) { this.run(item, env); if (item.type === 'IfStatement' && this.leaves(item)) return; } return;
      case 'LabeledStatement': this.run(node.body, env); return;
      case 'TSEnumDeclaration': { const binding = this.home.get(node).names.get(node.id); if (binding) this.into(this.variable(binding, env), new Set([this.make(node, env, 'object')])); return; }
      default:
    }
  }
  /** `typeof window === "undefined"`, which is true on a server. */
  server(raw) { const found = /^\(?typeof(?:window|document)([!=])==?["'`]undefined["'`]\)?$/.exec(this.text(raw)); return found ? found[1] === '=' : undefined; }
  /** `if (typeof window === "undefined") return store;`: a server never gets past it. */
  leaves(node) { const on = this.server(node.test); const taken = on === undefined ? undefined : on ? node.consequent : node.alternate; return /^(Return|Throw)Statement$/.test((taken?.type === 'BlockStatement' ? taken.body.at(-1) : taken)?.type ?? ''); }
  step(env) {
    const { fn } = env;
    if (fn.type === 'Program') { for (const statement of fn.body) if (!/^(Import|ExportAll)Declaration$/.test(statement.type)) this.load(statement, env); return; }
    if (!fn.body) return;
    if (fn.body.type === 'BlockStatement') this.run(fn.body, env); else this.into(env.gives, this.value(fn.body, env));
  }
  /** One statement at the top of a file, without the parts that stay in the browser. */
  load(statement, env) {
    if (statement.type === 'ExportNamedDeclaration' && !statement.declaration) return;
    const node = statement.declaration ?? statement;
    if (node.type !== 'VariableDeclaration') { if (this.runs(statement)) this.run(statement, env); return; }
    for (const item of node.declarations) if (item.init && this.runs(item)) this.bind(item.id, this.value(item.init, env), env, item);
  }
  /** Works through scopes until nothing new turns up. Only `full`, a look at every scope, proves that. */
  settle(full) {
    do {
      if (full) this.again = new Set(this.running);
      this.moved = false;
      while (this.again.size) {
        const next = [...this.again];
        this.again.clear();
        for (const env of next) { reader = env; this.step(env); if (this.work > MAX) { reader = undefined; return; } }
        reader = undefined;
        this.sync();
      }
    } while (full && this.moved);
  }

  /** The lines of request code that change something kept. */
  changes() {
    this.last = false;
    for (const name of this.code.keys()) this.file(name);
    this.settle();
    // Next, whatever the site calls itself: what no file here calls. The files nothing imports come first.
    const used = new Set([...this.files.keys()].flatMap((name) => this.project.module(name).imports.map((item) => item.target)));
    const waiting = () => [...this.functions].filter(({ fn, env }) => env && !this.called.has(fn));
    for (const first of [true, false]) for (let next; (next = waiting().filter((item) => first ? !used.has(this.home.get(item.fn).file) && this.exported(item.fn) : this.exported(item.fn) || this.wanted(item))).length;) {
      for (const item of first ? next : next.slice(0, 1)) this.enter(new Set([item]), item.owner ? this.request : NOTHING, this.later(this.home.get(item.fn).env), item.fn);
      this.settle();
      if (this.work > MAX) return undefined;
      if (!waiting().length) this.settle(true);
    }
    this.settle(true);
    if (this.work > MAX) return undefined;
    this.writes = []; this.alters = []; this.sets = []; this.reads = new Map(); this.runsAt = new Map(); this.asking = new Set(); this.compared = new Set(); this.straight = new Set();
    this.last = true;
    for (const env of [...this.running]) this.step(env);
    this.last = false;
    return this.refused();
  }
  /** Whether code that runs calls something by a name this function has. */
  wanted(item) {
    const names = new Set();
    for (const one of [this.asked, this.world, ...[...this.made.values()].flatMap((made) => made.names ? made : [...made])]) { if (one.any.has(item) || (one.whole && [...one.names.values()].some((set) => set.has(item)))) return true; for (const part of ['names', 'gets', 'sets']) for (const [name, set] of one[part]) if (set.has(item)) names.add(name); }
    return !names.size || this.said.has(undefined) || [...names].some((name) => this.said.has(name));
  }
  exported(fn) { for (let at = this.parent(fn); at; at = this.parent(at)) if (/^Export/.test(at.type)) return true; else if (runnable(at)) return false; return false; }

  // ------------------------------------------------------------------ values made once

  /**
   * `client ??= make()` and `if (!client) client = make()` make one value for everyone, which PHP makes for
   * each request. To tell whether anyone could notice, each function a request starts is walked through as two
   * runs side by side: one where the value isn't there yet, and one where an earlier request left it. Both must
   * do the same, apart from code that only makes the value. Whatever this can't follow is refused.
   */
  refused() {
    /** Everything written to one place: a variable, or a name on an object. */
    const places = new Map();
    const out = new Set(this.writes.filter((write) => !write.item).map(({ node }) => node));
    for (const write of this.writes) { if (!write.item) continue; const key = `${this.id(write.item)}:${typeof write.name === 'object' ? this.id(write.name) : write.name}`; if (!places.has(key)) places.set(key, { item: write.item, name: write.name, all: [], fills: [] }); places.get(key).all.push(write); }
    const making = [];
    const rest = [];
    for (const place of places.values()) {
      place.fills = place.all.filter((write) => write.target && !this.empties(write.node));
      place.good = place.name !== undefined && place.fills.length > 0 && place.all.every((write) => write.target && !write.sure && !write.asks && write.node.type === 'AssignmentExpression') && this.vacant(place) && new Set(place.fills.map(({ node }) => this.text(node.right))).size === 1;
      const alone = place.good && this.unnoticed([place]);
      if (alone) making.push(...alone); else rest.push(place);
    }
    // `client = new Client(); db = client.db()`: two that are always made together.
    const block = (place) => { for (let at = place.fills[0]?.node; at; at = this.parent(at)) if (at.type === 'BlockStatement') return at; return undefined; };
    for (const [at, group] of Map.groupBy([...places.values()].filter((place) => place.good && place.fills.length === 1), block)) {
      const both = at && group.length > 1 && group.some((place) => rest.includes(place)) && this.unnoticed(group);
      if (both) { making.push(...both); for (const place of group) if (rest.includes(place)) rest.splice(rest.indexOf(place), 1); }
    }
    // `table = new Map(); for (…) table.set(…)`: still making it, in code that only runs to make it.
    const inside = (node) => node && making.some((root) => this.home.get(root) === this.home.get(node) && root.start <= node.start && root.end >= node.end);
    for (const place of rest) if (!place.all.every(({ node, item }) => inside(node) && inside(item.from?.node ?? item.node))) for (const { node } of place.all) out.add(node);
    return out;
  }
  empties(node) { const right = node.type === 'AssignmentExpression' && node.operator === '=' ? unwrap(node.right) : undefined; return Boolean(right) && (right.type === 'NullLiteral' || right.name === 'undefined' || right.value === false); }
  /** Whether a place holds nothing when the files have loaded. */
  vacant({ item, name }) {
    const nothing = (raw) => { const at = unwrap(raw); return !at || at.type === 'NullLiteral' || at.name === 'undefined' || at.value === false || at.value === 0 || at.value === ''; };
    if (typeof name === 'object') { const { node } = name.path; return node.type === 'VariableDeclarator' && node.id.type === 'Identifier' && (nothing(node.init) || this.fromWorld(node.init)); }
    const node = item.node ?? item.from?.node;
    const list = node?.type === 'ObjectExpression' ? node.properties : isClass(node) ? node.body.body : node?.type === 'NewExpression' ? [...(item.over ?? [])].flatMap((one) => [...(one.names.get('constructor') ?? [])]).flatMap((one) => isClass(one.fn) ? one.fn.body.body : []) : [];
    if (list.some((one) => one.type === 'SpreadElement')) return false;
    if (!list.filter((one) => String(one.key?.name ?? one.key?.value ?? (one.key?.type === 'PrivateName' ? `#${one.key.id.name}` : '')) === name).every((one) => nothing(one.value))) return false;
    return !this.filled.some((one) => one.item === item && (one.name === name || one.name === undefined) && !nothing(one.node.right ?? one.node));
  }
  /** `let cached = global.mongoose`, which is empty when a process starts. */
  fromWorld(raw) { const at = unwrap(raw); return at?.type === 'MemberExpression' && /^(global|globalThis)$/.test(at.object.name ?? ''); }

  /** Whether every function a request starts does the same in both runs. Returns the code that only makes the places. */
  unnoticed(places) {
    const run = { places, makes: [], known: new Map(), touched: new Map() };
    for (const fn of this.entries) if (this.touches(fn.body ?? fn, run) && this.body(fn, new Set(), run) === undefined) return undefined;
    // A place no request reads or fills here is filled by code this didn't reach.
    if (!places.every((place) => place.fills.every(({ node }) => run.makes.some((root) => root.start <= node.start && root.end >= node.end && this.home.get(root) === this.home.get(node))))) return undefined;
    return this.quiet(run.makes, places) && places.every((place) => place.fills.every(({ node, values }) => !this.asks(values) && !this.chosen(node.right, run.makes) && ![...values].some((one) => [one, one.twin, one.from].some((same) => this.compared.has(same))))) ? run.makes : undefined;
  }
  at(node, places) { const list = this.reads.get(node); return list && places.find((place) => list.some(({ item, name }) => item === place.item && (name === place.name || name === undefined))); }
  /** Whether an expression is one of these places itself, as in `client` or `cached.client`. */
  is(raw, places) { const node = unwrap(raw); return places.find((place) => /^(Identifier|(Optional)?MemberExpression)$/.test(node?.type ?? '') && this.reads.get(node)?.some(({ item, name }) => item === place.item && name === place.name)); }
  filling(node, places) { return places.find((place) => place.all.some((write) => write.node === node)); }
  /** Whether running this reads or fills a place, itself or in a function it calls. */
  touches(root, run, seen = new Set()) {
    if (run.touched.has(root)) return run.touched.get(root);
    if (seen.has(root)) return false;
    seen.add(root);
    let found = false;
    walk(root, (node) => {
      if (found || (node !== root && (runnable(node) || isClass(node)))) return false;
      if (this.at(node, run.places) || this.filling(node, run.places)) found = true;
      for (const fn of this.runsAt.get(node) ?? []) if (fn.type && this.touches(isClass(fn) ? fn : fn.body, run, seen)) found = true;
      return !found;
    });
    if (found || seen.size === 1) run.touched.set(root, found);
    return found;
  }
  /** Walks through a function in both runs. Returns what is always made by the end, or undefined when they differ. */
  body(fn, made, run) {
    if (isClass(fn)) return this.touches(fn, run) && made.size < run.places.length ? undefined : made;
    const key = `${this.id(fn)}:${run.places.map((place) => Number(made.has(place))).join('')}`;
    if (run.known.has(key)) return run.known.get(key);
    run.known.set(key, made);
    const ends = [];
    let after = made;
    for (const param of fn.params ?? []) if (after) after = this.expression(param, after, run);
    if (after) after = fn.body.type === 'BlockStatement' ? this.statements(fn.body.body, after, { run, ends }) : this.expression(fn.body, after, run);
    const out = after === undefined ? undefined : this.both([...ends, ...(after ? [after] : [])], made);
    run.known.set(key, out);
    return out;
  }
  both(list, other) { return list.length ? new Set([...list[0]].filter((place) => list.every((set) => set.has(place)))) : other; }
  /** `null` when nothing goes on past these, and undefined when the runs differ. `says` is what code that only makes must return. */
  statements(list, made, more) {
    let at = made;
    for (let i = 0; i < list.length; i++) {
      if (at === null) return null;
      at = this.statement(list[i], at, more, list.slice(i + 1));
      if (at === undefined) return undefined;
      if (at?.done !== undefined) return at.done;
    }
    return at;
  }
  statement(node, made, more, rest) {
    const { run, ends, alone } = more;
    const inner = (one, from = made) => !one ? from : one.type === 'BlockStatement' ? this.statements(one.body, from, more) : this.statements([one], from, more);
    const join = (...all) => all.includes(undefined) ? undefined : (([first, ...others]) => first ? this.both([first, ...others]) : null)(all.filter(Boolean));
    if (!alone && !this.touches(node, run) && !this.has(node, (item) => /^(Return|Throw)Statement$/.test(item.type) && !this.within(item, node))) return made;
    switch (node.type) {
      case 'ExpressionStatement': {
        const at = unwrap(node.expression);
        // `!client && (client = make());`
        if (at.type === 'LogicalExpression' && at.operator === '&&' && this.unsure(at.left, made, run)) return this.split(at.left, { type: 'ExpressionStatement', expression: at.right, start: at.right.start, end: at.right.end, of: at.right }, undefined, made, more, rest);
        return this.expression(node.expression, made, run, alone);
      }
      case 'VariableDeclaration': { let at = made; for (const item of node.declarations) if (at && item.init) at = this.expression(item.init, at, run, alone); return at; }
      case 'BlockStatement': return inner(node);
      case 'IfStatement': {
        if (this.unsure(node.test, made, run)) return this.split(node.test, node.consequent, node.alternate, made, more, rest);
        const from = this.expression(node.test, made, run, alone);
        return from && join(inner(node.consequent, from), node.alternate ? inner(node.alternate, from) : from);
      }
      case 'ReturnStatement': {
        const at = node.argument ? this.expression(node.argument, made, run, alone) : made;
        if (at === undefined || (alone && !(more.says !== undefined && this.given(more.says, run.places) === this.given(node.argument, run.places)))) return undefined;
        ends.push(at);
        return null;
      }
      // Throwing once the value is there happens to the first request only.
      case 'ThrowStatement': return alone && made.size && !more.catching ? undefined : this.expression(node.argument, made, run, alone) && null;
      case 'TryStatement': {
        const tried = inner(node.block);
        const caught = node.handler ? this.statements(node.handler.body.body, made, { ...more, catching: true, run: { ...run, catching: true } }) : null;
        const last = node.finalizer ? inner(node.finalizer) : made;
        if (tried === undefined || caught === undefined || last === undefined) return undefined;
        return last === null ? null : join(tried, caught);
      }
      case 'ForStatement': case 'WhileStatement': case 'DoWhileStatement': case 'ForOfStatement': case 'ForInStatement': case 'LabeledStatement': case 'SwitchStatement': {
        const parts = [node.init, node.right, node.test, node.discriminant, ...(node.cases ?? []).map((item) => item.test)].filter(Boolean);
        for (const part of parts) if ((part.type === 'VariableDeclaration' ? this.statement(part, made, more, []) : this.expression(part, made, run, alone)) === undefined) return undefined;
        if (node.update && this.expression(node.update, made, run, alone) === undefined) return undefined;
        const loop = { ...more, loop: true };
        for (const part of node.cases ? node.cases.map((item) => item.consequent) : [[node.body]]) if (this.statements(part.flatMap((item) => item.type === 'BlockStatement' ? item.body : [item]), made, loop) === undefined) return undefined;
        return made;
      }
      case 'BreakStatement': case 'ContinueStatement': return null;
      case 'FunctionDeclaration': case 'EmptyStatement': return made;
      default: return this.touches(node, run) ? undefined : made;
    }
  }
  /** Whether a condition asks about a place that isn't made yet. */
  unsure(test, made, run) { return this.has(test, (item) => { const place = this.at(item, run.places); return place && !made.has(place); }); }
  /** What a condition is in a run where the missing places are `there`, or undefined when that isn't known. */
  known(raw, there, made, run) {
    const at = unwrap(raw);
    const place = this.is(at, run.places);
    if (place && !made.has(place)) return there;
    if (at.type === 'UnaryExpression' && at.operator === '!') { const one = this.known(at.argument, there, made, run); return one === undefined ? undefined : !one; }
    if (at.type === 'LogicalExpression' && at.operator !== '??') {
      const [a, b] = [at.left, at.right].map((one) => this.known(one, there, made, run));
      const ends = at.operator === '||';
      return a === ends || b === ends ? ends : a === undefined || b === undefined ? undefined : !ends;
    }
    if (at.type === 'BinaryExpression' && /^[!=]==?$/.test(at.operator)) {
      const right = unwrap(at.right);
      const left = unwrap(at.left);
      const kind = left.type === 'UnaryExpression' && left.operator === 'typeof' && right.value === 'undefined';
      const one = this.is(kind ? left.argument : left, run.places);
      // A place that starts as null isn't `undefined`, so only `== null` covers both.
      const starts = one && (typeof one.name === 'object' && !one.name.path.node.init ? 'undefined' : 'other');
      if (one && !made.has(one) && (right.type === 'NullLiteral' ? at.operator.length === 2 || starts === 'other' : (kind || right.name === 'undefined') && (at.operator.length === 2 && !kind ? true : starts === 'undefined'))) return at.operator[0] === '!' ? there : !there;
      return undefined;
    }
    // `client.closed`: a client can stop working, and is then made again.
    const base = (one) => /^(Optional)?(Member|Call)Expression$/.test(one.type) ? base(unwrap(one.object ?? one.callee)) : one;
    const on = this.is(base(at), run.places);
    return there && on && at !== base(at) && !made.has(on) && on.fills.every(({ values }) => values.size && [...values].every((one) => one.kind === 'package' && !one.memory)) ? 'usable' : there ? undefined : on ? false : undefined;
  }
  /** `if (client) return client;` and `if (!client) client = make();`: the two runs part here. */
  split(test, yes, no, made, more, rest) {
    const { run, ends, alone } = more;
    if (alone || more.loop || this.has(test, (item) => this.asking.has(item) && !this.at(item, run.places))) return undefined;
    const [without, found] = [false, true].map((there) => this.known(test, there, made, run));
    if (typeof without !== 'boolean') return undefined;
    // `!client || client.closed`: usable as it is, unless it has to be made again.
    const there = typeof found === 'boolean' ? found : this.has(test, (item) => item.type === 'LogicalExpression') ? !without : undefined;
    if (there === undefined || there === without) return undefined;
    const list = (one) => !one ? [] : one.type === 'BlockStatement' ? one.body : [one];
    const [makes, has] = without ? [list(yes), list(no)] : [list(no), list(yes)];
    const leaves = (body) => body.at(-1)?.type === 'ReturnStatement' ? body.at(-1) : undefined;
    const logged = (body) => body.every(logs);
    const only = (body, says) => {
      const own = [];
      const at = this.statements(body, made, { run, ends: own, alone: true, says });
      if (at === undefined) return undefined;
      run.makes.push(...body.map((item) => item.of ?? item));
      return { at, own };
    };
    const back = leaves(has);
    if (back) {
      // With it, the function ends here. Without it, what follows must only make it and return the same.
      if (!logged(has.slice(0, -1)) || more.nested || !this.isRest(test, rest)) return undefined;
      const got = only([...makes, ...rest], back.argument ?? null);
      if (!got || (got.at && back.argument)) return undefined;
      const all = [...got.own, ...(got.at ? [got.at] : [])];
      ends.push(this.both(all, made));
      return { done: null };
    }
    if (!logged(has)) return undefined;
    const end = leaves(makes);
    if (end) {
      // Without it, the function ends here. With it, only the same return may follow.
      const next = rest.filter((item) => !logs(item));
      if (next[0]?.type !== 'ReturnStatement') return undefined;
      const got = only(makes, next[0].argument ?? null);
      if (!got || got.at) return undefined;
      ends.push(this.both(got.own, made));
      return { done: null };
    }
    const got = only(makes);
    return got && (got.at ?? { done: null });
  }
  /** Whether what follows a condition is the rest of the function. */
  isRest(test, rest) { let at = this.parent(test); while (at && at.type !== 'BlockStatement') at = this.parent(at); return Boolean(at) && runnable(this.parent(at)) && (!rest.length || at.body.at(-1) === rest.at(-1)); }
  within(item, root) { for (let at = this.parent(item); at && at !== root; at = this.parent(at)) if (runnable(at)) return true; return false; }

  /** Works through an expression in the order it runs. `alone` marks code that only runs to make a place. */
  expression(raw, made, run, alone) {
    const node = unwrap(raw);
    if (!node || runnable(node)) return made;
    if (!this.touches(node, run)) return made;
    const each = (list) => { let at = made; for (const item of list) if (at) at = this.expression(item, at, run, alone); return at; };
    const makes = (place, value, whole = node) => { if (this.expression(value, made, run, alone) === undefined) return undefined; run.makes.push(whole); return new Set([...made, place]); };
    const place = this.filling(node, run.places);
    if (place) {
      if (this.empties(node)) return run.catching ? made : undefined;
      if (/^(\?\?|\|\|)=$/.test(node.operator)) return makes(place, node.right);
      const right = unwrap(node.right);
      if (right.type === 'LogicalExpression' && right.operator !== '&&' && this.is(right.left, [place])) return makes(place, right.right);
      // Every request makes it again, the same way.
      return node.operator === '=' ? makes(place, node.right) : undefined;
    }
    const own = this.is(node, run.places);
    if (own) return made.has(own) ? made : undefined;
    switch (node.type) {
      case 'LogicalExpression': {
        const one = node.operator !== '&&' && this.is(node.left, run.places);
        const right = unwrap(node.right);
        // `client || (client = make())`
        if (one && !made.has(one)) { if (this.filling(right, [one]) && right.operator === '=' && !alone) return makes(one, right.right, right); return undefined; }
        const left = this.expression(node.left, made, run, alone);
        return left && this.expression(node.right, left, run, alone) && left;
      }
      case 'ConditionalExpression': {
        const one = this.is(node.test, run.places);
        const other = unwrap(node.alternate);
        // `client ? client : (client = make())`
        if (one && !made.has(one)) { if (!alone && this.is(node.consequent, [one]) && this.filling(other, [one]) && other.operator === '=') return makes(one, other.right, other); return undefined; }
        const from = this.expression(node.test, made, run, alone);
        const ways = from && [node.consequent, node.alternate].map((item) => this.expression(item, from, run, alone));
        return ways && !ways.includes(undefined) ? this.both(ways) : undefined;
      }
      default: {
        const parts = [];
        for (const key of Object.keys(node)) if (!/^(loc|extra|leadingComments|trailingComments|innerComments)$/.test(key)) for (const item of [node[key]].flat()) if (item && typeof item.type === 'string') parts.push(item);
        const from = each(parts.sort((a, b) => a.start - b.start));
        if (from === undefined) return undefined;
        const read = this.at(node, run.places);
        if (read && !made.has(read) && !from.has(read)) return undefined;
        let after = from;
        const ran = [...(this.runsAt.get(node) ?? [])];
        for (const fn of ran) if (fn.type && this.touches(isClass(fn) ? fn : fn.body, run)) {
          const got = this.body(fn, from, run);
          if (got === undefined) return undefined;
          // A function that isn't waited for, or that something else calls, may not have run yet.
          const surely = this.straight.has(node) && ran.every((one) => one.type) && !fn.generator && (!fn.async || this.waited(node));
          after = surely ? after === from ? got : this.both([after, got]) : from;
          if (!surely) break;
        }
        return after;
      }
    }
  }
  waited(node) { let at = this.parent(node); while (/^(TS|Parenthesized)/.test(at?.type ?? '')) at = this.parent(at); return at?.type === 'AwaitExpression'; }
  has(root, test) { let found = false; walk(root, (item) => { if (!found && test(item)) found = true; return !found; }); return found; }
  /** What a function gives, with each place written the same way as the value it was filled with. */
  given(raw, places) {
    const node = unwrap(raw);
    if (!node) return '';
    const place = this.is(node, places) ?? places.find((one) => one.fills.some(({ node: write }) => write === node || (node.type === 'Identifier' && unwrap(write.right)?.name === node.name && this.home.get(write).names.get(unwrap(write.right)) === this.home.get(node).names.get(node) && this.home.get(node).names.get(node)?.constant)));
    if (place) return `place ${this.id(place)}`;
    if (node.type === 'AwaitExpression') return this.given(node.argument, places);
    if (node.type === 'ObjectExpression' && node.properties.every((item) => item.type === 'ObjectProperty')) return JSON.stringify(node.properties.map((item) => [this.text(item.key), this.given(item.value, places)]).sort());
    // Anything else has to be written out, or the two could differ.
    return /^(String|Numeric|Boolean|Null)Literal$/.test(node.type) ? this.text(node) : `other ${this.id(node)}`;
  }
  /** Whether the request had a part in what this gives, through any variable or argument on the way. */
  chosen(raw, roots, seen = new Set()) {
    if (!raw || seen.has(raw)) return false;
    seen.add(raw);
    if (this.has(raw, (item) => this.asking.has(item))) return true;
    const { names } = this.home.get(raw);
    const makes = (node) => roots.some((root) => this.home.get(root) === this.home.get(node) && root.start <= node.start && root.end >= node.end);
    return this.has(raw, (item) => {
      const binding = item.type === 'Identifier' && names.get(item);
      if (!binding || binding.kind === 'module') return false;
      const fn = this.owner(binding);
      if (fn.type === 'Program' || (fn.start >= raw.start && fn.end <= raw.end)) return false;
      const init = binding.path.node.init;
      if (makes(binding.identifier)) return Boolean(init) && this.chosen(init, roots, seen);
      // From before the making started: only something fixed that nothing changes on the way.
      if (this.sets.some(({ at }) => { let on = unwrap(at); while (/MemberExpression$/.test(on.type)) on = unwrap(on.object); return names.get(on) === binding; }) || !binding.constant) return true;
      if (binding.kind === 'param') return [...this.runsAt].some(([call, set]) => set.has(fn) && (call === fn || !call.arguments || call.arguments.some((one) => this.chosen(one, roots, seen))));
      return !init || this.chosen(init, roots, seen) || [...this.alters, ...this.writes].some((one) => { const node = one.item && (one.item.node ?? one.item.from?.node); return node && node === unwrap(init) && !makes(one.node); });
    });
  }
  /** Whether code that makes a value does nothing else anyone could notice, in any function it calls. */
  quiet(nodes, places) {
    const roots = new Set(nodes);
    const inside = (node) => node && [...roots].some((root) => this.home.get(root) === this.home.get(node) && node.start >= root.start && node.end <= root.end);
    const calls = [];
    for (const root of roots) walk(root, (item) => { const run = this.runsAt.get(item); if (run) { calls.push([item, run]); for (const fn of run) if (fn.type && !inside(fn)) { for (const one of isClass(fn) ? fn.body.body.filter((part) => /Property$/.test(part.type) && !part.static && part.value).map((part) => part.value) : [fn]) roots.add(one); } } });
    for (const root of roots) if (this.has(root, (item) => this.asking.has(item))) return false;
    // Only what this code made itself may change.
    for (const { node, item } of this.alters) if (inside(node) && !(item.vars ? inside(item.fn) || roots.has(item.fn) : inside(item.node) || inside(item.from?.node))) { const at = this.sets.find((one) => one.node === node)?.at; if (!(at?.type === 'Identifier' && inside(this.home.get(at).names.get(at)?.identifier))) return false; }
    for (const root of roots) if (this.has(root, (item) => /^(New|(Optional)?Call|TaggedTemplate)Expression$/.test(item.type) && !this.harmless(item, places))) return false;
    return true;
  }
  /** Whether a call to code we can't read only makes or reads something. */
  harmless(node, places) {
    const outside = [...(this.runsAt.get(node) ?? [])].filter((one) => !one.type);
    const callee = unwrap(node.callee ?? node.tag);
    const name = callee.property?.name ?? callee.name ?? '';
    const args = node.arguments ?? [];
    if (callee.object?.name === 'console') return true;
    if (name === 'fetch' && !callee.object) return !args.some((item) => item.type === 'NewExpression') && (args.length < 2 || (args[1].type === 'ObjectExpression' && args[1].properties.every((item) => item.type === 'ObjectProperty' && !item.computed && (/^(headers|cache|next|signal|redirect)$/.test(item.key.name ?? '') || (item.key.name === 'method' && /^get$/i.test(item.value.value ?? ''))))));
    if (!outside.some((one) => one.kind === 'package')) return true;
    if (node.type === 'NewExpression') return true;
    if (callee.computed || !name || args.some((item) => /\bmethod["']?:["'`](?!get\b)/i.test(this.text(item)))) return false;
    // `const add = db.coupon.create; add({})`
    const binding = callee.type === 'Identifier' && this.home.get(callee).names.get(callee);
    if (binding && binding.kind !== 'module' && !/^require\(/.test(binding.path.node.init ? this.text(binding.path.node.init) : '')) return false;
    // Text that a database runs.
    const text = [...args, ...(node.quasi?.quasis ?? [])].map((item) => item.type === 'StringLiteral' ? item.value : item.type === 'TemplateLiteral' ? item.quasis[0].value.cooked : item.value?.cooked ?? '');
    if (text.some((one) => /^\s*(insert|update|delete|drop|truncate|alter|replace|merge|call|grant)\b/i.test(one))) return false;
    if (/^(query|execute|\$queryRaw|sql)$/.test(name) || node.type === 'TaggedTemplateExpression') return text.some((one) => /^\s*(select|show|pragma|create\s+(table|index)\s+if\s+not)\b/i.test(one));
    const direct = outside.every((one) => one.kind !== 'package' || (one.spec && !one.node));
    // `drizzle(pool)`, `axios.create(…)` and `mongoose.set("strictQuery", true)` belong to the package itself.
    if (direct && /^(create|make|build)[A-Z]/.test(name)) return CLIENTS.test(name);
    if (direct && !callee.object) return !EFFECTS.test(name);
    if (direct && name === 'create') return outside.every((one) => one.kind !== 'package' || /^(default|\*)$/.test(one.name));
    if (direct && name === 'set') return outside.every((one) => one.kind !== 'package' || one.spec === 'mongoose');
    return MAKES.test(name);
  }
}
