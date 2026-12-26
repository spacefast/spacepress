// What Next.js and TanStack Start routes have in common once they are SpacePress pages.
import { posix } from 'node:path';
import { Code, evaluate, isFunction, source, tagName, attribute, unwrap, walk } from './ast.mjs';
import { isStyle, relativeImport } from './project.mjs';
import { styleFile } from './server.mjs';
import { uses } from './scope.mjs';

const partsOf = (dir) => [...dir.matchAll(/(\[?)\[(\.\.\.)?([^\]]+)\]/g)].map(([, optional, rest, name]) => ({ optional: Boolean(optional), rest: Boolean(rest), name }));
const typed = (parts, type) => parts.length ? `{ ${parts.map((part) => `${part.name}: ${type(part)}`).join('; ')} }` : '{}';
/** `{ slug: string; rest: string[] }` for the `[slug]` and `[...rest]` folders of a route. */
export const paramsType = (dir) => typed(partsOf(dir), ({ rest }) => rest ? 'string[]' : 'string');
/** The same as Next.js has it: an optional part that isn't in the address is undefined. */
export const nextParamsType = (dir) => typed(partsOf(dir), ({ rest, optional }) => rest ? `string[]${optional ? ' | undefined' : ''}` : 'string');
/**
 * The `params` Next.js gives a page or layout, from SpacePress's. It leaves each part encoded, as `x%3Ay` for `x:y`.
 * Functions for the <head> get the text itself (`encoded` false).
 */
export const nextParams = (dir, encoded = true) => !dir.includes(encoded ? '[' : '[[') ? 'params' : `{ ${partsOf(dir).map(({ optional, rest, name }) => {
  const list = `params.${name}${encoded ? '.map((part) => encodeURIComponent(part))' : ''}`;
  return `${name}: ${!rest ? encoded ? `encodeURIComponent(params.${name})` : `params.${name}` : optional ? `params.${name}.length ? ${list} : undefined` : list}`;
}).join(', ')} }`;

/** The attributes of a tag for the <head>, or undefined when one isn't fixed. */
export function headTag(plan, file, element) {
  const values = Object.fromEntries(element.openingElement.attributes.map((item) => [item.name?.name ?? '...', !item.value ? true : item.value.type === 'StringLiteral' ? item.value.value : evaluate(item.value.expression, plan.project.scopeAt(file, item))]));
  delete values.key;
  return Object.values(values).includes(undefined) || Object.hasOwn(values, '...') ? undefined : values;
}

/** The SpacePress document has no `<html>` or `<body>` of its own: their classes go on WordPress's body. */
export function stripDocument(plan, api, file) {
  const { edits, module } = api;
  let found = false;
  walk(module.program, (node) => {
    if (api.dropped.has(node)) return false;
    if (node.type !== 'JSXElement') return;
    const tag = tagName(node);
    if (!['html', 'body', 'head'].includes(tag)) return;
    found = true;
    if (tag === 'head') {
      for (const child of node.children) {
        // `{hide && <meta />}`: only text and comments say nothing.
        if (child.type !== 'JSXElement' && child.type !== 'JSXText' && !/^(JSXEmptyExpression|StringLiteral)$/.test(child.expression?.type)) { api.block(child, 'the importer can\'t read this part of <head>. Write its tags in the layout\'s metadata'); continue; }
        if (child.type !== 'JSXElement' || api.headTags?.has(tagName(child))) continue;
        // `<ScriptOnce>` runs its text once, before the page is drawn. So does an inline script in metadata.
        if (api.once?.names.has(tagName(child))) {
          const parts = child.children.filter((part) => part.type !== 'JSXText' || part.value.trim());
          const code = parts.length === 1 ? parts[0].type === 'JSXText' ? parts[0].value.trim() : evaluate(parts[0].expression, plan.project.scopeAt(file, child)) : undefined;
          if (node.children.slice(0, node.children.indexOf(child)).some((part) => part.type === 'JSXElement' && /^[A-Z]/.test(tagName(part)) && !api.once.names.has(tagName(part)))) { api.block(child, 'this script runs after the tags from head() or another component, and in metadata it would run first. Move it above them'); continue; }
          if (typeof code === 'string' && !child.openingElement.attributes.length) api.once.scripts.push(code); else api.block(child, 'write this script as one fixed text');
          continue;
        }
        // A component here draws no visible tag. It works the same at the start of the page.
        if (/^[A-Z]/.test(tagName(child)) && !child.children.length) { (api.fromHead ??= []).push(child); continue; }
        const values = headTag(plan, file, child);
        if (!values) { api.block(child, 'move this <head> tag into the layout\'s metadata'); continue; }
        // Next.js prints this beside the tags from its metadata, and SpacePress prints one.
        if (tagName(child) === 'meta' && /robots|bot\b/i.test(values.name)) { api.block(child, 'move these robots rules into the metadata of the layout and its pages, so each page has one set'); continue; }
        if (tagName(child) === 'link') (api.headValues ??= { meta: [], links: [] }).links.push({ ...values, crossOrigin: values.crossOrigin });
        else if (tagName(child) === 'meta') (api.headValues ??= { meta: [], links: [] }).meta.push(values);
        else api.block(child, 'move this <head> tag into the layout\'s metadata');
      }
      // Their own edits, such as becoming an island, still apply inside.
      const moved = api.fromHead ?? [];
      edits.replace(node.start, node.end, () => moved.map((child) => edits.render(child.start, child.end)).join(''));
      return moved.length ? undefined : false;
    }
    edits.replace(node.openingElement.start, node.openingElement.end, tag === 'html' ? '<>' : '');
    if (node.closingElement) edits.replace(node.closingElement.start, node.closingElement.end, tag === 'html' ? '</>' : '');
    for (const item of node.openingElement.attributes) {
      const name = item.name?.name;
      if (['suppressHydrationWarning', 'key'].includes(name)) continue;
      const value = item.value?.type === 'StringLiteral' ? item.value.value : evaluate(item.value?.expression, plan.project.scopeAt(file, item)) ?? joinedClasses(item.value?.expression, plan.project.scopeAt(file, item));
      // Next.js's root layout keeps them where they are, worked out for each request if they have to be.
      const place = api.document && { className: `${tag}Class`, ...(tag === 'html' ? { lang: 'lang' } : {}) }[name];
      if (place && item.value) { api.document[place] = typeof value === 'string' ? { value } : { node: item.value.expression }; continue; }
      if (name === 'className' && typeof value === 'string') plan.bodyClasses.push(...value.split(/\s+/).filter(Boolean));
      else if (name === 'lang' && typeof value === 'string') { if (!/^en\b/i.test(value)) plan.note(api.where(item), `set the site language to "${value}" in WordPress (Settings → General). WordPress prints <html lang>`); }
      else api.block(item, `<${tag}> can only keep a fixed className and lang. WordPress prints this element`);
    }
  });
  return found;
}

