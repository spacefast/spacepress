// Combine native request handlers and server-rendered leaf pages with a Start browser tree.
import { Edits, evaluate, isFunction, keyOf, property, shake, tagName, unwrap } from './ast.mjs';
import { returned } from './route.mjs';
import { convertStartRoute, routeOptions } from './tanstack.mjs';
import { relativeImport } from './project.mjs';

const dataFile = 'src/spacepress/start-loader.ts';
const plainElement = (node, tag) => node?.type === 'JSXElement' && tagName(node) === tag && !node.openingElement.attributes.length;
const children = (node) => node.children.filter((child) => child.type !== 'JSXText' || child.value.trim());

// Start applies its own default when it creates a request router. Accept only the
// standalone configuration. Any other startup logic still needs the entry check.
export function startDefault(plan, dir, fallback) {
  const { project } = plan;
  const file = project.files.find((path) => path.startsWith(dir + '/') && /^start\.[jt]sx?$/.test(path.slice(dir.length + 1)));
  if (!file) return fallback;
  const { program } = project.module(file);
  const [imp, exp] = program.body;
  if (program.body.length !== 2 || imp.type !== 'ImportDeclaration' || imp.source.value !== '@tanstack/react-start' ||
      imp.specifiers.length !== 1 || imp.specifiers[0].imported?.name !== 'createStart' ||
      exp.type !== 'ExportNamedDeclaration' || exp.declaration?.kind !== 'const' || exp.declaration.declarations.length !== 1) return fallback;
  const [decl] = exp.declaration.declarations;
  const call = unwrap(decl.init);
  if (decl.id.name !== 'startInstance' || call?.type !== 'CallExpression' ||
      call.callee.name !== imp.specifiers[0].local.name || call.arguments.length !== 1) return fallback;
  const [factory] = call.arguments;
  if (!isFunction(factory) || factory.generator || factory.params.length) return fallback;
  const options = factory.body.type === 'BlockStatement'
    ? factory.body.body.length === 1 && factory.body.body[0].type === 'ReturnStatement' && unwrap(factory.body.body[0].argument)
    : unwrap(factory.body);
  if (options?.type !== 'ObjectExpression' || options.properties.length !== 1) return fallback;
  const [setting] = options.properties;
  if (keyOf(setting) !== 'defaultSsr') return fallback;
  const literal = unwrap(setting.value);
  const value = literal?.value;
  if (!['BooleanLiteral', 'StringLiteral'].includes(literal?.type) || ![true, false, 'data-only'].includes(value)) {
    plan.block(file, 'use a literal defaultSsr of true, false or "data-only" in createStart');
    return fallback;
  }
  plan.startConfig = file;
  plan.moved.add(file);
  return value;
}

// WordPress owns the outer document. Only discard the stock HTML shell.
function stockRoot(project, file, options) {
  const scope = project.scope(file);
  const local = (node) => node?.type === 'Identifier' ? scope(node.name)?.node : node;
  const fromRouter = (name) => project.module(file).imports.some((item) => item.source === '@tanstack/react-router' &&
    item.node.specifiers.some((spec) => spec.imported?.name === name && spec.local.name === name));
  const view = property(options, 'component')?.value;
  if (property(options, 'component') && (!view || !fromRouter('Outlet'))) return false;
  if (view && view.name !== 'Outlet' && !plainElement(returned(local(view)), 'Outlet')) return false;
  const shell = property(options, 'shellComponent');
  if (!shell) return true;
  if (!fromRouter('HeadContent') || !fromRouter('Scripts')) return false;
  const doc = returned(local(shell.value));
  if (!plainElement(doc, 'html')) return false;
  const [head, body, extra] = children(doc);
  if (extra || !plainElement(head, 'head') || !plainElement(body, 'body')) return false;
  const [content, scripts, rest] = children(body);
  return children(head).length === 1 && plainElement(children(head)[0], 'HeadContent') &&
    content?.expression?.name === 'children' && plainElement(scripts, 'Scripts') && !rest;
}

// Keep the original module for the compiler's cross-request state checks.
// Recompute the browser graph after cutting the handler or loader and its private imports.
function browserCopy(plan, file, option, replace) {
  const { project } = plan;
  const source = project.module(file);
  const { statement } = routeOptions(source.program);
  if (source.program.body.some((node) => node.type.startsWith('Export') && node !== statement && node.exportKind !== 'type')) {
    plan.block(file, 'move additional exports to their own module before splitting server and browser code');
    return;
  }
  const edit = new Edits(source.text);
  edit.replace(option.start, option.end, replace);
  const copy = project.inspect(file, edit.render());
  const route = routeOptions(copy.program);
  const edits = new Edits(copy.text);
  shake(copy, [route.statement], edits, new Set(), { refuse: (node, reason) => plan.block(file, reason) });
  project.cache.set('browser:' + file, project.inspect(file, edits.render()));
}

