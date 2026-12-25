// The project's own code runs here while the build draws the first HTML, in a process apart from the build. One process
// draws one island and ends, so a drawing can't see what a page or another drawing left behind: in a module, in a
// package, on `globalThis` or in Node itself. No request leaves this process.
import dgram from 'node:dgram';
import dns from 'node:dns';
import { createRequire, syncBuiltinESMExports } from 'node:module';
import net from 'node:net';
import path from 'node:path';
import { types } from 'node:util';
import { fileURLToPath } from 'node:url';
import { createNodeImportMeta, ModuleRunner } from 'vite/module-runner';
import { ADDRESS, connect, NODE, plainError } from './draw.mjs';

const root = process.argv[2];
for (const name of NODE) delete process.env[name];
const need = createRequire(path.join(root, 'package.json'));
/** An island inside a layout's providers is drawn within them. Only what this element holds is its own HTML. */
const OWN = /<sp-own>([^]*?)<\/sp-own>/;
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

let ahead = 0;
let chance = false;
{
  const { Date: Now, performance, crypto } = globalThis;
  const noting = (all, name, make = all[name].bind(all)) => Object.defineProperty(all, name, { value: (...args) => { chance = true; return make(...args); }, configurable: true, writable: true });
  const { now } = Now;
  const { random } = Math;
  noting(Now, 'now', () => now() + ahead);
  noting(Math, 'random', () => (ahead ? (random() + 0.37) % 1 : random()));
  const { now: since } = performance;
  noting(performance, 'now', () => since.call(performance) + ahead);
  for (const name of ['getRandomValues', 'randomUUID']) noting(crypto, name);
  globalThis.Date = new Proxy(Now, {
    apply: () => new Now(Now.now()).toString(),
    construct: (_, args, self) => Reflect.construct(Now, args.length ? args : [Now.now()], self === globalThis.Date ? Now : self),
  });
  Now.prototype.constructor = globalThis.Date;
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
      // The runner writes in what it gets.
      return answer.result && !Array.isArray(answer.result) ? { result: { ...answer.result } } : answer;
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
 */
async function draw({ file, name, props, hasChildren, path: at, ready, modules }) {
  offline(() => {});
  if (modules) for (const [key, answer] of JSON.parse(need('node:fs').readFileSync(modules, 'utf8'))) answers.set(key, answer);
  const React = need('react');
  const { renderToString } = need('react-dom/server');
  const { lazy } = React;
  React.lazy = (load) => {
    const one = { name: `${lazies.length} ${load}`, load, used: false, now: undefined };
    lazies.push(one);
    return lazy(() => { one.used = true; return one.now ?? load(); });
  };
  const once = async (address) => {
    lazies = [];
    globalThis[ADDRESS] = address;
    let view;
    try { view = (await newRunner().import(file))[name]; } catch (error) { return { error: plainError(error), unloaded: true, used: [] }; }
    if (!view) return { used: [] };
    // One of them can bring more.
    for (let i = 0; i < lazies.length; i += 1) {
      const one = lazies[i];
      if (!ready.includes(one.name)) continue;
      const work = (async () => one.load())();
      // React takes one that answers in the same step as loaded.
      work.then((value) => { one.now = { then: (done) => { done(value); } }; }, (error) => { one.now = { then: (_, fail) => { fail(error); } }; });
      await loaded(work);
    }
    const children = hasChildren ? { children: React.createElement('sp-slot', { style: { display: 'contents' }, 'data-sp-slot': '' }) } : {};
    const used = () => lazies.filter((one) => one.used).map((one) => one.name);
    try {
      const html = renderToString(React.createElement(view, { ...props, ...children }));
      return { html: OWN.exec(html)?.[1] ?? html, used: used() };
    } catch (error) { return { error: plainError(error), used: used() }; }
  };
  const address = { path: at ?? '/', read: false, query: false };
  chance = false;
  const first = await once(address);
  const { read, query } = address;
  if (first.html === undefined) return { ...first, read };
  // These have the same props and address as the first, and only compare with it. Nobody gets their HTML.
  let redraw = false;
  if (chance) {
    // The same moment and the same luck never come twice, so this draws at another.
    ahead = 400 * 86_400_000 + 12_345_678;
    redraw = (await once({ path: address.path })).html !== first.html;
    ahead = 0;
  }
  // A provider around it that reads the query says nothing about its own HTML.
  return { ...first, read, redraw, query: query && (await once({ path: address.path, alone: true })).html !== first.html };
}

// ---- the app's pages

/** Ends work that takes longer than this without loading a file. */
const timed = (work) => {
  let timer;
  let left = SLOW;
  return Promise.race([work, new Promise((_, fail) => { timer = setInterval(() => { left = build.waits() ? SLOW : left - 100; if (left <= 0) fail(new Error(`it took longer than ${SLOW / 1000} seconds`)); }, 100); })]).finally(() => clearInterval(timer));
};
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
async function pages({ islands, pages: list, sitemaps }) {
  // A page that catches this goes on without the data. An app often prints what it catches, so it says what happened and not where.
  let asked = false;
  const text = 'the build draws pages without the network';
  offline((fail) => { asked = true; queueMicrotask(() => fail(Object.defineProperty(Object.assign(new Error(text), { stack: `Error: ${text}` }), 'spStop', { value: true }))); });
  const runner = newRunner();
  const load = async (file) => { await build.call('runs', file); return timed(runner.import(path.resolve(root, file))); };
  const components = new Map();
  let out;
  const begin = () => { out = { found: [], said: [], why: [] }; };
  begin();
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
    const show = async (node) => {
      const it = await node;
      if (Array.isArray(it)) { for (const one of it) await show(one); return; }
      if (!it || typeof it !== 'object' || !('props' in it)) return;
      if (typeof it.props.href === 'string') link(it.props.href);
      const island = components.get(it.type);
      if (island !== undefined) {
        const { children, ...given } = it.props;
        const plain = ['string', 'number', 'boolean'].includes(typeof children);
        out.found.push({ island, props: JSON.parse(JSON.stringify(plain ? { ...given, children } : given)), hasChildren: !plain && children !== undefined && children !== null, path: at, page: at === undefined ? nameOf(page) : undefined });
        await show(children);
      } else if (typeof it.type === 'function') await show(it.type(it.props));
      else await show(it.props.children);
    };
    const one = async (file, given) => {
      asked = false;
      const before = out.found.length;
      const waits = () => out.why.push({ name: file === page.file ? nameOf(page) : file, reason: 'it loads data over the network for each request' });
      try { await timed((async () => { const { default: view } = await load(file); if (typeof view === 'function') await show(view({ ...props, ...given })); })()); } catch (error) {
        // A page may need the request, a database or the network. Then its islands wait for the browser.
        if (asked) waits();
        else if (!error?.spStop) say(file, at, error);
        return error?.spKind;
      }
      // Its islands got what the app shows without the data. Only a visitor whose own page says the same gets that HTML.
      if (asked && out.found.length > before) waits();
      return undefined;
    };
    const ended = await one(page.file, {});
    // The page for a missing address is at this one then.
    if (missing && page !== missing && ended === 'notFound') await one(missing.file, {});
    // A layout doesn't depend on whether its page could run.
    for (const file of page.layouts) await one(file, { children: Object.freeze({ props: {}, type: 'sp-page' }) });
  };
  const names = (page) => segmentsOf(page.pattern).filter(({ name }) => name);
  const search = (page) => Object.fromEntries((page.search ?? []).map((name) => [name, null]));
  for (const page of list) {
    if (page.missing) continue;
    if (!names(page).length) { add(page, {}); continue; }
    if (!page.addresses) continue;
    try { const { default: all } = await load(page.addresses); for (const params of await timed(Promise.resolve(all()))) add(page, params); } catch (error) { if (!error?.spStop) say(page.addresses, page.pattern, error); }
  }
  // The app's own sitemap, when it needs no network. Its addresses have the live site's host.
  for (const { file, path: at } of sitemaps) {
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
  more = async (links) => {
    for (const href of links) link(href);
    // A page without islands can still link to others.
    while (fresh.length && !out.found.length) for (const { page, params, at } of fresh.splice(0)) {
      // As the site gives them: text, and a list for the rest of an address, even without a part in it.
      const given = Object.fromEntries(names(page).map(({ name, rest }) => { const values = [params[name] ?? []].flat().map(String); return [name, rest ? values : values[0]]; }));
      await run(page, { params: given, search: search(page), user: null }, at);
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
