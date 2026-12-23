// What starts the site. A command can load a check before Next.js, or run a server of its own that has one.
// So every start command must be one of a few known forms, and anything else is refused.
import { isScript } from './project.mjs';

/** Splits shell text into commands, each a list of words without quotes. */
export function commands(text) {
  const out = [[]];
  let word;
  let quote = '';
  const end = () => { if (word !== undefined) out.at(-1).push(word); word = undefined; };
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quote) { if (char === quote) quote = ''; else word += char; continue; }
    if (char === '"' || char === '\'') { quote = char; word ??= ''; continue; }
    if (char === '\\' && text[i + 1] === '\n') { i++; end(); continue; }
    // `2>&1` and `>&2` aren't separators.
    if (/[;\n|]/.test(char) || (char === '&' && !/>$/.test(word ?? '') && text[i + 1] !== '>')) { end(); if (out.at(-1).length) out.push([]); continue; }
    if (/\s/.test(char)) end(); else word = (word ?? '') + char;
  }
  end();
  return out.filter((words) => words.length);
}

/** Settings that change nothing about who may see a page. */
const PLAIN_ENV = /^(NODE_ENV|PORT|HOST|HOSTNAME|TZ|BROWSER|FORCE_COLOR|NEXT_TELEMETRY_DISABLED|NODE_NO_WARNINGS|WATCHPACK_POLLING|NEXT_OTEL_\w+)=/;
/** Options of `next` and `vite` that take a value. */
const VALUED = /^(-p|--port|-H|--hostname|--host|--keepAliveTimeout|--experimental-https-(key|cert|ca))$/;
const FLAGS = { next: /^--(turbo|turbopack|webpack|inspect|experimental-https|no-lint|debug|profile|disable-source-maps)$/, vite: /^--(open|strictPort|host|force)$/ };
/** Tools that prepare something and leave, or run beside the site. The converted script keeps them. */
const BESIDE = [/^prisma (generate|migrate deploy|migrate dev|db push)\b/, /^drizzle-kit (generate|migrate|push)\b/, /^(rm|rimraf|mkdir|echo|sleep|tee|pino-pretty|tsc)( |$)/, /^convex dev\b/, /^docker(-| )compose( (-f|--file) \S*compose[\w.-]*\.ya?ml)* (up|build|down)( (-d|--build|--detach|--wait))*$/, /^next-sitemap$/];
const RUNNERS = /^(npx|pnpx|bunx|cross-env|exec|dumb-init|tini|--)$/;

