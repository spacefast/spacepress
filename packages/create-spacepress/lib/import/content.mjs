// Content read from the project's own files with node:fs, and route handlers that only ever answered from the build.
// Neither can run in PHP, so data/content.mjs runs them before each build and writes their answers as data. Here the
// functions that read files are found, and replaced by ones that look the answer up.
import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { Edits, isFunction, line, source, unwrap, walk } from './ast.mjs';
import { claim, claimRoute } from './claim.mjs';
import { Project, isScript, relativeImport } from './project.mjs';
import { bound, declared, isType, reachable, units, uses } from './scope.mjs';
import { serverScript, writeScripts } from './serverjs.mjs';

export const CONTENT = 'data/content.mjs';
const LIST = 'data/content-list.mjs';
const GETTERS = 'data/getters.mjs';
const FILES = /^(node:)?fs(\/promises)?$/;
/** Node's own modules PHP has too. */
const SHARED = /^(node:)?(path|url|util|buffer|crypto|querystring|events|string_decoder)$/;
const template = (name) => readFileSync(new URL(`./files/${name}`, import.meta.url), 'utf8');

/** The app as written, for code that Node runs. The rest of the import sees getters that look their answer up. */
function original(plan) {
  if (!plan.source) {
    // A project may have its own content.ts or getters.ts. Give its Node
    // script a distinct name before the build scripts claim their files.
    for (const file of [CONTENT, LIST, GETTERS]) claimRoute(plan, file, 'content build');
    const project = Object.assign(Object.create(Project.prototype), plan.project, { cache: new Map(plan.project.cache), loads: undefined });
    plan.source = Object.assign(Object.create(plan), { project, scripts: new Map([...plan.scripts ?? []].filter(([key]) => key.startsWith('node:'))), runs: undefined, source: undefined });
  }
  return plan.source;
}

/** The files `from` runs on the server, itself included. */
function reached(project, from) {
  const seen = new Set();
  const queue = [...from];
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file) || !isScript(file) || project.module(file).client) continue;
    seen.add(file);
    for (const item of project.module(file).imports) if (item.target && !item.typeOnly) queue.push(item.target);
  }
  return seen;
}

/** Replaces each function that reads content files. `entries` are the files the framework runs by name. */
export function readContent(plan, entries) {
  const { project } = plan;
  const files = [...reached(project, entries)].filter((file) => !entries.includes(file) && project.module(file).imports.some((item) => FILES.test(item.source) && !item.typeOnly));
  for (const file of files) replace(plan, file);
  // These hold what was read from the files before.
  if (plan.content) { project.loads = undefined; project.constants = undefined; }
}

