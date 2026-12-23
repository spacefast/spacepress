// What an expression is worth in every browser. Next.js's build works this out and cuts the branches only a
// server takes. SpacePress's bundler cuts them when the test is `typeof window` itself, so a test that asks
// through a function, an object or another file gets `typeof window` written into it. A branch that is the
// only user of an import is cut from the source, because a bundler keeps what that import runs when it loads.
import traversal from '@babel/traverse';
import { Edits, effects, isFunction, keyOf, parseModule, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { liveNames, uses } from './scope.mjs';
import { atLoad, origin, through } from './serverjs.mjs';

const traverse = traversal.default ?? traversal;
const HINT = /import\.meta\.env\.SSR|typeof\s*\(?\s*(globalThis\s*\??\.\s*)?(window|document|self|navigator|location|localStorage)\b|process\s*\??\.\s*browser|NEXT_RUNTIME|["'`](window|document)["'`]\s+in\b/;
const THERE = /^(window|document|self|navigator|location|localStorage)$/;
const OPERATORS = {
  '==': (a, b) => a == b, '===': (a, b) => a === b, '!=': (a, b) => a != b, '!==': (a, b) => a !== b,
  '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b, '+': (a, b) => a + b,
};
const MAX = 40;

/** Values are { value }, { object }, { fn } or { module }, each with the file it sits in, or undefined. */
export class Constants {
  constructor(project) { this.project = project; this.files = new Map(); this.busy = new Set(); }

  names(file) {
    if (this.files.has(file)) return this.files.get(file);
    const { program } = this.project.module(file);
    const names = new Map();
    const own = new Map();
    const changed = new Set();
    const passed = new Set();
    traverse({ type: 'File', program, comments: [], tokens: [] }, {
      Program(path) { for (const [name, binding] of Object.entries(path.scope.bindings)) own.set(name, binding); },
      Identifier(path) {
        const binding = path.isReferencedIdentifier() && path.scope.getBinding(path.node.name);
        if (!binding) return;
        names.set(path.node, binding);
        // `env.server = true` later on, or an object handed to a function, leaves nothing certain.
        const over = path.findParent((item) => !/MemberExpression$/.test(item.type));
        const last = over && path.find((item) => item.parentPath === over);
        if (last !== path && ((over.isAssignmentExpression() && last.key === 'left') || over.isUpdateExpression() || over.isUnaryExpression({ operator: 'delete' }))) changed.add(binding);
        if (/^(Call|New)Expression$/.test(path.parent.type) && path.listKey === 'arguments') passed.add(binding);
      },
    });
    const info = { program, names, own, changed, passed };
    this.files.set(file, info);
    return info;
  }

  of(file, raw, depth = 0) {
    const node = unwrap(raw);
    if (!node || depth > MAX || this.busy.has(node)) return undefined;
    this.busy.add(node);
    try { return this.read(file, node, depth + 1); } finally { this.busy.delete(node); }
  }
  plain(file, node, depth) { const found = this.of(file, node, depth); return found && 'value' in found ? found : undefined; }

  read(file, node, depth) {
    const plain = (item) => this.plain(file, item, depth);
    const truthy = (found) => found && ('value' in found ? Boolean(found.value) : true);
    const free = (name) => !this.names(file).names.has(name);
    switch (node.type) {
      case 'BooleanLiteral': case 'StringLiteral': case 'NumericLiteral': return { value: node.value };
      case 'NullLiteral': return { value: null };
      case 'TemplateLiteral': { const parts = node.expressions.map(plain); return parts.every(Boolean) ? { value: node.quasis.map((part, i) => part.value.cooked + (i < parts.length ? parts[i].value : '')).join('') } : undefined; }
      case 'ObjectExpression': return { object: node, file };
      case 'ArrowFunctionExpression': case 'FunctionExpression': case 'FunctionDeclaration': case 'ObjectMethod': case 'ClassMethod': return { fn: node, file };
      case 'ClassDeclaration': case 'ClassExpression': return { object: node, file };
      case 'SequenceExpression': return undefined;
      case 'UnaryExpression': {
        if (node.operator === 'typeof') {
          const inner = unwrap(node.argument);
          const name = inner.type === 'Identifier' && free(inner) ? inner.name : /MemberExpression$/.test(inner.type) && inner.object.name === 'globalThis' && free(inner.object) ? inner.property.name : '';
          return THERE.test(name) ? { value: 'object' } : undefined;
        }
        if (node.operator !== '!') return undefined;
        const found = this.of(file, node.argument, depth);
        return found && { value: !truthy(found) };
      }
      case 'BinaryExpression': {
        if (node.operator === 'in') { const name = plain(node.left)?.value; const on = unwrap(node.right); return THERE.test(name) && /^(globalThis|window|self|global)$/.test(on.name ?? '') && free(on) ? { value: true } : undefined; }
        const [left, right] = [plain(node.left), plain(node.right)];
        return left && right && OPERATORS[node.operator] ? { value: OPERATORS[node.operator](left.value, right.value) } : undefined;
      }
      case 'LogicalExpression': {
        const left = this.of(file, node.left, depth);
        // `x && isServer` is false in a test whatever x is. As a value it isn't known.
        if (!left) return undefined;
        const takes = node.operator === '&&' ? truthy(left) : node.operator === '||' ? !truthy(left) : 'value' in left && (left.value === null || left.value === undefined);
        return takes ? this.of(file, node.right, depth) : left;
      }
      case 'ConditionalExpression': { const test = this.of(file, node.test, depth); return test && this.of(file, truthy(test) ? node.consequent : node.alternate, depth); }
      case 'Identifier': return node.name === 'undefined' && free(node) ? { value: undefined } : this.binding(file, this.names(file).names.get(node), depth);
      case 'MemberExpression': case 'OptionalMemberExpression': {
        const name = node.computed ? plain(node.property)?.value : node.property.name ?? undefined;
        if (typeof name !== 'string') return undefined;
        const on = unwrap(node.object);
        if (on.name === 'process' && free(on) && name === 'browser') return { value: true };
        if (name === 'SSR' && this.text(file, on) === 'import.meta.env') return { value: false };
        if (name === 'NEXT_RUNTIME' && /^process\??\.env$/.test(this.text(file, on))) return { value: '' };
        return this.member(this.of(file, on, depth), name, depth);
      }
      case 'CallExpression': case 'OptionalCallExpression': {
        const callee = unwrap(node.callee);
        if (/^(Boolean|String)$/.test(callee.name ?? '') && free(callee) && node.arguments.length === 1) { const found = this.of(file, node.arguments[0], depth); return !found ? undefined : callee.name === 'Boolean' ? { value: truthy(found) } : 'value' in found ? { value: String(found.value) } : undefined; }
        const found = this.of(file, callee, depth);
        return found?.fn && !found.fn.async && !found.fn.generator ? this.run(found.file, found.fn, depth) : undefined;
      }
      default: return undefined;
    }
  }
  text(file, node) { return this.project.module(file).text.slice(node.start, node.end).replace(/\s/g, ''); }

  binding(file, binding, depth) {
    if (!binding) return undefined;
    if (binding.kind === 'module') {
      const from = through(this.project, file, { statement: binding.path.parent, specifier: binding.path.node });
      return from && this.exported(from, depth);
    }
    if (!binding.constant || this.names(file).changed.has(binding)) return undefined;
    const { node } = binding.path;
    if (/^(Function|Class)Declaration$/.test(node.type)) return this.of(file, node, depth);
    if (node.type !== 'VariableDeclarator' || !node.init) return undefined;
    // Only an object can be changed by a function that is given it.
    if (node.id.type === 'Identifier') { const found = this.of(file, node.init, depth); return found?.object && this.names(file).passed.has(binding) ? undefined : found; }
    // `const { isServer } = env`
    const item = node.id.type === 'ObjectPattern' && node.id.properties.find((one) => one.type === 'ObjectProperty' && unwrap(one.value) === binding.identifier);
    return item && keyOf(item) ? this.member(this.of(file, node.init, depth), keyOf(item), depth) : undefined;
  }
  exported(from, depth) {
    if (from.namespace) return { module: from.file };
    if (!from.file || !from.local || !isScript(from.file)) return undefined;
    const { own, program } = this.names(from.file);
    if (own.has(from.local)) return this.binding(from.file, own.get(from.local), depth);
    const main = program.body.find((item) => item.type === 'ExportDefaultDeclaration');
    return main && this.of(from.file, main.declaration, depth);
  }
  member(on, name, depth) {
    if (on?.module) { const from = origin(this.project, on.module, name); return from && this.exported(from, depth); }
    if (!on?.object) return undefined;
    const list = on.object.type === 'ObjectExpression' ? on.object.properties : on.object.body.body.filter((item) => item.static);
    // A spread or a computed key could hold this name too.
    if (list.some((item) => item.type === 'SpreadElement' || item.computed)) return undefined;
    const item = list.findLast((one) => keyOf(one) === name);
    if (!item || item.kind === 'set') return undefined;
    if (item.kind === 'get') return this.run(on.file, item, depth);
    return this.of(on.file, /Method$/.test(item.type) ? item : item.value, depth);
  }

  /** What a function always returns, when all it does is return it. */
  run(file, fn, depth) {
    if (fn.body.type !== 'BlockStatement') return this.of(file, fn.body, depth);
    const steps = (list) => {
      for (const item of list) {
        if (item.type === 'ReturnStatement') return this.of(file, item.argument, depth) ?? 'unknown';
        if (item.type === 'VariableDeclaration') { if (item.declarations.some((one) => one.init && !this.of(file, one.init, depth))) return 'unknown'; continue; }
        if (item.type !== 'IfStatement') return 'unknown';
        const test = this.of(file, item.test, depth);
        if (!test) return 'unknown';
        const next = 'value' in test ? test.value ? item.consequent : item.alternate : item.consequent;
        const found = next && steps(next.type === 'BlockStatement' ? next.body : [next]);
        if (found) return found;
      }
      return undefined;
    };
    const found = steps(fn.body.body);
    return found === 'unknown' ? undefined : found ?? { value: undefined };
  }

  /** Whether a test comes out one way in a browser, and only because it is a browser. */
  answer(file, node) {
    const found = this.of(file, node);
    if (found) return this.asks(file, node) ? 'value' in found ? Boolean(found.value) : true : undefined;
    const part = unwrap(node);
    if (part?.type === 'UnaryExpression' && part.operator === '!') { const inner = this.answer(file, part.argument); return inner === undefined ? undefined : !inner; }
    if (part?.type !== 'LogicalExpression' || part.operator === '??') return undefined;
    const stop = part.operator === '||';
    return [part.left, part.right].some((side) => this.answer(file, side) === stop) ? stop : undefined;
  }
  /** Whether a value depends on asking where it runs. A plain `const DEBUG = false` stays as written. */
  asks(file, root, seen = new Set()) {
    let found = false;
    walk(root, (node) => {
      if (found) return false;
      if (HINT.test(this.project.module(file).text.slice(node.start, node.end))) { found = true; return false; }
      if (node.type !== 'Identifier') return undefined;
      const binding = this.names(file).names.get(node);
      if (!binding || seen.has(binding)) return undefined;
      seen.add(binding);
      if (binding.kind !== 'module') { if (!/^Program$/.test(binding.path.node.type)) found = this.asks(file, binding.path.node, seen); return undefined; }
      const from = through(this.project, file, { statement: binding.path.parent, specifier: binding.path.node });
      if (from?.file) found = HINT.test(this.project.module(from.file).text) || this.project.module(from.file).imports.some((item) => item.target && isScript(item.target) && HINT.test(this.project.module(item.target).text));
      return undefined;
    });
    return found;
  }
}

/** The file's text without the branches only a server takes, or as it was. */
export function withoutServerBranches(project, file) {
  const { text, program, imports } = project.module(file);
  const near = (name, seen = new Set()) => { if (seen.has(name)) return false; seen.add(name); const own = project.module(name); return HINT.test(own.text) || own.imports.some((item) => item.target && isScript(item.target) && !item.typeOnly && near(item.target, seen)); };
  if (!HINT.test(text) && !imports.some((item) => item.target && isScript(item.target) && !item.typeOnly && near(item.target))) return text;
  project.constants ??= new Constants(project);
  const { constants } = project;
  const edits = new Edits(text);
  walk(program, (node) => {
    if (node.type === 'IfStatement' || node.type === 'ConditionalExpression') {
      const value = constants.answer(file, node.test);
      if (value === undefined) return undefined;
      const [stays, goes] = value ? [node.consequent, node.alternate] : [node.alternate, node.consequent];
      edits.replace(node.test.start, node.test.end, String(value));
      if (node.type === 'ConditionalExpression') { edits.replace(goes.start, goes.end, 'undefined'); return undefined; }
      if (goes) edits.replace(goes.start, goes.end, '{}');
      return stays ? undefined : false;
    }
    if (node.type === 'WhileStatement' && constants.answer(file, node.test) === false) { edits.replace(node.start, node.end, '{}'); return false; }
    if (node.type === 'SwitchStatement') {
      const found = constants.plain(file, node.discriminant, 0);
      const cases = node.cases.map((item) => item.test ? constants.plain(file, item.test, 0) : undefined);
      if (!found || !constants.asks(file, node.discriminant) || node.cases.some((item, i) => item.test && !cases[i])) return undefined;
      const from = [cases.findIndex((one) => one && one.value === found.value), node.cases.findIndex((item) => !item.test)].find((at) => at >= 0) ?? node.cases.length;
      const stops = (item) => { const last = item.consequent.at(-1); const end = last?.type === 'BlockStatement' ? last.body.at(-1) : last; return /^(Break|Return|Throw|Continue)Statement$/.test(end?.type ?? ''); };
      const until = node.cases.findIndex((item, i) => i >= from && stops(item));
      node.cases.forEach((item, i) => { if ((i < from || (until >= 0 && i > until)) && item.consequent.length) edits.replace(item.consequent[0].start, item.consequent.at(-1).end, 'break;'); });
      return undefined;
    }
    if (node.type === 'LogicalExpression' && node.operator !== '??') { const value = constants.answer(file, node.left); if (value !== undefined && (node.operator === '&&') !== value) { edits.replace(node.start, node.end, `(${value})`); return false; } }
    return undefined;
  });
  if (!edits.list.length) return text;
  // The build also renders this file to HTML, as a server would, so the test keeps its answer there.
  const kept = new Edits(text);
  const ask = (root) => walk(root, (node, [parent]) => {
    if (isFunction(node) || (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) || (parent?.type === 'ObjectProperty' && parent.key === node)) return false;
    if (!/^(Identifier|(Optional)?(Member|Call)Expression|(Unary|Binary|Logical|Conditional)Expression|TemplateLiteral)$/.test(node.type)) return undefined;
    const found = constants.of(file, node);
    if (!found || !constants.asks(file, node)) return undefined;
    // The bundler reads these two as they are.
    if (/^!?\(?(typeofwindow[!=]==?["'`]\w+["'`]|["'`]\w+["'`][!=]==?typeofwindow|process\.browser)\)?$/.test(constants.text(file, node))) return false;
    kept.replace(node.start, node.end, `(typeof window === "undefined" ? (${text.slice(node.start, node.end)}) : ${'value' in found ? found.value === undefined ? 'undefined' : JSON.stringify(found.value) : 'true'})`);
    return false;
  });
  walk(program, (node) => { const test = /^(If|While|DoWhile|For)Statement$|^ConditionalExpression$/.test(node.type) ? node.test : node.type === 'LogicalExpression' ? node.left : node.type === 'SwitchStatement' ? node.discriminant : undefined; if (test) ask(test); return test && /^Logical/.test(node.type) && kept.list.at(-1)?.start === node.start && kept.list.at(-1).end === node.end ? false : undefined; });
  // Imports that only the cut code used go with it.
  const cut = edits.render();
  const rest = parseModule(cut, file);
  const [before, after] = [liveNames(program), liveNames(rest)];
  const last = new Edits(cut);
  const drawn = (name) => uses(program).found.every((use) => use.name !== name || use.type || use.node.type === 'JSXIdentifier');
  const alone = rest.body.filter((node) => node.type === 'ImportDeclaration' && node.specifiers.some((item) => before.has(item.local.name) && !after.has(item.local.name)));
  // A placeholder a server draws belongs in the HTML. The bundler leaves its file out when loading it does nothing.
  if (alone.every((node) => node.specifiers.every((item) => after.has(item.local.name) || drawn(item.local.name)) && quiet(project, imports.find((item) => item.node?.type === 'ImportDeclaration' && item.source === node.source.value)))) return kept.render();
  for (const node of rest.body) if (node.type === 'ImportDeclaration' && node.specifiers.length) {
    const gone = node.specifiers.filter((item) => before.has(item.local.name) && !after.has(item.local.name));
    if (gone.length === node.specifiers.length) last.remove(node);
    else for (const item of gone) if (item.type === 'ImportSpecifier') last.replace(item.start, item.end + (/^\s*,/.exec(cut.slice(item.end))?.[0].length ?? 0), '');
  }
  return last.render();
}

/** Whether loading an import does nothing, in all the files it reaches, and none of it is for servers only. */
function quiet(project, item, seen = new Set()) {
  if (!item) return false;
  if (item.typeOnly) return true;
  if (!item.target) return /^(react|react-dom|next\/(link|image))$/.test(item.source);
  if (!isScript(item.target)) return true;
  if (seen.has(item.target)) return true;
  seen.add(item.target);
  const { program, text, imports, action } = project.module(item.target);
  return !action && !/\bprocess\b|import\.meta\.env/.test(text) && !atLoad(program).length && !effects(program).length && imports.every((next) => !next.dynamic && quiet(project, next, seen));
}

/** Whether a file asks where it runs, itself or through a helper. */
export const asksWhere = (project, file) => HINT.test(project.module(file).text) || withoutServerBranches(project, file) !== project.module(file).text;
