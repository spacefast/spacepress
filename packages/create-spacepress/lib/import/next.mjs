// Reads a Next.js App Router project.
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Code, Edits, effects, evaluate, isFunction, keyOf, parseModule, shake, source, unwrap, walk } from './ast.mjs';
import { browserModule } from './client.mjs';
import { builtHandler, readContent, writeContent } from './content.mjs';
import { layoutGuard } from './guard.mjs';
import { hostRules, nextConfig } from './hosting.mjs';
import { fileRobots, sameRobots } from './robots.mjs';
import { mdxRuns, replacesElements } from './mdx.mjs';
import { importedNames, simpleStatements } from './simple.mjs';
import { planPages, writeStatic } from './pages.mjs';
import { declared, uses } from './scope.mjs';
import { claimRoute } from './claim.mjs';
import { island, serverModule } from './server.mjs';
import { relativeImport } from './project.mjs';
import { nextMetadata, paramsType, requestBody, rootLayout, stripDocument, tanstackMetadata } from './route.mjs';

const SETTINGS = new Set(['dynamic', 'dynamicParams', 'revalidate', 'fetchCache', 'runtime', 'preferredRegion', 'maxDuration', 'generateStaticParams', 'experimental_ppr', 'unstable_instant']);
const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

/** The files in app/ that Next.js reads by name, when they have one of the site's page extensions. */
const CODE = new Set(['page', 'layout', 'route', 'template', 'default', 'loading', 'error', 'global-error', 'not-found']);
/** The ones that also come as plain files. */
const PLAIN = { robots: ['txt'], manifest: ['webmanifest', 'json'], sitemap: ['xml'], favicon: ['ico'], icon: ['ico', 'jpg', 'jpeg', 'png', 'svg'], 'apple-icon': ['jpg', 'jpeg', 'png'], 'opengraph-image': ['jpg', 'jpeg', 'png', 'gif'], 'twitter-image': ['jpg', 'jpeg', 'png', 'gif'] };
const ROOT = new Set(['robots', 'manifest', 'favicon']);

export const isNext = (project) => Boolean(project.dependency('next'));

