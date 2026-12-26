// What a name refers to, from Babel's own scope analysis. Nothing here compares names as text.
import traversal from '@babel/traverse';

const traverse = traversal.default ?? traversal;
/** TypeScript syntax that exists when the code runs. */
const RUNS = new Set(['TSAsExpression', 'TSSatisfiesExpression', 'TSNonNullExpression', 'TSTypeAssertion', 'TSInstantiationExpression', 'TSEnumDeclaration', 'TSEnumBody', 'TSEnumMember', 'TSExportAssignment', 'TSParameterProperty', 'TSModuleDeclaration', 'TSModuleBlock', 'TSImportEqualsDeclaration', 'TSExternalModuleReference']);
export const isType = (node) => /^TS/.test(node.type) && (!RUNS.has(node.type) || node.declare === true || node.importKind === 'type');

const cache = new WeakMap();
/**
 * Every use of a module-level name: [{ node, parent, name, statement, part, type, write }].
 * `part` is the declarator or statement the use sits in, which is what a kept name keeps.
 */
export function uses(program) {
  if (cache.has(program)) return cache.get(program);
  const found = [];
  const parameters = new WeakMap();
  const globals = new Set();
  const parts = new Map();
  for (const statement of program.body) for (const part of units(statement)) parts.set(part, statement);
  traverse({ type: 'File', program, comments: [], tokens: [] }, {
    'Identifier|JSXIdentifier'(path) {
      const { node, parent } = path;
      const type = Boolean(path.findParent((item) => isType(item.node) || (/^(Import|Export)\w*Declaration$/.test(item.node.type) && (item.node.importKind === 'type' || item.node.exportKind === 'type'))));
      const write = isWrite(path);
      const enumName = parent.type === 'TSEnumMember' && parent.id === node;
      if (enumName || (!path.isReferencedIdentifier() && !write && !(path.isIdentifier() && path.isReferenced()))) return;
      // `{ a: 1 }.a`, `label:` and `#a` aren't references, and Babel says so. An enum's own members come before the module's.
      const inEnum = path.findParent((item) => item.isTSEnumDeclaration());
      if (inEnum && (inEnum.node.members ?? inEnum.node.body?.members ?? []).some((item) => (item.id.name ?? item.id.value) === node.name)) return;
      const binding = path.scope.getBinding(node.name);
      if (binding?.kind === 'param') parameters.set(node, binding.identifier);
      if (binding && binding.scope.block !== program) return;
      if (!binding) { if (!type) globals.add(node.name); if (!declared(program).has(node.name)) return; }
      const part = path.findParent((item) => parts.has(item.node))?.node;
      if (part) found.push({ node, parent, name: node.name, part, statement: parts.get(part), type, write, path: path.getAncestry().slice(1).map((item) => item.node) });
    },
  });
  const result = { found, globals, parameters };
  cache.set(program, result);
  return result;
}
function isWrite(path) {
  if (path.parent.type === 'UpdateExpression') return true;
  const target = path.findParent((item) => item.isAssignmentExpression() || item.isForXStatement());
  if (!target) return false;
  let at = path;
  while (at.parentPath && at.parentPath !== target) {
    if (!/^(ObjectPattern|ArrayPattern|ObjectProperty|RestElement|AssignmentPattern)$/.test(at.parent.type) || (at.parent.type === 'AssignmentPattern' && at.key === 'right') || (at.parent.type === 'ObjectProperty' && at.key === 'key' && !at.parent.shorthand)) return false;
    at = at.parentPath;
  }
  return at.key === 'left';
}

/** Names code still in the file reads when it runs, once `gone` statements or declarators are out. */
export const liveNames = (program, gone = new Set()) => new Set([...uses(program).found].filter((use) => !use.type && !gone.has(use.part) && !gone.has(use.statement)).map((use) => use.name));

/** Each statement that loads another file or a package when this file loads, and the names it brings. Type imports load nothing. */
export const loads = (program) => program.body.flatMap((node) => {
  const source = node.type === 'TSImportEqualsDeclaration' ? node.moduleReference.expression : /^(Import|ExportNamed|ExportAll)Declaration$/.test(node.type) ? node.source : undefined;
  const parts = node.specifiers ?? [];
  if (!source || [node.importKind, node.exportKind].includes('type') || (parts.length && parts.every((part) => [part.importKind, part.exportKind].includes('type')))) return [];
  return [{ source: source.value, names: node.type.startsWith('Export') ? [] : node.id ? [node.id.name] : parts.map((part) => part.local.name) }];
});

