// Stylesheets: Tailwind 3 entry files become Tailwind 4 ones, and Sass becomes the CSS it compiles to.
import { createRequire } from 'node:module';
import { readdirSync, realpathSync } from 'node:fs';
import { dirname, join, posix, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { nextFolders } from './starts.mjs';

const OLD = /@tailwind\s+(base|components|utilities|screens|variants)\s*;?|@import\s+["']tailwindcss\/(base|components|utilities)(\.css)?["'][^;]*;/g;
export const usesTailwind3 = (text) => /@tailwind\s+(base|components|utilities)|@import\s+["']tailwindcss\/(base|components|utilities)(\.css)?["']/.test(text);

/** Next.js runs Tailwind 3 only through a PostCSS config. Without one, browsers pass over its lines. */
export function runsTailwind3(project) {
  if (!project.dependency('next') || project.manifest.postcss !== undefined) return true;
  // It looks in the folder it runs in and every one above, as in a workspace.
  for (let dir = nextFolders(project).includes('src') ? join(project.root, 'src') : project.root; ; dir = dirname(dir)) {
    try { if (readdirSync(dir).some((name) => /^(postcss\.config|\.postcssrc)(\.\w+)?$/.test(name))) return true; } catch { /* a folder this user can't read */ }
    if (dir === dirname(dir)) return false;
  }
}

/** `config` is the path to the project's Tailwind config from this stylesheet's new place. */
export function tailwind4(text, config) {
  const body = text.replace(OLD, '');
  // Later @imports must still come before any rule.
  const imports = [];
  const rest = body.replace(/@(import|charset)\s[^;]+;/g, (all) => { imports.push(all); return ''; });
  return `${imports.length ? `${imports.join('\n')}\n` : ''}@import "tailwindcss";
${config ? `@config "${config}";\n` : ''}/* Tailwind 4 moved these names to other sizes and colors. Keep Tailwind 3's. */
@theme {
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --radius-sm: 0.125rem;
  --blur-sm: 4px;
  --default-ring-width: 3px;
  --default-ring-color: rgb(59 130 246 / 0.5);
}
@layer base {
  *, ::after, ::before, ::backdrop, ::file-selector-button { border-color: var(--color-gray-200, currentColor); }
  button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer; }
  /* Tailwind 4 makes fields see-through and their placeholders half as strong as the text. */
  input:where(:not([type="button"], [type="reset"], [type="submit"])), select, textarea { background-color: revert-layer; }
  ::placeholder { color: var(--color-gray-400, #9ca3af); }
}
${rest.replace(/^\s+/, '')}`;
}

/** `from` is the folder the returned text's paths start at: the old one when the caller moves them. */
export function convertStyle(plan, file, out, from = posix.dirname(out)) {
  const { project } = plan;
  let text = project.read(file);
  if (/\.(scss|sass)$/.test(file)) {
    let sass;
    try { sass = createRequire(join(project.root, 'package.json'))('sass'); } catch { plan.block(file, 'install `sass` so the import can compile this stylesheet, or write it as .css'); return ''; }
    try { const made = sass.compile(join(project.root, file), { ...plan.sass?.quiet, style: 'expanded', loadPaths: [project.root, join(project.root, 'node_modules'), ...(plan.sass?.paths ?? [])], importers: [{ findFileUrl: (url) => url.startsWith('~') ? pathToFileURL(join(project.root, 'node_modules', url.slice(1))) : null }] });
      const away = made.loadedUrls.map((url) => url.protocol === 'file:' ? fileURLToPath(url) : '').find((path) => path && !/[\\/]node_modules[\\/]/.test(path) && relative(realpathSync(project.root), realpathSync(path)).startsWith('..'));
      if (away) { plan.block(file, `it loads ${away}, which is outside the project`); return ''; }
      text = made.css;
    } catch (error) { plan.block(file, `Sass can't compile this stylesheet: ${error.message.split('\n')[0]}`); return ''; }
    plan.note(file, `became ${out}, the CSS it compiles to. SpacePress has no Sass step for server styles, so edit that file from now on`);
  } else if (/\.less$/.test(file)) plan.block(file, 'SpacePress builds plain CSS and Tailwind. Compile this stylesheet to .css first');
  if (usesTailwind3(text) && !runsTailwind3(project)) {
    text = text.replace(OLD, '');
    plan.note(file, 'its @tailwind lines did nothing in Next.js, because neither the project nor a folder above it has a PostCSS config. They were left out');
  } else if (usesTailwind3(text)) {
    const config = project.files.find((name) => /^tailwind\.config\.[cm]?[jt]s$/.test(name));
    const path = config && posix.relative(from, config);
    text = tailwind4(text, path && (path.startsWith('.') ? path : `./${path}`));
    plan.tailwind = plan.tailwind3 = true;
    const opacity = project.files.find((name) => /\.(jsx?|tsx?|mdx?|css)$/.test(name) && /\b(bg|text|border|divide|ring|placeholder)-opacity-\d/.test(project.read(name)));
    if (opacity) plan.note(opacity, 'Tailwind 4 has no *-opacity-* classes. Write the opacity on the color instead, such as bg-black/50');
    if (config && /\b(corePlugins|safelist|separator|prefix)\s*:/.test(project.read(config))) plan.note(config, 'Tailwind 4 ignores corePlugins, safelist, separator and prefix in this file');
    plan.note(file, 'Tailwind 3 became Tailwind 4, which reads your existing config. Compare the site with the old one: a few classes were renamed');
  } else if (/@import\s+["']tailwindcss/.test(text)) plan.tailwind = true;
  else if (/@apply\b/.test(text) && !/@reference\b/.test(text)) {
    // Tailwind 4 compiles each module alone, so one that uses @apply names the stylesheet with the theme.
    const main = project.files.find((name) => /\.css$/.test(name) && usesTailwind3(project.read(name)));
    if (main) text = `@reference "theme:${main}";\n${text}`;
  }
  return text;
}

/** Points each `@reference` at the place its stylesheet was written to, once every file has one. */
export function references(plan) {
  for (const [file, text] of plan.files) {
    if (!file.endsWith('.css') || !text.startsWith('@reference "theme:')) continue;
    plan.files.set(file, text.replace(/^@reference "theme:([^"]+)"/, (_, main) => {
      const at = plan.styles.get(main) ?? [main, main.replace(/^pages\//, 'src/pages/')].find((name) => plan.files.has(name)) ?? main;
      const path = posix.relative(posix.dirname(file), at);
      return `@reference "${path.startsWith('.') ? path : `./${path}`}"`;
    }));
  }
}
