// Reads a Next.js Pages Router project. Next.js already sends every page component to the browser, so a
// page stays React. Its data loader and API handlers become PHP, and never reach the browser.
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, posix } from 'node:path';
import { effects, evaluate, isFunction, line, references, shake, tagName, attribute, unwrap, walk } from './ast.mjs';
import { browserModule, place, renamed } from './client.mjs';
import { API, DATA, PAGES_SHIM, STATIC, apiSource, dataSource, staticList, staticSource } from './pages-shim.mjs';
import { isScript, isStyle, relativeImport, slug } from './project.mjs';
import { styleFile } from './server.mjs';
import { paramsType, tanstackMetadata } from './route.mjs';
import { contextKeys, serverScript, writeScripts } from './serverjs.mjs';
import { claim, claimRoute } from './claim.mjs';


/** Compiles an MDX page that uses components, with the project's own MDX. Returns whether it could. */
function mdxPage(plan, file) {
  const { project } = plan;
  if (!/^(import|export)\s|<[A-Z]/m.test(project.read(file))) return false;
  try {
    const mdx = createRequire(join(project.root, 'package.json'))('@mdx-js/mdx');
    // MDX 1 writes JSX for its own element function, which its React package provides.
    const text = mdx.compileSync ? String(mdx.compileSync(project.read(file), { jsx: true }))
      : `/** @jsxRuntime classic */\n/** @jsx mdx */\nimport React from "react";\nimport { mdx } from "@mdx-js/react";\n${mdx.sync(project.read(file)).replace(/\/\* @jsx mdx \*\//, '')}`;
    project.cache.set(file, project.inspect(file, text));
    return true;
  } catch { return false; }
}

const LOADERS = ['getStaticProps', 'getServerSideProps'];
const DRAFTS = /\b(setDraftMode|setPreviewData|clearPreviewData)\b/;
const pascal = (text) => text.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, _sep, char) => char.toUpperCase());

