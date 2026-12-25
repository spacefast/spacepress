// The first HTML of React islands, drawn during the build. An island's props come from the code of the page
// around it, so in an app imported from Next.js or Vite the build runs its pages too, one for each address it
// knows. The site then uses a drawing only for the very props and address it was made for. The project's code runs in
// processes of its own (draw-child.mjs), one for each drawing. This side answers their questions about files.
import { fork } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

/** What the stand-ins for `usePathname()` and `useParams()` read while an island is drawn. */
export const ADDRESS = Symbol.for('spacepress.address');
/** A drawing that neither ends nor asks for a file this long is stopped. */
const SLOW = 30_000;

/** How Node finds packages, for a project that sets it. The project's code doesn't see these. */
export const NODE = ['NODE_OPTIONS', 'NODE_PATH'];

/** An error as data, with what `unreadable` looks at. */
export const plainError = (error) => ({ name: String(error?.name ?? 'Error'), message: String(error?.message ?? error), ...Object.fromEntries(['code', 'plugin', 'pluginCode'].filter((name) => typeof error?.[name] === 'string').map((name) => [name, error[name]])) });

/**
 * Calls between the build and one of its processes. A process ends by itself once nothing is left that could finish
 * its work, so it holds on to the channel only while it has none, or waits for an answer.
 */
export function connect(end, handlers) {
  const asked = new Map();
  const running = new Set();
  let last = 0;
  let gone;
  const hold = () => { if (end === process) end.channel?.[asked.size || !running.size ? 'ref' : 'unref'](); };
  const post = end.send.bind(end);
  const send = (message) => { if (end.connected) post(message, () => {}); };
  const answer = (id, message) => { if (running.delete(id)) send({ answer: id, ...message }); hold(); };
  end.on('message', (message) => {
    if ('answer' in message) {
      const { done, fail } = asked.get(message.answer) ?? {};
      asked.delete(message.answer);
      hold();
      if (message.error) fail?.(Object.assign(new Error(message.error.message), message.error)); else done?.(message.value);
      return;
    }
    running.add(message.call);
    hold();
    (async () => handlers[message.name](...message.args))().then((value) => answer(message.call, { value }), (error) => answer(message.call, { error: plainError(error) }));
  });
  hold();
  return {
    call: (name, ...args) => new Promise((done, fail) => { if (gone) { fail(gone); return; } last += 1; asked.set(last, { done, fail }); hold(); send({ call: last, name, args }); }),
    waits: () => asked.size > 0,
    /** Ends what this side was asked to do. */
    giveUp: (error) => { for (const id of [...running]) answer(id, { error: plainError(error) }); },
    /** Ends what this side asked for. */
    lost: (error) => { gone ??= error; for (const { fail } of asked.values()) fail(error); asked.clear(); },
  };
}

/** A process for the project's code. It can't write a file or start a program, which could go around what it blocks. */
export function startChild({ root, env, answers = {}, printed = new Set() }) {
  const child = fork(fileURLToPath(new URL('./draw-child.mjs', import.meta.url)), [root], { cwd: root, env: { ...env, ...Object.fromEntries(NODE.filter((name) => process.env[name]).map((name) => [name, process.env[name]])) }, execArgv: ['--permission', '--allow-fs-read=*', '--allow-addons', '--no-warnings'], stdio: ['ignore', 'pipe', 'pipe', 'ipc'] });
  // Each process runs the same files again, so what they print is shown once.
  for (const name of ['stdout', 'stderr']) createInterface({ input: child[name] }).on('line', (line) => { if (!printed.has(line)) { printed.add(line); process[name].write(`${line}\n`); } });
  const { call, lost } = connect(child, answers);
  child.on('error', lost);
  child.on('exit', () => lost(new Error('its process ended')));
  return { call, stop: (error) => { if (error) lost(error); child.kill('SIGKILL'); } };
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

/** Runs at most as many at once as the machine has processors, and no more than 8: each is a process. */
function atMost(count) {
  const waiting = [];
  let free = count;
  return async (work) => {
    if (free) free -= 1; else await new Promise((go) => { waiting.push(go); });
    try { return await work(); } finally { const next = waiting.shift(); if (next) next(); else free += 1; }
  };
}

const sorted = (value) => Array.isArray(value) ? value.map(sorted) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])])) : value;

