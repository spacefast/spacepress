// Files beside the app that change how requests are answered: host rules, server entries, build config.
import { effects, evaluate, isFunction, keyOf, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { sameRobots } from './robots.mjs';
import { atLoad, mayMatter } from './serverjs.mjs';
import { importedNames, returned, simple, simpleStatements } from './simple.mjs';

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
  if (found.size) plan.block(file, `\`${[...found].join('`, `')}\` changes how this app is built or answers requests, and has no automatic equivalent. Move it, then remove it here`);
  const lost = imports.filter((item) => !item.typeOnly && (item.target || !PLUGINS.test(item.source))).map((item) => item.source);
  if (lost.length) plan.note(file, `left out, with what it loaded: ${lost.join(', ')}`);
  plan.moved.add(file);
}

const OPTIONS = new Set(['routeTree', 'scrollRestoration', 'scrollRestorationBehavior', 'defaultPreload', 'defaultPreloadDelay', 'defaultPreloadStaleTime', 'defaultStaleTime', 'defaultGcTime', 'defaultPendingMs', 'defaultPendingMinMs', 'defaultPendingComponent', 'defaultErrorComponent', 'defaultNotFoundComponent', 'defaultStructuralSharing', 'defaultViewTransition']);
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
    const declared = program.body.filter((item) => !/^(Import|TS)/.test(item.type) && !/^TS/.test(item.declaration?.type ?? '')).flatMap((item) => {
      const node = item.declaration ?? item;
      return node.type === 'VariableDeclaration' ? node.declarations.map((one) => ({ value: unwrap(one.init), out: item !== node })) : [{ value: unwrap(node), out: item !== node }];
    });
    const only = declared.every(({ value, out }) => isFunction(value) ? router(value) || !out : makes(value) || (value?.type === 'Identifier' && out));
    // What the file loads goes with it, too.
    const seen = new Set([file]);
    const silent = (one) => { if (seen.has(one)) return true; seen.add(one); const own = plan.project.module(one); return !atLoad(own.program).some((unit) => mayMatter(plan.project, one, unit)) && own.imports.every(loaded); };
    const loaded = (item) => item.typeOnly || (item.node?.specifiers?.length > 0 && (!item.target || !isScript(item.target) || /\/routeTree\.gen\.\w+$/.test(item.target) || silent(item.target)));
    const other = options.length && options.every((item) => item?.type === 'ObjectExpression') ? options.flatMap((item) => item.properties).map((item) => keyOf(item) ?? 'spread').filter((key) => !OPTIONS.has(key)) : ['options'];
    if (other.length) plan.block(file, `the router's ${[...new Set(other)].join(', ')} ${other.length === 1 ? 'has' : 'have'} no automatic equivalent. Move what it does into the routes, then remove it`);
    if (!only || !imports.every(loaded) || !options.every((item) => simple(item, new Map([...importedNames(imports, () => false), ...declared.length ? program.body.flatMap((one) => (one.declaration ?? one).declarations ?? [one.declaration ?? one]).filter((one) => one.id?.name).map((one) => [one.id.name, false]) : []]), isFunction))) plan.block(file, 'this file does more than create the router, and SpacePress has no router. Move the rest into the routes or a component, then remove it');
    for (const item of new Set(options.flatMap((one) => one?.properties ?? []))) if (['defaultErrorComponent', 'defaultNotFoundComponent'].includes(keyOf(item))) plan.note(file, `${keyOf(item)} was left out. ${keyOf(item) === 'defaultNotFoundComponent' ? 'Write sp/app/not-found.tsx for your own 404 page' : 'Write sp/app/error.tsx for your own error page'}`);
    plan.moved.add(file);
    return;
  }
  const known = imports.every((item) => item.typeOnly || (item.target ? /\/(router|routeTree\.gen)\.\w+$/.test(item.target) : /^(@tanstack\/|react$|react-dom(\/|$))/.test(item.source)));
  const names = importedNames(imports);
  // What an entry file is made of: elements, the document, and a function handed to startTransition().
  const entry = (node, again) => {
    if (/^JSX(Text|EmptyExpression)$/.test(node.type) || (name === 'client' && node.name === 'document')) return true;
    if (node.type === 'JSXExpressionContainer') return again(node.expression);
    if (node.type === 'JSXFragment') return node.children.every(again);
    if (node.type === 'JSXElement') return names.has(node.openingElement.name.name) && node.children.every(again) && node.openingElement.attributes.every((item) => item.type === 'JSXAttribute' && (!item.value || again(item.value)));
    if (name !== 'client') return false;
    if (node.type === 'CallExpression') return node.callee.type === 'MemberExpression' && !node.callee.computed && node.callee.object.name === 'document' && node.callee.property.name === 'getElementById' && node.arguments.every(again);
    return isFunction(node) && !node.params.length && (node.body.type === 'BlockStatement' ? simpleStatements(node.body.body, new Map(names), entry) : again(node.body));
  };
  const body = program.body.filter((item) => item.type !== 'ImportDeclaration').map((item) => item.type === 'ExportDefaultDeclaration' ? { type: 'ExpressionStatement', expression: item.declaration } : item.declaration ?? item);
  // start and global-middleware exist only to run code around every request.
  if (known && !['start', 'global-middleware'].includes(name) && simpleStatements(body, names, entry)) { plan.moved.add(file); return; }
  plan.block(file, name === 'client' ? 'this file runs extra code when the site opens. Move it into a component or a .client.ts file, then delete it' : 'this file handles every request and may protect pages. Move what it does into access rules or route.ts files, then delete it');
}

const HARMLESS = new Set(['reactStrictMode', 'images', 'typescript', 'eslint', 'turbopack', 'experimental', 'poweredByHeader', 'compress', 'productionBrowserSourceMaps', 'reactCompiler', 'cacheComponents', 'partialPrefetching', 'outputFileTracingRoot', 'transpilePackages', 'devIndicators', 'logging', 'output', 'allowedDevOrigins', 'pageExtensions', 'typedRoutes', 'distDir', 'swcMinify', 'assetPrefix', 'trailingSlash', 'skipTrailingSlashRedirect', 'staticPageGenerationTimeout', 'generateBuildId', 'onDemandEntries']);
/** Wrappers that only change how Next.js itself builds. */
const WRAPPERS = /^(next-rspack|@next\/bundle-analyzer|next-transpile-modules|@vanilla-extract\/next-plugin|@next\/mdx|@markdoc\/next\.js)$/;
/** Build steps for browser code. The first group changes nothing a visitor sees. */
const COMPILERS = { styledComponents: '', emotion: '', relay: null, removeConsole: 'console calls stay in the site', reactRemoveProperties: 'test attributes such as data-test stay in the HTML', define: null };

/** Reads next.config. Returns the fixed redirects and rewrites the routes should add. */
export function nextConfig(plan) {
  const rules = { redirects: [], rewrites: [], extensions: ['tsx', 'ts', 'jsx', 'js'] };
  const file = plan.project.files.find((name) => /^next\.config\.\w+$/.test(name));
  if (!file) return rules;
  const { program } = plan.project.module(file);
  const scope = plan.project.scope(file);
  const exported = (item) => item.expression?.type === 'AssignmentExpression' && item.expression.left.property?.name === 'exports';
  for (const statement of effects(program)) if (!exported(statement)) { plan.block(file, 'this config changes itself with code. Write it as one object, so its rules can be read'); return rules; }
  let node = program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration
    ?? program.body.find(exported)?.expression.right;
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
    if (key === 'compiler') {
      for (const part of unwrap(item.value).properties ?? [undefined]) {
        const why = COMPILERS[part && keyOf(part)];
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
