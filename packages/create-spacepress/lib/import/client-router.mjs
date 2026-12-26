// Some Start projects ship a single-page application. Keep its browser router (and
// with it the React context, loaders and navigation) and give WordPress the same
// concrete list of URLs. Never infer a catch-all from a missing route tree.
import { posix } from 'node:path';
import { Edits, declarations, isFunction, keyOf, property, unwrap, walk } from './ast.mjs';
import { browserModule } from './client.mjs';
import { hostRules, startEntry } from './hosting.mjs';
import { staticHost } from './static-host.mjs';
import { routeOptions } from './tanstack.mjs';
import { relativeImport } from './project.mjs';
import { uses } from './scope.mjs';

const rootId = 'spacepress-app';
const routerImport = (file, router) => `import { getRouter } from ${JSON.stringify(relativeImport(file, router))};`;
const mount = 'createRoot(spacepressRoot)';

// Rewrite the mount in place. Wrappers, transition callbacks and startup hooks
// need to run in exactly the same order as in the original client entry.
function clientEntry(plan, file, router) {
  const component = '<RouterProvider router={getRouter()} />';
  const imports = `import { RouterProvider } from "@tanstack/react-router";\n${routerImport(file, router)}`;
  const container = `const spacepressRoot = document.getElementById("${rootId}");\nif (!spacepressRoot) throw new Error("Missing #${rootId}");`;
  if (!plan.project.has(file)) {
    plan.files.set(file, `${imports}\nimport { createRoot } from "react-dom/client";\n\n${container}\n${mount}.render(${component});\n`);
    return;
  }
  const { text, program } = plan.project.module(file);
  const edits = new Edits(text);
  let start, hydrate, views = 0, calls = 0;
  for (const item of program.body) {
    if (item.type !== 'ImportDeclaration' || item.specifiers.length !== 1) continue;
    const [spec] = item.specifiers;
    if (/^@tanstack\/react-start(\/client)?$/.test(item.source.value) && spec.imported?.name === 'StartClient') {
      start = spec.local.name;
      edits.replace(item.start, item.end, imports);
    }
    if (item.source.value === 'react-dom/client' && spec.imported?.name === 'hydrateRoot') {
      hydrate = spec.local.name;
      edits.replace(spec.start, spec.end, 'createRoot');
    }
  }
  walk(program, (node) => {
    if (start && node.type === 'JSXElement' && node.openingElement.name.name === start && node.openingElement.selfClosing && !node.openingElement.attributes.length) {
      edits.replace(node.start, node.end, component);
      views++;
    }
    if (hydrate && node.type === 'CallExpression' && node.callee.name === hydrate && node.arguments.length === 2 && node.arguments[0].name === 'document') {
      edits.replace(node.start, node.arguments[1].start, `${mount}.render(`);
      calls++;
    }
  });
  const first = program.body.find((item) => item.type !== 'ImportDeclaration');
  if (first) edits.insert(first.start, `${container}\n\n`);
  if (calls !== 1 || views !== 1) plan.block(file, 'use one StartClient and hydrateRoot(document, app) in the client entry');
  else {
    plan.files.set(file, edits.render());
    plan.moved.add(file);
  }
}

function clientOptions(node, scope, seen = new Set()) {
  node = unwrap(node);
  if (!node || seen.has(node)) return false;
  seen.add(node);
  if (node.type === 'Identifier') {
    const found = scope(node.name);
    return found && clientOptions(found.node, found.scope, seen);
  }
  return node.type === 'ObjectExpression' && node.properties.every((prop) =>
    prop.type === 'SpreadElement' ? clientOptions(prop.argument, scope, seen)
      : keyOf(prop) && !['server', 'headers', 'middleware'].includes(keyOf(prop)));
}