export function planPages(plan, files, markdown) {
  const { project } = plan;
  const dir = files[0].startsWith('src/') ? 'src/pages' : 'pages';
  const name = (file) => file.slice(dir.length + 1).replace(/\.\w+$/, '');
  const special = (wanted) => files.find((file) => name(file) === wanted);
  const app = special('_app');
  const layout = document(plan, special('_document'));
  if (app) {
    const { text, program } = project.module(app);
    if (/getServerSideProps/.test(text)) plan.block(app, 'getServerSideProps in _app never ran. Remove it, or move it into the pages');
    Object.assign(layout, headValues(plan, app, program, layout));
  }
  for (const file of files) {
    const route = name(file).replace(/(^|\/)index$/, '');
    if (/^_(app|document|error)$/.test(name(file)) || name(file) === '500') { if (/^(_error|500)$/.test(name(file))) { plan.moved.add(file); plan.note(file, 'left out: SpacePress shows sp/app/error.tsx when a page fails'); } continue; }
    if (/\.(test|spec|stories)$/.test(name(file))) continue;
    plan.current = file;
    if (/%[0-9a-f]{2}/i.test(route) || route.split('/').some((part) => /^[_.(@]/.test(part))) { plan.block(file, 'SpacePress folders can\'t use this name. Rename it'); continue; }
    if (/^api(\/|$)/.test(name(file))) { api(plan, file, route); continue; }
    if (/\.mdx$/.test(file) && mdxPage(plan, file)) { plan.routes.push({ path: `/${route}`, file }); page(plan, file, route, app, `${posix.join('sp/app', route)}/page.tsx`); continue; }
    if (/\.mdx?$/.test(file)) { plan.routes.push({ path: `/${route}`, file }); markdown(plan, file, posix.join('sp/app', route)); continue; }
    if (name(file) !== '404') plan.routes.push({ path: `/${route}`, file });
    page(plan, file, route, app, name(file) === '404' ? 'sp/app/not-found.tsx' : `${posix.join('sp/app', route)}/page.tsx`);
  }
  plan.current = undefined;
  hiddenLoaders(plan, [app, ...files].filter(Boolean));
  hiddenHeads(plan);
  const styles = markdownApp(plan, app, files.filter((file) => plan.files.has(`${posix.join('sp/app', name(file).replace(/(^|\/)index$/, ''))}/page.md`)));
  if (!plan.files.has('sp/app/layout.tsx')) {
    const values = tanstackMetadata(plan, layout, special('_document') ?? app ?? dir, () => false);
    plan.files.set('sp/app/document.css', '');
    plan.files.set('sp/app/layout.tsx', `import type { ReactNode } from "spacepress/app";\nimport "./document.css";\n${styles}${Object.keys(values).length ? `\nexport const metadata = ${JSON.stringify(values)};\n` : ''}\nexport default function RootLayout({ children }: { children: ReactNode }) {\n  return <>{children}${layout.after ?? ''}</>;\n}\n`);
  }
  writeScripts(plan);
}

/** getInitialProps can sit on any component a page passes on, in this project or in a package. */
function hiddenLoaders(plan, entries) {
  const { project } = plan;
  for (const file of plan.browser.keys()) {
    const module = project.module(file);
    walk(module.program, (node, [parent]) => {
      const key = /MemberExpression$/.test(node.type) ? node.property : /^(Object|Class)(Property|Method)$/.test(node.type) ? node.key : undefined;
      if ((key?.name ?? key?.value) === 'getInitialProps' && parent?.type !== 'JSXExpressionContainer') plan.block(`${file}:${line(module.text, node.start)}`, 'getInitialProps runs before the page, in the browser and on the server, and may check who sees it. Turn it into getServerSideProps in each page');
    });
  }
  for (const file of entries) {
    if (!plan.browser.has(file)) continue;
    const { program, imports } = project.module(file);
    const statement = program.body.find((item) => item.type === 'ExportDefaultDeclaration');
    const from = program.body.find((item) => item.source && item.specifiers?.some((part) => part.exported?.name === 'default'));
    const names = new Set(statement ? references(statement) : []);
    for (const item of program.body) for (const part of (item.declaration ?? item).declarations ?? []) if (names.has(part.id.name)) for (const name of references(part)) names.add(name);
    const packages = imports.filter((item) => !item.target && !item.typeOnly && (item.node === from || item.node?.specifiers?.some((part) => names.has(part.local.name)))).map((item) => item.source);
    for (const name of new Set(packages)) if (setsInitialProps(project, name)) plan.block(file, `${name} adds getInitialProps to what this file exports, which may check who sees the page. Load that data in getServerSideProps instead`);
  }
}
function setsInitialProps(project, name) {
  const base = name.split('/').slice(0, name.startsWith('@') ? 2 : 1).join('/');
  if (/^(next|react|react-dom)$/.test(base)) return false;
  let left = 400;
  const search = (dir) => { for (const item of readdirSync(dir, { withFileTypes: true })) { if (left-- < 0) return false; const path = join(dir, item.name); if (item.isDirectory() ? item.name !== 'node_modules' && search(path) : /\.[cm]?js$/.test(item.name) && /getInitialProps/.test(readFileSync(path, 'utf8'))) return true; } return false; };
  try { return search(join(project.root, 'node_modules', base)); } catch { return false; }
}

/** Search engine rules in a component's <Head> would only be added by JavaScript, too late for a crawler. */
function hiddenHeads(plan) {
  for (const file of plan.browser.keys()) {
    const module = plan.project.module(file);
    const local = module.imports.find((item) => item.source.replace(/\.js$/, '') === 'next/head')?.node?.specifiers[0]?.local.name;
    walk(module.program, (node) => {
      if (node.type !== 'JSXElement') return;
      const seo = node.openingElement.attributes.some((item) => /^(noindex|nofollow|robotsProps)$/i.test(item.name?.name ?? ''));
      if (seo || (local && tagName(node) === local && !plan.headsRead?.has(node) && /robots|noindex/i.test(module.text.slice(node.start, node.end)))) plan.block(`${file}:${line(module.text, node.start)}`, 'these robots rules would only be added by JavaScript, so search engines could miss them. Write them in a <Head> in the page itself, with fixed values');
    });
  }
  if (plan.lateHead) plan.note([...plan.lateHead][0], `<Head> tags that depend on data are added by JavaScript in ${plan.lateHead.size} file${plan.lateHead.size === 1 ? '' : 's'}. Link previews that don't run it won't see them. Move them to \`metadata\` in the page under sp/app/`);
}

/** Markdown pages compile to PHP, outside _app. Its stylesheets move to the layout. Anything else would be lost. */
function markdownApp(plan, app, pages) {
  if (!app || !pages.length) return '';
  const { program, imports } = plan.project.module(app);
  const fn = unwrap(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration);
  const name = fn?.type === 'Identifier' ? fn.name : undefined;
  const view = name ? unwrap(program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).map((item) => item.id?.name === name ? item.init ?? item : undefined).find(Boolean)) : fn;
  const last = isFunction(view) ? view.body.type === 'BlockStatement' ? view.body.body.length === 1 ? view.body.body[0].argument : undefined : view.body : undefined;
  const plain = unwrap(last)?.type === 'JSXElement' && tagName(unwrap(last)) === 'Component';
  const styles = imports.filter((item) => item.target && isStyle(item.target));
  if (!plain || imports.some((item) => !item.typeOnly && !styles.includes(item) && !/^(next\/app|react)$/.test(item.source))) { plan.block(pages[0], 'this Markdown page is shown inside _app, which SpacePress runs only for React pages. Turn the page into .tsx, or move what _app adds into sp/app/layout.tsx'); return ''; }
  plan.moved.add(app);
  return styles.map((item) => { const path = posix.relative('sp/app', styleFile(plan, item.target)); return `import ${JSON.stringify(path.startsWith('.') ? path : `./${path}`)};\n`; }).join('');
}

