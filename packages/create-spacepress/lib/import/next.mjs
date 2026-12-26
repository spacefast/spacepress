// Reads a Next.js App Router project.
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Edits, effects, evaluate, isFunction, keyOf, parseModule, references, shake, source, tagName, unwrap, walk } from './ast.mjs';
import { browserModule } from './client.mjs';
import { builtHandler, readContent, writeContent } from './content.mjs';
import { layoutGuard } from './guard.mjs';
import { hostRules, nextConfig } from './hosting.mjs';
import { mdxRuns, replacesElements } from './mdx.mjs';
import { importedNames, simpleStatements } from './simple.mjs';
import { planPages, writeStatic } from './pages.mjs';
import { checkActionCalls } from './next-actions.mjs';
import { bound, declared, uses } from './scope.mjs';
import { claimRoute } from './claim.mjs';
import { isProxy, proxyFile } from './proxy.mjs';
import { writeScripts } from './serverjs.mjs';
import { nextFolders } from './starts.mjs';
import { island, metadataFiles, origin, serverModule } from './server.mjs';
import { isScript, relativeImport } from './project.mjs';
import { headTag, nextParams, nextParamsType, paramsType, requestBody, rootLayout, stripDocument } from './route.mjs';

const SETTINGS = new Set(['dynamic', 'dynamicParams', 'revalidate', 'fetchCache', 'runtime', 'preferredRegion', 'maxDuration', 'generateStaticParams', 'experimental_ppr', 'unstable_instant']);
const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

