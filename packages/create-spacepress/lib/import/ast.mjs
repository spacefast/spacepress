// Parsing, walking and position-based edits. Untouched source keeps its formatting.
import { parse } from '@babel/parser';
import { bound, declared, isType, reachable, units, uses } from './scope.mjs';

export class ImportError extends Error {}
export const bad = (message) => { throw new ImportError(message); };

export function parseModule(text, file, extra = []) {
  try {
    return parse(text, {
      // Node wraps a CommonJS file in a function, and doesn't read it in strict mode.
      sourceType: /\.cjs$/.test(file) ? 'unambiguous' : 'module', sourceFilename: file, allowReturnOutsideFunction: /\.c[jt]s$/.test(file),
      plugins: [...(/\.[cm]?ts$/.test(file) ? ['typescript'] : /\.tsx$/.test(file) ? ['typescript', 'jsx'] : ['jsx']), 'importAttributes', ...extra],
    }).program;
  } catch (error) {
    throw new ImportError(`${file}:${error.loc?.line ?? 1}: can't parse this file: ${error.message.replace(/ \(\d+:\d+\)$/, '')}`);
  }
}

const SKIP = new Set(['loc', 'extra', 'leadingComments', 'trailingComments', 'innerComments', 'errors']);

/** Visits every node, parents first. Returning false from `visit` skips the node's children. */
export function walk(node, visit, ancestors = []) {
  if (visit(node, ancestors) === false) return;
  const next = [node, ...ancestors];
  for (const key of Object.keys(node)) {
    if (SKIP.has(key)) continue;
    const value = node[key];
    if (Array.isArray(value)) { for (const item of value) if (item && typeof item.type === 'string') walk(item, visit, next); }
    else if (value && typeof value.type === 'string') walk(value, visit, next);
  }
}

/** Edits to one source text. A replacement can be a function, which may call `render` on inner ranges. */
export class Edits {
  constructor(text) { this.text = text; this.list = []; }
  replace(start, end, value) { this.list.push({ start, end, value }); }
  remove(node) {
    let { end } = node;
    if (this.text[end] === ';') end += 1;
    if (this.text[end] === '\n') end += 1;
    this.replace(node.start, end, '');
  }
  insert(at, value) { this.replace(at, at, value); }
  render(start = 0, end = this.text.length) {
    const inside = this.list.filter((edit) => edit.start >= start && edit.end <= end)
      .sort((a, b) => a.start - b.start || (a.end === a.start ? -1 : 0) - (b.end === b.start ? -1 : 0) || b.end - a.end);
    let out = '';
    let at = start;
    for (const edit of inside) {
      // An edit that renders its own range sees the edits inside it, not itself.
      if (edit.start < at || edit.active) continue;
      let { value } = edit;
      if (typeof value === 'function') { edit.active = true; try { value = value(); } finally { edit.active = false; } }
      out += this.text.slice(at, edit.start) + value;
      at = edit.end;
    }
    return out + this.text.slice(at, end);
  }
}

