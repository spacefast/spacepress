// Data loaders and API handlers keep their JavaScript, with types cut out. In Node a file runs when it is
// first imported. PHP has no such moment, so each file's own code becomes one function that runs it from
// top to bottom, after the files it imports, once per request. Values it makes live in `state`.
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Edits, isFunction, keyOf, line, runsCode, unwrap, walk } from './ast.mjs';
import { claim } from './claim.mjs';
import { FRAMEWORK } from './client.mjs';
import { isImage, isScript, isStyle, manifestAt } from './project.mjs';
import { bound, declared, isType, reachable, units, uses } from './scope.mjs';
import { PROXY, PROXY_NAMES } from './proxy.mjs';
import { stripTypes } from './types.mjs';

const nameOf = (part) => part.type === 'ImportDefaultSpecifier' ? 'default' : part.type === 'ImportNamespaceSpecifier' ? '*' : part.imported.name ?? part.imported.value;
const text = (node) => node.name ?? node.value;
/** The name a file's unnamed default export gets. */
const MAIN = 'defaultExport';
const toward = (from, to) => { const path = posix.relative(posix.dirname(from), to); return path.startsWith('.') ? path : `./${path}`; };

/**
 * What `name` exported by `file` is, through any files that pass it on: { file, local } for a value the
 * file makes, { file, namespace } for `* as x`, { spec, name } for a package's, or undefined.
 */
export function origin(project, file, name, seen = new Set()) {
  const key = `${file}#${name}`;
  if (seen.has(key)) return undefined;
  seen.add(key);
  const { program, imports } = project.module(file);
  const local = (own) => {
    const at = declared(program).get(own);
    if (!at?.specifier) return at ? { file, local: own } : undefined;
    const item = imports.find(({ node }) => node === at.statement);
    const from = nameOf(at.specifier);
    if (!item.target) return { spec: item.source, name: from };
    if (!isScript(item.target)) return { asset: item.target, name: from };
    return from === '*' ? { file: item.target, namespace: true } : origin(project, item.target, from, seen);
  };
  for (const statement of program.body) {
    if (statement.exportKind === 'type') continue;
    if (statement.type === 'ExportDefaultDeclaration' && name === 'default') { const value = unwrap(statement.declaration); return value.type === 'Identifier' ? local(value.name) : { file, local: value.id && /Declaration$/.test(value.type) ? value.id.name : 'default' }; }
    if (statement.type !== 'ExportNamedDeclaration') continue;
    if (statement.declaration) { if (units(statement).some((unit) => bound(unit.declaration ?? unit).has(name))) return { file, local: name }; continue; }
    const part = statement.specifiers.find((item) => text(item.exported) === name);
    if (!part) continue;
    if (!statement.source) return local(text(part.local));
    const { target, source } = imports.find(({ node }) => node === statement);
    if (part.type === 'ExportNamespaceSpecifier') return target ? { file: target, namespace: true } : { spec: source, name: '*' };
    return target ? origin(project, target, text(part.local), seen) : { spec: source, name: text(part.local) };
  }
  if (name === 'default') return undefined;
  for (const { node, target, source } of imports) if (node?.type === 'ExportAllDeclaration' && node.exportKind !== 'type') {
    const found = target ? isScript(target) && origin(project, target, name, seen) : { spec: source, name };
    if (found) return found;
  }
  return undefined;
}

const READS = /^(map|filter|flatMap|flat|slice|concat|join|split|replace|replaceAll|trim|toLowerCase|toUpperCase|toString|toFixed|startsWith|endsWith|includes|indexOf|find|findIndex|some|every|reduce|repeat|padStart|padEnd|at|get|has|keys|values|entries|test|match|bind|toISOString|getTime|toJSON|forEach|toSorted|toReversed)$/;
/**
 * What running `root` when its file loads can do: `stops` when it may throw or reads the environment,
 * `touches` the project files and packages whose values it may change. Follows calls into other files.
 */
