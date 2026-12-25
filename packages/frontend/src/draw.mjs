// The first HTML of React islands, drawn during the build. An island's props come from the code of the page
// around it, so in an app imported from Next.js or Vite the build runs its pages too, one for each address it
// knows. The site then uses a drawing only for the very props and address it was made for.
import path from 'node:path';
import { Writable } from 'node:stream';
import { helpers, MARK, unknownValues } from './unknown.mjs';

/** What the stand-ins for `usePathname()` and `useParams()` read while an island is drawn. */
const ADDRESS = Symbol.for('spacepress.address');
/** An island inside a layout's providers is drawn within them. Only what this element holds is its own HTML. */
const OWN = /<sp-own>([^]*?)<\/sp-own>/;
const NONE = 'the build found no address of it in generateStaticParams, a link or the sitemap';
const SLOW = 10_000;
/** Above this many addresses, the others get their HTML from the browser. */
const MANY = 2000;

const timed = (work) => { let timer; return Promise.race([work, new Promise((_, fail) => { timer = setTimeout(() => fail(new Error(`it took longer than ${SLOW / 1000} seconds`)), SLOW); })]).finally(() => clearTimeout(timer)); };

/** The same moment and the same luck never come twice, so this works at another. */
const later = async (work) => {
  const { Date: Now } = globalThis;
  const { random } = Math;
  const ahead = 400 * 86_400_000 + 12_345_678;
  globalThis.Date = class extends Now { constructor(...parts) { if (parts.length) super(...parts); else super(Now.now() + ahead); } static now() { return Now.now() + ahead; } };
  Math.random = () => (random() + 0.37) % 1;
  try { return await work(); } finally { globalThis.Date = Now; Math.random = random; }
};

/** Says whether code reads the clock or uses chance. */
function watchChance() {
  const { Date: Now } = globalThis;
  const { random } = Math;
  let used = false;
  globalThis.Date = class extends Now { constructor(...parts) { super(...parts); if (!parts.length) used = true; } static now() { used = true; return Now.now(); } };
  Math.random = () => { used = true; return random(); };
  return { used: () => used, end() { globalThis.Date = Now; Math.random = random; } };
}

/** Pages get stand-ins for what only PHP has, beside the real `Link` at `app`. A page that needs more isn't run. */
export function pageModules(app) {
  const runtime = (name) => `import * as react from "react/${name}"; export const { jsx, jsxs, jsxDEV, Fragment } = react;`;
  const sources = new Map([
    ['spacepress/app', `
export { Link } from ${JSON.stringify(app)};
const stop = (kind) => { throw Object.assign(new Error(kind + "() ends this page"), { spStop: true, spKind: kind }); };
export const notFound = () => stop("notFound"), redirect = () => stop("redirect");
// A value PHP would make otherwise leads to other props, and those get no drawing made here.
export const perRequest = (make) => make();
export const Image = "img", Html = "div", FileList = "ul";`],
    // A request without any. A visitor whose headers lead to other props gets no drawing made here.
    ['spacepress/server', 'export const headers = () => new Headers(), cookies = () => ({ get: () => undefined, getAll: () => [], has: () => false });'],
    ['spacepress', 'const field = new Proxy(() => field, { get: () => field, apply: () => field }); export const f = field;'],
    ['spacepress/jsx-runtime', runtime('jsx-runtime')],
    ['spacepress/jsx-dev-runtime', runtime('jsx-dev-runtime')],
  ]);
  return {
    name: 'spacepress:page-modules',
    enforce: 'pre',
    resolveId: (id) => sources.has(id) ? `\0sp-page:${id}` : null,
    load: (id) => sources.get(id.replace('\0sp-page:', '')) ?? null,
  };
}

const segmentsOf = (pattern) => pattern.split('/').filter(Boolean).map((part) => { const [, mark, name] = /^(\*{1,2}|:)(.+)$/.exec(part) ?? []; return mark ? { name, rest: mark !== ':' } : { text: part }; });
/** The address of one page, and its params as the page gets them. Undefined without a value for each. */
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
// Two values that look nothing alike. A drawing that only repeats them says the same for any value.
const SAMPLES = [(name) => `Zq${name.length}x81kd`, (name) => `w-${name.length}_0Tt9p2mmb`];

