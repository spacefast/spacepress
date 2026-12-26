// Astro endpoints run at request time only when they opt out of prerendering.
// Keep the original handler body and translate its context to a RouteRequest.
import { posix } from 'node:path';
import { ImportError, isFunction, keyOf, references, shadowed, walk } from './ast.mjs';
import { exportedConst } from './astro-paths.mjs';
import { claimServerRoute, serverRoute } from './astro-server.mjs';
import { paramsType, requestBody } from './route.mjs';
import { serverModule } from './server.mjs';

const bad = (message) => { throw new ImportError(message); };
const globals = new Set(['Response', 'URL', 'JSON', 'String', 'Number', 'Boolean', 'undefined']);
const redirectStatus = new Set([301, 302, 303, 307, 308]);

function context(fn) {
  const [param] = fn.params;
  const names = new Map();
  if (!param) return names;
  if (fn.params.length !== 1 || param.type !== 'ObjectPattern') bad('destructure { request, params, redirect } in the Astro endpoint');
  for (const item of param.properties) {
    const key = keyOf(item);
    if (!['request', 'params', 'redirect'].includes(key) || item.value?.type !== 'Identifier' || names.has(key) || globals.has(item.value.name)) {
      bad('only named request, params and redirect fields can move to a SpacePress handler. Port access rules and other Astro context first');
    }
    names.set(key, item.value.name);
  }
  return names;
}

function handler(api, { fn, statement, method }, route) {
  const { edits, module } = api;
  const names = context(fn);
  const fields = new Set(names.values());
  const params = names.get('params');
  const redirect = names.get('redirect');
  let request = names.get('request');
  if (request) requestBody(api, fn, request);
  else if (params) {
    request = 'routeRequest';
    while (module.text.includes(request)) request += '_';
  }
  if (request) api.types.add('RouteRequest');
  // Do not turn a dependency on an ambient service or a hidden guard into a public handler.
  for (const name of references(fn.body)) if (!globals.has(name) && !fields.has(name)) bad(`port ${name} before importing. Keep this handler self-contained`);
  walk(fn.body, (node, ancestors) => {
    const [parent, outer, enclosing] = ancestors;
    if (isFunction(node) || /Method$/.test(node.type) || ['Import', 'ImportExpression', 'MetaProperty', 'ThisExpression'].includes(node.type)) bad('port nested functions, dynamic imports and runtime context before importing this endpoint');
    if (node.type !== 'Identifier' || !fields.has(node.name)) return;
    if (parent?.type === 'MemberExpression' && parent.property === node && !parent.computed) return;
    if (parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand) return;
    if (shadowed(node.name, ancestors)) bad('do not shadow Astro context fields in the handler');
    if (node.name === params && parent?.type === 'MemberExpression') {
      if (parent.computed || !Object.hasOwn(route.params, parent.property.name)) bad('read a named [segment] from params');
    }
    if (node.name === request && parent?.type === 'MemberExpression') {
      const field = parent.property.name;
      if (parent.computed || !['method', 'url', 'headers', 'json', 'text'].includes(field)) bad(`request.${field} is not available in a SpacePress handler`);
      if (field === 'headers' && (outer?.type !== 'MemberExpression' || outer.computed || outer.property.name !== 'get' || enclosing?.type !== 'CallExpression' || enclosing.arguments.length !== 1)) bad('read each header with request.headers.get("name")');
      if (['json', 'text'].includes(field) && (outer?.type !== 'CallExpression' || outer.callee !== parent || outer.arguments.length || enclosing?.type !== 'AwaitExpression')) bad(`use await request.${field}() to read the request body`);
    }
    if (node.name !== redirect) return;
    if (parent?.type !== 'CallExpression' || parent.callee !== node) bad('call redirect() directly with a fixed local path');
    const [url, status] = parent.arguments;
    if (parent.arguments.length > 2 || url?.type !== 'StringLiteral' || !/^\/(?!\/)[^\\\u0000-\u0020]*$/.test(url.value) ||
        (status && (status.type !== 'NumericLiteral' || !redirectStatus.has(status.value)))) bad('use a fixed local redirect path and a literal 301, 302, 303, 307 or 308 status');
    edits.replace(parent.start, parent.end, `new Response(null, { status: ${status?.value ?? 302}, headers: { Location: ${JSON.stringify(url.value)} } })`);
  });
  const prefix = params ? `  const ${params} = ${request}.params as ${paramsType(route.parts.join('/'))};\n` : '';
  edits.replace(statement.start, statement.end, () => {
    const body = fn.body.type === 'BlockStatement' ? edits.render(fn.body.start + 1, fn.body.end - 1) : `  return ${edits.render(fn.body.start, fn.body.end)};\n`;
    return `export async function ${method}(${request ? request + ': RouteRequest' : ''}) {\n${prefix}${body}}\n`;
  });
}

export function astroEndpoint(plan, file) {
  const route = serverRoute(file);
  const { program, imports } = plan.project.module(file);
  const mode = program.body.find((item) => exportedConst(item, 'prerender')?.value === false);
  if (!mode) bad('port this route to a fixed .astro page or opt into on-demand requests with export const prerender = false');
  if (program.directives.length || imports.some((item) => !item.typeOnly || item.source !== 'astro')) bad('port imported code before importing this endpoint. Only type imports from astro are supported');
  const handlers = [];
  for (const statement of program.body) {
    if (statement === mode || statement.type === 'ImportDeclaration') continue;
    const declaration = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const method = declaration?.id?.name ?? declaration?.declarations?.[0]?.id?.name;
    const fn = declaration?.type === 'FunctionDeclaration' ? declaration : exportedConst(statement, method);
    if (!['GET', 'POST'].includes(method) || !isFunction(fn) || fn.generator) bad('export only GET and POST functions in this endpoint. Port other methods, settings and top-level code first');
    handlers.push({ fn, method, statement });
  }
  if (!handlers.length) bad('export a GET or POST handler in this endpoint');
  claimServerRoute(plan, file, route.parts);
  const out = posix.join('sp/app', ...route.parts, 'route.ts');
  serverModule(plan, file, out, (edits, _module, api) => {
    for (const node of [mode, ...imports.map((item) => item.node)]) {
      api.dropped.add(node);
      edits.remove(node);
    }
    api.head.push('export const access = "anyone";\n');
    for (const entry of handlers) handler(api, entry, route);
  });
  plan.note(file, `converted ${handlers.map((item) => item.method).join(' and ')} to a public endpoint in ${out}. Check its access rule before publishing`);
}