// Honor an explicit component split when the view is a standalone import.
// Keep shared bindings eager. Moving them could change loaders or initialization.
function splitComponent(project, file, options) {
  const view = property(options, 'component');
  const component = view?.value;
  if (component?.type !== 'Identifier' || options.properties.some((item) =>
    item.type === 'SpreadElement' || ['loadComponent', 'codeSplitGroupings'].includes(keyOf(item)))) return;
  const { text, program, imports } = project.module(file);
  const binding = imports.find(({ node, target, typeOnly }) => target && !typeOnly &&
    node?.type === 'ImportDeclaration' && node.specifiers.length === 1 && node.specifiers[0].local.name === component.name);
  if (!binding || binding.names[0] === '*' || binding.node.attributes?.length) return;
  const references = uses(program).found.filter(({ name }) => name === component.name);
  if (references.length !== 1 || references[0].node !== component) return;
  const edits = new Edits(text);
  edits.remove(binding.node);
  edits.replace(view.start, view.end, `loadComponent: () => import(${JSON.stringify(binding.source)}).then(module => module[${JSON.stringify(binding.names[0])}])`);
  project.cache.set(file, project.inspect(file, edits.render()));
}

// FileRoutesByTo is the router generator's list of destinations. Unlike filenames
// it accounts for pathless groups, index/layout pairs, escaped segments and ignored files.
function pages(plan, tree) {
  const { program, imports } = plan.project.module(tree);
  const routes = program.body.find((item) => item.declaration?.id?.name === 'FileRoutesByTo')?.declaration.body?.body;
  if (!routes?.length) { plan.block(tree, 'generate the TanStack router tree with types enabled first'); return; }
  const files = imports.filter((item) => item.names.includes('Route') && !item.typeOnly);
  if (!files.length) plan.block(tree, 'no file routes found in this router tree');
  for (const item of files) {
    if (!item.target) { plan.block(tree, 'each file route must resolve to a file in this project'); continue; }
    const { program } = plan.project.module(item.target);
    const route = routeOptions(program);
    walk(program, (node) => {
      if (node.type === 'MemberExpression' && node.object.name === 'Route' &&
          (node.computed || ['update', 'options'].includes(node.property.name))) {
        plan.block(item.target, 'declare route options in the route constructor so request handlers can be checked');
      }
    });
    if (!route || !clientOptions(route.options, plan.project.scope(item.target))) {
      plan.block(item.target, 'client routing requires readable route options without server handlers or response headers');
    } else if (plan.splitComponents) splitComponent(plan.project, item.target, route.options);
  }
  const destinations = new Set(routes.map(keyOf));
  for (const item of routes) {
    const path = keyOf(item);
    if (typeof path !== 'string' || path !== '/' && (!path.startsWith('/') || path.slice(1).split('/').some((part) => !/^(?:[\w~-]+|\$\w*)$/.test(part)))) {
      plan.block(tree, `the route ${path} cannot be expressed as SpacePress page folders`);
      continue;
    }
    const base = path.slice(0, -2) || '/';
    const splat = destinations.has(base) ? '[..._splat]' : '[[..._splat]]';
    const url = path.split('/').map((part) => part === '$' ? splat : part.startsWith('$') ? `[${part.slice(1)}]` : part).join('/');
    const file = posix.join('sp/app', url, 'page.tsx');
    plan.routes.push({ path: url, file });
    writePage(plan, file);
  }
  writePage(plan, 'sp/app/not-found.tsx', '<h1>Page not found</h1>');
}

// WordPress still sends a 404 for an unknown URL. Once the browser starts,
// the router can show its own error component inside the application's shell.
function writePage(plan, file, fallback = '') {
  const frontend = relativeImport(file, 'sp/_generated/frontend.ts');
  plan.files.set(file, `import { frontend } from "${frontend}";

${fallback ? '' : 'export const editable = false;\n'}export const metadata = frontend.main;

export default function Page() {
  return <div id="${rootId}">${fallback}</div>;
}
`);
}

