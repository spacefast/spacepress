// Next server functions can stay private PHP helpers when every reference is
// an awaited call on the server. Never infer a public API from a function body.
import traversal from '@babel/traverse';
import { isFunction, line, tagName, unwrap, walk } from './ast.mjs';
import { declared, uses } from './scope.mjs';

const traverse = traversal.default ?? traversal;
const server = (item) => item.value.value === 'use server';
const help = 'Move it into a mutation() in sp/server.ts, with an access rule, and use it as the form\'s action';

export function inlineActions(module) {
  const actions = new Set();
  if (module.text.includes('use server')) walk(module.program, (node) => {
    if (node.type === 'BlockStatement' && node.directives?.some(server)) actions.add(node);
  });
  return actions;
}

function result(fn) {
  if (!isFunction(fn) || !fn.async || fn.generator || fn.params.some((p) => p.type !== 'Identifier')) return;
  if (fn.body.type !== 'BlockStatement') return unwrap(fn.body);
  const [statement, ...rest] = fn.body.body;
  if (!rest.length && statement?.type === 'ReturnStatement') return unwrap(statement.argument);
}

// Returning records, lists, and projections of parameters is safe. Calls,
// getters, free variables, assignments and even default arguments stay blocked.
function projection(fn) {
  const expression = result(fn);
  if (!expression) return false;
  const known = (node) => {
    const value = unwrap(node);
    switch (value?.type) {
      case 'Identifier': return fn.params.some((p) => p.name === value.name);
      case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': case 'NullLiteral': return true;
      case 'ArrayExpression': return value.elements.every(known);
      case 'ObjectExpression': return value.properties.every((p) => p.type === 'ObjectProperty' && !p.computed && known(p.value));
      case 'TemplateLiteral': return value.expressions.every(known);
      case 'ConditionalExpression': return known(value.test) && known(value.consequent) && known(value.alternate);
      case 'BinaryExpression': case 'LogicalExpression': return known(value.left) && known(value.right);
      default: return false;
    }
  };
  return known(expression);
}

const awaited = (node, parent, outer) => parent?.type === 'CallExpression' && parent.callee === node && outer?.type === 'AwaitExpression';

// Check every importing server module, including a second caller discovered
// after serverModule has already emitted this file. Browser imports always fail.
export function checkActionCalls(plan) {
  // A native island bypasses the browser module writer but still sends JS.
  for (const { source } of plan.native.values()) {
    const module = plan.project.module(source);
    if (module.action || inlineActions(module).size) plan.block(source, 'a server action cannot run in an interactive browser component');
  }
  if (!plan.actionModules) return;
  const seen = new Set();
  for (const file of plan.serverCode.keys()) {
    const { program, imports, text } = plan.project.module(file);
    for (const { target, typeOnly, node, dynamic } of imports) {
      if (typeOnly || !plan.actionModules.has(target)) continue;
      const direct = node?.type === 'ImportDeclaration' && node.specifiers.length && node.specifiers.every((spec) => {
        if (spec.importKind === 'type') return true;
        const refs = uses(program).found.filter((ref) => ref.name === spec.local.name && !ref.type);
        return spec.type !== 'ImportNamespaceSpecifier' && refs.length && refs.every((ref) => !ref.write && awaited(ref.node, ref.parent, ref.path[1]));
      });
      if (direct) seen.add(target);
      else plan.block(`${file}:${line(text, (dynamic ?? node).start)}`, `this "use server" import escapes an awaited server call. ${help}`);
    }
  }
  for (const file of plan.actionModules) {
    if (!seen.has(file)) plan.block(file, `this "use server" module has no direct server caller. ${help}`);
    else plan.note(file, 'awaited server functions stay on the server as private helpers');
  }
}

