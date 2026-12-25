// SpacePress protects pages with access rules, not with code in a layout. So a layout is accepted only
// when it plainly always shows its children, and nothing it runs can redirect, throw, or call a
// package that might.
import { isFunction, keyOf, references, shadowed, tagName, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { bound, isType, uses } from './scope.mjs';

// Reading a request does nothing by itself: a layout that could act on it, by a redirect, an error or by leaving its
// children out, is refused for that.
const QUIET = /^(react|next\/headers|clsx|classnames|tailwind-merge|class-variance-authority|next\/font\/\w+|geist\/font.*|(node:)?(path|url|util))$/;
const QUIET_NAMES = /^(use[A-Z]\w*|create(FileRoute|RootRoute|RootRouteWithContext|ServerFn)|Link|Outlet|HeadContent|Scripts|ScrollRestoration)$/;
const nameOf = (statement) => (statement.declaration ?? statement).id?.name;
const declares = (statement, name) => nameOf(statement) === name || (statement.declaration ?? statement).declarations?.some((part) => references(part.id).has(name));

/** Where `name` exported by `file` is written: [{ file, node }]. The whole file when that isn't plain. */
function exported(project, file, name, seen = new Set()) {
  const key = `${file}#${name}`;
  if (seen.has(key)) return [];
  seen.add(key);
  const { program, imports } = project.module(file);
  const whole = () => [{ file, node: program }, ...imports.filter((item) => item.target && isScript(item.target) && !item.typeOnly).flatMap((item) => exported(project, item.target, '*', seen))];
  if (name === '*') return whole();
  for (const statement of program.body) {
    if (name === 'default' && statement.type === 'ExportDefaultDeclaration') return [{ file, node: statement }];
    if (statement.type !== 'ExportNamedDeclaration') continue;
    if (statement.declaration && declares(statement, name)) return [{ file, node: statement }];
    const found = statement.specifiers.find((part) => (part.exported.name ?? part.exported.value) === name);
    if (!found) continue;
    if (!statement.source) return [{ file, node: found.local }];
    const target = project.resolve(file, statement.source.value);
    return target && isScript(target) ? exported(project, target, found.local.name, seen) : [{ file, node: null }];
  }
  return whole();
}

/** Every piece of project code `nodes` can run on the server. `null` stands for unreadable code. */
function* reached(project, file, nodes) {
  const queue = nodes.map((node) => ({ file, node }));
  const seen = new Set();
  const push = (item) => { if (!seen.has(item.node)) { seen.add(item.node); queue.push(item); } };
  while (queue.length) {
    const item = queue.pop();
    yield item;
    if (!item.node) continue;
    const { program, imports } = project.module(item.file);
    for (const name of references(item.node)) {
      for (const statement of program.body) if (!/^Import/.test(statement.type) && declares(statement, name)) push({ file: item.file, node: statement });
      for (const { node, target, typeOnly } of imports) {
        const part = node?.type === 'ImportDeclaration' && !typeOnly && target && isScript(target) ? node.specifiers.find((one) => one.local.name === name && one.importKind !== 'type') : undefined;
        if (!part || project.module(target).client) continue;
        for (const found of exported(project, target, part.type === 'ImportDefaultSpecifier' ? 'default' : part.type === 'ImportNamespaceSpecifier' ? '*' : part.imported.name ?? part.imported.value)) push(found);
      }
    }
  }
}

/** `runs`: code that runs with the layout. `views`: components that must show their children. */
export function layoutGuard(plan, file, runs, views) {
  const { project } = plan;
  const refuse = (what) => plan.block(file, `${what}, so it may protect the pages below it. SpacePress protects pages with access rules: use \`export const access\` in the layout, or put the check in each page`);
  const code = [...reached(project, file, [...runs, ...views.filter((view) => !view.from)]), ...views.flatMap((view) => view.from ? [...reached(project, view.from.file, exported(project, view.from.file, view.from.name).map((item) => item.node))] : [])];
  const asked = requestValues(project, code);
  for (const { file: from, node: root } of code) {
    if (!root) { refuse('this layout uses code from a package that the importer can\'t read'); continue; }
    const outside = new Map(project.module(from).imports.flatMap((item) => item.target || item.typeOnly || item.node?.type !== 'ImportDeclaration' ? [] : item.node.specifiers.filter((part) => part.importKind !== 'type' && !QUIET.test(item.source) && !QUIET_NAMES.test(part.imported?.name ?? '')).map((part) => [part.local.name, item.source])));
    walk(root, (node, above) => {
      const [parent] = above;
      if (/^TS(Type|Interface)/.test(node.type)) return false;
      if (node.type === 'ThrowStatement') refuse('this layout can throw an error');
      if (node.generator || (/^(For|While|DoWhile)/.test(node.type) && !ends(node))) refuse('this layout has a loop that may not end (`for (const item of list)` always does)');
      const why = fails(node, above, asked.get(from));
      if (why) refuse(why);
      if (node.type !== 'Identifier' || /^(Import|Export)/.test(parent?.type ?? '')) return;
      if ((parent?.type === 'MemberExpression' && parent.property === node && !parent.computed) || (parent?.type === 'ObjectProperty' && parent.key === node && !parent.shorthand)) return;
      if (outside.has(node.name)) refuse(`this layout uses ${node.name} from ${outside.get(node.name)}`);
      if (node.name === 'process' && /^(exit|abort|kill)$/.test(parent?.property?.name ?? '')) refuse('this layout can stop the request');
    });
  }
  for (const view of views) {
    const fn = view.from ? component(project, view.from.file, exported(project, view.from.file, view.from.name)[0]?.node?.declaration ?? view) : component(project, file, view);
    if (!fn || !shows(plan, fn.file, fn.node)) refuse('the importer can\'t see that this layout always shows its children');
  }
}

/** `list` in `list.items[0]`. */
const owner = (raw) => { const node = unwrap(raw); return /MemberExpression$/.test(node?.type ?? '') ? owner(node.object) : node?.name; };
/** Whether a loop runs over a list that it doesn't make longer, or counts to a limit. */
function ends(loop) {
  if (/^(While|DoWhile)/.test(loop.type)) return false;
  // By a method of its own, or in a function that gets the whole list.
  const grows = (name) => { let found = false; walk(loop.body, (node) => { if (/CallExpression$/.test(node.type) && ((owner(node.callee.object) === name && /^(push|unshift|splice|add|set)$/.test(node.callee.property?.name ?? '')) || (node.callee.type === 'Identifier' && node.arguments.some((item) => owner(item) === name)))) found = true; }); return found; };
  if (loop.type !== 'ForStatement') return ![...references(loop.right)].some(grows);
  const { test, update } = loop;
  const counter = update?.argument?.name ?? (update?.left?.name && update.right.type === 'NumericLiteral' && update.right.value > 0 ? update.left.name : undefined);
  if (!counter || !loop.init || !bound(loop.init.declarations?.[0]).has(counter) || test?.type !== 'BinaryExpression' || test.left.name !== counter) return false;
  if (!(/^(\+\+|\+=)$/.test(update.operator) ? /^<=?$/ : /^(--|-=)$/.test(update.operator) ? /^>=?$/ : /^$/).test(test.operator)) return false;
  const fixed = new Set([counter, ...references(test.right)]);
  let kept = true;
  walk(loop.body, (node) => { const to = node.type === 'AssignmentExpression' ? node.left : node.type === 'UpdateExpression' ? node.argument : undefined; if (to && [owner(to), ...bound(to)].some((name) => fixed.has(name))) kept = false; });
  return kept && ![...references(test.right)].some(grows);
}

/**
 * The names that hold something of the request, by file: all that comes from next/headers. `maybe`: those that hold what a
 * visitor may not have sent.
 */
function requestValues(project, code) {
  const all = new Map(code.map(({ file }) => [file, Object.assign(new Set(), { maybe: new Set() })]));
  for (const [file, names] of all) for (const { node } of project.module(file).imports) if (node?.type === 'ImportDeclaration' && node.source.value === 'next/headers') for (const part of node.specifiers) names.add(part.local.name);
  for (let size = -1, now = 0; size !== now;) {
    size = now;
    for (const { file, node: root } of code) if (root) walk(root, (node) => {
      if (isType(node)) return false;
      const names = all.get(file);
      if (node.type === 'VariableDeclarator' && node.init && holds(node.init, names)) for (const name of bound(node.id)) names.add(name);
      if (node.type === 'VariableDeclarator' && node.init && missing(node.init, names) && node.id.type === 'Identifier') names.maybe.add(node.id.name);
      if (node.type === 'AssignmentExpression' && holds(node.right, names)) for (const name of bound(node.left)) names.add(name);
      // A function that gives one.
      const [name, fn] = isFunction(node) ? [node.id?.name, node] : node.type === 'VariableDeclarator' && isFunction(unwrap(node.init)) ? [node.id.name, unwrap(node.init)] : [];
      if (name && gives(fn, names)) names.add(name);
      if (name && gives(fn, names, missing)) names.maybe.add(name);
      const called = node.type === 'CallExpression' && component(project, file, node.callee);
      if (called) { for (const [i, item] of node.arguments.entries()) if (holds(item, names)) for (const name of bound(called.node.params[i] ?? called.node.params.at(-1))) { all.get(called.file)?.add(name); if (missing(item, names)) all.get(called.file)?.maybe.add(name); } const theirs = all.get(called.file); if (called.file !== file && theirs) { if (gives(called.node, theirs)) names.add(node.callee.name); if (gives(called.node, theirs, missing)) names.maybe.add(node.callee.name); } }
    });
    now = [...all.values()].reduce((sum, names) => sum + names.size + names.maybe.size, 0);
  }
  return all;
}
/** `cookies().get(…)`, or a name that holds one. */
const missing = (raw, names) => { const node = unwrap(raw); return names.maybe.has(node.name) || (node.type === 'AwaitExpression' && missing(node.argument, names)) || (node.type === 'CallExpression' && names.maybe.has(node.callee.name)) || (node.type === 'CallExpression' && node.callee.property?.name === 'get' && holds(node.callee.object, names)); };
const holds = (node, names) => [...references(node)].some((name) => names.has(name));
function gives(fn, names, what = holds) {
  if (fn.body.type !== 'BlockStatement') return what(fn.body, names);
  let found = false;
  walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement' && node.argument && what(node.argument, names)) found = true; });
  return found;
}

const mentions = (raw, name) => { const node = unwrap(raw); return node.name === name || (node.type === 'LogicalExpression' && node.operator === '&&' && (mentions(node.left, name) || mentions(node.right, name))); };

/** Functions of the language that never throw for a text or nothing. */
const SAFE = /^(String|Boolean|Number|parseInt|parseFloat|isNaN|isFinite|Array|Object|Math|console|JSON\.stringify)(\.|$)/;
/** Why this node can throw for some visitors, or undefined. */
function fails(node, above, asked) {
  if (above.some((item, at) => item.type === 'TryStatement' && item.handler && (above[at - 1] ?? node) === item.block)) return undefined;
  if (node.type === 'MemberExpression' && !node.optional && missing(node.object, asked)) {
    const { name } = unwrap(node.object);
    // `user && user.value`, `user ? user.value : ""` and `if (user) …`.
    const known = name && above.some((item, at) => { const child = above[at - 1] ?? node; return (item.type === 'LogicalExpression' && item.operator === '&&' && item.right === child && mentions(item.left, name)) || (/^(ConditionalExpression|IfStatement)$/.test(item.type) && item.consequent === child && mentions(item.test, name)); });
    if (!known) return 'this layout reads a cookie or header that a visitor may not send, and then throws. Read it with `?.`';
  }
  if (/^(CallExpression|NewExpression)$/.test(node.type) && node.arguments.some((item) => holds(item, asked))) {
    const callee = unwrap(node.callee);
    const name = callee.type === 'Identifier' ? callee.name : callee.type === 'MemberExpression' && callee.object.type === 'Identifier' ? `${callee.object.name}.${callee.property.name}` : '';
    if (!SAFE.test(name) && (/^(JSON|Intl|Reflect|WebAssembly|Temporal|Buffer)\./.test(name) || /^(decodeURI|decodeURIComponent|encodeURI|encodeURIComponent|atob|btoa|BigInt|eval|Function|structuredClone|Symbol|URL|RegExp|Proxy)$/.test(name))) return `this layout gives a value of the request to ${name}(), which throws for some. Put that in \`try\` with a \`catch\``;
  }
  return undefined;
}

/** The function behind a component's name or expression. */
function component(project, file, node) {
  const value = unwrap(node);
  if (isFunction(value)) return { file, node: value };
  if (value?.type !== 'Identifier') return undefined;
  const { program, imports } = project.module(file);
  // Another value later.
  if (uses(program).found.some((use) => use.write && use.name === value.name)) return undefined;
  for (const statement of program.body) {
    const part = statement.declaration ?? statement;
    if (isFunction(part) && part.id?.name === value.name) return { file, node: part };
    const item = part.declarations?.find((one) => one.id.name === value.name);
    if (item) return item.init ? component(project, file, item.init) : undefined;
  }
  for (const { node: from, target } of imports) {
    const part = from?.type === 'ImportDeclaration' && target && isScript(target) ? from.specifiers.find((one) => one.local.name === value.name) : undefined;
    if (!part || part.type === 'ImportNamespaceSpecifier') continue;
    const [found, more] = exported(project, target, part.type === 'ImportDefaultSpecifier' ? 'default' : part.imported.name);
    if (!found?.node || more) return undefined;
    const written = found.node.declaration ?? found.node;
    return component(project, found.file, written.declarations ? written.declarations.find((one) => one.id.name === part.imported?.name)?.init : written);
  }
  return undefined;
}

/**
 * Whether a component only reads `name`: its props object, by `props.name` and `const { name } = props`, or its
 * children, which it shows in JSX, tests, or keeps in a constant that is `followed` too. Any other use could hand the
 * value to code that changes it.
 */
function onlyRead(fn, name, object, followed) {
  let fine = true;
  // Where the name is written. A second place, such as `var children = null`, could give it another value.
  let places = 0;
  walk(fn, (node, above) => {
    if (isType(node)) return false;
    // An inner function's own name.
    if (node !== fn && isFunction(node) && shadowed(name, [node])) return false;
    if (/^(JSX)?Identifier$/.test(node.type) && /^(arguments|eval)$/.test(node.name)) fine = false;
    if (node.type === 'JSXIdentifier' && node.name === name && !(above[0].type === 'JSXAttribute' && above[0].name === node) && !(above[0].type === 'JSXMemberExpression' && above[0].property === node)) fine = false;
    if (node.type !== 'Identifier' || node.name !== name) return;
    const parent = above[0];
    if (/MemberExpression$/.test(parent.type) && parent.property === node && !parent.computed) return;
    if (/^(Object|Class)(Property|Method)$/.test(parent.type) && parent.key === node && !parent.computed && parent.value !== node) return;
    const child = (at) => (at ? above[at - 1] : node);
    if (above.some((item, at) => (item === fn && fn.params.includes(child(at))) || (item.type === 'VariableDeclarator' && item.id === child(at)))) { places += 1; return; }
    let at = 0;
    let value = node;
    // `props!`, `(props as any)` and brackets are the same value.
    const plain = () => { while (unwrap(above[at]) !== above[at]) value = above[at++]; };
    plain();
    if (object) {
      const user = above[at];
      if (user.type === 'VariableDeclarator' && user.id.type === 'ObjectPattern' && user.id.properties.every((part) => part.type === 'ObjectProperty' && !part.computed && (keyOf(part) !== 'children' || (part.value.type === 'Identifier' && followed(user, part.value.name))))) return;
      if (!/^(Optional)?MemberExpression$/.test(user.type) || user.object !== value || user.computed) { fine = false; return; }
      value = user;
      at += 1;
      plain();
      if (user.property.name !== 'children') { if (changes(value, above.slice(at))) fine = false; return; }
    }
    for (; ; plain()) {
      const holder = above[at];
      const inside = above.find((item) => isFunction(item)) === fn;
      if (holder.type === 'JSXExpressionContainer' && above[at + 1].type !== 'JSXAttribute') return;
      if (inside && (holder.type === 'ReturnStatement' || (holder === fn && fn.body === value))) return;
      if (holder.type === 'VariableDeclarator' && holder.id.type === 'Identifier' && followed(holder, holder.id.name)) return;
      if (holder.type === 'IfStatement' || (holder.type === 'ConditionalExpression' && holder.test === value) || (holder.type === 'UnaryExpression' && holder.operator !== 'delete') || holder.type === 'BinaryExpression') return;
      if (!/^(LogicalExpression|ConditionalExpression)$/.test(holder.type)) { fine = false; return; }
      value = holder;
      at += 1;
    }
  });
  return fine && places === 1;
}
/** Whether a member such as `props.title` is written to, called, or removed, by the nodes above it. */
function changes(value, above) {
  let at = 0;
  // `props.list.push(x)` changes what the props hold, and not the props.
  while (unwrap(above[at]) !== above[at]) value = above[at++];
  const [user] = above.slice(at);
  return (user.type === 'AssignmentExpression' && user.left === value) || user.type === 'UpdateExpression' || (user.type === 'UnaryExpression' && user.operator === 'delete') || (/^For(Of|In)Statement$/.test(user.type) && user.left === value)
    || /^(ArrayPattern|RestElement|AssignmentPattern)$/.test(user.type) || (user.type === 'ObjectProperty' && above[at + 1]?.type === 'ObjectPattern') || (/CallExpression$/.test(user.type) && user.callee === value);
}

/** Whether an object the function was given can hold something else later. */
function rewritten(fn, name) {
  let places = 0;
  walk(fn.body, (node, [parent]) => { if (node.type === 'Identifier' && node.name === name && parent.type !== 'JSXSpreadAttribute' && !(/MemberExpression$/.test(parent.type) && parent.property === node && !parent.computed)) places += 1; });
  return places > 0;
}

const PLAIN = /^(Suspense|Fragment|StrictMode|ViewTransition)$/;
/** Elements whose content a browser doesn't show, or not at first. */
const UNSEEN = /^(template|noscript|script|style|textarea|title|select|option|optgroup|datalist|iframe|object|video|audio|canvas|head|dialog|details)$/;
/** The import behind a tag: { from, name }, or undefined for another name. */
function importedTag(project, file, tag) {
  const [first, member] = tag.split('.');
  for (const { node, target } of project.module(file).imports) {
    const part = node?.type === 'ImportDeclaration' && node.specifiers.find((one) => one.local.name === first);
    if (part) return { from: node.source.value, target, name: member ?? (part.type === 'ImportSpecifier' ? part.imported.name ?? part.imported.value : 'default') };
  }
  return undefined;
}

/** Whether every render of `fn` includes its children: one return, with them in plain JSX. */
function shows(plan, file, fn, seen = new Set()) {
  if (seen.has(fn)) return false;
  seen.add(fn);
  const { project } = plan;
  const [param] = fn.params;
  const names = new Set();
  let props;
  if (param?.type === 'ObjectPattern') { for (const item of param.properties) { if (item.type === 'RestElement') continue; if (item.computed) return false; if (keyOf(item) !== 'children') continue; if (item.value.type !== 'Identifier') return false; names.add(item.value.name); } } else if (param?.type === 'Identifier') props = param.name;
  let result = fn.body;
  if (fn.body.type === 'BlockStatement') {
    const last = fn.body.body.at(-1);
    let returns = 0;
    walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement') returns += 1; });
    if (returns !== 1 || last?.type !== 'ReturnStatement') return false;
    result = last.argument;
  }
  const isChildren = (node) => (node?.type === 'Identifier' && names.has(node.name)) || (props && node?.type === 'MemberExpression' && !node.computed && unwrap(node.object).name === props && node.property.name === 'children');
  const own = new Set();
  walk(fn, (node) => { if (isType(node)) return false; if (node.type === 'VariableDeclarator' || (node !== fn && node.id && /^(Function|Class)/.test(node.type))) bound(node, own); if (isFunction(node)) for (const item of node.params) bound(item, own); });
  /** What is left of the props, such as `rest` in `{ children, ...rest }`. What it holds is checked where it is given. */
  const rests = new Set(param?.type === 'ObjectPattern' ? param.properties.filter((item) => item.type === 'RestElement').map((item) => item.argument.name) : []);
  const constant = (node, depth = 0) => {
    let fine = depth < 5;
    walk(node, (one) => { if (isFunction(one) || /^(Call|New|Await|TaggedTemplate)/.test(one.type)) fine = false; });
    const { program } = project.module(file);
    return fine && [...references(node)].every((name) => { const item = !own.has(name) && program.body.map((statement) => statement.declaration ?? statement).find((statement) => statement.kind === 'const' && statement.declarations.some((one) => one.id.name === name)); return Boolean(item) && constant(item.declarations.find((one) => one.id.name === name).init, depth + 1); });
  };
  // Around the children, nothing may hide them or take their place for some visitors. A class name may: the text is in
  // the page then, for everyone, in Next.js too.
  const open = ({ openingElement }) => openingElement.attributes.every((item) => {
    if (item.type === 'JSXSpreadAttribute') {
      const given = unwrap(item.argument);
      return rests.has(given.name) && !rewritten(fn, given.name) || (given.type === 'ObjectExpression' && given.properties.every((part) => part.type === 'ObjectProperty' && !part.computed && !/^(hidden|popover|style|children|dangerouslySetInnerHTML)$/.test(keyOf(part))));
    }
    const { name } = item.name;
    if (/^(dangerouslySetInnerHTML|children|popover)$/.test(name)) return false;
    const value = item.value?.type === 'JSXExpressionContainer' ? unwrap(item.value.expression) : item.value;
    if (name === 'hidden') return value?.type === 'BooleanLiteral' && !value.value;
    return name !== 'style' || (Boolean(value) && constant(value));
  });
  const has = (raw) => {
    const node = unwrap(raw);
    if (!node) return false;
    if (isChildren(node)) return true;
    if (node.type === 'JSXExpressionContainer') return has(node.expression);
    // `children || <Fallback />` still shows them whenever there are any.
    if (node.type === 'LogicalExpression' && node.operator !== '&&') return isChildren(unwrap(node.left));
    if (node.type === 'ConditionalExpression') return isChildren(unwrap(node.test)) && has(node.consequent);
    if (node.type === 'JSXFragment') return node.children.some(has);
    if (node.type !== 'JSXElement') return false;
    const tag = tagName(node);
    // A name of this function's own can be another component for some visitors.
    if (own.has(tag.split('.')[0]) || !open(node)) return false;
    const source = importedTag(project, file, tag);
    if (tag === 'Outlet' && source?.from.startsWith('@tanstack/')) return true;
    if (!node.children.some(has)) return false;
    if (/^[a-z][^.]*$/.test(tag)) return !UNSEEN.test(tag);
    if (source?.from === 'react') return PLAIN.test(source.name);
    // An island's children are always in the page. Packages that gate theirs are refused where they're used.
    if (source && (!source.target || project.module(source.target).client)) return true;
    const inner = component(project, file, node.openingElement.name.type === 'JSXIdentifier' ? { type: 'Identifier', name: tag } : undefined);
    return Boolean(inner) && shows(plan, inner.file, inner.node, seen);
  };
  // `const { children } = props` and `const content = <main>{children}</main>`, before the return.
  if (fn.body.type === 'BlockStatement') for (const statement of fn.body.body) for (const item of statement.type === 'VariableDeclaration' && statement.kind === 'const' ? statement.declarations : []) {
    if (props && item.id.type === 'ObjectPattern' && unwrap(item.init)?.name === props) { for (const part of item.id.properties) if (part.type === 'ObjectProperty' && keyOf(part) === 'children' && part.value.type === 'Identifier') names.add(part.value.name); } else if (item.id.type === 'Identifier' && has(item.init)) names.add(item.id.name);
  }
  // A constant that holds them is followed like the children themselves.
  const followed = (item, name) => names.has(name) && fn.body.body?.some((statement) => statement.kind === 'const' && statement.declarations.includes(item));
  if (![...(props ? [props] : []), ...names].every((name) => onlyRead(fn, name, name === props, followed))) return false;
  return has(result);
}
