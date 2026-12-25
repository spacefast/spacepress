// SpacePress protects pages with access rules, not with code in a layout. So a layout is accepted only
// when it plainly always shows its children, and nothing it runs can redirect, throw, or call a
// package that might.
import { isFunction, keyOf, references, tagName, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';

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
  for (const { file: from, node: root } of [...reached(project, file, [...runs, ...views.filter((view) => !view.from)]), ...views.flatMap((view) => view.from ? [...reached(project, view.from.file, exported(project, view.from.file, view.from.name).map((item) => item.node))] : [])]) {
    if (!root) { refuse('this layout uses code from a package that the importer can\'t read'); continue; }
    const outside = new Map(project.module(from).imports.flatMap((item) => item.target || item.typeOnly || item.node?.type !== 'ImportDeclaration' ? [] : item.node.specifiers.filter((part) => part.importKind !== 'type' && !QUIET.test(item.source) && !QUIET_NAMES.test(part.imported?.name ?? '')).map((part) => [part.local.name, item.source])));
    walk(root, (node, [parent]) => {
      if (/^TS(Type|Interface)/.test(node.type)) return false;
      if (node.type === 'ThrowStatement') refuse('this layout can throw an error');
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

/** The function behind a component's name or expression. */
function component(project, file, node) {
  const value = unwrap(node);
  if (isFunction(value)) return { file, node: value };
  if (value?.type !== 'Identifier') return undefined;
  const { program, imports } = project.module(file);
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

const PLAIN = /^(Suspense|Fragment|StrictMode|ViewTransition|React\.(Suspense|Fragment|StrictMode))$/;
/** Whether every render of `fn` includes its children: one return, with them in plain JSX. */
function shows(plan, file, fn, seen = new Set()) {
  if (seen.has(fn)) return false;
  seen.add(fn);
  const { project } = plan;
  const [param] = fn.params;
  const names = new Set();
  let props;
  if (param?.type === 'ObjectPattern') { for (const item of param.properties) { if (item.type === 'RestElement') continue; if (keyOf(item) === 'children' && item.value.type === 'Identifier') names.add(item.value.name); } } else if (param?.type === 'Identifier') props = param.name;
  let result = fn.body;
  if (fn.body.type === 'BlockStatement') {
    const last = fn.body.body.at(-1);
    let returns = 0;
    walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement') returns += 1; });
    if (returns !== 1 || last?.type !== 'ReturnStatement') return false;
    result = last.argument;
  }
  // `children = <p>No</p>` leaves them out too.
  let replaced = false;
  const written = (node) => { if (node.type === 'Identifier' ? names.has(node.name) || node.name === props : node.type === 'MemberExpression' ? node.object.name === props : false) replaced = true; };
  walk(fn, (node) => {
    if (node.type === 'AssignmentExpression') { if (/Pattern$/.test(node.left.type)) for (const name of references(node.left)) written({ type: 'Identifier', name }); else written(unwrap(node.left)); }
    if (/^For(Of|In)Statement$/.test(node.type)) for (const name of references(node.left)) written({ type: 'Identifier', name });
    if (node.type === 'UnaryExpression' && node.operator === 'delete') written(unwrap(node.argument));
    // `Object.assign(props, …)`: a call that could change the object the children are in.
    if (props && node.type === 'CallExpression' && node.arguments.some((item) => item.type === 'Identifier' && item.name === props)) replaced = true;
  });
  if (replaced) return false;
  const isChildren = (node) => (node?.type === 'Identifier' && names.has(node.name)) || (props && node?.type === 'MemberExpression' && !node.computed && node.object.name === props && node.property.name === 'children');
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
    if (tag === 'Outlet') return true;
    if (!node.children.some(has)) return false;
    if (/^[a-z]/.test(tag) || PLAIN.test(tag)) return true;
    const source = project.module(file).imports.find((item) => item.node?.specifiers?.some((part) => part.local.name === tag));
    // An island's children are always in the page. Packages that gate theirs are refused where they're used.
    if (source && (!source.target || project.module(source.target).client)) return true;
    const inner = component(project, file, node.openingElement.name.type === 'JSXIdentifier' ? { type: 'Identifier', name: tag } : undefined);
    return Boolean(inner) && shows(plan, inner.file, inner.node, seen);
  };
  // `const { children } = props` and `const content = <main>{children}</main>`, before the return.
  if (fn.body.type === 'BlockStatement') for (const statement of fn.body.body) for (const item of statement.type === 'VariableDeclaration' && statement.kind === 'const' ? statement.declarations : []) {
    if (props && item.id.type === 'ObjectPattern' && item.init?.name === props) { for (const part of item.id.properties) if (part.type === 'ObjectProperty' && keyOf(part) === 'children' && part.value.type === 'Identifier') names.add(part.value.name); } else if (item.id.type === 'Identifier' && has(item.init)) names.add(item.id.name);
  }
  return has(result);
}
