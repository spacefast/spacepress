// Reads a TanStack Start project with file routes.
import { posix } from 'node:path';
import { Code, evaluate, isFunction, keyOf, property, references, shake, source, unwrap, walk } from './ast.mjs';
import { SHIM, browserModule } from './client.mjs';
import { startFunctions } from './start-functions.mjs';
import { layoutGuard } from './guard.mjs';
import { buildConfig, hostRules, startEntry } from './hosting.mjs';
import { relativeImport } from './project.mjs';
import { island, serverModule } from './server.mjs';
import { paramsType, requestBody, returned, rootLayout, stripDocument, tanstackMetadata, useStyle } from './route.mjs';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
export const isTanStack = (project) => Boolean(project.dependency('@tanstack/react-start'));

/** `posts_.$postId.deep` → its URL parts, with what each part means for nesting. */
function parts(name) {
  const out = [];
  for (const dir of name.split('/')) {
    let part = '';
    for (let i = 0; i < dir.length; i++) {
      if (dir[i] === '[') { const end = dir.indexOf(']', i); part += dir.slice(i + 1, end).replaceAll('.', '\0'); i = end; }
      else if (dir[i] === '.') { out.push(part); part = ''; } else part += dir[i];
    }
    out.push(part);
  }
  return out.map((part) => part.replaceAll('\0', '.'));
}
const folder = (part) => part === '$' ? '[..._splat]' : part.startsWith('$') ? `[${part.slice(1)}]` : /^\(.*\)$/.test(part) ? part : part.startsWith('_') ? `(${part.slice(1)})` : part;

