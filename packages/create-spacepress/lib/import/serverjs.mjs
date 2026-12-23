// Data loaders and API handlers keep their JavaScript. Types are cut out, because SpacePress compiles
// typed code strictly and plain JavaScript as it runs. Only what a loader reaches comes along.
import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Edits, effects, evaluate, isFunction, keyOf, line, runsCode, shadowed, unwrap, walk } from './ast.mjs';
import { FRAMEWORK } from './client.mjs';
import { isScript, isStyle } from './project.mjs';
import { claim } from './claim.mjs';

import { stripTypes, values } from './types.mjs';

const nameOf = (specifier) => specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.type === 'ImportNamespaceSpecifier' ? '*' : specifier.imported.name ?? specifier.imported.value;
const declared = (statement) => {
  const node = statement.declaration ?? statement;
  return node.type === 'VariableDeclaration' ? node.declarations.flatMap((item) => [...values(item.id)]) : node.id ? [node.id.name] : [];
};
const readsEnv = (root) => { let found = false; walk(root, (node) => { if (isFunction(node) || /Method$/.test(node.type)) return false; if (node.type === 'MemberExpression' && node.object.name === 'process' && node.property.name === 'env') found = true; }); return found; };

/**
 * Asks for `names` of a module as server JavaScript. Returns the file it will be written to.
 * `php` runs per request on the site. `node` runs once, before each build, as getStaticProps did.
 */
export function serverScript(plan, file, names, target = 'php') {
  plan.scripts ??= new Map();
  const key = `${target}:${file}`;
  let entry = plan.scripts.get(key);
  if (!entry) {
    const out = claim(plan, `${target === 'php' ? 'sp/components/data' : 'data'}/${file.replace(/^src\//, '').replace(/\[+(\.\.\.)?|\]+/g, '').replace(/\.\w+$/, '')}.${target === 'php' ? 'js' : 'mjs'}`, `script ${key}`);
    plan.scripts.set(key, entry = { file, target, out, names: new Set(), kept: new Set(), used: new Set(), lazy: new Set() });
    if (target === 'php') plan.origins.set(out, file);
    plan.moved.add(file);
  }
  const fresh = [...names].filter((name) => !entry.names.has(name));
  if (fresh.length || !entry.loads) { for (const name of fresh) entry.names.add(name); reach(plan, file, entry); }
  return entry.out;
}

