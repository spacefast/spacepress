// middleware.ts and proxy.ts: they run before every request, and often decide who sees a page. The app's own code
// keeps running, against files/next-proxy.js in place of next/server. Whatever that file lacks is refused here.
import { readFileSync } from 'node:fs';
import { evaluate, isFunction, line, unwrap, walk } from './ast.mjs';
import { relativeImport } from './project.mjs';
import { declared } from './scope.mjs';
import { origin, serverScript } from './serverjs.mjs';

export const PROXY = 'sp/components/data/next-proxy.js';
const proxySource = readFileSync(new URL('./files/next-proxy.js', import.meta.url), 'utf8');
/** What next/server gives a proxy that the stand-in has too. */
export const PROXY_NAMES = new Set(['NextResponse', 'NextRequest', 'NextURL']);
/** Settings of the old host, which say nothing about which requests the file runs for. */
const HOST_SETTINGS = new Set(['runtime', 'regions', 'preferredRegion', 'maxDuration', 'unstable_allowDynamic']);
/** Names in Next.js's request that hold something about the visitor or the request SpacePress can't give. */
const NO_REQUEST = /^(ip|geo|signal|formData|arrayBuffer|blob|bytes|page|ua|buildId)$/;
/** Files browsers fetch for a page. They hold nothing a check would hide. */
const FOR_PAGES = /\.(css|m?js|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|eot|webmanifest)$/i;

/** The proxy file Next.js runs, if the app has one. */
export const isProxy = (file) => /^(src\/)?(middleware|proxy)\.[cm]?[jt]sx?$/.test(file);

export function proxyFile(plan, file) {
  const { project } = plan;
  const module = project.module(file);
  const at = (node) => `${file}:${line(module.text, node.start)}`;
  const own = /proxy\.\w+$/.test(file) ? 'proxy' : 'middleware';
  const name = [own, 'default'].find((one) => origin(project, file, one));
  if (!name) { plan.block(file, `Next.js runs the function this file exports as \`${own}\` or as its default, and the importer finds neither. Export it by that name`); return; }
  const read = settings(plan, file, module, at);
  if (!read) return;
  const { matcher } = read;
  const script = serverScript(plan, file, [name]);
  plan.proxy = file;
  const reached = [...plan.scripts.values()].filter((entry) => entry.target === 'php' && uses(plan, script, entry.out)).map((entry) => entry.file);
  for (const one of new Set([file, ...reached])) {
    const found = project.module(one);
    walk(found.program, (node, [parent]) => {
      if (node.type === 'BinaryExpression' && node.operator === 'instanceof' && node.right.name === 'Response') plan.block(`${one}:${line(found.text, node.start)}`, 'a NextResponse is no `Response` in sp/app/proxy.ts, so this would take another way than in Next.js. Ask for `instanceof NextResponse`');
      const key = /MemberExpression$/.test(node.type) ? node.property : node.type === 'ObjectProperty' && parent?.type === 'ObjectPattern' ? node.key : undefined;
      if (key && !node.computed && NO_REQUEST.test(key.name ?? key.value ?? '')) plan.block(`${one}:${line(found.text, node.start)}`, `sp/app/proxy.ts has no \`${key.name ?? key.value}\` on its request. If this is a check, read a header your new host sets`);
    });
  }
  plan.proxyMatcher = matcher;
  const ends = !passes(project, file, name, reached);
  const pictures = ends && project.files.filter((one) => one.startsWith('public/') && FOR_PAGES.test(one) && fits(matcher, encodeURI(one.slice('public'.length))));
  if (pictures?.length) plan.note(file, `${pictures.length} picture${pictures.length === 1 ? '' : 's'}, script${pictures.length === 1 ? '' : 's'} or other file${pictures.length === 1 ? '' : 's'} for pages in public/ also ${pictures.length === 1 ? 'has' : 'have'} an address under /wp-content/, where this file doesn't run. Don't keep private ones there`);
  if (ends) for (const path of project.files.filter((one) => one.startsWith('public/') && !FOR_PAGES.test(one) && !/^public\/(robots\.txt|sitemap[\w-]*\.xml|llms[\w-]*\.txt|humans\.txt|\.well-known\/.*)$/.test(one))) if (fits(matcher, encodeURI(path.slice('public'.length)))) plan.block(path, `${file} runs before this file and can keep visitors from it. WordPress also serves files in public/ at an address of its own, where nothing runs first. Send it from a route.ts, or leave its address out of the matcher`);
  plan.files.set(PROXY, proxySource);
  const out = 'sp/app/proxy.ts';
  plan.origins.set(out, file);
  (plan.runs ??= []).push({ out, script: file, name });
  plan.files.set(out, `import type { ProxyResult, RouteRequest } from "spacepress/app";
/*import run*/
import { answer } from ${JSON.stringify(relativeImport(out, PROXY) + '.js').replace(/\.js\.js"/, '.js"')};
${matcher === undefined ? '' : `\nexport const matcher = ${JSON.stringify(matcher, null, 2)};\n`}
export default async function proxy(request: RouteRequest): Promise<ProxyResult> {
  return JSON.parse(String(await answer(run, request/*load*/))) as { status?: number; headers: [string, string][]; body?: string; rewrite?: string; requestHeaders?: Record<string, string> } | null;
}
`);
  plan.note(file, `became ${out}. It runs before every page, file and Markdown copy its matcher fits, so none of those pages are kept in shared caches`);
}

