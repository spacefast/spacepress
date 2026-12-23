// The source project on disk: its files, its import aliases and what each module imports.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix, resolve } from 'node:path';
import { liveNames } from './scope.mjs';
import { stripFlow } from './types.mjs';
import { Edits, ImportError, attribute, declarations, localNames, parseModule, property, unwrap, walk } from './ast.mjs';

const IGNORED = new Set(['.spacepress-import-backup', 'node_modules', '.git', '.next', '.output', '.nitro', '.tanstack', '.vinxi', '.sp', '.vercel']);
// Build output at the root. The same names are ordinary route folders further down.
const BUILT = new Set(['dist', 'build', 'out', 'coverage']);
const SCRIPT = ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.mts'];

function jsonc(text) {
  // Comments and trailing commas, outside strings only.
  return JSON.parse(text.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, string) => string ?? '').replace(/("(?:\\.|[^"\\])*")|,(\s*[}\]])/g, (_, string, close) => string ?? close));
}

const isFolder = (path) => { try { return statSync(path).isDirectory(); } catch { return false; } };

/** `typeof window === "undefined"` and `process.browser` have one answer in a browser. Next.js's build cuts the other branch. */
function withoutServerBranches({ text, program, file }) {
  if (!/typeof\s+(window|document|self)\b|process\s*\.\s*browser|["']NEXT_RUNTIME["']|NEXT_RUNTIME/.test(text)) return text;
  const edits = new Edits(text);
  const known = new Map();
  const answer = (raw) => {
    const node = unwrap(raw);
    if (!node) return undefined;
    if (node.type === 'BooleanLiteral') return node.value;
    if (node.type === 'Identifier') return known.get(node.name);
    if (node.type === 'UnaryExpression' && node.operator === '!') { const inner = answer(node.argument); return inner === undefined ? undefined : !inner; }
    if (node.type === 'MemberExpression' && text.slice(node.start, node.end).replace(/\s/g, '') === 'process.browser') return true;
    if (node.type === 'BinaryExpression' && /^[!=]==?$/.test(node.operator)) for (const [a, b] of [[node.left, node.right], [node.right, node.left]]) {
      if (b.type !== 'StringLiteral') continue;
      const value = a.type === 'UnaryExpression' && a.operator === 'typeof' && /^(window|document|self)$/.test(a.argument.name ?? '') ? 'object' : text.slice(a.start, a.end) === 'process.env.NEXT_RUNTIME' ? '' : undefined;
      if (value !== undefined) return node.operator.startsWith('=') ? b.value === value : b.value !== value;
    }
    if (node.type === 'LogicalExpression') { const [a, b] = [answer(node.left), answer(node.right)]; if (node.operator === '&&') return a === false || b === false ? false : a && b; if (node.operator === '||') return a === true || b === true ? true : a === undefined || b === undefined ? undefined : a || b; }
    return undefined;
  };
  for (const statement of program.body) { const node = statement.declaration ?? statement; if (node.type === 'VariableDeclaration' && node.kind === 'const') for (const item of node.declarations) if (item.id.type === 'Identifier') { const value = answer(item.init); if (value !== undefined) known.set(item.id.name, value); } }
  const locals = localNames(program);
  for (const { names } of locals) for (const name of names) known.delete(name);
  walk(program, (node) => {
    if (node.type === 'IfStatement' || node.type === 'ConditionalExpression') {
      const value = answer(node.test);
      if (value === undefined) return undefined;
      const [stays, goes] = value ? [node.consequent, node.alternate] : [node.alternate, node.consequent];
      if (node.type === 'ConditionalExpression') { edits.replace(node.test.start, node.test.end, String(value)); edits.replace(goes.start, goes.end, 'undefined'); return undefined; }
      edits.replace(node.test.start, node.test.end, String(value));
      if (goes) edits.replace(goes.start, goes.end, '{}');
      return stays ? undefined : false;
    }
    if (node.type === 'LogicalExpression' && node.operator !== '??') { const value = answer(node.left); if (value !== undefined && (node.operator === '&&') !== value) { edits.replace(node.start, node.end, `(${value})`); return false; } }
    return undefined;
  });
  if (!edits.list.length) return text;
  // Imports that only the cut code used go with it.
  const cut = edits.render();
  const rest = parseModule(cut, file);
  const [before, after] = [liveNames(program), liveNames(rest)];
  const last = new Edits(cut);
  for (const node of rest.body) if (node.type === 'ImportDeclaration' && node.specifiers.length) {
    const gone = node.specifiers.filter((item) => before.has(item.local.name) && !after.has(item.local.name));
    if (gone.length === node.specifiers.length) last.remove(node);
    else for (const item of gone) if (item.type === 'ImportSpecifier') last.replace(item.start, item.end + (/^\s*,/.exec(cut.slice(item.end))?.[0].length ?? 0), '');
  }
  return last.render();
}

export class Project {
  constructor(root) {
    this.root = resolve(root);
    this.cache = new Map();
    if (!existsSync(join(this.root, 'package.json'))) throw new ImportError(`${this.root} has no package.json. Run this in the app's own folder.`);
    this.manifest = JSON.parse(this.read('package.json'));
    this.files = [];
    this.links = [];
    const scan = (dir) => {
      for (const entry of readdirSync(join(this.root, dir), { withFileTypes: true })) {
        const file = posix.join(dir, entry.name);
        if (entry.isDirectory()) { if (!IGNORED.has(entry.name) && !(dir === '' && BUILT.has(entry.name))) scan(file); } else if (entry.isFile()) this.files.push(file);
        // Code behind a link would otherwise be left out without a word, a middleware file included.
        else if (entry.isSymbolicLink() && !IGNORED.has(entry.name) && !file.split('/').some((part) => part.startsWith('.')) && (/\.([cm]?[jt]sx?|css|s[ac]ss|less|json)$/.test(file) || /^(src\/)?(app|pages)\//.test(file) || isFolder(join(this.root, file)))) this.links.push(file);
      }
    };
    scan('');
    this.files.sort();
    this.known = new Set(this.files);
    this.aliases = this.readAliases();
  }
  read(file) { return readFileSync(join(this.root, file), 'utf8'); }
  json(file) { try { return jsonc(this.read(file)); } catch (error) { throw new ImportError(`${file}: can't read this file: ${error.message}`); } }
  has(file) { return this.known.has(file); }
  dependency(name) { return this.manifest.dependencies?.[name] ?? this.manifest.devDependencies?.[name]; }

  readAliases() {
    const file = ['tsconfig.json', 'jsconfig.json'].find((name) => existsSync(join(this.root, name)));
    if (!file) return [];
    let config;
    try { config = jsonc(this.read(file)); } catch (error) { throw new ImportError(`${file}: can't read this file: ${error.message}`); }
    const base = config.compilerOptions?.baseUrl ?? '.';
    this.base = config.compilerOptions?.baseUrl && posix.normalize(base);
    return Object.entries(config.compilerOptions?.paths ?? {}).flatMap(([pattern, targets]) =>
      targets.map((target) => ({ pattern, target: posix.normalize(posix.join(base, target)) })))
      .sort((a, b) => b.pattern.length - a.pattern.length);
  }

  /** The project file `specifier` names, or null for a package. Throws for a missing local file. */
  resolve(from, specifier) {
    const [bare] = specifier.split('?');
    const candidates = bare.startsWith('.') ? [posix.join(posix.dirname(from), bare)]
      : this.aliases.flatMap(({ pattern, target }) => {
        if (!pattern.includes('*')) return pattern === bare ? [target] : [];
        const [before, after] = pattern.split('*');
        return bare.startsWith(before) && bare.endsWith(after) ? [target.replace('*', bare.slice(before.length, bare.length - after.length))] : [];
      });
    if (!bare.startsWith('.') && this.base) candidates.push(posix.join(this.base, bare));
    for (const candidate of candidates) {
      const stem = candidate.replace(/\.[cm]?jsx?$/, '');
      const found = [candidate, ...SCRIPT.map((ext) => candidate + ext), ...SCRIPT.map((ext) => stem + ext), ...SCRIPT.map((ext) => `${candidate}/index${ext}`), `${candidate}.d.ts`].find((file) => this.has(file));
      if (found) return found;
    }
    if (bare.startsWith('.')) throw new ImportError(`${from}: can't find "${specifier}"`);
    return null;
  }

  /** The project file a string names from `file`, as an import, an alias or a path from the root. */
  locate(file, text) {
    if (this.has(posix.normalize(text))) return posix.normalize(text);
    try { return this.resolve(file, text); } catch { return null; }
  }

  module(file) {
    if (!this.cache.has(file)) this.cache.set(file, this.inspect(file));
    return this.cache.get(file);
  }

  /** The module as a browser runs it, without the branches only a server takes. */
  browserModule(file) {
    const key = `browser:${file}`;
    if (!this.cache.has(key)) { const module = this.module(file); const text = withoutServerBranches(module); this.cache.set(key, text === module.text ? module : this.inspect(file, text)); }
    return this.cache.get(key);
  }

  /** Finds a name's declaration in `file`, following imports between the project's own modules. */
  scope(file, strict = false, own = true) {
    return (name) => {
      const module = this.module(file);
      module.declared ??= declarations(module.program);
      if (module.declared.has(name)) {
        const node = module.declared.get(name);
        // Another file could change an object it imports. A prop fixed at build time can't risk that.
        if (strict && !own && /^(Object|Array|New)Expression$/.test(node?.type ?? '')) return undefined;
        // next/font returns class names. The importer gives the same names to the CSS it writes.
        const font = node?.type === 'CallExpression' && module.imports.some((item) => /^(next\/font|geist\/font)/.test(item.source) && item.node?.specifiers?.some((specifier) => specifier.local.name === node.callee.name));
        return { node: font ? { type: 'FontValue', value: fontClasses(name, Boolean(property(node.arguments[0], 'variable'))) } : node, scope: this.scope(file, strict, own) };
      }
      for (const item of module.imports) for (const specifier of item.node?.type === 'ImportDeclaration' && item.target && isScript(item.target) ? item.node.specifiers : []) {
        if (specifier.local.name === name && specifier.type === 'ImportSpecifier') return this.scope(item.target, strict, false)(specifier.imported.name ?? specifier.imported.value);
      }
      return undefined;
    };
  }

  /** `scope`, minus names that the code around `node` declares for itself. */
  scopeAt(file, node, strict = false) {
    const module = this.module(file);
    module.locals ??= localNames(module.program);
    const local = module.locals.find((item) => item.start <= node.start && item.end >= node.end)?.names;
    const outer = this.scope(file, strict);
    return (name) => local?.has(name) ? undefined : outer(name);
  }

  inspect(file, text = stripFlow(this.read(file), file)) {
    const program = parseModule(text, file);
    const imports = [];
    let hooks = false;
    let handlers = false;
    let jsx = false;
    let context = false;
    for (const node of program.body) {
      if (node.type === 'ImportDeclaration' || (/^Export(Named|All)Declaration$/.test(node.type) && node.source)) {
        const typeOnly = node.importKind === 'type' || node.exportKind === 'type'
          || (node.specifiers?.length > 0 && node.specifiers.every((item) => item.importKind === 'type'));
        const target = this.resolve(file, node.source.value);
        imports.push({ node, source: node.source.value, target, typeOnly: typeOnly || Boolean(target?.endsWith('.d.ts')), names: (node.specifiers ?? []).filter((item) => item.importKind !== 'type').map((item) =>
          item.type === 'ImportDefaultSpecifier' ? 'default' : item.type === 'ImportNamespaceSpecifier' ? '*' : (item.imported ?? item.local)?.name ?? (item.imported ?? item.local)?.value) });
      }
    }
    walk(program, (node) => {
      if (node.type === 'JSXElement') {
        jsx = true;
        if (/^[a-z]/.test(node.openingElement.name.name ?? '') && node.openingElement.attributes.some((item) => /^on[A-Z]/.test(item.name?.name ?? ''))) handlers = true;
        if (attribute(node, 'ref')) handlers = true;
      } else if (node.type === 'JSXFragment') jsx = true;
      else if (node.type === 'CallExpression' && node.callee.type !== 'Import') {
        const name = node.callee.name ?? (node.callee.object?.name === 'React' ? node.callee.property.name : '');
        if (/^use[A-Z]/.test(name ?? '')) hooks = true;
        if (name === 'createContext') context = true;
      } else if (node.type === 'ImportExpression' || (node.type === 'CallExpression' && node.callee.type === 'Import')) {
        const source = node.source ?? node.arguments?.[0];
        if (source?.type === 'StringLiteral') imports.push({ dynamic: source, source: source.value, target: this.resolve(file, source.value), typeOnly: false, names: ['*'] });
      } else if (node.type === 'ClassDeclaration' && /Component$/.test(node.superClass?.name ?? node.superClass?.property?.name ?? '')) hooks = true;
    });
    const directives = program.directives.map((item) => item.value.value);
    return { file, text, program, imports, jsx, context, interactive: hooks || handlers, client: directives.includes('use client'), action: directives.includes('use server') };
  }
}

export const slug = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
export const fontClasses = (name, variable) => ({ className: `font-${slug(name)}`, variable: variable ? `font-${slug(name)}-variable` : '' });
export const isScript = (file) => SCRIPT.some((ext) => file.endsWith(ext));
export const isStyle = (file) => /\.(css|scss|sass|less)$/.test(file);
export function relativeImport(from, to) {
  const path = posix.relative(posix.dirname(from), to.replace(/\.[cm]?[jt]sx?$/, ''));
  return path.startsWith('.') ? path : `./${path}`;
}
