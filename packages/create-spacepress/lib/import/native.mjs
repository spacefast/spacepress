// SpacePress compiles a "use client" component that needs only useState, useEffect and useRef to PHP
// plus a small WordPress Interactivity store. Its HTML then holds the request's data before any
// script runs, which a React island can't do. The compiler has the last word: a component it
// refuses goes back to being a React island.
import { posix } from 'node:path';
import { Edits, isFunction, line } from './ast.mjs';
import { claim } from './claim.mjs';
import { asksWhere } from './constant.mjs';
import { isStyle, slug } from './project.mjs';
import { hosts, liveNames } from './scope.mjs';

const HOOKS = new Set(['useState', 'useEffect', 'useRef']);

/** The compiled component for `name` in `file`, or undefined when it needs React. */
export function native(plan, file, name, styleFile) {
  if (plan.react.has(file)) return undefined;
  const key = `${file}#${name}`;
  if (plan.native.has(key)) return plan.native.get(key);
  const module = plan.project.module(file);
  const { program, text } = module;
  if (!/\.tsx$/.test(file) || module.context || !module.client) return undefined;
  const statement = program.body.find((item) => name === 'default' ? item.type === 'ExportDefaultDeclaration' : item.type === 'ExportNamedDeclaration' && item.declaration?.id?.name === name);
  const fn = statement?.declaration;
  if (!isFunction(fn) || !/^[A-Z]/.test(fn.id?.name ?? '')) return undefined;
  if (program.body.some((item) => item !== statement && /^Export/.test(item.type) && item.exportKind !== 'type')) return undefined;
  const used = liveNames(program);
  // PHP would take the server's branch, and the store sent to the browser would hold it too.
  if ((/process|\\u/.test(text) && hosts(program).size) || asksWhere(plan.project, file)) return undefined;
  const id = fn.id.name;
  if ([...plan.native.values()].some((item) => item.id === id)) return undefined;
  const live = (item) => !item.typeOnly && item.node?.type === 'ImportDeclaration' && (!item.node.specifiers.length || item.node.specifiers.some((part) => part.importKind !== 'type' && used.has(part.local.name)));
  for (const item of module.imports) {
    if (item.dynamic || (item.target && !isStyle(item.target))) return undefined;
    if (live(item) && !item.target && (item.source !== 'react' || item.node.specifiers.some((part) => used.has(part.local.name) && !HOOKS.has(part.imported?.name)))) return undefined;
  }
  const out = claim(plan, `sp/components/${slug(id)}.tsx`, `native ${key}`);
  const edits = new Edits(text);
  for (const item of module.imports) {
    if (!item.target) { if (!live(item)) edits.remove(item.node); continue; }
    const path = posix.relative(posix.dirname(out), styleFile(plan, item.target));
    edits.replace(item.node.source.start, item.node.source.end, JSON.stringify(path.startsWith('.') ? path : `./${path}`));
  }
  if (name === 'default') edits.replace(statement.start, fn.start, 'export ');
  plan.files.set(out, edits.render());
  plan.origins.set(out, file);
  plan.moved.add(file);
  const made = { id, file: out, source: file, line: line(text, fn.start) };
  plan.native.set(key, made);
  return made;
}
