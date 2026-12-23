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
const HOLDS = /(^|[-/@])(cache|memoize|limit|rate|throttle|quota|memory|bottleneck|keyv|map|ttl\w*|queue|zustand|redux|reduxjs|rxjs|xstate|memoizee|lokijs|nedb\w*|pglite|slow-down|brute|bloom\w*|denque|mnemonist|dataloader|tsyringe|awilix|inversify|lowdb|conf|store|nanostores|valtio|jotai)([-/].*)?$|lru|ratelimit|rate-limit|limiter|node-cache/i;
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
/** What a client does before its first use. */
const STARTS = /^(connect|init\w*|set|set[A-Z]\w*|config\w*|auth\w*|register\w*|load\w*|open|start|use|plugin|extend|sync|ping|on|once|then|catch|finally)$/;
/** What code calls to change something elsewhere, such as a row, a queue or a mailbox. */
const EFFECTS = /^(create(Many)?|insert\w*|update\w*|upsert\w*|delete\w*|destroy|remove\w*|save\w*|put\w*|patch|post|send\w*|publish|enqueue|dispatch|emit|notify|charge|incr\w*|decr\w*|increment|decrement|write\w*|append\w*|exec\w*|\$executeRaw\w*|track|capture\w*|unlink|mkdir|rename|truncate|drop\w*)$/;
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
      if (item.kind === 'module') { if (name) out.push(this.imported(origin(this.project, item.file, name))); else for (const key of this.file(item.file).own.keys()) out.push(this.imported(origin(this.project, item.file, key))); continue; }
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
      if (env.kept) this.call(new Set([item]), self, { list: [], rest: this.request }, this.later(env), node);
    };
    for (const item of this.deep(this.every(args), false, true)) {
      this.read(node, item, undefined, env);
      if (item.kind === 'bound' || (item.fn && item.kind !== 'class')) run(item, NOTHING);
      // An object of the site's own class: its methods can be called too.
      else if (item.kind === 'object') for (const fn of this.methods(item)) run(fn, new Set([item]));
    }
    return union(...out);
  }
  methods(item, seen = new Set()) {
    const out = [];
    for (const over of item.over) if (!seen.has(over)) {
      seen.add(over);
      for (const part of ['names', 'gets', 'sets']) for (const [name, set] of over[part]) if (name !== 'constructor') for (const one of set) if (one.kind === 'function') out.push(one);
      out.push(...this.methods(over, seen));
    }
    return out;
  }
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
    const [memory, limits] = [any((item) => item.memory) || (node.arguments ?? []).some((item) => item.value === ':memory:'), any((item) => item.limits)];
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
      if (own.size || gets.size) { out.push(this.call(gets.size ? this.get(new Set([item]), name, env, node) : own, new Set([item]), args, env, node)); if (name !== undefined) continue; }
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
      case 'Set': case 'WeakSet': { const made = this.make(node, env, 'set'); this.into(made.any, this.items(first, env, node)); return new Set([made]); }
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
      case 'SwitchStatement': this.value(node.discriminant, env); for (const item of node.cases) { this.value(item.test, env); for (const one of item.consequent) this.run(one, env); } return;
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
      for (const item of first ? next : next.slice(0, 1)) this.call(new Set([item]), item.owner ? this.request : NOTHING, { list: [], rest: this.request }, this.later(this.home.get(item.fn).env), item.fn);
      this.settle();
      if (this.work > MAX) return undefined;
      if (!waiting().length) this.settle(true);
    }
    this.settle(true);
    if (this.work > MAX) return undefined;
    this.writes = []; this.alters = []; this.sets = []; this.reads = new Map(); this.runsAt = new Map(); this.asking = new Set(); this.compared = new Set();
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
   * each request. That is the same thing when three things hold: neither the request nor the time has a part in
   * making it, making it does nothing else anyone could notice, and nobody can look before it is made.
   */
  refused() {
    const empty = ({ node }) => { const right = node.type === 'AssignmentExpression' && node.operator === '=' ? unwrap(node.right) : undefined; return right && (right.type === 'NullLiteral' || right.name === 'undefined'); };
    /** Everything written to one place: a variable, or a name on an object. */
    const places = new Map();
    for (const write of this.writes) { if (!write.item) continue; const key = `${this.id(write.item)}:${typeof write.name === 'object' ? this.id(write.name) : write.name}`; if (!places.has(key)) places.set(key, []); places.get(key).push(write); }
    const out = new Set(this.writes.filter((write) => !write.item).map(({ node }) => node));
    const [fine, rest] = [[], []];
    for (const all of places.values()) {
      const place = { item: all[0].item, name: all[0].name, fills: all.filter((write) => write.target && !empty(write)) };
      const ok = place.fills.length > 0 && all.every((write) => write.target && !write.sure && !write.asks) && new Set(place.fills.map(({ node }) => node.right && this.text(node.right))).size === new Set(place.fills.filter(({ node }) => this.around(node) === this.around(place.fills[0].node)).map(({ node }) => node.right && this.text(node.right))).size && place.fills.every((write) => this.fill(write, place)) && this.seen(place);
      if (ok) fine.push(place); else rest.push(all);
    }
    // `table = new Map(); for (…) table.set(…)`: still making it.
    const making = ({ node, item }) => fine.some((place) => place.fills.some((write) => this.around(write.node) === this.around(node) && [...write.values].some((one) => one === item || one === item.from || one.twin === item)) && this.guarded(node, place));
    for (const all of rest) if (!all.every(making)) for (const { node } of all) out.add(node);
    return out;
  }
  fill({ node, values }, place) { return node.type === 'AssignmentExpression' && !this.asks(values) && ![...values].some((one) => [one, one.twin, one.from].some((same) => this.compared.has(same))) && this.guarded(node, place) && this.quiet([node.right], place) && !this.chosen(node.right); }
  /** Whether the request had a part in what this gives, through any variable or argument on the way. */
  chosen(raw, seen = new Set()) {
    if (!raw || seen.has(raw)) return false;
    seen.add(raw);
    if (this.personal(raw)) return true;
    const { names } = this.home.get(raw);
    return this.has(raw, (item) => {
      const binding = item.type === 'Identifier' && names.get(item);
      if (!binding || binding.kind === 'module') return false;
      const fn = this.owner(binding);
      if (fn.type === 'Program' || (fn.start >= raw.start && fn.end <= raw.end)) return false;
      if (binding.kind === 'param') return [...this.runsAt].some(([call, set]) => set.has(fn) && (call.arguments ?? []).some((one) => this.chosen(one, seen)));
      const made = binding.path.node.init;
      if (made && this.chosen(made, seen)) return true;
      return this.sets.some(({ node, at }) => at.type === 'Identifier' && names.get(at) === binding && (this.chosen(node.right, seen) || this.picked(node, fn)));
    });
  }
  /** Whether a condition about the request decides if this runs. */
  picked(node, until) { for (let at = this.parent(node), from = node; at && at !== until; from = at, at = this.parent(at)) if (/^(If|Switch|While|For|Conditional|Logical)/.test(at.type) && at.consequent !== undefined ? at.test !== from && this.personal(at.test) : [at.test, at.discriminant, at.left, at.right].some((one) => one && one !== from && this.personal(one))) return true; return false; }
  /** Whether every look at this place comes after it is made, or only decides whether to make it. */
  seen(place) {
    for (const [node, list] of this.reads) if (list.some(({ item, name }) => item === place.item && (name === place.name || name === undefined || place.name === undefined))) if (!this.ready(node, place) && !this.decides(node, place)) return false;
    return true;
  }
  /** Whether an expression is this place, as in `client` or `cached.client`. */
  is(raw, place) { return Boolean(this.reads.get(unwrap(raw))?.some(({ item, name }) => item === place.item && name === place.name)) && (place.name !== undefined || place.fills.some(({ target }) => this.same(target, unwrap(raw)))); }
  same(a, b) { return this.home.get(a) === this.home.get(b) && this.text(a) === this.text(b); }
  has(root, test) { let found = false; walk(root, (item) => { if (!found && test(item)) found = true; return !found; }); return found; }
  about(root, place) { return this.has(root, (item) => this.is(item, place)); }
  /** Whether a condition depends on the request. */
  personal(root) { return this.has(root, (item) => this.asking.has(item)); }
  /** Whether this condition is true whenever the place is empty: `!client`, `client === undefined`, `!client || !db`. */
  unset(raw, place) {
    const at = unwrap(raw);
    if (at.type === 'UnaryExpression') return at.operator === '!' && this.is(at.argument, place);
    if (at.type === 'LogicalExpression') return at.operator === '||' && (this.unset(at.left, place) || this.unset(at.right, place));
    if (at.type !== 'BinaryExpression' || !/^===?$/.test(at.operator)) return false;
    const left = unwrap(at.left);
    const right = unwrap(at.right);
    return (this.is(left, place) && (right.type === 'NullLiteral' || right.name === 'undefined')) || (left.type === 'UnaryExpression' && left.operator === 'typeof' && this.is(left.argument, place) && right.value === 'undefined');
  }
  /** Whether this write only runs while its place is empty, or holds something no longer usable. */
  guarded(node, place) {
    if (/^(\?\?|\|\|)=$/.test(node.operator)) return true;
    const right = unwrap(node.right);
    if (right?.type === 'LogicalExpression' && right.operator !== '&&' && this.is(right.left, place)) return true;
    const asks = (raw) => { const at = unwrap(raw); return at.type === 'LogicalExpression' && at.operator === '&&' ? asks(at.left) || asks(at.right) : this.unset(at, place); };
    for (let at = this.parent(node), from = node; at && !runnable(at); from = at, at = this.parent(at)) {
      if (at.type === 'BlockStatement' && at.body.slice(0, at.body.indexOf(from)).some((item) => this.back(item) && this.about(item.test, place) && !this.personal(item.test))) return true;
      if (at.type === 'IfStatement' && at.consequent === from && asks(at.test)) return true;
      if (at.type === 'LogicalExpression' && at.right === from && (at.operator === '&&' ? asks(at.left) : this.is(at.left, place))) return true;
      if (at.type === 'ConditionalExpression' && at.alternate === from && this.is(at.test, place)) return true;
    }
    return false;
  }
  /** `if (client) return client;`, with or without a line that logs it. */
  back(node) {
    if (node.type !== 'IfStatement' || node.alternate) return false;
    const list = node.consequent.type === 'BlockStatement' ? node.consequent.body : [node.consequent];
    return list.at(-1)?.type === 'ReturnStatement' && list.slice(0, -1).every(logs);
  }
  /** What a function gives, with each place that is made once written the same way as what fills it. */
  given(raw, fills) {
    const node = unwrap(raw);
    if (!node) return '';
    const names = new Map(fills.map(({ node: write }) => [this.text(write.left), unwrap(write.right)]).flatMap(([name, right]) => [[name, name], ...(right?.type === 'Identifier' ? [[right.name, name]] : [])]));
    const text = (item) => names.get(this.text(item)) ?? this.text(item);
    if (node.type === 'AwaitExpression') return this.given(node.argument, fills);
    if (node.type === 'AssignmentExpression') return text(node.left);
    if (node.type === 'ObjectExpression') return JSON.stringify(node.properties.map((item) => [item.key ? this.text(item.key) : '...', this.given(item.value ?? item.argument ?? item, fills)]).sort());
    return text(node);
  }

  /** Whether the place is always made by the time this runs. */
  ready(node, place, seen = new Set()) {
    if (seen.has(node)) return false;
    seen.add(node);
    const fn = this.around(node);
    if (!fn) return false;
    for (const site of this.sites(place)) if (this.around(site) === fn && site !== node && site.end <= node.start && this.certain(site, node, place)) return true;
    // Or by whatever calls this function.
    const calls = [...this.runsAt].filter(([, set]) => set.has(fn)).map(([call]) => call);
    return calls.length > 0 && calls.every((call) => call !== fn && this.ready(call, place, seen));
  }
  around(node) { for (let at = this.parent(node); at; at = this.parent(at)) if (runnable(at)) return at; return undefined; }
  /** Where the place is made: the writes, and calls to functions that always make it. */
  sites(place) {
    if (place.sites) return place.sites;
    place.sites = new Set(place.fills.map(({ node }) => node));
    for (let size = 0; size !== place.sites.size;) {
      size = place.sites.size;
      const makers = new Set([...place.sites].map((site) => [site, this.around(site)]).filter(([site, fn]) => fn && !fn.generator && this.certain(site, fn, place) && !this.early(site, fn, place)).map(([, fn]) => fn));
      for (const [call, set] of this.runsAt) if (/CallExpression$/.test(call.type) && set.size && [...set].every((one) => makers.has(one)) && !this.passes(call)) place.sites.add(call);
    }
    return place.sites;
  }
  /** A call that runs a function it was given, such as `list.map(make)`, may not run it. */
  passes(call) { const callee = unwrap(call.callee); return [...this.runsAt.get(call)].some((fn) => call.arguments.some((item) => item === fn)) || (callee.type === 'MemberExpression' && /^(map|filter|forEach|then|catch|finally|find|some|every|reduce|flatMap)$/.test(callee.property.name ?? '')); }
  /** Whether a function can return before it gets to a site, other than because the place was made already. */
  early(site, fn, place) {
    return this.has(fn.body, (item) => /^(Return|Throw)Statement$/.test(item.type) && item.end <= site.start && this.around(item) === fn && !(() => { const up = this.parent(item); const test = up?.type === 'BlockStatement' ? this.parent(up) : up; return item.type === 'ThrowStatement' || (test?.type === 'IfStatement' && this.set(test.test, place)); })());
  }
  /** Whether this condition is only true when the place is made. */
  set(raw, place) { const at = unwrap(raw); return at.type === 'LogicalExpression' ? at.operator === '&&' && (this.set(at.left, place) || this.set(at.right, place)) : /^(Optional)?(Member|Call)Expression$/.test(at.type) && !this.is(at, place) ? this.set(at.object ?? at.callee, place) : at.type === 'BinaryExpression' ? /^!==?$/.test(at.operator) && this.is(at.left, place) && (unwrap(at.right).type === 'NullLiteral' || (at.operator === '!==' && unwrap(at.right).name === 'undefined')) : this.is(at, place); }
  /** Whether nothing but the place itself decides if a site runs before `node`. */
  certain(site, node, place) {
    for (let at = this.parent(site), from = site; at; from = at, at = this.parent(at)) {
      if (at === node || (at.start <= node.start && at.end >= node.end)) return !/^(Conditional|Logical)Expression$/.test(at.type) && at.type !== 'IfStatement' && at.type !== 'SwitchStatement' ? true : at.left === from || at.test === from;
      if (at.type === 'IfStatement') { if (at.test !== from && !(at.consequent === from && this.unset(at.test, place)) && !(!this.personal(at.test) && at.alternate && [at.consequent, at.alternate].every((one) => this.has(one, (item) => this.sites(place).has(item))))) return false; continue; }
      if (at.type === 'LogicalExpression') { if (at.right === from && !(at.operator === '&&' ? this.unset(at.left, place) : this.is(at.left, place))) return false; continue; }
      if (at.type === 'ConditionalExpression') { if (at.test !== from && !(at.alternate === from && this.is(at.test, place))) return false; continue; }
      if (at.type === 'TryStatement') { if (at.handler === from || (at.block === from && at.handler && !this.stops(at.handler.body))) return false; continue; }
      if (/^(For|While|DoWhile|Switch|Catch|Labeled)/.test(at.type) || runnable(at)) return false;
    }
    return false;
  }
  stops(block) { return /^(Return|Throw)Statement$/.test(block.body.at(-1)?.type ?? ''); }

  /** Whether a look at the place only decides if it must be made. Anything else tells the first request from the next. */
  decides(leaf, place) {
    if (!this.is(leaf, place)) return false;
    for (let at = this.parent(leaf), from = leaf; at && !runnable(at); from = at, at = this.parent(at)) if (at.type === 'IfStatement' && at.consequent === from && this.back(at) && this.set(at.test, place)) return this.returns(at, place);
    const makes = (root) => this.has(root, (item) => place.fills.some(({ node }) => node === item));
    for (let at = this.parent(leaf), from = leaf; at; from = at, at = this.parent(at)) {
      if (at.type === 'AssignmentExpression') return at.left === from && place.fills.some(({ node }) => node === at);
      if (at.type === 'LogicalExpression' && at.left === from) {
        const over = this.parent(at);
        // `client || (client = make())` gives the same either way. `!client && (client = make())` tells them apart.
        if (makes(at.right)) return this.quiet([at.right], place) && (over.type === 'ExpressionStatement' || (at.operator !== '&&' && from === leaf));
        if (at.operator !== '&&' && from === leaf && over.type === 'AssignmentExpression' && over.right === at && place.fills.some(({ node }) => node === over)) return true;
      }
      if (at.type === 'ConditionalExpression' && at.test === from && from === leaf) return this.is(at.consequent, place) && place.fills.some(({ node }) => node === unwrap(at.alternate)) && this.quiet([at.alternate], place);
      if (at.type === 'IfStatement') {
        if (this.personal(at.test) || (at.test !== from && !(at.consequent === from && this.back(at) && this.set(at.test, place)))) return false;
        if (this.back(at)) return this.returns(at, place);
        if (at.alternate && !(at.alternate.type === 'BlockStatement' ? at.alternate.body : [at.alternate]).every(logs)) return false;
        return makes(at.consequent) && this.quiet([at.consequent], place);
      }
      if (!/^(Unary|Logical|Binary|Parenthesized|(Optional)?Member|(Optional)?Call|Await|TS\w+)Expression$/.test(at.type) || (/Call/.test(at.type) && at.callee !== from) || (/Member/.test(at.type) && at.object !== from)) return false;
    }
    return false;
  }
  /** Whether what follows `if (client) return client;` makes it and gives the same. */
  returns(node, place) {
    const list = this.parent(node);
    const rest = list.type === 'BlockStatement' && runnable(this.parent(list)) ? list.body.slice(list.body.indexOf(node) + 1) : [];
    const says = node.consequent.type === 'BlockStatement' ? node.consequent.body.at(-1) : node.consequent;
    return !this.personal(node.test) && rest.some((root) => this.has(root, (item) => place.fills.some((write) => write.node === item))) && this.quiet(rest, place, says.argument ?? null);
  }
  /**
   * Whether code that makes a value does nothing else anyone could notice, and doesn't ask about the request.
   * Follows it into every function it calls. `says` is what the function returns when the value is there already.
   */
  quiet(nodes, place, says) {
    const roots = new Set(nodes);
    const inside = (node) => node && [...roots].some((root) => this.home.get(root) === this.home.get(node) && node.start >= root.start && node.end <= root.end);
    const calls = [];
    for (const root of roots) walk(root, (item) => { const run = this.runsAt.get(item); if (run) { calls.push([item, run]); for (const fn of run) if (fn.type && !inside(fn)) roots.add(isClass(fn) ? fn.body : fn); } });
    const fills = this.writes.filter((write) => write.target && inside(write.node));
    const wrote = new Set(this.writes.map((write) => write.node));
    const first = Math.min(...fills.filter((write) => nodes.some((node) => write.node.start >= node.start && write.node.end <= node.end)).map((write) => write.node.end));
    for (const root of roots) if (this.has(root, (item) => this.asking.has(item))) return false;
    // Only what this code made itself may change.
    for (const { node, item } of this.alters) if (inside(node) && !(item.vars ? inside(item.fn) || roots.has(item.fn) : inside(item.node) || inside(item.from?.node))) { const at = this.sets.find((one) => one.node === node)?.at; if (!(at?.type === 'Identifier' && inside(this.home.get(at).names.get(at)?.identifier))) return false; }
    for (const [node, run] of calls) {
      const outside = [...run].filter((one) => !one.type);
      if (!outside.length) continue;
      const callee = unwrap(node.callee ?? node.tag ?? node);
      const name = callee.property?.name ?? callee.name ?? '';
      if (callee.object?.name === 'console') continue;
      // `axios.create(…)` makes a client. `db.user.create(…)` makes a row.
      const client = name === 'create' && callee.object?.type === 'Identifier' && outside.every((one) => one.spec && !one.node && /^(default|\*)$/.test(one.name));
      if (EFFECTS.test(name) && !client && !wrote.has(node)) return false;
      const options = name === 'fetch' && node.arguments[1];
      if (options && !(options.type === 'ObjectExpression' && options.properties.every((item) => item.key?.name !== 'method' || /^get$/i.test(item.value.value ?? '')))) return false;
      // Its answer isn't used, so it is there for what it does, such as sending an email once.
      let up = this.parent(node);
      while (up?.type === 'AwaitExpression') up = this.parent(up);
      if (up?.type === 'ExpressionStatement' && !STARTS.test(name) && !(name === 'fetch' && !callee.object)) return false;
    }
    if (says === undefined && !nodes.some((node) => /Statement$/.test(node.type))) return true;
    const about = this.writes.filter((write) => write.target && write.node.type === 'AssignmentExpression');
    const own = (item) => nodes.some((node) => this.home.get(node) === this.home.get(item) && this.around(item) === this.around(node));
    for (const node of nodes) if (this.has(node, (item) => {
      if (item.type === 'ReturnStatement' && own(item)) return says === undefined ? !this.is(item.argument, place) && !about.some((write) => write.item === place.item && write.name === place.name && this.given(write.node.left, about) === this.given(item.argument, about)) : says === null ? Boolean(item.argument) : this.given(item.argument, about) !== this.given(says, about);
      return item.type === 'ThrowStatement' && own(item) && item.start > first && !this.caught(item, node);
    })) return false;
    // `if (used) return used; used = make();` with nothing after it gives nothing the first time.
    return says === undefined || says === null || nodes.at(-1)?.type === 'ReturnStatement' || nodes.at(-1)?.type === 'TryStatement';
  }
  caught(item, root) { for (let at = this.parent(item); at && at !== root; at = this.parent(at)) if (at.type === 'CatchClause') return true; return false; }
}
