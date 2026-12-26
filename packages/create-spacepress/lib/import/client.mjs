// Browser code keeps running as React. Its framework imports point at one small file the project owns.
import { readFileSync, readdirSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Edits, attribute, evaluate, line, source, unwrap, walk } from './ast.mjs';
import { bundleFont } from './fonts.mjs';
import { GOOGLE, GOOGLE_SHIM, PAGES, PAGES_SHIM } from './pages-shim.mjs';
import { isCode, isImage, isScript, isStyle, manifestAt, relativeImport } from './project.mjs';
import { styledJsx } from './styled.mjs';
import { inlineActions } from './next-actions.mjs';
import { convertStyle, usesTailwind3 } from './styles.mjs';
import { hosts, isType, liveNames, uses } from './scope.mjs';
import { HOSTS, hosted } from './serverjs.mjs';

export const SHIM = 'src/spacepress/browser.tsx';
export const SERVER_CALL_HELP = 'Set the server code and its calls aside before importing. After import, port reads to query() and writes to mutation() in sp/server.ts. Preserve input validation and access rules. In React, import { createClient } from sp/_generated/client, set const client = createClient() and call client.actions.<name>(input)';
/** A file the import adds to the project, kept as real source beside this one. */
const template = (name) => readFileSync(new URL(`./files/${name}`, import.meta.url), 'utf8');
const NEXT = {
  'next/link': { default: 'default' },
  'next/image': { default: 'default', getImageProps: 'getImageProps' },
  'next/navigation': { useRouter: 'useRouter', usePathname: 'usePathname', useSearchParams: 'useSearchParams', useParams: 'useParams', useServerInsertedHTML: 'useServerInsertedHTML', notFound: 'notFound', redirect: 'redirect' },
  'next/dynamic': { default: 'default' },
};
/** The file that stands in for each of them. tsconfig.json gives it the old name, so imports stay as they are. */
const STANDS = { 'next/link': 'src/spacepress/link.tsx', 'next/image': 'src/spacepress/image.tsx', 'next/navigation': SHIM, 'next/dynamic': 'src/spacepress/dynamic.tsx' };
/** The types each one declares. */
const OWN_TYPES = { 'next/link': ['LinkProps'], 'next/image': ['ImageProps', 'StaticImageData', 'ImageLoaderProps', 'ImageLoader'] };
export const standSource = (file) => template(posix.basename(file));
/** The stand-ins that show another page. */
const MOVES = new Set(['useRouter', 'Router', 'usePagesRouter', 'withRouter', 'RouterLink', 'RouterUseRouter', 'RouterUseNavigate']);
/** Types these packages export. The browser stand-ins declare the common ones. */
const TYPES = new Set(['NextPage', 'AppProps', 'NextPageContext', 'Metadata']);
const TANSTACK = { '@tanstack/react-router': Object.fromEntries(['Link', 'useRouter', 'useNavigate', 'useLocation'].map((name) => [name, `Router${name[0].toUpperCase()}${name.slice(1)}`])) };
export const FRAMEWORK = /^(next($|\/)|@next\/|geist\/font|server-only$|@tanstack\/(react-router|react-start|start-|router-|react-router-))/;

export const SERVER_IMPORT = /^(node:|(fs|path|os|child_process|crypto|http|https|net|stream|zlib)(\/|$)|next\/(headers|cache|server)|server-only$|@tanstack\/react-start)/;