/** Checks the start commands of one app. `scripts` are package.json's, which can name each other. */
class Starts {
  constructor(project) { this.project = project; this.scripts = project.manifest.scripts ?? {}; this.reached = new Set(); }
  /** Whether every command in the text is known. `built` says that Next.js's own server.js is copied in. */
  all(text, built) { return commands(text).every((words) => this.known(words, built)); }
  named(name) { if (this.reached.has(name)) return true; this.reached.add(name); return Object.hasOwn(this.scripts, name) && (name === 'build' || this.all(this.scripts[name])); }
  known(list, built = false) {
    let words = list.filter((word) => !/^\d?>>?(&\d|\S*)$/.test(word));
    while (words.length && (RUNNERS.test(words[0]) || PLAIN_ENV.test(words[0]))) words = words.slice(1);
    if (!words.length) return true;
    // `$(node guard.js)` runs something else first.
    if (words.some((word) => /\$\(|`/.test(word))) return false;
    words = [words[0].replace(/^\/(usr\/(local\/)?)?s?bin\//, ''), ...words.slice(1)];
    if (RUNNERS.test(words[0])) return this.known(words.slice(1), built);
    const [tool, verb] = words;
    if (tool === 'bun' && built && words.length === 2 && /^(\.\/)?server\.js$/.test(verb)) return true;
    const text = words.join(' ');
    if (/^(yarn|pnpm)$/.test(tool) && verb && !Object.hasOwn(this.scripts, verb) && !/^(run|start|install|--)/.test(verb)) return this.known(words.slice(verb === 'exec' ? 2 : 1), built);
    if (/^(npm|yarn|pnpm|bun)$/.test(tool)) {
      if (/^(ci|install)$/.test(verb)) return true;
      const [name, ...rest] = verb === 'run' ? words.slice(2) : words.slice(1);
      return Boolean(name) && this.named(name) && rest.every((word) => /^(--|-p|--port|\d+)$/.test(word));
    }
    if (/^(npm-run-all|run-p|run-s)$/.test(tool)) return words.slice(1).every((word) => /^(-[psl]+|--(parallel|sequential|print-label))$/.test(word) || this.group(word));
    if (tool === 'concurrently') return words.slice(1).every((word) => /^(-r|--raw|-k|--kill-others)$/.test(word) || (word.startsWith('npm:') ? this.group(word.slice(4)) : !word.startsWith('-') && this.all(word)));
    if (/^(ba)?sh$/.test(tool)) return verb === '-c' && words.length === 3 && this.all(words[2], built);
    // TinaCMS's own content server, and the command it runs beside it.
    if (tool === 'tinacms') return verb === 'server:start' && words[2] === '-c' && words.length === 4 && this.all(words[3]);
    if (tool === 'next' || tool === 'vite') return this.framework(tool, words.slice(1));
    // What the framework's own build writes.
    if (/^(node|bun)$/.test(tool) && words.length === 2) return /^(\.\/)?(\.next\/standalone\/server\.js|\.output\/server\/index\.mjs)$/.test(verb) || (this.project.dependency('next') === undefined && /^(\.\/)?dist\/server\/(server|index)\.js$/.test(verb)) || (built && /^(\.\/)?server\.js$/.test(verb));
    if (/^srvx --prod -s \.\.\/client dist\/server\/(server|index)\.js$/.test(text)) return true;
    if (/^serve(@[\w.]+)?$/.test(tool)) return words.includes('out') && words.slice(1).every((word) => /^(out|-s|-n|-l|-p|\d+)$/.test(word));
    // Its own file is judged with the other host settings.
    if (tool === 'nginx') return true;
    return BESIDE.some((form) => form.test(text));
  }
  group(pattern) { const wanted = new RegExp(`^${pattern.replace(/[^\w*]/g, '\\$&').replace(/\*+/g, '.*')}$`); const names = Object.keys(this.scripts).filter((name) => wanted.test(name)); return names.length > 0 && names.every((name) => this.named(name)); }
  framework(tool, words) {
    const rest = /^(dev|start|build|preview)$/.test(words[0]) ? words.slice(1) : words;
    for (let i = 0; i < rest.length; i++) {
      if (VALUED.test(rest[i])) { if (rest[i + 1] && !rest[i + 1].startsWith('-')) i++; }
      else if (VALUED.test(rest[i].split('=')[0]) || FLAGS[tool].test(rest[i])) continue;
      // Next.js in another folder is another app.
      else if (tool !== 'next' || !/^(\.\/?|(\.\/)?src\/?)$/.test(rest[i])) return false;
    }
    return true;
  }
}

const STARTS = /^(pre|post)?(start|dev|develop|serve|server|preview|prod|production|web|launch|up)([:._-]|$)|[:._-](start|serve|prod|production)$/;
/** Whether a script starts Next.js, whatever its name. */
const runsNext = (text) => /\bnext\s+(dev|start)\b/.test(text) || commands(text).some((words) => { const rest = words.slice(words.findIndex((word) => !RUNNERS.test(word) && !/^\w+=/.test(word))); return rest[0] === 'next' && (!rest[1] || rest[1].startsWith('-')); });
const SERVES = /(^|[\s;&|"'/])(node|bun|deno|ts-node|tsx|nodemon|pm2|forever)\s/;
const HOSTS = /(^|\/)((docker-)?compose[\w.-]*\.ya?ml|app\.ya?ml|render\.ya?ml|heroku\.yml|fly[\w.]*\.toml|railway\.(json|toml)|nixpacks\.toml|[\w.@-]+\.service|(deployment|deploy|statefulset|pod|cronjob|values)[\w.-]*\.ya?ml)$|(^|\/)(k8s|kubernetes|helm|charts|manifests|\.do|\.platform)\/.*\.ya?ml$/i;
const DOCKER = /(^|\/)([\w.-]*\.)?(Dockerfile|Containerfile)([.-][\w.-]*)?$/i;
/** Every file that can say how the site starts or who gets in, whatever folder or link it is behind. */
export const deploys = (file) => PM2.test(file) || (!/\.([cm]?[jt]sx?|mdx?|css|s[ac]ss|svg|png|jpe?g|gif|webp|avif|ico|woff2?|html?|txt|map)$/i.test(file) && (DOCKER.test(file) || HOSTS.test(file) || PROXY.test(file) || SHELL.test(file)));
const PM2 = /(^|\/)(ecosystem[\w.-]*\.(c?js|json|ya?ml)|pm2[\w.-]*\.(c?js|json|ya?ml)|process\.(json|ya?ml))$/;
const SHELL = /(^|\/)(Procfile[\w.]*|(GNU)?Makefile|justfile|[\w.-]+\.(sh|bash))$/i;
const PROXY = /(^|\/)[\w.-]*(nginx|caddy|apache|httpd|haproxy|traefik|envoy|ingress)[\w.-]*$|(^|\/)(nginx|caddy|apache2?|httpd|haproxy|traefik|envoy)\/|(^|\/)(app\.ya?ml|\.htaccess|\.htpasswd)$/i;
/** A rule that lets some visitors in and keeps others out, in any of those files' languages. */
const AUTH = /auth|htpasswd|login|sign-?in|jwt|oidc|saml|password|\b(deny|allow|satisfy|forbid|forbidden|respond|abort)\b|\b40[13]\b|require\s+(valid-user|user|group|ip|host|all)|verify_client|client_auth|white-?list|allow-?list|remote_ip|\bacl\b/i;
/** The same in files that also hold passwords of databases and the like. */
const GATE = /(basic|forward|digest)-?_?auth|auth[-_](url|signin|type|secret|realm|request)|oauth2?-proxy|source-range|ip-?(white|allow)-?list|middlewares/i;

/** What each stage of a Dockerfile runs: ENTRYPOINT with CMD after it. */
function image(text) {
  const stages = new Map();
  let at = {};
  const all = [at];
  for (const line of text.replace(/^\s*#.*$/gm, '').replace(/\\\r?\n/g, ' ').split('\n')) {
    const [, name, value] = /^\s*(FROM|CMD|ENTRYPOINT)\s+(.*?)\s*$/i.exec(line) ?? [];
    if (!name) continue;
    if (/from/i.test(name)) {
      const [from, as] = value.replace(/^--\S+\s+/, '').split(/\s+as\s+/i);
      all.push(at = { ...stages.get(from) });
      if (as) stages.set(as, at);
      continue;
    }
    let list;
    try { list = JSON.parse(value); } catch { /* the shell's form */ }
    at[name.toUpperCase()] = Array.isArray(list) ? [list.map(String)] : commands(value);
    if (/entrypoint/i.test(name)) delete at.CMD;
  }
  return all.flatMap(({ ENTRYPOINT: before, CMD: after }) => before?.length === 1 && after?.length === 1 ? [[...before[0], ...after[0]]] : [...(before ?? []), ...(after ?? [])]);
}
const KEYS = /^(\s*)(?:-\s+)?["']?([\w-]+)["']?\s*[:=]\s*(.*)$/;
const COMMAND = /^(command|entrypoint|args|startCommand|start_command|run_command|dockerCommand|cmd|ExecStart\w*)$/;
/** The commands that a YAML, TOML, JSON or systemd file gives, by the usual names of the setting. */
function settings(text) {
  const lines = text.replace(/^\s*;.*$/gm, '').split(/\r?\n/);
  const found = [];
  // Fly's [processes] and Heroku's `run:` name each process as they like.
  let processes = false;
  lines.forEach((line, i) => {
    if (/^\s*\[/.test(line) && !line.includes('=')) processes = /^\s*\[processes\]/.test(line);
    else if (/^\S/.test(line) && /:\s*$/.test(line)) processes = /^run:/.test(line);
    const [, space, key, raw] = KEYS.exec(line) ?? [];
    if (!key || !(processes || COMMAND.test(key))) return;
    const value = raw.replace(/\s+#.*$/, '').replace(/,\s*$/, '').trim();
    let words;
    if (value.startsWith('[')) { let whole = value; for (let next = i + 1; !whole.includes(']') && next < lines.length; next++) whole += ` ${lines[next].trim()}`; words = [...whole.slice(1, whole.lastIndexOf(']')).matchAll(/"((?:\\.|[^"\\])*)"|'([^']*)'|([^\s,"']+)/g)].map(([, a, b, c]) => a ?? b ?? c); } else if (!value || /^[|>][-+]?$/.test(value)) {
      const inner = [];
      for (let next = i + 1; next < lines.length; next++) { const row = lines[next]; const deep = /^\s*/.exec(row)[0].length; if (row.trim() && (deep < space.length || (deep === space.length && !/^\s*-\s/.test(row)))) break; if (row.trim()) inner.push(row.trim()); }
      if (value) words = commands(inner.join('\n')); else if (inner.length && inner.every((row) => /^-\s/.test(row) && !/^-\s+[\w-]+:\s/.test(row))) words = inner.map((row) => row.slice(1).trim().replace(/^(["'])(.*)\1$/, '$2')); else return;
    } else words = commands(value.replace(/^(["'])(.*)\1$/, '$2'));
    if (!words.length) return;
    const list = Array.isArray(words[0]) ? words : [words];
    // `command` and `args`, or `entrypoint` and `command`, are one command.
    const last = found.at(-1);
    if (last?.space === space.length && last.list.length === 1 && list.length === 1 && ((key === 'args' && last.key === 'command') || (key === 'command' && last.key === 'entrypoint'))) last.list = [[...last.list[0], ...list[0]]];
    else found.push({ key, space: space.length, list });
  });
  return found.flatMap(({ list }) => list);
}
/** A database or cache beside the site. */
const DATABASE = /^(redis|valkey|keydb)-server$|^(postgres|mysqld|mariadbd|mongod|memcached)$/;

const HOW = 'It may check visitors before the site answers, and WordPress wouldn\'t run it. Move the check into `export const access`. If it isn\'t one, start the site with the framework\'s own command, and give other tools a script of their own';
const NODE_OPTIONS = 'this gives Node.js options or a shell for every command, which can load a check before the site starts. Move the check into `export const access`, then remove the setting';
/** Refuses each command that starts the site in a way the importer doesn't know. */
export function startCommands(plan, plain) {
  const { project } = plan;
  const starts = new Starts(project);
  for (const [name, text] of Object.entries(starts.scripts)) {
    if (!(STARTS.test(name) || runsNext(text) || (/^deploy/.test(name) && SERVES.test(text)))) continue;
    if (!starts.all(text)) plan.block('package.json', `the "${name}" script runs \`${text}\`, which isn't a start command the importer knows. ${HOW}`);
  }
  const { scripts: _scripts, ...settled } = project.manifest;
  if (/"node[-_]?options"/i.test(JSON.stringify(settled))) plan.block('package.json', NODE_OPTIONS);
  if (project.manifest.apps) plan.block('package.json', `\`apps\` tells PM2 how to start the site. ${HOW}`);
  const unread = [];
  for (const file of [...project.files, ...project.aside]) {
    if (/^\.(github|vscode|idea)\/|(^|\/)(node_modules|package(-lock)?\.json|pnpm-lock\.yaml|yarn\.lock)$|\.(mdx?|txt|map|css|s[ac]ss|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|mp[34]|webm|zip)$/i.test(file)) continue;
    if ((isScript(file) && !deploys(file)) || plain(file)) continue;
    const text = project.read(file);
    if (text.length > 1_000_000 || text.includes('\0')) continue;
    const said = text.replace(/^\s*(#|\/\/).*$/gm, '');
    // `node-options` in .npmrc, `nodeOptions` for pnpm, NODE_OPTIONS in an .env file, `preload` for Bun.
    if (/\bnode[-_]?options\b/i.test(said) || (/(^|\/)\.npmrc$|pnpm-workspace\.yaml$/.test(file) && /script-?shell/i.test(said)) || (/(^|\/)bunfig\.toml$/.test(file) && /^\s*preload\s*=/m.test(said))) { plan.block(file, NODE_OPTIONS); continue; }
    if (!deploys(file)) continue;
    if (PM2.test(file)) { plan.block(file, `this tells a process manager how to start the site. ${HOW}`); continue; }
    // `X-Frame-Options: DENY` is about frames, not visitors.
    if (PROXY.test(file) && AUTH.test(said.replace(/X-Frame-Options\W+DENY/gi, ''))) { plan.block(file, 'this has rules about who may visit the site, and WordPress won\'t apply them. Use `export const access` in the pages they protect, then remove them'); continue; }
    if (GATE.test(said)) { plan.block(file, 'this puts a login or an address check in front of the site, and WordPress won\'t have it. Use `export const access` in the pages it protects, then remove it'); continue; }
    const list = DOCKER.test(file) ? image(text) : HOSTS.test(file) ? settings(pretty(file, said)) : SHELL.test(file) ? shell(file, said) : undefined;
    // Next.js's `output: "standalone"` writes a server.js of its own.
    const built = DOCKER.test(file) && /\.next\/standalone/.test(said) && !project.files.some((name) => /(^|\/)server\.[cm]?[jt]s$/.test(name));
    const odd = list?.find((words) => !DATABASE.test(words[0]) && !(/^--/.test(words[0]) && !words.some((word) => /^(-r|--(require|import|loader|experimental-loader))\b/.test(word))) && !starts.known(words, built));
    if (odd) plan.block(file, `it runs \`${odd.join(' ')}\`, which isn't a start command the importer knows. ${HOW}`);
    else if (PROXY.test(file)) unread.push(file);
  }
  if (unread.length) plan.note(unread[0], `the importer didn't read ${unread.length === 1 ? 'this file' : unread.join(', ')}. WordPress won't use ${unread.length === 1 ? 'it' : 'them'}, so check for rules your site needs, such as redirects, headers or who may visit`);
}
const pretty = (file, text) => { try { return /\.json$/.test(file) ? JSON.stringify(JSON.parse(text), null, 2) : text; } catch { return text; } };
/** Whether a command in a shell script or a Makefile runs a server, and not a tool of the project's. */
const runsServer = (words) => words.some((word, i) => /^(\/\S*\/)?(next|nodemon|pm2|forever)$/.test(word) || (/^(\/\S*\/)?(node|bun|deno|tsx|ts-node)$/.test(word) && words.slice(i + 1).some((next) => /^(-r|--(require|import|loader|experimental-loader)\b.*|\.)$/.test(next) || /(^|\/)(server|app|main|index|start|prod)(\.\w+)*$/.test(next))));
/** What a Procfile, a shell script or a Makefile runs to start the site. */
function shell(file, text) {
  if (/Procfile/i.test(file)) return text.split('\n').flatMap((line) => commands(/^[\w-]+:\s*(.*)$/.exec(line)?.[1] ?? line));
  const bare = (words) => words.slice(Math.max(0, words.findIndex((word) => !/^(then|else|do|if|[@-]+)$/.test(word)))).map((word, i) => i ? word : word.replace(/^[@-]+(?=\w)/, ''));
  if (!/makefile|justfile/i.test(file)) return commands(text).map(bare).filter(runsServer);
  let on = false;
  return text.replace(/\\\r?\n/g, ' ').split('\n').flatMap((line) => { const target = /^([\w.-]+)[^:=]*:(?!=)/.exec(line)?.[1]; if (target) { on = STARTS.test(target) || /^(run|all)$/.test(target); return []; } return /^\s/.test(line) ? commands(line).map(bare).filter((words) => on || runsServer(words)) : []; });
}
