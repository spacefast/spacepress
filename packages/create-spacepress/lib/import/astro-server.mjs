// On-demand Astro pages keep the route in code. Only names from a checked
// [param] segment can become a runtime expression, never source frontmatter.
import { posix } from 'node:path';
import { Code, ImportError, source } from './ast.mjs';
import { validatePath } from './astro-paths.mjs';
import { claimRoute } from './claim.mjs';
import { paramsType } from './route.mjs';

export function serverRoute(file, statement) {
  const parts = file.slice('src/pages/'.length, -posix.extname(file).length).split('/');
  if (parts.at(-1) === 'index') parts.pop();
  const params = Object.create(null);
  validatePath(parts.map((part) => {
    if (!/[\[\]]/.test(part)) return part;
    const key = /^\[([a-zA-Z_][\w]*)\]$/.exec(part)?.[1];
    if (!key || Object.hasOwn(params, key) || ['__proto__', 'prototype', 'constructor'].includes(key)) {
      throw new ImportError('use a distinct [name] for each on-demand Astro route segment. Catch-all and mixed segments must be ported first');
    }
    params[key] = new Code(`params.${key}`);
    return 'param';
  }));
  return { parts, statement, params, server: true };
}

// Astro can only serve one resource at a URL. Parameter names are not
// part of that choice: guides/[id] and guides/[slug] match the same route.
export function claimServerRoute(plan, file, parts) {
  const dir = posix.join('sp/app', ...parts);
  claimRoute(plan, dir + '/page.md', file);
  const shape = dir.toLowerCase().replace(/\[[^\]]+\]/g, '[]');
  const routes = plan.astroServerRoutes ??= new Map();
  if (routes.has(shape)) throw new ImportError(`${routes.get(shape)} already matches /${parts.join('/')}. Keep one route for this address`);
  routes.set(shape, file);
}

export function serverPage(plan, file, parts, metadata, markup, imports) {
  claimServerRoute(plan, file, parts);
  const output = posix.join('sp/app', ...parts, 'page.tsx');
  claimRoute(plan, output, file);
  const path = '/' + parts.join('/');
  const head = Object.keys(metadata).length ? `export const metadata = ${source(metadata)};\n` : '';
  const props = path.includes('[') ? `{ params }: { params: ${paramsType(path)} }` : '';
  plan.files.set(output, `${imports(output)}${head}export default function Page(${props}) {\n  return <>${markup}</>;\n}\n`);
  plan.origins.set(output, file);
  plan.routes.push({ path, file });
  plan.note(file, `renders on demand in ${output}. Edit the page in code`);
}
