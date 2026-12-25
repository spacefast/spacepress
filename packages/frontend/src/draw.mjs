// The first HTML of an imported app's React islands, drawn during the build. An island's props come from the code of the
// page around it, so the build runs the app's pages, one for each address it knows. One island can change what another
// shows in ways nobody can list: a context, a variable in a file or a package, `globalThis`. So the islands of a page are
// drawn together, and the site uses a drawing only for a page with exactly these islands, props and places. The project's
// code runs in processes of its own (draw-child.mjs), one for each page. This side answers their questions about files.
import { fork, spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

/** What the stand-ins for `usePathname()` and `useParams()` read while an island is drawn. */
export const ADDRESS = Symbol.for('spacepress.address');
/** Where the bundle's files are, for a drawing: `import.meta.url`. The site's own host isn't known yet. */
export const HERE = 'https://spacepress.invalid/spacepress-islands/';
/** How many seconds the pages of an app may run and be drawn, all together. The ones left over wait for the browser. */
const limit = () => Number(process.env.SP_DRAW_SECONDS) || 300;
/** A drawing that neither ends nor asks for a file for so many seconds is stopped. */
const slowest = () => Math.min(30, limit() / 10);
/** An island that was stopped this often isn't tried again. */
const TRIES = 3;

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

/** What React says about a part that failed is for a developer: it can name files of this machine. */
export const published = (html) => html.replace(/(?<=<!--\$!-->)<template\b[^>]*>/g, (tag) => tag.replace(/ data-(?:msg|stck|cstck)="[^"]*"/g, ''));

// A process in an endless loop never learns that the build was killed. This one does, ends the others and removes their
// files.
const GUARD = 'const all = new Set(); const folders = new Set(); for (const name of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(name, () => {}); require("node:readline").createInterface({ input: process.stdin }).on("line", (line) => { if (line[0] === "/") folders.add(line.slice(1)); else all[line[0] === "+" ? "add" : "delete"](Number(line.slice(1))); }).on("close", () => { for (const pid of all) try { process.kill(pid, "SIGKILL"); } catch {} for (const dir of folders) try { require("node:fs").rmSync(dir, { recursive: true, force: true }); } catch {} process.exit(); });';
let guard;
function guarding() {
  if (!guard) {
    guard = spawn(process.execPath, ['-e', GUARD], { stdio: ['pipe', 'ignore', 'ignore'], env: { ...process.env, NODE_OPTIONS: '' } });
    const mine = guard;
    const gone = () => { if (guard === mine) guard = undefined; };
    guard.on('error', gone);
    guard.on('exit', gone);
    guard.stdin.on('error', gone);
    // It ends with this process, and doesn't keep it.
    guard.unref();
    guard.stdin.unref?.();
  }
  return guard.stdin;
}
function guarded(child) {
  if (!child.pid) return;
  const stdin = guarding();
  stdin.write(`+${child.pid}\n`);
  child.on('exit', () => { if (stdin.writable) stdin.write(`-${child.pid}\n`); });
}

/** A process for the project's code. It can't write a file or start a program, which could go around what it blocks. */
export function startChild({ root, env, answers = {}, printed = new Set(), mark, starts }) {
  const child = fork(fileURLToPath(new URL('./draw-child.mjs', import.meta.url)), [root], { cwd: root, env: { ...env, NODE_ENV: 'production', ...Object.fromEntries(NODE.filter((name) => process.env[name]).map((name) => [name, process.env[name]])) }, execArgv: ['--permission', '--allow-fs-read=*', '--allow-addons', '--no-warnings'], stdio: ['ignore', 'pipe', 'pipe', 'ipc'] });
  guarded(child);
  // Each process runs the same files again, so what they print is shown once.
  for (const name of ['stdout', 'stderr']) createInterface({ input: child[name] }).on('line', (line) => { if (mark && line.startsWith(mark)) starts(Number(line.slice(mark.length))); else if (!printed.has(line)) { printed.add(line); process[name].write(`${line}\n`); } });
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
    ['spacepress/server', 'const ask = () => { globalThis[Symbol.for("spacepress.request")] = true; }; export const headers = () => { ask(); return new Headers(); }, cookies = () => { ask(); return cookie; }; const cookie = ({ get: () => undefined, getAll: () => [], has: () => false });'],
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

const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);

/**
 * Draws the pages. Answers `drawings` by name: the islands of a page with their props, in their order and places, and
 * its address when one of them reads it (`Islands::settle` in PHP). `html` has one item for each island, or nothing for
 * one that waits for the browser. From the island `redraw` on, the browser draws again. `built` has the bundle's files.
 */
export async function drawPages({ server, root, env, islands, pages, sitemaps = [], built, unreadable, warn }) {
  const end = Date.now() + limit() * 1000;
  const problems = new Map();
  const say = (name, at, error, note = '') => { const key = `${name}#${error.message.split('\n')[0]}`; const item = problems.get(key) ?? { name, error, note, at: [] }; if (at) item.at.push(at); problems.set(key, item); };
  const why = new Map();
  const tell = (page, reason) => { if (page && !why.has(page)) why.set(page, reason); };

  // Every process loads the same files, and the server makes each of them once.
  const files = new Map();
  const answer = (name, url, importer) => {
    const key = JSON.stringify([name, url, importer]);
    if (!files.has(key)) files.set(key, server.environments.ssr.hot.handleInvoke({ type: 'custom', event: 'vite:invoke', data: { name, data: name === 'fetchModule' ? [url, importer ?? undefined, { cached: false, inlineSourceMap: false }] : [] } }).then((made) => made.error ? { error: plainError(made.error) } : made));
    return files.get(key);
  };
  const printed = new Set();
  const folder = mkdtempSync(path.join(tmpdir(), 'spacepress-draw-'));
  guarding().write(`/${folder}\n`);
  const mark = `sp-draws-${randomBytes(6).toString('hex')}:`;

  const flat = (roots) => roots.flatMap((one) => [one, ...flat(one.inside)]);
  const nameOf = (roots) => roots.map(({ island, props, hasChildren, inside }) => `${islands[island].namespace}\n${JSON.stringify(props)}\n${hasChildren ? 1 : 0}(${nameOf(inside)})`).join('');
  const view = ({ island, props, hasChildren, inside }) => { const { source, isDefault, exportName } = islands[island]; return { file: path.resolve(root, source), name: isDefault ? 'default' : exportName, props, hasChildren, inside: inside.map(view) }; };
  /** The files each set of islands needs, saved for its next process. */
  const known = new Map();
  const once = async ({ roots, path: at }, all, ready, together) => {
    const set = [...new Set(all.map(({ island }) => island))].sort((a, b) => a - b).join();
    const about = known.get(set) ?? known.set(set, { keys: new Map(), saved: 0, modules: undefined }).get(set);
    let timer;
    let n = 0;
    let slow = false;
    const child = startChild({ root, env, printed, mark, starts: (now) => { n = now; }, answers: { module: async (...asked) => { clearTimeout(timer); try { const made = await answer(...asked); about.keys.set(JSON.stringify(asked), made); return made; } finally { wait(); } } } });
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => { slow = true; child.stop(new Error(`it took longer than ${slowest()} seconds`)); }, slowest() * 1000); };
    wait();
    try { return await child.call('draw', { roots: roots.map(view), path: at, ready, modules: about.modules, mark, together }); } catch (error) { return { n, slow, error: plainError(error), used: ready }; } finally {
      clearTimeout(timer);
      child.stop();
      if (about.keys.size > about.saved) {
        about.saved = about.keys.size;
        about.modules = path.join(folder, `${digest(set)}-${about.saved}.json`);
        writeFileSync(about.modules, JSON.stringify([...about.keys]));
      }
    }
  };
  const slow = new Map();
  let left = 0;
  const limited = atMost(Math.min(8, availableParallelism()));
  const drawn = (page, all) => limited(async () => {
    if (Date.now() >= end) { left += 1; return { skipped: true }; }
    const stuck = all.find(({ island }) => (slow.get(island) ?? 0) >= TRIES);
    if (stuck) return { stuck: islands[stuck.island] };
    // Which parts they load shows only once they are drawn, and a part can load others. Another page's parts are no
    // hint: loading one could change what these show.
    let ready = [];
    for (let turn = 0; turn < 10; turn += 1) {
      const made = await once(page, all, ready);
      if (made.slow) slow.set(all[made.n].island, (slow.get(all[made.n].island) ?? 0) + 1);
      if (made.used.join('\n') !== ready.join('\n')) { ready = made.used; continue; }
      if (!made.waits) return made;
      if (made.error) return { ...made, parts: undefined };
      // Something showed its fallback before the ones after it were drawn. One tree would draw it last, so that has to
      // give the same HTML. Only the names from `useId` differ there.
      const { parts } = await once(page, all, ready, true);
      const same = (list) => JSON.stringify(list?.map(({ html }) => html?.replace(/^(<link rel="preload"[^>]*>)+/, '').replace(/([:_]R_?|«R)[0-9a-zA-Z_]*[:_»]?/g, 'R')));
      return same(parts) === same(made.parts) ? made : { n: 0, mixed: true, used: ready };
    }
    return { n: 0, error: { name: 'Error', message: 'the parts it loads never stay the same' }, read: true };
  });

  // Nothing about this machine is for visitors.
  const own = [...new Set([root, homedir(), env.HOME, env.USERPROFILE])].filter((dir) => dir?.length > 1);
  /** The HTML with the addresses the bundle gives its files, or nothing when it says where the build ran. */
  const clean = (html) => {
    // The browser runtime knows these parts by the digest: they are no error.
    const out = html.replace(/<!--\$!--><template\b(?! data-dgst)/g, '$& data-dgst="spacepress"').replace(/https:\/\/spacepress\.invalid(\/spacepress-islands\/[^\s"'<>?#&)]+)/g, (all, file) => built.has(file) ? file : all);
    let plain = out;
    try { plain += decodeURIComponent(out); } catch { /* it has a lone % */ }
    return /file:\/\/|spacepress\.invalid/i.test(plain) || own.some((dir) => plain.includes(dir) || plain.includes(dir.replaceAll('\\', '/'))) ? undefined : out;
  };

  /** Islands that a page has. One drawn alone, from the props in its source, may need what is around it there. */
  const met = new Set();
  const alone = [];
  const drawings = {};
  /** The first drawing of each page's islands. When none of them asked for the address, it is the same everywhere. */
  const firsts = new Map();
  /** Answers the links of these pages' HTML. */
  const drawAll = async (found) => {
    const made = await Promise.all(found.map(async (page) => {
      if (!page.whole) return { partial: true };
      const all = flat(page.roots);
      // One that starts later leaves the islands inside it to themselves until then.
      if (all.some(({ island, inside }) => inside.length && islands[island].loading && islands[island].loading !== 'eager')) return { later: true };
      const name = nameOf(page.roots);
      const first = firsts.get(name);
      if (!first) { const work = drawn(page, all); firsts.set(name, work); return { ...await work, all, name }; }
      const before = await first;
      if (before.parts && !before.read) return { again: true };
      const now = await drawn(page, all);
      return { ...now, read: now.read || before.read, all, name };
    }));
    const links = [];
    // In the order of the pages, so the same project gives the same build.
    for (const [i, page] of found.entries()) {
      const { partial, later, again, skipped, stuck, all, name, n, mixed, error, unloaded, parts, read } = made[i];
      if (partial) tell(page.page, 'a part of the page couldn\'t run during the build, and what it has could change what the others show');
      if (later) tell(page.page, 'one of them loads later and has others inside it');
      if (stuck) tell(`Pages with ${stuck.exportName} from ${stuck.source}`, `drawing it took longer than ${slowest()} seconds ${TRIES} times`);
      if (partial || later || again || skipped || stuck) continue;
      const island = islands[all[n]?.island];
      const more = all.length > 1 ? ', and neither are the ones around it and after it' : '';
      if (error && !page.page) alone.push({ at: all[n].island, error, unloaded });
      else if (error && unloaded && unreadable(error)) say(island.source, undefined, error, 'file');
      else if (error) say(`${island.source}: ${island.exportName}`, page.path, error, unloaded ? 'all' : more);
      if (mixed) tell(page.page, 'one of them waits for something, and the build can\'t tell whether that changes what another one shows');
      if (!parts?.some(({ html }) => html !== undefined)) continue;
      // Drawn without an address to say where it is.
      if (read && page.path === undefined) { tell(page.page, 'they read the address, which can be any'); continue; }
      const html = parts.map((part, at) => {
        if (part.html === undefined) return null;
        const shown = clean(part.html);
        if (shown === undefined) say(`${islands[all[at].island].source}: ${islands[all[at].island].exportName}`, page.path, new Error('its HTML has an address that only the build machine or the finished site knows'));
        return shown ?? null;
      });
      drawings[digest(read ? `${name}@${page.path}` : name)] = { html, ...parts.some((part) => part.redraw) ? { redraw: parts.findIndex((part) => part.redraw) } : {} };
      if (page.asks) tell(page.page, 'it reads cookies or headers. A visitor for whom that changes what a component is given gets none of them, since one can change what the others show');
      for (const text of html) for (const [, href] of (text ?? '').matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) links.push(href);
    }
    return links;
  };

  let runs;
  const skip = [];
  try {
    const seen = new Set();
    const fresh = (found) => found.filter((page) => { const id = `${page.whole}${nameOf(page.roots)}@${page.path}`; return !seen.has(id) && seen.add(id); });
    // Props written in the source, which the build's run of a page may not reach. A page from the Pages Router is one
    // such island and nothing else, and only a page like that gets this HTML.
    const written = islands.flatMap(({ ssrCases = [] }, island) => ssrCases.filter((one) => !one.hasChildren).map((one) => ({ roots: [{ island, props: one.props ?? {}, hasChildren: false, inside: [] }], whole: true })));
    const first = await drawAll(fresh(written));
    // One that never ends, or ends the process, is named, and the others run without it.
    for (let whole = false; !whole && skip.length < TRIES;) {
      let timer;
      let running = 'package.json';
      const stop = (error) => runs.stop(error);
      const wait = () => { clearTimeout(timer); timer = setTimeout(() => stop(new Error(`it took longer than ${slowest()} seconds`)), slowest() * 1000); };
      runs = startChild({ root, env, printed, answers: { module: async (...asked) => { clearTimeout(timer); try { return await answer(...asked); } finally { wait(); } }, runs: (file) => { running = file; wait(); } } });
      const ask = async (...about) => { wait(); try { return await runs.call(...about); } catch (error) { say(running, undefined, plainError(error), 'page'); skip.push(running); return undefined; } finally { clearTimeout(timer); } };
      const begun = await ask('pages', { islands: islands.map((island) => ({ source: island.source, name: island.isDefault ? 'default' : island.exportName })), pages, sitemaps, skip, end });
      let links = first;
      // Each page can link to more of them.
      for (whole = begun === true; whole;) {
        const got = await ask('more', links, end);
        if (!got) { whole = false; break; }
        for (const { island, file, at, error } of got.said) {
          if (file) say(file, at, error, 'page');
          else if (unreadable(error)) say(islands[island].source, undefined, error, 'file');
          else say(`${islands[island].source}: ${islands[island].exportName}`, undefined, error, 'all');
        }
        for (const { name, reason, last } of got.why) if (last || !why.has(name)) why.set(name, reason);
        left += got.left;
        for (const { roots } of got.found) for (const { island } of flat(roots)) met.add(island);
        links = await drawAll(fresh(got.found));
        first.push(...links);
        if (!got.found.length && !got.more) break;
      }
      runs.stop();
    }
    if (skip.length === TRIES) why.set('The pages after it', `${TRIES} of them ended the process that runs them`);
  } finally {
    runs?.stop();
    rmSync(folder, { recursive: true, force: true });
  }

  for (const { at, error, unloaded } of alone) if (!met.has(at)) { const file = unloaded && unreadable(error); say(file ? islands[at].source : `${islands[at].source}: ${islands[at].exportName}`, undefined, error, file ? 'file' : ''); }
  for (const { name, error, note, at } of problems.values()) {
    const reason = error.message.split('\n')[0];
    const where = [...new Set(at)];
    const on = where.length ? ` on ${where.slice(0, 3).join(', ')}${where.length > 3 ? ` and ${where.length - 3} more` : ''}` : '';
    warn(note === 'file' ? `${name} isn't in the HTML until its JavaScript runs, because Node.js can't load a file it imports: ${reason}`
      : note === 'page' ? `${name} can't run during the build${on} (${reason}), so its browser components may be missing from the page's first HTML.`
      : `${name} isn't in the page's first HTML${on}${note === 'all' ? ', and neither are the others there' : note}, because it can't be drawn during the build (${reason}). The browser draws it.`, note === 'file');
  }
  if (left) why.set(`${left} page address${left === 1 ? '' : 'es'}`, `the pages before them took ${limit()} seconds, the limit for a build (SP_DRAW_SECONDS)`);
  const reasons = new Map();
  for (const [name, reason] of why) reasons.set(reason, [...reasons.get(reason) ?? [], name]);
  for (const [reason, names] of reasons) warn(`${names.slice(0, 5).join(', ')}${names.length > 5 ? ` and ${names.length - 5} more` : ''}: some browser components aren't in the first HTML, because ${reason}. The browser draws them.`, false);
  return { drawings, failed: problems.size };
}
