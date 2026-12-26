// An explicit route and source folder opt in to Space Canvas. Keep request data in
// the layout. Only authored JSX text becomes part of the editable Page.
import { posix } from 'node:path';
import { Edits, keyOf, parseModule, property, tagName, unwrap, walk } from './ast.mjs';
import { claimRoute } from './claim.mjs';
import { place } from './client.mjs';
import { relativeImport, slug } from './project.mjs';

const context = 'src/spacepress/canvas-copy.tsx';
const helper = `import { createContext, useContext, type ReactNode } from "react";

export const CanvasCopy = createContext<Record<string, ReactNode>>({});
export const CanvasInput = createContext("{}");

export function CanvasText({ name, fallback }: { name: string; fallback: string }) {
  const values = useContext(CanvasCopy);
  return <>{values[name] ?? fallback}</>;
}
`;
const words = (value) => slug(value).split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Follow only the modules the importer has already checked for the browser.
function sources(state, target, folder) {
  const seen = new Set([target]);
  const files = [];
  for (const file of seen) {
    if (!state.browser.has(file)) continue;
    if ((file === folder || file.startsWith(folder + '/')) && /\.[jt]sx$/.test(file)) files.push(file);
    for (const item of state.project.module(file).imports) {
      if (item.target && item.node?.importKind !== 'type') seen.add(item.target);
    }
  }
  return files.sort();
}

function lift(state, file, keys) {
  const output = place(state, file);
  const text = state.files.get(output) ?? state.project.read(file);
  const ast = parseModule(text, output);
  const edits = new Edits(text);
  const fields = [];
  const base = words(posix.basename(file).replace(/\.[jt]sx$/, ''));
  const prefix = /^[A-Z]/.test(base) ? base[0].toLowerCase() + base.slice(1) : 'section';
  walk(ast, (node, [parent]) => {
    if (node.type !== 'JSXText' || !/\p{L}/u.test(node.value) || parent.type !== 'JSXElement') return;
    const tag = tagName(parent);
    if (!/^(h[1-6]|p|a|div|span|li|strong|em|small|blockquote|figcaption)$/.test(tag)) return;
    // JSX keeps spaces next to other children, but not indentation around line breaks.
    const value = node.value.split(/\r\n?|\n/).map((line, i, lines) => {
      let part = line.replace(/\t/g, ' ');
      if (i) part = part.replace(/^ +/, '');
      return i < lines.length - 1 ? part.replace(/ +$/, '') : part;
    }).filter(Boolean).join(' ');
    const stem = prefix + (/^h\d$/.test(tag) ? 'Heading' : tag === 'p' ? 'Paragraph' : 'Text');
    let key = stem;
    for (let i = 2; keys.has(key); i++) key = stem + i;
    keys.add(key);
    fields.push({ key, value });
    edits.replace(node.start, node.end, `<CanvasText name="${key}" fallback={${JSON.stringify(value)}} />`);
  });
  if (fields.length) {
    if (/\bCanvasText\b/.test(text)) state.block(file, 'CanvasText is already in use. Rename it before importing this component');
    edits.insert(ast.directives.at(-1)?.end ?? 0, `\nimport { CanvasText } from ${JSON.stringify(relativeImport(output, context))};\n`);
    state.files.set(output, edits.render());
  }
  return fields;
}

// A Next.js title template applies only below its own folder. Keep a static page
// beside its layout when its only other exports fit in the Page front matter.
function pageMetadata(ast) {
  const statement = ast.body.find((item) => item.type === 'ExportNamedDeclaration' && item.declaration?.declarations?.length === 1 && item.declaration.declarations[0].id.name === 'metadata');
  const fixed = unwrap(statement?.declaration.declarations[0].init);
  const from = ast.body.flatMap((item) => item.declarations ?? []).find((item) => item.id.name === 'metadataOf')?.init?.body;
  const object = fixed ?? from;
  const field = (key) => {
    const value = object?.type === 'ObjectExpression' && property(object, key)?.value;
    return value?.type === 'StringLiteral' ? value.value : undefined;
  };
  return { statement, fixed, title: field('title'), description: field('description') };
}

