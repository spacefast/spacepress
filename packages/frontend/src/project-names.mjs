import { readFile } from 'node:fs/promises';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { normalizePath, parseSync } from 'vite';
import { ResolverFactory, TsconfigCache, resolveTsconfig } from 'rolldown/experimental';

const inside = (dir, file) => !path.relative(dir, file).startsWith('..') && !path.isAbsolute(path.relative(dir, file));

/**
 * `defineConfig({ reactApp })`: "next" or "vite" when the code outside the app folder came from one of them. The
 * compiler reads the config and says so (`ReactApp::ENV` in src/layout.rs), so the two never disagree.
 */
export const reactApp = () => /^(next|vite)$/.exec(process.env.SP_FRONTEND_REACT_APP ?? '')?.[1];

// The settings an imported app's React code was written with.
function settings(root) {
  const file = ['tsconfig.json', 'jsconfig.json'].map((name) => path.join(root, name)).find(existsSync);
  if (!file) return undefined;
  let options = {};
  // Asked for a file that isn't code, so neither `include` nor `references` changes the answer.
  try { options = resolveTsconfig(path.join(root, 'settings'), new TsconfigCache(file))?.tsconfig.compilerOptions ?? {}; } catch { /* the build says what is wrong with it */ }
  return { file, options };
}

/** What `@/` means: the project's root when its own `paths` say exactly that, and `src/`. Stylesheets use it too. */
export function projectAlias(root) {
  const targets = (reactApp() && settings(root)?.options.paths?.['@/*']) || [];
  return `${targets.length === 1 && path.resolve(root, targets[0]) === path.join(root, '*') ? root : path.join(root, 'src')}/`;
}

/** The folders where Next.js looks for a stylesheet that Sass names without `./`: the project's, and its `baseUrl`. */
export function sassFolders(root) {
  if (reactApp() !== 'next') return [];
  const base = settings(root)?.options.baseUrl;
  return [...new Set([...(base ? [path.resolve(root, base)] : []), path.resolve(root)])];
}

/** Finds the project file behind a name from its own `paths` and `baseUrl`, and nothing for a package or a type. */
function projectFiles(root) {
  const configFile = settings(root)?.file;
  if (!configFile) return () => undefined;
  const resolver = new ResolverFactory({
    tsconfig: { configFile },
    // Only `paths` and `baseUrl`. Vite finds packages, also one that is a link to a folder beside the project: it
    // reads their `browser` and `module` fields, and this would take the server's `main`.
    modules: [],
    // The order in which `create-spacepress --import` looks for a file.
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.mts'],
    conditionNames: ['import', 'browser', 'module', 'default'],
  });
  return (name, dir = root) => {
    const found = /^(\.|\/|[a-z]+:)/i.test(name) ? undefined : resolver.sync(dir, name).path;
    return found && !/[\\/]node_modules[\\/]|\.d\.[cm]?ts$/.test(found) ? normalizePath(found) : undefined;
  };
}

