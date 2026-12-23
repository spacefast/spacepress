// Files beside the app that change how requests are answered: host rules, server entries, build config.
import { isBuiltin } from 'node:module';
import { effects, evaluate, isFunction, keyOf, line, unwrap, walk } from './ast.mjs';
import { isScript, manifestAt } from './project.mjs';
import { sameRobots } from './robots.mjs';

const PLAIN_VALUE = /^(CallExpression|NewExpression|MemberExpression|Identifier|TemplateLiteral|TemplateElement|ObjectExpression|ObjectProperty|ArrayExpression|LogicalExpression|\w+Literal)$/;
/** Whether statements only call and build things from `imports`, so that nothing else is lost with them. */
export function onlyCalls(statements, imports) {
  const known = new Set(imports.flatMap((item) => item.node?.specifiers?.map((part) => part.local.name) ?? []));
  const from = (node) => { let at = unwrap(node); while (at?.type === 'MemberExpression' && !at.computed) at = unwrap(at.object); return at?.type === 'Identifier' && known.has(at.name); };
  const plain = (node) => {
    let ok = true;
    walk(node, (item) => { if (!PLAIN_VALUE.test(item.type) || (/^(Call|New)Expression$/.test(item.type) && !from(item.callee))) ok = false; });
    return ok;
  };
  return statements.every((item) => {
    if (item.type === 'ExpressionStatement') return /^(Call|New)Expression$/.test(item.expression.type) && plain(item.expression);
    if (item.type !== 'VariableDeclaration') return false;
    return item.declarations.every(({ id, init }) => { const ok = id.type === 'Identifier' && init && plain(init); if (ok) known.add(id.name); return ok; });
  });
}

const VERCEL = new Set(['$schema', 'framework', 'buildCommand', 'devCommand', 'installCommand', 'ignoreCommand', 'outputDirectory', 'regions', 'functions', 'git', 'github', 'public', 'fluid', 'build', 'env']);

