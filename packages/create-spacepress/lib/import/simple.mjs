// Which code can be left out: only forms known to do nothing else. Everything not listed here counts as doing something.
import { isFunction, keyOf, unwrap } from './ast.mjs';
import { isType } from './scope.mjs';

const LITERAL = /^(String|Numeric|Boolean|Null)Literal$/;
const PARTS = { TemplateLiteral: (node) => node.expressions, ArrayExpression: (node) => node.elements, LogicalExpression: (node) => [node.left, node.right], BinaryExpression: (node) => [node.left, node.right], ConditionalExpression: (node) => [node.test, node.consequent, node.alternate] };
const named = (node) => node.computed ? (node.property.type === 'StringLiteral' ? node.property.value : undefined) : node.property.name;
const environment = (node) => node.type === 'MemberExpression' && node.object.type === 'MemberExpression' && node.object.object.name === 'process' && named(node.object) === 'env' && Boolean(named(node));

/**
 * Whether an expression only puts together literals, environment variables and `names`. A name set to
 * true may also be called, and so may what such a call returns. `more(node, again)` accepts other forms.
 */
export function simple(raw, names, more = () => false) {
  const node = unwrap(raw);
  const again = (item) => simple(item, names, more);
  if (!node) return false;
  if (LITERAL.test(node.type)) return true;
  if (PARTS[node.type]) return PARTS[node.type](node).every(again);
  if (node.type === 'Identifier' && (node.name === 'undefined' || names.has(node.name))) return true;
  if (node.type === 'ObjectExpression') return node.properties.every((item) => item.type === 'ObjectProperty' && keyOf(item) !== undefined && again(item.value));
  if (node.type === 'MemberExpression' && (environment(node) || (named(node) && again(node.object)))) return true;
  if (/^(Call|New)Expression$/.test(node.type) && callable(node.callee, names, more)) return node.arguments.every(again);
  return more(node, again);
}
function callable(raw, names, more) {
  const node = unwrap(raw);
  if (node.type === 'Identifier') return names.get(node.name) === true;
  if (node.type === 'MemberExpression') return /^(?!(constructor|prototype|__proto__|call|apply|bind)$)/.test(named(node) ?? 'call') && callable(node.object, names, more);
  return /^(Call|New)Expression$/.test(node.type) && callable(node.callee, names, more) && node.arguments.every((item) => simple(item, names, more));
}

/** Whether statements are only simple expressions and constants, which become `names` for the next ones. */
export function simpleStatements(statements, names, more) {
  return statements.every((item) => {
    if (isType(item) || item.type === 'EmptyStatement') return true;
    if (item.type === 'ExpressionStatement') return simple(item.expression, names, more);
    return item.type === 'VariableDeclaration' && item.kind === 'const' && item.declarations.every(({ id, init }) => {
      if (id.type !== 'Identifier' || names.has(id.name) || !simple(init, names, more)) return false;
      names.set(id.name, callable(init, names, more));
      return true;
    });
  });
}

/** The names a file imports for use as values. `calls(item)` says whether they may be called. */
export const importedNames = (imports, calls = () => true) => new Map(imports.filter((item) => !item.typeOnly && item.node?.type === 'ImportDeclaration').flatMap((item) => item.node.specifiers.map((part) => [part.local.name, calls(item, part)])));

/** What a function without parameters returns, when it only sets simple constants first. */
export function returned(fn, names, more) {
  if (!isFunction(fn) || fn.params.length || fn.generator) return undefined;
  if (fn.body.type !== 'BlockStatement') return unwrap(fn.body);
  const last = fn.body.body.at(-1);
  if (last?.type !== 'ReturnStatement' || !simpleStatements(fn.body.body.slice(0, -1), names, more)) return undefined;
  return unwrap(last.argument);
}