function replace(plan, file) {
  const { project } = plan;
  const { program, text, imports, jsx } = project.module(file);
  const block = (node, reason) => plan.block(`${file}:${line(text, node.start)}`, reason);
  const names = new Set(imports.filter((item) => FILES.test(item.source)).flatMap((item) => (item.node?.specifiers ?? []).map((part) => part.local.name)));
  const all = program.body.flatMap((statement) => /^Import/.test(statement.type) || isType(statement.declaration ?? statement) ? [] : units(statement).map((unit) => ({ statement, unit })));
  const reads = all.filter(({ unit }) => [...reachable(program, [unit]).used].some((name) => names.has(name)));
  if (!reads.length) return;
  const refuse = (node, reason) => { block(node, reason); return undefined; };
  if (jsx) return refuse(reads[0].unit, 'this file reads files and draws markup. Move the functions that read into a file of their own');
  const listed = new Set(program.body.flatMap((statement) => statement.type === 'ExportNamedDeclaration' && !statement.source ? statement.specifiers.map((part) => part.local.name) : []));
  const getters = [];
  for (const { statement, unit } of reads) {
    const fn = unit.type === 'VariableDeclarator' ? unwrap(unit.init) : unit.declaration ?? unit;
    const [name] = bound(unit.declaration ?? unit);
    if (!/^Export/.test(statement.type) && !listed.has(name)) { if (isFunction(fn)) continue; return refuse(unit, 'this reads a file when it loads. Move it into an exported function'); }
    if (!isFunction(fn) || !name || fn.generator) return refuse(unit, 'write this as an exported function with a name. It reads files, which the site can only do before it is built');
    if (fn.params.some((param) => param.type !== 'Identifier' || !/^TSStringKeyword$/.test(param.typeAnnotation?.typeAnnotation.type ?? 'TSStringKeyword'))) return refuse(fn, `${name}() reads files, so its answers are worked out before the build, for each file there is. Give it only text parameters that become part of the path, and do the rest in another function`);
    getters.push({ statement, unit, fn, name });
  }
  // The same moment and machine would answer every visitor.
  for (const unit of new Set(getters.flatMap(({ unit }) => [...reachable(program, [unit]).kept]))) walk(unit, (node, [parent]) => {
    const now = (node.type === 'NewExpression' && node.callee.name === 'Date' && !node.arguments.length) || (node.type === 'MemberExpression' && ((node.object.name === 'Date' && node.property.name === 'now') || (node.object.name === 'Math' && node.property.name === 'random')));
    if (now) block(node, 'this function reads content files, so it runs before the build. The time or a random value there would be the same for every visitor. Read it in the function that calls this one');
    if (node.type === 'MetaProperty' || (node.type === 'Identifier' && /^__(dirname|filename)$/.test(node.name))) block(node, 'this file moves, so a path that starts from it would change. Start the path from process.cwd()');
    if (node.type === 'MemberExpression' && node.object.name === 'process' && node.property.name === 'env' && !(parent?.type === 'MemberExpression' && parent.property.name === 'NODE_ENV')) block(node, 'this function reads content files, so it runs before the build, where this variable can have another value than on the site. Read it in the function that calls this one');
  });
  original(plan);
  const as = (name) => `${name}Text`;
  const out = claim(plan, `sp/components/data/content/${file.replace(/^src\//, '').replace(/\.\w+$/, '')}.ts`, `content ${file}`);
  const script = serverScript(plan.source, file, getters.map(({ name }) => name), 'node');
  (plan.content ??= []).push({ from: file, out, script, getters: getters.map(({ name, fn }) => ({ name, as: as(name), params: fn.params.length, untyped: !fn.returnType })) });
  // Something to compile against until data/content.mjs has run.
  plan.files.set(out, `// Written by ${CONTENT} from the app's content files. Change those instead.\n${getters.map(({ name, fn }) => `${fn.returnType ? '' : `export type ${as(name)}Value = string;\n`}export function ${as(name)}(${fn.params.map((_, i) => `part${i}: string`).join(', ')}): string { return "null"; }\n`).join('')}`);
  project.known.add(out);
  project.cache.set(out, project.inspect(out, plan.files.get(out)));
  plan.server.set(out, out);
  plan.serverCode.set(out, new Set(['all']));
  const edits = new Edits(text);
  for (const { fn, name } of getters) {
    const wanted = fn.returnType?.typeAnnotation;
    const promised = wanted?.type === 'TSTypeReference' && wanted.typeName.name === 'Promise' ? (wanted.typeArguments ?? wanted.typeParameters)?.params[0] : undefined;
    const type = wanted ? text.slice((promised ?? wanted).start, (promised ?? wanted).end) : `${as(name)}Value`;
    const undefinable = /\bundefined\b/.test(type);
    const call = `${as(name)}(${fn.params.map((param) => param.name).join(', ')})`;
    if (!wanted) edits.insert(fn.type === 'ArrowFunctionExpression' ? headEnd(text, fn) : fn.body.start, fn.type === 'ArrowFunctionExpression' ? `: ${fn.async ? `Promise<${type}>` : type}` : `: ${fn.async ? `Promise<${type}>` : type} `);
    for (const param of fn.params) if (!param.typeAnnotation) edits.insert(param.end, ': string');
    edits.replace(fn.body.start, fn.body.end, undefinable ? `{\n  const text = ${call};\n  return text === undefined ? undefined : (JSON.parse(text) as ${type});\n}` : `{\n  return JSON.parse(${call} ?? "null") as ${type};\n}`);
  }
  // What only the getters used goes with them, and so does an exported value nothing else asks for.
  const inside = new Set(getters.map(({ unit }) => unit));
  const asked = new Set(project.files.filter((other) => other !== file && isScript(other)).flatMap((other) => { try { return project.module(other).imports.filter((item) => item.target === file).flatMap((item) => item.names); } catch { return []; } }));
  const stays = (statement, unit) => inside.has(unit) || (/^Export/.test(statement.type) && (asked.has('*') || [...bound(unit.declaration ?? unit)].some((name) => asked.has(name)) || unit.type === 'ExportDefaultDeclaration'));
  const kept = reachable(program, all.filter(({ statement, unit }) => stays(statement, unit) && !inside.has(unit)).map(({ unit }) => unit));
  for (const statement of program.body) {
    if (statement.type === 'ImportDeclaration') { if (statement.importKind !== 'type' && statement.specifiers.length && !statement.specifiers.some((part) => kept.used.has(part.local.name) || uses(program).found.some((use) => use.type && use.name === part.local.name))) edits.remove(statement); continue; }
    if (isType(statement.declaration ?? statement) || (/^Export/.test(statement.type) && !statement.declaration)) continue;
    const list = units(statement);
    if (list.every((unit) => !inside.has(unit) && !kept.kept.has(unit) && !stays(statement, unit))) edits.remove(statement);
  }
  edits.insert(program.body[0].start, `import { ${getters.flatMap(({ name, fn }) => [as(name), ...(fn.returnType ? [] : [`type ${as(name)}Value`])]).join(', ')} } from ${JSON.stringify(relativeImport(file, out))};\n`);
  project.cache.set(file, project.inspect(file, edits.render()));
  return undefined;
}
/** Where an arrow function's parameter list ends. */
const headEnd = (text, fn) => { const arrow = text.lastIndexOf('=>', fn.body.start); return text.slice(0, arrow).trimEnd().length; };