/** _document's language, body classes and head tags. It never ran in the browser. */
function document(plan, file) {
  const out = { meta: [], links: [], scripts: [] };
  if (!file) return out;
  plan.moved.add(file);
  const module = plan.project.module(file);
  const refuse = (node, reason) => plan.block(`${file}:${line(module.text, node.start)}`, reason);
  const scope = (node) => plan.project.scopeAt(file, node);
  const read = (item) => !item.value ? true : item.value.type === 'StringLiteral' ? item.value.value : evaluate(item.value.expression, scope(item));
  walk(module.program, (node, ancestors) => {
    if (node.type !== 'JSXElement') return;
    const tag = tagName(node);
    if (tag === 'Html' || tag === 'body') {
      for (const item of node.openingElement.attributes) {
        const value = read(item);
        if (item.name?.name === 'lang') { if (typeof value === 'string' && !/^en\b/i.test(value)) plan.note(file, `set the site language to "${value}" in WordPress (Settings → General)`); }
        else if (item.name?.name === 'className' && typeof value === 'string') plan.bodyClasses.push(...value.split(/\s+/).filter(Boolean));
        else if (item.name?.name === 'style' && value && typeof value === 'object') plan.fontCss.add(`${tag === 'Html' ? 'html' : 'body'} { ${Object.entries(value).map(([key, item]) => `${key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}: ${item};`).join(' ')} }`);
        else refuse(item, `<${tag}> can only keep a fixed className, style and lang. WordPress prints this element`);
      }
      return;
    }
    if (['Main', 'NextScript'].includes(tag)) return false;
    if (tag === 'Head') { collect(plan, file, node, out, refuse); return false; }
    if (!ancestors.some((item) => item.type === 'JSXElement' && tagName(item) === 'body')) return;
    // Fixed markup beside the page, such as the element a portal draws into.
    let fixed = !node.children.some((child) => child.type === 'JSXExpressionContainer' && child.expression.type !== 'JSXEmptyExpression') && /^[a-z]/.test(tag) && tag !== 'script';
    walk(node, (part) => { if (part.type === 'JSXSpreadAttribute' || (part.type === 'JSXAttribute' && part.value?.type === 'JSXExpressionContainer')) fixed = false; if (part.type === 'JSXElement' && /^[A-Z]/.test(tagName(part)) && !['Main', 'NextScript'].includes(tagName(part))) fixed = false; });
    if (/<(Main|NextScript)\b/.test(module.text.slice(node.start, node.end))) { if (node.openingElement.attributes.length) refuse(node, 'this element wraps the whole page. Move it into _app'); return; }
    if (fixed) out.after = (out.after ?? '') + module.text.slice(node.start, node.end);
    // It was drawn after the page was decided, so it can't have been a check on who may see it.
    else if (/^[A-Z]/.test(tag) && !node.children.length) plan.note(file, `<${tag}> was left out. It only ran on the server. If you need its script, render it in _app`);
    else refuse(node, 'move this part of _document into _app');
    return false;
  });
  let loads = false;
  walk(module.program, (node) => { if (node.type === 'Identifier' && node.name === 'getInitialProps') loads = true; });
  if (loads && !onlyStyles(plan.project, file)) plan.block(file, 'its getInitialProps does more than collect styles, and may check the request. Move that into `export const access` or getServerSideProps, then remove it');
  else if (loads) plan.note(file, 'its getInitialProps was left out. It only collected styles for the first response; they now apply when the page\'s JavaScript runs');
  for (const item of module.imports) if (!item.target && !item.typeOnly && /^Export/.test(item.node?.type ?? '') && !STYLES.test(item.source)) plan.block(file, `this document comes from ${item.source}, which may check the request. Write _document in this file`);
  return out;
}

