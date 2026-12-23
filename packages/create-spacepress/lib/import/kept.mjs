// Values Node kept from one request to the next, such as a request counter or a used-code list. PHP starts
// fresh each time, so a limit counted in one never triggers. This follows each value made while files load
// through names, properties, arguments and return values, and finds the code that changes it later.
import traversal from '@babel/traverse';
import { isFunction, keyOf, line, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { origin, through } from './serverjs.mjs';

const traverse = traversal.default ?? traversal;
/** How close an expression is to a kept value: the value itself, or one less for each new container around it. */
const NONE = 0; const SELF = 4;
const wrap = (level) => level && Math.max(1, level - 1);
const open = (level) => level && Math.min(SELF, level + 1);
/** A copy: a new container with the same contents. */
const copy = (level) => wrap(open(level));
const keep = (level) => level;
const CHANGES = /^(push|pop|shift|unshift|splice|reverse|fill|copyWithin|set|add|delete|clear|append|set[A-Z]\w*)$/;
const GIVES = { find: open, findLast: open, at: open, get: open, pop: open, shift: open, next: keep, sort: keep, reverse: keep, fill: keep, set: keep, add: keep, filter: copy, slice: copy, splice: copy, concat: copy, flat: copy, toSorted: copy, toReversed: copy, with: copy, values: copy, entries: (level) => wrap(copy(level)) };
const CALLS_BACK = /^(map|filter|flatMap|forEach|find|findIndex|findLast|findLastIndex|some|every|sort|toSorted|reduce|reduceRight)$/;
/** Packages that keep their values in memory. Others keep them in a database or only hold a connection. */
const MEMORY = /^(?!.*(redis|upstash|valkey|memcached|dynamo|kv))(.*[-/])?(lru|cache|memoize|limit(er)?|rate|throttle|quota|memory|bottleneck|keyv|map)([-/].*)?$|lru|ratelimit|rate-limit|limiter|node-cache/i;
const READS = /^(get|has|peek|keys|values|entries|size|getTtl|on|once)$/;
const PRIMITIVE = /^(String|Number|Boolean|Null|BigInt|RegExp)Literal$|^(TemplateLiteral|BinaryExpression|UnaryExpression|UpdateExpression)$/;

const cache = new WeakMap();
/** Refuses each line of server code that changes a kept value. Runs last: any file can hand one to a shared helper. */
export function lasting(plan) {
  const { project, serverCode } = plan;
  if (!cache.has(project)) cache.set(project, new Flow(project));
  const flow = cache.get(project);
  flow.reach([...serverCode.keys()]);
  for (const [file, kept] of serverCode) for (const node of flow.changes(file)) {
    if (kept.has('all') || [...kept].some((unit) => unit.start <= node.start && unit.end >= node.end)) plan.block(`${file}:${line(project.module(file).text, node.start)}`, LASTS);
  }
}
const LASTS = 'this keeps a value between requests, such as a counter or a cache. PHP starts fresh for each request, so a limit counted here would never be reached. Keep it in a table or a WordPress transient';

class Flow {
  constructor(project) {
    this.project = project;
    this.files = new Map();
    this.level = new Map();
    this.gives = new Map();
    this.methods = new Map();
    this.loaded = new Set();
    this.foreignKeys = new Set();
  }

  /** Reads these files and everything they import. */
  reach(queue) {
    while (queue.length) {
      const name = queue.pop();
      if (this.files.has(name)) continue;
      const module = this.project.module(name);
      this.files.set(name, this.read(name, module.program));
      for (const item of module.imports) if (item.target && isScript(item.target) && !item.typeOnly) queue.push(item.target);
    }
    this.settle();
  }
  changes(file) { return this.files.get(file).nodes.filter((node) => this.changed(node)); }

  read(file, program) {
    const info = { file, program, names: new Map(), parents: new Map(), nodes: [], own: new Map() };
    traverse({ type: 'File', program, comments: [], tokens: [] }, { 'Identifier|JSXIdentifier'(path) { const binding = path.scope.getBinding(path.node.name); if (binding) info.names.set(path.node, binding); }, Program(path) { for (const [name, binding] of Object.entries(path.scope.bindings)) info.own.set(name, binding); } });
    walk(program, (node, [parent]) => {
      if (/^TS(TypeAnnotation|TypeParameter\w*|Interface\w*|TypeAlias\w*)$/.test(node.type)) return false;
      info.parents.set(node, parent);
      this.home ??= new WeakMap();
      this.home.set(node, info);
      info.nodes.push(node);
      const key = /^(ObjectProperty|ClassProperty|ClassPrivateProperty)$/.test(node.type) && isFunction(unwrap(node.value)) ? unwrap(node.value) : /^(Object|Class)(Private)?Method$/.test(node.type) ? node : node.type === 'AssignmentExpression' && isFunction(unwrap(node.right)) && node.left.type === 'MemberExpression' ? unwrap(node.right) : undefined;
      const name = key && (node.type === 'AssignmentExpression' ? propertyName(node.left) : node.key.id?.name ?? keyOf(node));
      if (name) (this.methods.get(name) ?? this.methods.set(name, []).get(name)).push(key);
      return undefined;
    });
    return info;
  }

  parent(node) { return this.home.get(node)?.parents.get(node); }
  /** The function whose body holds this node, or undefined at the top of a file. */
  inside(node) { let at = this.parent(node); while (at && !isFunction(at) && !/Method$/.test(at.type)) at = this.parent(at); return at; }
  classOf(node) { let at = this.parent(node); while (at && !/^Class(Declaration|Expression)$/.test(at.type)) { if (at.type === 'ObjectMethod' || at.type === 'FunctionDeclaration' || at.type === 'FunctionExpression') return undefined; at = this.parent(at); } return at; }

  /** What a name is: a binding, a package's value, a whole module, or a file's unnamed default export. */
  name(node) {
    const info = this.home.get(node);
    const binding = info?.names.get(node);
    if (!binding) return undefined;
    if (binding.kind !== 'module') return { binding };
    const from = through(this.project, info.file, { statement: binding.path.parent, specifier: binding.path.node });
    return this.from(from);
  }
  from(from) {
    if (!from) return undefined;
    if (from.spec) return { spec: from.spec };
    if (from.namespace) return { module: from.file };
    const there = this.files.get(from.file);
    if (!from.local || !there) return undefined;
    if (there.own.has(from.local)) return { binding: there.own.get(from.local) };
    const node = there.program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration;
    return node && { node: unwrap(node) };
  }
  member(node) {
    const object = unwrap(node.object);
    const at = object.type === 'Identifier' ? this.name(object) : undefined;
    return at?.module && propertyName(node) ? this.from(origin(this.project, at.module, propertyName(node))) : undefined;
  }
  what(raw) { const node = unwrap(raw); return node?.type === 'Identifier' ? this.name(node) : /MemberExpression$/.test(node?.type ?? '') ? this.member(node) : undefined; }
  /** The value a binding was made with. */
  made(at) { const node = at?.node ?? at?.binding?.path.node; return node?.type === 'VariableDeclarator' ? node.id.type === 'Identifier' ? unwrap(node.init) : undefined : node; }

  /** The project's own functions a call may run. */
  functions(raw, seen = new Set()) {
    const callee = unwrap(raw);
    if (!callee || seen.has(callee)) return [];
    seen.add(callee);
    if (isFunction(callee)) return [callee];
    if (callee.type === 'CallExpression') return this.functions(callee.callee, seen).flatMap((fn) => this.returned(fn)).flatMap((node) => this.functions(node, seen));
    const at = this.what(callee);
    if (at?.spec) return [];
    const made = this.made(at);
    if (made && isFunction(made)) return [made];
    if (made && /^Class/.test(made.type)) return this.constructors(made);
    if (made && at && made !== callee && /^(CallExpression|Identifier|MemberExpression|ConditionalExpression|LogicalExpression)$/.test(made.type)) return this.functions(made, seen);
    if (/MemberExpression$/.test(callee.type)) { const name = propertyName(callee); if (/^(call|apply|bind)$/.test(name ?? '')) return this.functions(callee.object, seen); return this.methods.get(name) ?? []; }
    return [];
  }
  constructors(node) { const base = node.superClass && this.made(this.what(node.superClass)); return [...node.body.body.filter((item) => item.kind === 'constructor'), ...(base && /^Class/.test(base.type) ? this.constructors(base) : [])]; }
  returned(fn) {
    if (!fn.body) return [];
    if (fn.body.type !== 'BlockStatement') return [fn.body];
    const out = [];
    walk(fn.body, (node) => { if (isFunction(node) || /Method$/.test(node.type)) return false; if (node.type === 'ReturnStatement' && node.argument) out.push(node.argument); return undefined; });
    return out;
  }

  /** Whether a value is a package's own object, which may talk to a database. */
  foreign(raw, seen = new Set()) {
    const node = unwrap(raw);
    if (!node || seen.has(node)) return false;
    seen.add(node);
    if (/^(Await|Yield)Expression$/.test(node.type)) return this.foreign(node.argument, seen);
    if (/^(ConditionalExpression)$/.test(node.type)) return this.foreign(node.consequent, seen) || this.foreign(node.alternate, seen);
    if (node.type === 'LogicalExpression') return this.foreign(node.left, seen) || this.foreign(node.right, seen);
    if (node.type === 'AssignmentExpression') return this.foreign(node.right, seen);
    if (/^(New|Call|OptionalCall)Expression$/.test(node.type)) {
      if (this.foreign(node.callee, seen)) return true;
      const own = this.functions(node.callee);
      return own.length > 0 && own.some((fn) => this.returned(fn).some((item) => this.foreign(item, seen)));
    }
    const at = this.what(node);
    if (at?.spec) return !MEMORY.test(at.spec);
    if (at) return this.foreign(this.made(at), seen);
    if (/MemberExpression$/.test(node.type)) return this.foreignKeys.has(propertyName(node)) || this.foreign(node.object, seen);
    return false;
  }

  /** How much of a kept value `raw` holds. */
  value(raw) {
    const node = unwrap(raw);
    if (!node) return NONE;
    switch (node.type) {
      case 'Identifier': {
        const at = this.name(node);
        if (!at) return /^(globalThis|global)$/.test(node.name) && !this.home.get(node)?.names.has(node) ? SELF : NONE;
        return at.binding ? this.level.get(at.binding) ?? NONE : at.module ? SELF : NONE;
      }
      case 'ThisExpression': { const own = this.classOf(node); return !own || this.loaded.has(own) ? SELF : NONE; }
      case 'MemberExpression': case 'OptionalMemberExpression': {
        const at = this.member(node);
        if (at) return at.binding ? this.level.get(at.binding) ?? NONE : NONE;
        return this.foreignKeys.has(propertyName(node)) ? NONE : open(this.value(node.object));
      }
      case 'AwaitExpression': return this.value(node.argument);
      case 'ChainExpression': return this.value(node.expression);
      case 'SequenceExpression': return this.value(node.expressions.at(-1));
      case 'AssignmentExpression': return this.value(node.right) || (node.operator === '=' ? NONE : this.value(node.left));
      case 'ConditionalExpression': return Math.max(this.value(node.consequent), this.value(node.alternate));
      case 'LogicalExpression': return Math.max(this.value(node.left), this.value(node.right));
      case 'ArrayExpression': return Math.max(NONE, ...node.elements.map((item) => !item ? NONE : item.type === 'SpreadElement' ? copy(this.value(item.argument)) : wrap(this.value(item))));
      case 'ObjectExpression': return Math.max(NONE, ...node.properties.map((item) => item.type === 'SpreadElement' ? copy(this.value(item.argument)) : item.type === 'ObjectProperty' ? wrap(this.value(item.value)) : NONE));
      case 'NewExpression': return this.functions(node.callee).length ? NONE : Math.max(NONE, ...node.arguments.map((item) => copy(this.value(item))));
      case 'CallExpression': case 'OptionalCallExpression': {
        const callee = unwrap(node.callee);
        const name = /MemberExpression$/.test(callee.type) ? propertyName(callee) : undefined;
        if (/^(Object|Array|Reflect)$/.test(callee.object?.name ?? '')) return name === 'assign' || name === 'freeze' ? this.value(node.arguments[0]) : name === 'entries' ? wrap(copy(this.value(node.arguments[0]))) : name === 'of' ? wrap(Math.max(NONE, ...node.arguments.map((item) => this.value(item)))) : name === 'from' && node.arguments[1] ? wrap(this.answer(node.arguments[1])) : /^(values|from|fromEntries)$/.test(name) ? copy(this.value(node.arguments[0])) : NONE;
        const own = this.answer(callee);
        if (name === 'map') return Math.max(own, wrap(this.answer(node.arguments[0])));
        if (/^(flatMap|reduce|reduceRight)$/.test(name ?? '')) return Math.max(own, this.answer(node.arguments[0]), this.value(node.arguments[1]));
        // `list.concat(kept)`: the new list holds both.
        if (name === 'concat') return Math.max(own, copy(this.value(callee.object)), ...node.arguments.map((item) => copy(this.value(item))));
        return Math.max(own, Object.hasOwn(GIVES, name ?? '') ? GIVES[name](this.value(callee.object)) : NONE);
      }
      default: return NONE;
    }
  }

  /** What the functions a call may run can give back. */
  answer(callee) { return Math.max(NONE, ...this.functions(callee).map((fn) => this.gives.get(fn) ?? NONE)); }

  raise(map, key, level) { if (level > (map.get(key) ?? NONE)) { map.set(key, level); this.moved = true; } }
  /** Gives a pattern's names the level of the value they come from. */
  bind(pattern, level) {
    if (!pattern || !level) return;
    if (pattern.type === 'Identifier') { const binding = this.home.get(pattern)?.names.get(pattern); if (binding) this.raise(this.level, binding, level); return; }
    if (pattern.type === 'AssignmentPattern') { this.bind(pattern.left, level); return; }
    if (pattern.type === 'TSParameterProperty') { this.bind(pattern.parameter, level); return; }
    if (pattern.type === 'RestElement') { this.bind(pattern.argument, copy(level)); return; }
    for (const item of pattern.properties ?? pattern.elements ?? []) if (item) this.bind(item.type === 'ObjectProperty' ? item.value : item, item.type === 'RestElement' ? level : open(level));
  }

  settle() {
    // Which functions and classes run while files load, and so make values that last.
    do { this.moved = false; for (const { nodes } of this.files.values()) for (const node of nodes) {
      if (!/^(Call|OptionalCall|New)Expression$/.test(node.type)) continue;
      const fn = this.inside(node);
      if (fn && !this.loaded.has(fn)) continue;
      const made = this.made(this.what(node.callee));
      const add = (item) => { if (item && !this.loaded.has(item)) { this.loaded.add(item); this.moved = true; if (/^Class/.test(item.type)) add(this.made(this.what(item.superClass))); } };
      if (node.type === 'NewExpression' && /^Class/.test(made?.type ?? '')) add(made);
      for (const own of this.functions(node.callee)) add(own);
    } } while (this.moved);
    for (const { nodes } of this.files.values()) for (const node of nodes) {
      const key = node.type === 'AssignmentExpression' && node.left.type === 'MemberExpression' ? propertyName(node.left) : /^(Object|Class|ClassPrivate)Property$/.test(node.type) && node.value ? keyOf(node) ?? node.key.id?.name : undefined;
      if (key && this.foreign(node.right ?? node.value)) this.foreignKeys.add(key);
    }
    for (const { nodes } of this.files.values()) for (const node of nodes) this.root(node);
    do { this.moved = false; for (const { nodes } of this.files.values()) for (const node of nodes) this.pass(node); } while (this.moved);
  }

  /** A value made while files load, under the name it is given. */
  root(node) {
    if (node.type === 'VariableDeclarator') {
      const fn = this.inside(node);
      if (fn && !this.loaded.has(fn)) return;
      const init = unwrap(node.init);
      if (init && (PRIMITIVE.test(init.type) || isFunction(init) || this.foreign(init))) return;
      this.bind(node.id, SELF);
    } else if (/^(Function|Class)Declaration$/.test(node.type) && node.id && !this.inside(node)) this.bind(node.id, SELF);
    else if (this.loaded.has(node)) for (const param of node.params ?? []) if (param.type !== 'Identifier') this.bind(param, wrap(SELF));
  }

  /** One step of a kept value: into a name, an argument, a property or a function's answer. */
  pass(node) {
    if (node.type === 'VariableDeclarator' && node.init) this.bind(node.id, this.value(node.init));
    else if (node.type === 'AssignmentExpression') {
      const level = this.value(node.right);
      if (/^(Identifier|ObjectPattern|ArrayPattern)$/.test(node.left.type)) this.bind(node.left, level);
      else if (level) { let at = unwrap(node.left); while (/MemberExpression$/.test(at.type)) at = unwrap(at.object); this.bind(at.type === 'Identifier' ? at : undefined, wrap(level)); }
    } else if (node.type === 'ForOfStatement' && this.value(node.right)) this.bind(node.left.type === 'VariableDeclaration' ? node.left.declarations[0].id : node.left, open(this.value(node.right)));
    else if (/^(Call|OptionalCall|New)Expression$/.test(node.type)) {
      const callee = unwrap(node.callee);
      const name = /MemberExpression$/.test(callee.type) ? propertyName(callee) : undefined;
      for (const fn of this.functions(callee)) node.arguments.forEach((item, i) => { const param = fn.params[i]; if (param) this.bind(param, this.value(item)); });
      if (CALLS_BACK.test(name ?? '') && this.value(callee.object)) for (const fn of this.functions(node.arguments[0])) {
        const [first, second] = fn.params;
        const item = open(this.value(callee.object));
        if (/^reduce/.test(name)) { this.bind(first, node.arguments[1] ? this.value(node.arguments[1]) : item); this.bind(second, item); } else for (const param of name === 'sort' || name === 'toSorted' ? fn.params : [first]) this.bind(param, item);
        if (!/^(reduce|sort|toSorted)/.test(name)) this.bind(fn.params[2], this.value(callee.object));
      }
      if (callee.type === 'MemberExpression' && callee.object.name === 'Array' && name === 'from' && this.value(node.arguments[0])) for (const fn of this.functions(node.arguments[1])) this.bind(fn.params[0], open(this.value(node.arguments[0])));
    } else if (isFunction(node) || /Method$/.test(node.type)) for (const item of this.returned(node)) { const level = this.value(item); if (level > (this.gives.get(node) ?? NONE)) { this.gives.set(node, level); this.moved = true; } }
  }

  /** Whether this node changes a kept value once the site answers requests. */
  changed(node) {
    const fn = this.inside(node);
    if (!fn) return false;
    if (/^(Call|OptionalCall)Expression$/.test(node.type)) {
      const callee = unwrap(node.callee);
      if (!/MemberExpression$/.test(callee.type)) return this.escapes(node);
      const name = propertyName(callee);
      if (/^(Object|Reflect)$/.test(callee.object.name ?? '') && /^(assign|define\w+|set\w*|deleteProperty)$/.test(name ?? '')) return this.value(node.arguments[0]) === SELF && this.later(node.arguments[0], fn);
      if (this.value(callee.object) !== SELF || this.foreign(callee.object)) return this.escapes(node);
      const memory = this.memory(callee.object);
      return ((memory ? !READS.test(name ?? '') : !name || CHANGES.test(name)) && !(this.methods.has(name) && this.functions(callee).length && !this.plain(callee.object)) && this.later(callee.object, fn)) || this.escapes(node);
    }
    const target = node.type === 'AssignmentExpression' ? node.left : node.type === 'UpdateExpression' || (node.type === 'UnaryExpression' && node.operator === 'delete') ? node.argument : /^For(Of|In)Statement$/.test(node.type) && node.left.type !== 'VariableDeclaration' ? node.left : undefined;
    if (!target) return false;
    return targets(target).some((item) => {
      const at = unwrap(item);
      if (at.type === 'Identifier') { const binding = this.name(at)?.binding; return Boolean(binding) && this.lasts(binding, fn) && !this.fills(node, at); }
      return this.value(at.object) === SELF && !this.foreign(at.object) && this.later(at.object, fn) && !this.fills(node, at);
    });
  }

  /** A kept Map, Set or empty list handed to a package, which may write to it. */
  escapes(node) {
    if (!this.what(node.callee)?.spec) return false;
    return node.arguments.some((item) => { const made = this.made(this.what(item)); return this.value(item) === SELF && made && ((made.type === 'NewExpression' && /^(Map|Set)$/.test(made.callee.name ?? '')) || (/^(Array|Object)Expression$/.test(made.type) && !(made.elements ?? made.properties).length)); });
  }
  memory(raw) { const made = this.made(this.what(raw)); const spec = made && /^(New|Call)Expression$/.test(made.type) && this.what(made.callee)?.spec; return Boolean(spec) && MEMORY.test(spec); }
  /** Whether a value is a built-in list, map or object, whose `set` isn't one the project wrote. */
  plain(raw) { const made = this.made(this.what(raw)); return !made || made.type === 'ArrayExpression' || (made.type === 'NewExpression' && !this.functions(made.callee).length && !/^Class/.test(this.made(this.what(made.callee))?.type ?? '')); }

  /** Whether a name outlives the function that changes it. */
  lasts(binding, fn) {
    if (binding.kind === 'module') return false;
    const home = binding.scope.path.node;
    if (home.type === 'Program') return true;
    let owner = isFunction(home) || /Method$/.test(home.type) ? home : this.inside(home);
    if (!owner) return true;
    return owner !== fn && this.loaded.has(owner);
  }
  /** The same for a value: a function that runs while files load may fill what it has just made. */
  later(raw, fn) {
    let at = unwrap(raw);
    while (/MemberExpression$/.test(at.type)) at = unwrap(at.object);
    if (at.type === 'ThisExpression') return fn.kind !== 'constructor' && !(fn.type === 'ArrowFunctionExpression' && this.inside(fn)?.kind === 'constructor' && this.runsNow(fn));
    const binding = at.type === 'Identifier' ? this.name(at)?.binding : undefined;
    return !binding || this.inside(binding.path.node) !== fn || !this.loaded.has(fn) || binding.kind === 'param';
  }
  runsNow(fn) { const parent = this.parent(fn); return parent?.type === 'CallExpression' && parent.arguments.includes(fn) && CALLS_BACK.test(propertyName(unwrap(parent.callee)) ?? ''); }

  /** `client ??= make()` and `if (!client) client = make()`: a value made once, which PHP makes per request. */
  fills(node, target) {
    if (node.type !== 'AssignmentExpression') return false;
    const right = unwrap(node.right);
    const text = this.text(target);
    const names = (part) => { let found = false; walk(part, (item) => { if (item.type === target.type && this.text(item) === text) found = true; }); return found; };
    const keyed = /MemberExpression$/.test(target.type) && target.computed && target.property.type !== 'StringLiteral';
    // `cached = null` after a failed connection: back to empty, when every other write only fills it.
    if (right.type === 'NullLiteral' || (right.type === 'Identifier' && right.name === 'undefined')) {
      const writes = this.home.get(node).nodes.filter((item) => item !== node && item.type === 'AssignmentExpression' && this.text(item.left) === text && this.inside(item) && unwrap(item.right).type !== 'NullLiteral');
      return !keyed && writes.length > 0 && writes.every((item) => this.fills(item, unwrap(item.left)));
    }
    const inner = right.type === 'AwaitExpression' ? unwrap(right.argument) : right;
    // `used = true` and `seenAt = Date.now()` are marks, not values made once.
    const makes = /^(New|Call)Expression$/.test(inner.type) ? !/^(Date|Math|performance|crypto|String|Number|Boolean)$/.test(inner.callee.name ?? unwrap(inner.callee).object?.name ?? '') : !keyed && /^(Array|Object|Identifier|Member|Logical|Conditional)Expression$|^Identifier$/.test(inner.type);
    if (!makes) return false;
    if (/^(\?\?|\|\|)=$/.test(node.operator)) return true;
    if (node.operator !== '=') return false;
    if (names(node.right)) return false;
    // `if (conn) return conn;` earlier in the function: what follows runs only while it is empty.
    const early = (list, at) => list.slice(0, list.indexOf(at)).some((item) => { const back = item.type === 'IfStatement' && !item.alternate && (item.consequent.type === 'BlockStatement' ? item.consequent.body.length === 1 && item.consequent.body[0] : item.consequent); return back && back.type === 'ReturnStatement' && back.argument && this.text(unwrap(item.test)) === text && this.text(unwrap(back.argument)) === text; });
    for (let at = this.parent(node), from = node; at && !isFunction(at) && !/Method$/.test(at.type); from = at, at = this.parent(at)) if ((at.type === 'BlockStatement' && early(at.body, from)) || (at.type === 'IfStatement' && at.consequent === from && names(at.test)) || (at.type === 'LogicalExpression' && at.right === from && names(at.left))) return true;
    return false;
  }
  text(node) { return this.project.module(this.home.get(node)?.file).text.slice(node.start, node.end).replace(/\s/g, ''); }
}

const propertyName = (node) => node.property?.type === 'PrivateName' ? node.property.id.name : !node.computed ? node.property?.name : node.property.type === 'StringLiteral' ? node.property.value : undefined;
const targets = (node) => {
  if (node.type === 'ObjectPattern') return node.properties.flatMap((item) => targets(item.type === 'RestElement' ? item.argument : item.value));
  if (node.type === 'ArrayPattern') return node.elements.flatMap((item) => item ? targets(item) : []);
  if (node.type === 'AssignmentPattern') return targets(node.left);
  return node.type === 'RestElement' ? targets(node.argument) : [node];
};
