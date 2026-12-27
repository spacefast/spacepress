// Turns TypeScript into plain JavaScript. The erasing is done by Node's own type stripper, or by the
// project's TypeScript. Only enums, which aren't erasable, are written out here.
import { createRequire } from 'node:module';
import * as node from 'node:module';
import { join } from 'node:path';
import { Edits, parseModule, references as values, walk } from './ast.mjs';
import { isType } from './scope.mjs';

/** An enum's members with their values worked out, or undefined when one depends on something else. */
export function enumMembers(node) {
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

/** JavaScript for `code`, or the reason it has none. */
export function stripTypes(code, _program, _kept, root, file) {
  if (/\.[cm]?jsx?$/.test(file)) return { text: code };
  let program;
  try { program = parseModule(code, 'loader.ts'); } catch (error) { return { text: code, why: `can't rewrite this file as JavaScript: ${error.message}` }; }
  const edits = new Edits(code);
  const seen = new Set();
  let why;
  walk(program, (item, [parent]) => {
    if (item.type === 'TSEnumDeclaration') {
      const members = !item.declare && enumMembers(item);
      if (!members || seen.has(item.id.name)) { why = 'write this enum with fixed values, in one declaration'; return false; }
      seen.add(item.id.name);
      // Numbers also map back to their names, as TypeScript's own output does.
      const back = [...members].filter(([, value]) => typeof value === 'number').map(([key, value]) => [String(value), key]);
      edits.replace(item.start, item.end, `const ${item.id.name} = { ${[...new Map([...back, ...members])].map(([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`).join(', ')} };`);
      return false;
    }
    if ((item.type === 'TSParameterProperty' || ['TSExportAssignment', 'TSImportEqualsDeclaration'].includes(item.type) || (item.type === 'TSModuleDeclaration' && !item.declare) || item.decorators?.length) && parent) why = 'this TypeScript syntax has no JavaScript form the importer can write. Rewrite it first';
    return undefined;
  });
  if (why) return { text: code, why };
  try {
    const text = erase(edits.render(), root);
    parseModule(text, 'loader.js');
    return { text: text.split('\n').map((row, i, all) => row.trim() || !row ? row : all[i - 1]?.trim() ? '' : null).filter((row) => row !== null).join('\n') };
  } catch (error) { return { text: code, why: `can't turn this TypeScript into JavaScript: ${error.message.split('\n')[0]}` }; }
}
function erase(code, root) {
  if (node.stripTypeScriptTypes) {
    // Node calls this function experimental once per process. Its output is checked by the parser below.
    const { emitWarning } = process;
    process.emitWarning = () => {};
    try { return node.stripTypeScriptTypes(code, { mode: 'strip' }); } finally { process.emitWarning = emitWarning; }
  }
  const typescript = createRequire(join(root, 'package.json'))('typescript');
  return typescript.transpileModule(code, { compilerOptions: { target: 99, module: 99, verbatimModuleSyntax: false } }).outputText;
}
export { isType, values };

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