/**
 * A handler with `dynamic = "force-static"`, whose GET ran in the build. True when it was taken over: its code needs
 * Node, or it answers only the addresses it lists.
 */
export function builtHandler(plan, file, route, out) {
  const { project } = plan;
  const { program } = project.module(file);
  const named = (name) => declared(program).get(name)?.unit;
  const fixed = (name) => { const init = unwrap(named(name)?.init); return init?.value; };
  if (fixed('dynamic') !== 'force-static' || !named('GET') || ['POST', 'PUT', 'PATCH', 'DELETE'].some(named)) return false;
  const params = [...route.matchAll(/(\[?)\[(\.\.\.)?([^\]]+)\]/g)].map(([, , rest, name]) => ({ name, rest: Boolean(rest) }));
  if (params.length && !(named('generateStaticParams') && fixed('dynamicParams') === false)) return false;
  const node = [...reached(project, [file])].some((one) => project.module(one).imports.some((item) => !item.target && !item.typeOnly && !/^next(\/|$)/.test(item.source) && !SHARED.test(item.source)));
  if (!params.length && !node) return false;
  original(plan);
  const at = `${out}/route.ts`;
  claimRoute(plan, at, file);
  const answers = claim(plan, `sp/components/data/routes/${file.replace(/^src\//, '').replace(/\[+(\.\.\.)?|\]+/g, '').replace(/\.\w+$/, '')}.ts`, `answers ${file}`);
  const script = serverScript(plan.source, file, ['GET', ...(params.length ? ['generateStaticParams'] : [])], 'node');
  (plan.built ??= []).push({ from: file, out: answers, script, params, path: `/${route.split('/').filter((part) => part && !/^\(.*\)$/.test(part)).join('/')}` });
  plan.origins.set(at, file);
  plan.moved.add(file);
  plan.files.set(answers, `// Written by ${CONTENT}. Change ${file} instead.\nexport const answers: Record<string, { status: number; headers: Record<string, string>; body: string }> = {};\n`);
  const key = params.length ? `[${params.map(({ name }) => `request.params[${JSON.stringify(name)}] ?? ""`).join(', ')}].join("\\n")` : '""';
  const request = params.length ? 'request: RouteRequest' : '';
  const types = params.length ? 'import type { RouteRequest } from "spacepress/app";\n' : '';
  plan.files.set(at, `/// <reference lib="es2022.object" />\n${types}import { answers } from ${JSON.stringify(relativeImport(at, answers))};\n\nexport const access = "anyone";\n\n// ${file} ran in the build, and still does: ${CONTENT} writes its answers.\nexport async function GET(${request}) {\n  const key = ${key};\n  const found = Object.hasOwn(answers, key) ? answers[key] : undefined;\n  if (!found) return new Response("Not Found", { status: 404 });\n  return new Response(new Uint8Array(Buffer.from(found.body, "base64")), { status: found.status, headers: found.headers });\n}\n`);
  return true;
}

/** Writes what Node runs before the build, once every file it needs is known. */
export function writeContent(plan) {
  if (plan.source) writeScripts(plan.source);
  if (!plan.content && !plan.built) return;
  const path = (script) => `./${posix.relative('data', script)}`;
  const load = (script) => `() => import(${JSON.stringify(path(script))})`;
  // A message names the file the author knows.
  const names = Object.fromEntries([...plan.source?.scripts.values() ?? []].filter(({ target }) => target === 'node').map((entry) => [entry.out, entry.file]));
  plan.files.set(CONTENT, template('content.mjs'));
  if (plan.content) plan.files.set(GETTERS, template('getters.mjs'));
  plan.files.set(LIST, `// What ${CONTENT} runs: the functions that read content files, and the handlers that answer from the build.\nexport const files = [\n${(plan.content ?? []).map(({ from, out, script, getters }) => `  { from: ${source(from)}, out: ${source(out)}, load: ${JSON.stringify(path(script))}, getters: ${JSON.stringify(getters)} },\n`).join('')}];\nexport const routes = [\n${(plan.built ?? []).map(({ from, out, script, params, path }) => `  { from: ${source(from)}, out: ${source(out)}, path: ${source(path)}, params: ${JSON.stringify(params)}, load: ${load(script)} },\n`).join('')}];\n/** The app's own file behind each script here. */\nexport const names = ${JSON.stringify(names, null, 2)};\n`);
  if (plan.content) plan.note(CONTENT, `reads the content files behind ${plan.content.flatMap((item) => item.getters.map(({ name }) => `${name}()`)).slice(0, 4).join(', ')}${plan.content.flatMap((item) => item.getters).length > 4 ? ', …' : ''} before each build, and in "dev" when one changes. The site carries the answers in its PHP code, which visitors can't open`);
  for (const { from } of plan.built ?? []) plan.note(from, 'still runs in Node before each build, as `force-static` asked. The site sends the answers it gave, and 404 for any other address. Variables it reads count as they are where the build runs');
}