/** A module's code with each name it imports replaced by what `to` answers, if anything. */
function renamed(code, id, to) {
  const { staticImports, staticExports, dynamicImports } = parseSync(id, code, { lang: /\.[cm]?ts$/.test(id) ? 'ts' : 'tsx' }).module;
  const names = [...staticImports, ...staticExports.flatMap(({ entries }) => entries), ...dynamicImports].flatMap(({ moduleRequest }) => moduleRequest ?? []);
  let out = code;
  for (const { start, end } of [...new Map(names.map((name) => [name.start, name])).values()].sort((x, y) => y.start - x.start)) {
    const name = /^(["'])(.*)\1$/s.exec(code.slice(start, end))?.[2];
    const found = name && to(name);
    if (found) out = out.slice(0, start) + JSON.stringify(found) + out.slice(end);
  }
  return out === code ? null : { code: out, map: null };
}

// With `defineConfig({ reactApp })`, React code outside the app folder came with a tsconfig.json of its own. The names
// it gives in `paths` and `baseUrl` work in the browser build too, as `spacepress check` reads them. Vite's own
// `tsconfigPaths` would also follow a name to a declaration file, which is how the starter types `react`.
export function projectNames(root, appDir) {
  const from = reactApp();
  if (!from) return null;
  const imageObjects = from === 'next';
  const app = path.resolve(root, appDir);
  const projectFile = projectFiles(root);
  // A workspace component must share the app's navigation context. Resolve only
  // this explicit mapping across the workspace boundary, leaving other aliases local.
  const navigation = from === 'vite' && settings(root)?.options.paths?.['@tanstack/react-router']
    ? projectFile('@tanstack/react-router') : undefined;
  const own = (importer) => {
    const file = importer?.split('?')[0];
    return app !== root && file && path.isAbsolute(file) && inside(root, file) && !inside(app, file) && !/[\\/](node_modules|\.sp|spacepress-islands|spacepress-assets)[\\/]/.test(file);
  };
  return {
    name: 'spacepress:project-names',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (navigation && id === '@tanstack/react-router') return navigation;
      if (id.startsWith('\0') || !own(importer)) return null;
      const [name, query] = id.split(/\?(.*)/s);
      let file = projectFile(name, path.dirname(importer.split('?')[0]));
      if (imageObjects && (query === undefined || query === 'meta') && image.test(name)) {
        file ??= (await this.resolve(name, importer, { skipSelf: true }))?.id.split('?')[0];
        if (file) return `${query === 'meta' ? metaPrefix : prefix}${file}.mjs`;
      }
      return file ? file + (query === undefined ? '' : `?${query}`) : null;
    },
    // To draw the HTML, Vite's server loads an installed package before it asks a plugin. Without this the HTML would
    // come from the `next/link` in node_modules, and the bundle from the project's own.
    transform(code, id) {
      if (this.environment?.config.consumer !== 'server' || !own(id) || !/\.[cm]?[jt]sx?$/.test(id)) return null;
      return renamed(code, id, (name) => name.includes('?') ? undefined : projectFile(name, path.dirname(id)));
    },
    async load(id) {
      const source = virtualImage(id);
      if (!source) return null;
      const { file, meta } = source;
      this.addWatchFile(file);
      const size = imageSize(await readFile(file));
      if (!size) this.error(`can't read the width and height of ${normalizePath(path.relative(root, file))}. Is it a valid image?`);
      // Explicit ?meta matches the server loader. Older imports keep the
      // three fields the Next.js browser adapter has always supplied.
      const format = path.extname(file).slice(1).toLowerCase().replace(/^jpg$/, 'jpeg');
      const fields = meta ? { ...size, format } : size;
      return `import src from ${JSON.stringify(file)};\nexport default { src, ...${JSON.stringify(fields)} };`;
    },
  };
}

/** Whether Node and the bundler read a file as an ES module by its name and its package. */
function isModule(file) {
  if (/\.[cm][jt]s$/.test(file)) return /\.m[jt]s$/.test(file);
  for (let dir = path.dirname(file); ; dir = path.dirname(dir)) {
    const own = path.join(dir, 'package.json');
    if (existsSync(own)) return JSON.parse(readFileSync(own, 'utf8')).type === 'module';
    if (dir === path.dirname(dir)) return false;
  }
}

/**
 * CommonJS packages, for the server that draws the HTML, with the exports the bundle gives them. Node finds only the
 * names it can read from the code, and always takes the whole object as the default export. `exportsOf` runs a package
 * and says what it exports.
 */
export function commonjsPackages(exportsOf) {
  const mark = 'spacepress:commonjs:';
  const resolver = new ResolverFactory({ mainFields: ['main'], extensions: ['.js', '.cjs', '.json'], conditionNames: ['node', 'import', 'module-sync', 'default'] });
  return {
    name: 'spacepress:commonjs-packages',
    enforce: 'pre',
    // Vite's server loads an installed package before it asks a plugin, so the importing file names the stand-in.
    transform(code, id) {
      const from = id.split('?')[0];
      if (this.environment?.config.consumer !== 'server' || !path.isAbsolute(from) || !/\.[cm]?[jt]sx?$/.test(from)) return null;
      return renamed(code, id, (name) => {
        if (!/^(@[\w.-]+\/)?\w[\w./-]*$/.test(name) || /^react(-dom)?(\/|$)/.test(name)) return undefined;
        const file = resolver.sync(path.dirname(from), name).path;
        if (!file || !/[\\/]node_modules[\\/]/.test(file) || !/\.c?js$/.test(file) || isModule(file)) return undefined;
        return `${mark}${isModule(from) ? 'node' : 'web'}:${pathToFileURL(file).href}`;
      });
    },
    resolveId: (id) => id.startsWith(mark) ? `\0${id}` : null,
    async load(id) {
      if (!id.startsWith(`\0${mark}`)) return null;
      const [, kind, url] = /^(\w+):(.*)$/s.exec(id.slice(mark.length + 1));
      let all;
      // Importing it says what is wrong, as it would without this.
      try { all = await exportsOf(url); } catch { return `import ${JSON.stringify(url)};`; }
      const names = all.names.filter((name) => /^[A-Za-z_$][\w$]*$/.test(name) && name !== 'default');
      const inside = all.namespace || (kind === 'web' && all.marked);
      return [
        'import { createRequire } from "node:module";',
        `const all = createRequire(${JSON.stringify(url)})(${JSON.stringify(fileURLToPath(url))});`,
        `export default ${inside ? 'all.default' : 'all'};`,
        ...names.map((name, i) => `const value${i} = all[${JSON.stringify(name)}]; export { value${i} as ${name} };`),
      ].join('\n');
    },
  };
}

const image = /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp)$/i;
const prefix = '\0spacepress:image:';
const metaPrefix = '\0spacepress:image-meta:';
function virtualImage(id) {
  const meta = id.startsWith(metaPrefix);
  if (!meta && !id.startsWith(prefix)) return;
  return { file: id.slice(meta ? metaPrefix.length : prefix.length, -'.mjs'.length), meta };
}