export function nextActions(plan, api) {
  const { module, edits, block } = api;
  const next = plan.framework === 'Next.js';
  if (module.action) {
    const privateOnly = next && plan.server.has(module.file) && module.program.body.length && module.program.body.every(({ type, declaration }) => {
      if (!['ExportNamedDeclaration', 'ExportDefaultDeclaration'].includes(type)) return false;
      if (declaration?.kind === 'const') return declaration.declarations.every((d) => d.id.type === 'Identifier' && projection(d.init));
      return projection(declaration);
    });
    if (privateOnly) {
      (plan.actionModules ??= new Set()).add(module.file);
      for (const item of module.program.directives.filter(server)) edits.remove(item);
    } else block(module.program, 'this is a "use server" module. Move each function into a mutation() in sp/server.ts, with an access rule, and use it as the form\'s action');
  }
  const actions = inlineActions(module);
  if (next && actions.size) traverse({ type: 'File', program: module.program }, {
    Function(path) {
      const fn = path.node;
      if (!actions.has(fn.body) || !isFunction(fn)) return;
      const declaration = path.isFunctionDeclaration() ? path : path.parentPath.isVariableDeclarator() && path.parentPath.parentPath.node.kind === 'const' ? path.parentPath : undefined;
      const binding = declaration?.node.id?.name && declaration.scope.getBinding(declaration.node.id.name);
      const refs = binding?.constant && binding.referencePaths;
      if (refs?.length && refs.every((ref) => awaited(ref.node, ref.parent, ref.parentPath.parent)) && projection(fn)) {
        for (const item of fn.body.directives.filter(server)) edits.remove(item);
        plan.note(api.where(fn), 'this awaited server function stays a private helper');
      } else if (!redirectForm(plan, api, path, declaration, refs)) return;
      actions.delete(fn.body);
    },
  });
  for (const action of actions) block(action, `this function is a server action. ${help}`);
}

// A single, unconditional form whose entire action redirects can POST to the
// page itself. This keeps the original query and ends with one 303, even
// without JS. No other form, guard or user input may share the handler.
function redirectForm(plan, api, path, declaration, refs) {
  const { page, module, edits, dropped } = api;
  const fn = path.node;
  if (!page || fn.params.length || !fn.async || fn.generator || fn.body.body.length !== 1) return false;
  const statement = fn.body.body[0];
  const call = statement.type === 'ExpressionStatement' ? statement.expression : statement.type === 'ReturnStatement' && statement.argument;
  if (call?.type !== 'CallExpression' || call.callee.type !== 'Identifier' || call.arguments.length !== 1) return false;
  const binding = path.scope.getBinding(call.callee.name);
  if (!binding?.path.isImportSpecifier() || binding.path.node.imported.name !== 'redirect' ||
    !module.imports.some((item) => item.source === 'next/navigation' && !item.target && !item.typeOnly && item.node === binding.path.parent)) return false;
  const [to] = call.arguments;
  if (to.type !== 'StringLiteral' || !/^\/(?!\/)[\w/-]*(?:\?[\w=&.-]*)?(?:#[\w-]+)?$/.test(to.value) || !plan.serves(to.value)) return false;
  const names = declared(module.program);
  if (['access', 'POST', 'RouteRequest', 'URL'].some((name) => names.has(name))) return false;
  const local = declaration?.isVariableDeclarator() ? declaration.parent : declaration?.node;
  if (local && (refs?.length !== 1 || declaration.parent.declarations?.length > 1 || !page.body.body?.includes(local))) return false;
  const code = page.body.type === 'BlockStatement' ? page.body.body.filter((node) => node !== local) : [];
  const root = page.body.type === 'BlockStatement' ? code.length === 1 && code[0].type === 'ReturnStatement' && code[0].argument : page.body;
  if (!root || root.type !== 'JSXElement') return false;
  const ref = local ? refs[0] : path;
  const attr = ref.parentPath.parent;
  if (attr?.type !== 'JSXAttribute' || attr.name.name !== 'action') return false;
  let found = false;
  let safe = true;
  walk(root, (node) => {
    if (node === attr) return false;
    if (node.type === 'JSXElement') {
      const tag = tagName(node);
      if (tag === 'form') {
        if (!node.openingElement.attributes.includes(attr)) safe = false;
        else found = true;
      }
      if (!/^[a-z][a-z0-9]*$/.test(tag) || /^(input|select|textarea|script|base)$/.test(tag)) safe = false;
    }
    if (node.type === 'JSXSpreadAttribute' || node.type === 'JSXExpressionContainer' ||
      (node.type === 'JSXAttribute' && /^(action|method|target|encType|form.*|name|dangerouslySetInnerHTML)$/i.test(node.name.name))) safe = false;
  });
  if (!safe || !found) return false;
  if (local) edits.remove(local);
  dropped.add(fn);
  edits.replace(attr.start, attr.end, 'method="post"');
  api.types.add('RouteRequest');
  api.head.push(`
export const access = "anyone";

export function POST(request: RouteRequest) {
  const origin = request.headers["origin"];
  const host = request.headers["host"];
  if (origin && (!host || origin !== "https://" + host && origin !== "http://" + host)) return { status: 403, body: "" };
  return { status: 303, headers: { Location: ${JSON.stringify(to.value)} }, body: "" };
}
`);
  plan.note(api.where(fn), 'the form posts to this page and its POST handler redirects with 303');
  return true;
}
