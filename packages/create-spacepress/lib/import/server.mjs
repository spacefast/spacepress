// Server code moves under sp/components/ and compiles to PHP. Browser components it renders
// become React islands that receive their props as JSON.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, posix } from 'node:path';
import { Edits, LOADS, attribute, effects, evaluate, isFunction, keyOf, line, property, source, tagName, unwrap, walk } from './ast.mjs';
import { FRAMEWORK, browserModule } from './client.mjs';
import { fontClasses, isScript, isStyle, relativeImport, slug } from './project.mjs';

const TYPES = new Set(['ReactNode', 'ReactElement', 'PropsWithChildren']);
const IMAGE = new Set(['src', 'alt', 'width', 'height', 'sizes', 'priority', 'loading', 'decoding', 'className', 'id', 'style', 'key']);
const LINK = new Set(['href', 'className', 'id', 'title', 'rel', 'target', 'aria-current', 'key']);
const FILL = 'position: "absolute", inset: 0, width: "100%", height: "100%"';
const pascal = (text) => text.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, _sep, char) => char.toUpperCase());

export const serverPath = (file) => `sp/components/${file.replace(/^src\//, '').replace(/\.(jsx?|mjs|mts)$/, (ext) => ext.endsWith('x') ? '.tsx' : '.ts')}`;

/** An output path only `from` may write. A second source that maps to it gets a name of its own. */
export function claim(plan, wanted, from) {
  const [, stem, ext] = /^(.*?)((?:\.\w+)*)$/.exec(wanted);
  for (let n = 1; ; n++) {
    const out = n === 1 ? wanted : `${stem}-${n}${ext}`;
    // Imports leave script extensions out, and some disks ignore case.
    const key = out.replace(/\.[cm]?[jt]sx?$/, '').toLowerCase();
    if (!plan.claimed.has(key)) plan.claimed.set(key, from);
    if (plan.claimed.get(key) === from) return out;
  }
}
/** Claims a route's file, which can't be renamed. */
export function claimRoute(plan, out, from) {
  if (claim(plan, out, from) !== out) plan.block(from, `another file already becomes ${out}. Keep one of them`);
}
const asset = (plan, target) => {
  const place = claim(plan, `sp/components/${target.replace(/^src\//, '')}`, target);
  plan.copies.set(place, target);
  return place;
};