/**
 * Whether a proxy plainly lets everyone through: all it returns is `NextResponse.next()`, to which it adds headers and
 * cookies. Anything else can refuse a visitor, and not every way to do that can be told from reading it.
 */
function passes(project, file, name, reached) {
  const { program, imports } = project.module(file);
  const found = origin(project, file, name);
  if (found?.file !== file) return false;
  const at = found.local === 'default' ? program.body.find((one) => one.type === 'ExportDefaultDeclaration')?.declaration : declared(program).get(found.local)?.unit;
  const run = unwrap(at?.type === 'VariableDeclarator' ? at.init : at?.declaration ?? at);
  const reply = imports.find((item) => item.source === 'next/server')?.node?.specifiers?.find((part) => part.imported?.name === 'NextResponse')?.local.name;
  if (!run || !isFunction(run) || run.body.type !== 'BlockStatement' || !reply) return false;
  for (const one of new Set([file, ...reached])) {
    const { program: code, imports: from } = project.module(one);
    if (from.some((item) => !item.target && !item.typeOnly && item.source !== 'next/server')) return false;
    let stops = false;
    walk(code, (node) => { if (node.type === 'ThrowStatement' || (one !== file && node.type === 'Identifier' && /^(NextResponse|Response)$/.test(node.name))) stops = true; });
    if (stops) return false;
  }
  const next = (node) => { const call = unwrap(node); return call?.type === 'CallExpression' && call.callee.type === 'MemberExpression' && !call.callee.computed && call.callee.object.name === reply && call.callee.property.name === 'next' && !/x-middleware|location/i.test(project.module(file).text.slice(call.start, call.end)); };
  const made = new Set();
  let fine = true;
  walk(run.body, (node, [parent]) => {
    if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier' && parent.kind === 'const' && next(node.init)) made.add(node.id.name);
  });
  walk(program, (node, [parent, above, call]) => {
    if (node.type !== 'Identifier' || !(made.has(node.name) || node.name === reply) || /^Import/.test(parent.type)) return;
    if (node.name === reply) { if (!(parent.type === 'MemberExpression' && parent.object === node && next(above))) fine = false; return; }
    // `response.cookies.set(…)` and `response.headers.set("x-name", …)`.
    const adds = parent.type === 'MemberExpression' && parent.object === node && !parent.computed && above.type === 'MemberExpression' && !above.computed && /^(set|append|delete)$/.test(above.property.name) && call.type === 'CallExpression'
      && (parent.property.name === 'cookies' || (parent.property.name === 'headers' && call.arguments[0]?.type === 'StringLiteral' && !/^(location$|x-middleware)/i.test(call.arguments[0].value)));
    if (!adds && !(parent.type === 'VariableDeclarator' && parent.id === node) && parent.type !== 'ReturnStatement') fine = false;
  });
  walk(run.body, (node) => {
    if (isFunction(node)) return false;
    if (node.type === 'ReturnStatement' && node.argument && !next(node.argument) && !made.has(unwrap(node.argument).name)) fine = false;
  });
  return fine;
}