/**
 * Draws each case. Answers by island: `html` has the HTML by the props' key, with `@` and the address after it when
 * the island reads its address, `redraw` the keys whose HTML the browser draws again, and `query` the ones that hold
 * only for an address without a query.
 */
export async function drawIslands({ server, root, env, islands, pages = [], sitemaps = [], keyOf, unreadable, warn }) {
  const problems = new Map();
  const say = (name, at, error, note = '') => { const key = `${name}#${error.message.split('\n')[0]}`; const item = problems.get(key) ?? { name, error, note, at: [] }; if (at) item.at.push(at); problems.set(key, item); };
  const unloaded = (island, error) => unreadable(error) ? say(island.source, undefined, error, 'file') : say(`${island.source}: ${island.exportName}`, undefined, error);

  // Every process loads the same files, and the server makes each of them once.
  const files = new Map();
  const answer = (name, url, importer) => {
    const key = JSON.stringify([name, url, importer]);
    if (!files.has(key)) files.set(key, server.environments.ssr.hot.handleInvoke({ type: 'custom', event: 'vite:invoke', data: { name, data: name === 'fetchModule' ? [url, importer ?? undefined, { cached: false, inlineSourceMap: false }] : [] } }).then((made) => made.error ? { error: plainError(made.error) } : made));
    return files.get(key);
  };
  const printed = new Set();
  const folder = mkdtempSync(path.join(tmpdir(), 'spacepress-draw-'));
  /** The files of each island, saved for its next process. */
  const known = new Map(islands.map((island, i) => [island, { i, keys: new Map(), saved: 0, modules: undefined }]));
  const once = async (one, about, ready) => {
    let timer;
    const child = startChild({ root, env, printed, answers: { module: async (...asked) => { clearTimeout(timer); try { const made = await answer(...asked); about.keys.set(JSON.stringify(asked), made); return made; } finally { wait(); } } } });
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => child.stop(new Error(`it took longer than ${SLOW / 1000} seconds`)), SLOW); };
    wait();
    const { source, isDefault, exportName } = one.island;
    try { return await child.call('draw', { file: path.resolve(root, source), name: isDefault ? 'default' : exportName, props: one.props, hasChildren: Boolean(one.hasChildren), path: one.path, ready, modules: about.modules }); } catch (error) { return { error: plainError(error), used: ready }; } finally {
      clearTimeout(timer);
      child.stop();
      if (about.keys.size > about.saved) {
        about.saved = about.keys.size;
        const file = path.join(folder, `${about.i}-${about.saved}.json`);
        writeFileSync(file, JSON.stringify([...about.keys]));
        about.modules = file;
      }
    }
  };
  const drawn = async (one) => {
    const about = known.get(one.island);
    // Which parts it loads shows only once it is drawn, and a part can load others. Another drawing's parts are no hint:
    // loading one could change what this one shows.
    let ready = [];
    for (let turn = 0; turn < 10; turn += 1) {
      const made = await once(one, about, ready);
      if (made.used.join('\n') === ready.join('\n')) return made;
      ready = made.used;
    }
    return { error: { name: 'Error', message: 'the parts it loads never stay the same' }, used: [] };
  };

  const html = new Map();
  const redraw = new Map();
  const query = new Map();
  const put = (map, island, make) => { if (!map.has(island.namespace)) map.set(island.namespace, make()); return map.get(island.namespace); };
  const limited = atMost(Math.min(8, availableParallelism()));
  /** The first drawing for each island's props. One that never asked for its address is the same on every page. */
  const firsts = new Map();
  const seen = new Set();
  const why = new Map();
  /** Answers the links of these cases' HTML. */
  const drawAll = async (cases) => {
    const fresh = cases.filter(({ island, key, path: at }) => { const id = `${island.namespace}#${key}@${at}`; return !seen.has(id) && seen.add(id); });
    const made = await Promise.all(fresh.map(async (one) => {
      const name = `${one.island.namespace}#${one.key}`;
      const first = firsts.get(name);
      if (first) { const before = await first; if (!before.read) return { ...before, html: undefined }; }
      const work = limited(() => drawn(one));
      if (!first) firsts.set(name, work);
      return work;
    }));
    const links = [];
    // In the order of the pages, so the same project gives the same build.
    for (const [i, one] of fresh.entries()) {
      const { html: text, error, read, unloaded: broken } = made[i];
      // Drawn from a component alone, without a page to say where it is.
      if (read && one.path === undefined) { if (one.page) why.set(one.page, 'they read the address, which can be any'); continue; }
      if (error) { if (broken) unloaded(one.island, error); else say(`${one.island.source}: ${one.island.exportName}`, one.path, error); }
      if (text === undefined) continue;
      const key = read ? `${one.key}@${one.path}` : one.key;
      put(html, one.island, () => ({}))[key] = text;
      if (made[i].redraw) put(redraw, one.island, () => []).push(key);
      if (made[i].query) put(query, one.island, () => []).push(key);
      if (pages.length) for (const [, href] of text.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) links.push(href);
    }
    return links;
  };

  let runs;
  try {
    let links = await drawAll(islands.flatMap((island) => (island.ssrCases ?? []).map((one) => ({ island, props: one.props ?? {}, hasChildren: one.hasChildren, key: one.key }))));
    if (pages.length) {
      // One that never ends, or ends the process, is named, and the pages after it wait for the browser.
      let timer;
      let running = 'package.json';
      const wait = () => { clearTimeout(timer); timer = setTimeout(() => runs.stop(new Error(`it took longer than ${SLOW / 1000} seconds`)), SLOW); };
      runs = startChild({ root, env, printed, answers: { module: async (...asked) => { clearTimeout(timer); try { return await answer(...asked); } finally { wait(); } }, runs: (file) => { running = file; wait(); } } });
      const ask = async (...about) => { wait(); try { return await runs.call(...about); } catch (error) { say(running, undefined, plainError(error), 'page'); return undefined; } finally { clearTimeout(timer); } };
      await ask('pages', { islands: islands.map((island) => ({ source: island.source, name: island.isDefault ? 'default' : island.exportName })), pages, sitemaps });
      // Each page can link to more of them.
      for (let found = true; found;) {
        const got = await ask('more', links);
        if (!got) break;
        for (const { island, file, at, error } of got.said) { if (file) say(file, at, error, 'page'); else unloaded(islands[island], error); }
        for (const { name, reason } of got.why) if (!why.has(name)) why.set(name, reason);
        links = await drawAll(got.found.map((one) => ({ ...one, island: islands[one.island], key: keyOf(sorted(one.props), one.hasChildren) })));
        found = got.found.length > 0;
      }
    }
  } finally {
    runs?.stop();
    rmSync(folder, { recursive: true, force: true });
  }

  for (const { name, error, note, at } of problems.values()) {
    const reason = error.message.split('\n')[0];
    const where = [...new Set(at)];
    const on = where.length ? ` on ${where.slice(0, 3).join(', ')}${where.length > 3 ? ` and ${where.length - 3} more` : ''}` : '';
    warn(note === 'file' ? `${name} isn't in the HTML until its JavaScript runs, because Node.js can't load a file it imports: ${reason}`
      : note === 'page' ? `${name} can't run during the build${on} (${reason}), so its browser components may be missing from the page's first HTML.`
      : `${name} isn't in the page's first HTML${on}, because it can't be drawn during the build (${reason}). The browser draws it.`, note === 'file');
  }
  for (const [name, reason] of why) warn(`${name}: some browser components aren't in the first HTML, because ${reason}. The browser draws them.`, false);
  return { html, redraw, query, failed: problems.size };
}