/** Text for an attribute or between tags. */
export const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export const line = (text, at) => text.slice(0, at).split('\n').length;
export const keyOf = (property) => property.computed ? undefined : property.key?.name ?? property.key?.value;
// Written twice, the last one counts.
export const property = (object, name) => object?.properties.findLast((item) => keyOf(item) === name);
export const unwrap = (node) => {
  while (node && ['TSAsExpression', 'TSSatisfiesExpression', 'TSNonNullExpression', 'TSTypeAssertion', 'ParenthesizedExpression'].includes(node.type)) node = node.expression;
  return node;
};
export const isFunction = (node) => ['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'].includes(node?.type);
/** The name that `export const x`, `export function x` or `export type x` declares. */
export const exportedName = (statement) => statement.type === 'ExportNamedDeclaration' ? statement.declaration?.id?.name ?? statement.declaration?.declarations?.[0].id.name : undefined;
export const attribute = (element, name) => element.openingElement.attributes.find((item) => item.name?.name === name);
export const tagName = (element) => {
  const { name } = element.openingElement;
  return name.type === 'JSXMemberExpression' ? `${name.object.name}.${name.property.name}` : name.name;
};
/** Module-level declarations by name: a function, or a const's initializer. */
export function declarations(program) {
  const found = new Map();
  for (const statement of program.body) {
    const node = statement.declaration ?? statement;
    if (isFunction(node) && node.id) found.set(node.id.name, node);
    // Only a const that nothing in the file changes has one known value.
    if (node.type === 'VariableDeclaration' && node.kind === 'const') for (const item of node.declarations) if (item.id.name) found.set(item.id.name, unwrap(item.init));
  }
  const root = (node) => { let at = unwrap(node); while (at?.type === 'MemberExpression') at = unwrap(at.object); return at?.name; };
  walk(program, (node) => {
    const target = node.type === 'AssignmentExpression' ? node.left : node.type === 'UpdateExpression' || (node.type === 'UnaryExpression' && node.operator === 'delete') ? node.argument
      : node.type === 'CallExpression' && /^(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin)$/.test(node.callee.property?.name ?? '') ? node.callee.object : undefined;
    const name = target && root(target);
    if (name && !isFunction(found.get(name))) found.delete(name);
    // A function that gets the object itself could change it.
    if (/^(Call|New)Expression$/.test(node.type) && !/^(JSON|console)$/.test(node.callee.object?.name ?? '')) for (const item of node.arguments) if (item.type === 'Identifier' && /^(Object|Array|New)Expression$/.test(found.get(item.name)?.type ?? '')) found.delete(item.name);
  });
  return found;
}