/** A package that uses Next.js's own router or headers needs Next.js around it, which is gone. */
function needsNext(plan, spec, refuse) {
  const base = spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/');
  plan.nextUsers ??= new Map();
  if (!plan.nextUsers.has(base)) {
    let found;
    let left = 300;
    const search = (dir) => { for (const item of readdirSync(dir, { withFileTypes: true })) { if (found || left-- < 0) return; const path = join(dir, item.name); if (item.isDirectory()) { if (item.name !== 'node_modules') search(path); } else if (/\.[cm]?js$/.test(item.name)) found = /(?:from\s*|require\()["'](next\/(?:navigation|router|headers|cache|server)(?:\.js)?)["']/.exec(readFileSync(path, 'utf8'))?.[1]; } };
    // Only packages that say they work with Next.js, so ordinary ones aren't read.
    try { const own = manifestAt(join(plan.project.root, 'node_modules', base)); if (own.peerDependencies?.next || own.dependencies?.next) search(join(plan.project.root, 'node_modules', base)); } catch { /* not installed: the bundle step says so */ }
    plan.nextUsers.set(base, found);
  }
  if (plan.nextUsers.get(base)) refuse(`${base} uses ${plan.nextUsers.get(base)}, which only works inside Next.js. Use its plain React version, or replace it`);
}

/** Where a browser module ends up. SpacePress refuses a root pages/ folder, and JSX needs its own extension. */
export function place(plan, file) {
  if (plan.places.has(file)) return plan.places.get(file);
  let to = file.replace(/^pages\//, 'src/pages/');
  if (/\.js$/.test(file) && plan.project.module(file).jsx) to += 'x';
  to = to.replace(/\.mdx$/, '.jsx');
  if (to !== file && plan.project.has(to)) plan.block(to, `the import needs to move ${file} here. Rename this file first`);
  plan.places.set(file, to);
  return to;
}
/** `const inter = Inter({...})` becomes the class names the import writes CSS for. */
function browserFonts(plan, file, module, edits, fonts, at) {
  walk(module.program, (node) => {
    if (node.type !== 'VariableDeclarator' || node.init?.type !== 'CallExpression' || !fonts.has(node.init.callee.name)) return;
    const classes = bundleFont(plan, file, node, fonts.get(node.init.callee.name), (item) => evaluate(item, plan.project.scopeAt(file, item)), (item, reason) => plan.block(at(item), reason));
    if (classes) edits.replace(node.init.start, node.init.end, source(classes));
  });
}

/** The same for a stylesheet or image beside a moved page. */
function placeAsset(plan, file) {
  if (/\.(scss|sass)$/.test(file) && !/\.module\./.test(file) && /@(import|use|forward)\s+["']~/.test(plan.project.files.filter((name) => /\.s[ac]ss$/.test(name)).map((name) => plan.project.read(name)).join('\n'))) {
    const to = file.replace(/^pages\//, 'src/pages/').replace(/\.\w+$/, '.css');
    plan.files.set(to, convertStyle(plan, file, to));
    plan.moved.add(file);
    return to;
  }
  if (/\.css$/.test(file) && (usesTailwind3(plan.project.read(file)) || (/\.module\.css$/.test(file) && /@apply\b/.test(plan.project.read(file))))) {
    const to = file.replace(/^pages\//, 'src/pages/');
    plan.files.set(to, convertStyle(plan, file, to));
    plan.moved.add(file);
    return to;
  }
  if (isStyle(file) && /@import\s+["']tailwindcss["']/.test(plan.project.read(file))) plan.tailwind = true;
  if (!file.startsWith('pages/')) return file;
  const to = `src/${file}`;
  plan.copies.set(to, file);
  plan.moved.add(file);
  return to;
}

/** A renamed file can sit beside its old copy, so its import says which one. */
export const renamed = (from, to) => posix.basename(from) === posix.basename(to) ? '' : posix.extname(to);

const ENV = 'read each environment variable by its own name in browser code, as in process.env.NAME';
const isMember = (node) => /^(Optional)?MemberExpression$/.test(node?.type ?? '');
/** The name a member is read by, or undefined when it is worked out. */
const named = ({ computed, property }) => computed ? unwrap(property).type === 'StringLiteral' ? unwrap(property).value : undefined : property.name;

// React leaves a suppressed year alone on hydration, even across New Year in
// another time zone. A nested island draws again, so read that year before the
// island replaces its HTML. With no drawing the component still uses its clock.
function serverYears(plan, here, { program, text }, edits, dropped) {
  if (!text.includes('suppressHydrationWarning') || !text.includes('getFullYear')) return;
  const dates = hosts(program, /^Date$/);
  let year;
  walk(program, (element) => {
    if (dropped.has(element)) return false;
    if (element.type !== 'JSXElement') return;
    const tag = element.openingElement.name.name ?? '';
    // A component child would be stringified as [object Object] by text-only hosts.
    if (!/^[a-z]/.test(tag) || /^(title|textarea|style|script|option)$/.test(tag)) return;
    const warning = attribute(element, 'suppressHydrationWarning');
    if (!warning || (warning.value && warning.value.expression?.value !== true) || attribute(element, 'data-sp-year')) return;
    const children = element.children.filter((child) => child.type !== 'JSXText' || child.value.trim());
    const call = children.length === 1 && children[0].expression;
    if (call?.type !== 'CallExpression' || call.arguments.length || call.callee.computed || call.callee.property?.name !== 'getFullYear') return;
    const date = call.callee.object;
    if (date.type !== 'NewExpression' || date.arguments.length || !dates.has(date.callee)) return;
    if (!year) {
      year = 'ServerYear';
      while (text.includes(year)) year += '_';
      plan.shim = true;
      const name = year === 'ServerYear' ? year : 'ServerYear as ' + year;
      edits.insert(program.body[0].start, `import { ${name} } from ${JSON.stringify(relativeImport(here, SHIM))};\n`);
    }
    const id = `${plan.browser.size}-${call.start}`;
    edits.insert(warning.end, ` data-sp-year="${id}"`);
    edits.replace(call.start, call.end, `<${year} marker="${id}" />`);
  });
}

/** Rewrites one browser module and queues the modules it imports. */
export function browserModule(plan, file, { prepare } = {}) {
  if (plan.browser.has(file)) return;
  const { project } = plan;
  if (plan.clientEntry && /\.server\.[cm]?[jt]sx?$/.test(file)) plan.block(file, 'a server module cannot run in the browser');
  const module = project.browserModule(file);
  plan.browser.set(file, null);
  const here = place(plan, file);
  const edits = new Edits(module.text);
  const dropped = new Set();
  prepare?.(edits, module, dropped);
  // A page's loader stays out whichever file asks for the page first.
  if (!prepare) plan.withoutLoaders?.(file, edits, module, dropped);
  if (plan.framework === 'Next.js') serverYears(plan, here, module, edits, dropped);
  const at = (node) => `${file}:${line(module.text, node.start)}`;
  const used = liveNames(module.program, dropped);
  const mentions = new Set(uses(module.program).found.filter((use) => use.type && !dropped.has(use.part) && !dropped.has(use.statement)).map((use) => use.name));
  // An import nothing runs is a type, whether or not it says so.
  const runs = (specifier) => specifier.importKind !== 'type' && used.has(specifier.local.name);
  const live = (item) => !item.typeOnly && !dropped.has(item.node) && (item.node?.type !== 'ImportDeclaration' || !item.node.specifiers.length || item.node.specifiers.some(runs));
  if (plan.navigation) for (const node of module.program.body) {
    if (node.type === 'TSModuleDeclaration' && node.id.value === '@tanstack/react-router') {
      edits.replace(node.id.start, node.id.end, JSON.stringify(relativeImport(here, plan.navigation)));
    }
  }
  const serverOnly = module.imports.find((item) => !item.target && live(item) && SERVER_IMPORT.test(item.source));
  if (serverOnly) plan.block(at(serverOnly.dynamic ?? serverOnly.node), `browser code reaches this file, which uses ${serverOnly.source}`);
  if (module.action) plan.block(at(module.program), `browser code calls this "use server" module. ${SERVER_CALL_HELP}`);
  if (plan.framework === 'Next.js') for (const action of inlineActions(module)) plan.block(at(action), `browser code reaches a server action. ${SERVER_CALL_HELP}`);
  for (const item of module.imports) {
    if (dropped.has(item.node)) continue;
    const node = item.dynamic ?? item.node.source;
    if (item.target) {
      if (isCode(item.target) && !item.typeOnly && !live(item) && /\.[cm]?tsx?$/.test(file) && item.node?.type === 'ImportDeclaration') {
        // TypeScript drops an import that nothing runs, and so does the build (`reactTypes` in packages/frontend).
        if (!item.node.specifiers.some((part) => mentions.has(part.local.name))) { edits.remove(item.node); continue; }
      } else if (isCode(item.target) && !item.typeOnly) browserModule(plan, item.target);
      const target = isCode(item.target) ? item.typeOnly || !plan.browser.has(item.target) ? item.target : place(plan, item.target) : placeAsset(plan, item.target);
      const moved = (item.source.startsWith('.') && here !== file) || target !== item.target || !project.names(item.source);
      // Bare Next image imports are objects. Say so in the import itself so
      // the project's TypeScript sees the same shape as the island build.
      const meta = plan.framework === 'Next.js' && isImage(target) && !item.source.includes('?');
      if (moved || meta) {
        const path = !moved ? item.source : isCode(target)
          ? relativeImport(here, target) + (/\.c[jt]s$/.test(target) ? posix.extname(target) : renamed(item.target, target))
          : withDot(posix.relative(posix.dirname(here), target)) + (item.source.match(/\?.*$/)?.[0] ?? '');
        edits.replace(node.start, node.end, JSON.stringify(meta ? path + '?meta' : path));
      }
      continue;
    }
    const beyond = live(item) && project.outside(file, item.source);
    if (beyond) { plan.block(at(node), `${item.source} is ${beyond}, outside this app's folder, so the import can't check what it would send to visitors. Install it as a package, or move it into the app`); continue; }
    if (plan.clientEntry && item.source === '@tanstack/react-router') {
      if (plan.navigation) edits.replace(node.start, node.end, JSON.stringify(relativeImport(here, plan.navigation)));
      continue;
    }
    if (!FRAMEWORK.test(item.source)) { if (live(item) && item.source !== 'next') needsNext(plan, item.source, (reason) => plan.block(at(node), reason)); continue; }
    const spec = item.source.replace(/\.js$/, '');
    if (/^(next\/font\/(google|local)|geist\/font.*)$/.test(spec) && item.node?.type === 'ImportDeclaration') {
      const fonts = new Map(item.node.specifiers.map((part) => [part.local.name, spec.startsWith('geist') ? { geist: part.local.name } : { family: part.type === 'ImportDefaultSpecifier' ? null : part.imported.name.replaceAll('_', ' ') }]));
      browserFonts(plan, file, module, edits, fonts, at);
      edits.remove(item.node);
      continue;
    }
    const table = { ...NEXT, ...PAGES, ...GOOGLE, ...TANSTACK }[spec];
    const lines = new Map();
    const missing = [];
    const stand = STANDS[spec];
    if (item.source === 'tailwindcss/tailwind.css') missing.push(item.source);
    for (const specifier of item.node?.specifiers ?? []) {
      const name = specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.imported?.name;
      const local = specifier.local.name;
      if (table && Object.hasOwn(table, name) && specifier.importKind !== 'type') {
        const from = stand ?? (PAGES[spec]?.[name] ? PAGES_SHIM : GOOGLE[spec] ? GOOGLE_SHIM : SHIM);
        if (from === GOOGLE_SHIM) plan.googleShim = true;
        if (spec === 'next/link' || MOVES.has(table[name])) plan.moves = true;
        if (from === PAGES_SHIM) plan.pagesShim = true;
        (lines.get(from) ?? lines.set(from, []).get(from)).push(table[name] === local ? local : `${table[name]} as ${local}`);
      } else if (runs(specifier)) missing.push(name ?? '*');
      else if (spec === 'next/router' && name === 'NextRouter') {
        plan.pagesShim = true;
        (lines.get(PAGES_SHIM) ?? lines.set(PAGES_SHIM, []).get(PAGES_SHIM)).push(local === name ? 'type NextRouter' : `type NextRouter as ${local}`);
      } else if (OWN_TYPES[spec]?.includes(name)) (lines.get(stand) ?? lines.set(stand, []).get(stand)).push(`type ${name}${name === local ? '' : ` as ${local}`}`);
      else if (TYPES.has(name)) (lines.get(SHIM) ?? lines.set(SHIM, []).get(SHIM)).push(`type ${name}${name === local ? '' : ` as ${local}`}`);
    }
    if (item.dynamic || item.node.type !== 'ImportDeclaration' || missing.length) {
      plan.block(at(node), `browser code uses ${missing.join(', ') || 'an import'} from ${item.source}, which has no equivalent in a SpacePress island`);
      continue;
    }
    if (lines.size) plan.shim = true;
    if (stand && lines.has(stand)) {
      plan.stands.add(stand);
      if (lines.size === 1 && project.settings) { plan.names.set(item.source, stand); continue; }
    }
    const text = [...lines].map(([from, names]) => `import { ${names.join(', ')} } from ${JSON.stringify(relativeImport(here, from))};`).join('\n');
    if (text) edits.replace(item.node.start, item.node.end, text); else edits.remove(item.node);
  }
  styledJsx(module.program, edits, (node, reason) => plan.block(at(node), reason));
  const own = /process|\\u/.test(module.text) ? hosts(module.program) : new Set();
  const isProcess = (raw) => { const node = unwrap(raw); return (own.has(node) && node.name === 'process') || (isMember(node) && named(node) === 'process' && own.has(unwrap(node.object))); };
  const isEnv = (raw) => { const node = unwrap(raw); return isMember(node) && named(node) === 'env' && (isProcess(node.object) || unwrap(node.object).type === 'MetaProperty'); };
  const isTypeof = (node) => node?.type === 'UnaryExpression' && node.operator === 'typeof';
  const typed = /\.[cm]?tsx?$/.test(file);
  const publicNames = new Set();
  const guards = [];
  let onlyEnv = true;
  if (own.size) walk(module.program, (node, ancestors) => {
    if (dropped.has(node)) return false;
    if (isTypeof(node) && isProcess(node.argument)) { guards.push(node); return false; }
    if (unwrap(node) !== node || !isProcess(node)) return;
    const holder = ancestors.find((item) => unwrap(item) !== node);
    if (!isMember(holder) || named(holder) !== 'env') onlyEnv = false;
  });
  // The build has a `process` and the browser doesn't, so a check for it would draw one thing and then
  // change it. Next.js gives browser code one with `env` in it, and Vite gives it none.
  const { globals } = uses(module.program);
  let needsNode;
  let asks = false;
  walk(module.program, (node) => {
    if (dropped.has(node) || isType(node)) return false;
    if (isTypeof(node)) asks = true;
    if (node.type === 'Identifier' && globals.has(node.name) && /^(Buffer|setImmediate|clearImmediate|global|require|module|__dirname|__filename)$/.test(node.name) && needsNode?.name !== 'Buffer') needsNode = node;
  });
  if (needsNode?.name === 'Buffer' && !asks && plan.framework !== 'TanStack Start') plan.block(at(needsNode), 'Next.js gives browser code a Buffer, and SpacePress doesn\'t. Use btoa, atob, TextEncoder or the buffer package');
  const says = plan.framework === 'TanStack Start' ? '"undefined"' : onlyEnv && !needsNode ? '"object"' : undefined;
  if (says) for (const guard of guards) edits.replace(guard.start, guard.end, says);
  /** `process.env && …` only asks whether it is there, and the build fills that in. */
  const tested = (node, ancestors) => {
    for (const [i, at] of ancestors.entries()) {
      const from = i ? ancestors[i - 1] : node;
      if (unwrap(at) !== at) continue;
      if (at.type === 'LogicalExpression' && at.right === from) continue;
      return (at.type === 'LogicalExpression' && at.operator === '&&') || (at.type === 'UnaryExpression' && /^(!|typeof)$/.test(at.operator)) || (/^(If|Conditional)/.test(at.type) && at.test === from);
    }
    return false;
  };
  walk(module.program, (node, ancestors) => {
    const [parent] = ancestors;
    if (dropped.has(node)) return false;
    if (posix.dirname(here) !== posix.dirname(file) && (node.source ?? (node.callee?.type === 'Import' ? node.arguments[0] : undefined))?.type === 'TemplateLiteral' && /^\.{1,2}\//.test((node.source ?? node.arguments[0]).quasis[0].value.cooked) && (node.source ?? node.arguments[0]).expressions.length) plan.block(at(node), `this works out which file to load, and the import moves this file to ${here}. Move that code to a file outside pages/`);
    if (node.type === 'CallExpression' && node.callee.name === 'require') plan.block(at(node), 'browser code loads this with require(). Use import instead');
    if (node.type === 'TSImportEqualsDeclaration' && node.moduleReference.type === 'TSExternalModuleReference' && node.importKind !== 'type' && [...uses(module.program).found].some((use) => use.name === node.id.name && !use.type && use.parent !== node)) plan.block(at(node), 'browser code loads this with require(). Use import instead');
    // `new Worker(new URL("../lib/w.js", import.meta.url))`
    if (node.type === 'NewExpression' && node.callee.name === 'URL' && /^(?!#|\?|\/\/|[a-z][\w+.-]*:)./is.test(fixedText(node.arguments[0]) ?? '') && node.arguments[1] && /^import\.meta\.url$/.test(module.text.slice(unwrap(node.arguments[1]).start, unwrap(node.arguments[1]).end))) {
      const [first] = node.arguments;
      const [, path, query] = /^([^?#]*)(.*)$/s.exec(fixedText(first));
      const target = path.startsWith('/') ? path.slice(1) : posix.join(posix.dirname(file), path);
      // The build also finds a file without its extension, by an alias or from the project's root.
      const found = project.has(target) && !path.startsWith('/') ? undefined : [target, path].map((one) => project.locate(file, one)).find((one) => one && isCode(one));
      if (found) { plan.block(at(node), `the browser gets ${found} by this address. Write it as a relative path with its extension, so the import can check that file`); return false; }
      if (path.startsWith('/')) return false;
      if (!project.has(target)) { if (here !== file) edits.replace(first.start, first.end, JSON.stringify(withDot(posix.relative(posix.dirname(here), target)) + query)); return false; }
      if (isCode(target)) browserModule(plan, target);
      const to = isCode(target) ? place(plan, target) : placeAsset(plan, target);
      if (!isCode(target)) plan.addressed.add(target);
      if (here !== file || to !== target) edits.replace(first.start, first.end, JSON.stringify(withDot(posix.relative(posix.dirname(here), to)) + query));
      return false;
    }
    // An island is also drawn during the build, where every variable has its value.
    if (unwrap(node) === node && isProcess(node)) {
      const holder = ancestors.find((item, i) => unwrap(item) !== node);
      const part = isMember(holder) && unwrap(holder.object) === node ? named(holder) : undefined;
      if (isTypeof(holder)) return false;
      if (part === undefined) { plan.block(at(node), ENV); return false; }
      if (part !== 'env' && part !== 'browser' && !guards.length) { plan.block(at(node), `browsers have no process.${part}. Check for it with typeof process first`); return false; }
    }
    if (unwrap(node) === node && isEnv(node)) { if (!tested(node, ancestors)) plan.block(at(node), ENV); return false; }
    if (node.type === 'MetaProperty' && node.meta.name === 'import' && !isMember(ancestors.find((item) => unwrap(item) !== node))) plan.block(at(node), ENV);
    if (node.type === 'StringLiteral' && /^(Import|Export|ImportExpression|CallExpression)/.test(parent?.type ?? '') && (parent.source === node || parent.callee?.type === 'Import') && /^(node:)?process$/.test(node.value)) plan.block(at(node), ENV);
    if (!isMember(node)) return;
    // `views[typeof window]` keeps every view in the browser's download.
    if (node.computed && /typeof\s+(window|document)\b/.test(module.text.slice(node.property.start, node.property.end))) plan.block(at(node), 'this picks code by whether it runs in a browser, so the server\'s code would be sent too. Write it as `if (typeof window === "undefined")`');
    const read = isEnv(node.object) ? named(node) : undefined;
    const vite = read !== undefined && !isProcess(unwrap(node.object).object);
    // Vite's own: MODE, DEV, PROD, SSR and BASE_URL. It leaves out what isn't public.
    if (vite && (plan.clientEntry || !read.startsWith('VITE_'))) return false;
    const variable = vite ? undefined : read;
    const name = (vite ? /^VITE_(\w+)$/ : /^NEXT_PUBLIC_(\w+)$/).exec(read ?? '')?.[1];
    if (name && HOSTS.test(`NEXT_PUBLIC_${name}`)) plan.block(at(node), hosted(read));
    if (name) {
      edits.replace(node.start, node.end, `import.meta.env.PUBLIC_${name}`);
      publicNames.add(`PUBLIC_${name}`);
      plan.env.add(`${read} → PUBLIC_${name}`);
      return false;
    }
    if (variable === 'NODE_ENV') { edits.replace(node.start, node.end, 'process.env.NODE_ENV'); return false; }
    if (variable !== undefined) {
      // Next.js leaves a private variable empty in the browser. Its value must not start to travel.
      plan.note(at(node), `browser code reads process.env.${variable}, which is private. It was already empty in the browser, and is now empty everywhere`);
      // A literal undefined is rejected on the left of || or ?? by TypeScript 5.6+.
      edits.replace(node.start, node.end, typed ? '((): string | undefined => void 0)()' : '(() => void 0)()');
      return false;
    }
  });
  // Next.js projects don't include vite/client. Merge only the public keys we
  // rewrote, so a missing variable still needs a fallback under strictNullChecks.
  if (typed && publicNames.size) edits.insert(module.text.length, `
declare global {
  interface ImportMeta { readonly env: ImportMetaEnv }
  interface ImportMetaEnv {
${[...publicNames].map((key) => `    readonly ${key}?: string;`).join('\n')}
  }
}
`);
  const text = edits.render();
  // React is what the build uses here. A file for another JSX says so.
  const jsx = module.jsx && plan.jsxSource && plan.jsxSource !== 'react' && !/@jsx(ImportSource|Runtime)/.test(text) ? `/** @jsxImportSource ${plan.jsxSource} */\n` : '';
  plan.browser.set(file, `${jsx}${text}`);
  if (here !== file) plan.moved.add(file);
}

/** What a string says when nothing in it is worked out while the code runs. */
const fixedText = (node) => node?.type === 'StringLiteral' ? node.value : node?.type === 'TemplateLiteral' && !node.expressions.length ? node.quasis[0].value.cooked : undefined;
const withDot = (path) => path.startsWith('.') ? path : `./${path}`;

export const shimSource = template('browser.tsx');