export function planNext(plan) {
  const { project } = plan;
  const rules = nextConfig(plan);
  /** Whether Next.js takes this file for a route or a layout. It passes over the others without a word. */
  const served = (file) => rules.extensions.includes(/[^.]*$/.exec(file)[0]);
  // Next.js takes ./app over ./src/app, whatever is in it.
  const folder = (name) => existsSync(join(project.root, name)) ? name : `src/${name}`;
  const pagesDir = folder('pages');
  const inside = (dir) => project.files.filter((file) => file.startsWith(`${dir}/`) && !file.endsWith('.d.ts'));
  const pages = inside(pagesDir).filter(served);
  const passed = [...inside(folder('app')).filter((file) => CODE.has(/([^/]*)\.\w+$/.exec(file)?.[1])), ...inside(pagesDir)].filter((file) => /\.([cm]?[jt]sx?|mdx?|mdoc)$/.test(file) && !served(file));
  for (const file of passed) {
    const why = `Next.js doesn't serve this file, because pageExtensions leaves out ${/[^.]*$/.exec(file)[0]}`;
    // SpacePress refuses to build beside a pages/ folder.
    if (file.startsWith('pages/')) plan.block(file, `${why}. Move it out of pages/, or delete it`);
    else plan.note(file, `${why}. It stays where it is and isn't part of the site`);
  }
  const app = folder('app');
  const entries = inside(app).flatMap((file) => {
    const [, dir, name, ext] = /^(.*)\/([^/]+?)\.(\w+)$/.exec(file) ?? [];
    const route = dir?.slice(app.length + 1);
    if (!dir || route.split('/').some((part) => part.startsWith('_'))) return [];
    // icon1.png and icon2.png are icons too.
    const kind = name.replace(/^((?:apple-)?icon|(?:opengraph|twitter)-image)\d$/, '$1');
    const plain = Object.hasOwn(PLAIN, kind) && (!ROOT.has(kind) || !route) && (PLAIN[kind].includes(ext) || (kind !== 'favicon' && served(file)));
    return plain || (CODE.has(name) && served(file)) ? [{ file, route, name, ext }] : [];
  });
  // robots.ts and its like are read even when the folder has no page.
  const appDir = entries.some(({ name }) => CODE.has(name)) ? app : undefined;
  if (entries.length && pages.length && app.startsWith('src/') !== pagesDir.startsWith('src/')) plan.block(pagesDir, `Next.js doesn't build with this folder and ${app}/ in different places. Put them side by side`);
  if (!appDir && !pages.length) { plan.block('app', 'found no app/ or pages/ folder with pages'); return; }
  // The layout in app/ never wrapped pages/. A route group keeps it that way.
  const group = appDir && pages.length ? '(app)' : '';
  plan.jsxSource = project.options.jsxImportSource;
  hostRules(plan);
  const telemetry = (file) => {
    const { imports, program } = project.module(file);
    const [register, ...rest] = program.body.filter((item) => item.type !== 'ImportDeclaration');
    const node = register?.type === 'ExportNamedDeclaration' && register.declaration;
    const item = node?.declarations?.length === 1 ? node.declarations[0] : node;
    const fn = item?.init ? unwrap(item.init) : item;
    return !rest.length && item?.id?.name === 'register' && isFunction(fn) && !fn.params.length && fn.body.type === 'BlockStatement' && fn.body.body.length > 0
      && imports.every((one) => !one.target && /^(@vercel\/otel|@opentelemetry\/.+)$/.test(one.source)) && simpleStatements(fn.body.body, importedNames(imports));
  };
  for (const file of project.files) if (/^(src\/)?instrumentation\.[cm]?[jt]s$/.test(file) && telemetry(file)) { plan.moved.add(file); plan.note(file, 'left out: it only sets up OpenTelemetry for the Next.js server, which no longer runs'); } else if (/^(src\/)?(middleware|proxy|instrumentation)(\.\w+)*\.[cm]?[jt]sx?$/.test(file) && !/\.(test|spec)\./.test(file)) plan.block(file, /instrumentation/.test(file) ? 'this startup code has no SpacePress equivalent. Remove it if the site works without it' : 'this file runs before every request and may protect pages. Replace it with `export const access` in the layouts it guards, then delete it');
  // Runs in the browser before every page.
  for (const file of project.files) if (/^(src\/)?instrumentation-client\.[jt]sx?$/.test(file)) plan.block(file, 'this code runs in the browser before every page, and has no automatic equivalent. Move it into a component in the root layout, then delete it');
  if (pages.length) planPages(plan, pages, markdown);

  const routes = [];
  for (const { file, route, name, ext } of entries) {
    if (route.split('/').some((part) => part.startsWith('@') || /^\(\.+\)/.test(part))) { plan.block(file, 'parallel and intercepted routes have no SpacePress equivalent. Render this part from its page'); continue; }
    if (/%[0-9a-f]{2}/i.test(route)) { plan.block(file, 'SpacePress folders can\'t escape characters with %. Rename this folder'); continue; }
    routes.push({ file, route, name, ext });
  }
  const path = (route) => `/${route.split('/').filter((part) => part && !/^\(.*\)$/.test(part)).join('/')}`;
  readContent(plan, routes.filter(({ name, ext }) => CODE.has(name) && /^[cm]?[jt]sx?$/.test(ext)).map(({ file }) => file));
  for (const item of routes) if (item.name === 'page') plan.routes.push({ path: path(item.route), file: item.file });
  for (const { file, route, name, ext } of routes) {
    plan.current = file;
    const out = posix.join('sp/app', group, route);
    if (/^(jpe?g|png|svg|ico|gif)$/.test(ext)) {
      // Next.js links the others only from pages in app/.
      if (name === 'favicon' || (name === 'icon' && !route && appDir)) { if (name === 'icon' && ext === 'ico' && routes.some((item) => item.name === 'favicon')) plan.note(file, 'left out: SpacePress has one .ico file, and the project also has favicon.ico'); else plan.copies.set(`sp/app/${ext === 'ico' ? 'favicon' : name}.${ext}`, file); }
      else if (name === 'opengraph-image' && !route && appDir) plan.copies.set(`opengraph-image.${ext}`, file);
      else plan.note(file, 'this image isn\'t picked up by its name in SpacePress. Put it in public/ and name it in metadata');
      plan.moved.add(file);
    } else if (/^md/.test(ext) && (name !== 'page' || ext === 'mdoc')) plan.block(file, `${name}.${ext} has no automatic SpacePress equivalent. Turn it into ${CODE.has(name) ? `${name}.tsx` : 'a plain file'}`);
    else if (/^md/.test(ext)) markdown(plan, file, out);
    else if (name === 'page') page(plan, file, route, out);
    else if (name === 'layout') layout(plan, file, route, out);
    else if (name === 'route') handler(plan, file, route, out);
    else if (name === 'not-found') { if (route) { plan.moved.add(file); plan.note(file, 'SpacePress has one 404 page, sp/app/not-found.tsx. This nested one was left out'); } else simple(plan, file, 'sp/app/not-found.tsx'); }
    else if (name === 'error') errorPage(plan, file, out);
    else if (name === 'loading' || name === 'global-error' || name === 'default') { plan.moved.add(file); if (name === 'loading') plan.note(file, 'left out: a SpacePress page arrives complete, so there is no loading state'); }
    else if (name === 'robots') { plan.moved.add(file); sameRobots(plan, file, ext === 'txt' ? undefined : fileRobots(plan, file)); }
    else if (['sitemap', 'manifest'].includes(name)) { plan.moved.add(file); plan.note(file, name === 'manifest' ? 'left out: put a manifest.webmanifest in public/ and link it in metadata' : 'left out: WordPress serves its own sitemap. Check it before you launch'); }
    else plan.block(file, `${name}.${ext} has no automatic SpacePress equivalent`);
  }
  plan.current = undefined;
  if (appDir && plan.routes.length && !plan.files.has('sp/app/layout.tsx')) plan.block(appDir, 'found no root layout');
  forward(plan, rules);
  finish(plan);
}
/** Fixed redirects and rewrites, each as a page of its own. */
function forward(plan, { redirects, rewrites }) {
  const at = (path) => `sp/app${path === '/' ? '' : path.replace(/\/$/, '')}/page.tsx`;
  // Next.js reads a redirect's address in any mix of capitals. SpacePress would still show the page at the others.
  const parts = (file) => file.split('/').slice(2, -1).filter((part) => !/^\(.*\)$/.test(part));
  const answers = (file, path) => new RegExp(`^${parts(file).map((part) => /^\[\[\.\.\./.test(part) ? '(/.*)?' : /^\[\.\.\./.test(part) ? '/.+' : /^\[/.test(part) ? '/[^/]+' : `/${part.replace(/[^\w/]/g, '\\$&')}`).join('')}/*$`, 'i').test(path);
  for (const { source: from, destination, permanent, statusCode } of redirects) {
    // Redirects run before pages, so this one hid whatever page is there.
    const file = at(from);
    const hidden = [...plan.files.keys()].find((name) => name !== file && /^sp\/app\/(.*\/)?(page\.(tsx|md)|route\.ts)$/.test(name) && (/[a-z]/i.test(from) || !/\[/.test(name)) && answers(name, from));
    if (hidden) { plan.block('next.config', `the redirect from ${from} hides ${hidden.slice('sp/app/'.length)}, which SpacePress would still show when only the address's capital letters differ. Remove one of them`); continue; }
    if (plan.files.has(file)) plan.note(file, `the redirect in next.config hid this page, and still replaces it`);
    // data/build.mjs would write the hidden page back.
    if (plan.staticPages) plan.staticPages = plan.staticPages.filter((item) => item.out !== file);
    plan.files.set(file, `import { redirect } from "spacepress/app";\n\nexport default function Page() {\n  redirect(${JSON.stringify(destination)}, ${statusCode ?? (permanent ? 308 : 307)});\n}\n`);
    if (!plan.routes.some((route) => route.path === from)) plan.routes.push({ path: from, file });
  }
  for (const { source: from, destination } of rewrites) {
    const file = at(from);
    // A page with this address wins over a rewrite.
    if (plan.files.has(file)) continue;
    const target = plan.files.get(at(destination));
    if (!target) { plan.block('next.config', `the rewrite from ${from} shows ${destination}, which isn't one of this app's fixed pages`); continue; }
    const layouts = [...plan.files.keys()].filter((name) => /^sp\/app\/(?:.*\/)?layout\.tsx$/.test(name) && at(destination).startsWith(name.slice(0, -'layout.tsx'.length)) && !file.startsWith(name.slice(0, -'layout.tsx'.length)));
    if (layouts.length) { plan.block('next.config', `the rewrite from ${from} shows ${destination} without its own layout. Move the page, or redirect to it`); continue; }
    const page = plan.staticPages?.find((item) => item.out === at(destination));
    const move = (text) => text.replace(/(from |import )(["'])(\.[^"']+)\2/g, (_all, start, quote, path) => { const next = posix.relative(posix.dirname(file), posix.join(posix.dirname(at(destination)), path)); return `${start}${quote}${next.startsWith('.') ? next : `./${next}`}${quote}`; });
    const live = page?.live && { ...page.live, imports: move(page.live.imports) };
    if (page) plan.staticPages.push({ ...page, out: file, from: relativeImport(file, page.island), live });
    plan.files.set(file, move(target));
    if (plan.windows?.has(at(destination))) plan.windows.set(file, plan.windows.get(at(destination)));
    plan.routes.push({ path: from, file });
  }
}
/** How long shared caches may keep each page: the shortest `revalidate` of the page and its layouts, as in Next.js. */
function windows(plan) {
  for (const [file, text] of plan.files) {
    if (!/^sp\/app\/(.*\/)?page\.tsx$/.test(file)) continue;
    const found = [...plan.windows ?? []].filter(([from]) => from === file || (from.endsWith('/layout.tsx') && file.startsWith(from.slice(0, -'layout.tsx'.length)))).map(([, seconds]) => seconds);
    if (!found.length) continue;
    const own = ownName(text, file);
    const line = `export const revalidate = ${Math.min(...found)};`;
    if (own === undefined) plan.note(plan.origins.get(file) ?? file, `add \`${line}\` to ${file}, so shared caches keep it no longer. The page already uses that name`);
    else plan.files.set(file, `${own.trimEnd()}\n\n${line}\n`);
  }
}
/** The page with its own `revalidate` under another name, or undefined when that name comes from a pattern. */
function ownName(text, file) {
  const program = parseModule(text, file);
  const at = declared(program).get('revalidate');
  if (!at) return text;
  const node = at.specifier ? at.specifier.local : (at.unit.declaration ?? at.unit).id;
  if (node?.type !== 'Identifier') return undefined;
  const taken = new Set(text.match(/[\w$]+/g));
  let name = 'ownRevalidate';
  while (taken.has(name)) name += '_';
  const edits = new Edits(text);
  if (/^Export/.test(at.statement.type)) edits.remove({ start: at.statement.start, end: at.statement.declaration.start });
  const whole = at.specifier?.type === 'ImportSpecifier' && at.specifier.imported.start === node.start;
  edits.replace(node.start, node.start + 'revalidate'.length, whole ? `revalidate as ${name}` : name);
  for (const use of uses(program).found) {
    if (use.name !== 'revalidate' || use.node.start === node.start) continue;
    const { parent } = use;
    edits.replace(use.node.start, use.node.start + 'revalidate'.length, parent?.type === 'ObjectProperty' && parent.shorthand ? `revalidate: ${name}` : name);
  }
  return edits.render();
}
function finish(plan) { windows(plan); writeStatic(plan); writeContent(plan); for (const file of ['next-env.d.ts', ...plan.project.files.filter((name) => /^((src\/)?next\.config|postcss\.config)\.\w+$/.test(name))]) plan.moved.add(file); }

/** The default export as a named function, whatever form it was written in. */
function component(api) {
  const { module } = api;
  const statement = module.program.body.find((item) => item.type === 'ExportDefaultDeclaration');
  if (!statement) { api.block(module.program, 'this file has no default export'); return undefined; }
  let node = unwrap(statement.declaration);
  let name = node.id?.name;
  if (node.type === 'Identifier') { name = node.name; node = unwrap(module.program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).find((item) => item.id?.name === name)); if (node?.type === 'VariableDeclarator') node = unwrap(node.init); }
  if (!isFunction(node)) { api.block(statement, 'export the component as a plain function'); return undefined; }
  return { statement, node, name };
}

const EXPORTS = new Set([...SETTINGS, 'metadata', 'generateMetadata', 'viewport']);
/** Exports Next.js reads must be written in the file, one at a time, to be found here. */
function plainExports(api) {
  for (const statement of api.module.program.body) {
    if (statement.exportKind === 'type') continue;
    if (statement.type === 'ExportAllDeclaration' || (statement.type === 'ExportNamedDeclaration' && !statement.declaration)) { api.block(statement, 'write this export in the file itself, so its settings can be read'); continue; }
    const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : undefined;
    if (!node || /^TS/.test(node.type)) continue;
    const names = node.declarations ? node.declarations.map((item) => item.id.name) : [node.id.name];
    if (names.length > 1 || !names[0]) api.block(statement, 'export one name per statement, so its settings can be read');
    else if (!EXPORTS.has(names[0])) api.block(statement, `\`${names[0]}\` has no equivalent on a SpacePress page. Move it to another file`);
  }
}
const readsProps = (text) => /^(?:\w+\.)?(params|searchParams)$/.test(text);
/** Next.js passes params as promises. SpacePress passes the values. */
function settle(api, fn, type) {
  const { edits, module } = api;
  const [param] = fn.params;
  if (param) {
    const end = param.typeAnnotation?.end ?? param.end;
    const start = param.typeAnnotation?.start ?? param.end;
    edits.replace(start, end, `: ${type}`);
  }
  walk(fn.body, (node) => {
    const inner = node.type === 'AwaitExpression' ? node.argument : node.type === 'CallExpression' && (node.callee.name === 'use' || node.callee.property?.name === 'use') ? node.arguments[0] : undefined;
    const text = inner && module.text.slice(inner.start, inner.end);
    if (text && readsProps(text)) edits.replace(node.start, node.end, text);
  });
}

/** The query values a page reads: from its type, or from every use when they can all be named. */
function searchKeys(plan, api, fn) {
  const [param] = fn.params;
  const keys = new Set();
  const refuse = (node) => api.block(node, 'can\'t tell which query values this reads. Read each one by name, or give searchParams a type that lists them');
  const named = (type) => type?.type === 'TSTypeReference' && !type.typeParameters && !type.typeArguments ? api.module.program.body.map((item) => item.declaration ?? item).find((item) => item.id?.name === type.typeName.name) : undefined;
  const members = (type) => { const found = named(type); return found ? found.body?.body ?? found.typeAnnotation?.members ?? [] : type?.members ?? []; };
  const declared = members(param?.typeAnnotation?.typeAnnotation).find((item) => keyOf(item) === 'searchParams')?.typeAnnotation?.typeAnnotation;
  const inner = (declared?.typeParameters ?? declared?.typeArguments)?.params?.[0] ?? declared;
  const listed = named(inner)?.extends?.length ? [] : members(inner);
  if (listed.length && listed.every((item) => item.type === 'TSPropertySignature' && keyOf(item))) {
    if (listed.some((item) => /\[\]|Array</.test(api.module.text.slice(item.start, item.end)))) plan.note(api.where(fn), 'a query value given twice, such as ?tag=a&tag=b, now arrives as one string');
    return listed.map(keyOf);
  }
  const aliases = new Set(['searchParams']);
  const destructured = (pattern) => { for (const item of pattern.properties) if (item.type === 'ObjectProperty' && keyOf(item)) keys.add(keyOf(item)); else refuse(item); };
  // Two passes: the first finds other names for the object, the second checks every use of them.
  for (const check of [false, true]) walk(fn.body, (node, ancestors) => {
    const direct = node.type === 'Identifier' && aliases.has(node.name) && !(ancestors[0]?.type === 'MemberExpression' && ancestors[0].property === node && !ancestors[0].computed) && !(ancestors[0]?.type === 'ObjectProperty' && ancestors[0].key === node && !ancestors[0].shorthand) && !(ancestors[0]?.type === 'VariableDeclarator' && ancestors[0].id === node);
    if (!direct && !(node.type === 'MemberExpression' && !node.computed && node.property.name === 'searchParams')) return;
    let up = 0;
    while (['AwaitExpression', 'TSAsExpression', 'TSNonNullExpression', 'ParenthesizedExpression'].includes(ancestors[up]?.type) || (ancestors[up]?.type === 'CallExpression' && ancestors[up].callee.name === 'use')) up++;
    const inside = up ? ancestors[up - 1] : node;
    const parent = ancestors[up];
    if (parent?.type === 'VariableDeclarator' && parent.init === inside) { if (parent.id.type === 'Identifier') aliases.add(parent.id.name); else if (check && parent.id.type === 'ObjectPattern') destructured(parent.id); else if (check) refuse(node); return; }
    if (!check) return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.object === inside && (!parent.computed || parent.property.type === 'StringLiteral') && !(/^(Optional)?CallExpression$/.test(ancestors[up + 1]?.type ?? '') && ancestors[up + 1].callee === parent && /^(then|catch|finally|hasOwnProperty|toString)$/.test(parent.property.name ?? ''))) keys.add(parent.property.name ?? parent.property.value);
    else refuse(node);
  });
  if (!keys.size) refuse(fn);
  return [...keys];
}

function metadata(plan, api, type) {
  const { module, edits } = api;
  const render = (node) => edits.render(node.start, node.end);
  const roots = [];
  const convert = (node, title, fn) => {
    // `const title = ...; return { title }` stays code; `const meta = {...}; return meta` is read here.
    const local = node.type === 'Identifier' && fn?.body.body?.flatMap((item) => item.declarations ?? []).find((item) => item.id.name === node.name);
    if (local) {
      let changed = false;
      walk(fn.body, (part, [parent]) => { if (part.type === 'Identifier' && part.name === node.name && parent !== local && parent?.type !== 'ReturnStatement' && !(parent?.type === 'MemberExpression' && parent.property === part)) changed = true; });
      if (changed) { api.block(node, `return this ${title} as one object. Code changes it after it is made`); return {}; }
    }
    const value = evaluate(local ? local.init : node, plan.project.scopeAt(module.file, node), (part) => render(part));
    if (!value || value instanceof Code || typeof value !== 'object') { api.block(node, `write this ${title} as an object`); return {}; }
    return value;
  };
  let extra;
  for (const statement of module.program.body) {
    const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const item = node?.type === 'VariableDeclaration' ? node.declarations[0] : node;
    if (item?.id?.name === 'viewport') {
      const value = convert(item.init, 'viewport');
      extra = {};
      const theme = [value.themeColor ?? []].flat()[0];
      if (theme) extra.themeColor = theme.color ?? theme;
      const parts = Object.entries({ width: 'width', initialScale: 'initial-scale', maximumScale: 'maximum-scale', viewportFit: 'viewport-fit' }).filter(([key]) => value[key] !== undefined).map(([key, name]) => `${name}=${value[key]}`);
      if (parts.length) extra.viewport = parts.join(', ');
      api.viewport = extra;
    }
  }
  for (const statement of module.program.body) {
    const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const item = node?.type === 'VariableDeclaration' ? node.declarations[0] : node;
    const name = item?.id?.name;
    if (name === 'metadata') {
      roots.push(statement);
      edits.replace(statement.start, statement.end, () => `export const metadata = ${source({ ...nextMetadata(plan, convert(item.init, 'metadata'), api.where(statement)), ...extra })};`);
      extra = undefined;
    } else if (name === 'generateMetadata') {
      roots.push(statement);
      const fn = isFunction(node) ? node : unwrap(item.init);
      if (fn.params.length > 1) api.block(fn.params[1], 'metadata can\'t read the parent\'s. SpacePress already merges it field by field');
      settle(api, fn, `{ params: ${type} }`);
      if (fn.returnType) edits.replace(fn.returnType.start, fn.returnType.end, '');
      edits.replace(item.id.start, item.id.typeAnnotation ? item.id.typeAnnotation.end : item.id.end, 'metadata');
      walk(fn.body, (part, ancestors) => {
        if (isFunction(part)) return false;
        if (part.type !== 'ReturnStatement') return;
        // `return notFound()` and `return redirect(...)` leave the function on their own.
        if (part.argument?.type === 'CallExpression' && ['notFound', 'redirect', 'permanentRedirect'].includes(part.argument.callee.name)) { edits.replace(part.start, part.argument.start, ''); return; }
        if (!part.argument) { edits.replace(part.start, part.end, 'return {};'); return false; }
        edits.replace(part.argument.start, part.argument.end, () => source(nextMetadata(plan, convert(part.argument, 'metadata', fn), api.where(part))));
        return false;
      });
    }
  }
  if (extra) api.tail = `\nexport const metadata = ${source(extra)};\n`;
  return roots;
}

/** `out` is the page or layout this file becomes. */
function settings(plan, api, out) {
  for (const statement of api.module.program.body) {
    const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const name = node && (node.id?.name ?? node.declarations?.[0].id.name);
    if (!SETTINGS.has(name)) continue;
    const value = node.declarations?.[0].init;
    const only = name === 'dynamicParams' ? evaluate(value, plan.project.scopeAt(api.module.file, statement)) !== true : name === 'generateStaticParams' && plan.exported;
    if (only) api.block(statement, 'this page answers only the addresses it lists, and SpacePress would answer any. Call notFound() for the others, then remove this line');
    else if (name === 'revalidate') {
      const seconds = evaluate(value, plan.project.scopeAt(api.module.file, statement));
      if (!out) plan.note(api.where(statement), 'revalidate was removed. This handler runs for each request');
      else if (typeof seconds === 'number' && seconds >= 0) (plan.windows ??= new Map()).set(out, Math.min(Math.ceil(seconds), 31536000));
      else if (seconds !== false) plan.note(api.where(statement), 'revalidate was removed, because its value isn\'t a fixed number');
    }
  }
}

function page(plan, file, route, out) {
  const module = plan.project.module(file);
  const type = paramsType(route);
  if (module.client) return clientPage(plan, file, type, `${out}/page.tsx`);
  let tail = '';
  serverModule(plan, file, `${out}/page.tsx`, (edits, _module, api) => {
    const found = component(api);
    if (!found) return;
    const { node, statement } = found;
    plainExports(api);
    settings(plan, api, `${out}/page.tsx`);
    if (node.params[0]?.properties?.some((item) => item.type === 'RestElement')) api.block(node.params[0], 'name each prop this page reads, instead of ...rest');
    if (node.params[0]?.type === 'Identifier') walk(node.body, (part, [parent]) => { if (part.type === 'Identifier' && part.name === node.params[0].name && !(parent?.type === 'MemberExpression' && parent.object === part) && !(parent?.type === 'VariableDeclarator' && parent.init === part)) api.block(part, 'this passes every prop on, query included. Pass the values it needs'); });
    const roots = [statement, ...metadata(plan, api, type)];
    api.used = shake(module, roots, edits, api.dropped, { refuse: api.block });
    const reads = node.params.length && /searchParams/.test(module.text.slice(node.start, node.end));
    const keys = reads ? searchKeys(plan, api, node) : [];
    settle(api, node, `{ params: ${type}${reads ? `; searchParams: { ${keys.map((key) => `${JSON.stringify(key)}?: string`).join('; ')} }` : ''} }`);
    if (node.returnType) edits.replace(node.returnType.start, node.returnType.end, '');
    if (reads) {
      const name = found.name ?? 'PageContent';
      if (statement.declaration === node) edits.replace(statement.start, node.start, found.name ? '' : `const ${name} = `);
      else edits.remove(statement);
      if (statement.declaration === node && !found.name && node.type === 'FunctionDeclaration') edits.insert(node.end, ';');
      api.head.push('import { f } from "spacepress";', `\nexport const search = { ${keys.map((key) => `${JSON.stringify(key)}: f.text().optional()`).join(', ')} };`);
      tail = `\nexport default function SearchPage({ params, search }: { params: ${type}; search: { ${keys.map((key) => `${JSON.stringify(key)}: string | null`).join('; ')} } }) {\n  return <${name} params={params} searchParams={{ ${keys.map((key) => `${JSON.stringify(key)}: search[${JSON.stringify(key)}] ?? undefined`).join(', ')} }} />;\n}\n`;
    }
    tail += api.tail ?? '';
  });
  append(plan, `${out}/page.tsx`, tail);
}
const append = (plan, out, tail) => { if (tail) plan.files.set(out, `${plan.files.get(out).trimEnd()}\n${tail}`); };

function clientPage(plan, file, type, out) {
  plan.moved.add(file);
  claimRoute(plan, out, file);
  browserModule(plan, file, { prepare(edits, module) {
    const api = { edits, module, block: (node, reason) => plan.block(file, reason) };
    const found = component(api);
    if (found) { if (/searchParams/.test(module.text.slice(found.node.params[0]?.start ?? 0, found.node.params[0]?.end ?? 0))) plan.block(file, 'read the query with useSearchParams() in this browser page'); settle(api, found.node, `{ params: ${type} }`); }
  } });
  const made = island(plan, file, 'default');
  const dynamic = type !== '{}';
  if (dynamic) plan.unrendered.add(made.id);
  plan.origins.set(out, file);
  plan.files.set(out, `import { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};\n\nexport default function Page(${dynamic ? `{ params }: { params: ${type} }` : ''}) {\n  return <${made.id}${dynamic ? ' key={JSON.stringify(params)}' : ''} json=${dynamic ? '{JSON.stringify({ params })}' : `{${JSON.stringify('{"params":{}}')}}`} />;\n}\n`);
}

function layout(plan, file, route, out) {
  const module = plan.project.module(file);
  if (module.client) { plan.block(file, 'this layout runs in the browser. Move its hooks into a component it renders, and keep the layout on the server'); return; }
  let tail = '';
  serverModule(plan, file, `${out}/layout.tsx`, (edits, _module, api) => {
    const found = component(api);
    if (!found) return;
    plainExports(api);
    settings(plan, api, `${out}/layout.tsx`);
    layoutGuard(plan, file, module.program.body.filter((item) => item.type === 'ExportNamedDeclaration' && !/^(TS|undefined)/.test(String(item.declaration?.type)) && (item.declaration.id?.name ?? item.declaration.declarations?.[0].id.name) !== 'generateStaticParams'), [found.node]);
    api.used = shake(module, [found.statement, ...metadata(plan, api, paramsType(route))], edits, api.dropped, { refuse: api.block });
    api.types.add('ReactNode');
    settle(api, found.node, `{ children: ReactNode; params: ${paramsType(route)} }`);
    if (found.node.returnType) edits.replace(found.node.returnType.start, found.node.returnType.end, '');
    const root = stripDocument(plan, api, file);
    if (out === 'sp/app') rootLayout(plan, api);
    else if (!route) { if (plan.bodyClasses.length) plan.note(file, 'its <body> classes now apply to the pages from pages/ too'); }
    else if (root) plan.block(file, 'this app has more than one <html> layout. SpacePress prints one document: merge them');
    if (api.headValues) headTags(plan, api, file);
    tail = api.tail ?? '';
  });
  append(plan, `${out}/layout.tsx`, tail);
}

/** Tags written in the layout's own <head>, joined with its metadata export. */
function headTags(plan, api, file) {
  const own = api.module.program.body.map((item) => item.declaration?.declarations?.[0]).find((item) => item?.id.name === 'metadata');
  const value = own ? evaluate(own.init, plan.project.scopeAt(file, own)) : {};
  if (!value) { plan.block(file, 'write the layout\'s metadata as one fixed object, so the tags in <head> can join it'); return; }
  const extra = tanstackMetadata(plan, api.headValues, file, () => false);
  const base = nextMetadata(plan, value, file);
  const text = `export const metadata = ${source({ ...extra, ...base, ...api.viewport, ...(extra.links || base.links ? { links: [...(base.links ?? []), ...(extra.links ?? [])] } : {}) })};`;
  if (!own) { api.tail = `\n${text}\n`; return; }
  const statement = api.module.program.body.find((item) => item.start <= own.start && item.end >= own.end);
  api.edits.list = api.edits.list.filter((edit) => edit.start !== statement.start || edit.end !== statement.end);
  api.edits.replace(statement.start, statement.end, text);
}

function simple(plan, file, out) {
  const module = plan.project.module(file);
  if (module.client) { const made = island(plan, file, 'default'); plan.origins.set(out, file); plan.files.set(out, `import { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};\n\nexport default function Page() {\n  return <${made.id} json="{}" />;\n}\n`); return; }
  serverModule(plan, file, out, (edits, _module, api) => { const found = component(api); if (found) api.used = shake(module, [found.statement, ...metadata(plan, api, '{}')], edits, api.dropped, { refuse: api.block }); });
}

function errorPage(plan, file, out) {
  plan.moved.add(file);
  const made = island(plan, file, 'default', { error: true });
  plan.origins.set(`${out}/error.tsx`, file);
  plan.files.set(`${out}/error.tsx`, `import { ${made.id} } from ${JSON.stringify(relativeImport(`${out}/error.tsx`, made.file))};\n\nexport default function ErrorPage() {\n  return <${made.id} json={${JSON.stringify('{"error":{"message":"Something went wrong."}}')}} />;\n}\n`);
}

/** A route's params as Next.js gives them: `[...path]` is a list there, and text on a SpacePress request. */
function requestParams(request, route) {
  const all = [...route.matchAll(/(\[?)\[(\.\.\.)?([^\]]+)\]/g)];
  if (!all.some(([, , rest]) => rest)) return `${request}.params`;
  return `({ ${all.map(([, optional, rest, name]) => { const value = `${request}.params[${JSON.stringify(name)}]`; return `${JSON.stringify(name)}: ${!rest ? value : optional ? `(${value} ? ${value}.split("/") : undefined)` : `${value}.split("/")`}`; }).join(', ')} })`;
}

function handler(plan, file, route, out) {
  if (builtHandler(plan, file, route, out)) return;
  const module = plan.project.module(file);
  serverModule(plan, file, `${out}/route.ts`, (edits, _module, api) => {
    const roots = [];
    settings(plan, api);
    for (const statement of module.program.body) {
      const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
      const item = node?.type === 'VariableDeclaration' ? node.declarations[0] : node;
      const name = item?.id?.name;
      if (!/^Export/.test(statement.type) || statement.exportKind === 'type' || /^TS/.test(node?.type ?? '')) continue;
      if (!name || node.declarations?.length > 1) { api.block(statement, 'export each handler as a function in this file'); continue; }
      if (SETTINGS.has(name)) continue;
      if (!METHODS.includes(name)) { api.block(statement, `SpacePress routes don't export ${name}`); continue; }
      roots.push(statement);
      const fn = isFunction(node) ? node : unwrap(item.init);
      if (!isFunction(fn)) { api.block(statement, 'write this handler as a function'); continue; }
      const [request, context] = fn.params;
      if (request) {
        if (request.type !== 'Identifier') { api.block(request, 'name the request parameter'); continue; }
        if (request.typeAnnotation) edits.replace(request.typeAnnotation.start, request.typeAnnotation.end, ': RouteRequest'); else edits.insert(request.end, ': RouteRequest');
        requestBody(api, fn, request.name);
      }
      if (fn.returnType) edits.replace(fn.returnType.start, fn.returnType.end, '');
      if (context) {
        // The URL's params come on the request, so the second argument goes away.
        edits.replace(request.end, context.end, request.typeAnnotation ? '' : ': RouteRequest');
        walk(fn.body, (part) => {
          const inner = part.type === 'AwaitExpression' ? part.argument : undefined;
          if (inner && readsProps(module.text.slice(inner.start, inner.end))) { edits.replace(part.start, part.end, requestParams(request.name, route)); return false; }
        });
      }
    }
    if (!roots.length) api.block(module.program, 'found no request handlers in this file');
    api.used = shake(module, roots, edits, api.dropped, { refuse: api.block });
    api.used.delete('NextRequest');
    api.types.add('RouteRequest');
    api.head.push('\nexport const access = "anyone";');
    walk(module.program, (node, [parent]) => {
      if (api.dropped.has(node)) return false;
      if (node.type === 'Identifier' && node.name === 'NextResponse' && parent?.type !== 'ImportSpecifier') {
        if (parent?.type === 'MemberExpression' && ['next', 'rewrite'].includes(parent.property.name)) api.block(node, `NextResponse.${parent.property.name}() only works in a proxy`);
        edits.replace(node.start, node.end, 'Response');
      }
    });
  });
}

function markdown(plan, file, out) {
  plan.moved.add(file);
  let body = plan.project.read(file);
  const front = {};
  const own = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(body);
  if (own) {
    for (const row of own[1].split(/\r?\n/).filter((item) => item.trim())) {
      const [, key, value] = /^(title|description):\s*(.*)$/.exec(row) ?? [];
      if (!key) { plan.block(file, `its front matter has \`${row.split(':')[0]}\`, which a SpacePress Markdown page may read differently. Keep only title and description`); return; }
      front[key] = value.replace(/^(["'])(.*)\1$/, '$2');
    }
    body = body.slice(own[0].length);
    // Next.js shows no title of its own, and SpacePress prints this one above the page's.
    const heading = /^\s*# +(.+?)[ #]*$/m.exec(/^\s*# \S/.test(body) ? body : '')?.[1];
    if (front.title && heading && front.title !== heading) { plan.note(file, `the page's title is now its heading, "${heading}". SpacePress would show the front matter's title, "${front.title}", as a second heading`); delete front.title; }
  }
  const found = /^export const metadata\s*(?::\s*\w+)?\s*=\s*(\{[\s\S]*?\n\}|\{[^\n]*\});?\s*$/m.exec(body);
  if (found) {
    const value = evaluate(parseModule(`(${found[1]})`, 'metadata.ts').body[0].expression, () => undefined);
    const other = value ? Object.entries(value).filter(([key, item]) => !['title', 'description'].includes(key) || typeof item !== 'string').map(([key]) => key) : ['value'];
    if (other.length) { plan.block(file, `this page's metadata ${other.join(', ')} can't be written in Markdown. Turn it into page.tsx, or keep only title and description`); return; }
    Object.assign(front, value);
    body = body.replace(found[0], '');
  }
  const custom = /\.mdx?$/.test(file) ? replacesElements(plan) : undefined;
  if (custom) { plan.block(file, custom); return; }
  if (mdxRuns(body)) { plan.block(file, 'this MDX page imports code or renders components. Turn it into page.tsx, or plain Markdown'); return; }
  claimRoute(plan, `${out}/page.tsx`, file);
  plan.files.set(`${out}/page.md`, `---\n${Object.entries(front).map(([key, value]) => `${key}: ${JSON.stringify(value)}\n`).join('')}---\n\n${body.trim()}\n`);
}
