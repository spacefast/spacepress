// The project's own code runs here while the build draws the first HTML, in a process apart from the build. One process
// draws one island and ends, so a drawing can't see what a page or another drawing left behind: in a module, in a
// package, on `globalThis` or in Node itself. No request leaves this process.
import crypto from 'node:crypto';
import dgram from 'node:dgram';
import dns from 'node:dns';
import { createRequire, syncBuiltinESMExports } from 'node:module';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { types } from 'node:util';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { createNodeImportMeta, ModuleRunner } from 'vite/module-runner';
import { ADDRESS, connect, NODE, plainError, published } from './draw.mjs';

const root = process.argv[2];
for (const name of NODE) delete process.env[name];
const need = createRequire(path.join(root, 'package.json'));
const SLOW = 10_000;
/** Above this many addresses, the others get their HTML from the browser. */
const MANY = 2000;

/** What code does after it was drawn, or beside it, ends nothing. */
for (const name of ['unhandledRejection', 'uncaughtException']) process.on(name, () => {});
const leave = process.exit.bind(process);
process.exit = process.abort = () => { throw new Error('it ends the process'); };
process.on('disconnect', () => leave());

// ---- the network

/** Every client of Node's connects here: fetch, http, https, http2, tls, WebSocket and EventSource. */
function offline(refuse) {
  net.Socket.prototype.connect = function () { refuse((error) => this.destroy(error)); return this; };
  dgram.Socket.prototype.send = () => {};
  for (const all of [dns, dns.promises, dns.Resolver.prototype, dns.promises.Resolver.prototype]) for (const name of Object.getOwnPropertyNames(all)) if (/^(lookup|resolve|reverse)/.test(name)) all[name] = (...args) => new Promise((_, fail) => { refuse(typeof args.at(-1) === 'function' ? args.at(-1) : fail); });
  syncBuiltinESMExports();
  globalThis.fetch = () => new Promise((_, fail) => { refuse(fail); });
}

// ---- the clock and chance

/** Whether the code asked for the time or for chance, in any way. The browser then draws the island again. */
let chance = false;
{
  const { Date: Now, Temporal } = globalThis;
  const noting = (all, ...names) => {
    for (const name of names) {
      const was = all && Object.getOwnPropertyDescriptor(all, name);
      if (!was?.configurable) continue;
      if (was.get) { Object.defineProperty(all, name, { ...was, get() { chance = true; return was.get.call(this); } }); continue; }
      if (typeof was.value !== 'function') continue;
      const value = function (...args) { chance = true; return Reflect.apply(was.value, this, args); };
      for (const own of Object.keys(was.value)) value[own] = was.value[own];
      Object.defineProperty(all, name, { ...was, value });
    }
  };
  noting(Now, 'now');
  noting(Math, 'random');
  noting(Performance.prototype, 'now', 'timeOrigin', 'mark', 'measure', 'toJSON', 'getEntries', 'getEntriesByName', 'getEntriesByType', 'eventLoopUtilization', 'nodeTiming');
  // Node takes the time by itself for these.
  noting(Event.prototype, 'timeStamp');
  noting(globalThis.File?.prototype, 'lastModified');
  noting(URL, 'createObjectURL');
  noting(process.hrtime, 'bigint');
  noting(process, 'hrtime', 'uptime', 'cpuUsage', 'memoryUsage', 'resourceUsage', 'threadCpuUsage', 'availableMemory');
  noting(os, 'uptime', 'loadavg', 'freemem', 'cpus');
  noting(process.report, 'getReport');
  // Code in a realm of its own has a clock of its own.
  noting(vm, 'createContext', 'runInNewContext');
  noting(vm.Script.prototype, 'runInNewContext');
  noting(crypto, ...Object.keys(crypto).filter((name) => /random|generate|rng/i.test(name)));
  noting(Object.getPrototypeOf(crypto.webcrypto), 'getRandomValues', 'randomUUID');
  noting(Object.getPrototypeOf(crypto.webcrypto.subtle), 'generateKey');
  if (Temporal) noting(Temporal.Now, ...Object.getOwnPropertyNames(Temporal.Now));
  globalThis.Date = new Proxy(Now, {
    apply: () => { chance = true; return Now(); },
    construct: (_, args, self) => { if (!args.length) chance = true; return Reflect.construct(Now, args, self === globalThis.Date ? Now : self); },
  });
  Now.prototype.constructor = globalThis.Date;
  // Without a date these take the present one.
  const dates = Intl.DateTimeFormat.prototype;
  const { get } = Object.getOwnPropertyDescriptor(dates, 'format');
  const { formatToParts } = dates;
  const formats = new WeakMap();
  Object.defineProperty(dates, 'format', { configurable: true, get() {
    const format = get.call(this);
    if (!formats.has(format)) formats.set(format, (date) => { if (date === undefined) chance = true; return format(date); });
    return formats.get(format);
  } });
  dates.formatToParts = function (date) { if (date === undefined) chance = true; return formatToParts.call(this, date); };
  syncBuiltinESMExports();
}