/** `cn("a", b.className, on && "c")` with fixed arguments, whatever the helper is called. */
function joinedClasses(node, scope) {
  if (node?.type !== 'CallExpression' || !/^(cn|clsx|classNames|classnames|cx|twMerge)$/.test(node.callee.name ?? '')) return undefined;
  const values = node.arguments.map((item) => evaluate(item, scope));
  return values.every((value) => typeof value === 'string') ? values.join(' ') : undefined;
}

/** Adds what the root layout needs beyond its own source. */
export function rootLayout(plan, api) {
  api.head.push('import "./document.css";');
  plan.files.set('sp/app/document.css', '');
}

/** Undoes WordPress's own `:where(body) { margin: 0 }`. It is as weak, and first, so any margin the project sets wins. */
const BODY_MARGIN = '/* WordPress removes the margin browsers give a page. This puts it back where your styles set none. */\n:where(body) { margin: revert-layer; }\n';

/** Browser code the import writes itself. */
export const ACTIVE_LINKS = 'sp/app/active-links.client.ts';
export function finishDocument(plan) {
  if (!plan.files.has('sp/app/document.css')) return;
  plan.files.set('sp/app/document.css', `/* WordPress wraps the page in one element. Let the body's own layout reach your markup. */\n.wp-site-blocks { display: contents; }\n${BODY_MARGIN}/* A browser component sits in one more element. Your layout reaches what is in it. */\n[data-sp-react-island]:not([data-sp-loading]) { display: contents; }\n${[...plan.fontCss].map((rule) => `${rule}\n`).join('')}`);
  if (plan.bodyClasses.length) plan.files.set('sp/document.ts', `import { wp } from "spacepress/server/wp";\n\nexport const bodyClass = wp.filter("body_class", (_ctx, classes: string[]) => [...classes, ${[...new Set(plan.bodyClasses)].map((name) => JSON.stringify(name)).join(', ')}]);\n`);
  if (plan.activeLinks) {
    plan.files.set(ACTIVE_LINKS, `// Marks links to the current page, as the router's activeProps did.
/** The classes each link has whether or not it is active. */
const always = new WeakMap<Element, string[]>();
function update() {
  const path = location.pathname.replace(/(.)\\/$/, "$1");
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-active-class]")) {
    const own = new URL(link.href).pathname.replace(/(.)\\/$/, "$1");
    const active = path === own || (!link.hasAttribute("data-active-exact") && own !== "/" && path.startsWith(own + "/"));
    const kept = always.get(link) ?? [...link.classList];
    always.set(link, kept);
    for (const name of (link.dataset.activeClass ?? "").split(" ").filter(Boolean)) if (!kept.includes(name)) link.classList.toggle(name, active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}
update();
document.addEventListener("sp:navigated", update);
`);
    const layout = plan.files.get('sp/app/layout.tsx');
    plan.files.set('sp/app/layout.tsx', layout.replace('import "./document.css";', 'import "./document.css";\nimport "./active-links.client.ts";'));
  }
}

