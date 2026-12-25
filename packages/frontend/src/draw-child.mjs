// The project's own code runs here while the build draws the first HTML, in a process apart from the build. One process
// draws the islands of one page, in the page's order, and ends. So they see what the ones before them left behind, as in
// one React tree, and nothing of another page: in a module, in a package, on `globalThis` or in Node itself. No request
// leaves this process.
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
import { ADDRESS, connect, HERE, NODE, plainError } from './draw.mjs';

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

// ---- the project's modules

/** What the build answered, by the module's name and the file that asked. */
const answers = new Map();
const newRunner = (createImportMeta = createNodeImportMeta) => new ModuleRunner({
  hmr: false,
  sourcemapInterceptor: false,
  createImportMeta,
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

// ---- islands

let lazies = [];
/**
 * Draws the islands of `roots` one after the other, as a page has them, each with the ones in its children: what one
 * leaves in a module or a context is there for the next. Each root is what `renderToString` gives: what waits for
 * something shows its fallback. Only a part behind `lazy` is there at once, when `ready` names it. `used` names the parts
 * they asked for, for another process to have ready. `together` draws all of them in one tree, to compare with.
 */
async function draw({ roots, path: at, ready, modules, mark, together }) {
  offline(() => {});
  if (modules) for (const [key, answer] of JSON.parse(need('node:fs').readFileSync(modules, 'utf8'))) answers.set(key, answer);
  const React = need('react');
  const { renderToString } = need('react-dom/server');
  // The browser runtime's own. In the first HTML it is always false.
  globalThis[Symbol.for('spacepress.replacing')] ??= React.createContext(false);
  const { lazy } = React;
  React.lazy = (load) => {
    const one = { name: `${lazies.length} ${load}`, load, used: false, now: undefined };
    lazies.push(one);
    return lazy(() => { one.used = true; return one.now ?? load(); });
  };
  const address = globalThis[ADDRESS] = { path: at ?? '/', read: false };
  chance = false;
  const all = [];
  const count = (one) => { one.n = all.length; all.push(one); one.inside.forEach(count); };
  roots.forEach(count);
  // The build reads this even when the island never ends.
  const starts = (n) => { process.stderr.write(`${mark}${n}\n`); };
  const runner = newRunner(async (file) => ({ ...await createNodeImportMeta(file), url: HERE, dirname: undefined, filename: undefined }));
  const answer = (more) => ({ ...more, used: lazies.filter((one) => one.used).map((one) => one.name), read: address.read });
  let n = 0;
  try {
    for (const one of all) { n = one.n; starts(n); one.view = (await runner.import(one.file))[one.name]; if (!one.view) return answer({ n, error: plainError(new Error('its file has no such export')) }); }
  } catch (error) { return answer({ n, error: plainError(error), unloaded: true }); }
  // One of them can bring more.
  for (let i = 0; i < lazies.length; i += 1) {
    const one = lazies[i];
    if (!ready.includes(one.name)) continue;
    const work = (async () => one.load())();
    // React takes one that answers in the same step as loaded.
    work.then((value) => { one.now = { then: (done) => { done(value); } }; }, (error) => { one.now = { then: (_, fail) => { fail(error); } }; });
    await loaded(work);
  }
  // From here on without a pause, as React draws a page.
  const own = `sp-own-${mark.replace(/\W/g, '')}`;
  // Says which one is being drawn. Without hooks of its own, it changes no `useId`.
  const Now = ({ one, children }) => { n = one.n; starts(n); return children; };
  const element = (one) => React.createElement(Now, { one }, React.createElement(one.view, { ...one.props, ...(one.hasChildren ? { children: React.createElement('sp-slot', { style: { display: 'contents' }, 'data-sp-slot': '' }, ...one.inside.map((each) => React.createElement(own, { n: each.n }, element(each)))) } : {}) }));
  const parts = all.map(() => ({}));
  let done = 0;
  try {
    let waits = false;
    const trees = together ? [React.createElement(React.Fragment, null, ...roots.map((root) => React.createElement(own, { n: root.n }, element(root))))] : roots.map(element);
    for (const [i, tree] of trees.entries()) {
      const first = roots[i].n;
      const html = renderToString(tree);
      const open = [{ n: first, html: '' }];
      // In one tree, a fallback is drawn after everything beside it, and here before it.
      waits ||= i < roots.length - 1 && html.includes('<!--$!-->');
      for (const [, text, end, , inner] of html.matchAll(new RegExp(`([^]*?)(?:(</${own}>)|(<${own} n="(\\d+)">)|$)`, 'g'))) {
        open.at(-1).html += text;
        if (inner !== undefined) open.push({ n: Number(inner), html: '' });
        // The browser puts it in one place, even if the outer one has two for it.
        if (end) { const { n: at, html: text } = open.pop(); parts[at].html = 'html' in parts[at] ? undefined : text; }
      }
      if (!together) parts[first].html = open[0].html;
      done = i + 1;
      // What this one and the ones after it show can come from the time.
      for (const part of parts.slice(first)) part.redraw = chance;
    }
    return answer({ parts, waits });
  } catch (error) { return answer({ n, error: plainError(error), parts: parts.map((part, i) => i < roots[done].n ? part : {}) }); }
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
/** Set when a page asks for something of the visitor's: the stand-ins in draw.mjs. */
const REQUEST = Symbol.for('spacepress.request');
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
/** Runs the app's pages around their layouts, to learn which islands each has, with their props and in their order. */
async function pages({ islands, pages: list, sitemaps, skip, end }) {
  // A page that catches this goes on without the data. An app often prints what it catches, so it says what happened and not where.
  let asked = false;
  const text = 'the build draws pages without the network';
  offline((fail) => { asked = true; queueMicrotask(() => fail(Object.defineProperty(Object.assign(new Error(text), { stack: `Error: ${text}` }), 'spStop', { value: true }))); });
  const runner = newRunner();
  const load = async (file) => {
    if (skip.includes(file)) throw Object.assign(new Error('it ended the process before'), { spStop: true });
    await build.call('runs', file);
    return timed(runner.import(path.resolve(root, file)));
  };
  const components = new Map();
  let out;
  const begin = () => { out = { found: [], said: [], why: [], left: 0 }; };
  begin();
  let until = end;
  const over = () => Date.now() >= until;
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
    /** Puts the islands of a node in `into`, each with the ones in its children, and `HOLE` where a layout shows its page. */
    const show = async (node, into) => {
      const it = await node;
      if (Array.isArray(it)) { for (const one of it) await show(one, into); return; }
      if (!it || typeof it !== 'object' || !('props' in it)) return;
      if (it.type === HOLE) { into.push({ hole: true, inside: [] }); return; }
      if (typeof it.props.href === 'string') link(it.props.href);
      const island = components.get(it.type);
      if (island !== undefined) {
        const { children } = it.props;
        const hasChildren = children !== undefined && children !== null && !['string', 'number', 'boolean'].includes(typeof children);
        const one = { island, props: JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(it.props).filter(([name]) => name !== 'children' || !hasChildren)))), hasChildren, inside: [] };
        into.push(one);
        await show(children, one.inside);
      } else if (typeof it.type === 'function') await show(it.type(it.props), into);
      else await show(it.props.children, into);
    };
    // The build knows a page's islands only when every part of it ran.
    let whole = true;
    let stopped = false;
    let asks = false;
    const one = async (file, more, into) => {
      const name = file === page.file ? nameOf(page) : file;
      if (given.has(file)) { whole = false; out.why.push({ name, reason: `${given.get(file)}, so it wasn't run for more addresses`, last: true }); return undefined; }
      asked = false;
      globalThis[REQUEST] = false;
      const waits = () => out.why.push({ name, reason: 'it loads data over the network for each request' });
      try { await timed((async () => { const { default: view } = await load(file); if (typeof view === 'function') await show(view({ ...props, ...more }), into); })()); } catch (error) {
        whole = false;
        const fails = asked ? (failed.get(file) ?? 0) + 1 : 0;
        failed.set(file, fails);
        if (error?.spSlow) given.set(file, error.message); else if (fails >= FAILS) given.set(file, `it loads data over the network and failed at ${FAILS} addresses in a row`);
        // A page may need the request, a database or the network. Then its islands wait for the browser.
        if (asked) waits();
        else if (!error?.spStop) say(file, at, error);
        stopped ||= Boolean(error?.spKind);
        return error?.spKind;
      } finally { asks ||= globalThis[REQUEST]; }
      failed.delete(file);
      // Its islands got what the app shows without the data. Only a visitor whose own page says the same gets that HTML.
      if (asked && into.length) waits();
      return undefined;
    };
    // From the outside in, each part goes where the layout around it shows its page.
    const tree = [];
    const apart = [tree];
    let into = tree;
    const holes = (all) => all.flatMap((item) => item.hole ? [item] : holes(item.inside));
    for (const file of page.layouts) {
      await one(file, { children: Object.freeze({ props: {}, type: HOLE }) }, into);
      const found = holes(into);
      if (found.length !== 1) whole = false;
      if (found.length === 1) into = found[0].inside; else apart.push(into = []);
    }
    const ended = await one(page.file, {}, into);
    const plain = (all) => all.flatMap((item) => item.hole ? plain(item.inside) : [{ ...item, inside: plain(item.inside) }]);
    const roots = apart.flatMap(plain);
    // One that ends in a redirect or in the page for a missing address is never shown.
    if (roots.length && !stopped) out.found.push({ roots, whole, asks, path: at, page: nameOf(page) });
    // The page for a missing address is at this one then.
    if (ended === 'notFound' && missing && page !== missing) await run(missing, props, at);
  };
  const names = (page) => segmentsOf(page.pattern).filter(({ name }) => name);
  const search = (page) => Object.fromEntries((page.search ?? []).map((name) => [name, null]));
  for (const page of list) {
    if (page.missing) continue;
    if (!names(page).length) { add(page, {}); continue; }
    if (!page.addresses || over()) continue;
    try { const { default: all } = await load(page.addresses); for (const params of await timed((async () => all())())) add(page, params); } catch (error) { if (!error?.spStop) say(page.addresses, page.pattern, error); }
  }
  // The app's own sitemap, when it needs no network. Its addresses have the live site's host.
  for (const { file, path: at } of sitemaps) {
    if (over()) break;
    try {
      const { GET } = await load(file);
      const map = await timed((async () => (await GET(Object.assign(new Request(`https://site.invalid${at}`), { params: {} }))).text())());
      for (const [, loc] of map.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) { const url = URL.parse(decoded(loc)); if (url) link(url.pathname); }
    } catch { /* its pages may still be linked */ }
  }
  // Nobody knows which address is missing, so an island that reads it isn't drawn.
  if (missing) await run(missing, { params: {}, search: search(missing), user: null }, undefined);

  /** Whether a page's code leads to an island. */
  const shows = async (page) => {
    try { await load(page.file); } catch { return false; }
    const sources = new Set(islands.map(({ source }) => path.resolve(root, source)));
    const seen = new Set(runner.evaluatedModules.getModulesByFile(path.resolve(root, page.file)) ?? []);
    for (const mod of seen) { if (sources.has(path.normalize(mod.file ?? ''))) return true; for (const id of mod.imports) { const next = runner.evaluatedModules.getModuleById(id); if (next) seen.add(next); } }
    return false;
  };
  more = async (links, end) => {
    until = end;
    for (const href of links) link(href);
    // A few at a time, so the build draws in between and the time it has is for both.
    for (let ran = 0; fresh.length && ran < 32; ran += 1) {
      const { page, params, at } = fresh.shift();
      if (over()) { out.left += 1; continue; }
      // As the site gives them: text, and a list for the rest of an address, even without a part in it.
      const asText = Object.fromEntries(names(page).map(({ name, rest }) => { const values = [params[name] ?? []].flat().map(String); return [name, rest ? values : values[0]]; }));
      await run(page, { params: asText, search: search(page), user: null }, at);
    }
    out.more = fresh.length > 0;
    if (!out.more && !out.found.length) for (const page of list) if (!page.missing && !known.get(page).size && await shows(page)) out.why.push({ name: nameOf(page), reason: 'the build found no address of it in generateStaticParams, a link or the sitemap' });
    const now = out;
    begin();
    return now;
  };
  return true;
}

/** What a CommonJS package exports, which only running it tells. */
function exportsOf(url) {
  offline(() => {});
  const all = need(fileURLToPath(url));
  return { names: all && ['object', 'function'].includes(typeof all) ? Object.keys(all) : [], namespace: types.isModuleNamespaceObject(all), marked: Boolean(all?.__esModule) };
}

const build = connect(process, { draw, pages, more: (links, end) => more(links, end), exportsOf });
// A package that finds these takes the build for a program that waits for its messages.
process.send = process.disconnect = undefined;
// Nothing is left to wait for, and the drawing isn't done.
process.on('beforeExit', () => build.giveUp(new Error('it waits for something that never comes')));