// ---- contexts

/** Whether the island asked for a context that nothing inside it provides. Its HTML then depends on what is around it. */
let asks = false;
/**
 * Notes who reads a context's default. Every way to read one, in a hook, a class, a Consumer or a package, takes the
 * value from the context itself, where React also writes what a provider gives. A provider first reads the value it
 * covers, which is no question: React has just looked at its type then, and writes the new value next.
 */
function watchContexts(React, renderToString) {
  // The browser runtime's own. In the first HTML it is always false.
  globalThis[Symbol.for('spacepress.replacing')] ??= React.createContext(false);
  const { createContext, useContext } = React;
  // Asking for `then` first says that no provider reads it.
  React.useContext = (context) => { void context?.then; return useContext(context); };
  React.createContext = (initial) => {
    const context = createContext(initial);
    const type = context.$$typeof;
    // In React 18 a provider is an object of its own.
    const same = context.Provider === context;
    let step;
    Object.defineProperty(context, 'then', { configurable: true, get() { step = 'then'; return undefined; } });
    Object.defineProperty(context, '$$typeof', { configurable: true, enumerable: true, get() { step = same && step !== 'then' ? 'provider' : undefined; return type; } });
    if (same) Object.defineProperty(context.Consumer, '_context', { configurable: true, get() { step = undefined; return context; } });
    else Object.defineProperty(context.Provider, '_context', { configurable: true, get() { step = 'provider'; return context; } });
    for (const name of ['_currentValue', '_currentValue2']) {
      let value = initial;
      let before;
      Object.defineProperty(context, name, {
        configurable: true, enumerable: true,
        // A provider can give the default too. That counts as a question, which is only stricter.
        get() { before = asks; if (Object.is(value, initial)) asks = true; step = step === 'provider' ? 'covered' : undefined; return value; },
        set(next) { if (step === 'covered') asks = before; step = undefined; value = next; },
      });
    }
    return context;
  };
  // A React that keeps the value elsewhere would tell nothing. Then every island counts as one that asks.
  const probe = React.createContext(0);
  asks = false;
  renderToString(React.createElement(() => { React.useContext(probe); return null; }));
  return asks;
}

// ---- the project's modules

/** What the build answered, by the module's name and the file that asked. */
const answers = new Map();
const newRunner = () => new ModuleRunner({
  hmr: false,
  sourcemapInterceptor: false,
  createImportMeta: createNodeImportMeta,
  transport: {
    async invoke({ data: { name, data: [url, importer] } }) {
      // Who asks only matters for the name of a package.
      const asked = [name, url ?? null, url && !/^([./]|file:)/.test(url) ? importer ?? null : null];
      const key = JSON.stringify(asked);
      if (!answers.has(key)) answers.set(key, await build.call('module', ...asked));
      const answer = answers.get(key);
      // The runner writes in what it gets. `invalidate` would run a file again for each file that imports it, and a
      // context or a store in it would be another one each time.
      return answer.result && !Array.isArray(answer.result) ? { result: { ...answer.result, invalidate: false } } : answer;
    },
  },
});
const loading = () => build.waits() || process.getActiveResourcesInfo().some((name) => name.startsWith('FS'));
/** Waits for `work` as long as files are being loaded, and for nothing else. */
async function loaded(work) {
  let done = false;
  const end = () => { done = true; };
  work.then(end, end);
  for (let quiet = 0; !done && quiet < 5;) {
    const busy = loading();
    quiet = busy ? 0 : quiet + 1;
    await new Promise((next) => { if (busy) setTimeout(next, 1); else setImmediate(next); });
  }
  return done;
}

// ---- one island

let lazies = [];
/**
 * Draws an island as `renderToString` does: what waits for something shows its fallback. Only a part behind `lazy` is
 * there at once, when `ready` names it. `used` names the parts it asked for, for another process to have ready.
 * `around` has the islands it stands in, from the outside in, and they are drawn around it.
 */