export function useStyle(plan, api, target) {
  if (!isStyle(target)) return;
  const place = styleFile(plan, target);
  api.head.push(`import ${JSON.stringify(`./${posix.relative(posix.dirname(api.out), place)}`.replace('./..', '..'))};`);
}

/**
 * Search engine rules, exactly or not at all: losing one could list a page that was hidden.
 * A value from the request stays code.
 */
function robots(plan, item, where) {
  const refuse = () => { plan.block(where, 'these robots rules can\'t be carried over exactly. Use only { index, follow }'); return undefined; };
  if (item instanceof Code) return refuse();
  if (typeof item === 'string') {
    const rules = item.toLowerCase().split(',').map((rule) => rule.trim()).filter(Boolean);
    if (rules.some((rule) => !['index', 'noindex', 'follow', 'nofollow', 'none', 'all'].includes(rule))) return refuse();
    return { index: !rules.some((rule) => ['noindex', 'none'].includes(rule)), follow: !rules.some((rule) => ['nofollow', 'none'].includes(rule)) };
  }
  const { index, follow, googleBot, ...rest } = item;
  if (Object.keys(rest).length || [index, follow].some((value) => value !== undefined && typeof value !== 'boolean' && !(value instanceof Code))) return refuse();
  if (googleBot !== undefined) {
    if (typeof googleBot !== 'object' || googleBot instanceof Code || ['index', 'follow'].some((name) => googleBot[name] !== undefined && googleBot[name] !== item[name]) || Object.entries(googleBot).some(([name, value]) => /^no/.test(name) || value instanceof Code)) return refuse();
    plan.note(where, 'robots.googleBot preview limits were left out');
  }
  return { index, follow };
}

/** TanStack's `head()` result as SpacePress metadata. `style(name)` takes imported stylesheets. */
export function tanstackMetadata(plan, value, where, style) {
  const out = {};
  const lost = [];
  // A tag chosen by the request could be the one that hides the page from search engines.
  if ([value.meta, value.links, value.scripts].some((list) => list !== undefined && !Array.isArray(list)) || [...(value.meta ?? []), ...(value.links ?? []), ...(value.scripts ?? [])].some((item) => item instanceof Code || [item?.name, item?.property, item?.rel].some((key) => key instanceof Code))) { plan.block(where, 'some head tags depend on the request. Write each tag out, and put only its content in code'); return out; }
  const social = { 'og:title': ['openGraph', 'title'], 'og:description': ['openGraph', 'description'], 'og:type': ['openGraph', 'type'], 'og:image': ['openGraph', 'image'], 'og:site_name': ['openGraph', 'siteName'], 'og:locale': ['openGraph', 'locale'], 'twitter:card': ['twitter', 'card'], 'twitter:title': ['twitter', 'title'], 'twitter:description': ['twitter', 'description'], 'twitter:site': ['twitter', 'site'], 'twitter:image': ['twitter', 'image'] };
  for (const item of value.meta ?? []) {
    if (!item || item.charSet || item.charset) continue;
    const name = item.name ?? item.property;
    if (item.title !== undefined) out.title = item.title;
    else if (item.content === undefined || item.content === null) continue;
    else if (name === 'description') out.description = item.content;
    else if (name === 'viewport') out.viewport = item.content;
    else if (name === 'theme-color') out.themeColor = item.content;
    else if (name === 'robots') out.robots = robots(plan, item.content, where);
    else if (/bot/i.test(name)) plan.block(where, `the ${name} rules can't be carried over. Use a robots tag`);
    else if (social[name]) (out[social[name][0]] ??= {})[social[name][1]] = item.content;
    else lost.push(name ?? 'a tag');
  }
  for (const item of value.links ?? []) {
    if (!item) continue;
    if (['preconnect', 'dns-prefetch'].includes(item.rel) && /fonts\.(googleapis|gstatic)/.test(item.href)) continue;
    if (item.rel === 'stylesheet' && item.href instanceof Code && style(item.href.text)) continue;
    const link = {};
    for (const name of ['rel', 'href', 'type', 'hreflang', 'title', 'sizes', 'as']) if (item[name] !== undefined) link[name] = item[name];
    if (item.crossOrigin !== undefined) link.crossorigin = item.crossOrigin === true || item.crossOrigin === 'anonymous' ? '' : item.crossOrigin;
    (out.links ??= []).push(link);
  }
  for (const item of value.scripts ?? []) {
    if (!item) continue;
    (out.scripts ??= []).push(item.src ? item.type === 'module' ? item.src : { src: item.src, strategy: item.async ? 'async' : 'defer' } : { inline: item.children });
  }
  if (lost.length) plan.note(where, `head tags ${lost.join(', ')} have no SpacePress field and were left out`);
  return out;
}