const decoded = (text) => text.replace(/&(amp|quot|lt|gt|#x27|#39);/g, (_, name) => ({ amp: '&', quot: '"', lt: '<', gt: '>' })[name] ?? "'");
/** The page an address leads to, as the site finds it, and the params in it. */
function pageAt(routes, path) {
  let given;
  try { given = path.split('/').filter(Boolean).map(decodeURIComponent); } catch { return undefined; }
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

/**
 * Runs each page around its layouts. `next()` answers the islands of the pages found since the last call:
 * { island, props, hasChildren, path, params }, until there are none. `link()` adds an address.
 * For addresses that aren't known, `sample` has two of these, and `pattern` what stands for the rest.
 */
function islandsOfPages({ server, root, pages, sitemaps, components, chance, say }) {
  let asked = false;
  let found = [];
  // Values that may be missing only because the network is: the JSON text they were left out of or empty in, and their names.
  const unsure = new Map();
  const why = new Map();
  const blame = (page, reason) => { if (!why.has(page)) why.set(page, reason); };
  const load = (file) => server.ssrLoadModule(path.resolve(root, file));
  // Runs every file once more, with what the first time made of them. So a value picked while a file loads shows too.
  const again = (file) => server.environments.ssr.runner.import(path.resolve(root, file));
  const twins = new Map();
  let picks = chance;
  const offline = async (work) => {
    const { fetch } = globalThis;
    const { stringify } = JSON;
    // What a page gets from the network can be another answer tomorrow, and a build must not need it.
    // An app that catches this often prints it, so it says what happened and not where.
    const text = 'the build draws pages without the network';
    globalThis.fetch = async () => { asked = true; throw Object.defineProperty(Object.assign(new Error(text), { stack: `Error: ${text}` }), 'spStop', { value: true }); };
    JSON.stringify = (value, ...more) => {
      const out = stringify(value, ...more);
      if (asked && out?.[0] === '{') unsure.set(out, Object.keys(value).filter((name) => { const one = value[name]; return !one || (typeof one === 'object' && !Object.keys(one).length); }));
      return out;
    };
    try { return await work(); } finally { globalThis.fetch = fetch; JSON.stringify = stringify; }
  };
  const routes = pages.filter((page) => !page.missing).map((page) => ({ page, segments: segmentsOf(page.pattern) }));
  const known = new Map(pages.map((page) => [page, new Set()]));
  const fresh = [];
  const add = (page, params) => {
    const at = addressOf(segmentsOf(page.pattern), params);
    const all = known.get(page);
    if (!at || all.has(at) || all.size >= MANY) return;
    all.add(at);
    fresh.push({ page, params, at });
  };
  const link = (href) => {
    const path = decoded(String(href)).split(/[?#]/)[0];
    if (!/^\/(?![/\\])/.test(path)) return;
    const to = pageAt(routes, path);
    if (to) add(to.page, to.params);
  };
  const missing = pages.find((page) => page.missing);
  const shows = new Set();
  const run = async (page, props, address) => {
    let part = page;
    const show = async (node, list, known = components) => {
      const it = await node;
      if (Array.isArray(it)) { for (const one of it) await show(one, list, known); return; }
      if (!it || typeof it !== 'object' || !('props' in it)) return;
      const island = known.get(it.type);
      if (typeof it.props.href === 'string' && !address.pattern) link(it.props.href);
      if (island) {
        const { children, ...given } = it.props;
        const text = ['string', 'number', 'boolean'].includes(typeof children);
        const one = { island, props: JSON.parse(JSON.stringify(text ? { ...given, children } : given)), hasChildren: !text && children !== undefined && children !== null, ...address };
        const json = Object.keys(one.props).join() === 'json' && one.props.json?.[0] === '{';
        list.push({ one, json, names: new Set(json ? unsure.get(one.props.json) : []) });
        if (part) shows.add(part);
        await show(children, list, known);
      } else if (typeof it.type === 'function') await show(it.type(it.props), list, known);
      else await show(it.props.children, list, known);
    };
    const guarded = async (file, more) => {
      asked = false;
      unsure.clear();
      const pass = async (list, get = load, known = components) => { const { default: view } = await get(file); if (typeof view === 'function') await show(view({ ...props, ...more }), list, known); return list; };
      const list = [];
      let ended;
      const watch = watchChance();
      try { await timed(pass(list)); } catch (error) {
        // A page may need the request, a database or the network. Then its islands wait for the browser.
        if (asked) blame(page, 'it loads data over the network for each request');
        else if (!error?.spStop && !address.pattern) say(file, address.path, error);
        ended = error?.spKind;
      } finally { watch.end(); }
      // What is another value at another moment is as unknown as what the network would say.
      picks ||= watch.used();
      const other = picks && list.some(({ json }) => json) ? await later(async () => {
        for (const island of new Set(list.map(({ one }) => one.island))) if (!twins.has(island)) { const mod = await again(island.source); twins.set(island, island.isDefault ? mod.default : mod[island.exportName]); }
        return timed(pass([], again, new Map([...twins].map(([island, view]) => [view, island]))));
      }).catch(() => []) : [];
      for (const [i, { one, json, names }] of list.entries()) {
        found.push(one);
        const twin = other[i];
        if (json && twin?.json && twin.one.island === one.island) {
          const [now, then] = [one, twin.one].map(({ props: { json: text } }) => JSON.parse(text));
          for (const name of Object.keys({ ...now, ...then })) if (JSON.stringify(now[name]) !== JSON.stringify(then[name])) names.add(name);
        }
        if (names.size) found.push({ ...one, live: [...names].sort() });
        // Something else than an empty value stands in for what the network would say, and nothing tells which.
        else if (json && unsure.has(one.props.json) && !address.pattern) blame(page, `${one.island.exportName} gets data after a request, and the build knows only what the app shows when that fails`);
      }
      return ended;
    };
    const ended = await guarded(page.file, {});
    part = undefined;
    // The page for a missing address is at this one then.
    if (missing && page !== missing && (ended === 'notFound' || address.pattern)) await guarded(missing.file, {});
    // A layout doesn't depend on whether its page could run.
    for (const file of page.layouts) await guarded(file, { children: Object.freeze({ props: {}, type: 'sp-page' }) });
  };
  const search = (page) => Object.fromEntries((page.search ?? []).map((name) => [name, null]));
  const names = (page) => segmentsOf(page.pattern).filter(({ name }) => name);
  let started = false;
  const start = async () => {
    for (const page of pages) {
      if (page.missing) continue;
      if (!names(page).length) { add(page, {}); continue; }
      if (!page.addresses) continue;
      try { const { default: list } = await load(page.addresses); for (const params of await timed(Promise.resolve(list()))) add(page, params); } catch (error) { if (!error?.spStop) say(page.addresses, page.pattern, error); }
    }
    // The app's own sitemap, when it needs no network. Its addresses have the live site's host.
    for (const { file, path } of sitemaps) {
      try {
        const { GET } = await load(file);
        const text = await timed((async () => (await GET(Object.assign(new Request(`https://site.invalid${path}`), { params: {} }))).text())());
        for (const [, at] of text.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) { const url = URL.parse(decoded(at)); if (url) link(url.pathname); }
      } catch { /* its pages may still be linked */ }
    }
    for (const page of pages) if (names(page).length || page.missing) for (const [i, sample] of SAMPLES.entries()) {
      const params = Object.fromEntries(names(page).map(({ name, rest }) => [name, rest ? [sample(name), ...(i ? [`${sample(name)}2`] : [])] : sample(name)]));
      const at = page.missing ? `/${sample('path')}` : addressOf(segmentsOf(page.pattern), params);
      await run(page, { params, search: search(page), user: null }, { path: at, page, pattern: page.missing ? '*' : page.pattern, sample: i, swaps: page.missing ? [[at, '%%sp-path%%']] : names(page).map(({ name }) => [[params[name]].flat().join('/'), `%%sp-param:${name}%%`]) });
    }
  };
  return {
    link, why, blame, known, shows,
    next: () => offline(async () => {
      found = [];
      if (!started) { started = true; await start(); }
      // A page without islands can still link to others.
      while (fresh.length && !found.length) for (const { page, params, at } of fresh.splice(0)) {
        // As the site gives them: text, and a list for the rest of an address, even without a part in it.
        const given = Object.fromEntries(names(page).map(({ name, rest }) => { const values = [params[name] ?? []].flat().map(String); return [name, rest ? values : values[0]]; }));
        await run(page, { params: given, search: search(page), user: null }, { path: at, page });
      }
      return found;
    }),
  };
}

const sorted = (value) => Array.isArray(value) ? value.map(sorted) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])])) : value;

