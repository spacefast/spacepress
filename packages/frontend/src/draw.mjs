// The first HTML of React islands, drawn during the build. An island's props come from the code of the page
// around it, so in an app imported from Next.js or Vite the build runs its pages too, one for each address it
// knows. The site then uses a drawing only for the very props and address it was made for.
import path from 'node:path';
import { Writable } from 'node:stream';

/** What the stand-ins for `usePathname()` and `useParams()` read while an island is drawn. */
const ADDRESS = Symbol.for('spacepress.address');
/** An island inside a layout's providers is drawn within them. Only what this element holds is its own HTML. */
const OWN = /<sp-own>([^]*?)<\/sp-own>/;
const SLOW = 10_000;
/** Above this many addresses, the others get their HTML from the browser. */
const MANY = 2000;

const timed = (work) => { let timer; return Promise.race([work, new Promise((_, fail) => { timer = setTimeout(() => fail(new Error(`it took longer than ${SLOW / 1000} seconds`)), SLOW); })]).finally(() => clearTimeout(timer)); };

/** Pages get stand-ins for what only PHP has, beside the real `Link` at `app`. A page that needs more isn't run. */
export function pageModules(app) {
  const runtime = (name) => `import * as react from "react/${name}"; export const { jsx, jsxs, jsxDEV, Fragment } = react;`;
  const sources = new Map([
    ['spacepress/app', `
export { Link } from ${JSON.stringify(app)};
const stop = (kind) => { throw Object.assign(new Error(kind + "() ends this page"), { spStop: true }); };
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

/**
 * Runs each page around its layouts, and answers the islands it shows: { island, props, hasChildren, path, params }.
 * For a page whose addresses aren't known, `sample` has two of these, and `pattern` what stands for the rest.
 */
async function islandsOfPages({ server, root, pages, components, say }) {
  const { fetch } = globalThis;
  // What a page gets from the network can be another answer tomorrow, and a build must not need it.
  // An app that catches this often prints it, so it says what happened and not where.
  const offline = 'the build draws pages without the network';
  globalThis.fetch = async () => { throw Object.defineProperty(Object.assign(new Error(offline), { stack: `Error: ${offline}` }), 'spStop', { value: true }); };
  const found = [];
  const load = (file) => server.ssrLoadModule(path.resolve(root, file));
  const run = async (page, props, address) => {
    const show = async (node) => {
      const it = await node;
      if (Array.isArray(it)) { for (const one of it) await show(one); return; }
      if (!it || typeof it !== 'object' || !('props' in it)) return;
      const island = components.get(it.type);
      if (island) {
        const { children, ...given } = it.props;
        const text = ['string', 'number', 'boolean'].includes(typeof children);
        found.push({ island, props: JSON.parse(JSON.stringify(text ? { ...given, children } : given)), hasChildren: !text && children !== undefined && children !== null, ...address });
        await show(children);
      } else if (typeof it.type === 'function') await show(it.type(it.props));
      else await show(it.props.children);
    };
    const guarded = async (file, more) => {
      try { await timed((async () => { const { default: view } = await load(file); if (typeof view === 'function') await show(view({ ...props, ...more })); })()); } catch (error) {
        // A page may need the request, a database or the network. Then its islands wait for the browser.
        if (!error?.spStop && !address.pattern) say(file, address.path, error);
      }
    };
    await guarded(page.file, {});
    // A layout doesn't depend on whether its page could run.
    for (const file of page.layouts) await guarded(file, { children: Object.freeze({ props: {}, type: 'sp-page' }) });
  };
  try {
    for (const page of pages) {
      const segments = segmentsOf(page.pattern);
      const names = segments.filter(({ name }) => name);
      const search = Object.fromEntries((page.search ?? []).map((name) => [name, null]));
      let known = names.length ? [] : [{}];
      if (names.length && page.addresses) {
        try { const { default: list } = await load(page.addresses); known = await timed(Promise.resolve(list())); } catch (error) { if (!error?.spStop) say(page.addresses, page.pattern, error); }
      }
      if (!page.missing) for (const params of known.slice(0, MANY)) {
        const at = addressOf(segments, params);
        // As the site gives them: text, and a list for the rest of an address, even without a part in it.
        const given = Object.fromEntries(names.map(({ name, rest }) => { const values = [params[name] ?? []].flat().map(String); return [name, rest ? values : values[0]]; }));
        if (at) await run(page, { params: given, search, user: null }, { path: at, page: page.file });
      }
      if (names.length || page.missing) for (const [i, sample] of SAMPLES.entries()) {
        const params = Object.fromEntries(names.map(({ name, rest }) => [name, rest ? [sample(name), ...(i ? [`${sample(name)}2`] : [])] : sample(name)]));
        const at = page.missing ? `/${sample('path')}` : addressOf(segments, params);
        await run(page, { params, search, user: null }, { path: at, page: page.file, pattern: page.missing ? '*' : page.pattern, sample: i, swaps: page.missing ? [[at, '%%sp-path%%']] : names.map(({ name }) => [[params[name]].flat().join('/'), `%%sp-param:${name}%%`]) });
      }
    }
  } finally { globalThis.fetch = fetch; }
  return found;
}

const sorted = (value) => Array.isArray(value) ? value.map(sorted) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])])) : value;

/**
 * Draws each case. Answers `{ html, redraw }` by island: `html` has the HTML by the props' key, with `@` and the
 * address or pattern after it when the island reads its address, and `redraw` the keys whose HTML isn't the same twice.
 */
export async function drawIslands({ server, root, islands, pages = [], keyOf, React, renderer, unreadable, warn }) {
  const problems = new Map();
  const say = (name, at, error, note = '') => { const key = `${name}#${String(error?.message ?? error).split('\n')[0]}`; const item = problems.get(key) ?? { name, error, note, at: [] }; if (at) item.at.push(at); problems.set(key, item); };
  const components = new Map();
  const views = new Map();
  for (const island of islands) {
    try {
      const mod = await server.ssrLoadModule(path.resolve(root, island.source));
      const view = island.isDefault ? mod.default : mod[island.exportName];
      if (typeof view === 'function') { components.set(view, island); views.set(island, view); } else if (view) views.set(island, view);
    } catch (error) { if (island.ssrCases?.length || pages.length) say(island.source, undefined, error, unreadable(error) ? 'file' : ''); }
  }
  const cases = islands.flatMap((island) => (island.ssrCases ?? []).map((one) => ({ island, props: one.props ?? {}, hasChildren: one.hasChildren, key: one.key })));
  for (const one of pages.length ? await islandsOfPages({ server, root, pages, components, say: (file, at, error) => say(file, at, error, 'page') }) : []) {
    // Props with a sample in them are nobody's.
    if (one.swaps?.some(([value]) => JSON.stringify(one.props).includes(value))) continue;
    cases.push({ ...one, key: keyOf(sorted(one.props), one.hasChildren) });
  }

  const draw = (view, props, hasChildren, address) => new Promise((done, fail) => {
    const children = hasChildren ? { children: React.createElement('sp-slot', { style: { display: 'contents' }, 'data-sp-slot': '' }) } : {};
    const errors = [];
    globalThis[ADDRESS] = address;
    let html = '';
    const stream = renderer.renderToPipeableStream(React.createElement(view, { ...props, ...children }), {
      // Everything is ready before the first byte, so nothing needs a script to put it in place.
      progressiveChunkSize: Infinity,
      onError: (error) => { errors.push(error); },
      onShellError: fail,
      onAllReady: () => stream.pipe(new Writable({ write(chunk, _encoding, next) { html += chunk; next(); }, final(next) { next(); done({ html: OWN.exec(html)?.[1] ?? html, errors }); } })),
    });
  });
  /** The same moment and the same luck never come twice, so this draws at another. */
  const later = async (work) => {
    const { Date: Now } = globalThis;
    const { random } = Math;
    const ahead = 400 * 86_400_000 + 12_345_678;
    globalThis.Date = class extends Now { constructor(...parts) { if (parts.length) super(...parts); else super(Now.now() + ahead); } static now() { return Now.now() + ahead; } };
    Math.random = () => (random() + 0.37) % 1;
    try { return await work(); } finally { globalThis.Date = Now; Math.random = random; }
  };

  const html = new Map();
  const redraw = new Map();
  const put = (map, island, make) => { if (!map.has(island.namespace)) map.set(island.namespace, make()); return map.get(island.namespace); };
  const free = new Set();
  const samples = new Map();
  for (const one of cases) {
    const view = views.get(one.island);
    const name = `${one.island.namespace}#${one.key}`;
    if (!view || free.has(name)) continue;
    const at = one.pattern ?? one.path;
    const known = html.get(one.island.namespace);
    if (known?.[`${one.key}@${at}`] !== undefined) continue;
    const address = { path: one.path ?? '/', read: false, get known() { return one.path !== undefined; } };
    try {
      const first = await timed(draw(view, one.props, one.hasChildren, address));
      for (const error of first.errors) if (!one.pattern) say(`${one.island.source}: ${one.island.exportName}`, one.path, error);
      // Drawn from a component alone, without a page to say where it is.
      if (address.read && one.path === undefined) continue;
      const again = await later(() => timed(draw(view, one.props, one.hasChildren, { path: address.path, known: true }))).catch(() => ({}));
      let made = first.html;
      let key = one.key;
      if (address.read) {
        key = `${one.key}@${at}`;
        if (one.pattern) {
          for (const [value, mark] of one.swaps) made = made.replaceAll(value, mark);
          const before = samples.get(`${name}@${at}`);
          if (before === undefined) { samples.set(`${name}@${at}`, made); continue; }
          if (before !== made) continue;
        }
      } else if (one.pattern) continue; else free.add(name);
      put(html, one.island, () => ({}))[key] = made;
      // A page with an address of its own may still show something else, so the browser has the last word there.
      if (one.pattern || again.html !== first.html) put(redraw, one.island, () => []).push(key);
    } catch (error) {
      if (!one.pattern) say(`${one.island.source}: ${one.island.exportName}`, one.path, error);
    }
  }
  delete globalThis[ADDRESS];

  for (const { name, error, note, at } of problems.values()) {
    const why = String(error?.message ?? error).split('\n')[0];
    const where = [...new Set(at)];
    const on = where.length ? ` on ${where.slice(0, 3).join(', ')}${where.length > 3 ? ` and ${where.length - 3} more` : ''}` : '';
    warn(note === 'file' ? `${name} isn't in the HTML until its JavaScript runs, because Node.js can't load a file it imports: ${why}`
      : note === 'page' ? `${name} can't run during the build${on} (${why}), so its browser components may be missing from the page's first HTML.`
      : `${name} isn't in the page's first HTML${on}, because it can't be drawn during the build (${why}). The browser draws it.`, note === 'file');
  }
  return { html, redraw, failed: problems.size };
}