const STYLES = /^(react|react-dom(\/server)?|next\/document|styled-components|@emotion\/.+|@mantine\/.+|@chakra-ui\/.+|@compiled\/.+|@stitches\/.+|@expo\/next-adapter.*|react-native(-web)?|react-fela|fela.*|@gympass\/yoga|antd|@ant-design\/.+|jss|react-jss|@mui\/.+|twin\.macro|goober)$/;
/** Whether a file that sets getInitialProps never looks at the request, and calls only style packages. */
function onlyStyles(project, file, seen = new Set()) {
  if (seen.has(file)) return true;
  seen.add(file);
  const { program, imports } = project.module(file);
  let plain = true;
  walk(program, (node, [parent]) => {
    if (node.type === 'ThrowStatement') plain = false;
    const name = node.type === 'Identifier' ? node.name : node.type === 'StringLiteral' && parent?.computed ? node.value : '';
    if (/^(req|res|request|response|cookies?|headers|process|fetch|redirect|query|pathname|asPath)$/.test(name)) plain = false;
  });
  return plain && imports.every((item) => item.typeOnly || !item.source || (item.target ? !isScript(item.target) || onlyStyles(project, item.target, seen) : STYLES.test(item.source)));
}

const TAGS = new Set(['title', 'meta', 'link', 'script', 'style']);
/** The tags of one <Head> that have fixed values. Returns whether every tag did. */
function collect(plan, file, element, out, refuse) {
  let whole = true;
  for (const child of element.children) {
    if (child.type === 'JSXText' || (child.type === 'JSXExpressionContainer' && child.expression.type === 'JSXEmptyExpression')) continue;
    const tag = child.type === 'JSXElement' ? tagName(child) : '';
    const scope = plan.project.scopeAt(file, child);
    const attributes = {};
    let known = TAGS.has(tag);
    if (known) for (const item of child.openingElement.attributes) {
      if (!item.name) { known = false; break; }
      const value = !item.value ? true : item.value.type === 'StringLiteral' ? item.value.value : evaluate(item.value.expression, scope);
      if (value === undefined) known = false; else attributes[item.name.name] = value;
    }
    const parts = known ? child.children.map((part) => part.type === 'JSXText' ? part.value.trim() : part.type === 'JSXExpressionContainer' ? evaluate(part.expression, scope) : undefined) : [];
    if (parts.some((part) => !['string', 'number'].includes(typeof part))) known = false;
    // A rule that hides a page from search engines has to be in the first response, or not at all.
    const source = plan.project.module(file).text.slice(child.start, child.end);
    if (!known && /robots|noindex/i.test(source)) plan.block(file, 'these robots rules depend on the page\'s data, so search engines could miss them. Write them with fixed values');
    if (!known || tag === 'style') { whole = false; refuse?.(child, 'move this tag into a <Head> in _app, with fixed values'); continue; }
    if (tag === 'title') out.meta.push({ title: parts.join('') });
    else if (tag === 'meta') out.meta.push(attributes);
    else if (tag === 'link') out.links.push(attributes);
    else if (refuse) { const inline = attributes.dangerouslySetInnerHTML?.__html ?? parts.join(''); out.scripts.push(attributes.src ? { src: attributes.src, async: Boolean(attributes.async) } : { children: inline }); } else whole = false;
  }
  return whole;
}