export function loadEffects(project, file, root, seen = new Set(), out = { stops: false, touches: new Set() }) {
  if (!root || seen.has(root)) return out;
  seen.add(root);
  const { program } = project.module(file);
  // `observer(function Page() { return <p /> })`: a component given to a wrapper runs when it is drawn, not now.
  const drawn = [];
  walk(root, (node, [parent]) => {
    if (isFunction(node) && /^(Optional)?CallExpression$/.test(parent?.type ?? '') && parent.arguments.includes(node) && draws(node)) { drawn.push(node); return false; }
    if (node.type === 'ThrowStatement') out.stops = true;
    if (node.type === 'MemberExpression' && node.object.name === 'process' && !(node.property.name === 'env' && /^(NEXT_PUBLIC_\w+|NODE_ENV)$/.test(parent?.object === node && !parent.computed ? parent.property.name : ''))) out.stops = true;
    return undefined;
  });
  for (const use of uses(program).found) {
    if (use.type || use.node.start < root.start || use.node.end > root.end || drawn.some((fn) => use.node.start >= fn.start && use.node.end <= fn.end)) continue;
    const at = declared(program).get(use.name);
    if (!at) continue;
    const from = at.specifier ? through(project, file, at) : { file, local: use.name };
    const home = from?.file ?? (from?.spec ? `package ${from.spec}` : undefined);
    if (home && !(at.unit === root && !use.write) && changes(use)) out.touches.add(home);
    if (!at.specifier) loadEffects(project, file, at.unit, seen, out);
    else if (from?.file && from.local) { const next = project.module(from.file).program; loadEffects(project, from.file, from.local === 'default' ? next.body.find((item) => item.type === 'ExportDefaultDeclaration') : declared(next).get(from.local)?.unit, seen, out); }
  }
  return out;
}
/** Whether a use may change the value: an assignment, a method that isn't known to only read, or handing it to a function. */
function changes({ node, write, path }) {
  if (write) return true;
  let at = node;
  for (let i = 0; i < path.length; i++) {
    const parent = path[i];
    if (/MemberExpression$/.test(parent.type) && parent.object === at) { at = parent; continue; }
    if (/^TS/.test(parent.type) || parent.type === 'ChainExpression') { at = parent; continue; }
    if (at !== node && ((parent.type === 'AssignmentExpression' && parent.left === at) || parent.type === 'UpdateExpression' || (parent.type === 'UnaryExpression' && parent.operator === 'delete'))) return true;
    if (/^(Optional)?CallExpression$/.test(parent.type) || parent.type === 'NewExpression') {
      if (parent.callee === at) return at !== node && !(at.property?.type === 'Identifier' && !at.computed && READS.test(at.property.name));
      return parent.arguments.includes(at);
    }
    return false;
  }
  return false;
}
/** Whether load-time code could be a check, for this file or for one it changes. */
export const mayMatter = (project, file, root) => { const { stops, touches } = loadEffects(project, file, root); return stops || touches.size > 0; };

/** Whether a function is a component: it returns markup of its own. */
export function draws(fn) {
  if (fn.async) return false;
  let markup = /^JSX/.test(unwrap(fn.body).type);
  walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement' && /^JSX/.test(unwrap(node.argument)?.type ?? '')) markup = true; return undefined; });
  return markup;
}
/** What an import binding refers to. */
export function through(project, file, { statement, specifier }) {
  const item = project.module(file).imports.find(({ node }) => node === statement);
  const name = nameOf(specifier);
  if (!item.target) return { spec: item.source, name };
  if (!isScript(item.target)) return { asset: item.target, name };
  return name === '*' ? { file: item.target, namespace: true } : origin(project, item.target, name);
}

/** The pieces of a file that did something when it loaded. */
export const atLoad = (program) => program.body.flatMap((statement) => {
  if (statement.type === 'ImportDeclaration' || isType(statement) || statement.type === 'EmptyStatement' || (/^Export/.test(statement.type) && (!statement.declaration || isType(statement.declaration)))) return [];
  return units(statement).filter((unit) => {
    const node = unit.declaration ?? unit;
    if (isFunction(node)) return false;
    if (/^Class/.test(node.type)) return node.body.body.some((item) => item.type === 'StaticBlock' || (item.static && /Property$/.test(item.type) && item.value && !isFunction(unwrap(item.value)))) || Boolean(node.superClass && node.superClass.type !== 'Identifier');
    if (unit.type === 'VariableDeclarator') return Boolean(unit.init) && !isFunction(unwrap(unit.init)) && runsCode(program, unit);
    return unit.type !== 'ExportDefaultDeclaration' || runsCode(program, unit);
  });
});

/**
 * Asks for `names` of a module as server JavaScript. Returns the file it will be written to.
 * `php` runs per request on the site. `node` runs once, before each build, as getStaticProps did.
 * `page` is a file that also holds a component, whose own code stays in the browser.
 */
