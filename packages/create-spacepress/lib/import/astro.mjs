// Fixed Astro pages become WordPress Pages with editable block fields. Evaluate
// only literal values. The Astro project, imports and config are never run.
import { createRequire } from 'node:module';
import { posix } from 'node:path';
import { decodeHTML } from 'entities';
import { ImportError, keyOf, parseModule, source, unwrap } from './ast.mjs';
import { claim, claimRoute } from './claim.mjs';
import { slug } from './project.mjs';

const require = createRequire(import.meta.url);
const bad = (message) => { throw new ImportError(message); };
const prop = (node) => node?.type === 'MemberExpression' && !node.computed && node.object.name === 'Astro' && node.property.name === 'props';
const text = (node) => node.type === 'text';
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// WordPress preserves existing character references in head tags. Astro
// component props can intentionally contain the literal text "&amp;".
const headText = (value) => JSON.stringify(value.replace(/&(?=(?:#(?:x[0-9a-f]+|[0-9]+)|[a-z][a-z0-9]*);)/gi, '&amp;'));

function config(plan, file) {
  const { body } = parseModule(plan.project.read(file), file);
  const [first, second] = body;
  const wrapper = first?.type === 'ImportDeclaration' && first.source.value === 'astro/config' && first.specifiers.length === 1 && first.specifiers[0].imported?.name === 'defineConfig' && first.specifiers[0].local.name;
  const exported = wrapper ? second : first;
  const expression = exported?.type === 'ExportDefaultDeclaration' && unwrap(exported.declaration);
  const settings = wrapper && expression.type === 'CallExpression' && expression.callee.name === wrapper && expression.arguments.length <= 1
    ? expression.arguments[0] ?? { type: 'ObjectExpression', properties: [] } : expression;
  if (body.length !== (wrapper ? 2 : 1) || settings?.type !== 'ObjectExpression') bad('write the Astro config as a literal object so the importer can check its integrations');
  for (const item of settings.properties) {
    const key = keyOf(item);
    const value = item.type === 'ObjectProperty' && item.value;
    if (key === 'integrations' && value.type === 'ArrayExpression' && !value.elements.length) continue;
    if (value.type === 'StringLiteral') {
      if (key === 'site' || key === 'output' && value.value === 'static' || key === 'base' && value.value === '/') continue;
      if (key === 'trailingSlash' && ['always', 'never', 'ignore'].includes(value.value)) {
        if (value.value !== 'ignore') plan.trailingSlash = value.value === 'always';
        continue;
      }
    }
    bad(`port ${key ?? 'the computed settings'} before importing. This command handles static Astro sites without integrations`);
  }
}

// Resolve a relative component with a fresh set of props at each call site.
// Slot content belongs to the caller, so expand its expressions there.
function expand(plan, file, props = {}, slot = [], parents = []) {
  if (parents.includes(file)) bad(`cyclic Astro import of ${file}`);
  const { parse } = require('@astrojs/compiler/sync');
  const input = plan.project.read(file);
  const bytes = Buffer.from(input);
  const { ast, diagnostics } = parse(input);
  const error = diagnostics.find((d) => d.severity === 1);
  if (error) bad(`${file}: ${error.text}`);
  const names = new Map();
  const imports = new Map();
  // Every operand must be a string or a number. The general config
  // evaluator can also join arrays and nulls, whose JS coercion differs.
  const value = (raw) => {
    const node = unwrap(raw);
    if (node?.type === 'StringLiteral' || node?.type === 'NumericLiteral' && Number.isFinite(node.value)) return node.value;
    if (node?.type === 'Identifier' && names.has(node.name)) return names.get(node.name);
    if (node?.type === 'MemberExpression' && prop(node.object) && !node.computed && Object.hasOwn(props, node.property.name)) return props[node.property.name];
    if (node?.type === 'TemplateLiteral') return node.quasis.map((part, i) => part.value.cooked + (part.tail ? '' : value(node.expressions[i]))).join('');
    if (node?.type === 'ConditionalExpression') return value(node.test) ? value(node.consequent) : value(node.alternate);
    if (node?.type === 'BinaryExpression' && node.operator === '+') {
      const result = value(node.left) + value(node.right);
      if (typeof result === 'string' || Number.isFinite(result)) return result;
    }
    bad(`${file}: use a fixed string or number for this Astro expression`);
  };
  const expression = (code) => value(parseModule(`(${code})`, file + '.ts').body[0]?.expression);
  const front = ast.children.find((node) => node.type === 'frontmatter');
  for (const item of parseModule(front?.value ?? '', file + '.ts').body) {
    if (item.type === 'ImportDeclaration' && /^\.{1,2}\/.*\.astro$/.test(item.source.value) && item.specifiers.length === 1 && item.specifiers[0].type === 'ImportDefaultSpecifier') {
      const target = posix.join(posix.dirname(file), item.source.value);
      if (!target.startsWith('src/') || !plan.project.has(target)) bad(`${file}: ${item.source.value} must be a component file inside src/`);
      imports.set(item.specifiers[0].local.name, target);
    } else if (item.type === 'VariableDeclaration' && item.kind === 'const') {
      for (const { id, init } of item.declarations) {
        if (id.type === 'Identifier') names.set(id.name, value(init));
        else if (id.type === 'ObjectPattern' && prop(init)) {
          for (const field of id.properties) {
            const key = keyOf(field);
            if (field.value?.type !== 'Identifier' || !Object.hasOwn(props, key)) bad(`${file}: pass a fixed value for Astro.props.${key ?? '…'}`);
            names.set(field.value.name, props[key]);
          }
        } else bad(`${file}: use a named constant or read named Astro.props fields`);
      }
    } else if (!['TSInterfaceDeclaration', 'TSTypeAliasDeclaration'].includes(item.type)) {
      bad(`${file}: port this frontmatter first. Only local Astro components, types and fixed constants can be imported`);
    }
  }
  plan.moved.add(file);
  const visit = (node) => {
    if (node.type === 'frontmatter' || node.type === 'comment' || node.type === 'doctype') return [];
    if (text(node)) return { type: 'text', value: decodeHTML(node.value) };
    if (node.type === 'expression' && node.children.every(text)) return { type: 'text', value: String(expression(node.children.map((child) => child.value).join(''))) };
    if (!['component', 'element'].includes(node.type)) bad(`${file}: port this Astro ${node.type} before importing`);
    const attrs = Object.create(null);
    for (const { name, kind, value, position } of node.attributes) {
      if (!/^[a-zA-Z][\w-]*$/.test(name) || /^(on|slot$)/i.test(name) || Object.hasOwn(attrs, name)) bad(`${file}: port the ${name} attribute or directive before importing`);
      // Astro passes quoted component props literally. The parser decodes
      // HTML entities, so use its UTF-8 start offset for the original value.
      if (kind === 'quoted' && node.type === 'component') {
        const raw = /^[^\s=]+\s*=\s*(["'])(.*?)\1/s.exec(bytes.toString('utf8', position.start.offset));
        if (!raw) bad(`${file}: quote the value of ${name}`);
        attrs[name] = raw[2];
      } else if (kind === 'quoted') attrs[name] = value;
      else if (kind === 'expression' || kind === 'shorthand') attrs[name] = expression(kind === 'shorthand' ? name : value);
      else bad(`${file}: write a fixed value for ${name}`);
      if (node.type !== 'component') attrs[name] = String(attrs[name]);
    }
    const children = node.children.flatMap(visit);
    if (node.type === 'component') {
      const target = imports.get(node.name);
      if (!target) bad(`${file}: import ${node.name} from a local .astro file`);
      return expand(plan, target, attrs, children, [...parents, file]);
    }
    if (node.name === 'slot') {
      if (node.attributes.length || !parents.length) bad(`${file}: only default slots in a component can be imported`);
      return slot.length ? slot : children;
    }
    return { type: 'element', name: node.name, attrs, children };
  };
  return ast.children.flatMap(visit);
}

const tags = /^(a|abbr|address|article|aside|b|blockquote|br|caption|cite|code|dd|del|details|div|dl|dt|em|figcaption|figure|footer|h[1-6]|header|hr|i|img|kbd|li|main|mark|nav|ol|p|q|s|section|small|span|strong|sub|summary|sup|table|tbody|td|tfoot|th|thead|time|tr|u|ul)$/;
const visible = (items) => items.filter((node) => !text(node) || node.value.trim());
const plain = (nodes) => nodes.every(text) && nodes.map((node) => node.value).join('').trim();

function document(nodes) {
  const metadata = {};
  const roots = visible(nodes);
  if (roots.length !== 1 || roots[0].name !== 'html') return { metadata, body: roots.length ? nodes : [] };
  const html = roots[0];
  const [head, body, extra] = visible(html.children);
  if (head?.name !== 'head' || body?.name !== 'body' || extra || Object.keys(html.attrs).some((key) => key !== 'lang') || Object.keys(head.attrs).length || Object.keys(body.attrs).length) bad('use a plain <html> with a head and body. Move document attributes other than lang into a layout');
  if (html.attrs.lang) metadata.lang = html.attrs.lang;
  for (const node of visible(head.children)) {
    const { name, attrs, children } = node;
    if (name === 'title' && !Object.keys(attrs).length && plain(children)) metadata.title = plain(children);
    else if (name === 'meta' && attrs.charset?.toLowerCase() === 'utf-8' && Object.keys(attrs).length === 1) continue;
    else if (name === 'meta' && ['description', 'viewport'].includes(attrs.name) && attrs.content && Object.keys(attrs).length === 2) metadata[attrs.name] = attrs.content;
    else bad(`move ${name ? `<${name}>` : 'this text'} in the document head into SpacePress metadata before importing`);
  }
  return { metadata, body: visible(body.children).length ? body.children : [] };
}

function style(value) {
  const fields = {};
  for (const rule of value.split(';').filter((s) => s.trim())) {
    const parts = /^\s*([a-z][a-z-]*)\s*:\s*([^{}:!'"\\]+)$/.exec(rule);
    if (!parts) bad('use simple inline style declarations or move the stylesheet into a layout');
    const key = parts[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (key.startsWith('whiteSpace') && !['normal', 'nowrap'].includes(parts[2].trim())) bad('port whitespace-sensitive content before importing');
    if (Object.hasOwn(fields, key)) bad(`the inline style repeats ${parts[1]}`);
    fields[key] = parts[2].trim();
  }
  return source(fields);
}

function page(plan, file) {
  const parts = file.slice('src/pages/'.length, -'.astro'.length).split('/');
  if (parts.at(-1) === 'index') parts.pop();
  if (parts.some((name) => !/^[a-zA-Z0-9][\w-]*$/.test(name)) || /^(404|500|wp-admin|wp-json|wp-content)$/.test(parts[0])) bad('choose a fixed, non-reserved page path before importing');
  const path = '/' + parts.join('/');
  const { body, metadata } = document(expand(plan, file));
  if (!body.length) bad('this page has no content');
  const fields = new Map();
  const field = (name, value) => {
    let key = name;
    for (let i = 2; fields.has(key); i++) key = name + i;
    fields.set(key, value);
    return `{copy.${key}}`;
  };
  const render = (node, parent) => {
    if (text(node)) {
      const value = node.value.replace(/[ \t\r\n]+/g, ' ');
      if (!value.trim()) return value ? '{" "}' : '';
      const key = /^h\d$/.test(parent) ? 'heading' : parent === 'a' ? 'label' : parent === 'p' ? 'paragraph' : 'text';
      return field(key, value);
    }
    const { name, attrs, children } = node;
    if (!tags.test(name)) bad(`port <${name}> before importing this static page`);
    const attributes = Object.entries(attrs).map(([key, value]) => {
      const entry = name === 'a' && key === 'href' || name === 'img' && ['src', 'alt'].includes(key)
        ? field(key, value) : `{${key === 'style' ? style(value) : source(value)}}`;
      return ` ${key === 'class' ? 'className' : key}=${entry}`;
    }).join('');
    if (['br', 'img', 'hr'].includes(name)) return `<${name}${attributes} />`;
    return `<${name}${attributes}>${children.map((child) => render(child, name)).join('')}</${name}>`;
  };
  const markup = body.map((node) => render(node)).join('');
  const words = slug(parts.join('-') || 'home').split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join('');
  const block = `Astro${words}`;
  const component = claim(plan, `sp/components/${block}.tsx`, file);
  if (component !== `sp/components/${block}.tsx`) bad(`another page has the same block name ${block}. Rename one page`);
  const dir = posix.join('sp/app', ...parts);
  const md = dir + '/page.md';
  claimRoute(plan, md, file);
  if (!fields.size) bad('add editable copy or an image to this page');
  const { title = fields.get('heading') || words, description, ...head } = metadata;
  if (Object.keys(head).length) {
    const layout = dir + '/(astro)/layout.tsx';
    plan.files.set(layout, `import type { LayoutProps } from "spacepress/app";\nexport const metadata = ${source(head)};\nexport default function Layout({ children }: LayoutProps) { return <>{children}</>; }\n`);
  }
  const output = Object.keys(head).length ? dir + '/(astro)/page.md' : md;
  plan.files.set(component, `import "./astro.css";\n\nexport function ${block}(copy: {\n${[...fields.keys()].map((key) => `  ${key}: string;`).join('\n')}\n}) {\n  return (<>\n    ${markup}\n  </>);\n}\n`);
  const values = [...fields].map(([key, value]) => `${key}="${escape(value)}"`).join(' ');
  plan.files.set(output, `---\ntitle: ${headText(title)}\n${description ? `description: ${headText(description)}\n` : ''}---\n\n<${block} ${values} />\n`);
  plan.origins.set(output, file);
  plan.origins.set(component, file);
  plan.routes.push({ path, file });
  plan.canvas.push({ route: path, file: output, fields: [...fields.keys()] });
}

export function planAstro(plan, canvas) {
  const { project } = plan;
  if (canvas.length) bad('--canvas selects React pages. Static Astro pages are editable automatically');
  plan.canvas = [];
  if (project.dependency('emdash') || project.dependency('@emdash/core')) {
    plan.block('package.json', 'this is an EmDash project. Import its content separately with spacepress-migrate --from emdash content <seed.json> --out <new-dir> and port its theme');
    return;
  }
  for (const file of project.files) {
    try {
      if (/^astro\.config\.[cm]?[jt]s$/.test(file)) { config(plan, file); plan.moved.add(file); }
      else if (file === 'server.js') plan.block(file, 'port the custom npm start server before importing');
      else if (/^src\/(middleware[./]|actions[./]|content\.config\.|content\/config\.)/.test(file)) plan.block(file, 'port request handlers and collections before importing this static site');
      else if (file.startsWith('src/pages/')) {
        if (!file.endsWith('.astro')) bad('port this route to a fixed .astro page before importing');
        page(plan, file);
      }
    } catch (error) {
      if (!(error instanceof ImportError)) throw error;
      plan.block(file, error.message);
    }
  }
  if (!plan.routes.length && !project.files.some((file) => file.startsWith('src/pages/'))) plan.block('src/pages', 'no static Astro pages found');
  // Use only on pages that render an Astro block. The title still supplies
  // document metadata, while the component owns every visible heading.
  plan.files.set('sp/components/astro.css', '.wp-block-post-title { display: none; }\n');
  plan.files.set('sp/app/document.css', '');
  plan.files.set('sp/app/layout.tsx', 'import "./document.css";\nimport type { LayoutProps } from "spacepress/app";\nexport default function Layout({ children }: LayoutProps) { return <>{children}</>; }\n');
}
