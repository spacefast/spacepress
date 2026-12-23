// Turns TypeScript into plain JavaScript by cutting the types out. The rest of the source keeps its formatting.
import { Edits, isType, keyOf, line, parseModule, references as values, walk } from './ast.mjs';

/** An enum's members with their values worked out, or undefined when one depends on something else. */
function enumMembers(node) {
  const known = new Map();
  const math = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '%': (a, b) => a % b, '**': (a, b) => a ** b, '|': (a, b) => a | b, '&': (a, b) => a & b, '^': (a, b) => a ^ b, '<<': (a, b) => a << b, '>>': (a, b) => a >> b, '>>>': (a, b) => a >>> b };
  const value = (raw) => {
    if (/^(Numeric|String)Literal$/.test(raw.type)) return raw.value;
    if (raw.type === 'Identifier') return known.get(raw.name);
    if (raw.type === 'MemberExpression' && raw.object.name === node.id.name) return known.get(raw.property.name ?? raw.property.value);
    if (raw.type === 'TemplateLiteral' && !raw.expressions.length) return raw.quasis[0].value.cooked;
    if (raw.type === 'UnaryExpression') { const inner = value(raw.argument); return typeof inner !== 'number' ? undefined : raw.operator === '-' ? -inner : raw.operator === '~' ? ~inner : raw.operator === '+' ? inner : undefined; }
    if (raw.type === 'BinaryExpression') { const [a, b] = [value(raw.left), value(raw.right)]; return a === undefined || b === undefined || (raw.operator !== '+' && (typeof a !== 'number' || typeof b !== 'number')) ? undefined : math[raw.operator]?.(a, b); }
    return undefined;
  };
  let next = 0;
  for (const item of node.members ?? node.body.members) {
    const found = item.initializer ? value(item.initializer) : next;
    if (found === undefined || Number.isNaN(found)) return undefined;
    known.set(item.id.name ?? item.id.value, found);
    next = typeof found === 'number' ? found + 1 : undefined;
  }
  return known;
}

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
    if (isType(node) || (/^Class/.test(node.type) && node.abstract && !/^Class(Declaration|Expression)$/.test(node.type))) { edits.replace(node.start, node.end, ''); return false; }
    if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression') {
      // From the keyword on, so parentheses around the value stay whole.
      const between = text.slice(node.expression.end, node.typeAnnotation.start);
      edits.replace(node.expression.end + between.lastIndexOf(node.type === 'TSAsExpression' ? 'as' : 'satisfies'), node.end, '');
    }
    else if (node.type === 'TSNonNullExpression') edits.replace(node.end - 1, node.end, '');
    else if (node.type === 'TSTypeAssertion') edits.replace(node.start, text.indexOf('>', node.typeAnnotation.end) + 1, '');
    else if (node.type === 'TSEnumDeclaration') {
      const members = enumMembers(node);
      if (!members || program.body.filter((item) => (item.declaration ?? item).type === 'TSEnumDeclaration' && (item.declaration ?? item).id.name === node.id.name).length > 1) { block(node, 'write this enum with fixed values, in one declaration'); return false; }
      // Numbers also map back to their names, as TypeScript's own output does.
      const back = [...members].filter(([, value]) => typeof value === 'number').map(([key, value]) => [String(value), key]);
      edits.replace(node.start, node.end, `const ${node.id.name} = { ${[...new Map([...back, ...members])].map(([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`).join(', ')} };`);
      return false;
    } else if (node.type === 'TSParameterProperty' || ['TSExportAssignment', 'TSModuleDeclaration', 'TSImportEqualsDeclaration'].includes(node.type) || node.decorators?.length) block(node, 'this TypeScript syntax has no JavaScript form the importer can write. Rewrite it first');
    else if (/^Class(Property|Method|PrivateProperty|PrivateMethod)$/.test(node.type)) {
      const head = text.slice(node.start, node.key.start);
      const plain = head.replace(/\b(public|private|protected|readonly|override|abstract)\s+/g, '');
      if (plain !== head) edits.replace(node.start, node.key.start, plain);
      if (node.optional || node.definite) edits.replace(node.key.end, node.key.end + 1, '');
    } else if (/^Class/.test(node.type) && node.abstract) edits.replace(node.start, node.start + 'abstract '.length, '');
    if (/^Class(Declaration|Expression)$/.test(node.type) && node.implements?.length) edits.replace(node.implements[0].start - 'implements '.length, node.implements.at(-1).end, '');
    return parent && undefined;
  });
}
export { isType, keyOf, line, values };

/** The same for a Flow file, before anything else reads it. */
export function stripFlow(text, file) {
  if (!/\.jsx?$/.test(file) || !/^\s*(\/\/|\/\*)[^\n]*@flow\b/.test(text)) return text;
  const edits = new Edits(text);
  walk(parseModule(text, file, ['flow']), (node) => {
    const typed = /^(TypeAlias|OpaqueType|InterfaceDeclaration|Declare\w+|TypeAnnotation|TypeParameterDeclaration|TypeParameterInstantiation)$/.test(node.type);
    if (typed || (/^(Import|Export)\w*Declaration$/.test(node.type) && /^type/.test(node.importKind ?? node.exportKind ?? ''))) { edits.replace(node.start, node.end, ''); return false; }
    if (node.type === 'TypeCastExpression') { edits.replace(node.expression.end, node.end, node.extra?.parenthesized ? '' : ')'); return undefined; }
    if (node.type === 'Identifier' && node.optional) edits.replace(node.start + node.name.length, node.start + node.name.length + 1, '');
    if (node.type === 'ImportDeclaration' && node.specifiers.some((item) => /^type/.test(item.importKind ?? ''))) {
      const kept = node.specifiers.filter((item) => !/^type/.test(item.importKind ?? ''));
      const names = kept.filter((item) => item.type === 'ImportSpecifier').map((item) => text.slice(item.start, item.end));
      const main = kept.filter((item) => item.type !== 'ImportSpecifier').map((item) => text.slice(item.start, item.end));
      edits.replace(node.start, node.end, kept.length ? `import ${[...main, ...(names.length ? [`{ ${names.join(', ')} }`] : [])].join(', ')} from ${text.slice(node.source.start, node.source.end)};` : '');
      return false;
    }
    return undefined;
  });
  return edits.render();
}
