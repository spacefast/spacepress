// Values a file works out when it loads. Node did that once per process, and PHP has no such moment. What a value
// becomes depends on what its code can reach, not on how it is written. This follows every function it can run and
// every value it reads. With only literals, JSON and other such values, it is the same on every load, so the build
// works it out. When it also needs the clock, a random number or something only PHP can run, PHP makes it once per
// request. A value that reads a variable or the clock is made per request too, and may consist only of forms that
// can't throw: a site that fails to load without a variable, or after a date, is a check. Whatever this can't follow
// stays refused.
import traversal from '@babel/traverse';
import { evaluate, isFunction, unwrap, walk } from './ast.mjs';
import { isImage, isScript } from './project.mjs';
import { declared, isType, uses } from './scope.mjs';
import { through } from './serverjs.mjs';

const traverse = traversal.default ?? traversal;
/** Everything this code may consist of. A form that isn't here isn't followed. */
const FORMS = new Set(['StringLiteral', 'NumericLiteral', 'BooleanLiteral', 'NullLiteral', 'RegExpLiteral', 'TemplateLiteral', 'TemplateElement', 'Identifier',
  'ObjectExpression', 'ObjectProperty', 'SpreadElement', 'ArrayExpression', 'UnaryExpression', 'BinaryExpression', 'LogicalExpression', 'ConditionalExpression', 'MemberExpression', 'OptionalMemberExpression',
  'CallExpression', 'OptionalCallExpression', 'NewExpression', 'ArrowFunctionExpression', 'FunctionExpression', 'FunctionDeclaration', 'ParenthesizedExpression', 'SequenceExpression', 'AssignmentExpression', 'UpdateExpression',
  'BlockStatement', 'ReturnStatement', 'IfStatement', 'ForStatement', 'ForOfStatement', 'ForInStatement', 'WhileStatement', 'DoWhileStatement', 'SwitchStatement', 'SwitchCase', 'BreakStatement', 'ContinueStatement', 'ExpressionStatement', 'EmptyStatement', 'ThrowStatement',
  'VariableDeclaration', 'VariableDeclarator', 'ObjectPattern', 'ArrayPattern', 'AssignmentPattern', 'RestElement', 'TSAsExpression', 'TSSatisfiesExpression', 'TSNonNullExpression', 'TSTypeAssertion',
  'JSXElement', 'JSXFragment', 'JSXOpeningElement', 'JSXClosingElement', 'JSXOpeningFragment', 'JSXClosingFragment', 'JSXAttribute', 'JSXSpreadAttribute', 'JSXExpressionContainer', 'JSXEmptyExpression', 'JSXText', 'JSXIdentifier', 'JSXMemberExpression']);
