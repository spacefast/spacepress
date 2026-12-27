// Turn only a finite literal list into pages. Never call the site's generator.
import { posix } from 'node:path';
import { bad, isFunction, keyOf, source, unwrap } from './ast.mjs';
import { claimRoute } from './claim.mjs';
import { relativeImport } from './project.mjs';

/** The folders of a page's address, from its file below src/pages/. */
export function pageParts(file) {
  const parts = file.slice('src/pages/'.length, -posix.extname(file).length).split('/');
  if (parts.at(-1) === 'index') parts.pop();
  return parts;
}

export function validatePath(parts) {
  if (parts.some((name) => !/^[a-zA-Z0-9][\w-]*$/.test(name)) || /^(404|500|wp-admin|wp-json|wp-content)$/i.test(parts[0])) bad('choose a fixed, non-reserved page path before importing');
}

// Claim the URL before adding a layout group. Its head and title styles
// belong only to this page, not to the pages below the same URL.
export function astroPageFile(plan, file, parts, { head, hideTitle } = {}) {
  const dir = posix.join('sp/app', ...parts);
  const md = dir + '/page.md';
  claimRoute(plan, md, file);
  const metadata = head && Object.keys(head).length ? `export const metadata = ${source(head)};\n` : '';
  if (!metadata && !hideTitle) return md;
  const layout = dir + '/(astro)/layout.tsx';
  const css = hideTitle ? `import "${relativeImport(layout, 'sp/components/astro.css')}";\n` : '';
  plan.files.set(layout, `${css}import type { LayoutProps } from "spacepress/app";\n${metadata}export default function Layout({ children }: LayoutProps) { return <>{children}</>; }\n`);
  return dir + '/(astro)/page.md';
}

// Keep the AST values until we know whether each field is a path, prop or build hint.
function fields(node) {
  if (node?.type !== 'ObjectExpression') bad('write getStaticPaths entries, params and props as literal objects');
  const result = Object.create(null);
  for (const item of node.properties) {
    const key = keyOf(item);
    if (item.type !== 'ObjectProperty' || typeof key !== 'string' || key === '__proto__' || Object.hasOwn(result, key)) bad('use distinct literal keys in getStaticPaths without spreads');
    result[key] = unwrap(item.value);
  }
  return result;
}

export function exportedConst(statement, name) {
  const declaration = statement.type === 'ExportNamedDeclaration' && statement.declaration;
  if (declaration?.kind !== 'const' || declaration.declarations.length !== 1) return;
  const [item] = declaration.declarations;
  if (item.id.name === name) return unwrap(item.init);
}

function generator(statement) {
  if (statement.type !== 'ExportNamedDeclaration') return;
  const node = statement.declaration;
  if (node?.type === 'FunctionDeclaration' && node.id.name === 'getStaticPaths') return node;
  return exportedConst(statement, 'getStaticPaths');
}

export function astroPaths(file, statements) {
  const pattern = pageParts(file);
  const segments = pattern.map((name) => /^\[(\.\.\.)?([a-zA-Z_][\w-]*)\]$/.exec(name));
  const keys = segments.filter(Boolean).map((match) => match[2]);
  if (!keys.length) {
    validatePath(pattern);
    return [{ parts: pattern }];
  }
  if (new Set(keys).size !== keys.length) bad('give each dynamic segment a distinct parameter name');
  const statement = statements.find(generator);
  const fn = statement && generator(statement);
  if (!isFunction(fn) || fn.params.length || fn.generator) bad('choose a fixed, non-reserved page path or export getStaticPaths() returning literal entries');
  let body = fn.body;
  if (body.type === 'BlockStatement') {
    const [first, next] = body.body;
    if (first?.type === 'ReturnStatement' && !next) body = first.argument;
  }
  const array = unwrap(body);
  if (array?.type !== 'ArrayExpression' || !array.elements.length) bad('return a nonempty literal array directly from getStaticPaths(). The importer never runs project code');
  const paths = new Set();
  return array.elements.map((element) => {
    const entry = fields(unwrap(element));
    if (Object.keys(entry).some((key) => !['params', 'props', 'cacheKey'].includes(key)) || entry.cacheKey && entry.cacheKey.type !== 'StringLiteral') bad('only params, props and literal cacheKey strings are supported in getStaticPaths');
    const params = fields(entry.params);
    if (Object.keys(params).length !== keys.length || keys.some((key) => params[key]?.type !== 'StringLiteral')) bad('provide exactly one literal string param per dynamic segment in getStaticPaths');
    for (const key of keys) params[key] = params[key].value;
    const parts = pattern.flatMap((name, i) => {
      const match = segments[i];
      if (!match) return name;
      const value = params[match[2]];
      return match[1] ? value.split('/') : value;
    });
    validatePath(parts);
    const path = '/' + parts.join('/').toLowerCase();
    if (paths.has(path)) bad(`getStaticPaths repeats ${path}. Keep one entry per page`);
    paths.add(path);
    const props = entry.props && fields(entry.props);
    for (const [key, node] of Object.entries(props ?? {})) {
      if (!(node.type === 'StringLiteral' || node.type === 'NumericLiteral' && Number.isFinite(node.value))) bad('use literal strings or numbers for getStaticPaths props');
      props[key] = node.value;
    }
    return { parts, params, props, statement };
  });
}
