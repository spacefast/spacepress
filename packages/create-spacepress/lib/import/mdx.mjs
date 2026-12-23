// A Markdown file that server code imports becomes a component with the HTML it compiles to.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { claim } from './claim.mjs';
import { Edits, evaluate, isFunction, parseModule, tagName, unwrap, walk } from './ast.mjs';

/** Whether MDX text imports code, renders components or works something out. */
export const mdxRuns = (body) => { const prose = body.replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, ''); return /^(import|export)\s/m.test(prose) || /<[A-Z]/.test(prose) || /\{/.test(prose); };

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
/** Whether mdx-components leaves every element as it is. */
function plainElements(project, file) {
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
  const custom = project.files.filter((name) => /^(src\/)?mdx-components\.[jt]sx?$/.test(name));
  const own = custom.find((name) => !plainElements(project, name));
  if (own) return `${own} replaces the elements in this file. Turn it into a component`;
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