/** The object a function returns, for functions made of one return. */
export function returned(fn) {
  if (!isFunction(fn)) return undefined;
  const body = fn.body.type === 'BlockStatement' ? fn.body.body.length === 1 && fn.body.body[0].type === 'ReturnStatement' ? fn.body.body[0].argument : undefined : fn.body;
  const value = unwrap(body);
  // `loaderData ? { meta } : undefined`: the loader always ran here.
  return value?.type === 'ConditionalExpression' && value.test.type === 'Identifier' && value.test.name === 'loaderData' && ['Identifier', 'NullLiteral'].includes(unwrap(value.alternate)?.type) ? unwrap(value.consequent) : value;
}

/**
 * Turns Web `Request` handlers into SpacePress ones: the body arrives as text, headers as an object.
 * Pass the parameter node for a direct request, or its name for a framework's generated binding.
 * `readMember` can translate a framework-specific field before the Web Request checks.
 */
export function requestBody(api, fn, parameter, readMember) {
  const { edits } = api;
  const request = typeof parameter === 'string' ? parameter : parameter.name;
  const refers = (node) => node?.name === request && (typeof parameter === 'string' || uses(api.module.program).parameters.get(node) === parameter);
  walk(fn.body, (node, [parent, outer]) => {
    if (node.type === 'Identifier' && refers(node) && parent?.type !== 'MemberExpression') {
      if (parent?.type === 'ObjectProperty' && parent.key === node && !parent.shorthand) return;
      api.block(node, 'this handler passes the whole Request on. Pass the values it needs instead');
    }
    if (node.type === 'AwaitExpression' && node.argument.type === 'CallExpression' && refers(node.argument.callee.object)) {
      const method = node.argument.callee.property.name;
      if (method === 'json') { const type = parent?.type === 'VariableDeclarator' && parent.id.typeAnnotation?.typeAnnotation; edits.replace(node.start, node.end, `JSON.parse(${request}.body)${type ? ` as ${api.module.text.slice(type.start, type.end)}` : ''}`); }
      else if (method === 'text') edits.replace(node.start, node.end, `${request}.body`);
      else api.block(node, `request.${method}() isn't available. Read request.body, which is text`);
      return false;
    }
    if (node.type !== 'MemberExpression') return;
    if (refers(node.object) && readMember?.(node, parent, outer)) return false;
    const code = api.module.text.slice(node.start, node.end);
    if (refers(node.object.object) && code === `${request}.nextUrl.searchParams`) { edits.replace(node.start, node.end, `${request}.query`); return false; }
    if (refers(node.object.arguments?.[0]?.object) && code === `new URL(${request}.url).searchParams`) { edits.replace(node.start, node.end, `${request}.query`); return false; }
    if (refers(node.object.object) && code === `${request}.headers.get` && parent?.type === 'CallExpression' && parent.callee === node) {
      const name = parent.arguments[0];
      if (name?.type === 'StringLiteral') edits.replace(parent.start, parent.end, `(${request}.headers[${JSON.stringify(name.value.toLowerCase())}] ?? null)`); else api.block(node, 'read a fixed header name');
      return false;
    }
    if (!refers(node.object)) return;
    if (!['url', 'method', 'headers', 'nextUrl', 'json', 'text'].includes(node.property.name)) api.block(node, `request.${node.property.name} has no equivalent in a SpacePress route`);
    if (code === `${request}.nextUrl` || (code === `${request}.headers` && parent?.type !== 'MemberExpression')) api.block(node, `${code} can't be used as a whole. Read one value from it`);
  });
  // `const { searchParams } = new URL(request.url)` and `const url = new URL(request.url)`.
  walk(fn.body, (node) => {
    if (node.type !== 'VariableDeclarator' || !refers(node.init?.object ?? node.init?.arguments?.[0]?.object)) return;
    const init = api.module.text.slice(node.init?.start ?? 0, node.init?.end ?? 0);
    if (init !== `new URL(${request}.url)` && init !== `${request}.nextUrl`) return;
    if (node.id.type === 'ObjectPattern' && node.id.properties.length === 1 && node.id.properties[0].key?.name === 'searchParams' && node.id.properties[0].value.type === 'Identifier') edits.replace(node.start, node.end, `${node.id.properties[0].value.name} = ${request}.query`);
    else api.block(node, 'read query values with request.query.get("name") and the path from request.path');
  });
}
export { attribute, relativeImport, source };
