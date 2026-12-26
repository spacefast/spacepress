// Server code moves under sp/components/ and compiles to PHP. Browser components it renders
// become React islands that receive their props as JSON.
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, posix } from 'node:path';
import { Edits, LOADS, attribute, effects, evaluate, isFunction, keyOf, line, parseModule, property, shake, source, tagName, unwrap, walk } from './ast.mjs';
import { asset, claim, claimRoute } from './claim.mjs';
import { FRAMEWORK, browserModule, place, renamed } from './client.mjs';
import { bundleFont } from './fonts.mjs';
import { bound, declared, liveNames, reachable, units, uses } from './scope.mjs';
import { Loads } from './load.mjs';
import { atLoad, environment, mayMatter } from './serverjs.mjs';
import { enumMembers } from './types.mjs';
import { GOOGLE, GOOGLE_SHIM, PAGES_SHIM } from './pages-shim.mjs';
import { mdxComponent } from './mdx.mjs';
import { native } from './native.mjs';
import { convertStyle } from './styles.mjs';
import { fontClasses, isScript, isImage, isStyle, manifestAt, relativeImport, slug } from './project.mjs';

/** Typed as any text, so comparing it with "development" still type-checks. */
const PRODUCTION = '("production" as string)';
/** Panels for developers, which TanStack's own build takes out of the site. */
const DEVTOOLS = /^@tanstack\/(react-devtools|react-router-devtools)$/;
/** Not the `InProd` ones, which are meant for visitors. */
const PANELS = new Set(['TanStackDevtools', 'TanStackRouterDevtools', 'TanStackRouterDevtoolsPanel']);
const TYPES = new Set(['ReactNode', 'ReactElement', 'PropsWithChildren']);
const WITH_CHILDREN = '\ntype PropsWithChildren<P = {}> = P & { children?: ReactNode };';
const IMAGE_DATA = '\ntype StaticImageData = { src: string; width: number; height: number };';
const IMAGE_PROPS = '\ntype ImageProps = { src: string; alt: string; width?: number; height?: number; sizes?: string; priority?: boolean; loading?: "lazy" | "eager"; className?: string };';
const IMAGE = new Set(['src', 'alt', 'width', 'height', 'sizes', 'priority', 'loading', 'decoding', 'className', 'id', 'style', 'key']);
const LINK = new Set(['href', 'className', 'id', 'title', 'rel', 'target', 'aria-current', 'aria-label', 'key']);
/** Next.js formats the path and fragment like Node, but encodes query values as URLSearchParams. */
function nextHref(url) {
  if (!url || Object.keys(url).some((key) => !['pathname', 'query', 'hash', 'search'].includes(key))) return;
  const { pathname = '', query = {}, hash = '', search = '' } = url;
  if (![pathname, hash, search].every((part) => typeof part === 'string') || !query || typeof query !== 'object' || Array.isArray(query)) return;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    for (const part of Array.isArray(value) ? value : [value]) {
      if (part != null && !['string', 'number', 'boolean'].includes(typeof part)) return;
      params.append(key, part == null ? '' : String(part));
    }
  }
  const queryString = search || params.toString();
  return pathname.replace(/\?/g, '%3F').replace(/#/g, '%23') +
    (queryString && !queryString.startsWith('?') ? '?' : '') + queryString.replace('#', '%23') +
    (hash && !hash.startsWith('#') ? '#' : '') + hash;
}
const FILL = 'position: "absolute", inset: 0, width: "100%", height: "100%"';
/** `getImageProps()` for server code. */
const IMAGE_HELPER = 'sp/components/image-props.ts';
const imagePropsSource = readFileSync(new URL('./files/image-props.ts', import.meta.url), 'utf8');
/** What robots.ts, sitemap.ts and manifest.ts return, and how it is sent. */
const METADATA_FILES = 'sp/components/metadata-files.ts';
const metadataSource = readFileSync(new URL('./files/metadata-files.ts', import.meta.url), 'utf8');
export function metadataFiles(plan, from) {
  plan.files.set(METADATA_FILES, metadataSource);
  return relativeImport(from, METADATA_FILES);
}
const pascal = (text) => text.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, _sep, char) => char.toUpperCase());

const nameOf = (part) => part.type === 'ImportDefaultSpecifier' ? 'default' : part.imported.name ?? part.imported.value;

export const serverPath = (file) => `sp/components/${file.replace(/^src\//, '').replace(/\.(jsx?|mjs|mts)$/, (ext) => ext.endsWith('x') ? '.tsx' : '.ts')}`;