// A layout in a route group affects just this page, never its descendants.
// Refuse other shapes instead of moving a guard, a sibling or a dynamic route.
function page(state, route, folder, lifted, keys) {
  const source = state.routes.find(({ path }) => path === route)?.file;
  const output = source && [...state.origins].find(([out, from]) => from === source && out.endsWith('/page.tsx'))?.[0];
  const text = state.files.get(output);
  if (!text || route.includes('[')) return state.block(route, 'Space Canvas needs a fixed page route');
  const ast = parseModule(text, output);
  const fn = ast.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration;
  const body = fn?.body?.body;
  const element = body?.at(-1)?.argument;
  const tag = element?.type === 'JSXElement' && element.openingElement;
  const island = tag && [...state.islands.values()].find((item) => item.id === tagName(element));
  const link = island && ast.body.find((item) => item.type === 'ImportDeclaration' && item.source.value === relativeImport(output, island.file));
  if (!link || link.specifiers.length !== 1 || link.specifiers[0].local.name !== island.id ||
    fn.type !== 'FunctionDeclaration' || fn.params.length || body.at(-1).type !== 'ReturnStatement' ||
    body.slice(0, -1).some((item) => item.type !== 'VariableDeclaration') ||
    !tag.selfClosing || tag.attributes.length !== 1 || tag.attributes[0].name?.name !== 'json' ||
    /\b(guard|redirect|notFound|CanvasData|CanvasLayout|children)\b/.test(text)) {
    return state.block(route, 'Space Canvas needs a page returning one React component without route parameters, branches or guards');
  }
  const fields = sources(state, island.target, folder).flatMap((file) => {
    if (!lifted.has(file)) lifted.set(file, lift(state, file, keys));
    return lifted.get(file);
  });
  if (!fields.length) return state.block(route, `no editable JSX text in ${folder} imported by this component`);
  const name = words(route) || 'Home';
  const block = `${/^[A-Z]/.test(name) ? name : 'Page' + name}Content`;
  const prop = tag.attributes[0];
  const { statement, fixed, title, description } = pageMetadata(ast);
  const direct = state.framework === 'Next.js' && fixed?.type === 'ObjectExpression' && title && description !== '' &&
    fixed.properties.every((item) => ['title', 'description'].includes(keyOf(item)) && item.value?.type === 'StringLiteral') &&
    body.length === 1 && (prop.value?.expression ?? prop.value)?.value === '{}' &&
    ast.body.every((item) => item === link || item === statement || item.declaration === fn || item.importKind === 'type');
  const group = posix.join(posix.dirname(output), direct ? '' : '(canvas)');
  if (!direct && [...state.files.keys()].some((path) => path.startsWith(group + '/'))) {
    return state.block(route, 'the (canvas) group already serves another route. Rename that group first');
  }
  const md = group + '/page.md';
  const file = `sp/components/${block}.tsx`;
  for (const path of [md, file]) claimRoute(state, path, source);
  state.files.delete(output);
  state.origins.delete(output);
  state.origins.set(md, source);
  const excerpt = description ? `description: ${JSON.stringify(description)}\n` : '';
  state.files.set(md, `---\ntitle: ${JSON.stringify(title || name)}\n${excerpt}---\n\n<${block} ${fields.map(({ key, value }) => `${key}="${escape(value)}"`).join(' ')} />\n`);
  const runtime = `export const islandRuntime = "react";\n${state.moves ? 'export const islandRouter = true;\n' : ''}`;
  if (!direct) {
    const layout = group + '/layout.tsx';
    const data = 'sp/components/CanvasData.tsx';
    claimRoute(state, layout, source);
    state.canvasFiles.add(data);
    const edits = new Edits(text);
    for (const item of ast.body) {
      if (item === link) {
        edits.replace(item.start, item.end, `import { CanvasData } from "${relativeImport(layout, data)}";\nimport type { LayoutProps as CanvasLayout } from "spacepress/app";`);
      } else if (item.source?.value.startsWith('.')) {
        edits.replace(item.source.start, item.source.end, JSON.stringify('../' + item.source.value));
      }
    }
    edits.replace(fn.start, fn.body.start, `${fn.async ? 'async ' : ''}function Layout({ children }: CanvasLayout) `);
    edits.replace(element.start, element.end, `<CanvasData ${text.slice(prop.start, prop.end)}>{children}</CanvasData>`);
    state.files.set(layout, edits.render());
    state.origins.set(layout, source);
    state.files.set(data, `"use client";
import type { ReactNode } from "spacepress/app";
import type { ReactNode as Rendered } from "react";
import { CanvasInput } from "${relativeImport(data, context)}";
${runtime}
export function CanvasData({ json, children }: { json: string; children?: ReactNode }) {
  return <CanvasInput.Provider value={json}>{children as Rendered}</CanvasInput.Provider>;
}
`);
  }
  state.files.set(file, `"use client";
import { useContext } from "react";
import { CanvasCopy, CanvasInput } from "${relativeImport(file, context)}";
import { ${island.id} } from "${relativeImport(file, island.file)}";
${runtime}
export function ${block}(copy: {
${fields.map(({ key }) => `  ${key}: string;`).join('\n')}
}) {
  const json = useContext(CanvasInput);
  return <CanvasCopy.Provider value={{
${fields.map(({ key }) => `    ${key}: <span>{copy.${key}}</span>,`).join('\n')}
  }}><${island.id} json={json} /></CanvasCopy.Provider>;
}
`);
  state.canvasFiles.add(file);
  state.canvas.push({ route, file: md, fields: fields.map(({ key }) => key) });
}

export function canvasPages(state, selections) {
  if (!selections.length) return;
  const keys = new Set();
  const lifted = new Map();
  state.canvas = [];
  state.canvasFiles = new Set([context]);
  for (const file of [context, 'sp/components/CanvasData.tsx']) claimRoute(state, file, 'Space Canvas');
  state.files.set(context, helper);
  const routes = new Set();
  for (const selection of selections) {
    const [route, folder, ...extra] = selection.split(':');
    if (!route.startsWith('/') || !folder || extra.length || folder.split('/').some((part) => !part || part === '.' || part === '..')) {
      state.block(selection, 'use --canvas=/route:relative/path with a component file or folder');
    } else if (routes.has(route)) {
      state.block(route, 'choose one folder containing the editable copy for this route');
    } else {
      routes.add(route);
      page(state, route, folder, lifted, keys);
    }
  }
}