/** The files in app/ that Next.js reads by name, when they have one of the site's page extensions. */
const CODE = new Set(['page', 'layout', 'route', 'template', 'default', 'loading', 'error', 'global-error', 'not-found']);
/** The ones that also come as plain files. */
const PLAIN = { robots: ['txt'], manifest: ['webmanifest', 'json'], sitemap: ['xml'], favicon: ['ico'], icon: ['ico', 'jpg', 'jpeg', 'png', 'svg'], 'apple-icon': ['jpg', 'jpeg', 'png'], 'opengraph-image': ['jpg', 'jpeg', 'png', 'gif'], 'twitter-image': ['jpg', 'jpeg', 'png', 'gif'] };
/** The ones a function can write: the address, the type it is sent as, and what makes it text. */
const METADATA_FILES = { robots: { as: 'robots.txt', type: 'text/plain', write: 'robotsText' }, sitemap: { as: 'sitemap.xml', type: 'application/xml', write: 'sitemapText' }, manifest: { as: 'manifest.webmanifest', type: 'application/manifest+json', write: 'JSON.stringify' } };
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
  const proxies = [];
  const under = nextFolders(project).includes('src');
  for (const file of project.files) if (/^(src\/)?instrumentation\.[cm]?[jt]s$/.test(file) && telemetry(file)) { plan.moved.add(file); plan.note(file, 'left out: it only sets up OpenTelemetry for the Next.js server, which no longer runs'); } else if (/^(src\/)?(middleware|proxy|instrumentation)(\.\w+)*\.[cm]?[jt]sx?$/.test(file) && !/\.(test|spec)\./.test(file)) { if (!/instrumentation/.test(file) && !under && isProxy(file)) proxies.push(file); else plan.block(file, /instrumentation/.test(file) ? 'this startup code has no SpacePress equivalent. Remove it if the site works without it' : 'the importer can\'t tell whether Next.js runs this file before every request. Name it proxy.ts beside app/, or delete it'); }
  // Next.js reads the one beside app/ or pages/.
  const beside = (file) => file.startsWith('src/') === (entries.length ? app : pagesDir).startsWith('src/');
  for (const file of proxies) if (proxies.length > 1 || !beside(file)) plan.block(file, 'Next.js runs only one file before every request, beside app/. Keep that one, and delete the other');
  if (proxies.length === 1 && beside(proxies[0])) { proxyFile(plan, proxies[0]); if (!pages.length) writeScripts(plan); }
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
  readContent(plan, routes.filter(({ name, ext }) => (CODE.has(name) || Object.hasOwn(METADATA_FILES, name)) && /^[cm]?[jt]sx?$/.test(ext)).map(({ file }) => file));
  for (const item of routes) if (item.name === 'page') plan.routes.push({ path: path(item.route), file: item.file });
  const manifest = appDir && routes.find((item) => item.name === 'manifest');
  if (manifest) plan.manifest = `/manifest.${PLAIN.manifest.includes(manifest.ext) ? manifest.ext : 'webmanifest'}`;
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
    else if (Object.hasOwn(METADATA_FILES, name) && PLAIN[name].includes(ext)) plainFile(plan, file, path(route), `${name}.${ext}`);
    else if (Object.hasOwn(METADATA_FILES, name)) metadataFile(plan, file, name, out);
    else plan.block(file, `${name}.${ext} has no automatic SpacePress equivalent`);
  }
  plan.current = undefined;
  if (appDir && plan.routes.length && !plan.files.has('sp/app/layout.tsx')) plan.block(appDir, 'found no root layout');
  if (appDir && plan.files.has('sp/app/layout.tsx') && !plan.files.has('sp/app/not-found.tsx')) { plan.files.set('sp/app/not-found.tsx', NOT_FOUND); plan.files.set('sp/app/not-found.css', 'body { color: #000; background: #fff; margin: 0; }\n.not-found h1 { border-right: 1px solid rgba(0, 0, 0, .3); }\n@media (prefers-color-scheme: dark) { body { color: #fff; background: #000; } .not-found h1 { border-right: 1px solid rgba(255, 255, 255, .3); } }\n'); }
  checkActionCalls(plan);
  finish(plan);
}
/** robots.txt, sitemap.xml or a web app manifest, as a file at the same address. */
function plainFile(plan, file, folder, name) {
  plan.moved.add(file);
  if (folder.includes('[')) { plan.block(file, 'this file is at every address its folder stands for. Put it in public/, or send it from a route.ts'); return; }
  plan.copies.set(posix.join('public', folder, name), file);
}
/** robots.ts, sitemap.ts and manifest.ts: a route.ts that sends what their function returns. */
function metadataFile(plan, file, name, out) {
  const { as, type, write } = METADATA_FILES[name];
  const at = `${out}/${as}/route.ts`;
  const module = plan.project.module(file);
  let run;
  serverModule(plan, file, at, (edits, _module, api) => {
    settings(plan, api);
    const several = module.program.body.find((item) => item.type === 'ExportNamedDeclaration' && /^generate(Sitemaps|ImageMetadata)$/.test(item.declaration?.id?.name ?? item.declaration?.declarations?.[0].id.name ?? item.specifiers.map((part) => part.exported.name).find((one) => /^generate/.test(one)) ?? ''));
    if (several) { api.block(several, 'this makes several sitemaps, each at an address of its own. Send each one from a route.ts'); return; }
    const found = component(plan, api);
    if (!found?.node) { if (found) api.block(found.statement, `write this function in ${name}.ts itself`); return; }
    const { node, statement } = found;
    if (node.params.length) { api.block(node.params[0], 'this function gets nothing here. Read what it needs inside it'); return; }
    // Next.js waits for whatever it returns.
    if (!node.async) {
      edits.insert(node.start, 'async ');
      const wanted = node.returnType?.typeAnnotation;
      if (wanted && wanted.typeName?.name !== 'Promise') { edits.insert(wanted.start, 'Promise<'); edits.insert(wanted.end, '>'); }
    }
    run = inner(api, found, 'content');
    api.used = shake(module, [statement], edits, api.dropped, { refuse: api.block });
    if (write !== 'JSON.stringify') api.head.push(`import { ${write} } from ${JSON.stringify(metadataFiles(plan, at))};`);
  });
  if (run) append(plan, at, `\nexport const access = "anyone";\n\nexport async function GET() {\n  return new Response(${write}(await ${run}()), { headers: { "content-type": ${JSON.stringify(type)}, "cache-control": "public, max-age=0, must-revalidate" } });\n}\n`);
}
/** What Next.js shows without a not-found file. */
const NOT_FOUND = `// The page for an address that doesn't exist, as Next.js showed it. Yours to change.
import "./not-found.css";

export default function NotFound() {
  return (
    <div className="not-found" style={{ fontFamily: 'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"', height: "100vh", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div>
        <h1 style={{ display: "inline-block", margin: "0 20px 0 0", padding: "0 23px 0 0", fontSize: 24, fontWeight: 500, verticalAlign: "top", lineHeight: "49px" }}>404</h1>
        <div style={{ display: "inline-block" }}>
          <h2 style={{ fontSize: 14, fontWeight: 400, lineHeight: "49px", margin: 0 }}>This page could not be found.</h2>
        </div>
      </div>
    </div>
  );
}
`;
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
/** The name, or one like it that nothing in the file has. */
function unused(text, name) { const taken = new Set(text.match(/[\w$]+/g)); while (taken.has(name)) name += '_'; return name; }
/** The page with its own `revalidate` under another name, or undefined when that name comes from a pattern. */
function ownName(text, file) {
  const program = parseModule(text, file);
  const at = declared(program).get('revalidate');
  if (!at) return text;
  const node = at.specifier ? at.specifier.local : (at.unit.declaration ?? at.unit).id;
  if (node?.type !== 'Identifier') return undefined;
  const name = unused(text, 'ownRevalidate');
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

/** A page or layout that is only another file's component: `export default Shell` or `export { default } from "./shell"`. */
function passedOn(plan, module) {
  const { program, file } = module;
  const named = (node) => node?.name ?? node?.value;
  const own = program.body.find((item) => item.type === 'ExportDefaultDeclaration');
  const listed = program.body.find((item) => item.type === 'ExportNamedDeclaration' && item.specifiers.some((part) => named(part.exported) === 'default'));
  const part = listed?.specifiers.find((one) => named(one.exported) === 'default');
  const statement = own ?? listed;
  const local = own ? unwrap(own.declaration).name : listed && !listed.source ? named(part.local) : undefined;
  let at = listed?.source ? { file: plan.project.resolve(file, listed.source.value), name: named(part.local) } : undefined;
  if (local) for (const { node, target } of module.imports) {
    const from = node?.type === 'ImportDeclaration' && node.specifiers.find((one) => one.local.name === local);
    if (from && target && from.type !== 'ImportNamespaceSpecifier') at = { file: target, name: from.type === 'ImportDefaultSpecifier' ? 'default' : named(from.imported) };
  }
  if (!at?.file || !isScript(at.file) || (listed && listed.specifiers.length > 1)) return undefined;
  at = origin(plan.project, at.file, at.name);
  return { passed: at, statement, client: plan.project.module(at.file).client };
}
/** What another file's component reads from its props: names, or undefined when that isn't plain. */
function propsOf(plan, { file, name }) {
  const { program } = plan.project.module(file);
  const plain = (node) => {
    const value = unwrap(node);
    if (isFunction(value)) return value;
    if (value?.type !== 'Identifier') return undefined;
    return plain(program.body.flatMap((item) => { const at = item.declaration ?? item; return at.declarations ? at.declarations.filter((one) => one.id.name === value.name).map((one) => one.init) : isFunction(at) && at.id?.name === value.name ? [at] : []; })[0]);
  };
  const fn = name === 'default' ? plain(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration) : plain({ type: 'Identifier', name });
  const [param] = fn?.params ?? [];
  if (!fn) return undefined;
  if (!param) return [];
  return param.type === 'ObjectPattern' && param.properties.every((item) => item.type === 'ObjectProperty' && keyOf(item)) ? param.properties.map(keyOf) : undefined;
}
/** The page or layout that draws it. Its import goes: nothing else here uses it. */
function drawPassed(plan, api, found, type, layout) {
  const { passed, client, statement } = found;
  const props = propsOf(plan, passed);
  if (!props) { api.block(statement, 'write the props this component reads as { children }, or render it from a function in this file'); return; }
  if (props.some((name) => name !== 'children' && (name !== 'params' || !client))) { api.block(statement, `this component reads ${props.filter((name) => name !== 'children').join(', ')}. Render it from a function in this file, and pass what it needs`); return; }
  const params = props.includes('params') && type !== '{}';
  if (!client) {
    const from = relativeImport(api.out, serverModule(plan, passed.file));
    api.head.push(`import ${passed.name === 'default' ? 'Component' : `{ ${passed.name} as Component }`} from ${JSON.stringify(from)};`);
  }
  const made = client && island(plan, passed.file, passed.name);
  if (made) api.head.push(`import { ${made.id} } from ${JSON.stringify(relativeImport(api.out, made.file))};`);
  if (params) plan.unrendered.add(made.id);
  const tag = made ? made.id : 'Component';
  const json = made ? ` json=${params ? `{JSON.stringify({ params: ${nextParams(api.route)} })}` : '"{}"'}` : '';
  const given = [...(layout ? [['children', 'ReactNode']] : []), ...(params ? [['params', type]] : [])];
  if (layout) api.types.add('ReactNode');
  // A layout always has its page in it, wherever the component puts it.
  api.default = `\nexport default function ${layout ? 'Layout' : 'Page'}(${given.length ? `{ ${given.map(([name]) => name).join(', ')} }: { ${given.map((one) => one.join(': ')).join('; ')} }` : ''}) {\n  return <${tag}${json}${layout ? `>{children}</${tag}>` : ' />'};\n}\n`;
}

/** The default export as a named function, whatever form it was written in. */
function component(plan, api) {
  const { module } = api;
  const statement = module.program.body.find((item) => item.type === 'ExportDefaultDeclaration');
  const passed = passedOn(plan, module);
  if (passed) return passed;
  if (!statement) { api.block(module.program, 'this file has no default export'); return undefined; }
  let node = unwrap(statement.declaration);
  let name = node.id?.name;
  if (node.type === 'Identifier') { name = node.name; node = unwrap(module.program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).find((item) => item.id?.name === name)); if (node?.type === 'VariableDeclarator') node = unwrap(node.init); }
  if (!isFunction(node)) { api.block(statement, 'export the component as a plain function'); return undefined; }
  return { statement, node, name };
}