/** Copies a stylesheet and the local files it names. Returns its new path. */
export function styleFile(plan, file) {
  if (plan.styles.has(file)) return plan.styles.get(file);
  const out = claim(plan, `sp/components/${file.replace(/^src\//, '').replace(/\.(scss|sass|less)$/, '.css')}`, file);
  plan.styles.set(file, out);
  const text = convertStyle(plan, file, out, posix.dirname(file));
  const from = posix.dirname(file);
  const to = posix.dirname(out);
  const move = (path) => {
    const target = posix.normalize(posix.join(from, path));
    if (!plan.project.has(target)) return path;
    return withDot(posix.relative(to, isStyle(target) ? styleFile(plan, target) : asset(plan, target)));
  };
  plan.files.set(out, text
    .replace(/(@import\s+|\bcomposes\s*:[^;{}]*?\sfrom\s+)(["'])(\.{1,2}\/[^"']+|[^"':./][^"':]*\.css)\2/g, (all, start, quote, path) => {
      const target = posix.normalize(posix.join(from, path));
      return plan.project.has(target) ? `${start}${quote}${move(path)}${quote}` : all;
    })
    .replace(/(@(?:config|plugin|source)\s+(?:not\s+)?)(["'])(\.{1,2}\/[^"']+)\2/g, (_, start, quote, path) => `${start}${quote}${posix.relative(to, posix.normalize(posix.join(from, path)))}${quote}`)
    .replace(/url\(\s*(["']?)(\.{1,2}\/[^"')?#]+)/g, (_, quote, path) => `url(${quote}${move(path)}`));
  plan.moved.add(file);
  return out;
}

/** The file and name a re-export leads to. */
export function origin(project, file, name, seen = new Set()) {
  if (seen.has(file) || !isScript(file)) return { file, name };
  seen.add(file);
  for (const { node, target } of project.module(file).imports) {
    if (node?.type !== 'ExportNamedDeclaration' || !target) continue;
    const found = node.specifiers.find((part) => (part.exported.name ?? part.exported.value) === name);
    if (found) return origin(project, target, found.local.name ?? found.local.value, seen);
  }
  return { file, name };
}

/** The island that renders `name` from `target` (a project file or a package). */
export function island(plan, target, name, { provider = false, error = false } = {}) {
  const key = `${target}#${name}#${provider}`;
  const found = plan.islands.get(key);
  if (found) return found;
  const local = plan.project.has(target) || target.startsWith('src/spacepress/');
  if (local && plan.project.has(target)) browserModule(plan, target);
  const base = pascal(name === 'default' ? posix.basename(target).replace(/\.\w+$/, '') : name);
  let id = `${base}Island`;
  for (let n = 2; [...plan.islands.values()].some((item) => item.id.toLowerCase() === id.toLowerCase()); n++) id = `${base}Island${n}`;
  const file = claim(plan, `sp/components/islands/${slug(id)}.tsx`, `island ${key}`);
  const from = local ? relativeImport(file, plan.project.has(target) ? place(plan, target) : target) + (plan.project.has(target) ? renamed(target, place(plan, target)) : '') : target;
  const shim = relativeImport(file, 'src/spacepress/browser.tsx');
  if (provider) plan.shim = true;
  const body = provider ? '<RouteData value={JSON.parse(json)}><Component /></RouteData>'
    : error ? '<Component {...JSON.parse(json)} reset={() => window.location.reload()} />' : '<Component {...JSON.parse(json)}>{children as Rendered}</Component>';
  const children = !provider && !error;
  plan.files.set(file, `"use client";\n${children ? 'import type { ReactNode as Rendered } from "react";\nimport type { ReactNode } from "spacepress/app";\n' : ''}import ${name === 'default' ? 'Component' : `{ ${name} as Component }`} from ${JSON.stringify(from)};\n${provider ? `import { RouteData } from ${JSON.stringify(shim)};\n` : ''}\nexport const islandRuntime = "react";\n\nexport function ${id}({ json${children ? ', children' : ''} }: { json: string${children ? '; children?: ReactNode' : ''} }) {\n  return ${body};\n}\n`);
  const result = { id, file, target, name };
  plan.islands.set(key, result);
  return result;
}

// These decide on the server who sees their children. In the browser the children are already sent.
const GATE = /(^|[@/-])(auth|authkit|auth0|clerk|kinde|stytch|logto|descope|supertokens|better-auth|permit|casl|launchdarkly)([/-]|\d|$)|^(@vercel\/)?flags(\/|$)|^next-auth|^@supabase\/auth/i;
/** Whether the file that a package's component comes from is marked for the browser, whichever file passes it on. */
function saysClient(require, name, part) { return marked(require, name, part) === true; }
/**
 * Whether a package's component is server markup, as in Next.js: nothing marks it for the browser. It is compiled to
 * PHP then, so visitors get what it draws and never what it was given. `plan.react` has the packages PHP can't run.
 */
function drawnHere({ project, react }, name, part) {
  return !react.has(name) && !packageRefusal(project, name, false, part) && !saysClient(createRequire(join(project.root, 'package.json')), name, part);
}
/** Whether a file starts with "use client", after comments and other directives. */
function directed(text) {
  for (let at = 0; ;) {
    const next = /\S/g;
    next.lastIndex = at;
    const start = next.exec(text)?.index;
    if (start === undefined) return false;
    if (text.startsWith('//', start) || (start === 0 && text.startsWith('#!'))) { at = text.indexOf('\n', start); if (at < 0) return false; continue; }
    if (text.startsWith('/*', start)) { at = text.indexOf('*/', start + 2) + 2; if (at < 2) return false; continue; }
    if (text[start] === ';') { at = start + 1; continue; }
    const quote = text[start];
    if (quote !== '"' && quote !== "'") return false;
    const end = text.indexOf(quote, start + 1);
    const says = end < 0 ? '' : text.slice(start + 1, end);
    if (says === 'use client') return true;
    if (!/^use [\w ]{1,40}$/.test(says)) return false;
    at = end + 1;
  }
}
/** Every file a package's name can mean: what `require` finds, and what Next.js picks for `import`. */
function builds(require, name) {
  const files = new Set();
  try { files.add(require.resolve(name)); } catch { /* Only for import. */ }
  const base = name.split('/').slice(0, name.startsWith('@') ? 2 : 1).join('/');
  const home = /^[./#]/.test(name) ? undefined : (require.resolve.paths(name) ?? []).map((dir) => join(dir, base)).find((dir) => existsSync(join(dir, 'package.json')));
  if (!home) return [...files];
  let own;
  try { own = manifestAt(home); } catch { return []; }
  const { exports: map, module } = own;
  const under = `.${name.slice(base.length)}`;
  const isFile = (path) => { try { return statSync(path).isFile(); } catch { return false; } };
  const add = (path) => { const found = ['', '.js', '.mjs', '.cjs', '/index.js', '/index.mjs'].map((end) => join(home, path + end)).find(isFile); if (found && /\.[cm]?jsx?$/.test(found)) files.add(realpathSync(found)); };
  if (!map) { if (under === '.' && typeof module === 'string') add(module); return [...files]; }
  const paths = typeof map === 'string' || Array.isArray(map) || !Object.keys(map).some((key) => key.startsWith('.')) ? { '.': map } : map;
  const fits = (key) => { const [head, tail] = key.split('*'); return key === under ? '' : tail !== undefined && under.startsWith(head) && under.endsWith(tail) && under.length >= key.length ? under.slice(head.length, under.length - tail.length) : undefined; };
  const key = paths[under] !== undefined ? under : Object.keys(paths).filter((one) => fits(one) !== undefined).sort((a, b) => b.length - a.length)[0];
  // Which one Next.js picks depends on its bundler and on where the page runs, so all of them count.
  const all = (value) => typeof value === 'string' ? [value] : value ? Object.entries(value).flatMap(([when, one]) => /^types/.test(when) ? [] : all(one)) : [];
  if (key) for (const path of all(paths[key])) add(path.replaceAll('*', fits(key)));
  return [...files];
}
/** The same, or undefined when no build has such a name. Every build has to agree. */
function marked(require, name, part, sure = true, depth = 0) {
  const answers = builds(require, name).map((file) => markedIn(file, name, part, sure, depth));
  return answers.length && answers.every((answer) => answer === answers[0]) ? answers[0] : false;
}
function markedIn(file, name, part, sure, depth) {
  const text = readFileSync(file, 'utf8');
  const client = directed(text);
  if (client && sure) return true;
  if (depth > 6 || !/\.[cm]?js$/.test(file) || text.length > 3e6) return false;
  const own = createRequire(file);
  const near = (from) => from.startsWith('.') || from === name || from.startsWith(`${name.split('/').slice(0, name.startsWith('@') ? 2 : 1).join('/')}/`);
  let found;
  try { found = passedOn(text, part); } catch { return false; }
  if (found.here) return client;
  if (found.from) return client || (near(found.from) && marked(own, found.from, found.local, true, depth + 1));
  // `export *`: the first file that has the name.
  for (const from of found.stars) if (near(from)) { const answer = marked(own, from, part, false, depth + 1); if (answer !== undefined) return client || answer; }
  return undefined;
}
const passes = new Map();
/** Where a package's file gets `part`: `from` another file, made `here`, or from one of `stars`. */
function passedOn(text, part) {
  const key = `${part}#${text}`;
  if (!passes.has(key)) passes.set(key, find());
  return passes.get(key);
  function find() {
    const there = (value) => value ?? { here: true };
    const { body } = parseModule(text, 'entry.js');
    const named = (node) => node?.name ?? node?.value;
    // What a name in this file holds, when that is a value from another file.
    const held = (raw, depth = 0) => {
      const node = unwrap(raw);
      if (!node || depth > 8) return undefined;
      const required = (item) => item?.type === 'CallExpression' && item.callee.name === 'require' && item.arguments[0]?.type === 'StringLiteral' ? item.arguments[0].value : undefined;
      if (required(node)) return { from: required(node), local: '*' };
      // `_interopRequireDefault(require("./card"))` and `__toESM(require("./card"))`
      if (node.type === 'CallExpression' && node.arguments.length && /interop|esm/i.test(node.callee.name ?? '')) return held(node.arguments[0], depth + 1);
      if (node.type === 'MemberExpression') { const on = held(node.object, depth + 1); const name = named(node.property); return on && (on.local === '*' ? { from: on.from, local: name } : name === 'default' ? on : undefined); }
      if (node.type !== 'Identifier') return undefined;
      for (const item of body) {
        if (item.type === 'ImportDeclaration') for (const one of item.specifiers) if (one.local.name === node.name) return { from: item.source.value, local: one.type === 'ImportDefaultSpecifier' ? 'default' : one.type === 'ImportNamespaceSpecifier' ? '*' : named(one.imported) };
        for (const one of (item.declaration ?? item).declarations ?? []) if (one.id.name === node.name) return held(one.init, depth + 1);
      }
      return undefined;
    };
    const gives = (fn) => fn?.body?.type === 'BlockStatement' ? fn.body.body.findLast((one) => one.type === 'ReturnStatement')?.argument : fn?.body;
    const stars = [];
    for (const item of body) {
      if (item.type === 'ExportDefaultDeclaration' && part === 'default') return there(held(item.declaration));
      if (item.type === 'ExportNamedDeclaration' && item.declaration && ((item.declaration.declarations ?? [item.declaration]).some((one) => one.id?.name === part))) return { here: true };
      if (item.type === 'ExportNamedDeclaration') for (const one of item.specifiers) if (named(one.exported) === part) return item.source ? { from: item.source.value, local: one.type === 'ExportNamespaceSpecifier' ? '*' : named(one.local) } : there(held(one.local));
      if (item.type === 'ExportAllDeclaration') stars.push(item.source.value);
    }
    // CommonJS: `exports.Card = …`, `Object.defineProperty(exports, "Card", { get })`, `module.exports = { Card }`.
    let found;
    let whole;
    walk({ type: 'Program', body }, (node) => {
      if (node.type === 'AssignmentExpression' && node.left.type === 'MemberExpression') {
        const { object, property: name } = node.left;
        const mine = object.name === 'exports' || (object.object?.name === 'module' && object.property.name === 'exports');
        if (mine && named(name) === part && node.right.type !== 'UnaryExpression') found = there(held(node.right));
        if (object.name === 'module' && name.name === 'exports') whole = node.right;
      }
      if (node.type === 'CallExpression' && node.callee.property?.name === 'defineProperty' && node.arguments[0]?.name === 'exports' && node.arguments[1]?.value === part) {
        const get = property(node.arguments[2], 'get');
        found = there(held(gives(get?.type === 'ObjectMethod' ? get : get?.value)));
      }
      // esbuild's `__export(all, { Card: () => card.Card })`
      if (node.type === 'CallExpression' && node.arguments[1]?.type === 'ObjectExpression' && /export/i.test(node.callee.name ?? '')) { const get = property(node.arguments[1], part); if (get) found = there(held(gives(get.value))); }
      // `Object.keys(card).forEach((name) => { exports[name] = card[name]; })`
      if (node.type === 'CallExpression' && node.callee.property?.name === 'forEach' && node.callee.object.callee?.property?.name === 'keys') { const all = held(node.callee.object.arguments[0]); let sends = false; walk(node, (one) => { if (one.name === 'exports') sends = true; }); if (all?.local === '*' && sends) stars.push(all.from); }
      if (node.type === 'CallExpression' && /export|star/i.test(node.callee.name ?? '')) { const all = node.arguments.map((one) => held(one)).find((one) => one?.local === '*'); if (all) stars.push(all.from); }
    });
    if (found) return found;
    if (whole?.type === 'ObjectExpression') { const own = property(whole, part); if (own) return there(held(own.value)); }
    else if (whole) { const all = held(whole); if (all?.local === '*') return { from: all.from, local: part }; if (part === 'default') return there(all); }
    return { stars };
  }
}
/** Why a package's component can't become an island, or undefined. `gate` when it wraps server content. */
function packageRefusal(project, name, gate, part) {
  if (GATE.test(name)) return 'decides who may see a page. Use `export const access` in the page or its layout instead';
  const parts = name.split('/');
  const manifest = manifestAt(join(project.root, 'node_modules', ...parts.slice(0, name.startsWith('@') ? 2 : 1)));
  if (JSON.stringify(manifest.exports ?? {}).includes('"react-server"')) return 'has its own server version, which an island would skip. Replace it, or wrap it in a "use client" component if it\'s safe in the browser';
  if (!gate) return undefined;
  if (saysClient(createRequire(join(project.root, 'package.json')), name, part)) return undefined;
  return 'may decide on the server whether its children are shown. Wrap it in a "use client" component if it doesn\'t';
}
export const reactPackage = (project, name) => {
  const parts = name.split('/');
  const home = join(project.root, 'node_modules', ...parts.slice(0, name.startsWith('@') ? 2 : 1));
  if (!existsSync(join(home, 'package.json'))) return false;
  const manifest = manifestAt(home);
  return Boolean(manifest.peerDependencies?.react ?? manifest.dependencies?.react);
};

/**
 * Rewrites one server module for the PHP compiler. `prepare(edits, module, api)` makes the changes
 * a route file needs first. `part` holds the only names server code takes from a file whose other code is for
 * React. Returns the output path.
 */
export function serverModule(plan, file, out = serverPath(file), prepare, part) {
  const { project } = plan;
  if (!prepare) {
    const before = plan.parts?.get(file);
    if (plan.server.has(file) && (!before || (part && [...part].every((name) => before.has(name))))) return plan.server.get(file);
    // Another file asks for more of it, or for all of it.
    if (part) { part = new Set([...before ?? [], ...part]); (plan.parts ??= new Map()).set(file, part); } else plan.parts?.delete(file);
    out = plan.server.get(file) ?? claim(plan, out, file);
    plan.server.set(file, out);
  } else claimRoute(plan, out, file);
  const module = project.module(file);
  const { text, program } = module;
  const edits = new Edits(text);
  const where = (node) => `${file}:${line(text, node.start)}`;
  const values = project.loads ??= new Loads(project);
  const block = (node, reason) => { if (reason !== LOADS || !values.of(file, node)) plan.block(where(node), reason); };
  // Rendering the whole component in the browser would also solve this one.
  const blockHere = (node, reason) => { plan.browserFixes.set(`${where(node)} ${reason}`, file); block(node, reason); };
  const app = new Set();
  const types = new Set();
  const head = [];
  const islands = new Map();
  const names = {};
  const dropped = new Set();
  plan.origins.set(out, file);
  plan.moved.add(file);
  if (plan.current) (plan.uses.get(out) ?? plan.uses.set(out, new Set()).get(out)).add(plan.current);
  if (module.action) block(program, 'this is a "use server" module. Move each function into a mutation() in sp/server.ts, with an access rule, and use it as the form\'s action');

  const api = { edits, module, app, types, head, where, block, names, dropped, render: (node) => edits.render(node.start, node.end), importLocal, out, used: null };
  function importLocal(target, names) { return relativeImport(out, serverModule(plan, target, undefined, undefined, names)); }

  prepare?.(edits, module, api);
  if (part) {
    const wanted = (statement, unit) => (statement.type === 'ExportDefaultDeclaration' && part.has('default')) || [...bound(unit.declaration ?? unit)].some((name) => part.has(name));
    const roots = program.body.flatMap((statement) => /^Import/.test(statement.type) || (/^Export/.test(statement.type) && !statement.declaration) ? [] : units(statement).filter((unit) => wanted(statement, unit)));
    // `typeof LIMIT` in a type needs the constant it names.
    for (const unit of [...reachable(program, roots).kept]) walk(unit, (node) => { const at = node.type === 'TSTypeQuery' && declared(program).get(node.exprName.name ?? node.exprName.left?.name); if (at && !at.specifier && !roots.includes(at.unit)) roots.push(at.unit); });
    api.used = shake(module, roots, edits, dropped, { refuse: block });
    api.kept = reachable(program, roots).kept;
  }
  // Reading on from a variable that isn't set throws, without a call.
  const reads = (name, unit) => unit.type === 'VariableDeclarator' && unit.init && !isFunction(unwrap(unit.init)) && !(name === file && dropped.has(unit)) && values.environment(name, unit.init);
  const loads = (name, own) => [...new Set([...effects(own, name === file ? api.except : undefined), ...atLoad(own).filter((unit) => unit !== api.except && !(api.except && unit.start >= api.except.start && unit.end <= api.except.end) && mayMatter(project, name, unit)), ...own.body.flatMap(units).filter((unit) => reads(name, unit))])].filter((unit) => !values.of(name, unit));
  for (const node of loads(file, program)) if (!dropped.has(node)) block(node, LOADS);
  plan.serverCode.set(file, new Set(api.kept ?? ['all']));
  // An import that goes away takes its file's own checks with it.
  const checks = (target, seen = new Set()) => {
    if (!target || !isScript(target) || seen.has(target) || plan.browser.has(target)) return;
    seen.add(target);
    const found = project.module(target);
    if (found.client || (plan.isomorphic && browserOnly(project, target))) return;
    for (const statement of loads(target, found.program)) plan.block(`${target}:${line(found.text, statement.start)}`, LOADS);
    for (const item of found.imports) if (!item.typeOnly) checks(item.target, seen);
  };
  for (const item of module.imports) if (!item.typeOnly && !item.dynamic) checks(item.target);
  walk(program, (node) => { if (node.type === 'BlockStatement' && node.directives?.some((item) => item.value.value === 'use server')) block(node, 'this function is a server action. Move it into a mutation() in sp/server.ts, with an access rule, and use it as the form\'s action'); });

  // An import nothing runs is a type, whether or not it says so.
  const live = liveNames(program, dropped);
  const typed = (name) => uses(program).found.some((use) => use.type && use.name === name && !dropped.has(use.part) && !dropped.has(use.statement));
  const later = lazy(module);
  for (const item of traced({ imports: [...module.imports.filter((one) => !later.some(({ source }) => source.node === one.dynamic && one.dynamic)), ...later.map(({ item }) => item)] })) {
    const { node, source: spec, target } = item;
    if (item.statement && dropped.has(item.statement)) continue;
    if (node?.type === 'ImportDeclaration' && !target && !FRAMEWORK.test(spec) && spec !== 'react' && node.specifiers.length && !node.specifiers.some((part) => live.has(part.local.name))) item.typeOnly = true;
    if (node && !target && /\.css$/.test(spec) && !dropped.has(node)) {
      // The compiler reads a package's `exports`. Bundlers also find the file itself.
      const path = join(project.root, 'node_modules', spec);
      const css = existsSync(path) ? readFileSync(path, 'utf8') : undefined;
      if (css !== undefined && !/url\((?!\s*["']?\s*(data:|https?:|#))|@import/.test(css)) {
        const spot = claim(plan, `sp/components/packages/${spec}`, `package ${spec}`);
        plan.files.set(spot, css);
        edits.replace(node.source.start, node.source.end, JSON.stringify(withDot(posix.relative(posix.dirname(out), spot))));
        continue;
      }
    }
    if (!node || dropped.has(node)) { if (item.dynamic) block(item.dynamic, 'PHP can\'t load a module at runtime. Import it at the top of the file'); continue; }
    const src = node.source;
    const specifiers = node.specifiers ?? [];
    if (target && isStyle(target)) {
      const spot = styleFile(plan, target);
      const path = JSON.stringify(withDot(posix.relative(posix.dirname(out), spot)));
      if (specifiers.length && !/\.module\.(css|scss|sass)$/.test(target)) edits.replace(node.start, node.end, `import ${path};`);
      else edits.replace(src.start, src.end, path);
      continue;
    }
    if (target && /\.mdx$/.test(target) && !item.typeOnly) {
      if (specifiers.some((part) => part.type !== 'ImportDefaultSpecifier')) block(node, 'only the content of an MDX file can be imported. Move its other exports to a .ts file');
      // `<Note components={…} />` changes the elements inside, which the converted file no longer reads.
      const local = specifiers[0]?.local.name;
      for (const use of uses(program).found) if (use.name === local && !use.type && !(/^JSX(Opening|Closing)Element$/.test(use.parent.type) && !use.parent.attributes?.length)) block(use.node, `render <${local} /> without props, straight in the markup. Its MDX file becomes fixed elements`);
      edits.replace(src.start, src.end, JSON.stringify(relativeImport(out, mdxComponent(plan, target))));
      continue;
    }
    if (target && /\.json$/.test(target) && !/\?/.test(spec)) {
      if (specifiers.some((part) => part.type !== 'ImportDefaultSpecifier') || node.type !== 'ImportDeclaration') { block(node, 'import this JSON file as one value: import data from "./data.json"'); continue; }
      const spot = claim(plan, `sp/components/${target.replace(/^src\//, '')}.ts`, target);
      plan.files.set(spot, `// The contents of ${target}.\nconst data = ${JSON.stringify(project.json(target), null, 2)};\nexport default data;\n`);
      edits.replace(node.start, node.end, `import ${specifiers.map((part) => part.local.name).join(', ')} from ${JSON.stringify(relativeImport(out, spot))};`);
      continue;
    }
    if (target && !isScript(target)) {
      const spot = asset(plan, target);
      edits.replace(src.start, src.end, JSON.stringify(withDot(posix.relative(posix.dirname(out), spot)) + (/\?raw$/.test(spec) ? '?raw' : plan.framework === 'Next.js' && isImage(target) ? '?meta' : '')));
      continue;
    }
    // A file without markup calls packages. It never draws their components.
    const interactive = !target && DEVTOOLS.test(spec) ? false : target ? project.module(target).client || (plan.isomorphic && browserOnly(project, target)) || plan.forced.has(target) : !item.typeOnly && !FRAMEWORK.test(spec) && spec !== 'react' && specifiers.length > 0 && module.jsx && reactPackage(project, spec);
    if (interactive && !item.typeOnly) {
      if (node.type !== 'ImportDeclaration') { block(node, 'a server module can\'t re-export browser components. Import them where they are used'); continue; }
      const kept = [];
      for (const specifier of specifiers) {
        const name = specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.type === 'ImportSpecifier' ? specifier.imported.name ?? specifier.imported.value : null;
        if (specifier.importKind === 'type' || !live.has(specifier.local.name)) continue;
        if (!name) { block(node, `import each browser component by name instead of "* as ${specifier.local.name}"`); continue; }
        if (!target && /^[A-Z]/.test(specifier.local.name) && plan.framework === 'Next.js' && holdsNothing(specifier.local.name) && drawnHere(plan, spec, name)) {
          (plan.renders.get(out) ?? plan.renders.set(out, new Set()).get(out)).add(spec);
          kept.push([specifier, name]);
        } else if (/^[A-Z]/.test(specifier.local.name)) islands.set(specifier.local.name, { target: target ?? spec, name });
        else kept.push([specifier, name]);
      }
      if (kept.length && target) block(node, `server code uses ${kept.map(([item]) => item.local.name).join(', ')} from a browser module. Move it to a file without "use client"`);
      // Its types are erased, so they come along without the browser's code.
      const types = target ? specifiers.filter((part) => part.type !== 'ImportNamespaceSpecifier' && !live.has(part.local.name) && typed(part.local.name)) : [];
      const from = types.length ? importLocal(target, new Set(types.map(nameOf))) : undefined;
      if (types.length) head.push(`import type { ${types.map((part) => `${nameOf(part)} as ${part.local.name}`).join(', ')} } from ${JSON.stringify(from)};`);
      const names = kept.map(([item, name]) => name === item.local.name ? name : `${name} as ${item.local.name}`);
      // One import that became several: each writes its own line, and the first takes the place of the old one.
      if (item.first === false) edits.insert(node.end, () => `\n${islandImports(node)}`);
      else edits.replace(node.start, node.end, () => [...(names.length && !target ? [`import { ${names.join(', ')} } from ${JSON.stringify(spec)};`] : []), islandImports(node)].filter(Boolean).join('\n'));
      continue;
    }
    if (target) {
      const other = project.module(target);
      const mixed = (other.client || other.interactive) && specifiers.length > 0 && specifiers.every((part) => part.type !== 'ImportNamespaceSpecifier') && node.type === 'ImportDeclaration';
      if (!mixed || item.statement) {
        edits.replace(src.start, src.end, JSON.stringify(importLocal(target)));
        if (item.statement) edits.replace(node.start, node.end, () => `import ${clause(specifiers[0])} from ${edits.render(src.start, src.end)};`);
        continue;
      }
      // Only what this file uses of it counts. The rest may be hooks.
      const taken = specifiers.filter((part) => live.has(part.local.name) || typed(part.local.name));
      const from = JSON.stringify(importLocal(target, new Set(taken.map(nameOf))));
      const names = (list) => list.map((part) => nameOf(part) === part.local.name ? part.local.name : `${nameOf(part)} as ${part.local.name}`).join(', ');
      const [values, types] = [taken.filter((part) => live.has(part.local.name)), taken.filter((part) => !live.has(part.local.name))];
      edits.replace(node.start, node.end, [values.length ? `import { ${names(values)} } from ${from};` : '', types.length ? `import type { ${names(types)} } from ${from};` : ''].filter(Boolean).join('\n'));
      continue;
    }
    if (item.statement) { edits.replace(node.start, node.end, `import ${clause(specifiers[0])} from ${JSON.stringify(spec)};`); continue; }
    if (DEVTOOLS.test(spec)) {
      if (item.typeOnly) { edits.remove(node); continue; }
      const odd = specifiers.find((part) => part.importKind !== 'type' && !PANELS.has(part.imported?.name) || uses(program).found.some((use) => use.name === part.local.name && !use.type && !/^JSX(Opening|Closing)Element$/.test(use.parent.type)));
      if (odd) { block(node, `${odd.imported?.name ?? `* as ${odd.local.name}`} from ${spec} can only be left out when it is one of the usual developer panels, drawn straight in the markup. Remove it, or render it in a "use client" component`); edits.remove(node); continue; }
      for (const part of specifiers) (names.empty ??= new Set()).add(part.local.name);
      plan.note(where(node), `${specifiers.map((part) => part.local.name).join(', ')} left out: this panel is for developing with TanStack's own tools, which no longer run`);
      edits.remove(node);
      continue;
    }
    if (spec === 'react') { reactImport(node, specifiers); continue; }
    if (spec === 'next/script' || GOOGLE[spec]) {
      for (const specifier of specifiers) {
        const name = specifier.type === 'ImportDefaultSpecifier' ? 'Script' : specifier.imported.name;
        if (spec !== 'next/script' && !GOOGLE[spec][name]) { block(node, `${name} from ${spec} has no automatic SpacePress equivalent`); continue; }
        islands.set(specifier.local.name, { target: spec === 'next/script' ? PAGES_SHIM : GOOGLE_SHIM, name });
      }
      plan.shim = true;
      if (spec === 'next/script') plan.pagesShim = true; else plan.googleShim = true;
      edits.replace(node.start, node.end, () => islandImports(node));
      continue;
    }
    if (!FRAMEWORK.test(spec)) continue;
    frameworkImport(node, spec, specifiers, item.typeOnly);
  }
  /**
   * `const Card = dynamic(() => import("./card"))` waits for the file, and a page made in PHP has it already. So each is
   * read as a plain import. A loading state is never shown.
   */
  function lazy({ imports, program: { body } }) {
    const local = imports.find((item) => item.source === 'next/dynamic' && !item.typeOnly)?.node?.specifiers?.find((part) => part.type === 'ImportDefaultSpecifier')?.local.name;
    if (!local) return [];
    return body.flatMap((statement) => {
      const [one, ...more] = (statement.type === 'VariableDeclaration' && statement.kind === 'const' && statement.declarations) || [];
      const call = unwrap(one?.init);
      if (more.length || one?.id.type !== 'Identifier' || call?.type !== 'CallExpression' || call.callee.name !== local) return [];
      const [first, options] = call.arguments.map(unwrap);
      const from = first?.type === 'ObjectExpression' ? unwrap(property(first, 'loader')?.value) : first;
      const ssr = property(first?.type === 'ObjectExpression' ? first : options, 'ssr');
      if (ssr && evaluate(ssr.value, project.scopeAt(file, ssr.value)) !== true) { block(statement, 'a component that only runs in the browser has to be loaded from a "use client" file, in Next.js too. Move this line there'); return []; }
      const { at, name } = isFunction(from) && !from.params.length ? loaded(unwrap(from.body)) : {};
      const item = at && imports.find((one) => one.dynamic === at);
      if (!item || !name) return [];
      const specifier = name === 'default' ? { type: 'ImportDefaultSpecifier', local: one.id } : { type: 'ImportSpecifier', local: one.id, imported: { name } };
      return [{ source: { node: at }, item: { ...item, dynamic: undefined, statement, names: [name], node: { type: 'ImportDeclaration', start: statement.start, end: statement.end, source: at, specifiers: [specifier] } } }];
    });
  }
  /** `import("./tabs")` or `import("./tabs").then((mod) => mod.Tab)`: where, and the name taken from it. */
  function loaded(node) {
    if (node?.type === 'ImportExpression' || (node?.type === 'CallExpression' && node.callee.type === 'Import')) return { at: node.source ?? node.arguments[0], name: 'default' };
    if (node?.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.property.name !== 'then') return {};
    const { at } = loaded(unwrap(node.callee.object));
    const pick = unwrap(node.arguments[0]);
    const body = isFunction(pick) ? unwrap(pick.body) : undefined;
    const from = body?.type === 'ObjectExpression' && body.properties.length === 1 ? unwrap(property(body, 'default')?.value) : body;
    return from?.type === 'MemberExpression' && !from.computed && from.object.name && from.object.name === pick.params[0]?.name ? { at, name: from.property.name } : {};
  }
  function clause(specifier) { return specifier.type === 'ImportDefaultSpecifier' ? specifier.local.name : `{ ${specifier.imported.name === specifier.local.name ? '' : `${specifier.imported.name} as `}${specifier.local.name} }`; }
  /** An index file that only passes browser components on is skipped: each import names the real file. */
  function traced({ imports }) {
    return imports.flatMap((item) => {
      if (item.node?.type !== 'ImportDeclaration' || item.typeOnly || !item.target || !isScript(item.target)) return [item];
      const found = item.node.specifiers.map((specifier) => ({ specifier, at: origin(project, item.target, specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.imported?.name) }));
      if (!found.some(({ at }) => at.file !== item.target && project.module(at.file).client)) return [item];
      if (found.some(({ at }) => at.file === item.target || !project.module(at.file).client)) return [item];
      return found.map(({ specifier, at }, i) => ({ ...item, target: at.file, first: found.length > 1 ? i === 0 : undefined, node: { ...item.node, specifiers: [at.name === 'default' ? { type: 'ImportDefaultSpecifier', local: specifier.local } : { type: 'ImportSpecifier', local: specifier.local, imported: { name: at.name } }] } }));
    });
  }
  const imported = new Set();
  function islandImports(node) {
    return (node.specifiers ?? []).filter((specifier) => islands.has(specifier.local.name) && islands.get(specifier.local.name).used !== false).map((specifier) => {
      const { target, name } = islands.get(specifier.local.name);
      const made = island(plan, target, name);
      if (imported.has(made.id)) return '';
      imported.add(made.id);
      return `import { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};`;
    }).join('\n');
  }

  function reactImport(node, specifiers) {
    for (const specifier of specifiers) {
      const name = specifier.type === 'ImportSpecifier' ? specifier.imported.name : '*';
      if (name === 'PropsWithChildren') withChildren();
      else if (TYPES.has(name)) types.add(name);
      else if (name === '*') names.React = specifier.local.name;
      else if (['Suspense', 'Fragment', 'StrictMode', 'ViewTransition', 'cache'].includes(name)) names[name] = specifier.local.name;
      else if (api.used && !api.used.has(specifier.local.name)) continue;
      else blockHere(node, `${name} from React has no server equivalent. Move the code that uses it to a "use client" component`);
    }
    edits.remove(node);
  }

  /** SpacePress has no PropsWithChildren of its own. */
  function withChildren() { types.add('ReactNode'); if (!head.includes(WITH_CHILDREN)) head.push(WITH_CHILDREN); }
  /** Whether every use of ScriptOnce became a script in the metadata. */
  function onceMoved() { const found = uses(program).found.filter((use) => api.once.names.has(use.name) && !use.type); return found.every((use) => /^JSX(Opening|Closing)Element$/.test(use.parent.type)) && found.filter((use) => use.parent.type === 'JSXOpeningElement').length === api.once.scripts.length; }
  function frameworkImport(node, spec, specifiers, typeOnly) {
    edits.remove(node);
    // Next.js's own types for the head have the same fields here.
    if (spec === 'next') for (const { imported, local } of specifiers) if (/^(Metadata|Viewport)$/.test(imported?.name)) types.add(imported.name === local.name ? local.name : `${imported.name} as ${local.name}`); else if (imported?.name === 'MetadataRoute') names.MetadataRoute = local.name;
    if (typeOnly || spec === 'next' || spec === 'server-only') return;
    for (const specifier of specifiers) {
      // A type, so it never counts as used by code that runs.
      if (spec === 'next/image' && specifier.imported?.name === 'StaticImageData') { head.push(IMAGE_DATA.replace('StaticImageData', specifier.local.name)); continue; }
      if (spec === 'next/image' && specifier.imported?.name === 'getImageProps') {
        plan.files.set(IMAGE_HELPER, imagePropsSource);
        head.push(`import { getImageProps${specifier.local.name === 'getImageProps' ? '' : ` as ${specifier.local.name}`} } from ${JSON.stringify(relativeImport(out, IMAGE_HELPER))};`);
        continue;
      }
      if (spec === 'next/image' && specifier.imported?.name === 'ImageProps') { head.push(IMAGE_PROPS.replace('ImageProps', specifier.local.name)); continue; }
      if (api.used && !api.used.has(specifier.local.name)) continue;
      const name = specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.imported?.name;
      const local = specifier.local.name;
      const known = { 'next/link:default': 'NextLink', 'next/image:default': 'NextImage', '@tanstack/react-router:Link': 'RouterLink', '@tanstack/react-router:Outlet': 'Outlet', 'next/server:NextResponse': 'NextResponse', 'next/server:NextRequest': 'NextRequest', 'next/dynamic:default': 'dynamic' }[`${spec}:${name}`];
      if (specifier.importKind === 'type') continue;
      if (known) names[known] = local;
      // The same two functions. What sets a cookie or reads one as a whole is refused by the compiler.
      else if (spec === 'next/headers' && ['headers', 'cookies'].includes(name)) { (names.request ??= new Set()).add(local); head.push(`import { ${name === local ? name : `${name} as ${local}`} } from "spacepress/server";`); }
      else if (['next/navigation:notFound', 'next/navigation:redirect', 'next/navigation:permanentRedirect', '@tanstack/react-router:notFound', '@tanstack/react-router:redirect'].includes(`${spec}:${name}`)) names[name] = local;
      else if (/^next\/font\/(google|local)$/.test(spec) || /^geist\/font/.test(spec)) (names.fonts ??= new Map()).set(local, spec.startsWith('geist') ? { geist: local } : { family: name === 'default' ? null : name.replaceAll('_', ' ') });
      else if (['HeadContent', 'Scripts', 'ScrollRestoration', 'TanStackRouterDevtools', 'TanStackRouterDevtoolsPanel'].includes(name)) (names.empty ??= new Set()).add(local);
      else if (api.once?.names.has(local) && onceMoved()) continue;
      else if (['createFileRoute', 'createRootRoute', 'createRootRouteWithContext', 'createServerFn'].includes(name)) names[name] = local;
      else block(node, `${name ?? spec} from ${spec} has no automatic SpacePress equivalent${spec === 'next/headers' ? '. Visitors see published content only, and drafts are previewed in WordPress' : ''}`);
    }
  }

  const known = (node) => node ? evaluate(node, project.scopeAt(file, node, true)) : undefined;
  const literal = (node) => node?.type === 'StringLiteral' ? node.value : node?.type === 'JSXExpressionContainer' ? known(node.expression) : undefined;
  const value = (node) => !node ? 'true' : node.type === 'StringLiteral' ? JSON.stringify(node.value) : node.expression.type === 'JSXEmptyExpression' ? 'undefined' : node.expression.type === 'SequenceExpression' ? `(${edits.render(node.expression.start, node.expression.end)})` : edits.render(node.expression.start, node.expression.end);

  function renameTag(element, to) {
    edits.replace(element.openingElement.name.start, element.openingElement.name.end, to);
    if (element.closingElement) edits.replace(element.closingElement.name.start, element.closingElement.name.end, to);
  }
  /** Whether every use of a component is a plain tag with no elements in it. One that has some may be deciding who sees them. */
  function holdsNothing(local) {
    if (uses(program).found.some((use) => use.name === local && !use.type && !/^JSX(Opening|Closing)Element$/.test(use.parent.type))) return false;
    let nothing = true;
    walk(program, (node) => {
      if (node.type !== 'JSXElement' || tagName(node) !== local) return;
      if (node.children.some((child) => child.type !== 'JSXText' || child.value.trim()) || node.openingElement.attributes.some((item) => item.name?.name === 'children' || notJson(item.argument ?? item.value ?? item) === 'an element')) nothing = false;
    });
    return nothing;
  }
  /** What a prop's value holds that JSON can't carry. Follows names declared in this file. */
  function notJson(root, seen = new Set()) {
    let found;
    walk(root, (node, [parent]) => {
      if (found || (parent?.type === 'CallExpression' && parent.arguments.includes(node))) return false;
      if (/^JSX(Element|Fragment)$/.test(node.type)) found = 'an element';
      else if (node.type === 'ObjectMethod' || isFunction(node)) found = 'a function';
      else if (node.type === 'Identifier' && !seen.has(node.name) && !(parent?.type === 'MemberExpression' && (parent.property === node ? !parent.computed : true)) && !(parent?.type === 'CallExpression' && parent.callee === node) && !(parent?.type === 'ObjectProperty' && parent.key === node && !parent.shorthand)) {
        seen.add(node.name);
        for (const value of written(node.name, root)) found ??= isFunction(value) ? 'a function' : notJson(value, seen);
      }
    });
    return found;
  }
  /** What a name holds near `at`: declared in the same top-level function, or at module level. */
  function written(name, at) {
    const values = [];
    const near = program.body.find((item) => item.start <= at.start && item.end >= at.end);
    for (const statement of program.body) walk(statement, (node, ancestors) => {
      if (statement !== near && ancestors.some(isFunction)) return false;
      if (node.type === 'VariableDeclarator' && node.id.name === name && node.init) values.push(unwrap(node.init));
      if (node.type === 'FunctionDeclaration' && node.id?.name === name) values.push(node);
    });
    return values;
  }

  /** Whether a prop's value is there in the tag or already public, with no name in it that could stand for more. */
  function spelled(root) { let whole = true; walk(root, (node, [parent]) => { if (/^(process\.env\.NEXT_PUBLIC_|import\.meta\.env\.VITE_)\w+$/.test(text.slice(node.start, node.end))) return false; if (node.type === 'Identifier' && node.name !== 'undefined' && !(parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand)) whole = false; return undefined; }); return whole; }
  /** Whether this use shows data from the request, in props the compiler can type. */
  function plain(element) {
    const { attributes } = element.openingElement;
    if (element.children.some((child) => child.type !== 'JSXText' || child.value.trim())) return false;
    return attributes.every((item) => item.type === 'JSXAttribute' && !notJson(item.value ?? item)) && attributes.some((item) => item.name.name !== 'key' && item.value && literal(item.value) === undefined);
  }
  function renderIsland(element, { target, name }) {
    const compiled = project.has(target) && plain(element) && native(plan, target, name, styleFile);
    if (compiled) {
      renameTag(element, compiled.id);
      (plan.renders.get(out) ?? plan.renders.set(out, new Set()).get(out)).add(target);
      if (!imported.has(compiled.id)) { imported.add(compiled.id); head.push(`import { ${compiled.id} } from ${JSON.stringify(relativeImport(out, compiled.file))};`); }
      return compiled.id;
    }
    const made = island(plan, target, name);
    if (!project.has(target) && !target.startsWith('src/spacepress/')) {
      const why = packageRefusal(project, target, element.children.some((child) => child.type !== 'JSXText' || child.value.trim()), name);
      if (why) block(element, `<${tagName(element)}> from ${target} ${why}`);
      // Next.js ran it on the server, so visitors never saw what it was given.
      else if (!saysClient(createRequire(join(project.root, 'package.json')), target, name)) {
        const seen = element.openingElement.attributes.filter((item) => item.type === 'JSXSpreadAttribute' || (item.value && item.name.name !== 'key' && !spelled(item.value))).map((item) => item.name?.name ?? '...');
        if (seen.length) block(element, `<${tagName(element)}> from ${target} ran on the server, and an island would send all of its ${seen.join(', ')} to the visitor. Render it in a "use client" component, and pass that only what it shows`);
      }
    }
    const attributes = element.openingElement.attributes;
    const statics = {};
    let fixed = true;
    let keyText = '';
    const parts = [];
    for (const item of attributes) {
      if (item.type === 'JSXSpreadAttribute') { fixed = false; parts.push(() => `...${edits.render(item.argument.start, item.argument.end)}`); continue; }
      const attr = item.name.name;
      if (attr === 'key') { keyText = ` ${edits.render(item.start, item.end)}`; continue; }
      const expression = unwrap(item.value?.expression);
      const lost = expression && notJson(expression);
      if (lost) blockHere(item, `<${tagName(element)}> gets ${lost} as \`${attr}\`. An island's props are JSON: build it inside the browser component`);
      const now = item.value ? literal(item.value) : true;
      if (now === undefined) fixed = false; else statics[attr] = now;
      parts.push(() => `${JSON.stringify(attr)}: ${value(item.value)}`);
    }
    const kids = element.children.some((child) => child.type !== 'JSXText' || child.value.trim());
    if (kids && element.children.some((child) => isFunction(unwrap(child.expression)))) blockHere(element, `<${tagName(element)}> takes a function as its children. Build it inside the browser component`);
    // Written last, so changes inside each prop are in it.
    const json = () => fixed ? `{${source(JSON.stringify(statics))}}` : `{JSON.stringify({ ${parts.map((part) => part()).join(', ')} })}`;
    if (!fixed) plan.unrendered.add(made.id);
    edits.replace(element.start, element.end, () => `<${made.id}${keyText} json=${json()}${kids ? `>${element.children.map((child) => edits.render(child.start, child.end)).join('')}</${made.id}>` : ' />'}`);
    return made.id;
  }

  function link(element, router) {
    const attributes = element.openingElement.attributes;
    const get = (name) => attribute(element, name);
    let href, address;
    if (router) {
      const to = get('to') ?? get('href');
      const path = to && literal(to.value);
      if (typeof path !== 'string') { block(element, 'this link\'s `to` isn\'t a fixed route. Write the URL with href'); return; }
      if (get('hash')) { block(element, 'write this link\'s hash into its URL with href'); return; }
      const params = unwrap(get('params')?.value?.expression);
      let ok = true;
      const parts = path.split('/').map((part) => {
        if (!part.startsWith('$')) return part;
        const found = property(params?.type === 'ObjectExpression' ? params : undefined, part.slice(1) || '_splat');
        if (!found) { ok = false; return part; }
        return `\${${edits.render(found.value.start, found.value.end)}}`;
      });
      if (!ok || get('search')) { block(element, 'write this link\'s params and search into its href'); return; }
      href = parts.some((part) => part.includes('${')) ? `{\`${parts.join('/')}\`}` : JSON.stringify(path || '/');
    } else {
      const item = get('href');
      const expression = unwrap(item?.value?.expression);
      if (!item?.value) { block(element, 'write this link\'s href as a string'); return; }
      const url = known(expression);
      if (expression?.type === 'ObjectExpression' || (url && typeof url === 'object')) {
        address = nextHref(url);
        if (!address) { block(element, 'write this link\'s href as a string or a fixed object with pathname, query, search and hash'); return; }
        href = `{${JSON.stringify(address)}}`;
      } else href = item.value.type === 'StringLiteral' ? edits.render(item.value.start, item.value.end) : `{${value(item.value)}}`;
    }
    const ignored = new Set(['href', 'to', 'params', 'prefetch', 'replace', 'scroll', 'shallow', 'passHref', 'legacyBehavior', 'preload', 'resetScroll', 'activeProps', 'inactiveProps', 'activeOptions', 'hash']);
    const rest = attributes.filter((item) => !ignored.has(item.name?.name));
    const active = unwrap(get('activeProps')?.value?.expression);
    const activeClass = active && known(active)?.className;
    if (get('activeProps') && !activeClass) block(element, 'only a fixed className is supported in activeProps');
    const fixed = /^["']/.test(href) ? (router ? JSON.parse(href) : get('href').value.value) : undefined;
    const target = address ?? fixed;
    const asset = !router && target?.startsWith('/') && project.has('public' + target.split(/[?#]/)[0]);
    const plain = activeClass || asset || rest.some((item) => !LINK.has(item.name?.name));
    const extra = activeClass ? ` data-active-class=${JSON.stringify(activeClass)}${known(property(unwrap(get('activeOptions')?.value?.expression), 'exact')?.value) ? ' data-active-exact=""' : ''}` : '';
    if (activeClass) plan.activeLinks = true;
    if (!plain) app.add('Link');
    // The generated route map types `href`. A URL built at runtime can't be checked against it.
    let typed = href;
    if (!plain && !address && !(fixed !== undefined && plan.serves(fixed))) {
      const expression = href.slice(1, -1);
      const value = fixed !== undefined ? JSON.stringify(fixed) : /^`[^`]*`$/.test(expression) ? expression : `(${expression})`;
      typed = `{${value} as "/"}`;
    }
    const tag = plain ? 'a' : 'Link';
    const opening = element.openingElement;
    edits.replace(opening.start, opening.end, () => `<${tag} href=${typed}${extra}${rest.map((item) => ` ${edits.render(item.start, item.end)}`).join('')}${opening.selfClosing ? ' /' : ''}>`);
    if (element.closingElement) edits.replace(element.closingElement.name.start, element.closingElement.name.end, tag);
  }

  function image(element) {
    // SpacePress's Image reads each prop at build time. With a spread, a plain <img> keeps the same picture.
    if (element.openingElement.attributes.some((item) => item.type === 'JSXSpreadAttribute')) {
      renameTag(element, 'img');
      for (const item of element.openingElement.attributes) if (['priority', 'preload', 'quality', 'placeholder', 'blurDataURL', 'unoptimized', 'loader', 'fill'].includes(item.name?.name)) edits.replace(item.start, item.end, '');
      // An imported image is an object, and <img> takes its address.
      const src = attribute(element, 'src');
      const from = unwrap(src?.value?.expression);
      if (from?.type === 'Identifier' && module.imports.some((item) => item.target && isImage(item.target) && item.node?.specifiers?.some((part) => part.local.name === from.name))) {
        const has = (name) => attribute(element, name);
        edits.replace(src.start, src.end, `src={${from.name}.src}${has('width') || has('height') || has('fill') ? '' : ` width={${from.name}.width} height={${from.name}.height}`}`);
      }
      plan.note(where(element), 'became a plain <img>, because its props are spread. SpacePress no longer resizes it');
      return;
    }
    app.add('Image');
    renameTag(element, 'Image');
    for (const item of element.openingElement.attributes) {
      const name = item.name?.name;
      if (name === 'preload') edits.replace(item.name.start, item.name.end, 'priority');
      else if (name === 'fill') {
        const own = attribute(element, 'style');
        const object = unwrap(own?.value?.expression);
        edits.replace(item.start, item.end, own ? '' : `style={{ ${FILL} }}`);
        if (object?.type === 'ObjectExpression') edits.insert(object.start + 1, ` ${FILL},`);
        else if (own) block(own, 'write this image\'s style as an object, so `fill` can join it');
      }
      else if (name && !IMAGE.has(name)) edits.replace(item.start, item.end, '');
    }
  }

  // What depends on the site or the moment is made in PHP, once per request.
  for (const statement of program.body) for (const unit of dropped.has(statement) ? [] : units(statement)) {
    const init = unit.init ?? (unit.type === 'ExportDefaultDeclaration' ? unit.declaration : undefined);
    if (dropped.has(unit) || (api.except && unit.start >= api.except.start && unit.end <= api.except.end) || values.of(file, unit)?.at !== 'site' || edits.list.some((edit) => edit.start <= init.start && edit.end >= init.end)) continue;
    app.add('perRequest');
    edits.replace(init.start, init.end, () => `perRequest(() => (${edits.render(init.start, init.end)}))`);
  }
  // A component whose every use compiles to PHP needs no React import.
  for (const [local, item] of islands) {
    const uses = [];
    walk(program, (node) => { if (node.type === 'JSXElement' && tagName(node) === local) uses.push(node); });
    if (uses.length && project.has(item.target) && uses.every(plain) && native(plan, item.target, item.name, styleFile)) item.used = false;
  }
  const waited = new Set(later.map(({ item }) => item.statement));
  walk(program, (node, ancestors) => {
    const [parent] = ancestors;
    if (dropped.has(node) || waited.has(node)) return false;
    // An enum is an object with a type of the same name. PHP code gets both, written out.
    if (node.type === 'TSEnumDeclaration') { enumeration(node, /^Export/.test(parent?.type ?? '')); return false; }
    environment(node, text, edits, block, PRODUCTION);
    // They answer right away here, and Next.js gives a promise.
    if (node.type === 'AwaitExpression' && unwrap(node.argument).type === 'CallExpression' && names.request?.has(unwrap(node.argument).callee.name)) edits.replace(node.start, node.argument.start, '');
    // `new Array(8).fill(item)`: the compiler builds lists with Array.from.
    if (node.type === 'CallExpression' && node.callee.property?.name === 'fill' && node.arguments.length === 1 && /^(New|Call)Expression$/.test(node.callee.object?.type ?? '') && node.callee.object.callee.name === 'Array' && node.callee.object.arguments.length === 1) {
      const [length] = node.callee.object.arguments;
      edits.replace(node.start, node.end, () => `Array.from({ length: ${edits.render(length.start, length.end)} }, () => (${edits.render(node.arguments[0].start, node.arguments[0].end)}))`);
      return;
    }
    if (node.type === 'JSXElement') {
      const tag = tagName(node);
      const element = node.openingElement;
      if (islands.has(tag)) { renderIsland(node, islands.get(tag)); return; }
      if (/\./.test(tag) && islands.has(tag.split('.')[0])) block(node, `<${tag}> is a part of ${tag.split('.')[0]}, which runs in the browser. Render it in a "use client" component, or import the part by its own name`);
      if (names.empty?.has(tag)) { edits.replace(node.start, node.end, parent?.type === 'JSXElement' || parent?.type === 'JSXFragment' ? '' : 'null'); return false; }
      if ([names.Suspense, names.Fragment, names.StrictMode, names.ViewTransition, names.React && `${names.React}.Suspense`, names.React && `${names.React}.Fragment`].includes(tag) && !attribute(node, 'key')) {
        edits.replace(element.start, element.end, '<>');
        if (node.closingElement) edits.replace(node.closingElement.start, node.closingElement.end, '</>');
        return;
      }
      if (tag === 'style' && node.children.length) {
        const css = node.children.map((child) => child.type === 'JSXText' ? child.value : child.type === 'JSXExpressionContainer' ? known(child.expression) : undefined);
        if (css.every((part) => typeof part === 'string') && !element.attributes.some((item) => !['type', 'jsx', 'global'].includes(item.name?.name))) {
          const spot = claim(plan, out.replace(/\.tsx?$/, '.css'), `style ${file} ${node.start}`);
          const scoped = attribute(node, 'jsx') && !attribute(node, 'global');
          if (scoped) block(node, '<style jsx> in a server component needs "use client". Move the rules to a CSS module');
          plan.files.set(spot, `${css.join('').trim()}\n`);
          head.push(`import ${JSON.stringify(withDot(posix.relative(posix.dirname(out), spot)))};`);
          edits.replace(node.start, node.end, parent?.type === 'JSXElement' || parent?.type === 'JSXFragment' ? '' : 'null');
          return false;
        }
      }
      if (tag === 'script' && attribute(node, 'src') && !attribute(node, 'type')) { plan.shim = plan.pagesShim = true; const made = renderIsland(node, { target: PAGES_SHIM, name: 'Script' }); if (!imported.has(made)) { imported.add(made); head.push(`import { ${made} } from ${JSON.stringify(relativeImport(out, plan.islands.get(`${PAGES_SHIM}#Script#false`).file))};`); } return; }
      if (tag === names.NextLink) link(node, false);
      else if (tag === names.RouterLink) link(node, true);
      else if (tag === names.NextImage) image(node);
      else if (tag === names.Outlet) edits.replace(node.start, node.end, ['JSXElement', 'JSXFragment'].includes(parent?.type) ? '{children}' : 'children');
      const html = attribute(node, 'dangerouslySetInnerHTML');
      // The compiler takes a JSON-LD block as it is, and refuses any other script.
      if (html && tag !== 'script') {
        const inner = property(unwrap(html.value.expression), '__html');
        if (!inner) block(html, 'write this as dangerouslySetInnerHTML={{ __html: value }}');
        else {
          app.add('Html');
          plan.note(where(html), 'dangerouslySetInnerHTML became <Html>, which removes scripts, iframes and other tags WordPress doesn\'t allow in posts');
          edits.replace(html.start, html.end, '');
          edits.replace(element.end - (element.selfClosing ? 2 : 1), element.end, () => `><Html value={${edits.render(inner.value.start, inner.value.end)}} />${element.selfClosing ? `</${tag}>` : ''}`);
        }
      }
      for (const name of ['suppressHydrationWarning', 'suppressContentEditableWarning']) { const item = attribute(node, name); if (item) edits.replace(item.start, item.end, ''); }
    } else if (node.type === 'Identifier' && islands.has(node.name) && !/^(Import|JSX)/.test(parent?.type ?? '') && !(parent?.type === 'MemberExpression' && parent.property === node && !parent.computed) && !(parent?.type === 'ObjectProperty' && parent.key === node && !parent.shorthand)) {
      blockHere(node, `${node.name} runs in the browser, so server code can only render it as <${node.name} />`);
    // React's types also come as a global, without an import.
    } else if (node.type === 'TSQualifiedName' && node.left.name === (names.React ?? (declared(module.program).has('React') ? undefined : 'React'))) {
      if (TYPES.has(node.right.name)) { if (node.right.name === 'PropsWithChildren') withChildren(); else types.add(node.right.name); edits.replace(node.start, node.end, node.right.name); }
    } else if (node.type === 'TSQualifiedName' && names.MetadataRoute && node.left.name === names.MetadataRoute) {
      const type = `${node.right.name}File`;
      edits.replace(node.start, node.end, type);
      const line = `import type { ${type} } from ${JSON.stringify(metadataFiles(plan, out))};`;
      if (!head.includes(line)) head.push(line);
    } else if (node.type === 'MemberExpression' && !node.computed && /^(process\.env\.NEXT_PUBLIC_|import\.meta\.env\.VITE_)\w+$/.test(text.slice(node.start, node.end))) {
      const name = node.property.name;
      const to = name.replace(/^(NEXT_PUBLIC|VITE)_/, 'PUBLIC_');
      plan.env.add(`${name} → ${to}`);
      edits.replace(node.start, node.end, `process.env.${to}`);
      return false;
    } else if (node.type === 'CallExpression') call(node, parent);
    else if (node.type === 'ThrowStatement') {
      const name = node.argument.callee?.name;
      if (name && [names.notFound, names.redirect].includes(name)) edits.replace(node.start, node.argument.start, '');
    } else if (node.type === 'VariableDeclarator' && names.fonts && node.init?.type === 'CallExpression' && names.fonts.has(node.init.callee.name)) font(node);
  });

  function enumeration(node, exported) {
    const { name } = node.id;
    const members = !node.declare && enumMembers(node);
    if (!members || uses(program).found.some((use) => use.name === name && use.type && use.parent.type === 'TSQualifiedName')) { block(node, 'write this enum with fixed values, and use its own type instead of one member\'s'); return; }
    // Numbers also map back to their names, as TypeScript's own output does.
    const back = [...members].filter(([, value]) => typeof value === 'number').map(([key, value]) => [String(value), key]);
    const list = [...new Map([...back, ...members])].map(([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`).join(', ');
    edits.replace(node.start, node.end, `const ${name} = { ${list} } as const;\n${exported ? 'export ' : ''}type ${name} = ${[...new Set(members.values())].map((value) => JSON.stringify(value)).join(' | ')};`);
  }
  function call(node, parent) {
    const { callee } = node;
    if (callee.name && callee.name === names.dynamic) { block(node, 'write this as `const Name = dynamic(() => import("./file"))` at the top of the file, so the import knows which file it is'); return; }
    if (callee.name && callee.name === names.cache) { edits.replace(node.start, node.end, () => edits.render(node.arguments[0].start, node.arguments[0].end)); return; }
    if (callee.name && callee.name === names.notFound) { app.add('notFound'); if (node.arguments.length) edits.replace(node.arguments[0].start, node.arguments.at(-1).end, ''); }
    else if (callee.name && [names.redirect, names.permanentRedirect].includes(callee.name)) {
      app.add('redirect');
      const target = unwrap(node.arguments[0]);
      if (target?.type === 'ObjectExpression') {
        const to = property(target, 'to') ?? property(target, 'href');
        if (!to || property(target, 'params') || property(target, 'search')) block(node, 'write this redirect\'s URL as one string');
        else edits.replace(node.start, node.end, () => `redirect(${edits.render(to.value.start, to.value.end)}, 307)`);
      } else edits.replace(node.start, node.end, () => `redirect(${edits.render(target.start, target.end)}${callee.name === names.permanentRedirect ? ', 308' : ', 307'})`);
    } else if (callee.name === 'fetch') {
      const [url, options] = node.arguments;
      const path = known(url);
      if (typeof path === 'string' && path.startsWith('/')) block(node, `fetch(${JSON.stringify(path)}) has no origin on the server. Call the function behind that route directly`);
      const settings = unwrap(options);
      if (settings?.type === 'ObjectExpression') for (const name of ['next', 'cache']) {
        const item = property(settings, name);
        if (!item) continue;
        plan.note(where(item), `fetch \`${name}\` options were removed. SpacePress doesn't cache fetch responses between requests`);
        if (settings.properties.length === 1) edits.replace(url.end, options.end, '');
        else edits.replace(item.start, text[item.end] === ',' ? item.end + 1 : item.end, '');
      }
    } else if (names.createServerFn && serverFunction(node, parent)) return;
  }

  // createServerFn(...).validator(d => d).handler(fn) is a plain async function on the server.
  function serverFunction(node, parent) {
    if (parent?.type === 'MemberExpression') return false;
    const links = [];
    let at = node;
    while (at?.type === 'CallExpression' && at.callee.type === 'MemberExpression') { links.unshift({ name: at.callee.property.name, args: at.arguments }); at = at.callee.object; }
    if (at?.type !== 'CallExpression' || at.callee.name !== names.createServerFn) return false;
    const handler = links.find((item) => item.name === 'handler')?.args[0];
    const validator = links.find((item) => ['validator', 'inputValidator'].includes(item.name))?.args[0];
    if (links.some((item) => !['handler', 'validator', 'inputValidator'].includes(item.name))) { block(node, 'this server function runs middleware. Put that check in the function, or in an access rule in sp/'); return true; }
    if (!isFunction(handler)) { block(node, 'write the handler inline'); return true; }
    const input = validator?.params?.[0];
    const same = !validator || (isFunction(validator) && unwrap(validator.body).type === 'Identifier' && unwrap(validator.body).name === input?.name);
    if (!same || (validator && !input.typeAnnotation)) { block(validator, 'this validator does more than declare a type. Check the input inside the function'); return true; }
    const param = handler.params[0];
    if (param && param.type !== 'ObjectPattern') { block(param, 'destructure { data } in this handler'); return true; }
    if (param?.properties.some((item) => keyOf(item) !== 'data')) { block(param, 'this handler reads more than `data`'); return true; }
    if (param && !param.typeAnnotation) edits.insert(param.end, `: { data: ${input ? text.slice(input.typeAnnotation.typeAnnotation.start, input.typeAnnotation.typeAnnotation.end) : 'unknown'} }`);
    edits.replace(node.start, node.end, () => edits.render(handler.start, handler.end));
    return true;
  }

  function font(node) {
    const classes = bundleFont(plan, file, node, names.fonts.get(node.init.callee.name), known, block);
    if (classes) edits.replace(node.init.start, node.init.end, source(classes));
  }

  api.lateTail = api.tail && typeof api.tail === 'function' ? api.tail() : '';
  let body = edits.render().replace(/^\/\/\/ <reference [^\n]*\n/gm, '');
  const imports = [];
  const named = [...types].filter((name) => !/^(Metadata|Viewport)\b/.test(name) || new RegExp(`\\b${name.split(' ').at(-1)}\\b`).test(body + api.lateTail));
  if (named.length) imports.push(`import type { ${named.sort().join(', ')} } from "spacepress/app";`);
  if (app.size) imports.push(`import { ${[...app].sort().join(', ')} } from "spacepress/app";`);
  body = `${[...imports, ...head].join('\n')}${imports.length || head.length ? '\n' : ''}${body.replace(/^\s*(["'])use (server|client)\1;?\s*/, '')}`;
  plan.files.set(out, body.replace(/^\s+/, '').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, ''));
  return out;
}

/** Whether a module, or a component it renders, needs React in the browser. */
export function browserOnly(project, file, seen = new Set()) {
  if (seen.has(file)) return false;
  seen.add(file);
  const module = project.module(file);
  return module.interactive || module.context;
}

const withDot = (path) => path.startsWith('.') ? path : `./${path}`;
