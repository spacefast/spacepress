// middleware.ts and proxy.ts: they run before every request, and often decide who sees a page. The app's own code
// keeps running, against files/next-proxy.js in place of next/server. Whatever that file lacks is refused here.
import { readFileSync } from 'node:fs';
import { evaluate, line, walk } from './ast.mjs';
import { relativeImport } from './project.mjs';
import { origin, serverScript } from './serverjs.mjs';

export const PROXY = 'sp/components/data/next-proxy.js';
const proxySource = readFileSync(new URL('./files/next-proxy.js', import.meta.url), 'utf8');
/** What next/server gives a proxy that the stand-in has too. */
export const PROXY_NAMES = new Set(['NextResponse', 'NextRequest', 'NextURL']);
/** Settings of the old host, which say nothing about which requests the file runs for. */
const HOST_SETTINGS = new Set(['runtime', 'regions', 'preferredRegion', 'maxDuration', 'unstable_allowDynamic']);
/** Names in Next.js's request that hold something about the visitor or the request SpacePress can't give. */
const NO_REQUEST = /^(ip|geo|signal|formData|arrayBuffer|blob|bytes|page|ua|buildId)$/;
/** Request headers that one host's own servers add. On another host only a visitor sends them. */
const OLD_HOST = /^(x-(vercel|now|nf|netlify|appengine|azure|amz|amzn|ms-client|render|railway|fastly|akamai|edgescape|arr)-|(cf|fly|cloudfront|fastly|akamai|do)-(?!turnstile)|x-(zeit|bb-ip|country|geo-))/i;
/** Those that any server in front of a site may set. */
const PROXIED = /^(x-real-ip|x-forwarded-[a-z-]+|forwarded|via|x-client-ip|x-cluster-client-ip|x-original-(for|host|url)|x-envoy-external-address|true-client-ip|client-ip)$/i;

/** The names of such headers a file reads: every text with one, except where it sets or deletes one. */
function hostHeaders(module) {
  const out = [];
  walk(module.program, (node, ancestors) => {
    const text = node.type === 'StringLiteral' ? node.value : node.type === 'TemplateElement' ? node.value.cooked : undefined;
    if (typeof text !== 'string' || !(OLD_HOST.test(text) || PROXIED.test(text)) || /\s/.test(text)) return;
    const [parent, , above] = ancestors;
    if (/CallExpression$/.test(parent?.type) && parent.arguments[0] === node && ['set', 'append', 'delete', 'setHeader'].includes(parent.callee.property?.name)) return;
    // `{ headers: { "x-…": … } }` and `new Headers({ "x-…": … })` are what the app sends.
    if (parent?.type === 'ObjectProperty' && parent.key === node && ((above?.type === 'ObjectProperty' && (above.key.name ?? above.key.value) === 'headers') || (above?.type === 'NewExpression' && above.callee.name === 'Headers'))) return;
    // Ordinary words, unless a header is asked for by them.
    if (/^(via|forwarded)$/i.test(text) && !(/CallExpression$/.test(parent?.type) && ['get', 'has'].includes(parent.callee.property?.name))) return;
    out.push({ node, name: text.toLowerCase() });
  });
  return out;
}
/** Says of each file outside the proxy which of these headers it reads: nobody but the new host makes them true. */
export function noteHostHeaders(plan) {
  for (const file of plan.project.files) {
    if (!/\.[cm]?[jt]sx?$/.test(file) || /(^|\/)(tests?|__tests__|e2e|scripts|public|node_modules)\/|\.(test|spec|stories|d)\.[cm]?[jt]sx?$/.test(file) || plan.proxied?.has(file) || !/x-|cf-|fly-|forwarded|client-ip|cloudfront-|fastly-|akamai-|["'`]via["'`]/i.test(plan.project.read(file))) continue;
    let module;
    try { module = plan.project.module(file); } catch { continue; /* Nothing of the app's loads it, or the import would have stopped there. */ }
    for (const { node, name } of hostHeaders(module)) plan.note(`${file}:${line(module.text, node.start)}`, `reads the request header ${name}. ${OLD_HOST.test(name) ? 'Your old host set it, and any visitor can send it here' : 'Any visitor can send it'} unless your new host sets or removes it. Don't decide by it who may see or do something`);
  }
}

/** Files browsers fetch for a page, as in src/assets.rs. The web server sends these itself. */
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
  plan.proxied = new Set([file, ...reached]);
  for (const one of plan.proxied) {
    const found = project.module(one);
    for (const { node, name } of hostHeaders(found)) {
      const place = `${one}:${line(found.text, node.start)}`;
      if (OLD_HOST.test(name)) plan.block(place, `this reads the request header ${name}, which only your old host set. Here any visitor can send it. If this is a check, read a header your new host sets, or remove it`);
      else plan.note(place, `reads the request header ${name}, which any visitor can send unless your new host sets or removes it. If this is a check, make sure that it does`);
    }
    walk(found.program, (node, [parent]) => {
      if (node.type === 'BinaryExpression' && node.operator === 'instanceof' && node.right.name === 'Response') plan.block(`${one}:${line(found.text, node.start)}`, 'a NextResponse is no `Response` in sp/app/proxy.ts, so this would take another way than in Next.js. Ask for `instanceof NextResponse`');
      const key = /MemberExpression$/.test(node.type) ? node.property : node.type === 'ObjectProperty' && parent?.type === 'ObjectPattern' ? node.key : undefined;
      if (key && !node.computed && NO_REQUEST.test(key.name ?? key.value ?? '')) plan.block(`${one}:${line(found.text, node.start)}`, `sp/app/proxy.ts has no \`${key.name ?? key.value}\` on its request. If this is a check, read a header your new host sets`);
    });
  }
  // The compiler gives every other file in public/ to PHP, which sends it after this file has run.
  const open = project.files.filter((one) => one.startsWith('public/') && FOR_PAGES.test(one)).length;
  if (open) plan.note(file, `${open} picture${open === 1 ? '' : 's'}, script${open === 1 ? '' : 's'} or other file${open === 1 ? '' : 's'} for pages in public/ also ${open === 1 ? 'has' : 'have'} an address under /wp-content/, where this file doesn't run. Don't keep private ones there`);
  plan.files.set(PROXY, proxySource);
  const out = 'sp/app/proxy.ts';
  plan.origins.set(out, file);
  (plan.runs ??= []).push({ out, script: file, name });
  plan.files.set(out, `import type { ProxyResult, RouteRequest } from "spacepress/app";
/*import run*/
import { answer } from ${JSON.stringify(relativeImport(out, PROXY) + '.js').replace(/\.js\.js"/, '.js"')};
${matcher === undefined ? '' : `\nexport const matcher = ${JSON.stringify(matcher, null, 2)};\n`}
export default async function proxy(request: RouteRequest): Promise<ProxyResult> {
  return JSON.parse(String(await answer(run, request/*load*/))) as { status?: number; headers: [string, string][]; body?: string; rewrite?: string; requestHeaders?: Record<string, string>; requestCookies?: Record<string, string> } | null;
}
`);
  plan.note(file, `became ${out}. It runs before every page, file and Markdown copy its matcher fits, so none of those pages are kept in shared caches`);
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
