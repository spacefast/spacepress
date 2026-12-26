import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { ImportError } from './ast.mjs';
import { asset, claim } from './claim.mjs';

const require = createRequire(import.meta.url);
const bad = (message) => { throw new ImportError(message); };

// Even /sync returns a Promise for transform. Keep the planner synchronous
// and pass only the style elements to the importer's own compiler.
const transform = `
  const { transform } = require(process.argv[1]);
  const input = require('node:fs').readFileSync(0, 'utf8');
  Promise.resolve(transform(input, { filename: process.argv[2], scopedStyleStrategy: 'attribute' }))
    .then(({ scope, css, diagnostics }) => process.stdout.write(JSON.stringify({ scope, css, diagnostics })));
`;

export function stylesheet(plan, file, ast) {
  const styles = ast.children.filter((node) => node.name === 'style');
  if (!styles.length) return;
  const scopes = plan.astroScopes ??= new Map();
  if (scopes.has(file)) return scopes.get(file);
  if (styles.some((node) => node.attributes.length || node.children.some((item) => item.type !== 'text'))) bad(`${file}: use plain CSS without directives or preprocessors`);
  const input = styles.map((node) => '<style>' + node.children.map((item) => item.value).join('') + '</style>').join('\n');
  if (/url\s*\(|image-set\s*\(|@(?!media\b)|:global|white-space\s*:|\\/i.test(input)) bad(`${file}: port CSS dependencies, global selectors and whitespace-sensitive content before importing`);
  const result = spawnSync(process.execPath, ['-e', transform, require.resolve('@astrojs/compiler/sync'), file], { input, encoding: 'utf8', timeout: 10000 });
  if (result.status !== 0 || !result.stdout) bad(`${file}: could not scope this stylesheet`);
  const { scope, css, diagnostics } = JSON.parse(result.stdout);
  if (!scope || !css.length || diagnostics.length) bad(`${file}: review the scoped CSS before importing`);
  const path = `sp/components/astro-${scope}.css`;
  if (claim(plan, path, file) !== path) bad(`${file}: two Astro stylesheets have the same scope. Rename one component`);
  // Keep the WordPress post wrapper from shrinking full-height layouts.
  plan.files.set(path, '.wp-block-post-content { display: contents; }\n' + css.join('\n') + '\n');
  scopes.set(file, scope);
  return scope;
}

// A copied SVG can be opened as a document. Accept only simple path artwork
// with optional local gradients. Inline icons use only the first two tags.
const attributes = {
  svg: ['xmlns', 'width', 'height', 'viewBox', 'fill'],
  path: ['d', 'fill', 'fill-rule', 'clip-rule'],
  defs: [],
  linearGradient: ['id', 'x1', 'x2', 'y1', 'y2', 'gradientUnits'],
  stop: ['offset', 'stop-color'],
};
function allowed(tag, key, value, external) {
  if (tag === 'path' && key === 'style' && external) return /^opacity:\s*[\d.]+;?$/.test(value);
  if (!Object.hasOwn(attributes, tag) || !attributes[tag].includes(key)) return false;
  if (key === 'xmlns') return value === 'http://www.w3.org/2000/svg';
  if (key === 'fill' || key === 'stop-color') return /^(?:[a-z]+|#[\da-f]{3,8})$/i.test(value) || external && /^url\(#[\w-]+\)$/.test(value);
  return /^[\w.% ,+\t\n\r-]+$/.test(value);
}

export function checkIcon(node) {
  if (node.attributes.some(({ name, value, kind }) => kind !== 'quoted' || !allowed(node.name, name, value, false))) bad('use a simple inline SVG path icon with literal attributes');
  for (const child of node.children) {
    if (child.type === 'text' && !child.value.trim()) continue;
    if (node.name !== 'svg' || child.type !== 'element' || child.name !== 'path') bad('only path elements inside inline SVG icons can be imported');
    checkIcon(child);
  }
}

export function svgAsset(plan, target) {
  if (/[?#\\]/.test(target)) bad(`${target}: use an SVG filename without query or fragment characters`);
  const input = plan.project.read(target).trim();
  const fail = () => bad(`${target}: use a plain SVG with paths and local gradients, without scripts or external references`);
  // Check the actual bytes copied by asset(), including any XML prologue.
  const tag = /<(\/?)(\w+)((?:\s+[\w-]+=(?:"[^"<>&]*"|'[^'<>&]*'))*)\s*(\/?)>\s*/y;
  const stack = [];
  while (tag.lastIndex < input.length) {
    const match = tag.exec(input);
    if (!match) fail();
    const [, close, name, attrs, self] = match;
    if (!Object.hasOwn(attributes, name) || !stack.length && (match.index || name !== 'svg')) fail();
    if (close) {
      if (self || attrs || stack.pop() !== name) fail();
      continue;
    }
    const seen = new Set();
    for (const [, key, quoted] of attrs.matchAll(/([\w-]+)=("[^"]*"|'[^']*')/g)) {
      if (seen.has(key) || !allowed(name, key, quoted.slice(1, -1), true)) fail();
      seen.add(key);
    }
    if (!self) stack.push(name);
  }
  if (!input || stack.length) fail();
  return asset(plan, target);
}