export function planTanStack(plan) {
  const { project } = plan;
  plan.isomorphic = true;
  const dir = ['src/routes', 'app/routes'].find((name) => project.files.some((file) => file.startsWith(`${name}/`)));
  if (!dir) { plan.block('src/routes', 'found no file routes'); return; }
  for (const file of project.files) {
    if (/^((src|app)\/)?(start|server|ssr|client|router|global-middleware)\.[cm]?[jt]sx?$/.test(file)) startEntry(plan, file);
    else if (/^(src\/|app\/)?server\/(middleware|routes|api|plugins)\//.test(file)) plan.block(file, 'Nitro serves this file beside the app. Move it into a file route, then delete it');
    else if (/^(vite|app|nitro)\.config\.\w+$/.test(file)) buildConfig(plan, file);
    else if (/^(src|app)\/routeTree\.gen\.ts$/.test(file) || /^postcss\.config\.\w+$/.test(file)) plan.moved.add(file);
  }
  if (project.has('tsr.config.json')) {
    // It can rename the routes folder or leave files out of the site.
    const usual = { target: 'react', routesDirectory: `./${dir}`, generatedRouteTree: './src/routeTree.gen.ts', routeFileIgnorePrefix: '-', quoteStyle: null, semicolons: null, disableLogging: null, autoCodeSplitting: null, $schema: null };
    const own = Object.entries(project.json('tsr.config.json')).filter(([key, value]) => !Object.hasOwn(usual, key) || (usual[key] !== null && String(value).replace(/^\.\//, '') !== usual[key].replace(/^\.\//, ''))).map(([key]) => key);
    if (own.length) plan.block('tsr.config.json', `its ${own.join(', ')} changes which files are routes. Use the default names, then remove it`);
    plan.moved.add('tsr.config.json');
  }
  hostRules(plan);
  const routes = [];
  let root;
  for (const file of project.files.filter((name) => name.startsWith(`${dir}/`) && /\.[jt]sx?$/.test(name))) {
    const name = file.slice(dir.length + 1).replace(/\.[jt]sx?$/, '');
    if (name.split('/').some((part) => part.startsWith('-'))) continue;
    if (name === '__root') { root = file; continue; }
    if (/\.lazy$/.test(name)) { plan.block(file, 'merge this .lazy file into its route'); continue; }
    if (/[{}]|\[[_-]|[_-]\]/.test(name)) { plan.block(file, 'this route name uses a prefix, suffix, optional or escaped segment, which SpacePress folders can\'t express'); continue; }
    const all = parts(name);
    const index = all.at(-1) === 'index';
    if (index || all.at(-1) === 'route') all.pop();
    routes.push({ file, index, parts: all, id: all.join('/') });
  }
  // A layout is a route another one nests in. `posts_` leaves the nesting but keeps the URL.
  const layouts = new Map(routes.filter((route) => !route.index && routes.some((other) => other !== route && (other.id.startsWith(`${route.id}/`) || (other.index && other.id === route.id)))).map((route) => [route.id, route]));
  const place = (list) => {
    const out = [];
    list.forEach((part, i) => {
      const plain = part.replace(/(.)_$/, '$1');
      const bare = [...list.slice(0, i), plain].join('/');
      if (plain !== part && layouts.has(bare)) out.push(`(${plain.replace(/\W/g, '')}-alone)`);
      out.push(folder(plain));
    });
    return out.join('/');
  };
  const url = (path) => `/${path.split('/').filter((part) => part && !/^\(.*\)$/.test(part)).join('/')}`;
  for (const route of routes) route.dir = place(route.parts);
  for (const route of routes) if (!/\bserver\s*:/.test(project.read(route.file)) || /\bcomponent\s*:/.test(project.read(route.file))) plan.routes.push({ path: url(route.dir), file: route.file });
  for (const route of routes) if (/[A-Z]/.test(route.dir.replace(/\[[^\]]*\]|\([^)]*\)/g, ''))) plan.note(route.file, `${url(route.dir)} only answers in these capital letters. TanStack Router accepts any`);
  if (!root) { plan.block(dir, 'found no __root.tsx'); return; }
  plan.current = root;
  convertStartRoute(plan, root, { dir: '', root: true, layout: true });
  for (const route of routes) {
    plan.current = route.file;
    const layout = layouts.has(route.id) && !route.index;
    convertStartRoute(plan, route.file, { dir: route.dir, layout });
    // TanStack serves a layout's own URL with an empty outlet.
    const last = route.parts.at(-1) ?? '';
    const page = `${posix.join('sp/app', route.dir)}/page.tsx`;
    if (layout && !last.startsWith('_') && !/^\(/.test(last) && !routes.some((other) => other !== route && url(other.dir) === url(route.dir) && !layouts.has(other.id) || (other.index && url(other.dir) === url(route.dir)))) plan.files.set(page, 'export default function Page() {\n  return <></>;\n}\n');
  }
  plan.current = undefined;
}

export function routeOptions(program) {
  for (const statement of program.body) {
    const item = (statement.declaration ?? statement).declarations?.[0];
    if (item?.id.name !== 'Route') continue;
    // Only the documented forms: createFileRoute("/x")({ ... }), createRootRoute({ ... }) and
    // createRootRouteWithContext()({ ... }). A chained .update() could add a guard.
    const call = unwrap(item.init);
    const maker = call?.callee?.type === 'CallExpression' ? /^(createFileRoute|createRootRouteWithContext)$/.test(call.callee.callee.name ?? '') : call?.callee?.name === 'createRootRoute';
    if (!maker || call.type !== 'CallExpression') return undefined;
    const root = call.callee.callee?.name !== 'createFileRoute';
    const id = root ? undefined : unwrap(call.callee.arguments[0])?.value;
    const options = call.arguments.length ? unwrap(call.arguments[0]) : { type: 'ObjectExpression', properties: [] };
    if (options?.type === 'ObjectExpression') return { statement, options, root, id };
  }
  return undefined;
}

export function convertStartRoute(plan, file, { dir, root = false, layout = false, browser }) {
  const { project } = plan;
  const module = project.module(file);
  const found = routeOptions(module.program);
  if (!found) { plan.block(file, 'can\'t read this route\'s options. Write them inline in createFileRoute(...)({ ... })'); return; }
  const { statement, options } = found;
  const get = (name) => { const item = property(options, name); return item && (item.type === 'ObjectMethod' ? item : unwrap(item.value)); };
  // TanStack gives what `$` matched as one text. SpacePress gives a page the list.
  const listed = paramsType(dir);
  const type = listed.replace('_splat: string[]', '_splat: string');
  const splat = type !== listed;
  const joined = splat ? `  const params = { ${[...type.matchAll(/(\w+): string/g)].map(([, name]) => name === '_splat' ? '_splat: route._splat.join("/")' : `${name}: route.${name}`).join(', ')} };\n` : '';
  const out = posix.join('sp/app', dir);
  const server = get('server');
  if (server) { handlers(plan, file, server, `${out}/route.ts`, type); if (!get('component')) return; plan.block(file, 'this route has both a page and handlers. Put the handlers in a route of their own'); return; }
  const known = new Set(['component', 'loader', 'head', 'beforeLoad', 'shellComponent', 'errorComponent', 'notFoundComponent', 'pendingComponent', 'pendingMs', 'pendingMinMs', 'staleTime', 'gcTime', 'preload', 'preloadStaleTime', 'shouldReload', 'wrapInSuspense', 'ssr', 'codeSplitGroupings', 'staticData']);
  for (const item of options.properties) if (!known.has(keyOf(item))) plan.block(file, `route option \`${keyOf(item) ?? 'spread'}\` has no automatic SpacePress equivalent`);
  if (!browser && get('ssr')) plan.note(file, 'the `ssr` option was left out. SpacePress runs the loader on the server and puts its data in the HTML');
  if (get('errorComponent')) plan.note(file, 'errorComponent was left out. SpacePress shows sp/app/error.tsx when a page fails, and a plain message without one');
  if (get('notFoundComponent') && !root) plan.note(file, 'notFoundComponent was left out. SpacePress has one 404 page, sp/app/not-found.tsx');
  if (layout && get('beforeLoad')) plan.block(file, 'beforeLoad guards every page below this layout. Use `export const access` in the SpacePress layout instead');

  const declared = (node) => node?.type === 'Identifier' ? project.scope(file)(node.name) : undefined;
  const shell = get('shellComponent');
  const view = browser?.ssr === 'data-only' ? undefined : get('component');
  const local = view?.type === 'Identifier' ? module.program.body.map((item) => item.declaration ?? item).flatMap((item) => item.declarations ?? [item]).find((item) => item.id?.name === view.name) : undefined;
  const fn = isFunction(view) ? view : isFunction(local) ? local : unwrap(local?.init);
  if (view && !isFunction(fn) && !declared(view)) plan.block(file, 'write this route\'s component as a function in this file');
  const hooks = fn && usesHooks(fn, module.program) || (view && plan.forced.has(file));
  const target = `${out}/${layout ? 'layout' : 'page'}.tsx`;
  if (browser && (hooks || (view && !fn))) {
    plan.block(file, 'ssr needs a local component that SpacePress can render. Move interactive hooks into a child component');
    return;
  }
  if (hooks && layout) { plan.block(file, 'this layout uses hooks. Move them into a component it renders'); return; }

  if (layout) layoutGuard(plan, file, [get('loader'), get('head')].filter(Boolean), [fn ?? view, shell].filter(Boolean));

  serverModule(plan, file, target, (edits, _module, api) => {
    api.except = statement;
    api.browserRouter = Boolean(browser);
    const reads = (node) => node ? [node] : [];
    const loader = get('loader');
    const before = get('beforeLoad');
    const imported = view?.type === 'Identifier' && !fn;
    const roots = [...reads(loader), ...reads(before), ...(hooks ? [] : fn ? [local ? fn : view] : reads(view)), ...reads(shell)];
    const headNode = get('head');
    const headFn = headNode && returned(headNode);
    const usedInHead = headFn ? references(headFn) : new Set();
    api.used = shake(module, headFn && [...usedInHead].some((name) => name === 'loaderData') ? [...roots, headFn] : roots, edits, api.dropped, { except: statement, refuse: api.block });
    edits.replace(statement.start, statement.end, '');
    api.dropped.delete(statement);
    const locals = (wanted) => new Set(module.imports.filter((item) => item.source === '@tanstack/react-router' && !item.target).flatMap((item) => item.node?.specifiers ?? []).filter((part) => (part.imported?.name ?? part.imported?.value) === wanted).map((part) => part.local.name));
    api.headTags = locals('HeadContent');
    api.once = { names: locals('ScriptOnce'), scripts: [] };
    const lines = [];
    const args = [];
    const data = [];
    for (const [name, node] of [['beforeLoad', before], ['loader', loader]]) {
      if (!node) continue;
      const call = isFunction(node) || node.type === 'ObjectMethod' ? node : undefined;
      const param = call?.params[0];
      if ((browser && call?.params.length > 1) || (param && (param.type !== 'ObjectPattern' || param.properties.some((item) => keyOf(item) !== 'params')))) plan.block(file, `${name} reads more than the URL's params`);
      if (param && !param.typeAnnotation) edits.insert(param.end, `: { params: ${type} }`);
      lines.push([name, node]);
      // A loader always runs as async, so awaiting it is right whether or not it was written that way.
      if (isFunction(node) && !node.async) edits.insert(node.start, 'async ');
      data.push(`${name === 'loader' ? 'const loaderData = ' : ''}await ${name}(${!call || param ? `{ params }` : ''});`);
      if (!call) args.push(name);
    }
    if (layout) stripDocument(plan, api, file);
    // WordPress prints the character set and the viewport itself.
    const written = [...(api.headValues?.meta ?? []).filter((item) => !item.charSet && item.name !== 'viewport'), ...(api.headValues?.links ?? [])];
    if (written.length) plan.block(file, 'move the tags written in <head> into head(), so they can become metadata');

    // Route.useLoaderData() and Route.useParams() read values the page now has in hand.
    const inside = fn && !hooks ? fn : undefined;
    // Keep common local declarations such as `const params = Route.useParams()`
    // from referring to themselves when we inline the view in the server page.
    let routeData = 'spacepressRoute';
    while (module.text.includes(routeData)) routeData += '_';
    let needsRouteData = false;
    walk(module.program, (node, ancestors) => {
      if (api.dropped.has(node) || (node === statement && !(browser && inside && isFunction(view)))) return false;
      if (node.type === 'CallExpression' && node.callee.object?.name === 'Route') {
        const method = node.callee.property.name;
        if (!ancestors.includes(inside)) { if (!hooks) api.block(node, `only the route's own component can call Route.${method}()`); return false; }
        if (browser && node.arguments.length) api.block(node, 'read the full route data or params before selecting a value');
        else if (method === 'useLoaderData' || method === 'useParams') {
          const key = method === 'useLoaderData' ? 'loaderData' : 'params';
          if (browser) needsRouteData = true;
          edits.replace(node.start, node.end, browser ? routeData + '.' + key : key);
        } else api.block(node, `Route.${method}() has no automatic SpacePress equivalent`);
        return false;
      }
      if (node.type === 'JSXElement' && node.openingElement.name.name === 'Outlet' && inside && !ancestors.includes(inside)) api.block(node, 'render <Outlet /> in the route\'s own component');
    });

    const meta = metadata();
    const props = `{ params${splat ? ': route' : ''}${layout ? ', children' : ''} }: { params: ${listed}${layout ? '; children: ReactNode' : ''} }`;
    if (layout) api.types.add('ReactNode');
    api.tail = () => {
      let text = '';
      for (const [name, node] of lines) text += `const ${name} = ${node.type === 'ObjectMethod' ? `async ${node.params.length ? `(${edits.render(node.params[0].start, node.params[0].end)})` : '()'} => ${edits.render(node.body.start, node.body.end)}` : edits.render(node.start, node.end)};\n`;
      if (meta) text += /\bloaderData\b/.test(meta) || /\bparams\b/.test(meta) ? `\nexport const metadata = async ({ params${splat ? ': route' : ''} }: { params: ${listed} }) => {\n${joined}  ${/\bloaderData\b/.test(meta) ? `${data.at(-1)}\n  ` : ''}return ${meta};\n};\n` : `\nexport const metadata = ${meta};\n`;
      const loads = data.map((item) => `  ${item}\n`).join('');
      const body = loads || hooks || (fn && /\bparams\b/.test(edits.render(fn.body.start, fn.body.end))) ? joined + loads : '';
      const wrap = (inner) => shell ? `<${shell.name}>${inner}</${shell.name}>` : inner;
      if (browser) {
        const payload = loader ? ' data-sp-loader={JSON.stringify(loaderData)}' : '';
        const html = browser.ssr === true && fn;
        const inner = html && (fn.body.type === 'BlockStatement'
          ? edits.render(fn.body.start + 1, fn.body.end - 1) : 'return ' + edits.render(fn.body.start, fn.body.end) + ';');
        const scope = needsRouteData ? `  const ${routeData} = { params, loaderData: ${loader ? 'loaderData' : 'undefined'} };\n` : '';
        const content = html ? scope + '  const content = (() => {' + inner + '})();\n' : '';
        return `import { frontend } from ${JSON.stringify(relativeImport(target, 'sp/_generated/frontend.ts'))};\n${text}
export const editable = false;
export const metadata = frontend.main;
export default async function Page(${props}) {
${joined}${loads}${content}  return <div id="${browser.rootId}"${payload}${html ? ' data-sp-ssr="true"' : ''}>${html ? '{content}' : ''}</div>;
}
`;
      }
      if (hooks) {
        const made = routeIsland(plan, file, module, statement, fn, local, before || loader);
        plan.unrendered.add(made.id);
        api.islandImport = `import { ${made.id} } from ${JSON.stringify(relativeImport(target, made.file))};\n`;
        return `${text}\nexport default async function Page(${props}) {\n${body}  return <${made.id} json={JSON.stringify({ params${loader ? ', loaderData' : ''} })} />;\n}\n`;
      }
      if (!view) return `${text}\nexport default ${body ? 'async ' : ''}function ${layout ? 'Layout' : 'Page'}(${body || layout ? props : ''}) {\n${body}  return ${layout ? wrap('{children}').startsWith('<') ? wrap('{children}') : '<>{children}</>' : '<></>'};\n}\n`;
      if (imported) return `${text}\nexport default ${body ? 'async ' : ''}function Page(${body ? props : ''}) {\n${body}  return <${view.name} />;\n}\n`;
      const block = fn.body.type === 'BlockStatement';
      const inner = block ? edits.render(fn.body.start + 1, fn.body.end - 1) : `\n  return ${edits.render(fn.body.start, fn.body.end)};\n`;
      const needs = body || layout || /\bparams\b/.test(inner);
      const name = `${local?.id.name ?? view.id?.name ?? (layout ? 'Layout' : 'Page')}`;
      if (shell) return `${text}\nexport default ${body ? 'async ' : ''}function ${name}(${props}) {\n${body}  const content = (() => {${inner}})();\n  return ${wrap('{content}')};\n}\n`;
      return `${text}\nexport default ${body || fn.async ? 'async ' : ''}function ${name}(${needs ? props : ''}) {\n${body}${inner.replace(/^\n/, '')}}\n`;
    };
    if (fn && !hooks) {
      const own = local ? module.program.body.find((item) => item.start <= local.start && item.end >= local.end) : undefined;
      if (own) { edits.replace(own.start, own.end, ''); }
    }
    if (shell && isFunction(declared(shell)?.node)) {
      const param = declared(shell).node.params[0];
      if (param && !param.typeAnnotation) { api.types.add('ReactNode'); edits.insert(param.end, ': { children: ReactNode }'); }
    }
    if (root) rootLayout(plan, api);
    plan.tails.set(target, api);

    function metadata() {
      const first = api.once.scripts.map((children) => ({ children }));
      if (!headNode) return first.length ? source(tanstackMetadata(plan, { scripts: first }, file, () => false)) : undefined;
      if (!headFn) { plan.block(file, 'write head() as one returned object'); return undefined; }
      const value = evaluate(headFn, project.scopeAt(file, headNode), (node) => edits.render(node.start, node.end));
      if (!value || value instanceof Code) { plan.block(file, 'head() builds its tags in a way the importer can\'t read. Return a plain object'); return undefined; }
      return source(tanstackMetadata(plan, first.length && Array.isArray(value.scripts ?? []) ? { ...value, scripts: [...first, ...(value.scripts ?? [])] } : value, file, (name) => {
        const item = module.imports.find((entry) => entry.node?.specifiers?.some((specifier) => specifier.local.name === name));
        if (!item?.target) return false;
        useStyle(plan, api, item.target);
        return true;
      }));
    }
  });
  const api = plan.tails.get(target);
  if (api) plan.files.set(target, `${api.islandImport ?? ''}${plan.files.get(target).trimEnd()}\n${api.lateTail}`.replace(/\n{3,}/g, '\n\n').replace(/^\s+/, ''));

  const missing = root && get('notFoundComponent');
  if (missing) {
    const place = 'sp/app/not-found.tsx';
    serverModule(plan, file, place, (edits, _module, inner) => {
      inner.except = statement;
      inner.used = shake(module, [missing], edits, inner.dropped, { styles: false, except: statement });
      edits.replace(statement.start, statement.end, () => missing.type === 'Identifier' ? `export default function NotFoundPage() {\n  return <${missing.name} />;\n}` : `const NotFoundPage = ${edits.render(missing.start, missing.end)};\nexport default NotFoundPage;`);
      inner.dropped.delete(statement);
      inner.skip = [options, missing];
    });
  }
}

/** Whether a component, or a helper component in its file, needs React in the browser. */
function usesHooks(fn, program) {
  let found = false;
  const seen = new Set();
  const visit = (node) => walk(node, (item) => {
    if (item.type === 'CallExpression') { const name = item.callee.name ?? (item.callee.object?.name === 'React' ? item.callee.property.name : ''); if (/^use[A-Z]/.test(name ?? '')) found = true; }
    if (item.type === 'JSXAttribute' && /^(on[A-Z]|ref$)/.test(item.name.name ?? '')) found = true;
    if (item.type === 'JSXIdentifier' && !seen.has(item.name)) { seen.add(item.name); const own = program.body.map((part) => part.declaration ?? part).find((part) => part.id?.name === item.name); if (own) visit(own); }
  });
  visit(fn);
  return found;
}

/** The route file's component on its own, reading loader data through the browser file's `Route`. */
function routeIsland(plan, file, module, statement, fn, local, guarded) {
  if (!local) { plan.block(file, 'give this route\'s interactive component a name'); return { id: 'Missing', file: 'sp/components/islands/missing.tsx' }; }
  const name = local.id.name;
  browserModule(plan, file, { prepare(edits, _module, dropped) {
    shake(module, [local], edits, dropped, { except: statement });
    dropped.add(statement);
    startFunctions(plan, file, module, edits, dropped, guarded || _module !== module);
    edits.replace(statement.start, statement.end, /\bRoute\./.test(module.text.slice(fn.start, fn.end)) ? `import { Route } from ${JSON.stringify(relativeImport(file, SHIM))};\n` : '');
    const own = module.program.body.find((item) => item.start <= local.start && item.end >= local.end);
    if (own.type !== 'ExportNamedDeclaration') edits.insert(own.start, 'export ');
  } });
  return island(plan, file, name, { provider: true });
}

function handlers(plan, file, server, out, type) {
  const module = plan.project.module(file);
  const table = server.type === 'ObjectExpression' ? unwrap(property(server, 'handlers')?.value) : undefined;
  if (server.type !== 'ObjectExpression' || server.properties.length !== 1 || server.properties.some((item) => keyOf(item) !== 'handlers')) plan.block(file, 'this route runs middleware or other server options. Put that check in the handler, or in `export const access`');
  if (table?.type !== 'ObjectExpression' || !table.properties.length || table.properties.some((item) => !keyOf(item))) { plan.block(file, 'write this route\'s handlers as a plain object'); return; }
  const { statement } = routeOptions(module.program);
  const functions = table.properties.map((item) => [keyOf(item), item.type === 'ObjectMethod' ? item : unwrap(item.value), item]);
  if (new Set(table.properties.map(keyOf)).size !== functions.length ||
      functions.some(([name, fn]) => !METHODS.includes(name) || fn.generator || !(isFunction(fn) || (fn.type === 'ObjectMethod' && fn.kind === 'method')))) {
    plan.block(file, 'write each handler once as a function named for its method, with no middleware');
    return;
  }
  const input = (fn, key) => fn.params[0]?.properties?.find((item) => keyOf(item) === key)?.value;
  let fallback = 'spacepressRequest';
  while (module.text.includes(fallback)) fallback += '_';
  serverModule(plan, file, out, (edits, _module, api) => {
    api.except = statement;
    api.used = shake(module, functions.map(([, fn]) => fn), edits, api.dropped, { except: statement, refuse: api.block });
    api.dropped.delete(statement);
    for (const [name, fn] of functions) {
      const param = fn.params[0];
      if (fn.params.length > 1 || (param && param.type !== 'ObjectPattern')) { plan.block(file, `destructure { request, params } in the ${name} handler`); continue; }
      for (const item of param?.properties ?? []) if (!['request', 'params'].includes(keyOf(item)) || item.value.type !== 'Identifier') plan.block(file, `the ${name} handler reads \`${keyOf(item)}\`, which SpacePress routes don't have`);
      const request = input(fn, 'request');
      if (request || input(fn, 'params')) api.types.add('RouteRequest');
      if (request?.type === 'Identifier') requestBody(api, fn, request);
    }
    edits.replace(statement.start, statement.end, () => `export const access = "anyone";\n\n${functions.map(([name, fn]) => {
      const request = input(fn, 'request')?.name;
      const params = input(fn, 'params')?.name;
      const argument = request ?? fallback;
      const block = fn.body.type === 'BlockStatement' ? edits.render(fn.body.start + 1, fn.body.end - 1) : `\n  return ${edits.render(fn.body.start, fn.body.end)};\n`;
      return `export async function ${name}(${request || params ? argument + ': RouteRequest' : ''}) {${params ? `\n  const ${params} = ${argument}.params as ${type};` : ''}${block}}`;
    }).join('\n\n')}`);
  });
}