const UNITS = { px: 1, em: 16, rem: 16, ex: 8, pt: 96 / 72, pc: 16, cm: 96 / 2.54, mm: 96 / 25.4, in: 96 };

/** The size a file says it has, as Next.js gives it for an imported image. */
export function imageSize(bytes) {
  const size = (width, height) => (width > 0 && height > 0 ? { width, height } : undefined);
  const text = (from, to) => bytes.toString('latin1', from, to);
  if (text(1, 4) === 'PNG' && bytes.length >= 24) return size(bytes.readUInt32BE(16), bytes.readUInt32BE(20));
  if (text(0, 3) === 'GIF' && bytes.length >= 10) return size(bytes.readUInt16LE(6), bytes.readUInt16LE(8));
  if (text(0, 2) === 'BM' && bytes.length >= 26) return size(bytes.readInt32LE(18), Math.abs(bytes.readInt32LE(22)));
  if (bytes.length >= 8 && bytes.readUInt32LE(0) === 0x00010000) return size(bytes[6] || 256, bytes[7] || 256);
  if (text(0, 4) === 'RIFF' && text(8, 12) === 'WEBP' && bytes.length >= 30) {
    const kind = text(12, 16);
    if (kind === 'VP8X') return size(bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1);
    if (kind === 'VP8L') { const bits = bytes.readUInt32LE(21); return size((bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1); }
    return size(bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff);
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return jpegSize(bytes, size);
  if (text(4, 8) === 'ftyp') {
    // The largest one: a file can also hold a thumbnail or an alpha plane.
    let best;
    for (let at = bytes.indexOf('ispe'); at > 0 && at + 16 <= bytes.length; at = bytes.indexOf('ispe', at + 4)) {
      const found = size(bytes.readUInt32BE(at + 8), bytes.readUInt32BE(at + 12));
      if (found && (!best || found.width * found.height > best.width * best.height)) best = found;
    }
    return best;
  }
  const tag = svgTag(bytes.toString('utf8'));
  if (!tag) return undefined;
  const attribute = (name) => { const found = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag); return found?.[1] ?? found?.[2]; };
  const length = (name) => { const found = /^\s*(\d{0,9}\.?\d{1,20})(px|r?em|ex|pt|pc|cm|mm|in)?\s*$/.exec(attribute(name) ?? ''); return found ? Math.round(Number(found[1]) * UNITS[found[2] ?? 'px']) : undefined; };
  const [width, height] = [length('width'), length('height')];
  if (width && height) return size(width, height);
  const [, , across, down] = (attribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number);
  if (!(across > 0 && down > 0)) return undefined;
  if (width) return size(width, Math.floor(width * down / across));
  if (height) return size(Math.floor(height * across / down), height);
  return size(Math.round(across), Math.round(down));
}

/** The first <svg> tag that isn't in a comment. */
function svgTag(text) {
  for (let at = 0; ;) {
    const open = text.indexOf('<', at);
    if (open < 0) return undefined;
    if (text.startsWith('<!--', open)) { at = text.indexOf('-->', open + 4); if (at < 0) return undefined; continue; }
    if (/^<svg[\s/>]/i.test(text.slice(open, open + 5))) {
      const tag = /(?:[^>"']|"[^"]*"|'[^']*')*>/y;
      tag.lastIndex = open;
      return tag.exec(text)?.[0];
    }
    at = open + 1;
  }
}

function jpegSize(bytes, size) {
  let turned = false;
  for (let at = 2; at + 9 < bytes.length;) {
    if (bytes[at] !== 0xff) return undefined;
    const kind = bytes[at + 1];
    if (kind === 0xff) { at++; continue; }
    const length = bytes.readUInt16BE(at + 2);
    if (kind === 0xe1 && bytes.toString('latin1', at + 4, at + 8) === 'Exif') turned = sideways(bytes.subarray(at + 10, at + 2 + length));
    if (kind >= 0xc0 && kind <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(kind)) {
      const [height, width] = [bytes.readUInt16BE(at + 5), bytes.readUInt16BE(at + 7)];
      return turned ? size(height, width) : size(width, height);
    }
    at += 2 + length;
  }
  return undefined;
}

/** Whether a photo's Exif data says it is shown on its side. */
function sideways(tiff) {
  if (tiff.length < 14) return false;
  const little = tiff.toString('latin1', 0, 2) === 'II';
  const [u16, u32] = [(at) => little ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at), (at) => little ? tiff.readUInt32LE(at) : tiff.readUInt32BE(at)];
  const start = u32(4);
  if (start + 2 > tiff.length) return false;
  for (let i = 0, count = u16(start); i < count && start + 14 + i * 12 <= tiff.length; i++) if (u16(start + 2 + i * 12) === 0x0112) return u16(start + 10 + i * 12) >= 5;
  return false;
}

// An import that only names types is gone from what visitors download, whichever tsconfig.json governs the file:
// `verbatimModuleSyntax`, here or in a folder above, would keep it and bundle the server code behind it.
export const reactTypes = () => reactApp() ? { typescript: { onlyRemoveTypeImports: false } } : {};

/**
 * Tells `create-spacepress --import` which files the browser build read, so none goes to visitors unchecked. A module is
 * one, and so is a file that `new URL("./file", import.meta.url)` hands over as it is: Vite asks `inlined` about each.
 */
export function loadedFiles(file) {
  const add = (names) => appendFileSync(file, names.map((name) => `${name}\n`).join(''));
  return {
    inlined: (name) => { add([name]); return undefined; },
    plugin: {
      name: 'spacepress:loaded-files',
      buildEnd() {
        add([...this.getModuleIds()].map((id) => (virtualImage(id)?.file ?? id.replace(/^\0/, '')).split('?')[0]).filter((id) => path.isAbsolute(id)));
      },
    },
  };
}
