// Files beside the app that change how requests are answered: host rules, server entries, build config.
import { isBuiltin } from 'node:module';
import { posix } from 'node:path';
import { effects, evaluate, isFunction, keyOf, line, property, unwrap, walk } from './ast.mjs';
import { isScript, manifestAt } from './project.mjs';
import { sameRobots } from './robots.mjs';
import { onlyForwards, onlyStarts } from './own-server.mjs';
import { isType } from './scope.mjs';
import { atLoad, mayMatter } from './serverjs.mjs';
import { importedNames, returned, simple, simpleStatements } from './simple.mjs';

const VERCEL = new Set(['$schema', 'framework', 'buildCommand', 'devCommand', 'installCommand', 'ignoreCommand', 'outputDirectory', 'regions', 'functions', 'git', 'github', 'public', 'fluid', 'build', 'env']);

/** Whether a file starts the framework itself, as a custom server or a host's function does. */
export function startsFramework(project, file) {
  if (!isScript(file) || /(^|\/)(tests?|__tests__|e2e)\/|\.(test|spec|config)\./.test(file)) return false;
  let imports;
  try { ({ imports } = project.module(file)); } catch { return false; }
  return imports.some((item) => !item.typeOnly && !item.target && /^(next$|next\/dist\/|vinxi|nitro|@tanstack\/react-start\/server)/.test(item.source)) || /\brequire\(\s*["']next["']/.test(project.read(file));
}
const ENV = '(?:(?:npx |cross-env |(?:NODE_ENV|PORT)=\\w+ )*)';
const TOOL = '(?:(?:--project|-[Pp]) (?:\\./)?tsconfig[\\w.-]*\\.json )?';
/**
 * Leaves out a server that only starts Next.js, with the settings of the tools that ran it. Anything
 * around it can load more code first, so every command and setting has to be one of a few known ones.
 */
function plainServers(plan) {
  const { project } = plan;
  // In another folder, Next.js could read another config.
  const found = plan.framework === 'Next.js' ? project.files.filter((file) => !file.includes('/') && startsFramework(project, file) && onlyStarts(project.module(file).program)) : [];
  if (!found.length) return;
  const escaped = (name) => name.replace(/[^\w/]/g, '\\$&');
  const own = found.map(escaped).join('|');
  const stems = found.map((name) => escaped(name.replace(/\.\w+$/, ''))).join('|');
  const runs = new RegExp(`^${ENV}(?:(?:node|nodemon|ts-node|tsx) ${TOOL}(?:\\./)?(?:${own})|node (?:\\./)?dist/(?:${stems})\\.js|nodemon)$`);
  const compiles = new RegExp(`^${ENV}tsc ${TOOL.replace(/\?$/, '').replace(' )', ')')}$`);
  const plain = (text) => text.split('&&').map((part) => part.trim().replace(/\s+/g, ' ')).every((part) => runs.test(part) || compiles.test(part) || new RegExp(`^${ENV}next( |$)`).test(part));
  const concerns = (text) => new RegExp(`(^|[\\s/"'])(${own}|(${stems})(?=["'\\s]|$)|nodemon|ts-node)|\\bdist/(${stems})\\b`).test(text);
  const odd = Object.entries(project.manifest.scripts ?? {}).some(([name, text]) => (/^(dev|start)$/.test(name) || concerns(text)) && !plain(text)) || project.manifest.nodemonConfig || project.manifest['ts-node'];
  const settings = [];
  const strange = project.files.some((file) => {
    if (found.includes(file) || /(^|\/)(package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|\.gitignore|\.env[\w.]*)$|\.(mdx?|txt|map|css|s[ac]ss|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp[34]|webm|zip)$/i.test(file)) return false;
    if (/^nodemon\.json$/.test(file)) { const { exec, ...rest } = project.json(file); settings.push(file); return (exec !== undefined && !(typeof exec === 'string' && plain(exec) && !/&&/.test(exec))) || Object.keys(rest).some((key) => !/^(watch|ext|\$schema)$/.test(key)); }
    if (/(^|\/)tsconfig[\w.-]*\.json$/.test(file)) {
      const { include, files, ...rest } = project.json(file);
      const list = [include ?? [], files ?? []].flat().map((name) => String(name).replace(/^\.\//, ''));
      if (list.length && list.every((name) => found.includes(name))) settings.push(file);
      return Boolean(rest['ts-node']);
    }
    if (/^nodemon|^\.nodemon|^\.mocharc/.test(file)) return true;
    const text = project.read(file);
    // `CMD ["node", "-r", "./guard.js", "server.js"]`, a shell script or a process manager's file.
    return /node[-_]options/i.test(text) || new RegExp(`(^|[\\s/"'\`])(${own})(?![\\w.])|\\bdist/(${stems})\\b|\\bnode\\b[^\\n]*[\\s"'/](${stems})(?![\\w-])`, 'm').test(isScript(file) ? text.replace(/^\s*import\b[^\n]*/gm, '') : text);
  });
  if (odd || strange) return;
  for (const file of found) { plan.servers.add(file); plan.note(file, 'left out: it only started Next.js and passed every request on. WordPress serves the site now'); }
  for (const file of settings) { plan.servers.add(file); plan.note(file, 'left out: it only told a tool how to run that server'); }
  for (const file of plan.servers) plan.moved.add(file);
}

/** Host config stays in the project, but its rules stop applying. */
export function hostRules(plan) {
  const { project } = plan;
  plainServers(plan);
  if (project.has('vercel.json')) {
    let keys;
    try { keys = Object.keys(JSON.parse(project.read('vercel.json'))).filter((key) => !VERCEL.has(key)); } catch { keys = ['contents']; }
    if (keys.length) plan.block('vercel.json', `its ${keys.join(', ')} won't apply to a WordPress site. Move them into pages, route.ts files or your new host's rules, then remove them`);
  }
  // An nginx file that only serves static files and compresses them sets no rule a visitor could notice.
  const PLAIN = new Set(['worker_processes', 'worker_connections', 'pid', 'events', 'http', 'server', 'include', 'default_type', 'access_log', 'error_log', 'sendfile', 'tcp_nopush', 'tcp_nodelay', 'keepalive_timeout', 'types', 'gzip', 'gzip_types', 'gzip_min_length', 'gzip_vary', 'gzip_proxied', 'gzip_comp_level', 'listen', 'server_name', 'root', 'index', 'location', 'try_files', 'error_page', 'internal', 'expires', 'client_body_temp_path', 'proxy_temp_path', 'fastcgi_temp_path', 'uwsgi_temp_path', 'scgi_temp_path']);
  const plainNginx = (file) => /(^|\/)nginx\.conf$/.test(file) && project.read(file).replace(/#[^\n]*/g, '').replace(/rewrite \^\/\(\.\+\)\/\$ \/\$1\.html break;|add_header Cache-Control [^;]*;/g, '').split(/[;{}]/).every((part) => !part.trim() || PLAIN.has(part.trim().split(/\s+/)[0]));
  // public/ is served, except for addresses WordPress answers itself.
  if (project.has('public/robots.txt')) sameRobots(plan, 'public/robots.txt');
  for (const file of ['public/sitemap.xml', 'public/llms.txt']) if (project.has(file)) plan.note(file, `no longer served: WordPress answers /${file.slice('public/'.length)} itself. Check its version before you launch`);
  for (const file of project.files) {
    if (file === 'firebase.json' && onlyForwards(project.json(file)) && [...plan.servers].some((name) => new RegExp(`\\bexports\\.${project.json(file).hosting.rewrites[0].function.replace(/\W/g, '\\$&')}\\s*=`).test(project.read(name)))) { plan.moved.add(file); plan.note(file, 'left out: it only sent every address to the function that ran Next.js. Scripts that call the firebase command no longer have a site to deploy'); continue; }
    if (plainNginx(file)) { plan.note(file, 'this server config is no longer used. It only served the exported files'); continue; }
    if (/^(functions|netlify|api|edge-functions)\/.+\.[cm]?[jt]sx?$|^(public\/)?(_worker\.js(\/.*)?|_routes\.json|\.htaccess|web\.config)$|^(staticwebapp\.config\.json|firebase\.json|nginx\.conf|Caddyfile|amplify\.yml|customHttp\.yml)$/.test(file)) plan.block(file, 'this runs or sets rules at your current host, and won\'t apply to a WordPress site. Move what it does into the app, then remove it');
    if (/^wrangler\.(toml|jsonc?)$/.test(file)) { const main = /["']?main["']?\s*[=:]\s*["']([^"']+)["']/.exec(project.read(file))?.[1]; if (main && !main.startsWith('@tanstack/')) plan.block(file, `it starts ${main}, which handles every request. Move what that does into the app, then remove it`); }
    if (/^vercel\.[cm]?[jt]s$/.test(file) || /^(public\/)?_(headers|redirects)$/.test(file) || (/^netlify\.toml$/.test(file) && /^\s*\[\[?(headers|redirects|edge_functions)/m.test(project.read(file)))) plan.block(file, 'these host rules won\'t apply to a WordPress site. Move them into pages, route.ts files or your new host\'s rules, then remove them');
  }
}

const RULES = new Set(['routeRules', 'entry', 'headers', 'redirects', 'rewrites', 'proxy', 'basicAuth', 'middleware', 'handlers', 'serverHandlers', 'devHandlers', 'define', 'alias', 'base', 'baseURL', 'errorHandler', 'runtimeConfig', 'modules', 'serverDir', 'scanDirs']);
const PLUGINS = /^(vite|vitest\/config|vite-tsconfig-paths|nitro(\/.*)?|vinxi(\/.*)?|node:.*|path|url|@tanstack\/.*|@vitejs\/.*|@tailwindcss\/.*|@cloudflare\/vite-plugin)$/;
/** Vite, Nitro and Start config. Refused when it sets request rules; dropped plugins are named. */
export function buildConfig(plan, file) {
  const { program, imports } = plan.project.module(file);
  const found = new Set();
  walk(program, (node) => { if (/^Object(Property|Method)$/.test(node.type) && RULES.has(keyOf(node))) found.add(keyOf(node)); });
  const START = new Set(['target', 'customViteReactPlugin', 'spa', 'sitemap', 'prerender', 'pages']);
  walk(program, (node) => { if (node.type === 'CallExpression' && node.callee.name === 'tanstackStart') for (const item of node.arguments[0]?.properties ?? (node.arguments[0] ? [undefined] : [])) if (!START.has(item && keyOf(item)) && !(item && keyOf(item) === 'srcDirectory' && /^(\.\/)?(src|app)\/?$/.test(item.value?.value ?? ''))) found.add((item && keyOf(item)) ?? 'tanstackStart options'); });
  walk(program, (node) => { if (/^Object(Property|Method)$/.test(node.type) && keyOf(node) === 'babel') babel(plan, file, node.value && evaluate(node.value, plan.project.scope(file))); });
  if (effects(program).length) plan.block(file, CHANGES);
  if (found.size) plan.block(file, `\`${[...found].join('`, `')}\` changes how this app is built or answers requests, and has no automatic equivalent. Move it, then remove it here`);
  const lost = imports.filter((item) => !item.typeOnly && (item.target || !PLUGINS.test(item.source))).map((item) => item.source);
  if (lost.length) plan.note(file, `left out, with what it loaded: ${lost.join(', ')}`);
  plan.moved.add(file);
}

const OPTIONS = new Set(['routeTree', 'scrollRestoration', 'scrollRestorationBehavior', 'defaultPreload', 'defaultPreloadDelay', 'defaultPreloadStaleTime', 'defaultStaleTime', 'defaultGcTime', 'defaultPendingMs', 'defaultPendingMinMs', 'defaultPendingComponent', 'defaultErrorComponent', 'defaultNotFoundComponent', 'defaultStructuralSharing', 'defaultViewTransition']);
/** What the template's server and browser entries import. */
const SERVER = { '@tanstack/react-start/server-entry': ['default', 'createServerEntry'], '@tanstack/react-start/server': ['createStartHandler', 'defaultStreamHandler', 'defaultRenderHandler'], '@tanstack/react-start/router-manifest': ['getRouterManifest'] };
const CLIENT = { react: ['StrictMode', 'startTransition'], 'react-dom/client': ['hydrateRoot', 'createRoot'], '@tanstack/react-start': ['StartClient'], '@tanstack/react-start/client': ['StartClient'] };
/** The file TanStack Start writes beside the router: the routes it found in the folder. */
const isTree = (file, target) => target === posix.join(posix.dirname(file), 'routeTree.gen.ts');
/** The names an entry file may use from an import. The router beside it is read as an entry file of its own. */
const trusted = (file, item, own) => !item.target ? (Object.hasOwn(own, item.source) ? own[item.source] : []) : isTree(file, item.target) ? ['routeTree'] : new RegExp(`^${posix.join(posix.dirname(file), 'router')}\\.[cm]?[jt]sx?$`).test(item.target) ? ['getRouter', 'createRouter'] : [];

/** Whether browser code only draws <StartClient> into the document. */
function opens(statements, imports, known = new Map(imports.filter((item) => !item.typeOnly).flatMap((item) => (item.node?.specifiers ?? []).map((part) => [part.local.name, part.imported?.name])))) {
  const is = (node, name) => node?.type === 'Identifier' && known.get(node.name) === name;
  const calls = (node, name, count) => node?.type === 'CallExpression' && is(node.callee, name) && node.arguments.length === count;
  const isDocument = (node) => node?.type === 'Identifier' && node.name === 'document' && !known.has('document');
  const kind = (raw) => {
    const node = unwrap(raw);
    if (node?.type === 'Identifier' && ['$place', '$root', '$router'].includes(known.get(node.name))) return known.get(node.name);
    if (isDocument(node)) return '$place';
    if (calls(node, 'getRouter', 0) || calls(node, 'createRouter', 0)) return '$router';
    if (calls(node, 'createRoot', 1) && kind(node.arguments[0]) === '$place') return '$root';
    return node?.type === 'CallExpression' && node.callee.type === 'MemberExpression' && !node.callee.computed && isDocument(node.callee.object) && node.callee.property.name === 'getElementById' && node.arguments.length === 1 && node.arguments[0].type === 'StringLiteral' ? '$place' : undefined;
  };
  const element = (raw) => {
    const node = unwrap(raw);
    if (node?.type === 'JSXText') return !node.value.trim();
    return node?.type === 'JSXElement' && ['StrictMode', 'StartClient'].includes(known.get(node.openingElement.name.name)) && node.children.every(element)
      && node.openingElement.attributes.every((item) => item.name?.name === 'router' && kind(item.value?.expression) === '$router');
  };
  return statements.every((item) => {
    if (isType(item) || item.type === 'EmptyStatement') return true;
    if (item.type === 'VariableDeclaration') return item.kind === 'const' && item.declarations.every(({ id, init }) => { const made = kind(init); if (id.type !== 'Identifier' || known.has(id.name) || !made) return false; known.set(id.name, made); return true; });
    const node = item.type === 'ExpressionStatement' && unwrap(item.expression);
    if (calls(node, 'startTransition', 1)) { const [fn] = node.arguments; return isFunction(fn) && !fn.async && !fn.generator && !fn.params.length && opens(fn.body.type === 'BlockStatement' ? fn.body.body : [{ type: 'ExpressionStatement', expression: fn.body }], imports, new Map(known)); }
    if (calls(node, 'hydrateRoot', 2)) return kind(node.arguments[0]) === '$place' && element(node.arguments[1]);
    return node?.type === 'CallExpression' && node.callee.type === 'MemberExpression' && !node.callee.computed && node.callee.property.name === 'render' && kind(node.callee.object) === '$root' && node.arguments.length === 1 && element(node.arguments[0]);
  });
}

/** Start's own entry files. Only the template's versions can go. */
export function startEntry(plan, file) {
  const { program, imports } = plan.project.module(file);
  const [, name] = /([\w-]+)\.\w+$/.exec(file);
  if (name === 'router') {
    const creates = new Set(imports.filter((item) => item.source === '@tanstack/react-router' && !item.target).flatMap((item) => item.node?.specifiers ?? []).filter((part) => part.imported?.name === 'createRouter').map((part) => part.local.name));
    const options = [];
    const makes = (node) => node?.type === 'CallExpression' && creates.has(node.callee.name) && node.arguments.length === 1 && options.push(unwrap(node.arguments[0])) > 0;
    // Functions among the options are components, which are noted below. Nothing calls them here.
    const passed = (node) => isFunction(node) || makes(node);
    const router = (fn) => { const names = importedNames(imports, () => false); const value = returned(fn, names, passed); return makes(value) || (value?.type === 'Identifier' && names.has(value.name)); };
    const declared = program.body.filter((item) => item.type !== 'ImportDeclaration' && !isType(item.declaration ?? item)).flatMap((item) => {
      const node = item.declaration ?? item;
      return node.type === 'VariableDeclaration' ? node.declarations.map((one) => ({ value: unwrap(one.init), out: item !== node })) : [{ value: unwrap(node), out: item !== node }];
    });
    const only = declared.every(({ value, out }) => isFunction(value) ? router(value) || !out : makes(value) || (value?.type === 'Identifier' && out));
    // What the file loads goes with it, too.
    const seen = new Set([file]);
    const silent = (one) => { if (seen.has(one)) return true; seen.add(one); const own = plan.project.module(one); return !atLoad(own.program).some((unit) => mayMatter(plan.project, one, unit)) && own.imports.every(loaded); };
    const loaded = (item) => item.typeOnly || (item.node?.specifiers?.length > 0 && (!item.target || !isScript(item.target) || isTree(file, item.target) || silent(item.target)));
    const other = options.length && options.every((item) => item?.type === 'ObjectExpression') ? options.flatMap((item) => item.properties).map((item) => keyOf(item) ?? 'spread').filter((key) => !OPTIONS.has(key)) : ['options'];
    if (other.length) plan.block(file, `the router's ${[...new Set(other)].join(', ')} ${other.length === 1 ? 'has' : 'have'} no automatic equivalent. Move what it does into the routes, then remove it`);
    // Another tree than the one the routes folder makes would have other pages.
    const tree = new Set(imports.filter((item) => item.target && isTree(file, item.target)).flatMap((item) => item.node?.specifiers ?? []).filter((part) => part.imported?.name === 'routeTree').map((part) => part.local.name));
    const own = options.every((item) => tree.has(unwrap(property(item, 'routeTree')?.value)?.name));
    if (!only || !own || !imports.every(loaded) || !options.every((item) => simple(item, new Map([...importedNames(imports, () => false), ...declared.length ? program.body.flatMap((one) => (one.declaration ?? one).declarations ?? [one.declaration ?? one]).filter((one) => one.id?.name).map((one) => [one.id.name, false]) : []]), isFunction))) plan.block(file, 'this file does more than create the router, and SpacePress has no router. Move the rest into the routes or a component, then remove it');
    for (const item of new Set(options.flatMap((one) => one?.properties ?? []))) if (['defaultErrorComponent', 'defaultNotFoundComponent'].includes(keyOf(item))) plan.note(file, `${keyOf(item)} was left out. ${keyOf(item) === 'defaultNotFoundComponent' ? 'Write sp/app/not-found.tsx for your own 404 page' : 'Write sp/app/error.tsx for your own error page'}`);
    plan.moved.add(file);
    return;
  }
  const known = imports.every((item) => item.typeOnly || (item.node?.specifiers?.length > 0 && item.names.every((part) => trusted(file, item, name === 'client' ? CLIENT : SERVER).includes(part))));
  const names = importedNames(imports, (_item, part) => part.imported?.name !== 'routeTree');
  const body = program.body.filter((item) => item.type !== 'ImportDeclaration').map((item) => item.type === 'ExportDefaultDeclaration' ? { type: 'ExpressionStatement', expression: item.declaration } : item.declaration ?? item);
  // start and global-middleware exist only to run code around every request.
  if (known && !['start', 'global-middleware'].includes(name) && (name === 'client' ? opens(body, imports) : simpleStatements(body, names))) { plan.moved.add(file); return; }
  plan.block(file, name === 'client' ? 'this file runs extra code when the site opens. Move it into a component or a .client.ts file, then delete it' : 'this file handles every request and may protect pages. Move what it does into access rules or route.ts files, then delete it');
}

const CHANGES = 'this config changes itself with code. Write it as one object, so its rules can be read';
const exported = (item) => item.expression?.type === 'AssignmentExpression' && item.expression.left.property?.name === 'exports';
/** What a config file exports, when nothing else in it runs and it exports once. */
function config(program) {
  const all = [...effects(program), ...program.body.filter((item) => item.type === 'ExportDefaultDeclaration')];
  return all.length === 1 && (exported(all[0]) ? all[0].expression.right : all[0].declaration) || undefined;
}
/** styled-components' build step turns a `css` prop into a component. */
function cssProp(plan, file) {
  for (const name of plan.project.files.filter((one) => isScript(one) && /\bcss\b/.test(plan.project.read(one)))) {
    const { program, text } = plan.project.module(name);
    // The step reads attributes only. Props spread into an element reach React as they are, here too.
    walk(program, (node) => { if (node.type === 'JSXAttribute' && node.name.name === 'css') plan.block(`${name}:${line(text, node.start)}`, `the styled-components step in ${file} turns this css prop into a component, and SpacePress's build doesn't run it. Write it as a styled component`); });
  }
}

/** Babel steps that only remove types, read syntax the importer reads too, or name classes for debugging. */
const STEPS = /^((babel-plugin-|@babel\/plugin-)?(transform-flow-strip-types|syntax-[\w-]+|react-compiler)|(babel-plugin-)?(styled-components|transform-typescript-metadata))$/;
/** SpacePress's build doesn't run Babel. A plugin can write code the app needs, such as compiled queries. */
function babel(plan, file, value) {
  if (/styled-components/.test(JSON.stringify(value))) cssProp(plan, file);
  const names = (list) => list === undefined ? [] : Array.isArray(list) ? list.map((item) => Array.isArray(item) && typeof item[0] === 'string' ? item[0] : item) : ['its settings'];
  const { presets, plugins, env, ...rest } = value && typeof value === 'object' ? value : { settings: true };
  const lost = [...names(presets).filter((item) => item !== 'next/babel'), ...(Array.isArray(presets) ? presets.filter((item) => Array.isArray(item) && item[0] === 'next/babel' && Object.keys(item[1] ?? {}).length).map(() => 'next/babel options') : []),
    ...names(plugins).filter((item) => typeof item !== 'string' || !STEPS.test(item)), ...Object.keys(env ?? {}).filter((name) => name !== 'test').map((name) => `env.${name}`), ...Object.keys(rest).filter((name) => name !== '$schema')];
  if (lost.length) plan.block(file, `SpacePress's build doesn't run Babel, so ${lost.map((item) => typeof item === 'string' ? item : 'a plugin it loads').join(', ')} would stop changing this app's code. Remove it if the site works without it`);
}
function babelConfig(plan) {
  const { project } = plan;
  if (project.manifest.babel) babel(plan, 'package.json', project.manifest.babel);
  for (const file of project.files.filter((name) => /^(\.babelrc(\.\w+)?|babel\.config\.\w+)$/.test(name))) {
    if (/^\.babelrc$|\.json$/.test(file)) { babel(plan, file, project.json(file)); continue; }
    const value = config(project.module(file).program);
    babel(plan, file, value && evaluate(value, project.scope(file)));
  }
}

/** Turbopack's own settings: other names for packages, and loaders for kinds of file. */
function turbopack(plan, file, settings, scope) {
  const { project } = plan;
  const refuse = (what) => plan.block(file, `next.config turbopack.${what} changes how the app is built and has no automatic equivalent. Remove it if the site works without it`);
  const installed = (name) => { try { return Boolean(manifestAt(`${project.root}/node_modules/${name}`)); } catch { return false; } };
  const NAME = /^(@[\w.-]+\/)?[\w.-]+$/;
  for (const item of unwrap(settings).properties ?? [undefined]) {
    const key = item && keyOf(item);
    if (key === 'root') continue;
    const rule = item?.value && evaluate(item.value, scope);
    if (key === 'resolveAlias') {
      // With the first package absent, an import this misses fails the build and can't load other code. Next.js and Node bring some of their own.
      const own = (name) => isBuiltin(name) || /^(server-only|client-only|next|react|react-dom|styled-jsx)$/.test(name);
      // webpack never reads these names, so the app it builds has the packages its code asks for.
      if (!rule || typeof rule !== 'object' || !ignoresWebpack(plan)) { refuse(key); continue; }
      for (const [from, to] of Object.entries(rule)) if (typeof to === 'string' && NAME.test(from) && NAME.test(to) && !own(from) && !installed(from) && installed(to)) project.rename(from, to); else refuse(`resolveAlias for ${from}`);
    } else if (key === 'resolveExtensions') {
      const other = Array.isArray(rule) ? rule.filter((name) => typeof name !== 'string' || /\..*\./.test(name)) : ['settings'];
      // The order picks a file only when two differ in nothing else.
      const listed = (name) => Array.isArray(rule) && rule.some((ending) => typeof ending === 'string' && name.endsWith(ending));
      const stems = project.files.filter((name) => (isScript(name) || listed(name)) && !name.endsWith('.d.ts')).map((name) => name.replace(/\.\w+$/, ''));
      if (other.some((name) => typeof name !== 'string' || project.files.some((one) => one.endsWith(name))) || new Set(stems).size < stems.length) refuse(key);
    } else if (key === 'rules') {
      for (const one of unwrap(item.value)?.properties ?? [undefined]) {
        const glob = one && keyOf(one);
        const ending = /^(\*\*\/)?\*((\.[\w-]+)+)$/.exec(glob ?? '')?.[2];
        if (!ending || project.files.some((name) => name.endsWith(ending))) refuse(`rules for ${glob ?? 'some files'}`);
      }
    } else refuse(key ?? 'settings');
  }
}
/** Next.js 16 builds with Turbopack, which never reads `webpack`, unless a script or a host's settings ask for webpack or Rspack. */
function ignoresWebpack({ project }) {
  const asks = (name) => !/(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lock)$|\.(mdx?|map|css|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp[34]|webm|zip)$/i.test(name) && /--webpack\b|rspack/i.test(project.read(name));
  try { return Number.parseInt(manifestAt(`${project.root}/node_modules/next`).version, 10) >= 16 && !project.files.some(asks); } catch { return false; }
}

const HARMLESS = new Set(['reactStrictMode', 'images', 'typescript', 'eslint', 'experimental', 'poweredByHeader', 'compress', 'productionBrowserSourceMaps', 'reactCompiler', 'cacheComponents', 'partialPrefetching', 'outputFileTracingRoot', 'transpilePackages', 'devIndicators', 'logging', 'output', 'allowedDevOrigins', 'pageExtensions', 'typedRoutes', 'distDir', 'swcMinify', 'assetPrefix', 'trailingSlash', 'skipTrailingSlashRedirect', 'staticPageGenerationTimeout', 'generateBuildId', 'onDemandEntries']);
/** Wrappers that only change how Next.js itself builds. */
const WRAPPERS = /^(next-rspack|@next\/bundle-analyzer|next-transpile-modules|@vanilla-extract\/next-plugin|@next\/mdx|@markdoc\/next\.js)$/;
/** Build steps for browser code. The first group changes nothing a visitor sees. */
const COMPILERS = { styledComponents: '', emotion: '', relay: null, removeConsole: 'console calls stay in the site', reactRemoveProperties: 'test attributes such as data-test stay in the HTML', define: null };

/** Reads next.config. Returns the fixed redirects and rewrites the routes should add. */
export function nextConfig(plan) {
  const rules = { redirects: [], rewrites: [], extensions: ['tsx', 'ts', 'jsx', 'js'] };
  babelConfig(plan);
  // `next build src/` runs in src/, and reads its settings there.
  const commands = Object.values(plan.project.manifest.scripts ?? {}).flatMap((text) => text.split(/&&|\|\||[;|&]/)).map((part) => part.trim().split(/\s+/)).map((words) => words.slice(words.findIndex((word) => !/^(npx|cross-env|\w+=\S*)$/.test(word)))).filter(([tool]) => tool === 'next');
  const inside = commands.filter((words) => words.slice(1).some((word) => /^(\.\/)?src\/?$/.test(word)));
  const under = inside.length > 0;
  if (under && inside.length < commands.length) plan.block('package.json', 'some scripts run Next.js in src/ and others in the project\'s own folder. Use one of them');
  const { files } = plan.project;
  for (const name of files) {
    if (under && /^(app|pages)\/|^next\.config\.\w+$/.test(name)) plan.block(name, 'Next.js runs in src/ here, so it never read this. Move it, or run Next.js from the project\'s own folder');
    else if (under && /^src\/(public\/|\.babelrc|babel\.config\.|\.env|vercel\.json|[jt]sconfig\.json)/.test(name)) plan.block(name, 'Next.js runs in src/ here, and reads this file there. Move it to the project\'s own folder, and run Next.js from there');
    else if (!under && /^src\/next\.config\.\w+$/.test(name)) plan.block(name, 'can\'t tell whether Next.js reads this config. Move it to the project\'s own folder, or delete it');
  }
  const file = files.find((name) => (under ? /^src\/next\.config\.\w+$/ : /^next\.config\.\w+$/).test(name));
  if (!file) return rules;
  const { program } = plan.project.module(file);
  const scope = plan.project.scope(file);
  let node = config(program);
  if (!node) { plan.block(file, CHANGES); return rules; }
  const { imports, text } = plan.project.module(file);
  const from = (name) => imports.find((item) => item.node?.specifiers?.some((part) => part.local.name === name))?.source ?? new RegExp(`\\b${name}\\s*=\\s*require\\(["']([^"']+)["']\\)`).exec(text)?.[1] ?? '';
  node = unwrap(node);
  // `withMDX(config)`, `wrap()(config)`, or `const withMDX = require("@next/mdx")()` before it.
  const maker = (callee) => callee.type === 'CallExpression' ? maker(callee.callee) : callee.name ?? '';
  // Whether MDX is compiled with no plugins, and by which compiler.
  const makers = [];
  walk(program, (item) => { if (item.type === 'CallExpression' && ((item.callee.type === 'CallExpression' && item.callee.callee.name === 'require' && item.callee.arguments[0]?.value === '@next/mdx') || (item.callee.type === 'Identifier' && imports.some((one) => one.source === '@next/mdx' && one.node?.specifiers?.some((part) => part.local.name === item.callee.name))))) makers.push(item); });
  while (node?.type === 'CallExpression' && node.arguments.length === 1 && WRAPPERS.test(from(maker(node.callee)))) node = unwrap(node.arguments[0]);
  if (node?.type === 'Identifier') { const { name } = node; node = unwrap(scope(name)?.node ?? program.body.flatMap((item) => item.declarations ?? []).find((item) => item.id.name === name)?.init); }
  if (node?.type !== 'ObjectExpression') { plan.block(file, 'this config is built by a function or a plugin. Remove the wrapper, or check that the site works without it'); return rules; }
  let rust;
  for (const item of node.properties) {
    const key = keyOf(item);
    const value = key === 'pageExtensions' ? evaluate(item.value, scope) : undefined;
    if (key === 'pageExtensions' && !(Array.isArray(value) && value.every((name) => /^([jt]sx?|mdx?|mdoc)$/.test(name)))) plan.block(file, 'pageExtensions renames route files. Use the plain names, such as page.tsx, then remove it');
    else if (key === 'pageExtensions') rules.extensions = value;
    if (key === 'basePath' && typeof evaluate(item.value, scope) === 'string') { plan.note(file, `basePath was removed. Pages move from ${evaluate(item.value, scope)}/… to /…. Set the site's folder in WordPress if you need it`); continue; }
    if (key === 'turbopack') { turbopack(plan, file, item.value, scope); continue; }
    if (key === 'experimental') { const own = evaluate(item.value, scope); rust = own && typeof own === 'object' ? own.mdxRs : 'unknown'; }
    if (key === 'experimental') for (const part of unwrap(item.value)?.properties ?? [undefined]) {
      const name = part && keyOf(part);
      if (name === 'turbo') turbopack(plan, file, part.value, scope);
      else if (!name || name === 'swcPlugins') plan.block(file, `next.config experimental.${name ?? 'settings'} changes how the app is built and has no automatic equivalent. Remove it if the site works without it`);
    }
    if (key === 'webpack' && node.properties.some((one) => keyOf(one) === 'turbopack') && ignoresWebpack(plan)) continue;
    if (key === 'compiler') {
      for (const part of unwrap(item.value).properties ?? [undefined]) {
        const why = COMPILERS[part && keyOf(part)];
        if (part && keyOf(part) === 'styledComponents' && evaluate(part.value, scope) !== false) cssProp(plan, file);
        if (typeof why !== 'string') plan.block(file, `next.config compiler.${(part && keyOf(part)) ?? 'spread'} changes how the app is built and has no equivalent. Remove it if the site works without it`);
        else if (why) plan.note(file, `compiler.${keyOf(part)} was left out: ${why}`);
      }
      continue;
    }
    if (key === 'redirects' || key === 'rewrites') {
      const list = fixedRules(item, scope);
      if (list) { rules[key] = list; continue; }
    }
    // A static export has no page for an address its list leaves out.
    if (key === 'output' && evaluate(item.value, scope) !== 'standalone') plan.exported = true;
    if (!HARMLESS.has(key)) plan.block(file, `next.config \`${key ?? 'spread'}\` changes how requests are answered and has no automatic equivalent. Move it into a page, a route.ts or your host's rules, then remove it`);
  }
  if (makers.length === 1 && !makers[0].arguments.length && [undefined, false, true].includes(rust)) plan.mdx = { rust: rust === true };
  return rules;
}

/** `[{ source: "/a", destination: "/b" }]` between this site's own fixed paths, or undefined. */
function fixedRules(item, scope) {
  const fn = item.type === 'ObjectMethod' ? item : unwrap(item.value);
  const body = fn?.body?.type === 'BlockStatement' ? fn.body.body.length === 1 && fn.body.body[0].type === 'ReturnStatement' ? fn.body.body[0].argument : undefined : fn?.body;
  const list = body && evaluate(body, scope);
  const fixed = (path) => typeof path === 'string' && /^\/[\w./-]*$/.test(path);
  const known = new Set(['source', 'destination', 'permanent', 'statusCode']);
  return Array.isArray(list) && list.every((rule) => rule && fixed(rule.source) && fixed(rule.destination) && Object.keys(rule).every((key) => known.has(key))) ? list : undefined;
}