/** Fixed <Head> tags in a page or in _app, so they are in the HTML and not only added by JavaScript. */
function headValues(plan, file, program, out = { meta: [], links: [], scripts: [] }) {
  const local = plan.project.module(file).imports.find((item) => item.source.replace(/\.js$/, '') === 'next/head')?.node?.specifiers[0]?.local.name;
  if (!local) return out;
  // Only what the page's own component always shows. Another component in the file may not be used.
  const view = component(program);
  const sole = view && (view.body.type !== 'BlockStatement' || returns(view) === 1);
  walk(program, (node, ancestors) => {
    if (node.type !== 'JSXElement' || tagName(node) !== local || !ancestors.includes(view) || ancestors.slice(0, ancestors.indexOf(view)).some(isFunction)) return;
    if (!sole) { (plan.lateHead ??= new Set()).add(file); return false; }
    (plan.headsRead ??= new Set()).add(node);
    // Inside a condition the tag may not apply.
    const sure = !ancestors.some((item) => ['ConditionalExpression', 'LogicalExpression', 'IfStatement'].includes(item.type));
    if (!sure) { if (/robots|noindex/i.test(plan.project.module(file).text.slice(node.start, node.end))) plan.block(file, 'these robots rules only apply sometimes, so search engines could miss them. Write them outside the condition'); return false; }
    if (!collect(plan, file, node, out)) (plan.lateHead ??= new Set()).add(file);
    return false;
  });
  return out;
}