/** Host config stays in the project, but its rules stop applying. */
export function hostRules(plan) {
  const { project } = plan;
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
/** Start's own entry files. Only the template's versions can go. */
export function startEntry(plan, file) {
  const { program, imports, text } = plan.project.module(file);
  const [, name] = /([\w-]+)\.\w+$/.exec(file);
  if (name === 'router') {
    let options;
    walk(program, (node) => { if (node.type === 'CallExpression' && /^create(Tanstack|TanStack)?Router$/.test(node.callee.name ?? '')) options = node.arguments[0]; });
    const other = options?.type === 'ObjectExpression' ? options.properties.map((item) => keyOf(item) ?? 'spread').filter((key) => !OPTIONS.has(key)) : ['options'];
    if (other.length) plan.block(file, `the router's ${other.join(', ')} ${other.length === 1 ? 'has' : 'have'} no automatic equivalent. Move what it does into the routes, then remove it`);
    // Everything else in the file goes with it.
    const makes = (node) => node?.type === 'CallExpression' && /^create(Tanstack|TanStack)?Router$/.test(node.callee.name ?? '');
    const only = (statements) => statements.every((item) => (item.type === 'ReturnStatement' && (makes(unwrap(item.argument)) || item.argument?.type === 'Identifier'))
      || (item.type === 'VariableDeclaration' && item.declarations.every(({ init }) => makes(unwrap(init)))));
    const extra = program.body.some((item) => {
      const node = item.declaration ?? item;
      if (/^(Import|TS|ExportNamed|ExportAll)/.test(node.type) || node.type === 'Identifier') return false;
      // A component the options name. Only the function that makes the router runs.
      if (isFunction(node) && !/create(Tanstack|TanStack)?Router\(/.test(text.slice(node.start, node.end))) return false;
      const values = node.type === 'VariableDeclaration' ? node.declarations.map((one) => unwrap(one.init)) : [unwrap(node)];
      return !values.every((value) => makes(value) || (isFunction(value) && (value.body.type === 'BlockStatement' ? only(value.body.body) : makes(unwrap(value.body)))));
    });
    if (extra) plan.block(file, 'this file does more than create the router, and SpacePress has no router. Move the rest into the routes or a component, then remove it');
    for (const item of options?.properties ?? []) if (['defaultErrorComponent', 'defaultNotFoundComponent'].includes(keyOf(item))) plan.note(file, `${keyOf(item)} was left out. ${keyOf(item) === 'defaultNotFoundComponent' ? 'Write sp/app/not-found.tsx for your own 404 page' : 'Write sp/app/error.tsx for your own error page'}`);
    plan.moved.add(file);
    return;
  }
  const known = imports.every((item) => item.typeOnly || (item.target ? /\/(router|routeTree\.gen)\.\w+$/.test(item.target) : /^(@tanstack\/|react$|react-dom(\/|$))/.test(item.source)));
  let functions = false;
  let started = false;
  walk(program, (node) => { if (isFunction(node) || node.type === 'ObjectMethod' || node.type === 'IfStatement') functions = true; });
  // Its calls start the app. Anything else would be lost with the file.
  const names = new Set(imports.flatMap((item) => item.node?.specifiers?.map((part) => part.local.name) ?? []));
  const callee = (node) => { let at = node; while (/^(Call|Member)Expression$/.test(at?.type)) at = unwrap(at.type === 'CallExpression' ? at.callee : at.object); return at?.name; };
  walk(program, (node) => { if (/^(Throw|If|Try|Switch)Statement$|^(Assignment|Update|Await)Expression$/.test(node.type) || (/^(Call|New)Expression$/.test(node.type) && !names.has(callee(node.callee)) && text.slice(node.callee.start, node.callee.end) !== 'document.getElementById')) started = true; });
  // start and global-middleware exist only to run code around every request.
  if (known && ((name === 'client' && !started) || (!functions && !['start', 'global-middleware'].includes(name)))) { plan.moved.add(file); return; }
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
    let spread = false;
    walk(program, (node) => { if (node.type === 'JSXSpreadAttribute') spread = true; });
    // Props spread into an element can hold one too.
    walk(program, (node) => { if ((node.type === 'JSXAttribute' && node.name.name === 'css') || (spread && node.type === 'ObjectProperty' && keyOf(node) === 'css')) plan.block(`${name}:${line(text, node.start)}`, `the styled-components step in ${file} turns this css prop into a component, and SpacePress's build doesn't run it. Write it as a styled component`); });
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
      if (!rule || typeof rule !== 'object') refuse(key);
      for (const [from, to] of Object.entries(rule ?? {})) if (typeof to === 'string' && NAME.test(from) && NAME.test(to) && !own(from) && !installed(from) && installed(to)) project.rename(from, to); else refuse(`resolveAlias for ${from}`);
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
  const file = plan.project.files.find((name) => /^next\.config\.\w+$/.test(name));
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
  while (node?.type === 'CallExpression' && node.arguments.length === 1 && WRAPPERS.test(from(maker(node.callee)))) node = unwrap(node.arguments[0]);
  if (node?.type === 'Identifier') { const { name } = node; node = unwrap(scope(name)?.node ?? program.body.flatMap((item) => item.declarations ?? []).find((item) => item.id.name === name)?.init); }
  if (node?.type !== 'ObjectExpression') { plan.block(file, 'this config is built by a function or a plugin. Remove the wrapper, or check that the site works without it'); return rules; }
  for (const item of node.properties) {
    const key = keyOf(item);
    const value = key === 'pageExtensions' ? evaluate(item.value, scope) : undefined;
    if (key === 'pageExtensions' && !(Array.isArray(value) && value.every((name) => /^([jt]sx?|mdx?|mdoc)$/.test(name)))) plan.block(file, 'pageExtensions renames route files. Use the plain names, such as page.tsx, then remove it');
    else if (key === 'pageExtensions') rules.extensions = value;
    if (key === 'basePath' && typeof evaluate(item.value, scope) === 'string') { plan.note(file, `basePath was removed. Pages move from ${evaluate(item.value, scope)}/… to /…. Set the site's folder in WordPress if you need it`); continue; }
    if (key === 'turbopack') { turbopack(plan, file, item.value, scope); continue; }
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