const NONE = Symbol('not static');
/** Source text inside an otherwise known value: `{ title: Code("post.title") }`. */
export class Code { constructor(text) { this.text = text; } }
/** A value as source, with `Code` written as it is. */
export function source(value) {
  if (value instanceof Code) return value.text;
  if (Array.isArray(value)) return `[${value.map(source).join(', ')}]`;
  if (value && typeof value === 'object') return `{ ${Object.entries(value).filter(([, item]) => item !== undefined).map(([key, item]) => `${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${source(item)}`).join(', ')} }`;
  return JSON.stringify(value);
}

/**
 * The value of an expression that needs no program run: literals, templates, module constants and
 * calls to small pure functions. Never executes project code. `scope(name)` finds a declaration as
 * `{ node, scope }`. With `text(node)`, parts that depend on a request come back as `Code`; without it
 * they make the whole value `undefined`. `most` limits the work.
 */
export function evaluate(root, rootScope, text, most = 2000) {
  let steps = 0;
  function call(found, args, outer) {
    const fn = found.node;
    if (fn.async || fn.generator) throw NONE;
    const env = { ...outer };
    fn.params.forEach((param, index) => {
      if (param.type === 'Identifier') env[param.name] = args[index];
      else if (param.type === 'ObjectPattern') for (const item of param.properties) {
        if (item.type !== 'ObjectProperty' || item.value.type !== 'Identifier') throw NONE;
        env[item.value.name] = args[index]?.[keyOf(item)];
      } else throw NONE;
    });
    if (fn.body.type !== 'BlockStatement') return visit(fn.body, env, found.scope);
    for (const statement of fn.body.body) {
      if (statement.type === 'ReturnStatement') return visit(statement.argument, env, found.scope);
      if (statement.type !== 'VariableDeclaration') throw NONE;
      for (const item of statement.declarations) { if (!item.id.name) throw NONE; env[item.id.name] = visit(item.init, env, found.scope); }
    }
    throw NONE;
  }
  function visit(raw, env, scope) {
    const node = unwrap(raw);
    if (!node || ++steps > most) throw NONE;
    try { return known(node, env, scope); } catch (error) {
      if (error === NONE && text && env === null) return new Code(text(node));
      throw error;
    }
  }
  const truth = (value) => { if (value instanceof Code) throw NONE; return value; };
  const joined = (parts) => parts.some((part) => part instanceof Code)
    ? new Code('`' + parts.map((part) => part instanceof Code ? '${' + part.text + '}' : String(part).replace(/[`\\]|\$\{/g, '\\$&')).join('') + '`') : parts.join('');
  function known(node, env, scope) {
    switch (node.type) {
      case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': return node.value;
      case 'NullLiteral': return null;
      case 'FontValue': return node.value;
      case 'TemplateLiteral': return joined(node.quasis.flatMap((part, i) => i < node.expressions.length ? [part.value.cooked, visit(node.expressions[i], env, scope)] : [part.value.cooked]));
      case 'Identifier': {
        if (node.name === 'undefined') return undefined;
        if (env && Object.hasOwn(env, node.name)) return env[node.name];
        const found = scope(node.name);
        if (!found?.node || isFunction(found.node)) throw NONE;
        return visit(found.node, {}, found.scope);
      }
      case 'ObjectExpression': return Object.assign({}, ...node.properties.map((item) => {
        if (item.type === 'SpreadElement') { const value = visit(item.argument, env, scope); if (value instanceof Code) throw NONE; return value; }
        if (item.type !== 'ObjectProperty' || keyOf(item) === undefined) throw NONE;
        return { [keyOf(item)]: visit(item.value, env, scope) };
      }));
      case 'ArrayExpression': return node.elements.flatMap((item) => {
        if (item?.type !== 'SpreadElement') return [visit(item, env, scope)];
        const value = visit(item.argument, env, scope);
        if (!Array.isArray(value)) throw NONE;
        return value;
      });
      case 'ConditionalExpression': return truth(visit(node.test, env, scope)) ? visit(node.consequent, env, scope) : visit(node.alternate, env, scope);
      case 'LogicalExpression': {
        const left = truth(visit(node.left, env, scope));
        if (node.operator === '&&') return left ? visit(node.right, env, scope) : left;
        if (node.operator === '||') return left || visit(node.right, env, scope);
        return left ?? visit(node.right, env, scope);
      }
      case 'BinaryExpression': {
        if (node.operator !== '+') throw NONE;
        const sides = [visit(node.left, env, scope), visit(node.right, env, scope)];
        return sides.every((side) => typeof side === 'number') ? sides[0] + sides[1] : joined(sides);
      }
      case 'MemberExpression': {
        const name = node.computed ? truth(visit(node.property, env, scope)) : node.property.name;
        const object = truth(visit(node.object, env, scope));
        if (object === null || typeof object !== 'object' || !Object.hasOwn(object, name)) throw NONE;
        return object[name];
      }
      case 'NewExpression': if (node.callee.name === 'URL' && node.arguments.length === 1) return visit(node.arguments[0], env, scope); throw NONE;
      case 'CallExpression': {
        // `paths.map((path) => ({ source: path }))`, with a function that is written here.
        const callee = unwrap(node.callee);
        if (callee.type === 'MemberExpression' && !callee.computed && /^(map|flatMap|filter|concat)$/.test(callee.property.name)) {
          const list = visit(callee.object, env, scope);
          if (!Array.isArray(list)) throw NONE;
          if (callee.property.name === 'concat') return list.concat(...node.arguments.map((item) => visit(item, env, scope)));
          const [raw, ...more] = node.arguments;
          const fn = unwrap(raw);
          const found = isFunction(fn) ? { node: fn, scope } : fn?.type === 'Identifier' ? scope(fn.name) : undefined;
          if (more.length || !isFunction(found?.node)) throw NONE;
          return list[callee.property.name]((item, i) => { const value = call(found, [item, i], found.node === fn ? env : undefined); return callee.property.name === 'filter' ? truth(value) : value; });
        }
        const found = node.callee.type === 'Identifier' ? scope(node.callee.name) : undefined;
        if (!isFunction(found?.node)) throw NONE;
        return call(found, node.arguments.map((item) => visit(item, env, scope)));
      }
      default: throw NONE;
    }
  }
  try { return visit(root, null, rootScope); } catch (error) { if (error === NONE) return undefined; throw error; }
}

const boundBy = (node, out = new Set()) => {
  if (!node) return out;
  if (node.type === 'Identifier') out.add(node.name);
  else if (node.type === 'ObjectPattern') for (const item of node.properties) boundBy(item.argument ?? item.value, out);
  else if (node.type === 'ArrayPattern') for (const item of node.elements) boundBy(item, out);
  else boundBy(node.left ?? node.argument ?? node.parameter, out);
  return out;
};
const scopes = new WeakMap();
/** The names a function or block declares for the code inside it. */
function declaredIn(node) {
  if (scopes.has(node)) return scopes.get(node);
  const names = new Set();
  const own = (list) => { for (const item of list) { if (item?.type === 'VariableDeclaration') for (const part of item.declarations) boundBy(part.id, names); else if (/^(Function|Class)Declaration$/.test(item?.type ?? '') && item.id) names.add(item.id.name); } };
  if (isFunction(node) || /Method$/.test(node.type)) {
    for (const param of node.params ?? []) boundBy(param, names);
    if (node.type === 'FunctionExpression' && node.id) names.add(node.id.name);
    walk(node.body, (part) => { if (isFunction(part) || /Method$/.test(part.type)) return false; if (part.type === 'VariableDeclaration' && part.kind === 'var') own([part]); return undefined; });
  } else if (node.type === 'BlockStatement' || node.type === 'StaticBlock') own(node.body);
  else if (node.type === 'SwitchStatement') own(node.cases.flatMap((item) => item.consequent));
  else if (/^For/.test(node.type)) own([node.init, node.left]);
  else if (node.type === 'CatchClause') boundBy(node.param, names);
  else if (node.type === 'ClassExpression' && node.id) names.add(node.id.name);
  scopes.set(node, names);
  return names;
}
/** Whether code around an identifier declares the name for itself, so it isn't the module's. */
export const shadowed = (name, ancestors) => ancestors.some((node) => declaredIn(node).has(name));

/** Module names a node reads when it runs. Types, property keys, members and local names are left out. */
export function references(root) {
  const names = new Set();
  walk(root, (node, ancestors) => {
    const [parent] = ancestors;
    if (isType(node)) return false;
    if (node.type === 'JSXIdentifier' && !(parent?.type === 'JSXAttribute' && parent.name === node) && !(parent?.type === 'JSXMemberExpression' && parent.property === node)) names.add(node.name);
    if (node.type !== 'Identifier') return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) return;
    if (/^(Object|Class)(Property|Method)$/.test(parent?.type ?? '') && parent.key === node && !parent.computed && !parent.shorthand) return;
    if (!shadowed(node.name, ancestors)) names.add(node.name);
  });
  return names;
}

/** Every name a node mentions, types included. */
export function mentioned(root) {
  const names = new Set();
  walk(root, (node) => { if (node.type === 'Identifier' || node.type === 'JSXIdentifier') names.add(node.name); });
  return names;
}

/** Names bound inside each top-level statement: parameters, local variables, nested functions. */
export function localNames(program) {
  return program.body.map((statement) => {
    const names = new Set();
    const top = new Set([statement, statement.declaration]);
    walk(statement, (node, [parent]) => {
      if (isFunction(node) || node.type === 'ObjectMethod' || node.type === 'ClassMethod') for (const param of node.params) for (const name of references(param)) names.add(name);
      if (node.type === 'VariableDeclarator' && !top.has(parent)) for (const name of references(node.id)) names.add(name);
      if (/^(Function|Class)Declaration$/.test(node.type) && !top.has(node) && node.id) names.add(node.id.name);
      if (node.type === 'CatchClause' && node.param) for (const name of references(node.param)) names.add(name);
    });
    return { start: statement.start, end: statement.end, names };
  });
}

const QUIET_CALLS = /^(clsx|classnames|tailwind-merge|class-variance-authority|react|next\/(font\/\w+|dynamic)|geist\/font.*|zod|(node:)?(path|url))$/;
const QUIET_MAKERS = /^(createFileRoute|createRootRoute|createRootRouteWithContext|createServerFn)$/;
const QUIET_GLOBALS = /^(Object\.(freeze|keys|values|entries|fromEntries)|Math\.\w+|Array\.(from|of|isArray)|String|Number|Boolean|Symbol|parseInt|parseFloat|URL|Set|Map|WeakMap|WeakSet|Date|Date\.now|RegExp|Intl\.\w+|TextEncoder|TextDecoder|URLSearchParams)$/;
const QUIET_METHODS = /^(map|filter|flatMap|flat|sort|toSorted|slice|concat|join|split|replace|replaceAll|trim|toLowerCase|toUpperCase|toString|startsWith|endsWith|includes|find|some|every|reduce|reverse|repeat|padStart|padEnd|at|format|getFullYear|toISOString)$/;
const path = (node) => node?.type === 'Identifier' ? node.name : node?.type === 'MemberExpression' && !node.computed && path(node.object) ? `${path(node.object)}.${node.property.name}` : '';

/** Whether `node` is a function an array method runs now: `list.map(check)`, `Array.from(list, check)`. */
const callsBack = (parent, node) => /^(Optional)?CallExpression$/.test(parent?.type ?? '') && parent.arguments[/\.from$/.test(path(unwrap(parent.callee))) || /^replace/.test(unwrap(parent.callee).property?.name ?? '') ? 1 : 0] === node && (/^(map|filter|flatMap|sort|toSorted|find|some|every|reduce|replace|replaceAll)$/.test(unwrap(parent.callee).property?.name ?? '') || path(unwrap(parent.callee)) === 'Array.from');

/** Whether loading this statement could run a check: any call, `new` or `await` not known to be harmless. */
export function runsCode(program, statement) {
  const from = new Map(program.body.flatMap((item) => item.type === 'ImportDeclaration' ? item.specifiers.map((part) => [part.local.name, { source: item.source.value, name: part.imported?.name }]) : []));
  const quiet = (raw) => {
    const callee = unwrap(raw);
    const name = path(callee);
    const base = from.get(name.split('.')[0]);
    if (base) return QUIET_MAKERS.test(base.name ?? '') || (QUIET_CALLS.test(base.source) && !/\.(parse|parseAsync|safeParse)$/.test(name));
    if (QUIET_GLOBALS.test(name)) return true;
    if (callee?.type !== 'MemberExpression') return callee?.type === 'CallExpression' && quiet(callee.callee);
    if (callee.object.type === 'CallExpression' || callee.object.type === 'NewExpression') return quiet(callee.object.callee) && !/^(parse|parseAsync)$/.test(callee.property.name ?? '');
    return QUIET_METHODS.test(callee.property.name ?? '');
  };
  let found = false;
  walk(statement, (node, [parent]) => {
    // `list.map(check)` runs check now.
    if (/^(Identifier|MemberExpression|CallExpression)$/.test(node.type) && callsBack(parent, node) && !/^(String|Number|Boolean|parseInt|parseFloat)$/.test(node.name ?? '')) found = true;
    // Reading a property runs its getter, if some file here has one. The same goes for its own toString or iterator.
    if (program.getters && /^(MemberExpression|ObjectPattern)$/.test(node.type)) found = true;
    if (program.converters && converted(node).some((item) => !fixed(item, program))) found = true;
    if (found || isType(node)) return false;
    if (isFunction(node) || /^(Object|Class)(Private)?Method$/.test(node.type)) {
      // A callback given to an array method runs now. Other functions run later.
      return callsBack(parent, node) ? undefined : false;
    }
    if (['AwaitExpression', 'TaggedTemplateExpression', 'AssignmentExpression', 'UpdateExpression', 'StaticBlock', 'ImportExpression'].includes(node.type)) found = true;
    if (/^(Call|OptionalCall|New)Expression$/.test(node.type) && !quiet(node.callee)) found = true;
  });
  return found;
}

/** What a node turns into text or a number, or loops over. */
function converted(node) {
  switch (node.type) {
    case 'BinaryExpression': return [node.left, node.right];
    case 'UnaryExpression': return /^[-+~]$/.test(node.operator) ? [node.argument] : [];
    case 'SpreadElement': return [node.argument];
    case 'TemplateLiteral': return node.expressions;
    case 'ForOfStatement': return [node.right];
    case 'VariableDeclarator': return node.id.type === 'ArrayPattern' && node.init ? [node.init] : [];
    case 'CallExpression': case 'NewExpression': return node.arguments;
    default: return [];
  }
}
/** A value written out in full, which has no code of its own to run. */
const settled = new WeakMap();
const fixed = (raw, program, depth = 0) => {
  const node = unwrap(raw);
  const all = (list) => list.every((item) => item && fixed(item, program, depth + 1));
  if (node.type === 'TemplateLiteral') return all(node.expressions);
  if (/Literal$/.test(node.type)) return true;
  if (node.type === 'Identifier' && depth < 20) {
    if (!settled.has(program)) settled.set(program, new Map());
    const known = settled.get(program);
    if (!known.has(node.name)) { known.set(node.name, false); known.set(node.name, constant(node.name)); }
    return known.get(node.name);
  }
  function constant(name) { const unit = declared(program).get(name)?.unit; return unit?.type === 'VariableDeclarator' && Boolean(unit.init) && unit.id.type === 'Identifier' && !uses(program).found.some((use) => use.name === name && use.write) && fixed(unit.init, program, depth + 1); }
  return node.type === 'UnaryExpression' ? all([node.argument]) : node.type === 'BinaryExpression' ? all([node.left, node.right]) : node.type === 'ArrayExpression' && all(node.elements);
};

const DECLARES = /^(Import|Export|Variable|Function|Class|TS\w*|Empty)(Named|Default|All)?(Declaration|Statement)$/;
/** Module-level code that runs for its effect: bare statements, and results nobody reads. */
export function effects(program, except) {
  const { found } = uses(program);
  return program.body.filter((statement) => {
    if (statement === except || quietLog(program, statement)) return false;
    if (!DECLARES.test(statement.type)) return statement.expression?.type !== 'AssignmentExpression' || statement.expression.left.property?.name !== 'displayName';
    if (/^(Import|Export|Function|Empty)/.test(statement.type) || isType(statement)) return false;
    return units(statement).some((unit) => { const names = bound(unit); return runsCode(program, unit) && !found.some((use) => use.part !== unit && !use.write && names.has(use.name)); });
  });
}
const quietLog = (program, statement) => logs(statement) && statement.expression.arguments.every((item) => !runsCode(program, item));
const logs = (statement) => statement.type === 'ExpressionStatement' && statement.expression.type === 'CallExpression' && statement.expression.callee.object?.name === 'console';
export const LOADS = 'this code runs when the file loads, and may be a check. Move it into the function that needs it';

/** Removes module-level code that nothing in `roots` reaches, one declared name at a time. Returns the names still used. */
export function shake({ program }, roots, edits, dropped, { styles = true, except, refuse } = {}) {
  const { kept, used, typed } = reachable(program, roots, { except });
  const inRoot = (node) => roots.some((root) => (root.start >= node.start && root.end <= node.end) || (root.start <= node.start && root.end >= node.end));
  for (const statement of program.body) {
    if (statement === except) continue;
    if (statement.type === 'ImportDeclaration') {
      if (!statement.specifiers.length) { if (!styles) { dropped.add(statement); edits.remove(statement); } continue; }
      const live = statement.specifiers.filter((item) => used.has(item.local.name));
      const types = statement.specifiers.filter((item) => !live.includes(item) && typed.has(item.local.name));
      if (!live.length && !types.length) { dropped.add(statement); edits.remove(statement); continue; }
      // Used only as a type. Said out loud, so no bundler follows it.
      if (!live.length) { if (statement.importKind !== 'type') edits.replace(statement.start, statement.start + 'import'.length, 'import type'); continue; }
      cut(edits, statement.specifiers.filter((item) => item.type === 'ImportSpecifier'), (item) => !live.includes(item) && !types.includes(item));
      continue;
    }
    const list = units(statement);
    const gone = list.filter((unit) => !kept.has(unit) && !inRoot(unit));
    for (const unit of gone) if (refuse && runsCode(program, unit) && !logs(statement)) refuse(unit, LOADS);
    if (gone.length === list.length) { dropped.add(statement); edits.remove(statement); } else if (gone.length) { for (const unit of gone) dropped.add(unit); cut(edits, list, (unit) => gone.includes(unit)); }
  }
  return used;
}
/** Takes items out of a comma list, and the commas that held them. */
function cut(edits, list, goes) {
  let last;
  list.forEach((item, i) => {
    if (!goes(item)) { last = item; return; }
    const next = list[i + 1];
    if (next) edits.replace(item.start, next.start, ''); else if (last) edits.replace(last.end, item.end, ''); else edits.replace(item.start, item.end, '');
  });
}
