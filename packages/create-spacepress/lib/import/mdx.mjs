// A Markdown file that server code imports becomes a component with the HTML it compiles to.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { claim } from './claim.mjs';
import { Edits, evaluate, isFunction, parseModule, tagName, unwrap, walk } from './ast.mjs';
import { isScript } from './project.mjs';
import { isType, loads } from './scope.mjs';
import { atLoad } from './serverjs.mjs';

/**
 * MDX text without its code samples. Where a sample ends decides what runs, so only plain ones are taken out:
 * fences at the start of a line that open and close cleanly, and code between single backticks on one line.
 */
function prose(body) {
  const kept = [];
  let open;
  for (const row of body.split(/\r?\n/)) {
    const [, before, fence, after] = /^([\s>*+\-\d.)]*)(`{3,}|~{3,})(.*)$/.exec(row) ?? [];
    if (!open) {
      if (fence && (before || (fence[0] === '`' && after.includes('`')))) return body;
      if (fence) open = fence; else kept.push(row);
    } else if (fence && fence[0] === open[0] && fence.length >= open.length && !after.trim()) { if (before) return body; open = undefined; }
  }
  if (open) return body;
  const text = kept.join('\n');
  const bare = text.replace(/`[^`\n]*`/g, '');
  // Beside a tag with attributes, a backtick can be part of one.
  return /<[a-z/!]/i.test(bare.replace(/<\/?[a-z][a-z0-9]*\s*\/?>/g, '')) || kept.some((row) => /\\`|``/.test(row) || (row.split('`').length - 1) % 2) ? text : bare;
}
/** Whether MDX text imports code, renders components or works something out. */
export const mdxRuns = (body) => { const text = prose(body); return /^(import|export)\s/m.test(text) || /<[A-Z]/.test(text) || /\{/.test(text); };

const NEXT = `const own = require('node:module').createRequire(process.argv[1] + '/package.json');
let text = ''; process.stdin.on('data', (part) => { text += part; }).on('end', async () => {
  const { mdx } = await own('next/dist/build/swc').loadBindings();
  process.stdout.write(await mdx.compile(text, { jsx: true, parse: { gfmStrikethroughSingleTilde: true, mathTextSingleDollar: true } }), () => process.exit(0));
});`;
/** The app's own MDX compiler: Next.js's when mdxRs is on, or the package its loader uses. */
function compile({ root }, text, rust) {
  if (!rust) return String(createRequire(join(root, 'package.json'))('@mdx-js/mdx').compileSync(text, { jsx: true }));
  const { status, stdout, stderr } = spawnSync(process.execPath, ['-e', NEXT, root], { input: text, encoding: 'utf8', timeout: 30_000 });
  if (status !== 0) throw new Error(/^\s*(?:\w*Error.*?: )(.+)$/m.exec(stderr)?.[1] ?? 'its compiler stopped');
  return stdout;
}
/** Every file Next.js can find as `mdx-components`: the endings it resolves, and a folder's own file. */
const CUSTOM = /^(src\/)?mdx-components(\.(m?js|jsx|tsx?|json|wasm)|\/(index\.(m?js|jsx|tsx?|json|wasm)|package\.json))$/;
/** Whether mdx-components leaves every element as it is. */
function plainElements(project, file) {
  if (!isScript(file)) return false;
  const fn = unwrap(project.scope(file)('useMDXComponents')?.node);
  if (!isFunction(fn) || fn.params.length > 1) return false;
  const value = unwrap(fn.body.type !== 'BlockStatement' ? fn.body : fn.body.body.length === 1 ? fn.body.body[0].argument : undefined);
  const given = (node) => node?.type === 'Identifier' && node.name === fn.params[0]?.name;
  if (given(value) || (value?.type === 'ObjectExpression' && value.properties.every((item) => item.type === 'SpreadElement' && given(item.argument)))) return true;
  const made = value && evaluate(value, project.scopeAt(file, value));
  return Boolean(made) && typeof made === 'object' && !Object.keys(made).length;
}

/** Why Markdown would lose its look, when the app's mdx-components file gives it elements of its own. */
export function replacesElements({ project, moved }) {
  // With two of them, which one counts depends on the bundler.
  const custom = project.files.filter((name) => CUSTOM.test(name));
  const own = custom.find((name) => !plainElements(project, name));
  if (own) return `${own} replaces the elements in this file. Turn it into a component`;
  for (const name of custom) {
    const { program, imports } = project.module(name);
    const source = [...loads(program), ...imports.filter((item) => item.dynamic)].find((item) => item.source !== 'mdx/types')?.source;
    if (source) return `${name} imports ${source}, and loading that may run a check. Move it into the pages it protects, or remove the import. Type imports can stay`;
    if (atLoad(program).length) return `${name} runs code when it loads, and may be a check. Move that into the pages it protects`;
  }
  for (const name of custom) moved.add(name);
  return undefined;
}

/** Writes the component for an imported .mdx file. Returns its path. */
export function mdxComponent(plan, file) {
  const { project } = plan;
  const out = claim(plan, `sp/components/${file.replace(/^src\//, '').replace(/\.mdx$/, '.tsx')}`, file);
  if (plan.files.has(out)) return out;
  const refuse = (why) => { plan.block(file, why); return out; };
  const text = project.read(file);
  if (!plan.mdx) return refuse('this app\'s config changes how Markdown is compiled. Turn this file into a component');
  if (/^---\r?\n/.test(text) || mdxRuns(text)) return refuse('this MDX file imports code, renders components or has front matter. Turn it into a component');
  const custom = replacesElements(plan);
  if (custom) return refuse(custom);
  if (!existsSync(join(project.root, 'node_modules'))) return refuse('install this app\'s dependencies first, so its MDX can be compiled');
  try {
    const code = compile(project, text, plan.mdx.rust);
    const { body } = parseModule(code, 'content.jsx');
    if (body.some((item) => !isType(item) && !(item.type === 'ImportDeclaration' && /^(@mdx-js\/react|next-mdx-import-source-file|react(\/.*)?)$/.test(item.source.value)) && !['_createMdxContent', 'MDXContent'].includes(item.id?.name ?? item.declaration?.id?.name ?? item.declaration?.name))) return refuse('this MDX file imports or exports code. Turn it into a component');
    const view = unwrap(body.find((item) => item.id?.name === '_createMdxContent')?.body.body.at(-1)?.argument);
    const edits = new Edits(code);
    let plain = /^JSX(Element|Fragment)$/.test(view?.type ?? '');
    if (plain) walk(view, (node) => {
      if (node.type === 'JSXElement') {
        const name = /^(?:_components\.)?([a-z][a-z0-9]*)$/.exec(tagName(node))?.[1];
        if (!name) { plain = false; return false; }
        for (const part of [node.openingElement, node.closingElement]) if (part) edits.replace(part.name.start, part.name.end, name);
      } else if (node.type === 'JSXSpreadAttribute' || (node.type === 'JSXExpressionContainer' && node.expression.type !== 'StringLiteral')) plain = false;
      return undefined;
    });
    if (!plain) return refuse('this MDX file renders more than plain elements. Turn it into a component');
    plan.files.set(out, `export default function Content() {\n  return ${edits.render(view.start, view.end)};\n}\n`);
  } catch (error) { return refuse(`can't compile this MDX file: ${error.message.split('\n')[0]}`); }
  plan.moved.add(file);
  plan.origins.set(out, file);
  plan.note(file, `became ${out}, the elements it compiles to. Edit that file from now on`);
  return out;
}