/** The pieces of a statement that can be kept or cut on their own. */
export const units = (statement) => {
  const node = statement.declaration ?? statement;
  return node.type === 'VariableDeclaration' ? node.declarations : [statement];
};
/** Names a pattern or declaration creates. Defaults and computed keys only read names. */
export function bound(node, out = new Set()) {
  if (!node) return out;
  if (node.type === 'Identifier') out.add(node.name);
  else if (node.type === 'ObjectPattern') for (const item of node.properties) bound(item.type === 'RestElement' ? item.argument : item.value, out);
  else if (node.type === 'ArrayPattern') for (const item of node.elements) bound(item, out);
  else if (node.type === 'AssignmentPattern') bound(node.left, out);
  else if (node.type === 'RestElement') bound(node.argument, out);
  else if (node.type === 'VariableDeclarator') bound(node.id, out);
  else if (node.id) bound(node.id, out);
  return out;
}
const names = new WeakMap();
/** Module-level names and the unit that declares each one: { unit, statement, type }. */
export function declared(program) {
  if (names.has(program)) return names.get(program);
  const found = new Map();
  for (const statement of program.body) {
    if (statement.type === 'ImportDeclaration') { for (const item of statement.specifiers) found.set(item.local.name, { unit: statement, statement, specifier: item, type: false }); continue; }
    for (const unit of units(statement)) for (const name of bound(unit.type === 'VariableDeclarator' ? unit : unit.declaration ?? unit)) {
      const at = { unit, statement, type: isType(unit.declaration ?? unit) };
      const before = found.get(name);
      if (!before) found.set(name, at);
      else if (before.type && !at.type) found.set(name, { ...at, types: [before.unit, ...(before.more ?? [])] });
      else if (at.type && !before.type) (before.types ??= []).push(unit);
      // A function's overloads, or two halves of an interface: keep them together.
      else (before.more ??= []).push(unit);
    }
  }
  names.set(program, found);
  return found;
}

/** What `roots` (nodes) reach: the units that must stay, and names that run or are only types. */
export function reachable(program, roots, { except } = {}) {
  const { found } = uses(program);
  const own = declared(program);
  const kept = new Set();
  const used = new Set();
  const typed = new Set();
  const inside = new Map();
  for (const use of found) (inside.get(use.part) ?? inside.set(use.part, []).get(use.part)).push(use);
  const queue = [];
  const visit = (list) => { for (const { name, type } of list) { if (type) { typed.add(name); continue; } if (used.has(name)) continue; used.add(name); const at = own.get(name); if (at && !at.specifier && at.statement !== except) for (const unit of [at.unit, ...(at.more ?? [])]) if (!kept.has(unit)) { kept.add(unit); queue.push(unit); } } };
  for (const root of roots) {
    const whole = program.body.flatMap(units).filter((unit) => unit.start >= root.start && unit.end <= root.end && unit.type !== 'ImportDeclaration');
    if (whole.length) for (const part of whole) { kept.add(part); queue.push(part); } else visit(found.filter(({ node }) => node.start >= root.start && node.end <= root.end));
  }
  while (queue.length) visit(inside.get(queue.pop()) ?? []);
  // Types come along for the checker. They hold no value, so they never keep one alive.
  const types = [...typed];
  while (types.length) {
    const at = own.get(types.pop());
    for (const unit of at?.type ? [at.unit, ...(at.more ?? [])] : at?.types ?? []) if (!kept.has(unit)) { kept.add(unit); for (const { name } of inside.get(unit) ?? []) if (!typed.has(name)) { typed.add(name); types.push(name); } }
  }
  return { kept, used, typed };
}

/** Where a file reads one of the runtime's own names, and not something of its own by that name. */
export function hosts(program, names = /^(process|globalThis|global|window|self)$/) {
  const found = new Set();
  traverse({ type: 'File', program }, {
    Identifier(path) {
      if (!names.test(path.node.name) || !path.isReferencedIdentifier() || path.parent.type === 'TSParameterProperty') return;
      if (path.findParent((item) => isType(item.node))) return;
      const binding = path.scope.getBinding(path.node.name);
      // `declare const process` and `import type process` only give it a type.
      const { node, parent } = binding?.path ?? {};
      if (!binding || node.declare || parent.declare || node.importKind === 'type' || parent.importKind === 'type') found.add(path.node);
    },
  });
  return found;
}