/** Whether the script at `from` loads the one at `to`, through any others. */
function uses(plan, from, to, seen = new Set()) {
  if (from === to) return true;
  if (seen.has(from)) return false;
  seen.add(from);
  const entry = [...plan.scripts.values()].find((one) => one.out === from);
  return (entry?.imports ?? []).some((item) => { const next = item.target && plan.scripts.get(`php:${item.target}`); return next && uses(plan, next.out, to, seen); });
}

/** The matcher in `config` as { matcher }, which is undefined for every address. Undefined when it can't be read. */
function settings(plan, file, module, at) {
  for (const statement of module.program.body) {
    const node = statement.type === 'ExportNamedDeclaration' && statement.declaration;
    const names = node ? node.declarations?.map((item) => item.id.name) ?? [node.id?.name] : statement.type === 'ExportNamedDeclaration' ? statement.specifiers.map((part) => part.exported.name) : [];
    if (statement.type === 'ExportAllDeclaration') { plan.block(at(statement), 'write this file\'s own exports, so its matcher can be read'); return undefined; }
    if (!names.includes('config')) continue;
    // Next.js reads this without running the file. It skips a `let`, and then runs the file for every address.
    if (node?.kind && node.kind !== 'const') { plan.block(at(statement), 'write `export const config`. Next.js reads the matcher only from a constant, and runs this file for every address otherwise'); return undefined; }
    const value = node && evaluate(node.declarations?.find((item) => item.id.name === 'config')?.init, plan.project.scope(file));
    const other = value && typeof value === 'object' ? Object.keys(value).filter((key) => key !== 'matcher' && !HOST_SETTINGS.has(key)) : ['settings'];
    if (other.length) { plan.block(at(statement), `can't read \`${other[0]}\` in this config, which may choose the addresses this file runs for. Write { matcher } with fixed values`); return undefined; }
    if (value.matcher === undefined) return {};
    // Some versions of Next.js take these for every address, and others stop.
    if (!value.matcher || (Array.isArray(value.matcher) && !value.matcher.length) || [value.matcher].flat().some((item) => !(typeof item === 'string' ? item : item?.source))) { plan.block(at(statement), 'this matcher names no address. Write the addresses this file runs for, or leave `matcher` out for all of them'); return undefined; }
    const list = [value.matcher].flat().map((item) => { if (!item || typeof item !== 'object') return item; const { locale, regexp, originalSource, ...rest } = item; return rest; });
    return { matcher: Array.isArray(value.matcher) ? list : list[0] };
  }
  return {};
}

/** A first answer to whether a matcher fits a path. Anything unclear counts as fitting. */
function fits(matcher, path) {
  if (matcher === undefined) return true;
  return [matcher].flat().some((item) => {
    const source = typeof item === 'string' ? item : item.source;
    const fixed = /^[^:({*+?\\]*/.exec(source)[0];
    if (!path.startsWith(fixed.replace(/\/$/, ''))) return false;
    // `/((?!api|.*\\.pdf$).*)`: one pattern in brackets, which is an expression as it stands.
    const only = /^((?:\/[\w.-]+)*)\/\((.*)\)$/.exec(source);
    try { return only ? new RegExp(`^${only[1].replaceAll('.', '\\.')}/(?:${only[2]})[/#?]?$`).test(path) : true; } catch { return true; }
  });
}
