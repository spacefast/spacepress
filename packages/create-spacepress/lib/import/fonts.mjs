// next/font calls become fonts the SpacePress build bundles, and fixed class names.
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fontClasses, slug } from './project.mjs';
import { claim } from './claim.mjs';

const pascal = (text) => text.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, _sep, char) => char.toUpperCase());
/** Registers one font. Returns its class names, or undefined when it was refused. */
export function bundleFont(plan, file, node, spec, known, block) {
  const { project } = plan;
  const options = known(node.init.arguments[0]) ?? (node.init.arguments.length ? undefined : {});
  if (!options) { block(node, 'font options must be fixed values'); return undefined; }
  const local = node.id.name;
  const id = slug(local);
  const family = spec.family ?? pascal(local);
  if (spec.family) {
    const list = [options.weight ?? 'variable'].flat();
    const weights = list.includes('variable') ? [400, 500, 600, 700] : list.map(Number);
    for (const style of [options.style ?? 'normal'].flat()) plan.fonts.set(`${family}:${style}`, { family, weights, ...(style === 'italic' ? { style } : {}) });
  } else for (const [index, item] of [options.src].flat().entries()) {
    const path = posix.normalize(posix.join(posix.dirname(file), typeof item === 'string' ? item : item.path));
    if (path.startsWith('..')) { block(node, `font file ${path} is outside the project. Copy it in first`); return undefined; }
    const place = claim(plan, `sp/fonts/${posix.basename(path)}`, path);
    if (!existsSync(join(project.root, path))) { block(node, `font file ${path} doesn't exist`); return undefined; }
    plan.copies.set(place, path);
    plan.fonts.set(`${family}:${index}`, { family, src: `./${place}`, weight: String(item.weight ?? options.weight ?? '100 900'), ...((item.style ?? options.style) === 'italic' ? { style: 'italic' } : {}) });
  }
  const stack = `"${family}", ${[options.fallback ?? 'sans-serif'].flat().join(', ')}`;
  plan.fontCss.add(`.font-${id} { font-family: ${stack}; }`);
  if (options.variable) plan.fontCss.add(`.font-${id}-variable { ${options.variable}: ${stack}; }`);
  return fontClasses(local, Boolean(options.variable));
}