export function finishBrowserRoutes(plan) {
  // A file copied into sp/ for PHP can still be part of the browser tree.
  // An unchanged browser file has no replacement in plan.files.
  for (const file of plan.serverCode.keys()) if (plan.browser.has(file) && plan.places.get(file) === file) plan.moved.delete(file);
  for (const [file, binding] of plan.pageLoaders ?? []) {
    const source = plan.browser.get(file);
    if (!source) { plan.block(file, 'the generated router tree must load this route'); continue; }
    plan.stands.add(dataFile);
    plan.browser.set(file, `import { pageLoader as ${binding} } from ${JSON.stringify(relativeImport(file, dataFile))};\n${source}`);
  }
}

export function serverPages(plan, entries, paths, fallback, rootId) {
  const { project } = plan;
  const root = entries.find((entry) => entry.root);
  const handled = new Map();
  const plainRoot = root && root.options.properties.every((prop) => ['ssr', 'component', 'shellComponent'].includes(keyOf(prop))) &&
    stockRoot(project, root.file, root.options);
  const rootGuard = !root || root.options.properties.some((prop) => !keyOf(prop) ||
    ['loader', 'beforeLoad', 'context', 'middleware', 'server'].includes(keyOf(prop)));
  const mode = (entry, inherited) => {
    const option = property(entry.options, 'ssr');
    if (entry.options.properties.filter((item) => keyOf(item) === 'ssr').length > 1) plan.block(entry.file, 'declare ssr only once');
    if (!option) return inherited;
    const value = evaluate(option.value, project.scope(entry.file));
    if (![true, false, 'data-only'].includes(value)) plan.block(entry.file, 'use a fixed ssr value of true, false or "data-only" so SpacePress can select a renderer');
    return value;
  };
  const rootMode = root && mode(root, fallback);
  if (root && property(root.options, 'server')) plan.block(root.file, 'move root server handlers to a dedicated file route');
  if (root && (rootMode ?? !plan.startSpa) && ['loader', 'beforeLoad', 'context'].some((key) => property(root.options, key))) {
    plan.block(root.file, 'move root data and guards into a SpacePress layout with access rules before importing');
  }
  for (const entry of entries) {
    if (entry === root) continue;
    const { file, options, id } = entry;
    const server = property(options, 'server');
    const loader = property(options, 'loader');
    // SPA mode has no implicit SSR. Explicit settings still matter for prerendered pages.
    let ssr = mode(entry, fallback ?? !plan.startSpa);
    if (rootMode === 'data-only' && ssr === true) ssr = 'data-only';
    if (rootMode === false) ssr = false;
    if (!server && !ssr) continue;
    if (!server && ssr === 'data-only' && !loader && options.properties.every((prop) => ['ssr', 'component'].includes(keyOf(prop)))) continue;
    const path = id?.replace(/(.)\/$/, '$1');
    const url = paths.get(path);
    const parent = entries.some((other) => other !== entry && other.id && id?.startsWith(other.id + '/'));
    if (!url || parent || path.endsWith('/$') || handled.has(path)) {
      plan.block(file, 'put this server route at one generated leaf URL without a parent layout or catch-all');
      continue;
    }
    const keys = options.properties.map(keyOf);
    if (keys.includes('beforeLoad') || keys.includes('context') || rootGuard) {
      plan.block(file, 'move the parent or route guard into SpacePress access rules before importing this server route');
      continue;
    }
    if (new Set(keys).size !== keys.length || keys.some((key) => !(server ? ['server'] : ['component', 'loader', 'ssr']).includes(key))) {
      plan.block(file, server ? 'keep server handlers in their own file route without a page or middleware' : 'use inline ssr, loader and component options for a server page. Move other request behavior to SpacePress first');
      continue;
    }
    if (!server && !plainRoot) {
      plan.block(file, 'render server pages under a plain root Outlet. Move the custom document and root behavior to a SpacePress layout');
      continue;
    }
    if (!server && (!property(options, 'component') || project.has(plan.clientEntry))) {
      plan.block(file, 'use a route component and the default Start client entry to hydrate server pages');
      continue;
    }
    const load = loader?.type === 'ObjectMethod' ? loader : unwrap(loader?.value);
    if (loader && (load?.generator || !(loader.type === 'ObjectMethod' ? loader.kind === 'method' : isFunction(load)))) {
      plan.block(file, 'write the loader inline and destructure only params so it can run on a SpacePress page');
      continue;
    }
    if (server && !server.value) { plan.block(file, 'use a static server.handlers object'); continue; }
    const dir = url.slice(1);
    plan.current = file;
    convertStartRoute(plan, file, { dir, browser: { ssr, rootId } });
    plan.current = undefined;
    handled.set(path, server ? 'handler' : 'page');
    if (server) {
      browserCopy(plan, file, options, '{}');
    } else {
      plan.serverPages = true;
      if (loader) {
        let binding = 'spacepressPageLoader';
        while (project.module(file).text.includes(binding)) binding += '_';
        (plan.pageLoaders ??= new Map()).set(file, binding);
        browserCopy(plan, file, loader, 'loader: ' + binding);
      }
    }
  }
  if (root && property(root.options, 'shellComponent') && (plan.serverPages || !plan.startSpa || handled.size)) {
    if (!plainRoot) {
      plan.block(root.file, 'move the custom Start document into a SpacePress layout before importing');
      return handled;
    }
    browserCopy(plan, root.file, root.options, '{}');
  }
  return handled;
}