const EXPORTS = new Set([...SETTINGS, 'metadata', 'generateMetadata', 'viewport', 'generateViewport']);
/** Exports Next.js reads must be written in the file, one at a time, to be found here. */
function plainExports(api, passed) {
  for (const statement of api.module.program.body) {
    if (statement.exportKind === 'type') continue;
    if (statement === passed) continue;
    if (statement.type === 'ExportAllDeclaration' || (statement.type === 'ExportNamedDeclaration' && !statement.declaration)) { api.block(statement, 'write this export in the file itself, so its settings can be read'); continue; }
    const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : undefined;
    if (!node || /^TS/.test(node.type)) continue;
    const names = node.declarations ? node.declarations.map((item) => item.id.name) : [node.id.name];
    if (names.length > 1 || !names[0]) api.block(statement, 'export one name per statement, so its settings can be read');
    else if (!EXPORTS.has(names[0])) api.block(statement, `\`${names[0]}\` has no equivalent on a SpacePress page. Move it to another file`);
  }
}
/** Match only this function's prop, including a destructured alias, never a shadowed name. */
function propRead(api, param, key) {
  const { parameters } = uses(api.module.program);
  const local = param?.properties?.find((item) => keyOf(item) === key)?.value;
  return (node) => param?.type === 'Identifier'
    ? node.type === 'MemberExpression' && !node.computed && node.property.name === key && parameters.get(node.object) === param
    : Boolean(local) && parameters.get(node) === local;
}
/** Next.js passes params as promises. SpacePress passes the values. */
function settle(api, fn, type) {
  const { edits, module } = api;
  const [param] = fn.params;
  if (param) {
    const end = param.typeAnnotation?.end ?? param.end;
    const start = param.typeAnnotation?.start ?? param.end;
    edits.replace(start, end, `: ${type}`);
  }
  const params = propRead(api, param, 'params');
  const search = propRead(api, param, 'searchParams');
  walk(fn.body, (node) => {
    const inner = node.type === 'AwaitExpression' ? node.argument : node.type === 'CallExpression' && (node.callee.name === 'use' || node.callee.property?.name === 'use') ? node.arguments[0] : undefined;
    if (inner && (params(inner) || search(inner))) edits.replace(node.start, node.end, module.text.slice(inner.start, inner.end));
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
  const aliases = new Set([param?.properties?.find((item) => keyOf(item) === 'searchParams')?.value?.name ?? 'searchParams']);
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

/**
 * What Next.js reads for the <head>, as SpacePress's own `metadata`. The app's code stays as it is: Next.js's fields are
 * SpacePress's too, and `merge: "next"` in the root layout joins them as Next.js does. `spacepress check` finds a wrong
 * field or form, since what is returned has the type `Metadata`. Returns the statements to keep, and the query values read.
 */
function metadata(plan, api, type, { root = false } = {}) {
  const own = nextParamsType(api.route);
  const { module, edits } = api;
  const roots = [];
  const keys = new Set();
  const parts = {};
  for (const statement of module.program.body) {
    const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const item = node?.type === 'VariableDeclaration' ? node.declarations[0] : node;
    const [, made, name] = /^(generate)?(metadata|viewport)$/i.exec(item?.id?.name ?? '') ?? [];
    if (!name || !(made ? /^generate[MV]/ : /^[mv]/).test(item.id.name)) continue;
    roots.push(statement);
    const kind = name.toLowerCase();
    const Type = kind === 'metadata' ? 'Metadata' : 'Viewport';
    if (!made) {
      const value = evaluate(item.init, plan.project.scopeAt(module.file, item.init));
      const reads = uses(module.program).found.filter((use) => use.name === kind && use.node !== item.id);
      // Worked out while the page is made, as when it reads another file's function.
      const fixed = value && typeof value === 'object';
      if (fixed) parts[kind] = { value }; else api.types.add(Type);
      if (reads.length) {
        // What this file reads under the name is the app's own object. SpacePress's `metadata` has more, and can be a function.
        // Like any other value of the file, it is made in the build or once per request (`load.mjs`).
        const own = unused(module.text, kind === 'metadata' ? 'ownMetadata' : 'ownViewport');
        edits.replace(statement.start, node.start, '');
        edits.replace(item.id.start, item.id.start + kind.length, own);
if (!fixed) parts[kind] = { call: own };
        for (const { node: name, parent } of reads) edits.replace(name.start, name.start + kind.length, parent?.type === 'ObjectProperty' && parent.shorthand ? `${kind}: ${own}` : own);
      } else if (fixed) edits.remove(statement);
      else {
        parts[kind] = { call: `${kind}Of()` };
        edits.replace(statement.start, statement.end, () => `const ${kind}Of = (): ${Type} => (${edits.render(item.init.start, item.init.end)});`);
      }
      continue;
    }
    const fn = isFunction(node) ? node : unwrap(item.init);
    if (!isFunction(fn)) { api.block(statement, `write ${item.id.name} as a function in this file`); continue; }
    if (fn.params.length > 1) api.block(fn.params[1], `${item.id.name} can't read what the layouts above it set. Import that value from the file it comes from`);
    const queries = fn.params.length && /searchParams/.test(module.text.slice(fn.start, fn.end)) ? searchKeys(plan, api, fn) : [];
    for (const key of queries) keys.add(key);
    settle(api, fn, `{ params: ${own}${queries.length ? `; searchParams: { ${queries.map((key) => `${JSON.stringify(key)}?: string`).join('; ')} }` : ''} }`);
    api.types.add(Type);
    const returns = `: ${fn.async ? `Promise<${Type}>` : Type}`;
    if (fn.returnType) edits.replace(fn.returnType.start, fn.returnType.end, returns);
    // `const generateMetadata: GenerateMetadata = …` has its types on the name.
    else if (fn.body.type === 'BlockStatement' && module.text.slice(fn.params.at(-1)?.end ?? fn.start, fn.body.start).includes(')')) edits.insert(module.text.lastIndexOf(')', fn.body.start) + 1, returns);
    if (item.id.typeAnnotation) edits.replace(item.id.typeAnnotation.start, item.id.typeAnnotation.end, '');
    edits.replace(statement.start, node.start, '');
    walk(fn.body, (part) => {
      if (isFunction(part)) return false;
      if (part.type !== 'ReturnStatement') return;
      // `return notFound()` and `return redirect(...)` leave the function on their own.
      if (part.argument?.type === 'CallExpression' && ['notFound', 'redirect', 'permanentRedirect'].includes(part.argument.callee.name)) edits.replace(part.start, part.argument.start, '');
      else if (!part.argument) edits.replace(part.start, part.end, 'return {};');
    });
    const passes = [...(fn.params.length ? [given(api.route)] : []), ...(queries.length ? [`searchParams: { ${queries.map((key) => `${JSON.stringify(key)}: search[${JSON.stringify(key)}] ?? undefined`).join(', ')} }`] : [])];
    parts[kind] = { call: `${fn.async ? 'await ' : ''}${item.id.name}(${passes.length ? `{ ${passes.join(', ')} }` : ''})`, params: fn.params.length > 0, search: queries.length > 0 };
  }
  /** Written once every other change is known. */
  api.tail = () => {
    const more = { ...(api.headValues ? tags(api.headValues) : {}), ...(root && plan.manifest ? { manifest: plan.manifest } : {}), ...(root ? { merge: 'next' } : {}) };
    const documents = documentParts(plan, api);
    if (!parts.metadata && !parts.viewport && !Object.keys(more).length && !documents) return '';
    // The type finds a wrong field or form in a literal too.
    api.types.add('Metadata');
    if (![parts.metadata, parts.viewport, documents].some((part) => part?.call)) return `\nexport const metadata = ${source({ ...parts.metadata?.value, ...(parts.viewport ? { viewport: parts.viewport.value } : {}), ...documents?.value, ...more })} satisfies Metadata;\n`;
    const spread = (part) => part && (part.call ? `...(${part.call})` : Object.keys(part.value).length ? `...${source(part.value)}` : undefined);
    const fields = [spread(parts.metadata), parts.viewport && `viewport: ${parts.viewport.call ?? source(parts.viewport.value)}`, spread(documents), ...Object.entries(more).map(([key, value]) => `${key}: ${source(value)}`)].filter(Boolean);
    const all = [parts.metadata, parts.viewport, documents];
    const props = [...(all.some((part) => part?.params) ? [['params', type]] : []), ...(all.some((part) => part?.search) ? [['search', searchType([...keys])]] : [])];
    return `${documents?.code ?? ''}\nexport async function metadata(${props.length ? `{ ${props.map(([name]) => name).join(', ')} }: { ${props.map((prop) => prop.join(': ')).join('; ')} }` : ''}) {\n  return { ${fields.join(', ')} };\n}\n`;
  };
  return { roots, keys: [...keys] };
}
/** What generateMetadata and generateViewport get. */
const given = (route) => { const params = nextParams(route, false); return params === 'params' ? params : `params: ${params}`; };
const searchType = (keys) => `{ ${keys.map((key) => `${JSON.stringify(key)}: string | null`).join('; ')} }`;
const searchExport = (keys) => `\nexport const search = { ${keys.map((key) => `${JSON.stringify(key)}: f.text().optional()`).join(', ')} };`;

/** Tags a layout wrote itself. Next.js prints them beside the ones from its metadata. */
function tags({ meta, links }) {
  const list = meta.filter((item) => !item.charSet && !item.charset);
  const link = ({ hrefLang, crossOrigin, fetchPriority, precedence: _, ...item }) => ({ ...item, ...(hrefLang ? { hreflang: hrefLang } : {}), ...(fetchPriority ? { fetchpriority: fetchPriority } : {}), ...(crossOrigin === undefined ? {} : { crossorigin: crossOrigin === true || crossOrigin === 'anonymous' ? '' : crossOrigin }) });
  return { ...(list.length ? { meta: list } : {}), ...(links.length ? { links: links.map(link) } : {}) };
}

/**
 * The language and classes of the root layout's <html> and <body>. A class that depends on the request is worked out in
 * a function of its own, from the lines of the layout it reads.
 */
function documentParts(plan, api) {
  const found = Object.entries(api.document ?? {});
  if (!found.length) return undefined;
  if (found.every(([, item]) => typeof item.value === 'string')) return { value: Object.fromEntries(found.map(([name, item]) => [name, item.value]).filter(([, value]) => value)) };
  const { fn } = api;
  const { edits, module } = api;
  const needed = found.flatMap(([, item]) => typeof item.value === 'string' ? [] : [item.node]);
  const lines = fn.body.type === 'BlockStatement' ? fn.body.body.filter((item) => item.type !== 'ReturnStatement') : [];
  const kept = new Set();
  const names = new Set(needed.flatMap((node) => [...references(node)]));
  for (let more = true; more;) {
    more = false;
    for (const statement of lines) {
      if (kept.has(statement)) continue;
      const own = statement.type === 'VariableDeclaration' ? statement.declarations.flatMap((item) => [...bound(item.id)]) : statement.id ? [statement.id.name] : [];
      const writes = !own.length && [...references(statement)].some((name) => names.has(name));
      if (writes) { api.block(statement, 'a class of <html> or <body> depends on this line. Work the class out in one const'); return undefined; }
      if (!own.some((name) => names.has(name))) continue;
      kept.add(statement);
      for (const name of references(statement)) names.add(name);
      more = true;
    }
  }
  const [param] = fn.params;
  const whole = param?.type === 'Identifier' && names.has(param.name) ? param.name : undefined;
  const params = Boolean(whole) || names.has('params');
  const text = (node) => edits.render(node.start, node.end);
  const wait = lines.some((item) => kept.has(item) && module.text.slice(item.start, item.end).includes('await')) || needed.some((node) => module.text.slice(node.start, node.end).includes('await'));
  const code = `\n${wait ? 'async ' : ''}function documentClasses(${params ? `${whole ?? '{ params }'}: { params: ${nextParamsType(api.route)} }` : ''}) {\n${lines.filter((item) => kept.has(item)).map((item) => `  ${text(item)}\n`).join('')}  return { ${found.map(([name, item]) => `${name}: ${typeof item.value === 'string' ? JSON.stringify(item.value) : text(item.node)}`).join(', ')} };\n}\n`;
  return { code, params, call: `${wait ? 'await ' : ''}documentClasses(${params ? `{ params: ${nextParams(api.route)} }` : ''})` };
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
    else if (name === 'dynamic' && out && evaluate(value, plan.project.scopeAt(api.module.file, statement)) === 'force-dynamic') (plan.windows ??= new Map()).set(out, 0);
    else if (name === 'revalidate') {
      const seconds = evaluate(value, plan.project.scopeAt(api.module.file, statement));
      if (!out) plan.note(api.where(statement), 'revalidate was removed. This handler runs for each request');
      else if (typeof seconds === 'number' && seconds >= 0) (plan.windows ??= new Map()).set(out, Math.min(Math.ceil(seconds), plan.windows.get(out) ?? 31536000));
      else if (seconds !== false) plan.note(api.where(statement), 'revalidate was removed, because its value isn\'t a fixed number');
    }
  }
}

function page(plan, file, route, out) {
  const module = plan.project.module(file);
  const type = paramsType(route);
  if (module.client) return clientPage(plan, file, route, `${out}/page.tsx`);
  let tail = '';
  let made;
  serverModule(plan, file, `${out}/page.tsx`, (edits, _module, api) => {
    made = api;
    api.route = route;
    const found = component(plan, api);
    if (!found) return;
    const { node, statement } = found;
    plainExports(api, found.passed && statement);
    settings(plan, api, `${out}/page.tsx`);
    if (node?.params[0]?.properties?.some((item) => item.type === 'RestElement')) api.block(node.params[0], 'name each prop this page reads, instead of ...rest');
    if (node?.params[0]?.type === 'Identifier') walk(node.body, (part, [parent]) => { if (part.type === 'Identifier' && part.name === node.params[0].name && !(parent?.type === 'MemberExpression' && parent.object === part) && !(parent?.type === 'VariableDeclarator' && parent.init === part)) api.block(part, 'this passes every prop on, query included. Pass the values it needs'); });
    const head = metadata(plan, api, type);
    api.used = shake(module, [...(node ? [statement] : []), ...head.roots], edits, api.dropped, { refuse: api.block });
    api.page = node;
    if (!node) drawPassed(plan, api, found, type, false); else hoisted(plan, api, node);
    const reads = node?.params.length && /searchParams/.test(module.text.slice(node.start, node.end));
    const keys = reads ? searchKeys(plan, api, node) : [];
    if (node) settle(api, node, `{ params: ${nextParamsType(route)}${reads ? `; searchParams: { ${keys.map((key) => `${JSON.stringify(key)}?: string`).join('; ')} }` : ''} }`);
    if (node?.returnType) edits.replace(node.returnType.start, node.returnType.end, '');
    if (reads || head.keys.length) api.head.push('import { f } from "spacepress";', searchExport([...new Set([...keys, ...head.keys])]));
    if (reads || (node && readsParams(api, node))) {
      const name = inner(api, found, 'PageContent');
      // One that always leaves with notFound() or redirect() shows nothing. As a tag it has to say so.
      let answers = node.body.type !== 'BlockStatement';
      walk(node.body, (part) => { if (isFunction(part)) return false; if (part.type === 'ReturnStatement' && part.argument) answers = true; });
      if (!answers) edits.insert(node.body.end - 1, 'return null;\n');
      const query = reads ? ` searchParams={{ ${keys.map((key) => `${JSON.stringify(key)}: search[${JSON.stringify(key)}] ?? undefined`).join(', ')} }}` : '';
      tail = `\nexport default function ${unused(module.text, 'RoutePage')}({ params${reads ? ', search' : ''} }: { params: ${type}${reads ? `; search: ${searchType(keys)}` : ''} }) {\n  return <${name} params={${nextParams(route)}}${query} />;\n}\n`;
    }
  });
  append(plan, `${out}/page.tsx`, `${made?.default ?? ''}${tail}${made?.lateTail ?? ''}`);
  if (route.includes('[')) addresses(plan, file, out);
}
/** Whether a page or layout below a folder such as `[slug]` reads what the address has there. */
const readsParams = ({ route, module }, fn) => route.includes('[') && fn.params.length > 0 && /\bparams\b/.test(module.text.slice(fn.start, fn.end));
/** Leaves the app's component in the file under its own name, for the one SpacePress shows to render. */
function inner({ edits }, { statement, node, name }, other) {
  if (statement.declaration !== node) { edits.remove(statement); return name; }
  edits.replace(statement.start, node.start, name ? '' : `const ${other} = `);
  if (!name && node.type === 'FunctionDeclaration') edits.insert(node.end, ';');
  return name ?? other;
}
/** The addresses Next.js built this page for, in a file only the build reads: it draws their components ahead of time. */
function addresses(plan, file, out) {
  const module = plan.project.module(file);
  const statement = module.program.body.find((item) => item.type === 'ExportNamedDeclaration' && (item.declaration?.id?.name ?? item.declaration?.declarations?.[0].id.name) === 'generateStaticParams');
  if (!statement) return;
  // Leaving it out costs nothing but that HTML, so nothing in it stops the import.
  const { block } = plan;
  let refused = false;
  plan.block = () => { refused = true; };
  const before = new Map(plan.files);
  const servers = new Map(plan.server);
  try {
    serverModule(plan, file, `${out}/addresses.ts`, (edits, _module, api) => {
      api.used = shake(module, [statement], edits, api.dropped, { refuse: api.block });
      api.tail = () => '\nexport default () => generateStaticParams();\n';
    });
  } finally { plan.block = block; }
  if (refused) { plan.files = before; plan.server = servers; return; }
  append(plan, `${out}/addresses.ts`, '\nexport default () => generateStaticParams();\n');
}
const append = (plan, out, tail) => { if (tail) plan.files.set(out, `${plan.files.get(out).trimEnd()}\n${tail}`); };

function clientPage(plan, file, route, out) {
  const type = paramsType(route);
  plan.moved.add(file);
  claimRoute(plan, out, file);
  browserModule(plan, file, { prepare(edits, module) {
    const api = { edits, module, block: (node, reason) => plan.block(file, reason) };
    const found = component(plan, api);
    if (found?.passed) { plan.block(file, 'write this page\'s component in this file, or leave out "use client"'); return; }
    if (found) { if (/searchParams/.test(module.text.slice(found.node.params[0]?.start ?? 0, found.node.params[0]?.end ?? 0))) plan.block(file, 'read the query with useSearchParams() in this browser page'); settle(api, found.node, `{ params: ${nextParamsType(route)} }`); }
  } });
  const made = island(plan, file, 'default');
  const dynamic = type !== '{}';
  if (dynamic) plan.unrendered.add(made.id);
  plan.origins.set(out, file);
  plan.files.set(out, `import { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};\n\nexport default function Page(${dynamic ? `{ params }: { params: ${type} }` : ''}) {\n  return <${made.id}${dynamic ? ' key={JSON.stringify(params)}' : ''} json=${dynamic ? `{JSON.stringify({ params: ${nextParams(route)} })}` : `{${JSON.stringify('{"params":{}}')}}`} />;\n}\n`);
}

function layout(plan, file, route, out) {
  const module = plan.project.module(file);
  const type = paramsType(route);
  if (module.client) { clientLayout(plan, file, route, type, `${out}/layout.tsx`); return; }
  let made;
  serverModule(plan, file, `${out}/layout.tsx`, (edits, _module, api) => {
    made = api;
    api.route = route;
    const found = component(plan, api);
    if (!found) return;
    plainExports(api, found.passed && found.statement);
    settings(plan, api, `${out}/layout.tsx`);
    const views = found.node ? [found.node] : found.client ? [] : [{ type: 'Identifier', name: found.passed.name, from: found.passed }];
    layoutGuard(plan, file, module.program.body.filter((item) => item.type === 'ExportNamedDeclaration' && item.declaration && !/^(TS|undefined)/.test(String(item.declaration.type)) && (item.declaration.id?.name ?? item.declaration.declarations?.[0].id.name) !== 'generateStaticParams'), views);
    const head = metadata(plan, api, type, { root: !route });
    if (head.keys.length) api.block(module.program, 'a layout has no searchParams, in Next.js either');
    api.used = shake(module, [...(found.node ? [found.statement] : []), ...head.roots], edits, api.dropped, { refuse: api.block });
    if (!found.node) {
      if (!route) { api.block(found.statement, 'write the root layout, with its <html> and <body>, in this file'); return; }
      drawPassed(plan, api, found, type, true);
      return;
    }
    api.fn = found.node;
    if (!route) api.document = {};
    api.types.add('ReactNode');
    settle(api, found.node, `{ children: ReactNode; params: ${nextParamsType(route)} }`);
    if (found.node.returnType) edits.replace(found.node.returnType.start, found.node.returnType.end, '');
    if (readsParams(api, found.node)) api.default = `\nexport default function ${unused(module.text, 'RouteLayout')}({ children, params }: { children: ReactNode; params: ${type} }) {\n  return <${inner(api, found, 'LayoutContent')} params={${nextParams(route)}}>{children}</${found.name ?? 'LayoutContent'}>;\n}\n`;
    hoisted(plan, api, found.node);
    const root = stripDocument(plan, api, file);
    if (out === 'sp/app') rootLayout(plan, api);
    else if (route && root) plan.block(file, 'this app has more than one <html> layout. SpacePress prints one document: merge them');
  });
  append(plan, `${out}/layout.tsx`, `${made?.default ?? ''}${made?.lateTail ?? ''}`);
}

/** A "use client" layout is an island around the page. The page was always sent to the browser with it. */
function clientLayout(plan, file, route, type, out) {
  if (!route) { plan.block(file, 'the root layout runs in the browser. Move its hooks into a component it renders, and keep the layout on the server'); return; }
  let params = false;
  plan.moved.add(file);
  claimRoute(plan, out, file);
  browserModule(plan, file, { prepare(edits, module) {
    const api = { edits, module, block: (node, reason) => plan.block(file, reason) };
    const found = component(plan, api);
    if (!found) return;
    if (found.passed) { plan.block(file, 'write this layout\'s component in this file, or leave out "use client"'); return; }
    params = type !== '{}' && /\bparams\b/.test(module.text.slice(found.node.start, found.node.end));
    if (params) settle(api, found.node, `{ children?: React.ReactNode; params: ${nextParamsType(route)} }`);
  } });
  const made = island(plan, file, 'default');
  if (params) plan.unrendered.add(made.id);
  plan.origins.set(out, file);
  plan.files.set(out, `import type { ReactNode } from "spacepress/app";\nimport { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};\n\nexport default function Layout({ children${params ? ', params' : ''} }: { children: ReactNode${params ? `; params: ${type}` : ''} }) {\n  return <${made.id} json=${params ? `{JSON.stringify({ params: ${nextParams(route)} })}` : '"{}"'}>{children}</${made.id}>;\n}\n`);
}

/** React puts a <link> or <meta> written in the page's markup into the <head>. So do these, when they are always there. */
function hoisted(plan, api, fn) {
  const { edits, module } = api;
  walk(fn.body, (node, ancestors) => {
    if (isFunction(node)) return false;
    if (node.type !== 'JSXElement' || !['link', 'meta'].includes(tagName(node)) || ancestors.some((item) => item.type === 'JSXElement' && tagName(item) === 'head')) return;
    const always = ancestors.slice(0, ancestors.findIndex((item) => item === fn.body)).every((item) => ['JSXElement', 'JSXFragment', 'ReturnStatement', 'ParenthesizedExpression'].includes(item.type));
    const values = always && headTag(plan, module.file, node);
    if (!values || (tagName(node) === 'meta' && /robots|bot\b/i.test(values.name))) { api.block(node, `write this <${tagName(node)}> in the page's metadata: it has to be there on every request, with fixed values`); return false; }
    (api.headValues ??= { meta: [], links: [] })[tagName(node) === 'link' ? 'links' : 'meta'].push(values);
    edits.replace(node.start, node.end, /^JSX(Element|Fragment)$/.test(ancestors[0]?.type) ? '' : 'null');
    return false;
  });
}

function simple(plan, file, out) {
  const module = plan.project.module(file);
  if (module.client) { const made = island(plan, file, 'default'); plan.origins.set(out, file); plan.files.set(out, `import { ${made.id} } from ${JSON.stringify(relativeImport(out, made.file))};\n\nexport default function Page() {\n  return <${made.id} json="{}" />;\n}\n`); return; }
  let made;
  serverModule(plan, file, out, (edits, _module, api) => {
    made = api;
    api.route = '';
    const found = component(plan, api);
    if (!found) return;
    const { roots } = metadata(plan, api, '{}');
    api.used = shake(module, [...(found.node ? [found.statement] : []), ...roots], edits, api.dropped, { refuse: api.block });
    if (found.node) hoisted(plan, api, found.node); else drawPassed(plan, api, found, '{}', false);
  });
  append(plan, out, `${made?.default ?? ''}${made?.lateTail ?? ''}`);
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

/** NextRequest adds a parsed URL and cookies to the Web Request. */
function nextMember(api, request) {
  const { edits, module } = api;
  return (node, parent, outer) => {
    if (node.computed) return false;
    const field = node.property.name;
    const read = parent.type === 'MemberExpression' && !parent.computed && parent.object === node && parent.property.name;
    if (field === 'nextUrl' && read === 'pathname') edits.replace(parent.start, parent.end, request.name + '.path');
    // requestBody handles the destructuring once, at the declarator.
    else if (field === 'nextUrl' && parent.type === 'VariableDeclarator') return true;
    else if ((field === 'cookies' && ['get', 'has', 'getAll'].includes(read)) || (field === 'headers' && read === 'has')) {
      const args = outer?.type === 'CallExpression' && outer.callee === parent ? outer.arguments : undefined;
      // Next also accepts a filter in getAll. Dropping that filter would return unrelated cookies.
      if (read === 'getAll' ? args?.length !== 0 : args?.length !== 1 || args[0].type !== 'StringLiteral') {
        api.block(parent, read === 'getAll' ? 'cookies.getAll() takes no filter in SpacePress. Read one cookie with cookies.get("name")' : `call ${field}.${read}() with a fixed name`);
        return true;
      }
      const local = unused(module.text, 'request' + (field === 'cookies' ? 'Cookies' : 'Headers'));
      const statement = `import { ${field} as ${local} } from "spacepress/server";`;
      if (!api.head.includes(statement)) api.head.push(statement);
      edits.replace(node.start, node.end, local + '()');
    } else return false;
    return true;
  };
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
        api.types.add('RouteRequest');
        edits.replace(request.typeAnnotation?.start ?? request.end, context?.end ?? request.end, ': RouteRequest');
        requestBody(api, fn, request, nextMember(api, request));
      }
      if (fn.returnType) edits.replace(fn.returnType.start, fn.returnType.end, '');
      if (context) {
        // The URL's params come on the request, so the second argument goes away.
        const params = propRead(api, context, 'params');
        const { parameters } = uses(module.program);
        if (context.type !== 'Identifier' && (context.type !== 'ObjectPattern' || context.properties.some((item) => keyOf(item) !== 'params' || item.value.type !== 'Identifier'))) {
          api.block(context, 'name the route context or destructure { params } in this handler');
          continue;
        }
        walk(fn.body, (part) => {
          if (params(part) || (part.type === 'AwaitExpression' && params(part.argument))) {
            edits.replace(part.start, part.end, requestParams(request.name, route));
            return false;
          }
          if (parameters.get(part) === context) api.block(part, 'read the route parameters from context.params instead of passing the whole context');
        });
      }
    }
    if (!roots.length) api.block(module.program, 'found no request handlers in this file');
    api.used = shake(module, roots, edits, api.dropped, { refuse: api.block });
    api.used.delete('NextRequest');
    api.head.push('\nexport const access = "anyone";');
    const imports = declared(module.program);
    for (const { name, node, parent, part, statement } of uses(module.program).found) {
      const binding = imports.get(name);
      if (binding?.statement.source?.value !== 'next/server' || binding.specifier?.imported?.name !== 'NextResponse' || api.dropped.has(part) || api.dropped.has(statement)) continue;
      if (parent?.type === 'MemberExpression' && ['next', 'rewrite'].includes(parent.property.name)) api.block(node, `NextResponse.${parent.property.name}() only works in a proxy`);
      edits.replace(node.start, node.end, 'Response');
    }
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