export function serverScript(plan, file, names, target = 'php', { page = false } = {}) {
  plan.scripts ??= new Map();
  const key = `${target}:${file}`;
  let entry = plan.scripts.get(key);
  if (!entry) {
    const out = claim(plan, `${target === 'php' ? 'sp/components/data' : 'data'}/${file.replace(/^src\//, '').replace(/\[+(\.\.\.)?|\]+/g, '').replace(/\.\w+$/, '')}.${target === 'php' ? 'js' : 'mjs'}`, `script ${key}`);
    plan.scripts.set(key, entry = { file, target, out, page, names: new Set(), kept: new Set(), used: new Set(), imports: [], ready: false });
    if (target === 'php') plan.origins.set(out, file);
    plan.moved.add(file);
  }
  const fresh = [...names].filter((name) => !entry.names.has(name));
  for (const name of fresh) entry.names.add(name);
  if (fresh.length || !entry.ready) { entry.ready = true; reach(plan, entry); }
  return entry.out;
}

function reach(plan, entry) {
  const { project } = plan;
  const { file } = entry;
  const module = project.module(file);
  const { program } = module;
  entry.common = !program.body.some((item) => /^(Import|Export)/.test(item.type)) && /\b(module\.exports|exports\.\w+)\s*=|\brequire\(/.test(module.text);
  if (entry.common) { plan.block(file, 'a data loader or API handler uses this CommonJS file. Write it with import and export'); return; }
  const roots = new Set();
  const all = entry.names.has('*');
  for (const statement of program.body) {
    if (statement.exportKind === 'type' || statement.type === 'ImportDeclaration') continue;
    if (statement.type === 'ExportDefaultDeclaration') { if (all || entry.names.has('default')) roots.add(statement); } else if (statement.type === 'ExportNamedDeclaration' && statement.declaration) { for (const unit of units(statement)) if (all || [...bound(unit.declaration ?? unit)].some((name) => entry.names.has(name))) roots.add(unit); } else if (statement.type === 'ExportNamedDeclaration' && !statement.source) { for (const part of statement.specifiers) if (part.exportKind !== 'type' && (all || entry.names.has(text(part.exported)))) { const at = declared(program).get(text(part.local)); if (at && !at.specifier) roots.add(at.unit); else entry.used.add(text(part.local)); } }
  }
  // Names other files reach through their origin are asked for by their own name.
  for (const name of entry.names) { const at = declared(program).get(name); if (at && !at.specifier && !at.type) roots.add(at.unit); }
  // In a page's file, the component's own values stay behind unless one could be a check.
  entry.loads = new Set(atLoad(program).filter((unit) => !entry.page || (unit.type !== 'VariableDeclarator' && unit.type !== 'ExportDefaultDeclaration') || mayMatter(project, file, unit)));
  const found = reachable(program, [...roots, ...entry.loads]);
  for (const unit of found.kept) entry.kept.add(unit);
  for (const name of found.used) entry.used.add(name);
  entry.imports = [];
  for (const item of module.imports) {
    if (item.dynamic) {
      if (![...entry.kept].some((one) => one.start <= item.dynamic.start && one.end >= item.dynamic.end)) continue;
      if (entry.target === 'node' && item.target) serverScript(plan, item.target, ['*'], 'node');
      continue;
    }
    if (item.typeOnly) continue;
    const parts = item.node.type === 'ImportDeclaration' ? item.node.specifiers.filter((part) => part.importKind !== 'type') : [];
    const live = parts.filter((part) => entry.used.has(part.local.name));
    // TypeScript removes an import whose names nothing uses. In JavaScript the file still runs.
    const bare = item.node.type === 'ImportDeclaration' && (!item.node.specifiers.length || (item.target && /\.[cm]?jsx?$/.test(file) && !live.length && !entry.page));
    const passes = /^Export/.test(item.node.type);
    if (!live.length && !bare && !passes) continue;
    entry.imports.push({ ...item, live });
    if (!item.target || !isScript(item.target)) continue;
    serverScript(plan, item.target, [], entry.target);
    for (const part of live) if (nameOf(part) !== '*') ask(plan, origin(project, item.target, nameOf(part)), entry.target);
  }
  for (const use of namespaceUses(plan, entry)) ask(plan, use.from, entry.target);
  if (entry.target === 'node') for (const { node, target } of entry.imports) if (target && isScript(target) && (/^Export/.test(node.type) || node.specifiers.some((part) => part.type === 'ImportNamespaceSpecifier'))) serverScript(plan, target, node.type === 'ExportNamedDeclaration' ? node.specifiers.map((part) => part.local ? text(part.local) : '*') : ['*'], 'node');
}
const ask = (plan, from, target) => { if (from?.file) serverScript(plan, from.file, from.namespace ? [] : [from.local], target); };

/** Each `ns.name` a script reads, with what it refers to. `from` is undefined when it can't be told. */
function namespaceUses(plan, { file, kept }) {
  const { program } = plan.project.module(file);
  const out = [];
  for (const use of uses(program).found) {
    if (use.type || !kept.has(use.part)) continue;
    const at = declared(program).get(use.name);
    if (!at?.specifier) continue;
    let from = through(plan.project, file, at);
    if (!from?.namespace) continue;
    let node = use.node;
    let depth = 0;
    while (from?.namespace) {
      const parent = use.path[depth];
      const name = /MemberExpression$/.test(parent?.type ?? '') && parent.object === node ? parent.computed ? parent.property.type === 'StringLiteral' ? parent.property.value : undefined : parent.property.name : undefined;
      if (name === undefined) { from = undefined; break; }
      from = origin(plan.project, from.file, name);
      node = parent;
      depth += 1;
    }
    out.push({ use, node, from });
  }
  return out;
}

/** What must be a value in `state`, and what can stay a plain function or class beside it. */
function layoutOf(plan, entry) {
  const { program } = plan.project.module(entry.file);
  const written = new Set(uses(program).found.filter((use) => use.write && !use.type).map((use) => use.name));
  entry.state = new Set();
  entry.steps = [];
  for (const statement of program.body) for (const unit of units(statement)) {
    if (!entry.kept.has(unit) || statement.type === 'ImportDeclaration') continue;
    const node = unit.declaration ?? unit;
    if (isType(node) || node.type === 'EmptyStatement' || node.type === 'TSEnumDeclaration' || node.declare) continue;
    if (/^Export(Named|All)/.test(statement.type) && !statement.declaration) continue;
    const names = [...bound(node)];
    if (node.type === 'FunctionDeclaration' && !names.some((name) => written.has(name))) continue;
    if (unit.type === 'VariableDeclarator' && unit.id.type === 'Identifier' && isFunction(unwrap(unit.init)) && !written.has(unit.id.name)) continue;
    if (/^Class/.test(node.type) && node.id && !entry.loads.has(unit) && !written.has(node.id.name)) { const base = node.superClass?.name; const at = base && declared(program).get(base); if (!base || !at || at.specifier || /^Class/.test((at.unit.declaration ?? at.unit).type)) continue; }
    for (const name of statement.type === 'ExportDefaultDeclaration' && !node.id ? ['default'] : names) entry.state.add(name);
    entry.steps.push({ statement, unit, names });
  }
}

export function writeScripts(plan) {
  if (!plan.scripts) return;
  const entries = [...plan.scripts.values()].filter((entry) => !entry.common);
  const php = entries.filter((entry) => entry.target === 'php');
  for (const entry of php) layoutOf(plan, entry);
  const under = (entry) => entry.imports.map((item) => plan.scripts.get(`php:${item.target}`)).filter((other) => other && !other.common && other !== entry);
  const loaded = new Set(php.filter((entry) => entry.steps.length));
  for (let size = -1; size !== loaded.size;) { size = loaded.size; for (const entry of php) if (under(entry).some((other) => loaded.has(other))) loaded.add(entry); }
  php.forEach((entry, i) => { entry.load = loaded.has(entry) ? `loadFile${i + 1}` : undefined; entry.under = [...new Set(under(entry))].filter((other) => loaded.has(other)); });
  for (const entry of entries) plan.files.set(entry.out, entry.target === 'php' ? phpModule(plan, entry) : nodeModule(plan, entry));
  // Pages and routes get the function to call, and the one that runs its files first.
  for (const { out, script, name, live } of plan.runs ?? []) {
    const from = origin(plan.project, script, name);
    const own = plan.scripts.get(`php:${from?.file}`);
    if (!own || own.common) { plan.block(script, `can't tell what \`${name}\` is here. Write it as a function in this file`); continue; }
    const start = plan.scripts.get(`php:${script}`);
    const value = own.state.has(from.local);
    if (value) plan.files.set(own.out, `${plan.files.get(own.out).trimEnd()}\nexport function ${MAIN}(...args) { return ${own.load}()${/^[A-Za-z_$][\w$]*$/.test(from.local) ? `.${from.local}` : `[${JSON.stringify(from.local)}]`}(...args); }\n`);
    const lines = [`import { ${value ? MAIN : from.local === 'default' ? MAIN : from.local} as run${start === own && start.load ? `, ${start.load} as load` : ''} } from ${JSON.stringify(toward(out, own.out))};`];
    if (start !== own && start.load) lines.push(`import { ${start.load} as load } from ${JSON.stringify(toward(out, start.out))};`);
    const fill = (text) => text.replace('/*import run*/', lines.join('\n')).replaceAll('/*load*/', start.load ? ', load' : '');
    plan.files.set(out, fill(plan.files.get(out)));
    // data/build.mjs writes the page again with the same code.
    if (live) { live.imports = fill(live.imports); live.kept = fill(live.kept); }
  }
}

function common(plan, entry) {
  const module = plan.project.module(entry.file);
  const edits = new Edits(module.text);
  const block = (node, reason) => plan.block(`${entry.file}:${line(module.text, node.start)}`, reason);
  for (const unit of entry.kept) walk(unit, (node, [parent]) => {
    if (/^JSX(Element|Fragment)$/.test(node.type)) { block(node, 'a data loader can\'t build React elements'); return false; }
    if (node.type === 'MemberExpression' && parent?.type !== undefined && node.object.type === 'MemberExpression' && node.object.object.name === 'process' && node.object.property.name === 'env' && !node.computed && /^NEXT_PUBLIC_/.test(node.property.name)) {
      const to = node.property.name.replace('NEXT_PUBLIC_', 'PUBLIC_');
      plan.env.add(`${node.property.name} → ${to}`);
      edits.replace(node.property.start, node.property.end, to);
    }
    environment(node, module.text, edits, block, entry.target === 'php' ? '"production"' : undefined);
    return undefined;
  });
  return { module, edits, block, program: module.program };
}
/** Variables that a host or Next.js sets by itself. */
export const HOSTS = /^(NEXT_PUBLIC_)?(VERCEL|NETLIFY|CF_PAGES|RAILWAY|RENDER|FLY|HEROKU|AWS_(LAMBDA|EXECUTION|AMPLIFY|BRANCH)|AMPLIFY|K_(SERVICE|REVISION|CONFIGURATION)|GAE|DENO_DEPLOYMENT|DYNO|COOLIFY|ZEABUR|KOYEB)(_\w+)?$|^(NEXT_RUNTIME|NEXT_PHASE|CONTEXT|DEPLOY_(URL|PRIME_URL|ID|CONTEXT)|BRANCH|COMMIT_REF|HEAD|PULL_REQUEST|IS_PULL_REQUEST|CI|NOW_(REGION|URL|GITHUB_\w+))$/;
export const hosted = (name) => `only your current host or Next.js sets ${name}. A check that needs it would stop running. Use a variable of your own, and set it where the site runs`;
/** Next.js and Vite set NODE_ENV. Nothing sets it for PHP, so a check meant for production would stop running. */
export function environment(node, source, edits, block, production) {
  if (!/^(Optional)?MemberExpression$/.test(node.type) || !/^process\??\.env\b|^import\.meta\.env\b/.test(source.slice(node.start, node.end))) return;
  const [, name] = /^(?:process\??\.env|import\.meta\.env)\s*(?:\??\.\s*(\w+)|(?:\?\.)?\[\s*["'](\w+)["']\s*\])$/.exec(source.slice(node.start, node.end))?.filter((part, i) => !i || part) ?? [];
  const said = /^import/.test(source.slice(node.start, node.end)) || name === 'NODE_ENV';
  if (said && /^(NODE_ENV|MODE|PROD|DEV|SSR)$/.test(name ?? '') && !production) return;
  if (name === 'NODE_ENV' || (said && name === 'MODE')) edits.replace(node.start, node.end, production);
  else if (/^import/.test(source.slice(node.start, node.end)) && /^(PROD|DEV|SSR)$/.test(name ?? '')) edits.replace(node.start, node.end, `(${production} ${name === 'DEV' ? '!==' : '==='} "production")`);
  else if (HOSTS.test(name ?? '')) block(node, hosted(name));
}
function packageImport(plan, entry, item, block, spec = item.source) {
  // A proxy's own next/server is a file beside it.
  if (item.source === 'next/server' && plan.proxy !== undefined && item.live.every((part) => part.type === 'ImportSpecifier' && PROXY_NAMES.has(text(part.imported)))) return `import { ${item.live.map((part) => text(part.imported) === part.local.name ? part.local.name : `${text(part.imported)} as ${part.local.name}`).join(', ')} } from ${JSON.stringify(toward(entry.out, PROXY))};`;
  if (FRAMEWORK.test(item.source)) { block(item.node, `${item.live.map((part) => part.local.name).join(', ') || 'this import'} from ${item.source} has no equivalent in a data loader`); return ''; }
  const main = item.live.find((part) => part.type === 'ImportDefaultSpecifier');
  const all = item.live.find((part) => part.type === 'ImportNamespaceSpecifier');
  const names = item.live.filter((part) => part.type === 'ImportSpecifier').map((part) => text(part.imported) === part.local.name ? part.local.name : `${part.imported.type === 'StringLiteral' ? JSON.stringify(part.imported.value) : part.imported.name} as ${part.local.name}`);
  const list = [main?.local.name, all && `* as ${all.local.name}`, names.length && `{ ${names.join(', ')} }`].filter(Boolean).join(', ');
  return `import ${list ? `${list} from ` : ''}${JSON.stringify(spec)};`;
}
const plainText = (plan, entry, code, block) => {
  const { text: out, why } = stripTypes(code, plan.project.module(entry.file).program, entry.kept, plan.project.root, entry.file);
  if (why) block({ start: 0 }, why);
  return out;
};

function phpModule(plan, entry) {
  const { module, edits, block, program } = common(plan, entry);
  const own = declared(program);
  const taken = new Set([...own.keys(), ...uses(program).globals]);
  walk(program, (node) => { if (node.type === 'Identifier') taken.add(node.name); });
  for (const name of [MAIN, ...(entry.load ? [entry.load] : [])]) if (taken.has(name)) block(program, `rename \`${name}\` in this file, which the import needs for itself`);
  const fresh = (name) => { let made = name; while (taken.has(made)) made = `${made}_`; taken.add(made); return made; };
  const state = fresh('state');
  const field = (name) => /^[A-Za-z_$][\w$]*$/.test(name) ? `.${name}` : `[${JSON.stringify(name)}]`;
  const lines = new Set();
  const constants = [];
  const loads = new Map();
  const loadName = (other) => { if (other === entry) return entry.load; if (!loads.has(other)) { const as = taken.has(other.load) ? fresh(other.load) : other.load; loads.set(other, as); lines.add(`import { ${other.load}${as === other.load ? '' : ` as ${as}`} } from ${JSON.stringify(toward(entry.out, other.out))};`); } return loads.get(other); };
  for (const other of entry.under) loadName(other);
  /** Code for a value another script makes, reading it when it is used as an import would. */
  const imported = (from, wanted) => {
    if (from.spec) { const as = fresh(wanted); lines.add(from.name === 'default' ? `import ${as} from ${JSON.stringify(from.spec)};` : from.name === '*' ? `import * as ${as} from ${JSON.stringify(from.spec)};` : `import { ${from.name} as ${as} } from ${JSON.stringify(from.spec)};`); return as; }
    const other = plan.scripts.get(`php:${from.file}`);
    if (!other || other.common) return undefined;
    if (other === entry) return other.state.has(from.local) ? `${state}${field(from.local)}` : from.local === 'default' ? MAIN : from.local;
    if (other.state.has(from.local)) return `${loadName(other)}()${field(from.local)}`;
    const name = from.local === 'default' ? MAIN : from.local;
    const as = fresh(wanted);
    lines.add(`import { ${name}${as === name ? '' : ` as ${as}`} } from ${JSON.stringify(toward(entry.out, other.out))};`);
    return as;
  };
  const values = new Map();
  for (const item of entry.imports) {
    if (item.target && !isScript(item.target)) {
      if (isStyle(item.target) || !item.live.length) continue;
      if (/\.json$/.test(item.target) && item.live.every((part) => part.type === 'ImportDefaultSpecifier')) constants.push(`const ${item.live[0].local.name} = ${JSON.stringify(plan.project.json(item.target))};`); else block(item.node, `a data loader can't import ${posix.basename(item.target)}`);
      continue;
    }
    if (!item.target) {
      if (/^Export/.test(item.node.type)) continue;
      if (!item.live.length) { block(item.node, `${item.source} runs its own code when it loads, which PHP can't do for a package it can't see used`); continue; }
      const text = packageImport(plan, entry, item, block);
      if (text) lines.add(text);
      continue;
    }
    for (const part of item.live) if (nameOf(part) !== '*') {
      const from = origin(plan.project, item.target, nameOf(part));
      if (!from) { block(item.node, `${item.target} has no export named ${nameOf(part)}`); continue; }
      if (from.namespace) continue;
      if (from.asset) { block(item.node, `a data loader can't import ${posix.basename(from.asset)}`); continue; }
      taken.delete(part.local.name);
      values.set(part.local.name, imported(from, part.local.name) ?? part.local.name);
    }
  }
  const spaces = new Map(namespaceUses(plan, entry).map((item) => [item.use.node, item]));
  for (const use of uses(program).found) {
    if (use.type || !entry.kept.has(use.part)) continue;
    const { node, parent, name } = use;
    let code;
    if (spaces.has(node)) {
      const item = spaces.get(node);
      const made = item.from && (item.from.file || item.from.spec) ? imported(item.from, item.from.local && item.from.local !== 'default' ? item.from.local : name) : undefined;
      if (!made) { block(node, `import what you need from this module by name. The importer can't tell which of its values \`${name}\` stands for here`); continue; }
      edits.replace(item.node.start, item.node.end, made);
      continue;
    }
    if (values.has(name)) code = values.get(name);
    else if (entry.state.has(name)) {
      // A pattern's own names are local until the whole pattern is read.
      if (use.part.type === 'VariableDeclarator' && use.part.id.type !== 'Identifier' && node.start < use.part.id.end && bound(use.part.id).has(name)) continue;
      code = `${state}${field(name)}`;
    }
    if (!code || code === name) continue;
    if (parent.type === 'ExportSpecifier') continue;
    const holder = use.path.find((item) => item.type === 'ObjectProperty');
    if (holder?.shorthand && (holder.value === node || (holder.value.type === 'AssignmentPattern' && holder.value.left === node))) edits.replace(node.start, node.end, `${name}: ${code}`);
    else edits.replace(node.start, node.end, code);
  }
  for (const item of module.imports) if (item.dynamic && [...entry.kept].some((one) => one.start <= item.dynamic.start && one.end >= item.dynamic.end)) block(item.dynamic, 'PHP can\'t load a module at runtime. Import it at the top of the file');
  const running = plan.serverCode.get(entry.file) ?? plan.serverCode.set(entry.file, new Set()).get(entry.file);
  for (const unit of entry.kept) running.add(unit);
  for (const use of uses(program).found) {
    if (use.type || !entry.kept.has(use.part)) continue;
    const at = own.get(use.name);
    const kind = at && !at.specifier && (at.statement.declaration ?? at.statement).kind;
    if (use.write && kind === 'const') block(use.node, `${use.name} is a const, so this line throws when it runs`);
    if (use.parent.type === 'ExportDefaultDeclaration' && uses(program).found.some((other) => other.name === use.name && other.write)) block(use.node, `the default export keeps ${use.name}'s first value, which later changes don't reach. Export a function that returns it`);
    // Node throws when code at the top of a file uses a const from further down.
    if ((kind || /^Class/.test((at?.unit.declaration ?? at?.unit)?.type ?? '')) && at.unit.start > use.part.start && !use.path.some((node) => node.start >= use.part.start && (isFunction(node) || /Method$/.test(node.type)))) block(use.node, `${use.name} is used before the line that makes it`);
  }
  const stepped = new Set(entry.steps.map((item) => item.unit));
  const plain = [];
  for (const statement of program.body) for (const unit of units(statement)) {
    if (!entry.kept.has(unit) || stepped.has(unit) || statement.type === 'ImportDeclaration') continue;
    const node = unit.declaration ?? unit;
    if (isType(node) || node.declare || (/^Export/.test(statement.type) && !statement.declaration)) continue;
    if (unit.type === 'VariableDeclarator') plain.push(`export const ${edits.render(unit.start, unit.end)};`);
    else if (unwrap(node).type === 'Identifier') continue;
    else if (statement.type === 'ExportDefaultDeclaration') plain.push(node.id ? `export ${edits.render(node.start, node.end)}` : `export const ${MAIN} = ${node.extra?.parenthesized ? `(${edits.render(node.start, node.end)})` : edits.render(node.start, node.end)};`);
    else plain.push(`export ${edits.render(node.start, node.end)}`);
  }
  const steps = entry.steps.map(({ statement, unit, names }) => {
    const code = (node) => node.extra?.parenthesized ? `(${edits.render(node.start, node.end)})` : edits.render(node.start, node.end);
    if (unit.type === 'VariableDeclarator') {
      if (unit.id.type === 'Identifier') return unit.init ? `${state}${field(unit.id.name)} = ${code(unit.init)};` : `${state}${field(unit.id.name)} = undefined;`;
      return `{ const ${code(unit)}; ${names.map((name) => `${state}${field(name)} = ${name};`).join(' ')} }`;
    }
    const node = unit.declaration ?? unit;
    if (statement.type === 'ExportDefaultDeclaration') return `${state}${field(node.id?.name ?? 'default')} = ${code(node)};`;
    return names.length ? `${state}${field(names[0])} = ${code(node)};` : code(node);
  });
  const body = [...constants, ...plain];
  if (entry.load) body.push(`let ${state};\n/** Runs this file's own code, once per request, after the files it imports. */\nexport function ${entry.load}() {\n  if (${state}) return ${state};\n  ${state} = {};\n  ${[...entry.under.map((other) => `${loads.get(other)}();`), ...steps].join('\n  ')}\n  return ${state};\n}`);
  return `${[...lines].join('\n')}${lines.size ? '\n\n' : ''}${plainText(plan, entry, body.join('\n\n'), block)}\n`;
}

/** Node runs files as they are, so this one keeps its shape, without what no loader needs. */
function nodeModule(plan, entry) {
  const { module, edits, block, program } = common(plan, entry);
  const parts = [];
  for (const item of entry.imports) {
    if (item.target && !isScript(item.target)) {
      if (isStyle(item.target) || !item.live.length) continue;
      // Its address is only known on the site. data/content.mjs refuses an answer that holds this one.
      if (isImage(item.target) && item.live.every((part) => part.type === 'ImportDefaultSpecifier')) { parts.push(`const ${item.live[0].local.name} = { src: ${JSON.stringify(`/spacepress-image/${item.target}`)}, get width() { throw new Error("this image's size isn't known in the build"); }, get height() { throw new Error("this image's size isn't known in the build"); } };`); continue; }
      if (/\.json$/.test(item.target) && item.live.every((part) => part.type === 'ImportDefaultSpecifier')) parts.push(`const ${item.live[0].local.name} = ${JSON.stringify(plan.project.json(item.target))};`); else block(item.node, `a data loader can't import ${posix.basename(item.target)}`);
      continue;
    }
    const other = item.target && plan.scripts.get(`node:${item.target}`);
    if (item.target && (!other || other.common)) continue;
    if (item.source === 'next/server' && item.live.every((part) => /^Next(Response|Request)$/.test(nameOf(part)))) { for (const part of item.live) parts.push(`const ${part.local.name} = ${nameOf(part).slice(4)};`); continue; }
    const spec = other ? toward(entry.out, other.out) : nodePath(plan.project, item.source);
    if (item.node.type === 'ImportDeclaration') parts.push(other ? packageImport(plan, entry, { ...item, source: spec }, block, spec) : packageImport(plan, entry, item, block, spec));
    else if (item.node.type === 'ExportAllDeclaration') parts.push(`export * from ${JSON.stringify(spec)};`);
    else parts.push(`export { ${item.node.specifiers.filter((part) => part.exportKind !== 'type').map((part) => part.type === 'ExportNamespaceSpecifier' ? `* as ${text(part.exported)}` : `${text(part.local)} as ${text(part.exported)}`).join(', ')} } from ${JSON.stringify(spec)};`.replace(/export \{ (\* as [^,}]+) \}/, 'export $1'));
  }
  for (const item of module.imports) if (item.dynamic && item.target) { const other = plan.scripts.get(`node:${item.target}`); if (other) edits.replace(item.dynamic.start, item.dynamic.end, JSON.stringify(toward(entry.out, other.out))); }
  const passed = [];
  for (const statement of program.body) {
    if (statement.type === 'ImportDeclaration' || isType(statement)) continue;
    if (statement.type === 'ExportNamedDeclaration' && !statement.declaration) { if (!statement.source && statement.exportKind !== 'type') for (const part of statement.specifiers) if (part.exportKind !== 'type' && (entry.used.has(text(part.local)) || [...entry.kept].some((unit) => bound(unit.declaration ?? unit).has(text(part.local))))) passed.push(`${text(part.local)} as ${text(part.exported)}`); continue; }
    const list = units(statement).filter((unit) => entry.kept.has(unit));
    if (!list.length) continue;
    const node = statement.declaration ?? statement;
    if (node.type === 'VariableDeclaration') parts.push(`${statement.declaration ? 'export ' : ''}${node.kind} ${list.map((unit) => edits.render(unit.start, unit.end)).join(', ')};`); else if (!isType(node)) parts.push(edits.render(statement.start, statement.end));
  }
  if (passed.length) parts.push(`export { ${passed.join(', ')} };`);
  return `${plainText(plan, entry, parts.filter(Boolean).join('\n'), block)}\n`;
}

/** Bundlers find `pkg/dist/file`. Node needs the extension when the package lists no exports. */
function nodePath(project, spec) {
  const parts = spec.split('/');
  const base = parts.slice(0, spec.startsWith('@') ? 2 : 1).join('/');
  if (spec === base || spec.startsWith('node:')) return spec;
  const home = join(project.root, 'node_modules', base);
  if (!existsSync(join(home, 'package.json')) || manifestAt(home).exports) return spec;
  return ['', '.js', '.mjs', '.cjs', '/index.js'].map((end) => spec + end).find((name) => /\.\w+$/.test(name) && existsSync(join(project.root, 'node_modules', name))) ?? spec;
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
    else if (/MemberExpression$/.test(parent?.type ?? '') && parent.property === node && !parent.computed) return;
    else if (parent?.type === 'VariableDeclarator' && parent.id.type === 'ObjectPattern' && !parent.id.properties.some((item) => item.type === 'RestElement')) for (const item of parent.id.properties) keys.add(keyOf(item));
    else if (!/^TS(TypeQuery|QualifiedName)$/.test(parent?.type ?? '')) whole = true;
  });
  return whole ? undefined : keys;
}
