// robots.txt. WordPress always writes its own, which lets every crawler read every page.
import { evaluate, isFunction, keyOf, property, unwrap } from './ast.mjs';
import { importedNames, returned, simple, simpleStatements } from './simple.mjs';

/** A line that keeps a crawler from something, or says anything WordPress's own file wouldn't. */
const limits = (line) => {
  const text = line.replace(/#.*/, '').trim();
  return Boolean(text) && !/^(user-agent|allow|sitemap|host)\s*:/i.test(text) && !/^disallow\s*:$/i.test(text);
};

/** The `rules` a robots.ts returns, when they are written out in full. Null when anything else could decide them. */
export function fileRobots({ project }, file) {
  const { program, imports } = project.module(file);
  const names = importedNames(imports, () => false);
  let main;
  const rest = program.body.filter((item) => {
    const node = item.declaration ?? item;
    if (item.type === 'ExportDefaultDeclaration') { main ??= unwrap(node); return false; }
    return !isFunction(node) && !(node.declarations?.length === 1 && isFunction(unwrap(node.declarations[0].init)));
  });
  if (main?.type === 'Identifier') main = program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).filter((item) => item.id?.name === main.name).map((item) => unwrap(item.init) ?? item)[0];
  if (imports.some((item) => !item.typeOnly && !item.node?.specifiers?.length) || !simpleStatements(rest.filter((item) => item.type !== 'ImportDeclaration').map((item) => item.declaration ?? item), names)) return null;
  const value = returned(main, names);
  if (value?.type !== 'ObjectExpression' || !value.properties.every((item) => item.type === 'ObjectProperty' && ['rules', 'sitemap', 'host'].includes(keyOf(item)))) return null;
  // The sitemap's address is often built from the environment. Only the rules matter here.
  if (!value.properties.every((item) => keyOf(item) === 'rules' || simple(item.value, names))) return null;
  if (!property(value, 'rules')) return [];
  const rules = evaluate(property(value, 'rules').value, () => undefined);
  return rules && typeof rules === 'object' ? [rules].flat() : null;
}

/** Refuses robots rules WordPress's file wouldn't have. `rules` come from code. Without them, the file's text counts. */
export function sameRobots(plan, file, rules) {
  const own = rules === undefined
    ? plan.project.read(file).replace(/^\uFEFF/, '').split(/\r\n?|\n/).some(limits)
    : rules === null || rules.some((rule) => Object.entries(rule ?? { rule }).some(([key, value]) => !['userAgent', 'allow'].includes(key) && !(key === 'disallow' && [value].flat().every((path) => !path))));
  if (own) plan.block(file, 'WordPress serves its own robots.txt, so these rules would stop applying and search engines could read what they keep out. Set robots in the metadata of those pages, then delete this file');
  else plan.note(file, 'left out: it lets search engines read everything, and so does the robots.txt WordPress serves');
}
