// What the scripts in package.json start. A check that runs there before Next.js, or beside it, would be lost, so
// each script that starts the site has to be understood completely. What isn't is refused.
import { realpathSync } from 'node:fs';
import { join, posix } from 'node:path';
import { isScript, manifestAt } from './project.mjs';

/** Programs that run a file, or tasks written in one. */
const RUNS_CODE = /^(node|nodejs|deno|tsx|ts-node[\w-]*|vite-node|nodemon|pm2[\w-]*|forever|jiti|esno|babel-node|zx|(ba|z|da)?sh|env|exec|turbo|nx|lerna|wireit|gulp|grunt|jake|nps|moon|rush|nest|node-dev|srvx)$/;
/** Tools that read or remove the files they are given, and never run them. */
const READS = /^(eslint|prettier|biome|oxlint|stylelint|tsc|rimraf|del|kill-port|wait-on|tailwindcss|sass)$/;
const LAUNCHERS = /^(npm|npx|pnpm|pnpx|yarn|bun|bunx|next|vite|cross-env|srvx)$/;
const CODE = ['', '.js', '.mjs', '.cjs', '.jsx', '.ts', '.mts', '.cts', '.tsx', '.sh', '.bash', '/index.js', '/index.ts'];
const VERBS = /^(dev|build|start|preview|lint|info|export|telemetry|typegen|upgrade|analyze|optimize|experimental-[\w-]+)$/;
const isCode = (file) => /\.([cm]?[jt]sx?|sh|bash|py|rb|php)$|(^|\/)[^./]+$/.test(file);
/** Variables that change which programs run, whatever is written after them. */
const LOADS = /^(PATH|HOME|NODE_PATH|LD_\w+|DYLD_\w+|BASH_ENV|BUN_\w+|YARN_\w+|p?npm_config_\w+)$/i;
/** Options of `next` and `vite` that take a value. */
const VALUED = /^(-[pH]|--(port|hostname|host|keepAliveTimeout|experimental-https-(key|cert|ca)|experimental-build-mode|debug-build-paths|mode|logLevel))$/;

/**
 * The commands in a script, each a list of words without quotes, or undefined when any of it isn't plain. Plain is
 * words, whole quotes, `&&` between commands, and variables such as $PORT. Nothing here can hide another command.
 */