/** Copies a stylesheet and the local files it names. Returns its new path. */
export function styleFile(plan, file) {
  if (plan.styles.has(file)) return plan.styles.get(file);
  const out = claim(plan, `sp/components/${file.replace(/^src\//, '')}`, file);
  plan.styles.set(file, out);
  const text = plan.project.read(file);
  if (/\.(scss|sass|less)$/.test(file)) plan.block(file, 'SpacePress builds plain CSS and Tailwind. Compile this stylesheet to .css first');
  if (/@tailwind\s+(base|components|utilities)/.test(text)) plan.block(file, 'this stylesheet uses Tailwind 3. Run `npx @tailwindcss/upgrade` first, then import again');
  if (/@import\s+["']tailwindcss/.test(text)) plan.tailwind = true;
  const from = posix.dirname(file);
  const to = posix.dirname(out);
  const move = (path) => {
    const target = posix.normalize(posix.join(from, path));
    if (!plan.project.has(target)) return path;
    return withDot(posix.relative(to, isStyle(target) ? styleFile(plan, target) : asset(plan, target)));
  };
  plan.files.set(out, text
    .replace(/(@import\s+)(["'])(\.{1,2}\/[^"']+|[^"':./][^"':]*\.css)\2/g, (all, start, quote, path) => {
      const target = posix.normalize(posix.join(from, path));
      return plan.project.has(target) ? `${start}${quote}${move(path)}${quote}` : all;
    })
    .replace(/(@(?:config|plugin|source)\s+(?:not\s+)?)(["'])(\.{1,2}\/[^"']+)\2/g, (_, start, quote, path) => `${start}${quote}${posix.relative(to, posix.normalize(posix.join(from, path)))}${quote}`)
    .replace(/url\(\s*(["']?)(\.{1,2}\/[^"')?#]+)/g, (_, quote, path) => `url(${quote}${move(path)}`));
  plan.moved.add(file);
  return out;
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
  const from = local ? relativeImport(file, target) : target;
  const shim = relativeImport(file, 'src/spacepress/browser.tsx');
  if (provider) plan.shim = true;
  const body = provider ? '<RouteData value={JSON.parse(json)}><Component /></RouteData>'
    : error ? '<Component {...JSON.parse(json)} reset={() => window.location.reload()} />' : '<Component {...JSON.parse(json)}>{children as Rendered}</Component>';
  const children = !provider && !error;
  plan.files.set(file, `/** @jsxImportSource react */\n"use client";\n${children ? 'import type { ReactNode as Rendered } from "react";\nimport type { ReactNode } from "spacepress/app";\n' : ''}import ${name === 'default' ? 'Component' : `{ ${name} as Component }`} from ${JSON.stringify(from)};\n${provider ? `import { RouteData } from ${JSON.stringify(shim)};\n` : ''}\nexport const islandRuntime = "react";\n\nexport function ${id}({ json${children ? ', children' : ''} }: { json: string${children ? '; children?: ReactNode' : ''} }) {\n  return ${body};\n}\n`);
  const result = { id, file };
  plan.islands.set(key, result);
  return result;
}

// These decide on the server who sees their children. In the browser the children are already sent.
const GATE = /(^|[@/-])(auth|authkit|auth0|clerk|kinde|stytch|logto|descope|supertokens|better-auth|permit|casl|launchdarkly)([/-]|\d|$)|^(@vercel\/)?flags(\/|$)|^next-auth|^@supabase\/auth/i;
/** Why a package's component can't become an island, or undefined. `gate` when it wraps server content. */
function packageRefusal(project, name, gate) {
  if (GATE.test(name)) return 'decides who may see a page. Use `export const access` in the page or its layout instead';
  const parts = name.split('/');
  const manifest = JSON.parse(readFileSync(join(project.root, 'node_modules', ...parts.slice(0, name.startsWith('@') ? 2 : 1), 'package.json'), 'utf8'));
  if (JSON.stringify(manifest.exports ?? {}).includes('"react-server"')) return 'has its own server version, which an island would skip. Replace it, or wrap it in a "use client" component if it\'s safe in the browser';
  if (!gate) return undefined;
  try { if (/["']use client["']/.test(readFileSync(createRequire(join(project.root, 'package.json')).resolve(name), 'utf8'))) return undefined; } catch { /* no entry to read */ }
  return 'may decide on the server whether its children are shown. Wrap it in a "use client" component if it doesn\'t';
}
export const reactPackage = (project, name) => {
  const parts = name.split('/');
  const file = join(project.root, 'node_modules', ...parts.slice(0, name.startsWith('@') ? 2 : 1), 'package.json');
  if (!existsSync(file)) return false;
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  return Boolean(manifest.peerDependencies?.react ?? manifest.dependencies?.react);
};

/**
 * Rewrites one server module for the PHP compiler. `prepare(edits, module, api)` makes the changes
 * a route file needs first. Returns the output path.
 */
export function serverModule(plan, file, out = serverPath(file), prepare) {
  const { project } = plan;
  if (!prepare) {
    if (plan.server.has(file)) return plan.server.get(file);
    out = claim(plan, out, file);
    plan.server.set(file, out);
  } else claimRoute(plan, out, file);
  const module = project.module(file);
  const { text, program } = module;
  const edits = new Edits(text);
  const where = (node) => `${file}:${line(text, node.start)}`;
  const block = (node, reason) => plan.block(where(node), reason);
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
  function importLocal(target) { return relativeImport(out, serverModule(plan, target)); }

  prepare?.(edits, module, api);
  for (const statement of effects(program, api.except)) block(statement, LOADS);
  // An import that goes away takes its file's own checks with it.
  const checks = (target, seen = new Set()) => {
    if (!target || !isScript(target) || seen.has(target) || plan.browser.has(target)) return;
    seen.add(target);
    const found = project.module(target);
    if (found.client || (plan.isomorphic && browserOnly(project, target))) return;
    for (const statement of effects(found.program)) plan.block(`${target}:${line(found.text, statement.start)}`, LOADS);
    for (const item of found.imports) if (!item.typeOnly) checks(item.target, seen);
  };
  for (const item of module.imports) if (dropped.has(item.node) && !item.typeOnly) checks(item.target);
  walk(program, (node) => { if (node.type === 'BlockStatement' && node.directives?.some((item) => item.value.value === 'use server')) block(node, 'this function is a server action. Move it into a mutation() in sp/server.ts, with an access rule, and use it as the form\'s action'); });

  for (const item of module.imports) {
    const { node, source: spec, target } = item;
    if (!node || dropped.has(node)) { if (item.dynamic) block(item.dynamic, 'PHP can\'t load a module at runtime. Import it at the top of the file'); continue; }
    const src = node.source;
    const specifiers = node.specifiers ?? [];
    if (target && isStyle(target)) {
      const place = styleFile(plan, target);
      const path = JSON.stringify(withDot(posix.relative(posix.dirname(out), place)));
      if (specifiers.length && !/\.module\.css$/.test(target)) edits.replace(node.start, node.end, `import ${path};`);
      else edits.replace(src.start, src.end, path);
      continue;
    }
    if (target && !isScript(target)) {
      const place = asset(plan, target);
      edits.replace(src.start, src.end, JSON.stringify(withDot(posix.relative(posix.dirname(out), place)) + (/\?raw$/.test(spec) ? '?raw' : '')));
      continue;
    }
    const interactive = target ? project.module(target).client || (plan.isomorphic && browserOnly(project, target)) || plan.forced.has(target) : !item.typeOnly && !FRAMEWORK.test(spec) && spec !== 'react' && specifiers.length > 0 && reactPackage(project, spec);
    if (interactive && !item.typeOnly) {
      if (node.type !== 'ImportDeclaration') { block(node, 'a server module can\'t re-export browser components. Import them where they are used'); continue; }
      const kept = [];
      for (const specifier of specifiers) {
        const name = specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.type === 'ImportSpecifier' ? specifier.imported.name ?? specifier.imported.value : null;
        if (specifier.importKind === 'type') continue;
        if (!name) { block(node, `import each browser component by name instead of "* as ${specifier.local.name}"`); continue; }
        if (/^[A-Z]/.test(specifier.local.name)) islands.set(specifier.local.name, { target: target ?? spec, name });
        else kept.push([specifier, name]);
      }
      if (kept.length && target) block(node, `server code uses ${kept.map(([item]) => item.local.name).join(', ')} from a browser module. Move it to a file without "use client"`);
      edits.replace(node.start, node.end, kept.length && !target ? `import { ${kept.map(([item, name]) => `${name} as ${item.local.name}`).join(', ')} } from ${JSON.stringify(spec)};` : () => islandImports(node));
      continue;
    }
    if (target) { edits.replace(src.start, src.end, JSON.stringify(importLocal(target))); continue; }
    if (spec === 'react') { reactImport(node, specifiers); continue; }
    if (!FRAMEWORK.test(spec)) continue;
    frameworkImport(node, spec, specifiers, item.typeOnly);
  }
  const imported = new Set();
  function islandImports(node) {
    return (node.specifiers ?? []).filter((specifier) => islands.has(specifier.local.name)).map((specifier) => {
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
      if (TYPES.has(name)) types.add(name === 'ReactNode' ? 'ReactNode' : name);
      else if (name === '*') names.React = specifier.local.name;
      else if (['Suspense', 'Fragment', 'StrictMode', 'ViewTransition', 'cache'].includes(name)) names[name] = specifier.local.name;
      else blockHere(node, `${name} from React has no server equivalent. Move the code that uses it to a "use client" component`);
    }
    edits.remove(node);
  }

  function frameworkImport(node, spec, specifiers, typeOnly) {
    edits.remove(node);
    if (typeOnly || spec === 'next' || spec === 'server-only') return;
    for (const specifier of specifiers) {
      if (api.used && !api.used.has(specifier.local.name)) continue;
      const name = specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.imported?.name;
      const local = specifier.local.name;
      const known = { 'next/link:default': 'NextLink', 'next/image:default': 'NextImage', '@tanstack/react-router:Link': 'RouterLink', '@tanstack/react-router:Outlet': 'Outlet', 'next/server:NextResponse': 'NextResponse', 'next/server:NextRequest': 'NextRequest', 'next/dynamic:default': 'dynamic' }[`${spec}:${name}`];
      if (specifier.importKind === 'type') continue;
      if (known) names[known] = local;
      else if (['next/navigation:notFound', 'next/navigation:redirect', 'next/navigation:permanentRedirect', '@tanstack/react-router:notFound', '@tanstack/react-router:redirect'].includes(`${spec}:${name}`)) names[name] = local;
      else if (/^next\/font\/(google|local)$/.test(spec) || /^geist\/font/.test(spec)) (names.fonts ??= new Map()).set(local, spec.startsWith('geist') ? { geist: local } : { family: name === 'default' ? null : name.replaceAll('_', ' ') });
      else if (['HeadContent', 'Scripts', 'ScrollRestoration', 'TanStackRouterDevtools', 'TanStackRouterDevtoolsPanel'].includes(name)) (names.empty ??= new Set()).add(local);
      else if (['createFileRoute', 'createRootRoute', 'createRootRouteWithContext', 'createServerFn'].includes(name)) names[name] = local;
      else block(node, `${name ?? spec} from ${spec} has no automatic SpacePress equivalent${spec === 'next/headers' ? '. A page reads the visitor from its `user` prop, and a route handler reads request.headers' : ''}`);
    }
  }

  const known = (node) => node ? evaluate(node, project.scopeAt(file, node, true)) : undefined;
  const literal = (node) => node?.type === 'StringLiteral' ? node.value : node?.type === 'JSXExpressionContainer' ? known(node.expression) : undefined;
  const value = (node) => !node ? 'true' : node.type === 'StringLiteral' ? JSON.stringify(node.value) : node.expression.type === 'JSXEmptyExpression' ? 'undefined' : edits.render(node.expression.start, node.expression.end);

  function renameTag(element, to) {
    edits.replace(element.openingElement.name.start, element.openingElement.name.end, to);
    if (element.closingElement) edits.replace(element.closingElement.name.start, element.closingElement.name.end, to);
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

  function renderIsland(element, { target, name }) {
    const made = island(plan, target, name);
    if (!project.has(target)) {
      const why = packageRefusal(project, target, element.children.some((child) => child.type !== 'JSXText' || child.value.trim()));
      if (why) block(element, `<${tagName(element)}> from ${target} ${why}`);
    }
    const attributes = element.openingElement.attributes;
    const statics = {};
    let fixed = true;
    let keyText = '';
    const parts = [];
    for (const item of attributes) {
      if (item.type === 'JSXSpreadAttribute') { fixed = false; parts.push(`...${edits.render(item.argument.start, item.argument.end)}`); continue; }
      const attr = item.name.name;
      if (attr === 'key') { keyText = ` ${edits.render(item.start, item.end)}`; continue; }
      const expression = unwrap(item.value?.expression);
      const lost = expression && notJson(expression);
      if (lost) blockHere(item, `<${tagName(element)}> gets ${lost} as \`${attr}\`. An island's props are JSON: build it inside the browser component`);
      const now = item.value ? literal(item.value) : true;
      if (now === undefined) fixed = false; else statics[attr] = now;
      parts.push(`${JSON.stringify(attr)}: ${value(item.value)}`);
    }
    const kids = element.children.some((child) => child.type !== 'JSXText' || child.value.trim());
    if (kids && element.children.some((child) => isFunction(unwrap(child.expression)))) blockHere(element, `<${tagName(element)}> takes a function as its children. Build it inside the browser component`);
    const json = fixed ? `{${source(JSON.stringify(statics))}}` : `{JSON.stringify({ ${parts.join(', ')} })}`;
    if (!fixed) plan.unrendered.add(made.id);
    edits.replace(element.start, element.end, () => `<${made.id}${keyText} json=${json}${kids ? `>${element.children.map((child) => edits.render(child.start, child.end)).join('')}</${made.id}>` : ' />'}`);
  }

  function link(element, router) {
    const attributes = element.openingElement.attributes;
    const get = (name) => attribute(element, name);
    let href;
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
      if (!item || expression?.type === 'ObjectExpression') { block(element, 'write this link\'s href as a string'); return; }
      href = item.value.type === 'StringLiteral' ? edits.render(item.value.start, item.value.end) : `{${value(item.value)}}`;
    }
    const ignored = new Set(['href', 'to', 'params', 'prefetch', 'replace', 'scroll', 'shallow', 'passHref', 'legacyBehavior', 'preload', 'resetScroll', 'activeProps', 'inactiveProps', 'activeOptions', 'hash']);
    const rest = attributes.filter((item) => !ignored.has(item.name?.name));
    const active = unwrap(get('activeProps')?.value?.expression);
    const activeClass = active && known(active)?.className;
    if (get('activeProps') && !activeClass) block(element, 'only a fixed className is supported in activeProps');
    const plain = activeClass || rest.some((item) => !LINK.has(item.name?.name));
    const extra = activeClass ? ` data-active-class=${JSON.stringify(activeClass)}${known(property(unwrap(get('activeOptions')?.value?.expression), 'exact')?.value) ? ' data-active-exact=""' : ''}` : '';
    if (activeClass) plan.activeLinks = true;
    if (!plain) app.add('Link');
    // The generated route map types `href`. A URL built at runtime can't be checked against it.
    const fixed = /^"/.test(href);
    const typed = plain ? href : fixed && plan.serves(JSON.parse(href)) ? href : fixed ? `{${href} as "/"}` : `{${/^\{`[^`]*`\}$/.test(href) ? href.slice(1, -1) : `(${href.slice(1, -1)})`} as "/"}`;
    const tag = plain ? 'a' : 'Link';
    const opening = element.openingElement;
    edits.replace(opening.start, opening.end, () => `<${tag} href=${typed}${extra}${rest.map((item) => ` ${edits.render(item.start, item.end)}`).join('')}${opening.selfClosing ? ' /' : ''}>`);
    if (element.closingElement) edits.replace(element.closingElement.name.start, element.closingElement.name.end, tag);
  }

  function image(element) {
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

  walk(program, (node, ancestors) => {
    const [parent] = ancestors;
    if (dropped.has(node)) return false;
    if (node.type === 'JSXElement') {
      const tag = tagName(node);
      const element = node.openingElement;
      if (islands.has(tag)) { renderIsland(node, islands.get(tag)); return; }
      if (names.empty?.has(tag)) { edits.replace(node.start, node.end, parent?.type === 'JSXElement' || parent?.type === 'JSXFragment' ? '' : 'null'); return false; }
      if ([names.Suspense, names.Fragment, names.StrictMode, names.ViewTransition, names.React && `${names.React}.Suspense`, names.React && `${names.React}.Fragment`].includes(tag) && !attribute(node, 'key')) {
        edits.replace(element.start, element.end, '<>');
        if (node.closingElement) edits.replace(node.closingElement.start, node.closingElement.end, '</>');
        return;
      }
      if (tag === names.NextLink) link(node, false);
      else if (tag === names.RouterLink) link(node, true);
      else if (tag === names.NextImage) image(node);
      else if (tag === names.Outlet) edits.replace(node.start, node.end, ['JSXElement', 'JSXFragment'].includes(parent?.type) ? '{children}' : 'children');
      const html = attribute(node, 'dangerouslySetInnerHTML');
      if (html) {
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
    } else if (node.type === 'TSQualifiedName' && node.left.name === names.React) {
      if (TYPES.has(node.right.name)) { types.add(node.right.name); edits.replace(node.start, node.end, node.right.name); }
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

  function call(node, parent) {
    const { callee } = node;
    if (callee.name && callee.name === names.cache) { edits.replace(node.start, node.end, () => edits.render(node.arguments[0].start, node.arguments[0].end)); return; }
    if (callee.name && callee.name === names.notFound) { app.add('notFound'); if (node.arguments.length) edits.replace(node.arguments[0].start, node.arguments.at(-1).end, ''); }
    else if (callee.name && [names.redirect, names.permanentRedirect].includes(callee.name)) {
      app.add('redirect');
      const target = unwrap(node.arguments[0]);
      if (target?.type === 'ObjectExpression') {
        const to = property(target, 'to') ?? property(target, 'href');
        if (!to || property(target, 'params') || property(target, 'search')) block(node, 'write this redirect\'s URL as one string');
        else edits.replace(node.start, node.end, () => `redirect(${edits.render(to.value.start, to.value.end)})`);
      } else edits.replace(node.start, node.end, () => `redirect(${edits.render(target.start, target.end)}${callee.name === names.permanentRedirect ? ', 308' : ''})`);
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
    const spec = names.fonts.get(node.init.callee.name);
    const options = known(node.init.arguments[0]) ?? (node.init.arguments.length ? undefined : {});
    if (!options) { block(node, 'font options must be fixed values'); return; }
    const local = node.id.name;
    const id = slug(local);
    const family = spec.family ?? pascal(local);
    if (spec.family) {
      const list = [options.weight ?? 'variable'].flat();
      const weights = list.includes('variable') ? [400, 500, 600, 700] : list.map(Number);
      for (const style of [options.style ?? 'normal'].flat()) plan.fonts.set(`${family}:${style}`, { family, weights, ...(style === 'italic' ? { style } : {}) });
    } else for (const [index, item] of [options.src].flat().entries()) {
      const path = posix.normalize(posix.join(posix.dirname(file), typeof item === 'string' ? item : item.path));
      const place = claim(plan, `sp/fonts/${posix.basename(path)}`, path);
      if (!existsSync(join(project.root, path))) { block(node, `font file ${path} doesn't exist`); return; }
      plan.copies.set(place, path);
      plan.fonts.set(`${family}:${index}`, { family, src: `./${place}`, weight: String(item.weight ?? options.weight ?? '100 900'), ...((item.style ?? options.style) === 'italic' ? { style: 'italic' } : {}) });
    }
    const stack = `"${family}", ${[options.fallback ?? 'sans-serif'].flat().join(', ')}`;
    plan.fontCss.add(`.font-${id} { font-family: ${stack}; }`);
    if (options.variable) plan.fontCss.add(`.font-${id}-variable { ${options.variable}: ${stack}; }`);
    edits.replace(node.init.start, node.init.end, source(fontClasses(local, Boolean(options.variable))));
  }

  api.lateTail = api.tail && typeof api.tail === 'function' ? api.tail() : '';
  let body = edits.render().replace(/^\/\/\/ <reference [^\n]*\n/gm, '');
  const imports = [];
  if (types.size) imports.push(`import type { ${[...types].sort().join(', ')} } from "spacepress/app";`);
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