/**
 * Draws each case. Answers by island: `html` has the HTML by the props' key, with `@` and the address or pattern after
 * it when the island reads its address, `redraw` the keys whose HTML the browser draws again, `query` the ones that
 * hold only for an address without a query, and `live` the names of props the key has as unknown.
 */
export async function drawIslands({ server, serve, root, islands, pages = [], sitemaps = [], keyOf, React, renderer, runtime, unreadable, warn }) {
  const problems = new Map();
  const say = (name, at, error, note = '') => { const key = `${name}#${String(error?.message ?? error).split('\n')[0]}`; const item = problems.get(key) ?? { name, error, note, at: [] }; if (at) item.at.push(at); problems.set(key, item); };
  const components = new Map();
  const views = new Map();
  const loading = watchChance();
  for (const island of islands) {
    try {
      const mod = await server.ssrLoadModule(path.resolve(root, island.source));
      const view = island.isDefault ? mod.default : mod[island.exportName];
      if (typeof view === 'function') { components.set(view, island); views.set(island, view); } else if (view) views.set(island, view);
    } catch (error) { if (island.ssrCases?.length || pages.length) say(island.source, undefined, error, unreadable(error) ? 'file' : ''); }
  }
  loading.end();

  // The same islands from code that knows `Unknown`, once one is needed.
  let second;
  const lively = async () => {
    const ends = new Map();
    const parts = new Map();
    const packs = new Map();
    const drops = [];
    const own = (file) => { const at = path.relative(root, file); return path.isAbsolute(file) && !at.startsWith('..') && !path.isAbsolute(at) && !at.split(path.sep).includes('node_modules'); };
    const help = helpers(React, runtime);
    const at = await serve(unknownValues({ own, ends, parts, packs, drops }));
    const { ssr } = at.environments;
    /** Every file of the project that these load, also the parts they would only load with other data. */
    const all = async (files) => {
      const seen = new Set(files.flatMap((file) => [...(ssr.moduleGraph.getModulesByFile(file.split(path.sep).join('/')) ?? [])]));
      for (const one of seen) {
        for (const next of one.importedModules) seen.add(next);
        for (const name of parts.get(one.file) ?? []) {
          const to = await ssr.pluginContainer.resolveId(name, one.file);
          if (!to || !own(to.id.split('?')[0])) continue;
          await ssr.transformRequest(to.id);
          const part = ssr.moduleGraph.getModuleById(to.id);
          if (part) seen.add(part);
        }
      }
      return [...seen].map(({ file }) => file).filter(Boolean);
    };
    return {
      help, server: at,
      async view(island) {
        const file = path.resolve(root, island.source);
        const mod = await at.ssrLoadModule(file);
        const ending = (await all([file])).find((name) => ends.has(name) && !path.relative(root, name).startsWith(path.join('src', 'spacepress')));
        if (ending) throw new Error(`with other data, code in ${path.relative(root, ending)} can ${ends.get(ending)}`);
        return island.isDefault ? mod.default : mod[island.exportName];
      },
      /** A package that a part left out could have run. It may keep something that the rest reads. */
      async pack(island) {
        const dropped = [...help.dropped()];
        const known = dropped.flatMap((one) => one === 'any' ? [] : drops[one]);
        const files = await all(dropped.includes('any') ? [path.resolve(root, island.source)] : known.flatMap((one) => one.files));
        return [...known.flatMap((one) => one.packs), ...files.flatMap((file) => [...(packs.get(file) ?? [])])][0];
      },
    };
  };

  const draw = (view, props, hasChildren, address, own = (made) => made) => new Promise((done, fail) => {
    const children = hasChildren ? { children: React.createElement('sp-slot', { style: { display: 'contents' }, 'data-sp-slot': '' }) } : {};
    const errors = [];
    globalThis[ADDRESS] = address;
    let html = '';
    const stream = renderer.renderToPipeableStream(own(React.createElement(view, { ...props, ...children })), {
      // Everything is ready before the first byte, so nothing needs a script to put it in place.
      progressiveChunkSize: Infinity,
      onError: (error) => { errors.push(error); },
      onShellError: fail,
      onAllReady: () => stream.pipe(new Writable({ write(chunk, _encoding, next) { html += chunk; next(); }, final(next) { next(); done({ html: OWN.exec(html)?.[1] ?? html, errors }); } })),
    });
  });
  const html = new Map();
  const redraw = new Map();
  const query = new Map();
  const live = new Map();
  const put = (map, island, make) => { if (!map.has(island.namespace)) map.set(island.namespace, make()); return map.get(island.namespace); };
  const free = new Set();
  const samples = new Map();
  const runs = pages.length ? islandsOfPages({ server, root, pages, sitemaps, components, chance: loading.used(), say: (file, at, error) => say(file, at, error, 'page') }) : undefined;
  const drawCase = async (one) => {
    const name = `${one.island.namespace}#${one.key}`;
    if (!views.has(one.island) || free.has(name)) return;
    const at = one.pattern ?? one.path;
    const known = html.get(one.island.namespace);
    if (known?.[`${one.key}@${at}`] !== undefined) return;
    const address = { path: one.path ?? '/', read: false, get known() { return one.path !== undefined; } };
    try {
      let view = views.get(one.island);
      if (one.live) { second ??= await lively(); view = await second.view(one.island); second.help.lost(); second.help.left(); second.help.dropped(); }
      const own = one.live && second.help.byReact;
      const first = await timed(draw(view, one.props, one.hasChildren, address, own));
      if (one.live && (second.help.lost() || first.errors.length)) throw first.errors[0] ?? new Error('a package reads data known only per request');
      const pack = one.live && await second.pack(one.island);
      if (pack) throw new Error(`with other data, it uses ${pack}, which may keep what it is given`);
      // The code showed the text it was given, and didn't read it.
      if (one.live && first.html.includes('sp-unknown')) throw new Error('a component shows its data as text');
      const left = one.live ? second.help.left() : [];
      if (left.length) runs.blame(one.page, `the code of ${left.join(', ')} depends on data known only per request`);
      if (left.length && !first.html) return;
      for (const error of first.errors) if (!one.pattern) say(`${one.island.source}: ${one.island.exportName}`, one.path, error);
      if (runs && !one.pattern) for (const [, href] of first.html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) runs.link(href);
      // Drawn from a component alone, without a page to say where it is.
      if (address.read && one.path === undefined) return;
      const again = await later(() => timed(draw(view, one.props, one.hasChildren, { path: address.path, known: true }, own))).catch(() => ({}));
      let made = first.html;
      let key = one.key;
      if (address.read) {
        key = `${one.key}@${at}`;
        if (one.pattern) {
          for (const [value, mark] of one.swaps) made = made.replaceAll(value, mark);
          const before = samples.get(`${name}@${at}`);
          if (before === undefined) { samples.set(`${name}@${at}`, made); return; }
          if (before !== made) return;
        }
      } else free.add(name);
      put(html, one.island, () => ({}))[key] = made;
      if (one.live) put(live, one.island, () => new Set()).add(one.live.join('\n'));
      // A provider around it that reads the query says nothing about its own HTML.
      if (address.query && (await timed(draw(view, one.props, one.hasChildren, { path: address.path, alone: true }, own)).catch(() => ({}))).html !== first.html) put(query, one.island, () => []).push(key);
      // A page with an address of its own may still show something else, so the browser has the last word there.
      if (one.live || (one.pattern && address.read) || again.html !== first.html) put(redraw, one.island, () => []).push(key);
    } catch (error) {
      if (one.live) runs.blame(one.page, `${one.island.exportName} depends on data known only per request, and ${String(error?.message ?? error).split('\n')[0]}`);
      else if (!one.pattern) say(`${one.island.source}: ${one.island.exportName}`, one.path, error);
    }
  };
  for (const island of islands) for (const one of island.ssrCases ?? []) await drawCase({ island, props: one.props ?? {}, hasChildren: one.hasChildren, key: one.key });
  try {
    // Each page can link to more of them.
    for (let found; runs && (found = await runs.next()).length;) for (const one of found) {
      // Props with a sample in them are nobody's.
      if (one.swaps?.some(([value]) => JSON.stringify(one.props).includes(value))) { if (!runs.known.get(one.page).size) runs.blame(one.page, NONE); continue; }
      if (!one.live) { await drawCase({ ...one, key: keyOf(sorted(one.props), one.hasChildren) }); continue; }
      const data = { ...JSON.parse(one.props.json), ...Object.fromEntries(one.live.map((name) => [name, MARK])) };
      await drawCase({ ...one, props: { json: JSON.stringify(data) }, key: keyOf(sorted({ json: data }), one.hasChildren) });
    }
  } finally {
    delete globalThis[ADDRESS];
    second?.help.remove();
    await second?.server.close();
  }

  for (const { name, error, note, at } of problems.values()) {
    const why = String(error?.message ?? error).split('\n')[0];
    const where = [...new Set(at)];
    const on = where.length ? ` on ${where.slice(0, 3).join(', ')}${where.length > 3 ? ` and ${where.length - 3} more` : ''}` : '';
    warn(note === 'file' ? `${name} isn't in the HTML until its JavaScript runs, because Node.js can't load a file it imports: ${why}`
      : note === 'page' ? `${name} can't run during the build${on} (${why}), so its browser components may be missing from the page's first HTML.`
      : `${name} isn't in the page's first HTML${on}, because it can't be drawn during the build (${why}). The browser draws it.`, note === 'file');
  }
  if (runs) for (const page of pages) {
    const reason = runs.why.get(page) ?? (!page.missing && !runs.known.get(page).size && !runs.shows.has(page) ? NONE : undefined);
    if (reason) warn(`${page.missing ? 'The page for a missing address' : page.pattern}: some browser components aren't in the first HTML, because ${reason}. The browser draws them.`, false);
  }
  return { html, redraw, query, live, failed: problems.size };
}