// Take only the Start plugin out of the old configuration. Its other exports
// may still be used by a project's explicit SpacePress browser config.
function detachStart(plan, file) {
  const { text, program } = plan.project.module(file);
  const edits = new Edits(text);
  const plugin = program.body.find((item) => item.type === 'ImportDeclaration' && item.source.value === '@tanstack/react-start/plugin/vite');
  const start = plugin?.specifiers.length === 1 && plugin.specifiers[0].imported?.name === 'tanstackStart' && plugin.specifiers[0].local.name;
  let calls = 0;
  const custom = plan.project.has('spacepress.vite.ts');
  walk(program, (node, [parent]) => {
    if (node.type === 'CallExpression' && start && node.callee.name === start) {
      const [options] = node.arguments;
      const spa = options?.type === 'ObjectExpression' && property(options, 'spa')?.value;
      if (parent?.type !== 'ArrayExpression' || node.arguments.length !== 1 || spa?.type !== 'ObjectExpression' ||
          spa.properties.some((item) => keyOf(item) !== 'enabled') || property(spa, 'enabled')?.value?.value !== true ||
          options.properties.some((item) => !['router', 'pages', 'prerender', 'spa', 'sitemap'].includes(keyOf(item)))) return;
      const router = property(options, 'router')?.value;
      if (router && (router.type !== 'ObjectExpression' || router.properties.some((item) => !['routesDirectory', 'generatedRouteTree', 'routeFileIgnorePattern', 'codeSplittingOptions'].includes(keyOf(item))))) return;
      const splitting = router && property(router, 'codeSplittingOptions')?.value;
      const groups = splitting?.type === 'ObjectExpression' && property(splitting, 'defaultBehavior')?.value;
      if (plan.navigation && groups?.type === 'ArrayExpression') {
        plan.splitComponents = groups.elements.some((group) => group?.type === 'ArrayExpression' &&
          group.elements.length === 1 && group.elements[0]?.value === 'component');
      }
      edits.replace(node.start, node.end, '[]');
      calls++;
    }
    const key = keyOf(node);
    if (['middleware', 'proxy', 'routeRules', 'redirects', 'rewrites', 'headers', 'handlers', 'base', 'baseURL', 'serverHandlers'].includes(key)) plan.block(file, `move ${key} to SpacePress before importing client routes`);
    if (!custom && ['define', 'alias', 'resolve', 'envPrefix'].includes(key)) plan.block(file, `carry ${key} over to spacepress.vite.ts before importing`);
  });
  if (calls !== 1) {
    plan.block(file, 'expected a single tanstackStart plugin with spa.enabled set to true and no custom server or entry options');
    return;
  }
  edits.remove(plugin);
  plan.moved.add(file);
  plan.files.set(file, edits.render());
  plan.note(file, 'Removed the Start plugin. Only plugins and settings in spacepress.vite.ts run in the browser build. Review prerendered pages and their metadata');
}

// The factory is kept, so browser-only initialization around the constructor
// can stay. Check the actual return value, including a named local router.
function routerFactory(program, imports, tree) {
  const makers = imports.filter((item) => item.source === '@tanstack/react-router')
    .flatMap((item) => item.node?.specifiers ?? []).filter((item) => item.imported?.name === 'createRouter').map((item) => item.local.name);
  const exported = program.body.some((item) => item.type === 'ExportNamedDeclaration' && !item.source &&
    (item.declaration?.id?.name === 'getRouter' || item.declaration?.declarations?.some((part) => part.id.name === 'getRouter') ||
      item.specifiers?.some((part) => part.local.name === 'getRouter' && part.exported.name === 'getRouter')));
  const factory = declarations(program).get('getRouter');
  if (!exported || !isFunction(factory) || factory.async || factory.generator) return false;
  const body = factory.body;
  let call = unwrap(body);
  if (body.type === 'BlockStatement') {
    const last = body.body.at(-1);
    if (last?.type !== 'ReturnStatement') return false;
    let returns = 0;
    walk(body, (node) => {
      if (isFunction(node)) return false;
      if (node.type === 'ReturnStatement') returns++;
    });
    if (returns !== 1) return false;
    call = unwrap(last.argument);
    if (call?.type === 'Identifier') call = declarations(body).get(call.name);
  }
  if (call?.type !== 'CallExpression' || !makers.includes(call.callee.name)) return false;
  const [options] = call.arguments;
  return options?.type === 'ObjectExpression' && property(options, 'routeTree')?.value?.name === tree &&
    options.properties.every((item) => keyOf(item) && !['basepath', 'rewrite', 'trailingSlash'].includes(keyOf(item)));
}

