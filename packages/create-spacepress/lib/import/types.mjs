// Turns TypeScript into plain JavaScript by cutting the types out. The rest of the source keeps its formatting.
import { keyOf, line, walk } from './ast.mjs';

const VALUE = new Set(['TSAsExpression', 'TSSatisfiesExpression', 'TSNonNullExpression', 'TSTypeAssertion', 'TSInstantiationExpression', 'TSEnumDeclaration', 'TSExportAssignment', 'TSParameterProperty']);
export const isType = (node) => /^TS/.test(node.type) && !VALUE.has(node.type);

/** Names a node reads when it runs. Types, property keys and member names are left out. */
export function values(root) {
  const names = new Set();
  walk(root, (node, [parent]) => {
    if (isType(node)) return false;
    if (node.type === 'JSXIdentifier' && !(parent?.type === 'JSXAttribute' && parent.name === node) && !(parent?.type === 'JSXMemberExpression' && parent.property === node)) names.add(node.name);
    if (node.type !== 'Identifier') return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) return;
    if (/^(Object|Class)(Property|Method)$/.test(parent?.type ?? '') && parent.key === node && !parent.computed && !parent.shorthand) return;
    names.add(node.name);
  });
  return names;
}

const closing = (text, node) => {
  let at = node.end;
  // The parser leaves parentheses out of a node's range.
  if (node.extra?.parenthesized) { at = text.indexOf(')', at) + 1; }
  return at;
};

/** Edits that remove every type in `program`, and imports only types used. */
export function stripTypes(edits, program, { dropped = new Set(), block }) {
  const { text } = edits;
  const used = new Set();
  for (const statement of program.body) if (statement.type !== 'ImportDeclaration' && !dropped.has(statement)) for (const name of values(statement)) used.add(name);
  walk(program, (node, [parent]) => {
    if (dropped.has(node)) return false;
    if (node.type === 'ImportDeclaration') {
      if (node.importKind === 'type') { dropped.add(node); edits.remove(node); return false; }
      const kept = node.specifiers.filter((item) => item.importKind !== 'type' && used.has(item.local.name));
      if (node.specifiers.length && !kept.length) { dropped.add(node); edits.remove(node); return false; }
      if (kept.length < node.specifiers.length) {
        const main = kept.find((item) => item.type === 'ImportDefaultSpecifier');
        const names = kept.filter((item) => item.type === 'ImportSpecifier').map((item) => text.slice(item.start, item.end));
        const all = kept.find((item) => item.type === 'ImportNamespaceSpecifier');
        edits.replace(node.specifiers[0].start === node.start ? node.start : node.start + 'import'.length, node.source.start, ` ${[main?.local.name, all && `* as ${all.local.name}`, names.length && `{ ${names.join(', ')} }`].filter(Boolean).join(', ')} from `);
      }
      return false;
    }
    if (/^Export/.test(node.type) && (node.exportKind === 'type' || (node.declaration && (isType(node.declaration) || node.declaration.declare)))) { dropped.add(node); edits.remove(node); return false; }
    if (node.declare || (isType(node) && /Declaration$|^TSDeclareFunction$/.test(node.type) && node.type !== 'TSTypeParameterDeclaration')) { dropped.add(node); edits.remove(node); return false; }
    if (node.type === 'Identifier' && node.optional) edits.replace(node.start + node.name.length, node.start + node.name.length + 1, '');
    if (isType(node)) { edits.replace(node.start, node.end, ''); return false; }
    if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression') edits.replace(closing(text, node.expression), node.end, '');
    else if (node.type === 'TSNonNullExpression') edits.replace(node.end - 1, node.end, '');
    else if (node.type === 'TSTypeAssertion') edits.replace(node.start, node.expression.start, '');
    else if (node.type === 'TSEnumDeclaration') {
      let next = 0;
      const items = node.members.map((item) => {
        const value = item.initializer ? text.slice(item.initializer.start, item.initializer.end) : String(next);
        if (/^\d+$/.test(value)) next = Number(value) + 1;
        return `${JSON.stringify(item.id.name ?? item.id.value)}: ${value}`;
      });
      edits.replace(node.start, node.end, `const ${node.id.name} = { ${items.join(', ')} };`);
      return false;
    } else if (node.type === 'TSParameterProperty' || node.type === 'TSExportAssignment' || node.decorators?.length) block(node, 'this TypeScript syntax has no JavaScript form the importer can write. Rewrite it first');
    else if (/^Class(Property|Method|PrivateProperty|PrivateMethod)$/.test(node.type)) {
      const head = text.slice(node.start, node.key.start);
      const plain = head.replace(/\b(public|private|protected|readonly|override|abstract)\s+/g, '');
      if (plain !== head) edits.replace(node.start, node.key.start, plain);
      if (node.optional || node.definite) edits.replace(node.key.end, node.key.end + 1, '');
    } else if (/^Class/.test(node.type) && node.implements?.length) edits.replace(node.implements[0].start - 'implements '.length, node.implements.at(-1).end, '');
    return parent && undefined;
  });
}
export { keyOf, line };