async function draw({ file, name, props, hasChildren, around, path: at, ready, modules }) {
  offline(() => {});
  if (modules) for (const [key, answer] of JSON.parse(need('node:fs').readFileSync(modules, 'utf8'))) answers.set(key, answer);
  const React = need('react');
  const { renderToString } = need('react-dom/server');
  const watched = watchContexts(React, renderToString);
  const { lazy } = React;
  React.lazy = (load) => {
    const one = { name: `${lazies.length} ${load}`, load, used: false, now: undefined };
    lazies.push(one);
    return lazy(() => { one.used = true; return one.now ?? load(); });
  };
  const slot = (inside) => React.createElement('sp-slot', { style: { display: 'contents' }, 'data-sp-slot': '' }, inside);
  const once = async (address) => {
    lazies = [];
    chance = asks = false;
    globalThis[ADDRESS] = address;
    const views = [];
    const runner = newRunner();
    try { for (const one of [...around, { file, name }]) views.push((await runner.import(one.file))[one.name]); } catch (error) { return { error: plainError(error), unloaded: true, used: [] }; }
    if (!views.every(Boolean)) return { used: [] };
    // One of them can bring more.
    for (let i = 0; i < lazies.length; i += 1) {
      const one = lazies[i];
      if (!ready.includes(one.name)) continue;
      const work = (async () => one.load())();
      // React takes one that answers in the same step as loaded.
      work.then((value) => { one.now = { then: (done) => { done(value); } }; }, (error) => { one.now = { then: (_, fail) => { fail(error); } }; });
      await loaded(work);
    }
    const used = () => lazies.filter((one) => one.used).map((one) => one.name);
    const own = React.createElement(views.at(-1), { ...props, ...(hasChildren ? { children: slot() } : {}) });
    try {
      const html = renderToString(around.reduceRight((inside, one, i) => React.createElement(views[i], one.props, slot(inside)), around.length ? React.createElement('sp-own', null, own) : own));
      if (!around.length) return { html: published(html), used: used() };
      // Only what this element holds is its own. The browser puts it in one place, even if the outer one has two for it.
      const parts = html.split('<sp-own>');
      return parts.length === 2 ? { html: published(parts[1].split('</sp-own>')[0]), used: used() } : { hidden: true, used: used() };
    } catch (error) { return { error: plainError(error), used: used() }; }
  };
  const address = { path: at ?? '/', read: false, query: false };
  const first = { ...await once(address), known: true, read: address.read, asks: asks || !watched, redraw: chance };
  if (first.html === undefined) return first;
  // This has the same props and address, and only compares with the first. Nobody gets its HTML.
  return { ...first, query: address.query && (await once({ path: address.path, alone: true })).html !== first.html };
}

// ---- the app's pages