/** Follows the asked-for exports through the file, and on into the modules they import. */
function reach(plan, file, entry) {
  const module = plan.project.module(file);
  if (!module.program.body.some((item) => /^(Import|Export)/.test(item.type)) && /\b(module\.exports|exports\.\w+)\s*=|\brequire\(/.test(module.text)) { plan.block(file, 'a data loader or API handler uses this CommonJS file. Write it with import and export'); entry.loads = new Set(); return; }
  const { body } = module.program;
  const owners = new Map(body.filter((item) => item.type !== 'ImportDeclaration').flatMap((item) => declared(item).map((name) => [name, item])));
  const queue = [];
  const all = entry.names.has('*');
  for (const statement of body) {
    if (statement.exportKind === 'type') continue;
    if (statement.type === 'ExportDefaultDeclaration') { if (all || entry.names.has('default')) queue.push(statement); }
    else if (statement.type === 'ExportNamedDeclaration' && statement.declaration) { if (declared(statement).some((name) => all || entry.names.has(name))) queue.push(statement); }
    else if (statement.type === 'ExportNamedDeclaration') { if (statement.specifiers.some((item) => all || entry.names.has(item.exported.name ?? item.exported.value))) queue.push(statement); }
    else if (statement.type === 'ExportAllDeclaration') queue.push(statement);
  }
  // What the file does when it loads comes along: it may be a check its functions count on.
  entry.loads = new Set(atLoad(plan, file, module, entry));
  queue.push(...entry.loads);
  while (queue.length) {
    const statement = queue.pop();
    if (entry.kept.has(statement)) continue;
    entry.kept.add(statement);
    for (const name of values(statement)) { entry.used.add(name); const owner = owners.get(name); if (owner) queue.push(owner); }
  }
  for (const item of module.imports) {
    if (item.typeOnly || !item.target || !isScript(item.target)) continue;
    if (item.dynamic) { if (entry.target === 'node' && [...entry.kept].some((one) => one.start <= item.dynamic.start && one.end >= item.dynamic.end)) serverScript(plan, item.target, ['*'], 'node'); continue; }
    // An import for its effect alone, such as "./check".
    if (item.node.type === 'ImportDeclaration' && !item.node.specifiers.length) { serverScript(plan, item.target, [], entry.target); continue; }
    const names = item.node?.type === 'ImportDeclaration' ? item.node.specifiers.filter((part) => entry.used.has(part.local.name)).map(nameOf)
      : item.node && entry.kept.has(item.node) ? (item.node.type === 'ExportAllDeclaration' ? [...entry.names].filter((name) => name !== 'default') : item.node.specifiers.map((part) => part.local.name)) : [];
    if (names.length) serverScript(plan, item.target, names, entry.target);
  }
}

/**
 * Statements that did something when the file loaded: bare ones, results nobody reads, and values made
 * by the project's own functions, which may close a door on the way. A package client that nothing
 * asked for is left out.
 */
function atLoad(plan, file, { program, imports }) {
  const local = new Set(program.body.flatMap((item) => isFunction(item.declaration ?? item) ? declared(item) : []));
  for (const item of imports) if (item.target && item.node?.type === 'ImportDeclaration') for (const part of item.node.specifiers) local.add(part.local.name);
  const own = (statement) => { let found = false; walk(statement, (node, [parent]) => { if (isFunction(node) && !(parent?.type === 'CallExpression' && parent.callee === node)) return false; if (/^(Call|OptionalCall|New)Expression$/.test(node.type)) { let callee = unwrap(node.callee); while (/MemberExpression$/.test(callee?.type ?? '')) callee = unwrap(callee.object); if (isFunction(callee) || local.has(callee?.name)) found = true; } return undefined; }); return found; };
  const bare = new Set(effects(program));
  return program.body.filter((item) => bare.has(item) || ((item.declaration ?? item).type === 'VariableDeclaration' && runsCode(program, item) && own(item)) || (item.type === 'ExportDefaultDeclaration' && !isFunction(unwrap(item.declaration)) && runsCode(program, item) && own(item)));
}

/** Whether `name` exported by a script is a value it now makes per request, through any re-exports. */
function madeLazily(plan, file, name, seen = new Set()) {
  const entry = plan.scripts.get(`php:${file}`);
  if (!entry || seen.has(`${file}#${name}`)) return false;
  seen.add(`${file}#${name}`);
  const { program, imports } = plan.project.module(file);
  const inside = (local) => entry.lazy.has(local) || imports.some((item) => item.target && item.node?.type === 'ImportDeclaration' && item.node.specifiers.some((part) => part.local.name === local && madeLazily(plan, item.target, nameOf(part), seen)));
  for (const statement of program.body) {
    if (statement.type === 'ExportDefaultDeclaration' && name === 'default') { const value = unwrap(statement.declaration); return value.type === 'Identifier' && inside(value.name); }
    if (statement.type === 'ExportNamedDeclaration' && statement.declaration && declared(statement).includes(name)) return entry.lazy.has(name);
    if (statement.type === 'ExportNamedDeclaration') {
      const part = statement.specifiers.find((item) => (item.exported.name ?? item.exported.value) === name);
      if (!part) continue;
      const local = part.local.name ?? part.local.value;
      if (!statement.source) return inside(local);
      const target = imports.find((item) => item.node === statement)?.target;
      return Boolean(target) && madeLazily(plan, target, local, seen);
    }
  }
  return imports.some((item) => item.node?.type === 'ExportAllDeclaration' && item.target && name !== 'default' && madeLazily(plan, item.target, name, seen));
}

/** Constants that read the environment or build a client become functions: PHP reads them per request. */
function findLazy(plan) {
  for (let changed = true; changed;) {
    changed = false;
    for (const entry of plan.scripts.values()) {
      if (entry.target !== 'php') continue;
      const { file } = entry;
      const module = plan.project.module(file);
      const imported = new Set(module.imports.flatMap((item) => item.target && item.node?.type === 'ImportDeclaration' ? item.node.specifiers.filter((part) => madeLazily(plan, item.target, nameOf(part))).map((part) => part.local.name) : []));
      for (const statement of entry.kept) {
        const node = statement.declaration ?? statement;
        if (node.type !== 'VariableDeclaration') continue;
        for (const item of node.declarations) {
          if (item.id.type !== 'Identifier' || !item.init || entry.lazy.has(item.id.name) || isFunction(unwrap(item.init))) continue;
          let calls = false;
          walk(item.init, (part) => { if (isFunction(part)) return false; if (/^(Identifier)$/.test(part.type) && (entry.lazy.has(part.name) || imported.has(part.name))) calls = true; });
          if (calls || readsEnv(item.init) || runsCode(module.program, statement)) { entry.lazy.add(item.id.name); changed = true; }
        }
      }
    }
  }
}

/** The name of the function that runs a script's load-time checks, and those of every script it imports. */
function checksOf(plan, entry, seen = new Set()) {
  if (entry.checks !== undefined || seen.has(entry)) return entry.checks;
  seen.add(entry);
  const below = plan.project.module(entry.file).imports.filter((item) => item.target && !item.typeOnly && item.node && (item.node.type !== 'ImportDeclaration' ? entry.kept.has(item.node) : !item.node.specifiers.length || item.node.specifiers.some((part) => entry.used.has(part.local.name)))).map((item) => plan.scripts.get(`${entry.target}:${item.target}`)).filter((item) => item && item !== entry);
  entry.below = [...new Set(below)].filter((item) => checksOf(plan, item, seen));
  entry.checks = entry.loads.size || entry.below.length ? `checkOnce${[...plan.scripts.values()].indexOf(entry)}` : null;
  return entry.checks;
}

export function writeScripts(plan) {
  if (!plan.scripts) return;
  findLazy(plan);
  for (const entry of plan.scripts.values()) if (entry.loads && entry.target === 'php') checksOf(plan, entry);
  for (const entry of plan.scripts.values()) if (entry.loads) plan.files.set(entry.out, render(plan, entry.file, entry));
  // Pages and routes run the checks before their loader or handler, as loading the file did.
  for (const { out, script } of plan.runs ?? []) {
    const name = plan.scripts.get(`php:${script}`)?.checks;
    plan.files.set(out, plan.files.get(out).replaceAll('/*, checks*/', name ? `, ${name}` : '').replace(', /*checks*/', name ? `, { ${name} }` : '').replace(/\/\*call checks\*\/ ?/, name ? `${name}(); ` : ''));
  }
}

function render(plan, file, entry) {
  const { project } = plan;
  const module = project.module(file);
  const { program, text } = module;
  const edits = new Edits(text);
  const dropped = new Set();
  const block = (node, reason) => plan.block(`${file}:${line(text, node.start)}`, reason);
  for (const statement of program.body) {
    if (statement.type === 'ImportDeclaration' || entry.kept.has(statement)) continue;
    dropped.add(statement);
    edits.remove(statement);
  }
  const lazy = new Set(entry.lazy);
  for (const item of module.imports) {
    const { node, target, source: spec } = item;
    if (item.dynamic && entry.target === 'node' && item.target) {
      const other = plan.scripts.get(`node:${item.target}`);
      if (other) { const path = posix.relative(posix.dirname(entry.out), other.out); edits.replace(item.dynamic.start, item.dynamic.end, JSON.stringify(path.startsWith('.') ? path : `./${path}`)); }
      continue;
    }
    if (item.dynamic) { if (entry.target === 'php' && [...entry.kept].some((statement) => statement.start <= item.dynamic.start && statement.end >= item.dynamic.end)) block(item.dynamic, 'PHP can\'t load a module at runtime. Import it at the top of the file'); continue; }
    if (item.typeOnly || dropped.has(node)) continue;
    const wanted = node.type !== 'ImportDeclaration' ? entry.kept.has(node) : !node.specifiers.length || node.specifiers.some((part) => entry.used.has(part.local.name));
    if (!wanted) { dropped.add(node); edits.remove(node); continue; }
    if (target && (isStyle(target) || !isScript(target))) {
      if (!node.specifiers?.length) { dropped.add(node); edits.remove(node); continue; }
      const data = /\.json$/.test(target) && node.specifiers.length === 1 && node.specifiers[0].type === 'ImportDefaultSpecifier';
      if (data) { dropped.add(node); edits.replace(node.start, node.end, `const ${node.specifiers[0].local.name} = ${JSON.stringify(project.json(target))};`); } else block(node, `a data loader can't import ${posix.basename(target)}`);
      continue;
    }
    if (target) {
      const other = plan.scripts.get(`${entry.target}:${target}`);
      if (!other) continue;
      if (node.type === 'ImportDeclaration') {
        for (const part of node.specifiers) if (madeLazily(plan, target, nameOf(part))) lazy.add(part.local.name);
        // `import * as db` and lazy constants: each use would have to become a call.
        if (other.lazy.size && node.specifiers.some((part) => part.type === 'ImportNamespaceSpecifier')) block(node, 'import these by name, so values from the environment can be read per request');
      }
      const path = posix.relative(posix.dirname(entry.out), other.out);
      edits.replace(node.source.start, node.source.end, JSON.stringify(path.startsWith('.') ? path : `./${path}`));
      continue;
    }
    if (entry.target === 'node') { const full = nodePath(project, spec); if (full !== spec) edits.replace(node.source.start, node.source.end, JSON.stringify(full)); }
    if (entry.target === 'php' && !node.specifiers?.length && node.type === 'ImportDeclaration') { block(node, `${spec} runs its own code when it loads, which PHP can't do for a package it can't see used`); continue; }
    if (FRAMEWORK.test(spec) && node.type === 'ImportDeclaration' && node.specifiers.some((part) => entry.used.has(part.local.name) && part.importKind !== 'type')) {
      const kept = node.specifiers.filter((part) => entry.used.has(part.local.name));
      block(node, `${kept.map((part) => part.local.name).join(', ')} from ${spec} has no equivalent in a data loader`);
    }
  }
  if (lazy.size) callLazy(program, edits, dropped, entry, lazy);
  if (entry.target === 'php') loadOnce(program, edits, dropped, entry, block);
  stripTypes(edits, program, { dropped, block });
  walk(program, (node) => {
    if (dropped.has(node)) return false;
    if (/^JSX(Element|Fragment)$/.test(node.type)) { block(node, 'a data loader can\'t build React elements'); return false; }
    if (node.type === 'MemberExpression' && /^process\.env\.NEXT_PUBLIC_\w+$/.test(text.slice(node.start, node.end))) {
      const to = node.property.name.replace('NEXT_PUBLIC_', 'PUBLIC_');
      plan.env.add(`${node.property.name} → ${to}`);
      edits.replace(node.property.start, node.property.end, to);
    }
  });
  return edits.render().replace(/^\s+/, '').replace(/\n{3,}/g, '\n\n');
}

/** PHP has no moment when a file loads, so what it did then becomes a function that runs once per request. */
function loadOnce(program, edits, dropped, entry, block) {
  if (!entry.checks) return;
  const steps = [];
  for (const statement of program.body) {
    if (!entry.loads.has(statement) || dropped.has(statement)) continue;
    const node = statement.declaration ?? statement;
    if (node.type === 'VariableDeclaration') {
      if (node.declarations.some((item) => item.id.type !== 'Identifier' || !entry.lazy.has(item.id.name))) { block(statement, 'this value is made when the file loads, which may check something. Move it into the function that needs it'); continue; }
      steps.push(() => node.declarations.map((item) => `${item.id.name}();`).join(' '));
    } else if (/^Export/.test(statement.type)) block(statement, 'this export is made when the file loads, which may check something. Move it into the function that needs it');
    else if (statement.type !== 'ImportDeclaration') {
      // Cut from where it stands, and written out again below.
      edits.replace(statement.start, statement.end, '');
      const cut = edits.list.at(-1);
      steps.push(() => { cut.active = true; try { return edits.render(statement.start, statement.end); } finally { cut.active = false; } });
    }
  }
  const from = (other) => { const path = posix.relative(posix.dirname(entry.out), other.out); return JSON.stringify(path.startsWith('.') ? path : `./${path}`); };
  edits.insert(0, entry.below.map((other) => `import { ${other.checks} } from ${from(other)};\n`).join(''));
  edits.insert(edits.text.length, () => `\nlet checked = false;\n/** What this file, and the ones it imports, did when they loaded. */\nexport function ${entry.checks}() {\n  if (checked) return;\n  checked = true;\n  ${[...entry.below.map((other) => `${other.checks}();`), ...steps.map((step) => step())].join('\n  ')}\n}\n`);
}

/** Bundlers find `pkg/dist/file`. Node needs the extension when the package lists no exports. */
function nodePath(project, spec) {
  const parts = spec.split('/');
  const base = parts.slice(0, spec.startsWith('@') ? 2 : 1).join('/');
  if (spec === base || spec.startsWith('node:')) return spec;
  const home = join(project.root, 'node_modules', base);
  if (!existsSync(join(home, 'package.json')) || JSON.parse(readFileSync(join(home, 'package.json'), 'utf8')).exports) return spec;
  return ['', '.js', '.mjs', '.cjs', '/index.js'].map((end) => spec + end).find((name) => /\.\w+$/.test(name) && existsSync(join(project.root, 'node_modules', name))) ?? spec;
}

function callLazy(program, edits, dropped, entry, lazy) {
  for (const statement of program.body) {
    if (dropped.has(statement) || statement.type === 'ImportDeclaration') continue;
    walk(statement, (node, ancestors) => {
      const [parent] = ancestors;
      if (/^TS(Type|Interface)/.test(node.type)) return false;
      if (node.type === 'VariableDeclarator' && entry.lazy.has(node.id.name) && (statement.declaration ?? statement).declarations?.includes(node)) {
        const name = node.id.name;
        edits.replace(node.id.start, node.id.end, name);
        edits.replace(node.init.start, node.init.end, () => `() => (kept_${name} ??= [${edits.render(node.init.start, node.init.end)}])[0]`);
        edits.insert(statement.start, `let kept_${name};\n`);
        return;
      }
      if (node.type !== 'Identifier' || !lazy.has(node.name) || shadowed(node.name, ancestors)) return;
      // `export default KEY` passes the function on. Whoever imports it makes the call.
      if (parent?.type === 'ExportDefaultDeclaration') return;
      if ((/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) || (parent?.type === 'VariableDeclarator' && parent.id === node) || parent?.type === 'ExportSpecifier') return;
      if (parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed) { if (parent.shorthand) edits.replace(parent.start, parent.end, `${node.name}: ${node.name}()`); return parent.shorthand ? false : undefined; }
      if (parent?.type === 'ObjectProperty' && parent.shorthand) return;
      edits.replace(node.start, node.end, `${node.name}()`);
    });
  }
}

/** What a data loader's `context` is read for. `undefined` when it is passed on whole. */
export function contextKeys(fn) {
  const [param] = fn.params;
  if (!param) return new Set();
  const target = param.type === 'AssignmentPattern' ? param.left : param;
  if (target.type === 'ObjectPattern') return target.properties.some((item) => item.type === 'RestElement') ? undefined : new Set(target.properties.map(keyOf));
  if (target.type !== 'Identifier') return undefined;
  const keys = new Set();
  let whole = false;
  walk(fn.body, (node, [parent]) => {
    if (node.type !== 'Identifier' || node.name !== target.name) return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.object === node && !parent.computed) keys.add(parent.property.name);
    else if (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node) return;
    else if (parent?.type === 'VariableDeclarator' && parent.id.type === 'ObjectPattern' && !parent.id.properties.some((item) => item.type === 'RestElement')) for (const item of parent.id.properties) keys.add(keyOf(item));
    else if (!isTypeOnly(parent)) whole = true;
  });
  return whole ? undefined : keys;
}
const isTypeOnly = (node) => /^TS(TypeQuery|QualifiedName)$/.test(node?.type ?? '');
export const fixedValue = (plan, file, node) => evaluate(node, plan.project.scopeAt(file, node));