function read(text) {
  if (/[\\`#\n]|\$(?!\w|\{\w+(:-\w+)?\})/.test(text)) return undefined;
  const parts = [[]];
  let rest = text.trim();
  while (rest) {
    const next = /^(?:(&&)|((?:"[^"]*"|'[^']*'|[^\s"';&|<>()!~{}]|\$\{[^}]*\})+))(?=\s|&&|$)\s*/.exec(rest);
    if (!next) return undefined;
    if (next[1]) parts.push([]); else parts.at(-1).push(next[2].replace(/"([^"]*)"|'([^']*)'/g, (_all, a, b) => a ?? b));
    rest = rest.slice(next[0].length);
  }
  return parts.every((words) => words.length) ? parts : undefined;
}

/** The first Node.js option that may load more code. */
const loader = (options) => options.find((option) => !/^--[a-z][\w-]*(=[\w.,:/-]*)?$/.test(option) || /require|import|load|eval|print|config|env-file|condition|snapshot|run|test/.test(option.split('=')[0]));
/** What is wrong with a NAME=value setting, if anything. */
function setting(word) {
  const [, name, value] = /^(\w+)=(.*)$/s.exec(word);
  if (LOADS.test(name)) return `sets ${name}, which can change what runs`;
  if (name === 'NODE_OPTIONS') { const option = loader(value.split(/\s+/).filter(Boolean)); if (option) return `gives Node.js the option ${option}, which can load more code`; }
  return undefined;
}

/** The programs the app's packages bring, and whether each is the project's own code. */
const brought = new WeakMap();
function toolsOf(project) {
  if (brought.has(project)) return brought.get(project);
  const tools = new Map();
  for (const [name, from] of Object.entries({ ...project.manifest.devDependencies, ...project.manifest.optionalDependencies, ...project.manifest.dependencies })) {
    const plain = name.replace(/^@[^/]+\//, '');
    // `file:./tools/gate` is the project's own code, and so is a linked workspace.
    let own = /^(file|link|portal|workspace):|^(\.{1,2}|~)?\//.test(from);
    let bin = Object.fromEntries((NAMED[name] ?? [plain]).map((tool) => [tool, '']));
    try { const home = join(project.root, 'node_modules', name); own ||= !/[\\/]node_modules[\\/]/.test(realpathSync(home)); bin = manifestAt(home).bin ?? {}; } catch { /* not installed: it can only be called by its own name */ }
    for (const tool of typeof bin === 'string' ? [plain] : Object.keys(bin)) tools.set(tool, own ? 'own' : 'package');
  }
  for (const tool of Object.keys(typeof project.manifest.bin === 'object' ? project.manifest.bin : {})) tools.set(tool, 'own');
  brought.set(project, tools);
  return tools;
}

/** Commands whose package has another name, for an app that isn't installed. */
const NAMED = { typescript: ['tsc'], 'npm-run-all': ['npm-run-all', 'run-p', 'run-s'], 'npm-run-all2': ['npm-run-all', 'run-p', 'run-s'], 'dotenv-cli': ['dotenv'], 'react-email': ['email'], '@graphql-codegen/cli': ['graphql-codegen'], '@tinacms/cli': ['tinacms'], '@tanstack/router-cli': ['tsr'] };
/** Commands that write JavaScript, so perhaps over the framework's own server. */
const WRITES = /\b(tsup|tsdown|unbuild|esbuild|rollup|rolldown|webpack|swc|babel|ncc|cp|mv|cpx|copyfiles|shx)\b/;

class Scripts {
  constructor(project) {
    this.project = project;
    this.all = project.manifest.scripts ?? {};
    this.seen = new Set();
    /** The arguments of each `next` command found on the way. */
    this.next = [];
    /** Built servers that are started, and every other command that runs. */
    this.outputs = [];
    this.ran = [];
    this.tools = toolsOf(project);
  }

  /** Why a script can't be followed, with the ones npm runs before and after it. `more` is what `--` adds. */
  script(name, more = []) {
    const key = [name, ...more].join(' ');
    if (this.seen.has(key)) return undefined;
    this.seen.add(key);
    if (this.seen.size > 200) return 'calls too many other scripts';
    if (!Object.hasOwn(this.all, name)) return `runs a "${name}" script that isn't there`;
    const inside = (own, extra) => { const why = Object.hasOwn(this.all, own) && this.text(this.all[own], extra); return why ? `${why} (in the "${own}" script)` : undefined; };
    return first([inside(`pre${name}`), this.text(this.all[name], more), inside(`post${name}`)]);
  }
  text(text, more = []) {
    const parts = read(text);
    if (!parts) return `has \`${text}\`, which holds more than plain commands joined by &&`;
    parts.at(-1).push(...more);
    return first(parts.map((words) => this.command(words)));
  }
  command(list) {
    let words = list;
    for (let i = 0; i < words.length && (/^\w+=/.test(words[i]) || (words[i] === 'cross-env' && this.tools.get('cross-env') !== 'own')); i++) { const why = words[i] !== 'cross-env' && setting(words[i]); if (why) return why; if (!/^\w+=|^cross-env$/.test(words[i + 1] ?? '')) { words = words.slice(i + 1); break; } }
    const [called, ...args] = words;
    if (!called) return undefined;
    const tool = called.replace(/^(\.\/)?node_modules\/\.bin\//, '');
    if (!/^(node|srvx|npm|npx|pnpm|pnpx|yarn|bun|bunx)$/.test(tool)) this.ran.push(words.join(' '));
    if (this.tools.get(tool) === 'own') return `runs ${tool}, which is this project's own code`;
    if (tool === 'next' || tool === 'vite') return this.framework(tool, args);
    if (/^(npm|pnpm|yarn|bun)$/.test(tool)) return this.manager(tool, args.filter((word) => !/^(-s|--silent|--bun)$/.test(word)));
    if (/^(npx|pnpx|bunx)$/.test(tool)) {
      const [name = '', ...rest] = args.filter((word) => !/^(-y|--yes|--no-install|--bun)$/.test(word));
      return name ? this.command([name.replace(/(?<=.)@[\w.^~-]+$/, ''), ...rest]) : `runs ${tool} with nothing to run`;
    }
    if (tool === 'node') {
      const rest = args.filter((word) => !/^--env-file(-if-exists)?=\.env[\w.]*$/.test(word));
      const at = rest.findIndex((word) => !word.startsWith('-'));
      if (at >= 0 && !loader(rest.slice(0, at)) && /^(\.\/)?node_modules\/(next\/dist\/bin|\.bin)\/next$/.test(rest[at])) return first([rest.length < args.length && this.variables(), this.command(['next', ...rest.slice(at + 1)])]);
      return first([rest.length < args.length && this.variables(), this.output(rest)]);
    }
    // TanStack Start's own templates start this way.
    if (tool === 'srvx' && args.slice(0, -1).join(' ') === '--prod -s ../client') return this.output(args.slice(-1));
    if (RUNS_CODE.test(tool)) return `runs ${tool}, which can run any code`;
    if (this.tools.get(tool) !== 'package') return `runs ${tool}, which isn't a tool from this app's dependencies`;
    if (/^(npm-run-all|run-[ps])$/.test(tool)) return first(args.filter((word) => !/^(-[psl]+|--(parallel|sequential|serial|print-label))$/.test(word)).map((word) => this.group(word)));
    if (tool === 'concurrently') return first(args.map((word, i) => /^(-[rk]|--(names|prefix-colors|prefix)=.*|--(raw|kill-others|kill-others-on-fail)|-[ncp]|--(names|prefix-colors|prefix))$/.test(word) || /^(-[ncp]|--(names|prefix-colors|prefix))$/.test(args[i - 1] ?? '') ? undefined : /^(npm|pnpm|yarn|bun):/.test(word) ? this.group(word.replace(/^\w+:/, '')) : this.text(word)));
    // A tool can start something itself: `dotenv -- next dev`, `tinacms server:start -c "next dev"`.
    const at = args.findIndex((word) => LAUNCHERS.test(word) || RUNS_CODE.test(word));
    const own = at < 0 ? args : args.slice(0, at);
    return first([...own.map((word, i) => {
      if (/^--(require|import|preload|(experimental-)?loader)(=|$)/.test(word) || (word === '-r' && /^[./]/.test(own[i + 1] ?? ''))) return `gives ${tool} the option ${word}, which can load more code`;
      if (/^\w+=/.test(word)) return setting(word);
      if (/[\s;&|<>()]/.test(word)) return this.text(word);
      if (READS.test(tool)) return undefined;
      if (/[$*?[]/.test(word)) return `gives ${tool} \`${word}\`, which is worked out when it runs`;
      // `start-server-and-test start …` runs a script by its name.
      if (Object.hasOwn(this.all, word)) return this.script(word);
      if (this.tools.get(word) === 'own') return this.command([word]);
      return !/^--config(=|$)/.test(word) && !/^(-c|--config)$/.test(own[i - 1] ?? '') && word.split(/[=,:]/).some((part) => part && this.file(part)) ? `gives ${tool} the file ${word}, which it may run` : undefined;
    }), at < 0 ? undefined : first([this.variables(own), this.command(args.slice(at))])]);
  }
  /** Settings in the .env files that a command reads before it starts Node.js. */
  variables(words = []) {
    const named = words.flatMap((word) => word.split(/[=,]/)).map((word) => posix.normalize(word));
    for (const file of this.project.files) if (/^\.env[^/]*$/.test(file) || named.includes(file)) for (const [, name, value] of this.project.read(file).matchAll(/^\s*(?:export\s+)?(\w+)\s*=\s*(.*)$/gm)) if (name === 'NODE_OPTIONS' || LOADS.test(name)) { const why = setting(`${name}=${value.trim().replace(/^(['"])(.*)\1$/, '$2')}`); if (why) return `reads ${file}, which ${why}`; }
    return undefined;
  }
  /** A code file of the project that a word names, with or without its extension. */
  file(word) { const path = posix.normalize(/^\.\/?$/.test(word) ? this.project.manifest.main ?? 'index' : word).replace(/\/$/, ''); return CODE.map((end) => path + end).find((name) => this.project.has(name) && isCode(name)); }
  manager(tool, args) {
    const [verb, ...rest] = args;
    if (!verb) return `runs ${tool} install, which can run more scripts`;
    if (tool === 'bun') { const why = this.variables(); if (why) return why; }
    // npm reads the options before `--` itself, and some of them load code.
    const option = tool === 'npm' && rest.slice(0, rest.includes('--') ? rest.indexOf('--') : undefined).find((word) => word.startsWith('-') && word !== '--if-present');
    if (option) return `gives npm the option ${option}`;
    const plus = (list) => list.filter((word, i) => word !== '--' || list.indexOf('--') !== i);
    if (verb === 'run' || verb === 'run-script') return Object.hasOwn(this.all, rest[0] ?? '') || tool === 'npm' ? this.script(rest[0], plus(rest.slice(1))) : this.command(rest);
    if (verb === 'exec' || verb === 'dlx') return this.command(rest[0] === '--' ? rest.slice(1) : rest);
    if (tool === 'npm') return /^(start|test)$/.test(verb) ? this.script(verb, plus(rest)) : `runs npm ${verb ?? ''}, which the importer can't follow`;
    return Object.hasOwn(this.all, verb ?? '') ? this.script(verb, plus(rest)) : this.command(args);
  }
  /** `dev:*`, as run-p and concurrently read it. */
  group(word) {
    if (/[^\w:.*-]/.test(word)) return `runs scripts by \`${word}\`, which the importer can't follow`;
    const wanted = new RegExp(`^${word.replace(/[.-]/g, '\\$&').replace(/\*+/g, '.*')}$`);
    const names = Object.keys(this.all).filter((name) => wanted.test(name));
    return names.length ? first(names.map((name) => this.script(name))) : `runs a "${word}" script that isn't there`;
  }
  framework(tool, args) {
    const verb = VERBS.test(args[0] ?? '') ? args[0] : 'dev';
    const folder = folderOf(verb === args[0] ? args.slice(1) : args);
    if (tool === 'next') this.next.push([verb, folder]);
    if (args.some((word) => /^(-c|--config|--configLoader)(=|$)/.test(word))) return `gives ${tool} another config`;
    return !/^(dev|start|build|preview)$/.test(verb) || !folder || (tool === 'next' && folder === 'src') ? undefined : `runs ${tool} in ${folder}, which is another app`;
  }
  /** `node .output/server/index.mjs` runs the framework's own server, when nothing but its build can write that file. */
  output(args) {
    const [file, ...rest] = args;
    const tanstack = this.project.dependency('next') === undefined;
    const known = !rest.length && (tanstack ? /^(\.\/)?(\.output\/server\/index\.mjs|dist\/server\/(server|index)\.js)$/ : /^(\.\/)?\.next\/standalone\/server\.js$/).test(file ?? '');
    if (!known) return 'runs a file with node, which may check visitors';
    this.outputs.push(file);
    return undefined;
  }
  /** Whether TypeScript writes JavaScript here. Another config, or none that says otherwise, may. */
  emits(text) {
    return text.split('&&').some((part) => /\btsc\b/.test(part) && !/--noEmit\b(?!\s+false)/.test(part) && (/\s(-p|-b|--project|--build|--outDir|--noEmit)\b/.test(part) || !this.project.has('tsconfig.json') || !/^\s*"noEmit"\s*:\s*true/m.test(this.project.read('tsconfig.json'))));
  }
  /** Whether anything but the framework's build may have written the server that was started. */
  written() {
    if (!this.outputs.length) return undefined;
    const build = new Scripts(this.project);
    const unknown = Object.hasOwn(this.all, 'build') ? build.script('build') : 'has no build';
    return !unknown && ![...Object.values(this.all), ...this.ran].some((text) => WRITES.test(text) || this.emits(text)) ? undefined : `runs ${this.outputs[0]}, and another command may write its own code there`;
  }
}
const first = (list) => list.find(Boolean) || undefined;
/** The folder `next` or `vite` is given, or undefined for the project's own. */
const folderOf = (args) => { const word = args.find((item, i) => !item.startsWith('-') && !VALUED.test(args[i - 1] ?? '')); return word === undefined ? undefined : posix.normalize(word).replace(/\/$/, '').replace(/^\.$/, '') || undefined; };

/** Whether a script starts the site, in whatever way it is written. */
const starts = (text, tool) => new RegExp(`\\b${tool}(@\\S+)?\\s+(dev|start)\\b|(^|&&|[;&|"'(])\\s*(\\w+=\\S*\\s+|(npx|pnpx|bunx|yarn|pnpm|bun|--bun|exec|run|cross-env)\\s+)*${tool}(?![\\w:.@/-]|\\s+(?!(dev|start)\\b)${VERBS.source.slice(1, -1)}(\\s|$))`).test(text);

const HOW = 'If it checks visitors, WordPress wouldn\'t run that check: move it into `export const access`. Otherwise start the site with the framework\'s own command, and give the rest a script of its own';
/** Refuses each script that starts the site in a way that can't be followed, and names the others that run the project's code. */
export function startScripts(plan) {
  const { project } = plan;
  const scripts = Object.entries(project.manifest.scripts ?? {});
  const others = [];
  const followed = new Set();
  const names = new Scripts(project);
  for (const [name, text] of scripts) {
    const own = name === 'start' && text.split(/\s+/).map((word) => word.replace(/^\.\//, '')).find((word) => project.has(word) && isScript(word));
    if (own) plan.block(own, 'the "start" script runs this file. Move what it does into the app, then delete it');
    if (/^(dev|start)$/.test(name) || starts(text, plan.framework === 'Next.js' ? 'next' : 'vite')) {
      const all = new Scripts(project);
      const why = all.script(name) ?? all.written();
      for (const key of all.seen) followed.add(key.split(' ')[0]);
      if (why) plan.block('package.json', `the "${name}" script ${why}. ${HOW}`);
    } else if (text.split(/[\s"'=;&|()]+/).some((word, i, all) => /^(node|deno|tsx|ts-node|nodemon|pm2|(ba|z)?sh)$/.test(word) || ((/[./]/.test(word) || (/^(bun|run)$/.test(all[i - 1] ?? '') && !Object.hasOwn(names.all, word))) && !/^--config$/.test(all[i - 1] ?? '') && names.file(word)))) others.push(name);
  }
  // Those that `dev` or `start` runs were read above.
  const unread = others.filter((name) => !followed.has(name)).map((name) => `"${name}"`);
  if (unread.length) plan.note('package.json', `${unread.length === 1 ? `the script ${unread[0]} runs` : `the scripts ${unread.join(', ')} run`} code the importer didn't read. If one of them starts the site or checks visitors, move that check into \`export const access\``);
}
/** The folder of each `next` command that serves or builds the site. A script that can't be read is searched for them. */
export function nextFolders(project) {
  return Object.values(project.manifest.scripts ?? {}).flatMap((text) => {
    const scripts = new Scripts(project);
    if (!read(text) || scripts.text(text)) for (const [, verb, rest] of text.matchAll(/\bnext\s+(dev|build|start)\b([^;&|"'`]*)/g)) scripts.next.push([verb, folderOf(rest.trim().split(/\s+/).filter(Boolean))]);
    return scripts.next.filter(([verb]) => /^(dev|build|start)$/.test(verb)).map(([, folder]) => folder);
  });
}

/** Files that often say how a site starts, or who gets in. They are listed in the notice at the end, and never judged. */
const OUTSIDE = /(^|\/)((?![^/]*\.[cm]?[jt]s$)[^/]*(docker|containerfile|compose|nginx|caddy|apache|httpd|haproxy|traefik|envoy|supervisor)[^/]*|procfile[^/]*|(gnu)?makefile|justfile|taskfile[^/]*|(ecosystem|pm2|nodemon)[^/]*\.(c?js|mjs|json|ya?ml)|\.ht(access|passwd)|(app|render|heroku|apprunner|amplify)\.ya?ml|(fly|railway|netlify|nixpacks|wrangler|vercel|firebase|now)[^/]*\.(toml|jsonc?)|(sst|open-next)\.config\.\w+|captain-definition|\.?mise\.toml|[^/]*(deployment|ingress|service|task-definition)\.(ya?ml|json)|[^/]+\.(sh|bash|zsh|ps1|bat|cmd|service|tf|conf|vcl|docker))$|(^|\/)(\.?k8s|kubernetes|kustomize|helm|charts?|deploy(ment)?s?|infra(structure)?|terraform|ops|\.ebextensions|\.platform)\/|^\.github\/workflows\/[^/]*deploy/i;
const TEXT = /\.(mdx?|txt|[jt]sx|css|s[ac]ss|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp[34]|webm|zip|map)$|(^|\/)\.dockerignore$/i;
const APP = /^(src|app|pages|components|lib|content|public)\/.*\.[cm]?[jt]s$/;
export function outside(project) {
  const files = project.files.filter((file) => !TEXT.test(file) && !APP.test(file) && (OUTSIDE.test(file) || (/(^|\/)(\.npmrc|\.yarnrc[^/]*|pnpm-workspace\.yaml|bunfig\.toml|\.env[^/]*|package\.json)$/.test(file) && /node[-_]?options|script-?shell|^\s*"?preload|"apps"|"nodemonConfig"/im.test(project.read(file)))));
  const named = files.length > 12 ? `${files.slice(0, 12).join(', ')} and ${files.length - 12} more` : files.join(', ');
  return { files, text: `The site moves to WordPress. Logins, address rules, headers and redirects set up outside the app's code don't come along, and this import can't tell which ones you had. Set them up again with \`export const access\` or on the new host. ${files.length ? `These files look like hosting or start-up settings: ${named}. There may be others` : 'It found no files that look like hosting or start-up settings, but there may be some'}, such as at your host or in a folder above this one.` };
}