/** Ends work that takes longer than this without loading a file. */
const timed = (work) => {
  let timer;
  let left = SLOW;
  return Promise.race([work, new Promise((_, fail) => { timer = setInterval(() => { left = build.waits() ? SLOW : left - 100; if (left <= 0) fail(Object.assign(new Error(`it took longer than ${SLOW / 1000} seconds`), { spSlow: true })); }, 100); })]).finally(() => clearInterval(timer));
};
/** A file that loads data and fails at this many addresses in a row isn't run for more of them. */
const FAILS = 3;
/** Where a layout shows its page. */
const HOLE = 'sp-page';
const segmentsOf = (pattern) => pattern.split('/').filter(Boolean).map((part) => { const [, mark, name] = /^(\*{1,2}|:)(.+)$/.exec(part) ?? []; return mark ? { name, rest: mark !== ':' } : { text: part }; });
/** The address of one page. Undefined without a value for each of its params. */
function addressOf(segments, params) {
  const out = [];
  for (const { text, name, rest } of segments) {
    if (text !== undefined) { out.push(text); continue; }
    const values = [params[name] ?? []].flat().map(String);
    if (values.some((value) => !value) || (rest ? false : values.length !== 1)) return undefined;
    out.push(...values.map(encodeURIComponent));
  }
  return `/${out.join('/')}`;
}
const decoded = (text) => text.replace(/&(amp|quot|lt|gt|#x27|#39);/g, (_, name) => ({ amp: '&', quot: '"', lt: '<', gt: '>' })[name] ?? "'");
/** The page an address leads to, as the site finds it, and the params in it. */
function pageAt(routes, at) {
  let given;
  try { given = at.split('/').filter(Boolean).map(decodeURIComponent); } catch { return undefined; }
  for (const { page, segments } of routes) {
    const params = {};
    const fits = segments.every(({ text, name, rest }, i) => {
      if (rest) { params[name] = given.slice(i); return given.length > i || page.pattern.includes('/**'); }
      if (name) params[name] = given[i];
      return i < given.length && (name ? true : text === given[i]);
    });
    if (fits && (segments.at(-1)?.rest || segments.length === given.length)) return { page, params };
  }
  return undefined;
}

let more;
/** Runs the app's pages around their layouts, to learn what each island is given. */
async function pages({ islands, pages: list, sitemaps, seconds }) {
  // A page that catches this goes on without the data. An app often prints what it catches, so it says what happened and not where.
  let asked = false;
  const text = 'the build draws pages without the network';
  offline((fail) => { asked = true; queueMicrotask(() => fail(Object.defineProperty(Object.assign(new Error(text), { stack: `Error: ${text}` }), 'spStop', { value: true }))); });
  const runner = newRunner();
  const load = async (file) => { await build.call('runs', file); return timed(runner.import(path.resolve(root, file))); };
  const components = new Map();
  let out;
  const begin = () => { out = { found: [], said: [], why: [], left: 0 }; };
  begin();
  // Only while pages run. The build draws in between.
  let spent = 0;
  const counted = async (work) => { const from = process.hrtime.bigint(); try { return await work(); } finally { spent += Number(process.hrtime.bigint() - from) / 1e9; } };
  const over = () => spent >= seconds;
  /** Files that aren't run for more addresses, and why. */
  const given = new Map();
  const failed = new Map();
  const say = (file, at, error) => out.said.push({ file, at, error: plainError(error) });
  for (const [i, island] of islands.entries()) {
    try { const view = (await load(island.source))[island.name]; if (view) components.set(view, i); } catch (error) { out.said.push({ island: i, error: plainError(error) }); }
  }
  const routes = list.filter((page) => !page.missing).map((page) => ({ page, segments: segmentsOf(page.pattern) }));
  const known = new Map(list.map((page) => [page, new Set()]));
  const fresh = [];
  const add = (page, params) => {
    const at = addressOf(segmentsOf(page.pattern), params);
    const all = known.get(page);
    if (!at || all.has(at) || all.size >= MANY) return;
    all.add(at);
    fresh.push({ page, params, at });
  };
  const link = (href) => {
    const at = decoded(String(href)).split(/[?#]/)[0];
    const to = /^\/(?![/\\])/.test(at) && pageAt(routes, at);
    if (to) add(to.page, to.params);
  };
  const missing = list.find((page) => page.missing);
  const nameOf = (page) => page.missing ? 'The page for a missing address' : page.pattern;
  const run = async (page, props, at) => {
    /** `within` has the islands around a node, from the outside in, or nothing when the build can't tell. */
    const show = async (node, within, holes) => {
      const it = await node;
      if (Array.isArray(it)) { for (const one of it) await show(one, within, holes); return; }
      if (!it || typeof it !== 'object' || !('props' in it)) return;
      if (it.type === HOLE) { holes.push(within); return; }
      if (typeof it.props.href === 'string') link(it.props.href);
      const island = components.get(it.type);
      if (island !== undefined) {
        const { children } = it.props;
        const hasChildren = children !== undefined && children !== null && !['string', 'number', 'boolean'].includes(typeof children);
        const props = JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(it.props).filter(([name]) => name !== 'children' || !hasChildren))));
        out.found.push({ island, props, hasChildren, within, path: at, page: nameOf(page) });
        await show(children, within && [...within, { island, props }], holes);
      } else if (typeof it.type === 'function') await show(it.type(it.props), within, holes);
      else await show(it.props.children, within, holes);
    };
    const one = async (file, more, within, holes = []) => {
      const name = file === page.file ? nameOf(page) : file;
      if (given.has(file)) { out.why.push({ name, reason: `${given.get(file)}, so it wasn't run for more addresses`, last: true }); return undefined; }
      asked = false;
      const before = out.found.length;
      const waits = () => out.why.push({ name, reason: 'it loads data over the network for each request' });
      try { await timed((async () => { const { default: view } = await load(file); if (typeof view === 'function') await show(view({ ...props, ...more }), within, holes); })()); } catch (error) {
        const fails = asked ? (failed.get(file) ?? 0) + 1 : 0;
        failed.set(file, fails);
        if (error?.spSlow) given.set(file, error.message); else if (fails >= FAILS) given.set(file, `it loads data over the network and failed at ${FAILS} addresses in a row`);
        // A page may need the request, a database or the network. Then its islands wait for the browser.
        if (asked) waits();
        else if (!error?.spStop) say(file, at, error);
        return error?.spKind;
      }
      failed.delete(file);
      // Its islands got what the app shows without the data. Only a visitor whose own page says the same gets that HTML.
      if (asked && out.found.length > before) waits();
      return undefined;
    };
    // From the outside in: a layout says which islands are around what it shows.
    let within = [];
    for (const file of page.layouts) {
      const holes = [];
      await one(file, { children: Object.freeze({ props: {}, type: HOLE }) }, within, holes);
      within = holes.length === 1 ? holes[0] : undefined;
    }
    // The page for a missing address is at this one then.
    if (await one(page.file, {}, within) === 'notFound' && missing && page !== missing) await run(missing, props, at);
  };
  const names = (page) => segmentsOf(page.pattern).filter(({ name }) => name);
  const search = (page) => Object.fromEntries((page.search ?? []).map((name) => [name, null]));
  for (const page of list) {
    if (page.missing) continue;
    if (!names(page).length) { add(page, {}); continue; }
    if (!page.addresses || over()) continue;
    try { const { default: all } = await load(page.addresses); for (const params of await counted(() => timed((async () => all())()))) add(page, params); } catch (error) { if (!error?.spStop) say(page.addresses, page.pattern, error); }
  }
  // The app's own sitemap, when it needs no network. Its addresses have the live site's host.
  for (const { file, path: at } of sitemaps) {
    if (over()) break;
    try {
      const { GET } = await load(file);
      const map = await counted(() => timed((async () => (await GET(Object.assign(new Request(`https://site.invalid${at}`), { params: {} }))).text())()));
      for (const [, loc] of map.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) { const url = URL.parse(decoded(loc)); if (url) link(url.pathname); }
    } catch { /* its pages may still be linked */ }
  }
  // Nobody knows which address is missing, so an island that reads it isn't drawn.
  if (missing) await counted(() => run(missing, { params: {}, search: search(missing), user: null }, undefined));

  /** Whether a page's code leads to an island. */
  const shows = async (page) => {
    try { await load(page.file); } catch { return false; }
    const sources = new Set(islands.map(({ source }) => path.resolve(root, source)));
    const seen = new Set(runner.evaluatedModules.getModulesByFile(path.resolve(root, page.file)) ?? []);
    for (const mod of seen) { if (sources.has(path.normalize(mod.file ?? ''))) return true; for (const id of mod.imports) { const next = runner.evaluatedModules.getModuleById(id); if (next) seen.add(next); } }
    return false;
  };
  more = async (links) => {
    for (const href of links) link(href);
    // A page without islands can still link to others.
    while (fresh.length && !out.found.length) for (const { page, params, at } of fresh.splice(0)) {
      // As the site gives them: text, and a list for the rest of an address, even without a part in it.
      if (over()) { out.left += 1; continue; }
      const asText = Object.fromEntries(names(page).map(({ name, rest }) => { const values = [params[name] ?? []].flat().map(String); return [name, rest ? values : values[0]]; }));
      await counted(() => run(page, { params: asText, search: search(page), user: null }, at));
    }
    if (!out.found.length) for (const page of list) if (!page.missing && !known.get(page).size && await shows(page)) out.why.push({ name: nameOf(page), reason: 'the build found no address of it in generateStaticParams, a link or the sitemap' });
    const now = out;
    begin();
    return now;
  };
}

/** What a CommonJS package exports, which only running it tells. */
function exportsOf(url) {
  offline(() => {});
  const all = need(fileURLToPath(url));
  return { names: all && ['object', 'function'].includes(typeof all) ? Object.keys(all) : [], namespace: types.isModuleNamespaceObject(all), marked: Boolean(all?.__esModule) };
}

const build = connect(process, { draw, pages, more: (links) => more(links), exportsOf });
// A package that finds these takes the build for a program that waits for its messages.
process.send = process.disconnect = undefined;
// Nothing is left to wait for, and the drawing isn't done.
process.on('beforeExit', () => build.giveUp(new Error('it waits for something that never comes')));
