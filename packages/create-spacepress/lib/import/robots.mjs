// robots.txt. WordPress always writes its own, which lets every crawler read every page.
import { effects, evaluate, isFunction, keyOf, property, unwrap } from './ast.mjs';

/** A line that keeps a crawler from something, or says anything WordPress's own file wouldn't. */
const limits = (line) => {
  const text = line.replace(/#.*/, '').trim();
  return Boolean(text) && !/^(user-agent|allow|sitemap|host)\s*:/i.test(text) && !/^disallow\s*:$/i.test(text);
};

/** The `rules` a robots.ts returns, or null when only running it would tell. */
export function fileRobots({ project }, file) {
  const { program } = project.module(file);
  // Code beside the function could change the rules.
  if (effects(program).length) return null;
  const scope = project.scope(file);
  let node = unwrap(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration);
  if (node?.type === 'Identifier') node = unwrap(scope(node.name)?.node);
  if (!isFunction(node)) return null;
  const body = node.body.type === 'BlockStatement' ? node.body.body : [{ type: 'ReturnStatement', argument: node.body }];
  if (!body.slice(0, -1).every((item) => item.type === 'VariableDeclaration') || body.at(-1)?.type !== 'ReturnStatement') return null;
  const value = unwrap(body.at(-1).argument);
  if (value?.type !== 'ObjectExpression' || !value.properties.every((item) => ['rules', 'sitemap', 'host'].includes(keyOf(item)))) return null;
  // The sitemap's address is often built from the environment. Only the rules matter here.
  if (!property(value, 'rules')) return [];
  // A name declared inside the function isn't the file's own.
  const local = new Set(body.slice(0, -1).flatMap((item) => item.declarations.map((one) => one.id.name)));
  const rules = evaluate(property(value, 'rules').value, (name) => local.has(name) || local.has(undefined) ? undefined : scope(name));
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
