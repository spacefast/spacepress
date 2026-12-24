import { appendFile, readFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { normalizePath } from 'vite';
import { ResolverFactory, resolveTsconfig } from 'rolldown/experimental';

const inside = (dir, file) => !path.relative(dir, file).startsWith('..') && !path.isAbsolute(path.relative(dir, file));

/**
 * `defineConfig({ reactApp })`: "next" or "vite" when the code outside the app folder came from one of them. The
 * compiler reads the config and says so (`ReactApp::ENV` in src/layout.rs), so the two never disagree.
 */
export const reactApp = () => /^(next|vite)$/.exec(process.env.SP_FRONTEND_REACT_APP ?? '')?.[1];

// The settings an imported app's React code was written with. `include` can leave the root itself out, so they are
// asked for from each folder until they answer.
function settings(root) {
  const file = ['tsconfig.json', 'jsconfig.json'].map((name) => path.join(root, name)).find(existsSync);
  if (!file) return undefined;
  const folders = ['', ...readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory() && entry.name !== 'node_modules').map((entry) => entry.name)];
  for (const name of folders.flatMap((folder) => ['.tsx', '.ts', '.jsx', '.js'].map((end) => path.join(folder, `settings${end}`)))) {
    let found;
    try { found = resolveTsconfig(path.join(root, name)); } catch { /* the build says what is wrong with it */ }
    if (found && path.resolve(found.tsconfigFilePaths[0]) === path.resolve(file)) return { file, options: found.tsconfig.compilerOptions ?? {} };
  }
  // Only settings for other settings files, with `references` and no files of their own, say nothing here.
  return { file };
}

function onlyRoot(root, configFile) {
  const finds = (name) => new ResolverFactory({ tsconfig: { configFile }, extensions: [''] }).sync(root, `@/${name}`).path;
  const src = path.join(root, 'src');
  const inSrc = existsSync(src) && readdirSync(src, { recursive: true, withFileTypes: true }).find((entry) => entry.isFile());
  const file = inSrc && path.join(inSrc.parentPath, inSrc.name);
  return finds('package.json') === path.join(root, 'package.json') && !(file && finds(normalizePath(path.relative(src, file))) === file);
}

/** What `@/` means: the project's root when its own `paths` say exactly that, and `src/`. Stylesheets use it too. */
export function projectAlias(root) {
  const own = reactApp() && settings(root);
  const targets = own?.options?.paths?.['@/*'];
  const isRoot = targets ? targets.length === 1 && path.resolve(root, targets[0]) === path.join(root, '*')
    : own && !own.options && onlyRoot(root, own.file);
  return `${isRoot ? root : path.join(root, 'src')}/`;
}

// With `defineConfig({ reactApp })`, React code outside the app folder came with a tsconfig.json of its own. The names
// it gives in `paths` and `baseUrl` work in the browser build too, as `spacepress check` reads them. Vite's own
// `tsconfigPaths` would also follow a name to a declaration file, which is how the starter types `react`.
export function projectNames(root, appDir) {
  const from = reactApp();
  if (!from) return null;
  const imageObjects = from === 'next';
  const app = path.resolve(root, appDir);
  const configFile = settings(root)?.file;
  const resolver = configFile && app !== root ? new ResolverFactory({
    tsconfig: { configFile },
    // The order in which `create-spacepress --import` looks for a file.
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.mts'],
    conditionNames: ['import', 'browser', 'module', 'default'],
  }) : undefined;
  const own = (importer) => {
    const file = importer?.split('?')[0];
    return app !== root && file && path.isAbsolute(file) && inside(root, file) && !inside(app, file) && !/[\\/](node_modules|\.sp|spacepress-islands|spacepress-assets)[\\/]/.test(file);
  };
  return {
    name: 'spacepress:project-names',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (id.startsWith('\0') || !own(importer)) return null;
      const [name, query] = id.split(/\?(.*)/s);
      let file;
      if (resolver && !/^(\.|\/|[a-z]+:)/i.test(name)) {
        const found = resolver.sync(path.dirname(importer.split('?')[0]), name).path;
        if (found && !/[\\/]node_modules[\\/]|\.d\.[cm]?ts$/.test(found)) file = normalizePath(found);
      }
      if (imageObjects && query === undefined && image.test(name)) {
        file ??= (await this.resolve(id, importer, { skipSelf: true }))?.id.split('?')[0];
        if (file) return `${prefix}${file}.mjs`;
      }
      return file ? file + (query === undefined ? '' : `?${query}`) : null;
    },
    async load(id) {
      if (!id.startsWith(prefix)) return null;
      const file = id.slice(prefix.length, -'.mjs'.length);
      this.addWatchFile(file);
      const size = imageSize(await readFile(file));
      if (!size) this.error(`can't read the width and height of ${normalizePath(path.relative(root, file))}. Is it a valid image?`);
      return `import src from ${JSON.stringify(file)};\nexport default { src, width: ${size.width}, height: ${size.height} };`;
    },
  };
}

const image = /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp)$/i;
const prefix = '\0spacepress:image:';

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

/** Tells `create-spacepress --import` which files the browser build read, so none goes to visitors unchecked. */
export function loadedFiles(root, file) {
  return {
    name: 'spacepress:loaded-files',
    async buildEnd() {
      const names = [...this.getModuleIds()].map((id) => (id.startsWith(prefix) ? id.slice(prefix.length, -'.mjs'.length) : id.replace(/^\0/, '')).split('?')[0]).filter((id) => path.isAbsolute(id));
      await appendFile(file, `${names.join('\n')}\n`);
    },
    // `new URL("./file", import.meta.url)` hands the file to visitors as it is, without loading it as a module.
    async generateBundle(_, bundle) {
      const names = Object.values(bundle).flatMap((item) => item.type === 'asset' ? item.originalFileNames ?? [] : []);
      if (names.length) await appendFile(file, `${names.map((name) => path.resolve(root, name)).join('\n')}\n`);
    },
  };
}