/** The function behind a file's default export, through one wrapper such as memo() or observer(). */
function component(program) {
  let node = unwrap(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration);
  for (let i = 0; i < 4 && node && !isFunction(node); i++) {
    if (node.type === 'CallExpression') node = unwrap(node.arguments[0]);
    else if (node.type === 'Identifier') { const { name } = node; const found = program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).find((item) => item.id?.name === name); node = found?.type === 'VariableDeclarator' ? unwrap(found.init) : found; } else return undefined;
  }
  return isFunction(node) ? node : undefined;
}
const returns = (fn) => { let count = 0; walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement') count += 1; return undefined; }); return count; };

const exported = (program, wanted) => {
  for (const statement of program.body) {
    if (statement.type !== 'ExportNamedDeclaration' || statement.exportKind === 'type') continue;
    const node = statement.declaration;
    if (node?.id?.name === wanted) return { statement, fn: node };
    const item = node?.declarations?.find((part) => part.id.name === wanted);
    if (item) return { statement, fn: unwrap(item.init) };
    if (statement.specifiers?.some((part) => (part.exported.name ?? part.exported.value) === wanted)) return { statement, fn: undefined };
  }
  return undefined;
};

/** The browser's copy of a page: its component, without the loader or anything only the loader used. */
function browserPage(plan, file) {
  browserModule(plan, file, { prepare(edits, module, dropped) {
    const { program } = module;
    const server = [...LOADERS, 'getStaticPaths', 'config'].map((name) => exported(program, name)?.statement).filter(Boolean);
    if (!server.length) return;
    for (const statement of server) if ((statement.declaration?.declarations?.length ?? 1) > 1 || (!statement.declaration && statement.specifiers.length > 1)) plan.block(file, 'export one loader per statement, so it can stay out of the browser');
    const roots = program.body.filter((item) => !server.includes(item) && (/^Export/.test(item.type) || effects(program).includes(item)));
    shake(module, roots, edits, dropped);
  } });
}

function island(plan, file, route, app, id) {
  const out = claim(plan, `sp/components/islands/${slug(id)}.tsx`, `page ${file}`);
  browserPage(plan, file);
  if (app) browserModule(plan, app);
  plan.pagesShim = plan.shim = true;
  plan.files.set(out, `// @ts-nocheck\n/** @jsxImportSource react */\n"use client";\n${app ? `import App from ${JSON.stringify(relativeImport(out, place(plan, app)) + renamed(app, place(plan, app)))};\n` : ''}import Page from ${JSON.stringify(relativeImport(out, place(plan, file)) + renamed(file, place(plan, file)))};\nimport { PageRoot } from ${JSON.stringify(relativeImport(out, PAGES_SHIM))};\n\nexport const islandRuntime = "react";\n\nexport function ${id}({ json }: { json: string }) {\n  return ${/#__next\b/.test(plan.nextRoot ??= plan.project.files.filter((name) => /\.([cm]?[jt]sx?|s?css)$/.test(name)).map((name) => plan.project.read(name)).join('\n')) ? '<div id="__next">' : ''}<PageRoot json={json}${app ? ' app={App}' : ''} page={Page} />${/#__next\b/.test(plan.nextRoot) ? '</div>' : ''};\n}\n`);
  plan.islands.set(`${file}#default#page`, { id, file: out });
  return out;
}

function page(plan, file, route, app, out) {
  const { project } = plan;
  const module = project.module(file);
  const { program, text } = module;
  if (!program.body.some((item) => item.type === 'ExportDefaultDeclaration' || item.specifiers?.some((part) => part.exported?.name === 'default'))) { plan.block(file, 'this page has no default export'); return; }
  claimRoute(plan, out, file);
  const taken = [...plan.islands.values()].map((item) => item.id.toLowerCase());
  const base = `${pascal(route.replace(/\[+(\.\.\.)?|\]+/g, '')) || 'Home'}Page`.replace(/^(\d)/, 'Page$1');
  let id = base;
  for (let n = 2; taken.includes(id.toLowerCase()); n++) id = `${base}${n}`;
  const at = island(plan, file, route, app, id);
  plan.origins.set(out, file);
  const type = paramsType(route);
  const path = `/${route}`;
  const head = headValues(plan, file, program);
  const values = tanstackMetadata(plan, head, file, () => false);
  const metadata = Object.keys(values).length ? `\nexport const metadata = ${JSON.stringify(values)};\n` : '';
  const kind = LOADERS.find((name) => exported(program, name));
  if (!kind) {
    const json = type === '{}' ? `{${JSON.stringify(JSON.stringify({ pageProps: {}, route: path, params: {} }))}}` : `{JSON.stringify({ pageProps: {}, route: ${JSON.stringify(path)}, params })}`;
    if (type !== '{}') plan.unrendered.add(id);
    plan.files.set(out, `import { ${id} } from ${JSON.stringify(relativeImport(out, at))};\n${metadata}\nexport default function Page(${type === '{}' ? '' : `{ params }: { params: ${type} }`}) {\n  return <${id} json=${json} />;\n}\n`);
    return;
  }
  const loader = exported(program, kind);
  const fn = loader.fn?.type === 'Identifier' ? undefined : loader.fn;
  if (!isFunction(fn)) { plan.block(file, `write ${kind} as a function in this file. If it checks who may see the page, use \`export const access\` instead`); return; }
  if (kind === 'getStaticProps') {
    if (type !== '{}' && !exported(program, 'getStaticPaths')) { plan.block(file, 'this page has params and no getStaticPaths'); return; }
    const script = serverScript(plan, file, [kind, ...(type === '{}' ? [] : ['getStaticPaths'])], 'node');
    (plan.staticPages ??= []).push({ script, out, route: path, component: id, from: relativeImport(out, at), island: at, metadata });
    // Until the first build has run the loader, there is nothing to show.
    plan.files.set(out, `import { notFound } from "spacepress/app";\nimport { ${id} } from ${JSON.stringify(relativeImport(out, at))};\n${metadata}\nexport default function Page() {\n  if (1 + 1 === 2) notFound();\n  return <${id} json="{}" />;\n}\n`);
    return;
  }
  const keys = contextKeys(fn);
  const known = ['params', 'query', 'preview', 'previewData', 'draftMode', 'resolvedUrl', 'locale', 'locales', 'defaultLocale'];
  const other = keys && [...keys].filter((key) => !known.includes(key));
  if (!keys) { plan.block(file, `${kind} passes its whole context on. Pass the values it needs`); return; }
  if (other.length) { plan.block(file, `${kind} reads ${other.join(', ')}. A SpacePress page can't read the raw request or set headers while it loads. If this checks who may see the page, use \`export const access\``); return; }
  const search = keys.has('query') ? queryKeys(fn, [...type.matchAll(/(\w+): /g)].map(([, name]) => name)) : [];
  if (!search) { plan.block(file, 'can\'t tell which query values this reads. Read each one by name, such as query.page'); return; }
  plan.unrendered.add(id);
  (plan.runs ??= []).push({ out, script: file });
  plan.files.set(DATA, dataSource);
  const script = serverScript(plan, file, [kind]);
  const local = (target) => { const found = posix.relative(posix.dirname(out), target); return JSON.stringify(found.startsWith('.') ? found : `./${found}`); };
  const url = path.replace(/\[+(\.\.\.)?([^\]]+)\]+/g, (_, rest, name) => rest ? `\${(params[${JSON.stringify(name)}] ?? []).join("/")}` : `\${params[${JSON.stringify(name)}]}`);
  const props = [type === '{}' ? '' : 'params', search.length ? 'search' : ''].filter(Boolean);
  const types = [type === '{}' ? '' : `params: ${type}`, search.length ? `search: { ${search.map((key) => `${JSON.stringify(key)}: string | null`).join('; ')} }` : ''].filter(Boolean);
  const query = [type === '{}' ? '' : '...params', ...search.map((key) => `${JSON.stringify(key)}: search[${JSON.stringify(key)}] ?? undefined`)].filter(Boolean);
  plan.files.set(out, `${search.length ? 'import { f } from "spacepress";\n' : ''}import { notFound, redirect } from "spacepress/app";\nimport { ${id} } from ${JSON.stringify(relativeImport(out, at))};\nimport { ${kind}/*, checks*/ } from ${local(script)};\nimport { pageData } from ${local(DATA)};\n${search.length ? `\nexport const search = { ${search.map((key) => `${JSON.stringify(key)}: f.text().optional()`).join(', ')} };\n` : ''}${metadata}\nexport default async function Page(${props.length ? `{ ${props.join(', ')} }: { ${types.join('; ')} }` : ''}) {\n  const data = await pageData(${kind}, { params: ${type === '{}' ? '{}' : 'params'}, query: { ${query.join(', ')} }, preview: false, draftMode: false, resolvedUrl: ${url.includes('${') ? `\`${url}\`` : JSON.stringify(url)} }, ${JSON.stringify(path)}/*, checks*/);\n  if (data.kind === "notFound") notFound();\n${[301, 302, 303, 308].map((code) => `  if (data.kind === "redirect" && data.status === ${code}) redirect(String(data.to), ${code});\n`).join('')}  if (data.kind === "redirect") redirect(String(data.to), 307);\n  return <${id} json={String(data.json)} />;\n}\n`);
}

/** Query names a loader reads, or undefined when they can't all be named. */
function queryKeys(fn, params) {
  const keys = new Set();
  let sure = true;
  const pattern = (node) => { for (const item of node.properties ?? []) if (item.type === 'ObjectProperty' && keyName(item)) keys.add(keyName(item)); else sure = false; };
  const [param] = fn.params;
  const aliases = new Set();
  if (param?.type === 'Identifier') walk(fn.body, (node) => {
    if (node.type !== 'VariableDeclarator' || node.id.type !== 'ObjectPattern' || node.init?.name !== param.name) return;
    const item = node.id.properties.find((one) => keyName(one) === 'query');
    if (item?.value.type === 'Identifier') aliases.add(item.value.name); else if (item) pattern(item.value);
  });
  const inline = param?.type === 'ObjectPattern' ? param.properties.find((item) => keyName(item) === 'query') : undefined;
  if (inline?.value.type === 'ObjectPattern') pattern(inline.value);
  if (inline?.value.type === 'Identifier') aliases.add(inline.value.name);
  walk(fn.body, (node, [parent]) => {
    const hit = (node.type === 'Identifier' && aliases.has(node.name) && !(/MemberExpression$/.test(parent?.type ?? '') && parent.property === node) && parent?.type !== 'ObjectProperty') || (!inline && /MemberExpression$/.test(node.type) && node.property.name === 'query' && node.object.name === param?.name);
    if (!hit) return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.object === node && (!parent.computed || parent.property.type === 'StringLiteral')) keys.add(parent.property.name ?? parent.property.value);
    else if (parent?.type === 'VariableDeclarator' && parent.id.type === 'ObjectPattern') pattern(parent.id);
    else sure = false;
  });
  return sure ? [...keys].filter((key) => !params.includes(key)) : undefined;
}
const keyName = (item) => item.computed ? undefined : item.key?.name ?? item.key?.value;

function api(plan, file, route) {
  const { program, text } = plan.project.module(file);
  if (DRAFTS.test(text)) {
    plan.moved.add(file);
    plan.note(file, 'left out: SpacePress has no draft mode cookie. Visitors see published content only. Preview drafts in WordPress or your content system');
    return;
  }
  const config = exported(program, 'config');
  if (config && /bodyParser|externalResolver/.test(text.slice(config.statement.start, config.statement.end))) { plan.block(file, 'this handler reads the raw request stream. Rewrite it as a SpacePress route, which gets the body as text'); return; }
  if (/\b(new Response|Response\.json|NextResponse)\b/.test(text)) { plan.block(file, 'this handler returns a Response, as edge handlers do. Move it to app/, as a route.ts file, first'); return; }
  if (/set-cookie/i.test(text) && /setHeader\(\s*["']set-cookie["']\s*,\s*\[/i.test(text)) { plan.block(file, 'a SpacePress route sends one Set-Cookie header. Set one cookie per answer'); return; }
  if (/\bOPTIONS\b|access-control-allow/i.test(text)) plan.note(file, 'SpacePress routes don\'t answer OPTIONS, so other sites\' browsers can\'t make requests that need a preflight');
  const out = `${posix.join('sp/app', route)}/route.ts`;
  claimRoute(plan, out, file);
  plan.origins.set(out, file);
  const script = serverScript(plan, file, ['default']);
  (plan.runs ??= []).push({ out, script: file });
  plan.files.set(API, apiSource);
  const local = (target) => { const found = posix.relative(posix.dirname(out), target); return JSON.stringify(found.startsWith('.') ? found : `./${found}`); };
  plan.files.set(out, `import type { RouteRequest } from "spacepress/app";\n${'import handler, /*checks*/ from'} ${local(script)};\nimport { answer } from ${local(API)};\n\nexport const access = "anyone";\n\nasync function run(request: RouteRequest) {\n  /*call checks*/ const made = JSON.parse(String(await answer(handler, request))) as { status: number; headers: Record<string, string>; body: string };\n  return new Response(made.body, { status: made.status, headers: made.headers });\n}\n${['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((method) => `export async function ${method}(request: RouteRequest) { return await run(request); }\n`).join('')}`);
}

/** Lists the pages data/build.mjs loads. After redirects and rewrites, which change what is at an address. */
export function writeStatic(plan) {
  if (plan.staticPages?.length) {
    plan.files.set(STATIC, staticSource);
    plan.files.set('data/pages.mjs', staticList(plan.staticPages));
    plan.note(STATIC, `runs getStaticProps for ${plan.staticPages.length} page${plan.staticPages.length === 1 ? '' : 's'} before each build, so ${plan.staticPages.length === 1 ? 'it is' : 'they are'} in the HTML. Data stays as it was at the last build: revalidate no longer refreshes it, and a path getStaticPaths doesn't list answers 404`);
  }
}
