// `create-spacepress --import`: turns a Next.js or TanStack Start app into a SpacePress app.
// Everything is planned and compiled in a temporary copy. The project changes only if that works.
import { execFile, spawn } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { ImportError, parseModule, source, walk } from './ast.mjs';
import { SERVER_IMPORT, SHIM, shimSource } from './client.mjs';
import { isNext, planNext } from './next.mjs';
import { Project, isScript, isStyle } from './project.mjs';
import { finishDocument } from './route.mjs';
import { isTanStack, planTanStack } from './tanstack.mjs';

const exec = promisify(execFile);
const FRAMEWORK_PACKAGES = /^(next|@next\/(?!eslint-plugin-next).*|@tanstack\/(react-router|react-start|react-router-devtools|router-.*|start-.*|react-router-ssr-query|devtools-vite)|nitro|vinxi|vite|@vitejs\/.*|vite-tsconfig-paths|babel-plugin-react-compiler|server-only|geist|tailwindcss|@tailwindcss\/(postcss|vite)|postcss|autoprefixer)$/;

export function plan(root, forced = new Set(), version = undefined) {
  const project = new Project(root);
  const blocks = new Map();
  const notes = new Map();
  const state = {
    project, forced, version, files: new Map(), copies: new Map(), browser: new Map(), server: new Map(), islands: new Map(), tails: new Map(), claimed: new Map(), styles: new Map(),
    browserFixes: new Map(), moved: new Set(), origins: new Map(), uses: new Map(), unrendered: new Set(), fonts: new Map(), fontCss: new Set(), env: new Set(), bodyClasses: [], routes: [],
    block: (at, reason) => blocks.set(`${at} ${reason}`, { at, reason }), note: (at, reason) => notes.set(`${at} ${reason}`, { at, reason }),
    serves: (path) => state.routes.some((route) => route.path === path.replace(/[?#].*$/, '')),
  };
  if (isNext(project)) { state.framework = 'Next.js'; planNext(state); }
  else if (isTanStack(project)) { state.framework = 'TanStack Start'; planTanStack(state); }
  else throw new ImportError(`${project.root} isn't a Next.js or TanStack Start app: package.json lists neither next nor @tanstack/react-start.`);
  const react = Number(/\d+/.exec(project.dependency('react') ?? '')?.[0]);
  if (state.islands.size && react && react < 19) state.block('package.json', `browser components need React 19, and this app uses ${react}. Upgrade react and react-dom first`);
  if (state.islands.size && !existsSync(join(project.root, 'node_modules/@types/react'))) state.block('package.json', 'the compiler checks browser components against React\'s types. Install @types/react and @types/react-dom as dev dependencies first');
  contexts(state);
  finishDocument(state);
  if (state.unrendered.size) state.note('sp/components/islands/', `${state.unrendered.size} browser component${state.unrendered.size === 1 ? '' : 's'} with data from the request (${[...state.unrendered].slice(0, 4).join(', ')}${state.unrendered.size > 4 ? ', …' : ''}) appear once their JavaScript runs. PHP can't render React, so they aren't in the HTML. Their props travel as JSON, so a Date arrives as text`);
  if (state.env.size) state.note('.env', `browser code reads renamed variables: ${[...state.env].join(', ')}. Rename them where you set them`);
  output(state);
  state.blocks = [...blocks.values()];
  state.notes = [...notes.values()];
  return state;
}

// Islands are separate React roots, so a provider around the page can't reach components inside it.
function contexts(state) {
  for (const [key, { id }] of state.islands) {
    const [target] = key.split('#');
    const used = [...state.files.values()].some((text) => text.includes(`</${id}>`));
    if (!used) continue;
    const provider = state.project.has(target) ? /createContext|\.Provider\b|Provider[\s>]/.test(state.project.read(target)) : /Provider/.test(key);
    if (!provider) continue;
    const readers = [...state.browser.keys()].filter((file) => file !== target && state.project.module(file).imports.some((item) => (item.target ?? item.source) === target || (!state.project.has(target) && item.source === target) || (state.project.has(target) && state.project.module(target).imports.some((own) => own.source === item.source && !['react', 'react-dom'].includes(own.source) && !own.target && /Provider/.test(own.names.join(' '))))));
    if (readers.length) state.block(readers[0], `this component reads a React context that ${target} provides around the page. Each SpacePress island is its own React root. Render the provider and its readers in one "use client" component`);
  }
}

function output(state) {
  const { project, files } = state;
  for (const [file, text] of state.browser) if (text !== null) files.set(file, text);
  if (state.shim) files.set(SHIM, shimSource);
  const name = (project.manifest.name ?? basename(project.root)).replace(/^@[^/]+\//, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'site';
  const options = { name, ...(state.tailwind ? { browser: true } : {}), ...(state.fonts.size ? { style: { fonts: { bundle: [...state.fonts.values()] } } } : {}) };
  files.set('spacepress.config.ts', `import { defineConfig } from "spacepress";\n\nexport default defineConfig(${source(options)});\n`);
  if (state.tailwind) files.set('browser/index.ts', '// Turns on the browser build, which compiles Tailwind. Import browser code from pages instead.\nexport {};\n');
  const react = state.islands.size > 0;
  files.set('sp/tsconfig.json', `${JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true, noEmit: true, allowImportingTsExtensions: true, jsx: 'react-jsx', jsxImportSource: 'spacepress', rootDirs: ['..', './_generated/types/'], types: ['node'], ...(react ? {} : { paths: { react: ['../node_modules/spacepress/types/react-shim.d.ts'] } }) }, include: ['../spacepress.config.ts', '.'], exclude: ['dist'] }, null, 2)}\n`);
  const sources = new Set([...state.moved, ...state.browser.keys(), 'package.json']);
  for (const file of [...files.keys(), ...state.copies.keys()]) if (existsSync(join(project.root, file)) && !sources.has(file)) state.block(file, 'the import needs to write this file, and it already exists. Rename yours first');
  state.remove = removable(state);
  customServers(state);
  const manifest = structuredClone(project.manifest);
  const used = packagesInUse(state);
  for (const key of ['dependencies', 'devDependencies']) for (const dep of Object.keys(manifest[key] ?? {})) if (FRAMEWORK_PACKAGES.test(dep) && !used.has(dep)) delete manifest[key][dep];
  manifest.scripts = scripts(state, manifest.scripts ?? {});
  manifest.imports = { ...manifest.imports, '#sp/*': './sp/_generated/*' };
  if (react) manifest.dependencies = { ...manifest.dependencies, react: project.dependency('react'), 'react-dom': project.dependency('react-dom') ?? project.dependency('react') };
  manifest.devDependencies = { ...manifest.devDependencies, spacepress: process.env.SP_CLI_PACKAGE || state.version || '1.0.1' };
  files.set('package.json', `${JSON.stringify(manifest, null, 2)}\n`);
  const ignore = project.root && existsSync(join(project.root, '.gitignore')) ? '\n' : '';
  state.ignore = `${ignore}# SpacePress\n.sp/\nsp/dist/\nsp/_generated/*\n!sp/_generated/migrations/\n!sp/_generated/wp-plugins.lock.json\n!sp/_generated/plugins.lock.json\npublic/spacepress-assets/\npublic/spacepress-styles/\npublic/spacepress-islands/\n`;
}

/** Strings and imports that name project files, in a script that stays or in a rewritten one. */
function mentions({ project, browser }, file) {
  if (!isScript(file)) return [];
  const found = [];
  try {
    // A rewritten browser file reads what its new text imports, such as a stylesheet beside it.
    if (browser.has(file)) {
      for (const { source: from } of parseModule(browser.get(file), file).body) if (from?.value.startsWith('.')) { const target = project.locate(file, from.value); if (target) found.push(target); }
      return found;
    }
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
  const queue = project.files.filter((file) => !remove.has(file));
  for (const [name, command] of Object.entries(project.manifest.scripts ?? {})) for (const word of command.split(/[\s"'=]+/)) if (remove.has(word.replace(/^\.\//, '')) && !/^(next|vite|app|nitro|postcss|tsr)\.config\./.test(word)) keep(`the "${name}" script`, word.replace(/^\.\//, ''));
  while (queue.length) {
    const file = queue.pop();
    for (const target of mentions(state, file)) keep(file, target);
    for (const target of named(state, file, remove)) keep(file, target);
    if (isStyle(file)) for (const [, path] of project.read(file).matchAll(/["'(]([^"'()\s]+\.\w+)["')]/g)) { const target = project.locate(file, path.startsWith('.') ? path : `./${path}`); if (target) keep(file, target); }
  }
  return [...remove];
}

const READS_ALL = /^(\.|tsconfig|jsconfig|eslint|tailwind|postcss|prettier|biome|components\.json|(vitest|jest|playwright|cypress|next|vite|app|tsr)\.|package-lock|npm-shrinkwrap|CODEOWNERS|knip|turbo)/;
/** Paths and globs to converted files, written in any other text file: a config, a shell script. */
function named({ project }, file, candidates) {
  if (!candidates.size || isStyle(file) || /\.(mdx?|txt|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp4|lock|map)$|(^|\/)(pnpm-lock\.yaml|package\.json)$/.test(file) || READS_ALL.test(basename(file))) return [];
  const text = project.read(file);
  if (text.length > 1_000_000 || text.includes('\0')) return [];
  const words = [...new Set(text.match(/[\w@.*{},[\]()$-]*\/[\w@./*{},[\]()$-]+/g) ?? [])].map((word) => word.replace(/^(\.{1,2}\/)+/, '').replace(/[,)\].]+$/, ''));
  return [...candidates].filter((target) => words.some((word) => {
    if (!word) return false;
    const star = word.search(/[*{]/);
    if (star > 0) return target.startsWith(word.slice(0, star));
    return word.endsWith(target) || word === target.replace(/\.\w+$/, '') || target.startsWith(`${word.replace(/\/$/, '')}/`) && !/\.\w+$/.test(word) && !isScript(file);
  }));
}

/** A server or script of the app's own that starts the framework stops working without it. */
function customServers(state) {
  const { project } = state;
  const removed = new Set(state.remove);
  for (const file of project.files) {
    if (removed.has(file) || state.browser.has(file) || !isScript(file) || /(^|\/)(tests?|__tests__|e2e)\/|\.(test|spec|config)\./.test(file)) continue;
    let imports;
    try { ({ imports } = project.module(file)); } catch { continue; }
    if (imports.some((item) => !item.typeOnly && !item.target && /^(next$|next\/dist\/|vinxi|nitro|@tanstack\/react-start\/server)/.test(item.source)) || (/\brequire\(\s*["']next["']/.test(project.read(file)))) state.block(file, 'this file starts the app\'s own server, and may check requests. Move what it does into the app, then delete it');
  }
  const start = project.manifest.scripts?.start ?? '';
  const own = start.split(/\s+/).map((word) => word.replace(/^\.\//, '')).find((word) => project.has(word) && isScript(word));
  if (own) state.block(own, `the "start" script runs this file. Move what it does into the app, then delete it`);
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
    const kept = [];
    let last = '';
    for (const part of command.split(/(\s*(?:&&|\|\||;|\||(?<!>)&(?![>\d]))\s*)/)) {
      if (/^\s*(&&|\|\||;|\||&)\s*$/.test(part)) { last = part; continue; }
      const found = /^((?:[A-Z_]\w*=\S+\s+|cross-env\s+|(?:npx|pnpm|bunx|yarn)\s+(?:exec\s+)?)*)(next|vite|vinxi|tsr|tsc|node)(?=\s|$)\s*(.*)$/.exec(part.trim());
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
    else if (name !== 'check' && !after[name].includes(command)) state.block('package.json', `can't tell how the "${name}" script starts this app. Make it run the framework's own command`);
  }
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

/** Compiles the plan in a copy. Components PHP can't run become browser components, then it tries again. */
async function check(root, bin, scratch, version) {
  const forced = new Set();
  const why = new Map();
  for (let round = 0; ; round++) {
    const state = plan(root, forced, version);
    if (state.blocks.length) {
      // Only when moving files to the browser would solve every problem. Any other one must be seen.
      const solvable = state.blocks.every(({ at, reason }) => state.browserFixes.has(`${at} ${reason}`));
      const fixes = (solvable ? [...new Set(state.browserFixes.values())] : []).filter((file) => !forced.has(file) && canRunInBrowser(state, file, state.server.get(file) ?? [...state.origins].find(([, from]) => from === file)?.[0] ?? ''));
      if (!fixes.length || round > 12) return state;
      for (const file of fixes) { forced.add(file); why.set(file, 'it passes components or functions to browser components'); }
      continue;
    }
    const stage = join(scratch, `app-${round}`);
    await mkdir(stage);
    await write(state, stage);
    await symlink(join(await realpath(root), 'node_modules'), join(stage, 'node_modules'));
    let result;
    try { result = JSON.parse((await exec(bin, ['check', stage, '--json'], { maxBuffer: 64 * 1024 * 1024 })).stdout); }
    catch (error) { try { result = JSON.parse(error.stdout); } catch { throw new ImportError(`the SpacePress compiler failed: ${error.stderr || error.message}`); } }
    const problems = [...(result.diagnostics ?? []).filter((item) => item.severity !== 'warning').map((item) => ({ file: item.location?.file, line: item.location?.line, message: item.message, help: item.help })),
      ...(result.typeDiagnostics ?? []).filter((item) => item.severity === 'error').map((item) => ({ file: item.file, line: item.line, message: item.message }))];
    state.stage = stage;
    if (!problems.length) { for (const [file, reason] of why) state.notes.push({ at: file, reason: `runs in the browser as React, so everything written in this file is now public. PHP can't run it: ${reason}` }); return state; }
    let retry = false;
    for (const { file, message } of problems) {
      const from = state.origins.get(file);
      if (from && !forced.has(from) && canRunInBrowser(state, from, file)) { forced.add(from); why.set(from, message); retry = true; }
    }
    if (!retry || round > 12) {
      state.blocks = problems.map(({ file, line, message, help }) => ({ at: state.origins.get(file) ?? file ?? 'project', reason: `${message}${help ? ` (${help})` : ''}${file ? ` [${file}:${line}]` : ''}` }));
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
  const module = project.module(file);
  // Next.js server files never reach the browser, so none may start to. TanStack Start sends its
  // components there already.
  if (!state.isomorphic || !module.jsx || module.client) return false;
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

function packageManager(root) {
  return [['pnpm-lock.yaml', 'pnpm'], ['yarn.lock', 'yarn'], ['bun.lock', 'bun'], ['bun.lockb', 'bun']].find(([file]) => existsSync(join(root, file)))?.[1] ?? 'npm';
}
const run = (command, args, cwd) => new Promise((done, fail) => { const child = spawn(command, args, { cwd, stdio: ['ignore', 2, 2] }); child.once('error', fail); child.once('exit', done); });

export const usage = `Import a Next.js or TanStack Start app:
  npx create-spacepress@latest --import [directory]

  --dry-run       Report what would change and write nothing
  --no-install    Skip installing dependencies
  --allow-dirty   Import with uncommitted changes
  --json          Print the report as JSON
`;

export async function importApp(args, version) {
  const flags = new Set(args.filter((arg) => arg.startsWith('-')));
  const unknown = [...flags].find((flag) => !['--dry-run', '--no-install', '--allow-dirty', '--json'].includes(flag));
  const directories = args.filter((arg) => !arg.startsWith('-'));
  if (unknown || directories.length > 1) throw new Error(usage);
  const root = resolve(directories[0] ?? '.');
  const say = (text) => { if (!flags.has('--json')) process.stdout.write(text); };
  if (!existsSync(join(root, 'package.json'))) throw new Error(`${root} has no package.json. Run this in the app's own folder.`);
  if (existsSync(join(root, 'spacepress.config.ts'))) throw new Error('This is already a SpacePress app: it has a spacepress.config.ts.');
  if (existsSync(join(root, 'sp'))) throw new Error('This project already has an sp/ folder, which SpacePress needs. Rename it first. Nothing was changed.');
  if (!flags.has('--dry-run') && !flags.has('--allow-dirty')) {
    let status;
    try { status = (await exec('git', ['status', '--porcelain', '--', '.'], { cwd: root })).stdout; } catch { throw new Error('This folder isn\'t in a Git repository, so an import couldn\'t be undone. Commit it to Git first, or pass --allow-dirty. Nothing was changed.'); }
    if (status.trim()) throw new Error('Commit or stash your changes first, so the import is the only thing in `git diff`. Or pass --allow-dirty. Nothing was changed.');
  }
  if (!existsSync(join(root, 'node_modules'))) throw new Error('Install this app\'s dependencies first. The importer compiles against them. Nothing was changed.');
  const scratch = await mkdtemp(join(tmpdir(), 'spacepress-import-'));
  try {
    say('Reading the app and compiling it with SpacePress...\n');
    let state;
    try { state = await check(root, await compiler(scratch, version), scratch, version); } catch (error) {
      if (!(error instanceof TypeError || error instanceof RangeError)) throw error;
      throw new Error(`The importer failed on code it didn't expect: ${error.message}. Nothing was changed. Please report this with ${error.stack.split('\n')[1]?.trim()}`);
    }
    const report = { framework: state.framework, status: state.blocks.length ? 'refused' : flags.has('--dry-run') ? 'dry-run' : 'imported', pages: state.routes.map((route) => route.path).sort(), browserComponents: [...state.islands.keys()].map((key) => key.split('#').slice(0, 2).join('#')), problems: state.blocks, notes: state.notes, removed: state.remove };
    if (state.blocks.length) {
      if (flags.has('--json')) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
      say(`\nThis ${state.framework} app can't be imported yet. Nothing was changed.\n\n${state.blocks.map(({ at, reason }) => `  ${at}\n    ${reason}\n`).join('')}\nFix ${state.blocks.length === 1 ? 'this' : 'these'} and run the command again, or give this list to your coding agent.\n`);
      return 2;
    }
    if (!flags.has('--dry-run')) {
      await write(state, root);
      for (const file of state.remove) await rm(join(root, file));
      const ignore = join(root, '.gitignore');
      await writeFile(ignore, `${existsSync(ignore) ? (await readFile(ignore, 'utf8')).trimEnd() + '\n' : ''}${state.ignore}`);
      const manager = packageManager(root);
      report.next = `${manager} run dev`;
      if (!flags.has('--no-install')) {
        const code = await run(manager, ['install'], root);
        if (code !== 0) throw new Error(`The app was converted, but ${manager} install failed. Fix the error above and run ${manager} install.`);
      }
    }
    if (flags.has('--json')) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    say(`\n${flags.has('--dry-run') ? 'This app can be imported' : `Your ${state.framework} app is now a SpacePress app`}: ${count(report.pages.length, 'page')}, ${count(report.browserComponents.length, 'browser component')}.\n${state.notes.length ? `\nCheck these:\n${state.notes.map(({ at, reason }) => `  ${at}\n    ${reason}\n`).join('')}` : ''}${flags.has('--dry-run') ? '\nNothing was changed.\n' : `\nNext: ${report.next}\nReview the change with git diff.${flags.has('--allow-dirty') ? '' : ' To undo it, run git restore . and git clean -fd here.'}\n`}`);
    return 0;
  } finally { await rm(scratch, { recursive: true, force: true }); }
}