export function clientRouter(plan, native) {
  const { project } = plan;
  const router = project.files.find((file) => /^(src|app)\/router\.tsx?$/.test(file));
  if (!router) { plan.block('src/router.tsx', 'expected a router that exports getRouter'); return; }
  const dir = posix.dirname(router);
  const { imports, program } = project.module(router);
  const routeImport = imports.find((item) => item.names.includes('routeTree') && !item.typeOnly);
  const tree = routeImport?.target;
  const local = routeImport?.node?.specifiers?.find((item) => item.imported?.name === 'routeTree')?.local.name;
  if (!tree || !local) { plan.block(router, 'import routeTree from the generated router tree'); return; }
  if (!routerFactory(program, imports, local)) {
    plan.block(router, 'export a synchronous getRouter returning createRouter with the generated routeTree and no basepath, URL rewrites or trailing slash changes');
  }
  if (native) {
    plan.navigation = 'src/spacepress/navigation.jsx';
    for (const file of [plan.navigation, 'src/spacepress/navigation.d.ts', 'src/spacepress/urls.js', 'src/spacepress/transitions.js']) plan.stands.add(file);
    // Shared workspace components are outside the edited project. Give their
    // imports the very same provider and hooks as the app's local source.
    if (project.settings) plan.names.set('@tanstack/react-router', 'src/spacepress/navigation');
    else plan.note(router, 'Path aliases come from a shared config. Map @tanstack/react-router to src/spacepress/navigation there if workspace components use it');
    if (project.aliases.some(({ pattern }) => pattern === '@tanstack/react-router')) plan.block(project.settings?.file ?? 'tsconfig.json', 'remove the existing React Router path mapping before importing');
  }
  plan.clientEntry = `${dir}/client.tsx`;
  plan.trailingSlash = false;
  const configs = project.files.filter((file) => /^vite\.config\.[cm]?[jt]s$/.test(file));
  if (configs.length !== 1) plan.block('vite.config.ts', 'expected a Vite config with the Start SPA plugin');
  else detachStart(plan, configs[0]);
  clientEntry(plan, plan.clientEntry, router);
  pages(plan, tree);
  const hostFiles = staticHost(plan);
  // Generated trees are often ignored. Keep the imported snapshot in a tracked file
  // so a fresh checkout builds without the Start plugin or its type registration.
  const generated = project.module(tree);
  const edits = new Edits(generated.text);
  for (const item of generated.program.body) {
    if ((item.type === 'TSModuleDeclaration' && item.id.value === '@tanstack/react-start') ||
        (item.type === 'ImportDeclaration' && item.importKind === 'type' && item.source.value === '@tanstack/react-start')) edits.remove(item);
  }
  project.cache.set(tree, project.inspect(tree, edits.render()));
  plan.routeTree = tree;
  plan.places.set(tree, posix.join(posix.dirname(tree), 'spacepress-routes.ts'));
  const entry = plan.files.get(plan.clientEntry);
  if (entry) {
    project.cache.set(plan.clientEntry, project.inspect(plan.clientEntry, entry));
    browserModule(plan, plan.clientEntry);
    if (!project.has('spacepress.vite.ts')) plan.files.set('spacepress.vite.ts', 'export default { envPrefix: "VITE_" };\n');
  }
  for (const file of project.files) {
    if (/^(app|nitro)\.config\.\w+$/.test(file)) plan.block(file, 'move this server configuration into SpacePress before importing');
    if (/^((src|app)\/)?(client|router)\.[cm]?[jt]sx?$/.test(file) && file !== router && file !== plan.clientEntry) plan.block(file, 'expected one router and an optional client.tsx beside it');
    if (/^((src|app)\/)?(start|server|ssr|global-middleware)\.[cm]?[jt]sx?$/.test(file)) startEntry(plan, file);
    if (/^((src|app)\/)?server\/(middleware|routes|api|plugins)\//.test(file)) plan.block(file, 'move server handlers into SpacePress routes first');
  }
  hostRules(plan, hostFiles);
  plan.note(router, native
    ? 'SpacePress serves each URL. The generated navigation module runs the layouts, guards and loaders in React. Check the browser flows and move document markup into sp/app/layout.tsx'
    : 'SpacePress serves each URL. TanStack Router runs the layouts, data loaders and navigation in the browser. Move document-only content into sp/app/layout.tsx');
}
