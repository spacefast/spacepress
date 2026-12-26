// `create-spacepress --import`: turns an Astro, Next.js or TanStack Start app into a SpacePress app.
// Everything is planned and compiled in a temporary copy. The project changes only if that works. Planning runs the
// app's own Sass and MDX packages and the functions that read its content files, so an import, or a dry run, trusts them
// as the app's build does.
import { execFile, spawn } from 'node:child_process';
import { copyFile, cp, mkdir, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, posix, relative, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
import { Edits, ImportError, parseModule, source, walk } from './ast.mjs';
import { planAstro } from './astro.mjs';
import { canvasPages } from './canvas.mjs';
import { CONTENT } from './content.mjs';
import { lasting } from './kept.mjs';
import { SERVER_IMPORT, SHIM, browserModule, place, renamed, shimSource, standSource } from './client.mjs';
import { BACKUP, apply, installed, leaves, undo } from './apply.mjs';
import { isNext, planNext } from './next.mjs';
import { outside } from './starts.mjs';
import { loadersIn } from './pages.mjs';
import { GOOGLE_SHIM, PAGES_SHIM, STATIC, googleShimSource, pagesShimSource } from './pages-shim.mjs';
import { noteHostHeaders } from './proxy.mjs';
import { Project, isCode, isScript, isStyle, manifestAt, relativeImport } from './project.mjs';
import { ACTIVE_LINKS, finishDocument } from './route.mjs';
import { references } from './styles.mjs';
import { clientRouter } from './client-router.mjs';
import { isTanStack, planTanStack } from './tanstack.mjs';

const exec = promisify(execFile);
const routerPackage = /^@tanstack\/(?:history|(?:react-)?(?:router|start)(?:-.+)?)$/;
const FRAMEWORK_PACKAGES = /^(next|@next\/(?!eslint-plugin-next).*|@tanstack\/(react-router|react-start|react-router-devtools|react-devtools|router-.*|start-.*|react-router-ssr-query|devtools-vite)|nitro|vinxi|vite|@vitejs\/.*|vite-tsconfig-paths|babel-plugin-react-compiler|server-only|geist|tailwindcss|@tailwindcss\/(postcss|vite)|postcss|autoprefixer)$/;

/** `still` holds the pages whose getStaticProps only runs before the build, and why PHP can't run it. */
export function plan(root, options = {}) {
  const { still = new Map() } = options;
  const state = planOnce(root, { ...options, still });
  if (!state.blocks.length || !state.live.size) return state;
  // Running a loader on the site is extra. It must not stop an app that imports without it.
  const known = new Map(still);
  for (const { at, reason } of state.blocks) for (const page of loadersIn(state, at.replace(/:\d+$/, ''))) if (!known.has(page)) known.set(page, reason);
  if (known.size === still.size) for (const page of state.live) known.set(page, 'the importer can\'t follow this app\'s server code with it');
  const next = plan(root, { ...options, still: known });
  if (next.blocks.length >= state.blocks.length) return state;
  for (const [page, reason] of next.still) still.set(page, reason);
  return next;
}
function planOnce(root, {
  forced = new Set(), version, unchecked = new Set(), react = new Set(), still,
  named = new Set(), loose = new Set(), canvas = [], clientRouting = false,
}) {
  const project = new Project(root);
  const blocks = new Map();
  const notes = new Map();
  const state = {
    project, forced, version, unchecked, react, still, loose, live: new Set(), native: new Map(), renders: new Map(), places: new Map(), files: new Map(), copies: new Map(), browser: new Map(), server: new Map(), islands: new Map(), tails: new Map(), claimed: new Map(), styles: new Map(),
    browserFixes: new Map(), moved: new Set(), origins: new Map(), uses: new Map(), unrendered: new Set(), fonts: new Map(), fontCss: new Set(), env: new Set(), stands: new Set(), addressed: new Set(), names: new Map(), serverCode: new Map(), bodyClasses: [], routes: [],
    block: (at, reason) => blocks.set(`${at} ${reason}`, { at, reason }), note: (at, reason) => notes.set(`${at} ${reason}`, { at, reason }),
    serves: (path) => state.routes.some((route) => route.path === path.replace(/[?#].*$/, '')),
  };
  const routerFlag = clientRouting === 'native' ? '--native-router' : '--client-router';
  if (clientRouting && canvas.length) throw new ImportError(`--canvas requires individual React pages, not ${routerFlag}`);
  if (clientRouting && (isNext(project) || !isTanStack(project))) throw new ImportError(`${routerFlag} requires a TanStack Start project`);
  if (isNext(project)) { state.framework = 'Next.js'; planNext(state); }
  else if (isTanStack(project)) { state.framework = 'TanStack Start'; if (clientRouting) clientRouter(state, clientRouting === 'native'); else planTanStack(state); }
  else if (project.dependency('astro')) { state.framework = 'Astro'; planAstro(state, canvas); }
  else throw new ImportError(`${project.root} isn't an Astro, Next.js or TanStack Start app: package.json must list astro, next or @tanstack/react-start.`);
  // Files the browser build loads by a name worked out while the code runs are browser code like any other.
  for (const file of named) {
    browserModule(state, file);
    if (place(state, file) !== file) state.block(file, 'browser code works out this file\'s name while it runs, and the import has to rename it. Import it by its own name');
  }
  const major = Number(/\d+/.exec(project.dependency('react') ?? '')?.[0]);
  if ((state.clientEntry || state.islands.size) && major && major < 18) state.block('package.json', `browser components need React 18 or later, and this app uses ${major}. Upgrade react and react-dom first`);
  lasting(state);
  noteHostHeaders(state);
  finishDocument(state);
  references(state);
  sharedStyles(state);
  if (state.unrendered.size) state.note('sp/components/islands/', `${state.unrendered.size} browser component${state.unrendered.size === 1 ? '' : 's'} with data from the request (${[...state.unrendered].slice(0, 4).join(', ')}${state.unrendered.size > 4 ? ', …' : ''}) run as React. The build draws the ones on pages whose addresses it finds, in generateStaticParams, links and the sitemap. One that gets data known only at request time appears once its JavaScript runs, and the build names those pages. A component that uses only useState, useEffect and useRef is compiled to PHP instead and is in the HTML. Props travel as JSON, so a Date arrives as text`);
  if (state.native.size) state.note([...state.native.values()][0].file, `${state.native.size} browser component${state.native.size === 1 ? '' : 's'} (${[...state.native.values()].slice(0, 4).map((item) => item.id).join(', ')}${state.native.size > 4 ? ', …' : ''}) now compile${state.native.size === 1 ? 's' : ''} to PHP and WordPress's Interactivity API, so ${state.native.size === 1 ? 'its' : 'their'} HTML has the request's data and needs no React`);
  if (state.env.size) state.note('.env', `browser code reads renamed variables: ${[...state.env].join(', ')}. Rename them where you set them`);
  output(state, canvas);
  state.blocks = [...blocks.values()];
  state.notes = [...notes.values()];
  return state;
}

/** A stylesheet that server code uses too is one file for both, in sp/. So both get the same class names, and a page links it once. */
function sharedStyles(state) {
  if (!state.styles.size) return;
  for (const [file, text] of state.browser) {
    if (!text) continue;
    const edits = new Edits(text);
    const here = place(state, file);
    for (const { source: from } of parseModule(text, here).body) {
      if (!from?.value.match(/\.(css|s[ac]ss)$/)) continue;
      const to = state.styles.get(state.project.locate(here, from.value) ?? '') ?? state.styles.get(state.project.locate(file, from.value) ?? '');
      if (!to) continue;
      const path = relative(dirname(here), to).split(sep).join('/');
      edits.replace(from.start, from.end, JSON.stringify(path.startsWith('.') ? path : `./${path}`));
    }
    if (edits.list.length) state.browser.set(file, edits.render());
  }
}

/** The routes with a part that changes, most exact first, and a fixed one only when it would match them too. */
function changing(routes) {
  const paths = [...new Set(routes.map(({ path }) => path))];
  const weight = (path) => path.split('/').map((part) => /^\[\[/.test(part) ? 3 : /^\[\.\.\./.test(part) ? 2 : /^\[/.test(part) ? 1 : 0).join('');
  const matches = (path) => new RegExp(`^${path.split('/').slice(1).map((part) => /^\[\[/.test(part) ? '(/.*)?' : /^\[\.\.\./.test(part) ? '/.+' : /^\[/.test(part) ? '/[^/]+' : `/${part.replace(/[^\w/]/g, '\\$&')}`).join('')}$`);
  const moving = paths.filter((path) => path.includes('['));
  const tests = moving.map(matches);
  return [...paths.filter((path) => !path.includes('[') && tests.some((test) => test.test(path))), ...moving].sort((a, b) => weight(a).localeCompare(weight(b)));
}

function output(state, canvas) {
  const { project, files } = state;
  for (const [file, text] of state.browser) if (text !== null && (!state.clientEntry || place(state, file) !== file || !project.has(file) || project.read(file) !== text)) files.set(place(state, file), text);
  if (state.shim) files.set(SHIM, `${state.unchecked.has(SHIM) ? '// @ts-nocheck\n' : ''}${shimSource.replace('const ROUTES: string[] = [];', () => `const ROUTES: string[] = ${JSON.stringify(changing(state.routes))};`)}`);
  for (const file of state.stands) if (file !== SHIM) files.set(file, `${state.unchecked.has(file) ? '// @ts-nocheck\n' : ''}${standSource(file)}`);
  if (state.names.size) files.set(...project.withNames(state.names));
  canvasPages(state, canvas);
  for (const file of state.loose) if (files.has(file)) files.set(file, `"use javascript";\n${files.get(file)}`);
  if (state.googleShim) files.set(GOOGLE_SHIM, `${state.unchecked.has(GOOGLE_SHIM) ? '// @ts-nocheck\n' : ''}${googleShimSource}`);
  if (state.pagesShim) files.set(PAGES_SHIM, `${state.unchecked.has(PAGES_SHIM) ? '// @ts-nocheck\n' : ''}${pagesShimSource}`);
  const name = (project.manifest.name ?? basename(project.root)).replace(/^@[^/]+\//, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'site';
  const options = { name, ...(state.clientEntry ? { browser: { main: state.clientEntry }, reactApp: 'vite' } : state.tailwind ? { browser: true } : {}), ...(state.fonts.size ? { style: { fonts: { bundle: [...state.fonts.values()] } } } : {}), ...(state.islands.size ? { reactApp: state.framework === 'Next.js' ? 'next' : 'vite' } : {}) };
  files.set('spacepress.config.ts', `import { defineConfig } from "spacepress";\n\nexport default defineConfig(${configSource(options, state)});\n`);
  if (state.tailwind) files.set('browser/index.ts', '// Turns on the browser build, which compiles Tailwind. Import browser code from pages instead.\nexport {};\n');
  const react = Boolean(state.clientEntry || state.islands.size);
  if (state.moves) for (const { file } of state.islands.values()) files.set(file, files.get(file).replace('export const islandRuntime = "react";\n', 'export const islandRuntime = "react";\n/** Its links show the next page without loading a new document. */\nexport const islandRouter = true;\n'));
  for (const { file } of state.islands.values()) if (state.unchecked.has(file) && !files.get(file).startsWith('// @ts-nocheck')) files.set(file, `// @ts-nocheck\n${files.get(file)}`);
  files.set('sp/tsconfig.json', `${JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true, noEmit: true, allowImportingTsExtensions: true, jsx: 'react-jsx', jsxImportSource: 'spacepress', rootDirs: ['..', './_generated/types/'], types: ['node'], ...(react ? {} : { paths: { react: ['../node_modules/spacepress/types/react-shim.d.ts'] } }) }, include: ['../spacepress.config.ts', '.'], exclude: ['dist'] }, null, 2)}\n`);
  const sources = new Set([...state.moved, ...state.browser.keys(), 'package.json', project.settings?.file]);
  if (react) for (const dep of ['@types/react', '@types/react-dom']) if (!project.dependency(dep)) state.typesFor = true;
  for (const file of [...files.keys(), ...state.copies.keys()]) if (existsSync(join(project.root, file)) && !sources.has(file)) state.block(file, 'the import needs to write this file, and it already exists. Rename yours first');
  follow(state);
  state.remove = state.clientEntry ? [...state.moved].filter((file) => !files.has(file)) : removable(state);
  for (const file of new Set([...files.keys(), ...state.copies.keys(), ...state.copies.values(), ...state.remove])) if (leaves(project.root, file)) state.block(file, 'this path is outside the project, or behind a symbolic link. Put the file itself in the project');
  for (const file of project.links) state.block(file, 'this is a symbolic link, which the import can\'t follow. Put the file or folder itself in the project');
  customServers(state);
  const manifest = structuredClone(project.manifest);
  if (state.navigation) {
    for (const key of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      for (const [name, version] of Object.entries(manifest[key] ?? {})) {
        const alias = /^npm:(@tanstack\/[^@]+)(?:@|$)/.exec(version)?.[1];
        if (alias && routerPackage.test(alias)) state.block('package.json', `remove the alias ${name} for ${alias} before importing with --native-router`);
        if (routerPackage.test(name)) delete manifest[key][name];
      }
    }
  }
  const used = state.clientEntry ? new Set(Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }).filter((name) => !/^@tanstack\/(react-start|start-)/.test(name))) : packagesInUse(state);
  // A browser file keeps the panel it imports.
  for (const file of state.browser.keys()) if (project.module(file).imports.some((item) => item.source === '@tanstack/react-devtools')) used.add('@tanstack/react-devtools');
  // Tailwind's plugins load it from beside them.
  const needsTailwind = (dep) => { try { return Boolean(manifestAt(join(project.root, 'node_modules', dep)).peerDependencies?.tailwindcss); } catch { return false; } };
  if (state.tailwind && Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }).some((dep) => !FRAMEWORK_PACKAGES.test(dep) && needsTailwind(dep))) used.add('tailwindcss');
  const frameworkPackages = state.framework === 'Astro' ? /^astro$/ : FRAMEWORK_PACKAGES;
  if (state.framework === 'Astro') {
    // A project may still use astro/tsconfigs, astro/client or a standalone component.
    const removed = new Set(state.remove);
    if (project.files.some((file) => !removed.has(file) && (/\.astro$/.test(file) || /(?:[tj]sconfig[^/]*\.json|\.d\.ts)$/.test(file) && project.read(file).includes('astro/')))) used.add('astro');
  }
  for (const key of ['dependencies', 'devDependencies']) for (const dep of Object.keys(manifest[key] ?? {})) if (frameworkPackages.test(dep) && !used.has(dep)) delete manifest[key][dep];
  // The build brings Tailwind 4. A config that imports Tailwind's types keeps a matching copy.
  if (state.tailwind3) for (const key of ['dependencies', 'devDependencies']) if (manifest[key]?.tailwindcss) manifest[key].tailwindcss = '^4';
  manifest.scripts = scripts(state, manifest.scripts ?? {});
  manifest.imports = { ...manifest.imports, '#sp/*': './sp/_generated/*' };
  if (react) manifest.dependencies = { ...manifest.dependencies, react: project.dependency('react'), 'react-dom': project.dependency('react-dom') ?? project.dependency('react') };
  const major = /\d+/.exec(project.dependency('react') ?? '')?.[0] ?? '19';
  if (state.typesFor) manifest.devDependencies = { '@types/react': `^${major}`, '@types/react-dom': `^${major}`, ...manifest.devDependencies };
  manifest.devDependencies = { ...manifest.devDependencies, spacepress: process.env.SP_CLI_PACKAGE || state.version || '1.1.0' };
  files.set('package.json', `${JSON.stringify(manifest, null, 2)}\n`);
  const ignore = project.root && existsSync(join(project.root, '.gitignore')) ? '\n' : '';
  state.ignore = `${ignore}# SpacePress\n.sp/\nsp/dist/\nsp/_generated/*\n!sp/_generated/migrations/\n!sp/_generated/wp-plugins.lock.json\n!sp/_generated/plugins.lock.json\npublic/spacepress-assets/\npublic/spacepress-styles/\npublic/spacepress-islands/\n`;
}

/** The config as code, with each request rule on a line of its own. */
function configSource(options, { requests = {}, trailingSlash }) {
  const list = (rules, indent) => `[\n${rules.map((rule) => `${indent}  ${source(rule)},\n`).join('')}${indent}]`;
  // The app never had WordPress's feeds, archives and query names, and may use those addresses itself.
  const rows = Object.entries({ ...options, ...(trailingSlash === undefined ? {} : { trailingSlash }), wordpressUrls: false }).map(([key, value]) => `${key}: ${source(value)}`);
  for (const [key, rules] of Object.entries(requests)) rows.push(`${key}: ${Array.isArray(rules) ? list(rules, '  ') : `{\n${Object.entries(rules).map(([name, group]) => `    ${name}: ${list(group, '    ')},\n`).join('')}  }`}`);
  return `{\n${rows.map((row) => `  ${row},\n`).join('')}}`;
}

/** Tests and other scripts that import a moved browser file follow it to its new place. */
function follow(state) {
  const { project, files, browser } = state;
  state.edited = new Set();
  for (const file of project.files) {
    if (!isScript(file) || browser.has(file) || state.moved.has(file) || files.has(file)) continue;
    // In a client-routed app only the generated tree changes its import path.
    if (state.routeTree && !project.read(file).includes(basename(state.routeTree, '.ts'))) continue;
    let module;
    try { module = project.module(file); } catch { continue; }
    const edits = new Edits(module.text);
    for (const item of module.imports) {
      if (!item.target || !browser.has(item.target) || place(state, item.target) === item.target) continue;
      const to = place(state, item.target);
      const node = item.dynamic ?? item.node.source;
      edits.replace(node.start, node.end, JSON.stringify(relativeImport(file, to) + renamed(item.target, to)));
    }
    if (!edits.list.length) continue;
    files.set(file, edits.render());
    state.edited.add(file);
    if (!state.clientEntry) state.note(file, 'its imports now point at the moved pages. Mocks of Next.js in it no longer apply');
  }
}

/** Strings and imports that name project files, in a script that stays or in a rewritten one. */
const files = (state, file) => state.files.get(file);
function mentions(state, file) {
  const { project, browser } = state;
  const found = [];
  if (!isScript(file)) {
    // A .cjs script, a shell script or a config can load a file by its own relative path.
    if (isStyle(file) || /\.(mdx?|txt|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp4|lock|map|tsbuildinfo)$/.test(file)) return found;
    const text = project.read(file);
    if (text.length < 1_000_000 && !text.includes('\0')) for (const [, path] of text.matchAll(/["'`\s](\.{1,2}\/[^"'`\s)]+)/g)) { const target = project.locate(file, path); if (target) found.push(target); }
    return found;
  }
  try {
    // A rewritten browser file reads what its new text imports, such as a stylesheet beside it.
    if (browser.has(file)) {
      for (const { source: from } of parseModule(browser.get(file), file).body) if (from && (from.value.startsWith('.') || project.names(from.value))) { const target = project.locate(place(state, file), from.value); if (target) found.push(target); }
      return found;
    }
    if (state.edited.has(file)) return parseModule(files(state, file), file).body.flatMap((item) => item.source?.value.startsWith('.') ? project.locate(file, item.source.value) ?? [] : []);
    const module = project.module(file);
    for (const item of module.imports) if (item.target && !item.typeOnly) found.push(item.target);
    walk(module.program, (node) => { if (node.type === 'StringLiteral' && /[./]/.test(node.value)) { const target = project.locate(file, node.value); if (target) found.push(target); } });
  } catch { for (const [, text] of project.read(file).matchAll(/["'`]([^"'`\n]+)["'`]/g)) { const target = project.locate(file, text); if (target) found.push(target); } }
  return found;
}

/** Converted sources that nothing left in the project still reads. */
function removable(state) {
  const { project, files } = state;
  const remove = new Set([...state.moved].filter((file) => project.has(file) && !files.has(file)));
  const keep = (from, target) => { if (target !== 'next-env.d.ts' && remove.delete(target)) { state.note(target, `kept, because ${from} still uses it. The site uses the copy in sp/`); queue.push(target); } };
  // A moved browser file still runs from its new place, and reads what it always read.
  const queue = project.files.filter((file) => !remove.has(file) || state.browser.has(file));
  for (const [name, command] of Object.entries(project.manifest.scripts ?? {})) for (const word of command.split(/[\s"'=]+/)) if (remove.has(word.replace(/^\.\//, '')) && !/^(next|vite|app|nitro|postcss|tsr)\.config\./.test(word)) keep(`the "${name}" script`, word.replace(/^\.\//, ''));
  while (queue.length) {
    const file = queue.pop();
    for (const target of mentions(state, file)) keep(file, target);
    if (!state.browser.has(file)) for (const target of named(state, file, remove)) keep(file, target);
    // A page that moves to another folder may name none, and its loader's files have been carried over.
    else if (dirname(place(state, file)) === dirname(file)) for (const target of project.module(file).matches) keep(file, target);
    if (isStyle(file)) for (const [, path] of project.read(file).matchAll(/["'(]([^"'()\s]+\.\w+)["')]/g)) { const target = project.locate(file, path.startsWith('.') ? path : `./${path}`); if (target) keep(file, target); }
  }
  return [...remove];
}

const READS_ALL = /^(\.|tsconfig|jsconfig|eslint|tailwind|postcss|prettier|biome|components\.json|(vitest|jest|playwright|cypress|next|vite|app|tsr)\.|package-lock|npm-shrinkwrap|CODEOWNERS|knip|turbo)/;
/** Paths and globs to converted files, written in any other text file: a config, a shell script. */
function named({ project }, file, candidates) {
  if (!candidates.size || isStyle(file) || /\.(mdx?|txt|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp4|lock|map|tsbuildinfo)$|(^|\/)(pnpm-lock\.yaml|package\.json)$/.test(file) || READS_ALL.test(basename(file))) return [];
  let text = project.read(file);
  if (text.length > 1_000_000 || text.includes('\0')) return [];
  // A regex like /n{2,}/g can look like a glob for files starting with "n".
  // Only ignore regex literals, since a string with braces can be a real path pattern.
  const program = isScript(file) && project.cache.get(file)?.program;
  if (program) {
    const edits = new Edits(text);
    walk(program, (node) => { if (node.type === 'RegExpLiteral') edits.replace(node.start, node.end, ' '); });
    text = edits.render();
  }
  const words = [...new Set(text.match(/[\w@.*{},[\]()$-]*\/[\w@./*{},[\]()$-]+/g) ?? [])].map((word) => word.replace(/^(\.{1,2}\/)+/, '').replace(/[,)\].]+$/, ''));
  return [...candidates].filter((target) => words.some((word) => {
    if (!word) return false;
    const star = word.search(/[*{]/);
    if (star > 0) return target.startsWith(word.slice(0, star));
    return word.endsWith(target) || word === target.replace(/\.\w+$/, '') || target.startsWith(`${word.replace(/\/$/, '')}/`) && !/\.\w+$/.test(word) && !isScript(file);
  }));
}

/** A server or script of the app's own that starts the framework stops working without it. */
const OWN_SERVER = 'this file starts the app\'s own server, and may check requests. Move what it does into the app, then delete it';
function customServers(state) {
  const { project } = state;
  const removed = new Set(state.remove);
  for (const file of project.files) {
    // Node's own CommonJS files aren't part of the app's code, so only their text is read.
    if (/\.c[jt]s$/.test(file) && !/\.config\./.test(file) && /(\brequire\(\s*|\bfrom\s+)["'`](next|vinxi|nitro)["'`]/.test(project.read(file))) state.block(file, OWN_SERVER);
    if (removed.has(file) || state.browser.has(file) || !isScript(file) || /(^|\/)(tests?|__tests__|e2e)\/|\.(test|spec|config)\./.test(file)) continue;
    let imports;
    try { ({ imports } = project.module(file)); } catch { continue; }
    if (imports.some((item) => !item.typeOnly && !item.target && /^(next$|next\/dist\/|vinxi|nitro|@tanstack\/react-start\/server)/.test(item.source)) || (/\brequire\(\s*["']next["']/.test(project.read(file)))) state.block(file, OWN_SERVER);
  }
}

function packagesInUse(state) {
  const { project } = state;
  const removed = new Set(state.remove);
  const used = new Set();
  for (const file of project.files) {
    if (removed.has(file) || state.browser.has(file) || !isScript(file)) continue;
    try { for (const { source: spec, target } of project.module(file).imports) if (!target) used.add(spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/')); } catch { /* not ours to parse */ }
  }
  return used;
}

/** Swaps the framework's commands inside each script and leaves the rest of the script alone. */
function scripts(state, before) {
  const after = {};
  const changed = [];
  for (const [name, command] of Object.entries(before)) {
    if (state.framework === 'Astro') {
      if (!/\bastro\b/.test(command) && !/^(?:pre|post)?(?:dev|start|preview|build)$/.test(name)) {
        after[name] = command;
        continue;
      }
      const match = /^astro(?:\s+(dev|build|check|preview))?$/.exec(command.trim());
      if (!match) { state.block('package.json', `port the "${name}" script before importing. Run Astro directly without extra commands or options`); continue; }
      if (match[1] && match[1] !== 'preview') after[name] = `spacepress ${match[1]}`;
      changed.push(`${name}: "${command}" ${after[name] ? '→ "' + after[name] + '"' : 'removed'}`);
      continue;
    }
    const kept = [];
    let last = '';
    for (const part of command.split(/(\s*(?:&&|\|\||;|\||(?<!>)&(?![>\d]))\s*)/)) {
      if (/^\s*(&&|\|\||;|\||&)\s*$/.test(part)) { last = part; continue; }
      const found = /^((?:[A-Z_]\w*=\S+\s+|cross-env\s+|(?:npx|pnpm|bunx|yarn|bun)\s+(?:(?:exec|run|--bun)\s+)*)*)(next|vite|vinxi|tsr|tsc|node)(?=\s|$)\s*(.*)$/.exec(part.trim());
      let now = part;
      if (found) {
        const [, , tool, rest] = found;
        const [verb] = rest.split(/\s+/);
        if (tool === 'tsc') now = /--noEmit\b/.test(rest) ? 'spacepress check' : part;
        else if (tool === 'node') now = /^(--\S+\s+)*(\.\/)?(\.output|\.next|dist)\/server/.test(rest) || /^(--\S+\s+)*(\.\/)?server\.js/.test(rest) && !state.project.has('server.js') ? null : part;
        else if (tool === 'tsr') now = null;
        else now = !verb || verb.startsWith('-') || verb === 'dev' ? 'spacepress dev' : verb === 'build' ? 'spacepress build' : null;
      }
      if (now === null) continue;
      if (kept.length) kept.push(last);
      kept.push(now);
    }
    const next = kept.join('');
    if (next) after[name] = next;
    if (next !== command) changed.push(`${name}: ${next ? `"${command}" → "${next}"` : `"${command}" removed`}`);
  }
  for (const [name, command] of Object.entries({ dev: 'spacepress dev', build: 'spacepress build', check: 'spacepress check' })) {
    if (!after[name]) after[name] = command;
    else if (name !== 'check' && !Object.values(after).some((text) => text.includes(command))) state.block('package.json', `can't tell how the "${name}" script starts this app. Make it run the framework's own command`);
  }
  // Static pages get their data first. A missing .env file is fine: the host may set the variables.
  if (state.files.has(STATIC)) for (const [name, command] of Object.entries(after)) after[name] = command.replace(/\bspacepress (dev|build)\b/g, (all) => `node --env-file-if-exists=.env --env-file-if-exists=.env.local ${STATIC} && ${all}`);
  // Content files are read before each build, and again while dev runs.
  if (state.files.has(CONTENT)) for (const [name, command] of Object.entries(after)) after[name] = command.replace(/\bspacepress (dev|build)\b/g, (all, verb) => `node --env-file-if-exists=.env --env-file-if-exists=.env.local ${CONTENT}${verb === 'dev' ? '' : ' &&'} ${all}`);
  if (changed.length) state.note('package.json', `scripts changed. ${changed.join('; ')}`);
  return after;
}

async function write(state, root) {
  for (const [file, text] of state.files) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); }
  for (const [file, from] of state.copies) { await mkdir(dirname(join(root, file)), { recursive: true }); await cp(join(state.project.root, from), join(root, file)); }
}

async function compiler(scratch, version) {
  if (process.env.SP_BIN) { if (!isAbsolute(process.env.SP_BIN)) throw new ImportError('SP_BIN must be an absolute path to a SpacePress compiler.'); return process.env.SP_BIN; }
  const home = join(scratch, 'compiler');
  await mkdir(home);
  await writeFile(join(home, 'package.json'), '{"private":true}\n');
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', process.env.SP_CLI_PACKAGE || `spacepress@${version}`], { cwd: home });
  return join(home, 'node_modules/.bin/spacepress');
}

/** The packages the converted app will see. Tailwind 3 and its build steps are left out, as the import replaces them. Its plugins stay. */
async function modules(from, to, tailwind3) {
  if (!tailwind3) { await symlink(from, to); return; }
  await mkdir(to);
  for (const name of await readdir(from)) if (!['tailwindcss', '@tailwindcss', '.bin'].includes(name)) await symlink(join(from, name), join(to, name));
  if (!existsSync(join(from, '@tailwindcss'))) return;
  await mkdir(join(to, '@tailwindcss'));
  for (const name of await readdir(join(from, '@tailwindcss'))) if (!/^(postcss|vite|node|cli|oxide.*)$/.test(name)) await symlink(join(from, '@tailwindcss', name), join(to, '@tailwindcss', name));
}

/** Reads names from a CommonJS package's own object. Node can't always tell its names before it runs, as Next.js's bundler did. */
function fromDefault(text, file, from, lost) {
  const edits = new Edits(text);
  const { body } = parseModule(text, file);
  const taken = new Set(text.match(/[\w$]+/g));
  for (const node of body) {
    if (node.type !== 'ImportDeclaration' || node.source.value !== from) continue;
    const nameOf = (part) => part.imported.name ?? part.imported.value;
    const moved = node.specifiers.filter((part) => part.type === 'ImportSpecifier' && lost.includes(nameOf(part)));
    if (!moved.length) continue;
    const whole = node.specifiers.find((part) => part.type === 'ImportDefaultSpecifier')?.local.name;
    let own = whole ?? 'commonjs';
    while (!whole && taken.has(own)) own += '_';
    taken.add(own);
    const rest = node.specifiers.filter((part) => part.type === 'ImportSpecifier' && !moved.includes(part)).map((part) => text.slice(part.start, part.end));
    edits.replace(node.start, node.end, `import ${own}${rest.length ? `, { ${rest.join(', ')} }` : ''} from ${JSON.stringify(from)};\nconst { ${moved.map((part) => `${JSON.stringify(nameOf(part))}: ${part.local.name}`).join(', ')} } = ${own};`);
  }
  return edits.render();
}

/** Checks the code data/build.mjs will run: its syntax, and that each package has what it imports. */
async function loaders(state, stage) {
  const list = [...state.files.keys()].filter((file) => /^data\/.+\.mjs$/.test(file));
  if (!list.length) return undefined;
  for (const file of list) try { await exec(process.execPath, ['--check', join(stage, file)]); } catch (error) { return { at: file, reason: `Node can't read this converted loader: ${/^\w*Error: .*$/m.exec(error.stderr)?.[0] ?? 'syntax error'}` }; }
  const wanted = list.flatMap((file) => parseModule(state.files.get(file), file).body.filter((item) => item.type === 'ImportDeclaration' && !/^[./]|^node:/.test(item.source.value)).map((item) => ({ file, from: item.source.value, names: item.specifiers.filter((part) => part.type === 'ImportSpecifier').map((part) => part.imported.name ?? part.imported.value) })));
  if (!wanted.length) return undefined;
  const code = 'for (const item of JSON.parse(process.argv[1])) { let found; try { found = await import(item.from); } catch (error) { console.log(JSON.stringify({ ...item, why: String(error.message).split("\\n")[0] })); break; } const lost = item.names.filter((one) => !(one in found)); const name = lost.find((one) => !(Object(found.default) === found.default && one in found.default)); if (name) { console.log(JSON.stringify({ ...item, why: `it has no "${name}" when Node loads it` })); break; } if (lost.length) console.log(JSON.stringify({ ...item, lost })); } process.exit(0);';
  try {
    const { stdout } = await exec(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(wanted)], { cwd: stage, timeout: 30_000 });
    for (const { file, from, why, lost } of stdout.split('\n').filter((item) => item.startsWith('{"file"')).map((item) => JSON.parse(item))) {
      if (why) return { at: file, reason: `getStaticProps now runs in Node, which can't load ${from}: ${why}` };
      state.files.set(file, fromDefault(state.files.get(file), file, from, lost));
    }
  } catch { /* a package that needs its settings to load is checked by the first build */ }
  return undefined;
}

/** Runs the getters that read content files, so that the check sees what they answer. Route handlers wait for the build. */
async function contents(state, stage) {
  if (!state.content) return undefined;
  try { await exec(process.execPath, [CONTENT, '--content'], { cwd: stage, timeout: 120_000, maxBuffer: 16 * 1024 * 1024 }); } catch (error) {
    const [first] = `${error.stderr || error.message}`.split('\n').filter((row) => row.trim());
    const [, at, reason] = /^([^\s:]+\.\w+): (.*)$/.exec(first) ?? [];
    return { at: at ?? CONTENT, reason: reason ?? `reading the content files failed: ${first}` };
  }
  for (const { out } of state.content) state.files.set(out, await readFile(join(stage, out), 'utf8'));
  return undefined;
}

/** Builds the browser code. An app whose types are fine can still fail here. */
async function bundles(bin, stage, state) {
  const loaded = join(stage, '.sp-loaded');
  try {
    // Unlike a full build, frontend alone doesn't write the typed client that actions import.
    if (state.startActions?.size) await exec(bin, ['generate', stage, '--quiet']);
    await exec(bin, ['frontend', stage], { maxBuffer: 64 * 1024 * 1024, env: { ...process.env, SP_FRONTEND_LOADED: loaded } });
    return strangers(state, await realpath(stage), await readFile(loaded, 'utf8').catch(() => undefined));
  } catch (error) {
    const text = `${error.stderr || error.stdout || error.message}`.replaceAll(`${stage}/`, '');
    const lines = text.split('\n').map((item) => item.trim());
    const why = lines.find((item) => /^(\[(?!MODULE_LEVEL)[A-Z_]+\]|\[plugin (?!rolldown)|Error:)/.test(item)) ?? lines.find((item) => /^error/.test(item)) ?? 'the browser build failed';
    const more = why.startsWith('[plugin') ? lines.find((item) => /^Error:/.test(item)) : undefined;
    const at = /╭─\[ ([^ ]+?):\d+:\d+ \]/.exec(text.slice(text.indexOf(why)))?.[1];
    return { at: at ?? 'browser build', reason: `the browser code doesn't build: ${[why, more].filter(Boolean).join(' ').slice(0, 400)}` };
  }
}

/**
 * Whatever the build read for visitors must be code the import followed and checked, whichever way it found the file.
 * `follow` lists files that browser code names by a pattern, such as `./views/${name}.tsx`: they are checked next.
 */
export function strangers(state, stage, loaded) {
  if (loaded === undefined || (state.navigation && !loaded.trim())) return state.clientEntry || state.islands.size ? { at: 'browser build', reason: 'this SpacePress compiler doesn\'t say which files it bundled, so the import can\'t check them. Use the compiler of this version' } : undefined;
  const known = new Set([
    ...[...state.browser.keys()].map((file) => place(state, file)),
    // What the import wrote for the browser itself.
    ...(state.canvasFiles ?? []), ...state.stands, SHIM, PAGES_SHIM, GOOGLE_SHIM, 'browser/index.ts', ...(state.files.has(ACTIVE_LINKS) ? [ACTIVE_LINKS] : []), ...[...state.islands.values()].map((item) => item.file),
    ...state.addressed,
  ]);
  const named = new Set();
  // A data file counts when browser code names it, from its new place too. Code has to be in the list above.
  for (const file of state.browser.keys()) {
    const { imports, matches } = state.project.module(file);
    for (const target of matches) named.add(target);
    for (const target of [...imports.map((item) => item.target), ...matches]) if (target && !isCode(target)) known.add(target);
  }
  for (const [to, from] of state.copies) if (known.has(from) && !isCode(from)) known.add(to);
  const follow = [];
  let stranger;
  const root = state.clientEntry && workspaceRoot(state.project.root);
  // The bundler can report either the path the user opened or the physical workspace path.
  const workspace = root && { root, physical: realpathSync(root) };
  for (const id of new Set(loaded.split('\n').filter(Boolean))) {
    const file = relative(stage, id).split(sep).join('/');
    if (state.navigation) {
      // Workspace packages may have their own dependencies. Check actual resolved
      // packages, excluding the peer names pnpm includes in directory names.
      for (const [, dep] of file.matchAll(/(?:^|\/)node_modules\/(@tanstack\/[^/]+)(?=\/|$)/g)) {
        if (routerPackage.test(dep)) return { at: dep, reason: 'the browser bundle still loads this package. Remove that dependency or use --client-router' };
      }
    }
    if (/(^|\/)node_modules\//.test(file) || !(isCode(file) || file.endsWith('.json')) || known.has(file)) continue;
    if (file.startsWith('../') || isAbsolute(file)) {
      if (state.clientEntry && isCode(file)) {
        const issue = workspaceIssue(workspace, id, file);
        if (issue) return issue;
      }
      continue;
    }
    // The build's own entry files, one for each island.
    if (/^(public|sp\/_generated|\.sp)\//.test(file) && !state.project.has(file)) continue;
    // A Vite plugin can resolve another app module, for instance a browser shim.
    // Send it through the same browser checks and rebuild with any edits.
    if (named.has(file) || (state.clientEntry && state.project.has(file) && isCode(file))) follow.push(file);
    else stranger ??= file;
  }
  // The files `follow` lists may be what names the others. Once they are checked, a real stranger is still one.
  return follow.length ? { at: follow[0], reason: 'browser code works out this file\'s name while it runs, and the import can\'t check it. Import it by its own name', follow } : stranger && { at: stranger, reason: 'the browser build reads this file, and the import never checked it. It could hold server code. Import it by a relative path with its extension' };
}

/** Whether a file the import wrote for the server can start with `"use javascript"`. */
const runsLoose = (state, file) => /^sp\/.*\.tsx?$/.test(file ?? '') && state.files.has(file) && !clientText(state.files.get(file));
/** Whether a file's text says that it runs in the browser. */
const clientText = (text) => /^\s*(?:(?:\/\*[^]*?\*\/|\/\/[^\n]*|(["'])(?!use (?:client|interactive)\1).*?\1;?)\s*)*(["'])use (?:client|interactive)\2/.test(text);
/** The server files that a server file takes values from. */
function uses(state, name) {
  const found = [];
  for (const { source: from, importKind } of parseModule(state.files.get(name), name).body) {
    if (!from?.value?.startsWith('.') || importKind === 'type') continue;
    const target = posix.join(posix.dirname(name), from.value);
    found.push(...[target, `${target}.ts`, `${target}.tsx`].filter((one) => runsLoose(state, one)));
  }
  return found;
}
/** A server file and every server file it imports, itself or through others. */
function imported(state, file) {
  const found = new Set([file]);
  for (const one of found) for (const other of uses(state, one)) found.add(other);
  return found;
}
/** A server file and every server file that imports it, itself or through others. */
function importers(state, file) {
  const users = new Map();
  for (const name of state.files.keys()) if (runsLoose(state, name)) for (const one of uses(state, name)) users.set(one, [...users.get(one) ?? [], name]);
  const found = new Set([file]);
  for (const one of found) for (const user of users.get(one) ?? []) found.add(user);
  return found;
}

/** What the compiler refused, at the file it came from. */
const reported = (state, problems) => problems.map(({ file, line, message, help }) => ({ at: state.origins.get(file) ?? file ?? 'project', reason: `${message}${help ? ` (${help})` : ''}${file ? ` [${file}:${line}]` : ''}` }));
/** Compiles the plan in a copy. Components PHP can't run become browser components, then it tries again. */
async function check(root, bin, scratch, version, canvas, clientRouting, temporary) {
  const forced = new Set();
  const unchecked = new Set();
  const react = new Set();
  const still = new Map();
  const why = new Map();
  const named = new Set();
  const loose = new Set();
  let refused;
  for (let round = 0; ; round++) {
    const state = plan(root, { forced, version, unchecked, react, still, named, loose, canvas, clientRouting });
    if (state.blocks.length) {
      // Only when moving files to the browser would solve every problem. Any other one must be seen.
      const solvable = state.blocks.every(({ at, reason }) => state.browserFixes.has(`${at} ${reason}`));
      const fixes = (solvable ? [...new Set(state.browserFixes.values())] : []).filter((file) => !forced.has(file) && canRunInBrowser(state, file, state.server.get(file) ?? [...state.origins].find(([, from]) => from === file)?.[0] ?? ''));
      if (!fixes.length || round > 12) {
        // Handing a component back to React can be impossible. Then the reason to try it is what has to be fixed.
        if (refused) state.blocks = [...refused, ...(refused.some(({ at }) => /node_modules\//.test(at)) ? state.blocks : [])];
        return state;
      }
      for (const file of fixes) { forced.add(file); why.set(file, 'it passes components or functions to browser components'); }
      continue;
    }
    refused = undefined;
    // Workspace aliases and plugins can resolve packages relative to the app.
    const stage = state.clientEntry ? await temporary(dirname(root)) : join(scratch, `app-${round}`);
    if (!state.clientEntry) await mkdir(stage);
    const removed = new Set(state.remove);
    await Promise.all(state.project.files.filter((file) => !removed.has(file) && !/(^|\/)\.env(\.|$)/.test(file)).map(async (file) => { await mkdir(dirname(join(stage, file)), { recursive: true }); await copyFile(join(root, file), join(stage, file)); }));
    await write(state, stage);
    await modules(await realpath(join(root, 'node_modules')), join(stage, 'node_modules'), state.tailwind3);
    const unread = await contents(state, stage);
    if (unread) { state.blocks = [unread]; return state; }
    let result;
    try { result = JSON.parse((await exec(bin, ['check', stage, '--json'], { maxBuffer: 64 * 1024 * 1024 })).stdout); }
    catch (error) { try { result = JSON.parse(error.stdout); } catch { throw new ImportError(`the SpacePress compiler failed: ${error.stderr || error.message}`); } }
    const problems = [...(result.diagnostics ?? []).filter((item) => item.severity !== 'warning').map((item) => ({ file: item.location?.file, line: item.location?.line, message: item.message, help: item.help })),
      ...(result.typeDiagnostics ?? []).filter((item) => item.severity === 'error').map((item) => ({ file: item.file, line: item.line, message: item.message, typed: true }))];
    // Calls that throw if a page gets to them, by the compiler's own line. A check may stand before each.
    const calls = (result.warnings ?? []).flatMap((text) => { const [, file, at, reason] = /^(.*?):(\d+):\d+: ([^]*)$/.exec(text) ?? []; return file && !file.includes('node_modules/') ? [{ at: `${file}:${at}`, reason }] : []; });
    for (const note of calls) if (!state.notes.some((one) => one.at === note.at && one.reason === note.reason)) state.notes.push(note);
    // A package's own type declarations can be wrong or missing. That doesn't stop a build.
    const foreign = problems.filter((item) => item.typed && (/(^|\/)(node_modules|\.sp\/types)\//.test(item.file ?? '') || (state.project.has(item.file) && !state.files.has(item.file))));
    for (const item of foreign) problems.splice(problems.indexOf(item), 1);
    if (foreign.length) state.notes.push({ at: 'package.json', reason: `spacepress check may report type errors in ${[...new Set(foreign.map((item) => /.*node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(item.file)?.[1] ?? item.file))].join(', ')}. The build isn't affected. Update ${foreign.length > 1 ? 'these packages' : 'the package'} to fix them` });
    // The app's own files are checked by its own settings, so what they report was there before.
    const mine = problems.filter((item) => item.typed && [...state.browser.keys()].some((name) => place(state, name) === item.file));
    for (const item of mine) problems.splice(problems.indexOf(item), 1);
    if (mine.length) { const own = [...new Set(mine.map((item) => item.file))]; state.notes.push({ at: own[0], reason: `spacepress check reports ${mine.length} type error${mine.length === 1 ? '' : 's'} in ${own.length} browser file${own.length === 1 ? '' : 's'} (${own.slice(0, 4).join(', ')}${own.length > 4 ? ', …' : ''}), by your own ${state.project.settings?.file ?? 'tsconfig.json'}. The build isn't affected, but a script that runs spacepress check fails until you fix them` }); }
    // The same for a server file that runs as JavaScript: only the compiler decides whether it works.
    const untyped = problems.filter((item) => item.typed && loose.has(item.file));
    for (const item of untyped) problems.splice(problems.indexOf(item), 1);
    if (untyped.length) { const own = [...new Set(untyped.map((item) => state.origins.get(item.file) ?? item.file))]; state.notes.push({ at: own[0], reason: `spacepress check reports ${untyped.length} type error${untyped.length === 1 ? '' : 's'} in ${own.length} server file${own.length === 1 ? '' : 's'} (${own.slice(0, 4).join(', ')}${own.length > 4 ? ', …' : ''}). The build isn't affected, but a script that runs spacepress check fails until you fix them` }); }
    if (loose.size) state.notes.push({ at: [...loose][0], reason: `${loose.size} server file${loose.size === 1 ? '' : 's'} (${[...loose].slice(0, 4).join(', ')}${loose.size > 4 ? ', …' : ''}) start${loose.size === 1 ? 's' : ''} with "use javascript", because the types there don't say enough to compile by. Values are checked when the code runs, as in Node` });
    // Keep compiler patterns (including :param and *rest) and output files together.
    // Earlier compilers don't report ownership. Never guess from a file extension.
    if (result.routePlan?.length && result.routePlan.every((entry) => entry.type && entry.editing)) {
      state.editing = result.routePlan.filter((entry) => entry.type === 'page' && !entry.special)
        .map(({ pattern, file, editing }) => ({ pattern, file, owner: editing }));
    }
    state.stage = stage;
    if (!problems.length && (state.clientEntry || state.islands.size || state.tailwind)) {
      const failed = await loaders(state, stage) ?? await bundles(bin, stage, state);
      const more = (failed?.follow ?? []).filter((file) => !named.has(file));
      if (more.length) { for (const file of more) named.add(file); continue; }
      if (failed) { state.blocks = [{ at: failed.at, reason: failed.reason }]; return state; }
    }
    if (!problems.length) { for (const [file, reason] of why) state.notes.push({ at: file, reason: `runs in the browser as React, so everything written in this file is now public. PHP can't run it: ${reason}` }); return state; }
    let retry = false;
    // A loader the compiler refuses still runs before each build.
    for (const { file, message } of problems) for (const page of loadersIn(state, state.origins.get(file) ?? (/node_modules\//.test(file) ? file : undefined))) if (!still.has(page)) { still.set(page, message); retry = true; }
    if (retry) continue;
    // Next.js never compiled by types, and PHP does. A server file whose types don't say enough runs as JavaScript does,
    // and so do the files that take values from it.
    const before = loose.size;
    for (const { file } of problems) if (runsLoose(state, file)) for (const one of loose.has(file) ? imported(state, file) : importers(state, file)) loose.add(one);
    if (loose.size > before) continue;
    // Back to React for a component the compiler refuses, here or where a page renders it.
    const rendered = new Set([...state.renders.values()].flatMap((names) => [...names]));
    const inPackage = (file) => { const name = /.*node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(file ?? '')?.[1]; return [...rendered].filter((one) => name && (one === name || one.startsWith(`${name}/`))); };
    for (const { file } of problems) for (const name of [...[...state.native.values()].filter((item) => item.file === file).map((item) => item.source), ...(state.renders.get(file) ?? []), ...inPackage(file)]) if (!react.has(name)) { react.add(name); retry = true; }
    if (retry) { refused = reported(state, problems); continue; }
    // The import wrote these files. Where they don't suit the app's types, their check is turned off.
    const written = new Set([...state.stands, SHIM, PAGES_SHIM, GOOGLE_SHIM, ...[...state.islands.values()].map((item) => item.file)]);
    for (const { file, typed } of problems) if (typed && written.has(file) && !unchecked.has(file)) { unchecked.add(file); retry = true; }
    for (const { file, message } of problems) {
      const from = state.origins.get(file);
      if (from && !forced.has(from) && canRunInBrowser(state, from, file)) { forced.add(from); why.set(from, message); retry = true; }
    }
    if (!retry && state.live.size) { for (const page of state.live) still.set(page, problems[0].message); continue; }
    if (!retry || round > 12) {
      state.blocks = reported(state, problems);
      return state;
    }
  }
}

/**
 * Whether a server component can move to the browser without taking server work, data or secrets
 * along: nothing it reaches is async, a server module, a data file or a private variable.
 */
function canRunInBrowser(state, file, out) {
  const { project } = state;
  if (!state.isomorphic || !isScript(file)) return false;
  const module = project.module(file);
  // Next.js server files never reach the browser, so none may start to. TanStack Start sends its
  // components there already.
  if (!module.jsx || module.client) return false;
  if (out.startsWith('sp/app/') && !out.endsWith('/page.tsx')) return false;
  const seen = new Set();
  const safe = (name) => {
    if (seen.has(name)) return true;
    seen.add(name);
    const found = project.module(name);
    if (found.client || (state.browser.has(name) && name !== file)) return true;
    if (found.action || /\.server\./.test(name)) return false;
    let ok = (found.text.match(/process\s*\??\.\s*env|process\[/g) ?? []).length === (found.text.match(/process\.env\.(NEXT_PUBLIC_\w|NODE_ENV\b)/g) ?? []).length;
    walk(found.program, (node, ancestors) => {
      if ((node.async && /Function|Method/.test(node.type)) || (node.type === 'Identifier' && node.name === 'createServerFn')) ok = false;
      if (node.type === 'VariableDeclarator' && ancestors.length <= 3 && /secret|password|token|private|(api|signing|access)_?key/i.test(node.id.name ?? '')) ok = false;
    });
    return ok && found.imports.every((item) => item.typeOnly || (item.target
      ? isScript(item.target) ? safe(item.target) : isStyle(item.target) || /\.(svg|png|jpe?g|gif|webp|avif|ico)$/.test(item.target)
      : !SERVER_IMPORT.test(item.source)));
  };
  return safe(file);
}

function workspaceRoot(root) {
  for (let dir = root; dir !== dirname(dir); dir = dirname(dir)) {
    if (existsSync(join(dir, 'pnpm-workspace.yaml'))) return dir;
    if (existsSync(join(dir, '.git'))) break;
  }
}

// Workspace packages resolve to their real source, outside the staging copy.
// The bundle lists their transitive imports too. Check each local source file
// and fail closed for code outside the workspace or a virtual module.
function workspaceIssue(workspace, id, file) {
  const refuse = (reason) => ({ at: file, reason });
  if (!workspace || !isCode(file) || !(id.startsWith(workspace.root + sep) || id.startsWith(workspace.physical + sep))) return refuse('the browser build reached a file outside this app that the import cannot check');
  if (/\.server\.[cm]?[jt]sx?$/.test(file)) return refuse('a server module cannot run in the browser');
  let program;
  try {
    const path = realpathSync(id);
    if (!path.startsWith(workspace.physical + sep)) return refuse('the browser module resolves outside the workspace');
    program = parseModule(readFileSync(path, 'utf8'), file);
  } catch { return refuse('the import cannot read this browser module in the workspace'); }
  let server = false;
  walk(program, (node) => {
    if (node.type === 'Directive' && node.value.value === 'use server') server = true;
    const source = node.type === 'CallExpression' && (node.callee.type === 'Import' || node.callee.name === 'require') ? node.arguments[0] : node.source;
    if (node.importKind !== 'type' && node.exportKind !== 'type' && SERVER_IMPORT.test(source?.value ?? '')) server = true;
  });
  if (server) return refuse('this workspace module uses server code in the browser build');
}

function packageManager(root) {
  return [['pnpm-lock.yaml', 'pnpm'], ['yarn.lock', 'yarn'], ['bun.lock', 'bun'], ['bun.lockb', 'bun']].find(([file]) => existsSync(join(root, file)))?.[1] ?? 'npm';
}
const run = (command, args, cwd) => new Promise((done, fail) => { const child = spawn(command, args, { cwd, stdio: ['ignore', 2, 2] }); child.once('error', fail); child.once('exit', done); });

export const usage = `Import an Astro, Next.js or TanStack Start app:
  npx create-spacepress@latest --import [directory]

  --native-router Replace Start and TanStack Router with SpacePress pages and navigation
  --client-router Keep TanStack Router for navigation and serve Start pages and handlers in SpacePress
  --canvas=/route:folder
                  Edit JSX text in a React page with Space Canvas. Repeat per page
  --dry-run       Report what would change and write nothing. It still runs the
                  app's own Sass and MDX compilers, which the plan needs
  --no-install    Skip your package manager's install, which runs package scripts as usual
  --allow-dirty   Import with uncommitted changes
  --json          Print the report as JSON

Put the app back as it was before the import:
  npx create-spacepress@latest --undo-import [directory]
`;

export async function importApp(args, version) {
  const flags = new Set(args.filter((arg) => arg.startsWith('-')));
  const canvas = [...flags].filter((flag) => flag.startsWith('--canvas=')).map((flag) => flag.slice('--canvas='.length));
  if (flags.has('--client-router') && flags.has('--native-router')) throw new Error('Choose either --client-router or --native-router.');
  const clientRouting = flags.has('--native-router') ? 'native' : flags.has('--client-router');
  const unknown = [...flags].find((flag) => !flag.startsWith('--canvas=') && !['--native-router', '--client-router', '--dry-run', '--no-install', '--allow-dirty', '--json', '--undo-import'].includes(flag));
  const directories = args.filter((arg) => !arg.startsWith('-'));
  if (unknown || directories.length > 1) throw new Error(usage);
  const root = resolve(directories[0] ?? '.');
  if (flags.has('--undo-import') && flags.size > 1) throw new Error('--undo-import takes no other options. It puts the files back right away. Nothing was changed.');
  const say = (text) => { if (!flags.has('--json')) process.stdout.write(text); };
  if (!existsSync(join(root, 'package.json'))) throw new Error(`${root} has no package.json. Run this in the app's own folder.`);
  if (flags.has('--undo-import')) { const { count, left, moved, savedIn } = await undo(root); say(`Your app is back as it was: ${count} file${count === 1 ? '' : 's'} restored. Run your package manager's install to bring its packages back.\n${moved.length ? `What you or a build added or changed is in ${savedIn}: ${moved.join(', ')}. Delete that folder if you don\'t need it.\n` : ''}${left.includes('.sp') ? 'The .sp folder still holds the local SpacePress site and what you wrote in it. Delete it if you don\'t need that.\n' : ''}${left.includes('sp') ? 'The sp folder still holds files the import didn\'t write.\n' : ''}`); return 0; }
  if (existsSync(join(root, BACKUP, 'import.json')) && !flags.has('--dry-run')) throw new Error(`An earlier import left ${BACKUP} here. Run npx create-spacepress@latest --undo-import to put your files back, or delete that folder to keep the import. Nothing was changed.`);
  if (existsSync(join(root, 'spacepress.config.ts'))) throw new Error('This is already a SpacePress app: it has a spacepress.config.ts.');
  if (existsSync(join(root, 'sp'))) throw new Error('This project already has an sp/ folder, which SpacePress needs. Rename it first. Nothing was changed.');
  if (!flags.has('--dry-run') && !flags.has('--allow-dirty')) {
    let status;
    try { status = (await exec('git', ['status', '--porcelain', '--', '.'], { cwd: root })).stdout; } catch { throw new Error('This folder isn\'t in a Git repository, so an import couldn\'t be undone. Commit it to Git first, or pass --allow-dirty. Nothing was changed.'); }
    if (status.trim()) throw new Error('Commit or stash your changes first, so the import is the only thing in `git diff`. Or pass --allow-dirty. Nothing was changed.');
  }
  if (!existsSync(join(root, 'node_modules'))) throw new Error('Install this app\'s dependencies first. The importer compiles against them. Nothing was changed.');
  const manifest = existsSync(join(root, 'package.json')) && manifestAt(root);
  const workspace = (clientRouting || manifest.dependencies?.astro || manifest.devDependencies?.astro) && workspaceRoot(root);
  if (workspace && workspace !== root && !flags.has('--dry-run') && !flags.has('--no-install')) {
    throw new Error('Use --no-install inside a pnpm workspace. The shared lockfile is outside the import backup. Run pnpm install from the workspace after reviewing the import.');
  }
  const copies = [];
  const temporary = async (parent) => {
    const dir = await mkdtemp(join(parent, '.spacepress-import-'));
    copies.push(dir);
    return dir;
  };
  const scratch = await temporary(tmpdir());
  // Ctrl+C before anything is written: only this copy has to go.
  const quit = () => { for (const dir of copies) rmSync(dir, { recursive: true, force: true }); process.exit(130); };
  const STOPS = ['SIGINT', 'SIGTERM', 'SIGHUP'];
  for (const name of STOPS) process.on(name, quit);
  const settle = () => { for (const name of STOPS) process.off(name, quit); };
  try {
    say('Reading the app and compiling it with SpacePress...\n');
    let state;
    try { state = await check(root, await compiler(scratch, version), scratch, version, canvas, clientRouting, temporary); } catch (error) {
      if (!(error instanceof TypeError || error instanceof RangeError)) throw error;
      throw new Error(`The importer failed on code it didn't expect: ${error.message}. Nothing was changed. Please report this with ${error.stack.split('\n')[1]?.trim()}`);
    }
    const report = { framework: state.framework, status: state.blocks.length ? 'refused' : flags.has('--dry-run') ? 'dry-run' : 'imported', pages: state.routes.map((route) => route.path).sort(), browserComponents: [...state.islands.keys()].map((key) => key.split('#').slice(0, 2).join('#')), problems: state.blocks, notes: state.notes, removed: state.remove, outside: outside(state.project) };
    const notice = `\nNot part of this import:\n  ${report.outside.text}\n`;
    if (state.blocks.length) {
      if (flags.has('--json')) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
      say(`\nThis ${state.framework} app can't be imported yet. Nothing was changed.\n\n${state.blocks.map(({ at, reason }) => `  ${at}\n    ${reason}\n`).join('')}\nFix ${state.blocks.length === 1 ? 'this' : 'these'} and run the command again, or give this list to your coding agent.\n${notice}`);
      return 2;
    }
    if (state.canvas) report.canvas = state.canvas;
    if (state.editing) report.editing = state.editing;
    if (!flags.has('--dry-run')) {
      settle();
      report.backup = (await apply(state, root)) ? BACKUP : undefined;
      report.next = `${workspace ? 'pnpm' : packageManager(root)} run dev`;
    }
    if (flags.has('--json')) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    const code = report.editing?.filter(({ owner }) => owner === 'code').length;
    for (const page of state.canvas ?? []) say(`\nSpace Canvas: ${page.route} → ${page.file} (${count(page.fields.length, 'text field')})\n`);
    const ownership = code ? `\nEdit ${count(code, 'page route')} in source. See --json for each route’s file and editing owner.` : '';
    say(`\n${flags.has('--dry-run') ? 'This app can be imported' : `Your ${state.framework} app is now a SpacePress app`}: ${count(report.pages.length, 'page')}, ${count(report.browserComponents.length, 'browser component')}.${ownership}\n${state.notes.length ? `\nCheck these:\n${state.notes.map(({ at, reason }) => `  ${at}\n    ${reason}\n`).join('')}` : ''}${flags.has('--dry-run') ? '\nNothing was changed.\n' : `\nNext: ${report.next}\nReview the change with git diff.${report.backup ? ` The files it replaced, with any Git ignores, are in ${BACKUP}. Delete that folder when you're done.` : ''}\nTo undo it, run npx create-spacepress@latest --undo-import here.\n`}${notice}`);
    // Last, so a failed install can't hide the report.
    if (!flags.has('--dry-run') && !flags.has('--no-install')) {
      const manager = packageManager(root);
      say(`\nInstalling the packages with ${manager}...\n`);
      const code = await run(manager, ['install'], root).catch((error) => error.message);
      await installed(root);
      if (code !== 0) throw new Error(`The app was converted, but ${manager} install failed${typeof code === 'string' ? `: ${code}` : ''}. Fix the error above and run ${manager} install. The report is above the install's output. The files the import replaced are in ${BACKUP}.`);
      say(`\nInstalled. Read the report above, then run ${report.next}.\n`);
    }
    return 0;
  } finally { settle(); await Promise.all(copies.map((dir) => rm(dir, { recursive: true, force: true }))); }
}
