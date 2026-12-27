// An interactive route needs a callable action. A loader-only server function stays in the page.
import { isFunction, keyOf, references, walk } from './ast.mjs';
import { SERVER_CALL_HELP } from './client.mjs';
import { relativeImport } from './project.mjs';
import { declared, uses } from './scope.mjs';

const fields = new Map([['TSStringKeyword', 'text'], ['TSNumberKeyword', 'number'], ['TSBooleanKeyword', 'boolean']]);
const link = (node, name) => node?.type === 'CallExpression' && node.callee.type === 'MemberExpression' && !node.callee.computed && node.callee.property.name === name && node.arguments.length === 1;

// Only a single, typed identity validator. Dropping a transform, middleware or an access check
// would change what callers are allowed to do. A POST without an input needs a manual port.
function action(init, factory) {
  if (!link(init, 'handler')) return;
  const [handler] = init.arguments;
  if (!isFunction(handler) || handler.generator || handler.id || handler.params.length > 1) return;
  let call = init.callee.object;
  let field;
  if (link(call, 'validator') || link(call, 'inputValidator')) {
    const [validate] = call.arguments;
    if (!isFunction(validate) || validate.async || validate.generator || validate.params.length !== 1) return;
    const [input] = validate.params;
    if (input.type !== 'Identifier' || validate.body.type !== 'Identifier' || validate.body.name !== input.name) return;
    field = fields.get(input.typeAnnotation?.typeAnnotation.type);
    if (!field) return;
    call = call.callee.object;
  }
  if (call.type !== 'CallExpression' || call.callee !== factory || call.arguments.length > 1) return;
  const [options] = call.arguments;
  if (options && (options.type !== 'ObjectExpression' || options.properties.length > 1)) return;
  const option = options?.properties[0];
  if (option && (keyOf(option) !== 'method' || option.value?.type !== 'StringLiteral')) return;
  const method = option?.value.value ?? 'GET';
  if (!(method === 'GET' || (method === 'POST' && field))) return;
  const [param] = handler.params;
  const data = param?.properties?.[0];
  if (field) {
    if (param?.type !== 'ObjectPattern' || param.properties.length !== 1 || keyOf(data) !== 'data' || data.value.type !== 'Identifier') return;
  } else if (param) return;
  return { kind: method === 'POST' ? 'mutation' : 'query', field, data: data?.value.name, body: handler.body };
}

// Keep the new public action closed over its input. No imports, ambient credentials, mutable
// module state or network calls. The compiler checks the resulting TS.
const builtins = new Set(['String', 'Number', 'Boolean', 'Math', 'Date', 'Error']);
const methods = new Set(['trim', 'toLowerCase', 'toUpperCase', 'slice', 'includes', 'startsWith', 'endsWith', 'abs', 'floor', 'ceil', 'round', 'max', 'min', 'now', 'toISOString']);
function standalone({ body, data }, program) {
  for (const name of references(body)) {
    if (name !== data && (!builtins.has(name) || declared(program).has(name))) return false;
  }
  let ok = true;
  walk(body, (node) => {
    if (!ok) return false;
    switch (node.type) {
      case 'CallExpression':
        ok = node.callee.type === 'Identifier' ? builtins.has(node.callee.name) : methods.has(node.callee.property?.name);
        break;
      case 'NewExpression': ok = ['Date', 'Error'].includes(node.callee.name); break;
      case 'MemberExpression': ok = !node.computed && !['__proto__', 'constructor', 'prototype'].includes(node.property.name); break;
      case 'VariableDeclarator': ok = node.id.type === 'Identifier' && !builtins.has(node.id.name); break;
      case 'BlockStatement': case 'VariableDeclaration': case 'ReturnStatement': case 'IfStatement': case 'ThrowStatement':
      case 'Identifier': case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': case 'NullLiteral': case 'TemplateLiteral': case 'TemplateElement':
      case 'ObjectExpression': case 'ObjectProperty': case 'ArrayExpression': case 'ConditionalExpression': case 'LogicalExpression':
      case 'BinaryExpression': case 'UnaryExpression': case 'AwaitExpression': break;
      default: ok = false;
    }
  });
  return ok;
}

function called(use, field) {
  const call = use.parent;
  if (call.type !== 'CallExpression' || call.callee !== use.node) return false;
  if (!field) return !call.arguments.length;
  const [input] = call.arguments;
  return call.arguments.length === 1 && input.type === 'ObjectExpression' && input.properties.length === 1 && input.properties[0].type === 'ObjectProperty' && keyOf(input.properties[0]) === 'data';
}

export function startFunctions(plan, file, { program, imports, text }, edits, dropped, guarded) {
  const clients = new Set();
  for (const { node, source, target } of imports) {
    if (target || source !== '@tanstack/react-start' || dropped.has(node) || node?.type !== 'ImportDeclaration') continue;
    const [factory] = node.specifiers;
    if (node.specifiers.length !== 1 || factory.imported?.name !== 'createServerFn') continue;
    const live = uses(program).found.filter((use) => !use.type && !dropped.has(use.statement) && !dropped.has(use.part));
    const makers = live.filter((use) => use.name === factory.local.name);
    if (!makers.length) continue;
    const actions = [];
    for (const use of makers) {
      const { part, statement } = use;
      const name = part.id?.name;
      const spec = action(part.init, use.node);
      const calls = live.filter((item) => item.name === name);
      if (guarded || !spec || statement.kind !== 'const' || !name || !standalone(spec, program) || !calls.length || calls.some((item) => !called(item, spec.field))) {
        plan.block(file, `the browser calls ${name ?? 'createServerFn'}(), a server function. ${SERVER_CALL_HELP}`);
        return;
      }
      actions.push({ ...spec, name, init: part.init });
    }
    let create = 'createSpacePressClient';
    while (text.includes(create) || clients.has(create)) create += '_';
    clients.add(create);
    dropped.add(node);
    edits.replace(node.start, node.end, `import { createClient as ${create} } from ${JSON.stringify(relativeImport(file, 'sp/_generated/client/index.ts'))};`);
    const all = plan.startActions ??= new Map();
    for (const { kind, field, data, name, init, body } of actions) {
      let id = name;
      for (let n = 2; all.has(id) || builtins.has(id) || ['query', 'mutation', 'f', 'constructor', '__proto__', 'then'].includes(id); n++) id = name + n;
      const input = field ? `, input: { data: f.${field}() }` : '';
      const params = field ? `${data === '_ctx' ? '_context' : '_ctx'}, { data${data === 'data' ? '' : ': ' + data} }` : '';
      const code = text.slice(body.start, body.end);
      all.set(id, `export const ${id} = ${kind}({ access: "anyone", agents: false${input} }, async (${params}) => ${body.type === 'BlockStatement' ? code : '(' + code + ')'});`);
      const type = /\.tsx?$/.test(file) ? `: { data: ${field === 'text' ? 'string' : field} }` : '';
      edits.replace(init.start, init.end, `(${field ? 'input' + type : ''}) => ${create}().actions.${id}(${field ? 'input' : ''})`);
      plan.note(file, `${name}() became a public ${kind} named ${id} in sp/server.ts. Check its access rule before publishing`);
    }
    plan.files.set('sp/server.ts', `import { f, query, mutation } from "spacepress";\n\n${[...all.values()].join('\n\n')}\n`);
  }
}
