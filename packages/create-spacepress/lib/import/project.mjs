// The source project on disk: its files, its import aliases and what each module imports.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { withoutServerBranches } from './constant.mjs';
import { hosts, isType, uses } from './scope.mjs';
import { stripFlow } from './types.mjs';
import { Edits, ImportError, attribute, declarations, localNames, parseModule, property, unwrap, walk } from './ast.mjs';

const IGNORED = new Set(['.spacepress-import-backup', '.spacepress-import-kept', 'node_modules', '.git', '.next', '.output', '.nitro', '.tanstack', '.vinxi', '.sp', '.vercel']);
// Build output at the root. The same names are ordinary route folders further down.
const BUILT = new Set(['dist', 'build', 'out', 'coverage']);
const SCRIPT = ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.mts'];

function jsonc(text) {
  // Comments and trailing commas, outside strings only.
  return JSON.parse(text.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, string) => string ?? '').replace(/("(?:\\.|[^"\\])*")|,(\s*[}\]])/g, (_, string, close) => string ?? close));
}

const isFolder = (path) => { try { return statSync(path).isDirectory(); } catch { return false; } };

/** A package.json, which may start with a byte order mark. */
export const manifestAt = (dir) => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8').replace(/^\uFEFF/, ''));
export class Project {
  constructor(root) {
    this.root = resolve(root);
    this.cache = new Map();
    this.renames = new Map();
    if (!existsSync(join(this.root, 'package.json'))) throw new ImportError(`${this.root} has no package.json. Run this in the app's own folder.`);
    this.manifest = JSON.parse(this.read('package.json').replace(/^\uFEFF/, ''));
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
  json(file) { try { return jsonc(this.read(file).replace(/^\uFEFF/, '')); } catch (error) { throw new ImportError(`${file}: can't read this file: ${error.message}`); } }
  has(file) { return this.known.has(file); }
  dependency(name) { return this.manifest.dependencies?.[name] ?? this.manifest.devDependencies?.[name]; }

  /** A settings file with everything it extends, as TypeScript reads it. Paths are from the project's root. */
  settingsOf(file, seen = new Set()) {
    const path = resolve(this.root, file);
    if (seen.has(path)) return {};
    let config;
    try { config = jsonc(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')); } catch (error) { throw new ImportError(`${file}: can't read this file: ${error.message}`); }
    const dir = dirname(path);
    const own = config.compilerOptions ?? {};
    const near = (to) => relative(this.root, resolve(dir, to)).split(sep).join('/') || '.';
    const above = [config.extends ?? []].flat().map((name) => {
      const local = /^\.{0,2}[\\/]|^[a-z]:/i.test(name);
      const tries = local ? [name, `${name}.json`].map((one) => resolve(dir, one)) : [name, `${name}.json`, `${name}/tsconfig.json`].flatMap((one) => { try { return [createRequire(path).resolve(one)]; } catch { return []; } });
      if (!local) tries.push(...[name, `${name}.json`, `${name}/tsconfig.json`].map((one) => join(this.root, 'node_modules', one)));
      const found = tries.find((one) => { try { return statSync(one).isFile(); } catch { return false; } });
      if (!found) throw new ImportError(`${file}: can't find "${name}", which it extends. Install the app's dependencies first`);
      return this.settingsOf(found, new Set([...seen, path]));
    });
    return Object.assign({}, ...above, own, own.baseUrl === undefined ? {} : { baseUrl: near(own.baseUrl) }, own.paths ? { paths: own.paths, pathsFrom: near('.') } : {});
  }

  readAliases() {
    const file = ['tsconfig.json', 'jsconfig.json'].find((name) => existsSync(join(this.root, name)));
    this.options = {};
    // An app without one gets a jsconfig.json for the names the import adds.
    if (!file) { this.settings = { file: 'jsconfig.json', text: '{\n  "compilerOptions": {}\n}\n', base: '.' }; return []; }
    this.options = this.settingsOf(file);
    const { baseUrl, paths = {}, pathsFrom = '.' } = this.options;
    this.base = baseUrl && posix.normalize(baseUrl);
    // `paths` here would replace the ones a shared config gives.
    if (!this.options.paths || this.json(file).compilerOptions?.paths) this.settings = { file, text: this.read(file), base: baseUrl ?? '.' };
    // The build reads the settings nearest to each file that include it, which can be ones above the app. Any of
    // them can keep an import that only names types.
    const above = [];
    for (let dir = this.root; dir !== dirname(dir);) { dir = dirname(dir); above.push(...['tsconfig.json', 'jsconfig.json'].map((name) => join(dir, name)).filter(existsSync)); }
    const all = [...above, ...this.files.filter((name) => /(^|\/)[\w.-]*[jt]sconfig[\w.-]*\.json$/.test(name))].map((name) => { try { return this.settingsOf(name); } catch { return { verbatimModuleSyntax: true }; } });
    this.keepsTypeImports = [this.options, ...all].some((one) => one.verbatimModuleSyntax || one.preserveValueImports || (one.importsNotUsedAsValues && one.importsNotUsedAsValues !== 'remove'));
    return Object.entries(paths).flatMap(([pattern, targets]) =>
      targets.map((target) => ({ pattern, target: posix.normalize(posix.join(baseUrl ?? pathsFrom, target)) })))
      .sort((a, b) => b.pattern.length - a.pattern.length);
  }

  /** Whether a file holds only types, and so does every file it imports. A package other than React may hold code. */
  onlyTypes(file, seen = new Set()) {
    if (seen.has(file)) return true;
    seen.add(file);
    let module;
    try { module = this.module(file); } catch { return false; }
    return module.program.body.every((node) => isType(node) || (node.type === 'ImportDeclaration' && node.specifiers.length) || (/^Export(Named|All)Declaration$/.test(node.type) && (node.source || node.exportKind === 'type' || (node.declaration ? isType(node.declaration) : !node.specifiers.length))))
      && module.imports.every((item) => item.node?.importKind === 'type' || (item.target ? isScript(item.target) && this.onlyTypes(item.target, seen) : item.source === 'react'));
  }

  /** Whether the browser build finds this name by itself: a path, or a name from the project's own settings. */
  names(specifier) {
    if (!specifier.startsWith('@/')) return true;
    // Stylesheets use `@/` too, so in the build it is one folder: the project's root or src/.
    const own = this.aliases.filter(({ pattern }) => pattern.startsWith('@/'));
    return own.length === 1 && own[0].pattern === '@/*' && /^(src\/)?\*$/.test(own[0].target);
  }

  /** The settings file with `names` added to its `paths`, and everything else in it as it was. */
  withNames(names) {
    const { file, text, base } = this.settings;
    const edits = new Edits(text);
    const at = (node) => node.start - 1;
    const [statement] = parseModule(`(${text.replace(/^\uFEFF/, ' ')}\n)`, 'settings.js').body;
    const object = (node, key) => node?.properties?.find((item) => (item.key.value ?? item.key.name) === key)?.value;
    const root = unwrap(statement.expression);
    const options = object(root, 'compilerOptions');
    const paths = object(options, 'paths');
    const parent = paths ?? options ?? root;
    const unit = /\n([ \t]+)"/.exec(text)?.[1] ?? '  ';
    const deep = unit.repeat(paths ? 3 : options ? 2 : 1);
    const lines = (indent) => [...names].map(([name, to]) => { const path = posix.relative(base, to); return `\n${indent}${JSON.stringify(name)}: [${JSON.stringify(path.startsWith('.') ? path : `./${path}`)}]`; }).join(',');
    const made = paths ? lines(deep) : options ? `\n${deep}"paths": {${lines(deep + unit)}\n${deep}}` : `\n${deep}"compilerOptions": {\n${deep + unit}"paths": {${lines(deep + unit + unit)}\n${deep + unit}}\n${deep}}`;
    const end = parent.properties.length ? (/^\s*\n/.test(text.slice(at(parent) + 1)) ? ',' : `,\n${deep}`) : `\n${deep.slice(unit.length)}`;
    const rest = parent.properties.length ? 0 : /^\s*/.exec(text.slice(at(parent) + 1))[0].length;
    edits.replace(at(parent) + 1, at(parent) + 1 + rest, made + end);
    return [file, edits.render()];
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
    if (/(^|\/)routeTree\.gen(\.ts)?$/.test(bare)) throw new ImportError(`${from}: can't find "${specifier}", which TanStack writes. Run \`npm run ${this.manifest.scripts?.['generate-routes'] ? 'generate-routes' : 'dev'}\` once, then import again`);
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
    if (!this.cache.has(key)) { const module = this.module(file); const text = withoutServerBranches(this, file); this.cache.set(key, text === module.text ? module : this.inspect(file, text)); }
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

  /** The app's build gives the package `from` as `to`. */
  rename(from, to) { this.renames.set(from, to); this.cache.clear(); }

  inspect(file, text = stripFlow(this.read(file), file)) {
    let program = parseModule(text, file);
    const scoped = () => {
      try { uses(program); } catch (error) {
        if (!/^Duplicate declaration/.test(error.message)) throw new ImportError(`${file}: ${error instanceof RangeError ? 'this file nests code too deeply to read. Split its longest expression' : error.message}`);
        throw new ImportError(`${file}: ${/"(.*)"/.exec(error.message)?.[1] ?? 'a name'} is both imported and declared in this file. Rename one, or mark the import with \`type\``);
      }
    };
    scoped();
    if (this.renames.size) {
      const edits = new Edits(text);
      const own = hosts(program, /^require$/);
      walk(program, (node) => {
        const from = /^(Import|Export)\w*Declaration$|^ImportExpression$/.test(node.type) ? node.source : node.type === 'CallExpression' && (node.callee.type === 'Import' || own.has(node.callee)) ? node.arguments[0] : undefined;
        if (from?.type === 'StringLiteral' && this.renames.has(from.value)) edits.replace(from.start, from.end, JSON.stringify(this.renames.get(from.value)));
      });
      if (edits.list.length) { text = edits.render(); program = parseModule(text, file); scoped(); }
    }
    this.getters ??= this.files.some((name) => isScript(name) && /\bget\s+[\w$[#"']+[^\n]*\(\s*\)|__defineGetter__|defineProperty|new Proxy/.test(this.read(name)));
    program.getters = this.getters;
    this.converters ??= this.files.some((name) => isScript(name) && /\b(toString|valueOf|toJSON)\s*(\(\s*\)\s*(:\s*\w+\s*)?\{|[:=][^=])|\[\s*Symbol\.\w+\s*\]/.test(this.read(name)));
    program.converters = this.converters;
    const imports = [];
    let hooks = false;
    let handlers = false;
    const unknown = [];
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
        const text = source?.type === 'TemplateLiteral' && !source.expressions.length ? source.quasis[0].value.cooked : source?.type === 'StringLiteral' ? source.value : undefined;
        if (text !== undefined) imports.push({ dynamic: source, source: text, target: this.resolve(file, text), typeOnly: false, names: ['*'] }); else unknown.push(node);
      } else if (node.type === 'ClassDeclaration' && /Component$/.test(node.superClass?.name ?? node.superClass?.property?.name ?? '')) hooks = true;
    });
    const directives = program.directives.map((item) => item.value.value);
    return { file, text, program, imports, jsx, context, loadsAny: unknown.length > 0, unknown, interactive: hooks || handlers, client: directives.includes('use client'), action: directives.includes('use server') };
  }
}

export const slug = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
export const fontClasses = (name, variable) => ({ className: `font-${slug(name)}`, variable: variable ? `font-${slug(name)}-variable` : '' });
export const isScript = (file) => SCRIPT.some((ext) => file.endsWith(ext));
/** An image Next.js imports as `{ src, width, height }`. */
export const isImage = (file) => /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp)$/i.test(file);
export const isStyle = (file) => /\.(css|scss|sass|less)$/.test(file);
export function relativeImport(from, to) {
  const path = posix.relative(posix.dirname(from), to.replace(/\.[cm]?[jt]sx?$/, ''));
  return path.startsWith('.') ? path : `./${path}`;
}