/** What the compiler runs in the build (`src/builtins.rs`, the evaluator's column). PHP runs the rest. */
const BUILD = new Set(['undefined', 'NaN', 'Infinity', 'Object', 'Array', 'Math', 'JSON', 'String', 'Number', 'Boolean', 'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'Set', 'Map', 'RegExp', 'Error', 'TypeError', 'RangeError']);
const BUILD_METHODS = /^(keys|values|entries|fromEntries|hasOwn|isArray|from|stringify|parse|isInteger|min|max|floor|ceil|abs|sqrt|trunc|round|sign|pow|toLowerCase|toUpperCase|trim|trimStart|trimEnd|toString|includes|startsWith|endsWith|slice|split|repeat|replace|replaceAll|map|filter|find|findIndex|some|every|flatMap|forEach|reduce|indexOf|join|concat|push|sort|toSorted|has|get)$/;
const SITE = new Set(['Date', 'Intl', 'console', 'encodeURIComponent', 'encodeURI']);
const MADE = /^(Set|Map|RegExp|Date|Array|Intl|Error|TypeError|RangeError)$/;
/** String methods that never throw, whatever text they are called on. */
const TEXT = /^(trim|trimStart|trimEnd|toLowerCase|toUpperCase|replace|replaceAll|startsWith|endsWith|includes|slice|split|concat)$/;
/** Names that lead from any value to code, or to what every object shares. */
const DEEP = /^(constructor|prototype|__proto__|call|apply|bind|caller|callee|__defineGetter__|__defineSetter__|defineProperty|defineProperties|setPrototypeOf|assign)$/;
const CHANGES = /^(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|add|delete|clear|append)$/;
/** Calls that answer with a list or object of their own. */
const FRESH = /^(map|filter|flatMap|flat|slice|concat|split|toSorted|toReversed|keys|values|entries|from|of|fromEntries)$/;

export class Loads {
  constructor(project) { this.project = project; this.files = new Map(); this.found = new Map(); }

  /** Every name in a file with its binding, places it is written to included. */
  names(file) {
    if (this.files.has(file)) return this.files.get(file);
    const { program } = this.project.module(file);
    const names = new Map();
    traverse({ type: 'File', program, comments: [], tokens: [] }, { Identifier(path) { const binding = path.scope.getBinding(path.node.name); if (binding) names.set(path.node, binding); } });
    this.files.set(file, names);
    return names;
  }

  /**
   * What becomes of a module-level value: `build` or `site` for where it can be worked out, with the variables it
   * reads in `env`, or undefined when it has to stay as it is or be refused.
   */
  of(file, unit) {
    if (!this.found.has(unit)) {
      // A value that needs itself is left alone.
      this.found.set(unit, undefined);
      this.found.set(unit, this.study(file, unit));
    }
    return this.found.get(unit);
  }

  study(file, unit) {
    const value = unit.type === 'VariableDeclarator' ? unit.init : unit.type === 'ExportDefaultDeclaration' ? unit.declaration : undefined;
    if (!value || isFunction(unwrap(value)) || /^(Class|TS)/.test(unwrap(value).type) || this.changed(file, unit)) return undefined;
    const settings = this.settings(file, value);
    if (settings) return { at: settings.env.size || settings.now ? 'site' : 'build', ...settings };
    const state = { site: false, throws: false, seen: new Set(), queue: [{ file, node: value }] };
    while (state.queue.length) {
      const item = state.queue.pop();
      if (state.seen.has(item.node)) continue;
      state.seen.add(item.node);
      if (!this.follow(item.file, item.node, state)) return undefined;
    }
    // In the build it ends the same way every time. On the site, chance could decide.
    return state.site && state.throws ? undefined : { at: state.site ? 'site' : 'build', env: new Set(), now: false };
  }

  /** The variables a value reads in `env`, and whether it reads the clock, when it consists only of forms that can't throw. */
  settings(file, root) {
    const names = this.names(file);
    const env = new Set();
    let now = false;
    const textual = (raw) => {
      const node = unwrap(raw);
      if (/^(StringLiteral|TemplateLiteral)$/.test(node?.type ?? '')) return true;
      if (node?.type === 'LogicalExpression' && node.operator !== '&&') return textual(node.right) && (this.variable(file, node.left) || textual(node.left));
      return node?.type === 'CallExpression' && node.callee.type === 'MemberExpression' && /^(trim\w*|to(Lower|Upper)Case|replace(All)?|slice|concat)$/.test(node.callee.property.name ?? '') && textual(node.callee.object);
    };
    const fits = (raw) => {
      const node = unwrap(raw);
      if (!node) return false;
      const name = this.variable(file, node);
      if (name) { if (name !== 'NODE_ENV') env.add(name); return true; }
      switch (node.type) {
        case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': case 'NullLiteral': return true;
        case 'RegExpLiteral': return true;
        // Putting an object into text runs its toString(). Every value here is one of these forms, so it has none.
        case 'TemplateLiteral': return node.expressions.every(fits);
        case 'LogicalExpression': return fits(node.left) && fits(node.right);
        case 'BinaryExpression': return /^([=!]==?|\+)$/.test(node.operator) && fits(node.left) && fits(node.right);
        case 'ConditionalExpression': return fits(node.test) && fits(node.consequent) && fits(node.alternate);
        case 'UnaryExpression': return /^(!|typeof)$/.test(node.operator) && fits(node.argument);
        case 'ObjectExpression': return node.properties.every((item) => item.type === 'ObjectProperty' && !item.computed && !DEEP.test(item.key.name ?? item.key.value) && !/^(toString|valueOf|toJSON)$/.test(item.key.name ?? item.key.value) && fits(item.value));
        case 'ArrayExpression': return node.elements.every((item) => item && fits(item));
        case 'NewExpression': if (this.clock(file, node)) now = true; return this.clock(file, node);
        case 'CallExpression': {
          if (!node.arguments.every(fits)) return false;
          const callee = unwrap(node.callee);
          if (callee.type === 'MemberExpression' && !callee.computed && (this.clock(file, node) || (this.clock(file, unwrap(callee.object)) && /^(get\w+|toISOString|toJSON|valueOf)$/.test(callee.property.name)))) { now = true; return true; }
          if (callee.type === 'Identifier') return /^(String|Number|Boolean|parseInt|parseFloat)$/.test(callee.name) && !names.has(callee);
          return callee.type === 'MemberExpression' && !callee.computed && TEXT.test(callee.property.name) && textual(callee.object) && fits(callee.object);
        }
        case 'MemberExpression': return evaluate(node, this.project.scopeAt(file, node)) !== undefined;
        case 'Identifier': {
          if (node.name === 'undefined' && !names.has(node)) return true;
          const at = names.get(node)?.scope.block.type === 'Program' ? this.origin(file, node) : undefined;
          const other = at?.unit && !at.fn ? this.of(at.file, at.unit) : undefined;
          if (!other || (other.at === 'site' && !other.env.size && !other.now)) return false;
          for (const one of other.env) env.add(one);
          now ||= other.now;
          return true;
        }
        default: return false;
      }
    };
    return fits(root) ? { env, now } : undefined;
  }
  /** The variable that `process.env.NAME` reads. */
  variable(file, raw) {
    const node = unwrap(raw);
    if (node?.type !== 'MemberExpression') return undefined;
    const on = unwrap(node.object);
    if (on.type !== 'MemberExpression' || on.computed || on.property.name !== 'env' || on.object.type !== 'Identifier' || on.object.name !== 'process' || this.names(file).has(on.object)) return undefined;
    return node.computed ? node.property.type === 'StringLiteral' ? node.property.value : undefined : node.property.name;
  }
  /** Whether this is `new Date()` or `Date.now()`. */
  clock(file, node) {
    const date = node.type === 'NewExpression' && !node.arguments.length ? node.callee : node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.property.name === 'now' ? node.callee.object : undefined;
    return date?.name === 'Date' && !this.names(file).has(date);
  }
  /** Whether code reads a variable, the clock or the request as it runs now, itself or through another value, and not in a function for later. */
  environment(file, root, seen = new Set()) {
    if (seen.has(root)) return false;
    seen.add(root);
    let found = false;
    walk(root, (node, [parent]) => {
      if (found || (isFunction(node) && node !== root) || isType(node)) return false;
      const name = this.variable(file, node);
      if (name === 'NODE_ENV') return false;
      // `process` for anything but one named variable can't be followed.
      if (name || this.clock(file, node) || (node.type === 'Identifier' && node.name === 'process' && !this.names(file).has(node) && !(/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) && !(parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed))) { found = true; return false; }
      if (node.type !== 'Identifier' || (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) || (parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand)) return undefined;
      // The request.
      const from = this.names(file).get(node)?.path.parent;
      if (from?.type === 'ImportDeclaration' && from.source.value === 'next/headers') { found = true; return false; }
      const at = this.names(file).get(node)?.scope.block.type === 'Program' ? this.origin(file, node) : undefined;
      const other = at?.unit && !at.fn ? this.of(at.file, at.unit) : undefined;
      if (other?.env.size || other?.now) found = true;
      // A function this calls runs now too.
      if (at?.fn && /CallExpression$/.test(parent?.type ?? '') && parent.callee === node && this.environment(at.file, at.fn, seen)) found = true;
      return undefined;
    });
    return found;
  }
  /** Whether any code gives this name another value. */
  changed(file, unit) {
    if (unit.type !== 'VariableDeclarator') { const name = unit.type === 'FunctionDeclaration' && unit.id?.name; return Boolean(name) && uses(this.project.module(file).program).found.some((use) => use.name === name && use.write); }
    if (unit.id.type !== 'Identifier') return true;
    return uses(this.project.module(file).program).found.some((use) => use.name === unit.id.name && use.write);
  }

  /** Checks one piece of code and queues what it leads to. False when it can't be followed. */
  follow(file, root, state) {
    const names = this.names(file);
    let fine = true;
    walk(root, (node, ancestors) => {
      if (!fine || isType(node) || /^TypeAnnotation$/.test(node.type)) return false;
      if (/^TS/.test(node.type) && !FORMS.has(node.type)) return false;
      if (node.type === 'ThrowStatement') state.throws = true;
      // Markup is made in PHP. A component in it runs when a page shows it, as in React, and not here.
      if (/^JSX(Element|Fragment)$/.test(node.type)) state.site = true;
      const [parent] = ancestors;
      const stop = () => { fine = false; return false; };
      if (!FORMS.has(node.type) || node.async || node.generator || (node.type === 'UnaryExpression' && node.operator === 'delete') || node.await) return stop();
      if (/MemberExpression$/.test(node.type) && DEEP.test(node.computed ? node.property.value ?? '' : node.property.name)) return stop();
      if (/MemberExpression$/.test(node.type) && this.variable(file, node) === 'NODE_ENV') return false;
      if (/CallExpression$|^NewExpression$/.test(node.type) && !this.call(file, node, root, state)) return stop();
      if (node.type === 'AssignmentExpression' || node.type === 'UpdateExpression') {
        const target = unwrap(node.left ?? node.argument);
        if (!(target.type === 'Identifier' ? this.inside(names.get(target), root) : /MemberExpression$/.test(target.type) && this.own(file, target.object, root))) return stop();
      }
      if (node.type === 'Identifier' && !this.name(file, node, ancestors, state)) return stop();
      return undefined;
    });
    return fine;
  }

  /** Whether a name was made by the code being followed, and not by the file. */
  inside(binding, root) { return Boolean(binding) && binding.scope.block.type !== 'Program' && binding.identifier.start >= root.start && binding.identifier.end <= root.end; }

  /** Whether a value belongs to this code alone, so that changing it changes nothing else. */
  own(file, raw, root, depth = 0) {
    const node = unwrap(raw);
    if (!node || depth > 12) return false;
    if (/^(Object|Array)Expression$/.test(node.type)) return true;
    if (node.type === 'NewExpression') return MADE.test(node.callee.name ?? '') && !this.names(file).has(node.callee);
    if (/CallExpression$/.test(node.type)) {
      const callee = unwrap(node.callee);
      return /MemberExpression$/.test(callee.type) && !callee.computed && (FRESH.test(callee.property.name) || (/^(sort|reverse|fill)$/.test(callee.property.name) && this.own(file, callee.object, root, depth + 1)));
    }
    // `groups[key].push(id)`: what is in an object of its own is its own when only such values were put there.
    if (/MemberExpression$/.test(node.type)) return node.object.type === 'Identifier' && this.own(file, node.object, root, depth + 1) && this.filled(file, node.object, root, depth + 1);
    const binding = node.type === 'Identifier' ? this.names(file).get(node) : undefined;
    if (!this.inside(binding, root)) return false;
    const start = this.given(binding);
    return Boolean(start) && this.own(file, start, root, depth + 1) && binding.constantViolations.every((path) => path.isAssignmentExpression({ operator: '=' }) && this.own(file, path.node.right, root, depth + 1));
  }
  /** What a local name starts as: its own value, or the literal a reduce() gives its first parameter. */
  given(binding) {
    if (binding.path.isVariableDeclarator()) return binding.path.node.id.type === 'Identifier' ? binding.path.node.init : undefined;
    const fn = binding.path.isIdentifier() || binding.path.isAssignmentPattern() ? binding.path.parentPath : binding.path;
    if (binding.kind !== 'param' || !isFunction(fn.node) || fn.node.params[0] !== binding.identifier) return undefined;
    const call = fn.parentPath?.node;
    return /CallExpression$/.test(call?.type ?? '') && call.arguments[0] === fn.node && call.callee.property?.name === 'reduce' && !call.callee.computed ? call.arguments[1] : undefined;
  }
  /** Whether every value put into an object of its own is written out there, or is its own too. */
  filled(file, raw, root, depth) {
    const node = unwrap(raw);
    const plain = (item) => { const value = unwrap(item); return Boolean(value) && (/Literal$/.test(value.type) || (value.type === 'ObjectExpression' ? value.properties.every((one) => one.type === 'ObjectProperty' && plain(one.value)) : value.type === 'ArrayExpression' && value.elements.every(plain))); };
    const binding = node.type === 'Identifier' ? this.names(file).get(node) : undefined;
    if (!binding || !plain(this.given(binding))) return false;
    return binding.referencePaths.every((path) => {
      let at = path;
      while (at.parentPath.isMemberExpression() && at.key === 'object') at = at.parentPath;
      const { parent } = at;
      if (at === path) return parent.type === 'ReturnStatement' || (parent.type === 'ArrowFunctionExpression' && at.key === 'body');
      return !(parent.type === 'AssignmentExpression' && at.key === 'left') || this.own(file, parent.right, root, depth + 1);
    });
  }

  call(file, node, root, state) {
    const names = this.names(file);
    const callee = unwrap(node.callee);
    if (node.type === 'NewExpression') {
      const name = callee.type === 'Identifier' && !names.has(callee) ? callee.name : callee.type === 'MemberExpression' && !callee.computed && callee.object.name === 'Intl' && !names.has(callee.object) ? 'Intl' : '';
      // The time now can only be read where nothing can throw.
      return MADE.test(name) && !this.clock(file, node);
    }
    if (isFunction(callee)) return true;
    if (callee.type === 'Identifier') return names.has(callee) || (!/^(Date|Set|Map|console)$/.test(callee.name) && (BUILD.has(callee.name) || SITE.has(callee.name)));
    // What a computed name calls can't be told.
    if (!/MemberExpression$/.test(callee.type) || callee.computed) return false;
    const { name } = callee.property;
    if (this.clock(file, node)) return false;
    if (!BUILD_METHODS.test(name)) state.site = true;
    if (!CHANGES.test(name)) return true;
    return this.own(file, callee.object, root);
  }

  name(file, node, [parent], state) {
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) return true;
    if (parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand) return true;
    const binding = this.names(file).get(node);
    if (!binding) { if (SITE.has(node.name)) state.site = true; return BUILD.has(node.name) || SITE.has(node.name); }
    if (binding.scope.block.type !== 'Program') return true;
    const at = this.origin(file, node);
    if (!at) return false;
    if (at.asset) return true;
    if (at.fn) { state.queue.push({ file: at.file, node: at.fn }); return true; }
    const other = this.of(at.file, at.unit);
    // A value from a variable or the clock takes part only in the forms settings() allows.
    if (!other || other.env.size || other.now) return false;
    if (other.at === 'site') state.site = true;
    return true;
  }
  /** Where a module-level name comes from: `{ file, unit }`, with `fn` for a function, or `{ asset }` for data and images. */
  origin(file, node) {
    const at = declared(this.project.module(file).program).get(node.name);
    if (!at || at.type) return undefined;
    const from = at.specifier ? through(this.project, file, at) : { file, local: node.name };
    if (from?.asset) return /\.json$/.test(from.asset) || isImage(from.asset) ? from : undefined;
    if (!from?.file || from.namespace || !isScript(from.file) || this.project.module(from.file).client) return undefined;
    const { program } = this.project.module(from.file);
    const unit = from.local === 'default' ? program.body.find((item) => item.type === 'ExportDefaultDeclaration') : declared(program).get(from.local)?.unit;
    const made = unit?.type === 'VariableDeclarator' ? unwrap(unit.init) : unit?.declaration ?? unit;
    if (!made || this.changed(from.file, unit)) return undefined;
    return isFunction(made) ? { file: from.file, unit, fn: made } : { file: from.file, unit };
  }
}
