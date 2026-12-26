// Static Astro pages become editable WordPress Pages. On-demand pages use
// native SpacePress routes. The Astro project, imports and config never run.
import { createRequire } from 'node:module';
import { posix } from 'node:path';
import { decodeHTML } from 'entities';
import { Code, ImportError, keyOf, parseModule, source, unwrap } from './ast.mjs';
import { checkIcon, stylesheet, svgAsset } from './astro-assets.mjs';
import { astroPageFile, astroPaths, exportedConst } from './astro-paths.mjs';
import { serverPage, serverRoute } from './astro-server.mjs';
import { astroEndpoint } from './astro-endpoint.mjs';
import { markdownPage } from './astro-markdown.mjs';
import { claim } from './claim.mjs';
import { relativeImport, slug } from './project.mjs';

const require = createRequire(import.meta.url);
const bad = (message) => { throw new ImportError(message); };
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

function template(plan, file) {
  const { parse } = require('@astrojs/compiler/sync');
  const input = plan.project.read(file);
  const bytes = Buffer.from(input);
  const { ast, diagnostics } = parse(input);
  const error = diagnostics.find((d) => d.severity === 1);
  if (error) bad(`${file}: ${error.text}`);
  const front = ast.children.find((node) => node.type === 'frontmatter');
  return { ast, bytes, scope: stylesheet(plan, file, ast), statements: parseModule(front?.value ?? '', file + '.ts').body };
}

// Props and slots belong to each component, params to the whole page.
function expand(plan, file, { props = {}, params = {}, slot = [], parents = [], statement, styles, server }, parsed) {
  if (parents.includes(file)) bad(`cyclic Astro import of ${file}`);
  const { ast, bytes, statements, scope } = parsed ?? template(plan, file);
  if (scope) styles.add(scope);
  const fields = (node) => {
    if (node?.type !== 'MemberExpression' || node.computed || node.object.name !== 'Astro') return;
    if (node.property.name === 'props') return props;
    if (node.property.name === 'params') return params;
  };
  const names = new Map();
  const imports = new Map();
  const images = new Map();
  // A request value may be passed to a component or rendered as escaped
  // text. Do not coerce it while planning the import.
  const fixed = (node) => {
    const value = literal(node);
    if (value instanceof Code) bad(`${file}: render each request parameter directly as text, outside calculations or conditions`);
    return value;
  };
  // Every operand must be a string or a number. The general config
  // evaluator can also join arrays and nulls, whose JS coercion differs.
  const literal = (raw) => {
    const node = unwrap(raw);
    if (node?.type === 'StringLiteral' || node?.type === 'NumericLiteral' && Number.isFinite(node.value)) return node.value;
    if (node?.type === 'Identifier' && names.has(node.name)) return names.get(node.name);
    if (node?.type === 'MemberExpression' && !node.computed) {
      const record = fields(node.object);
      if (record && Object.hasOwn(record, node.property.name)) return record[node.property.name];
    }
    if (node?.type === 'TemplateLiteral') return node.quasis.map((part, i) => part.value.cooked + (part.tail ? '' : fixed(node.expressions[i]))).join('');
    if (node?.type === 'ConditionalExpression') return fixed(node.test) ? literal(node.consequent) : literal(node.alternate);
    if (node?.type === 'BinaryExpression' && node.operator === '+') {
      const result = fixed(node.left) + fixed(node.right);
      if (typeof result === 'string' || Number.isFinite(result)) return result;
    }
    if (server) bad(`${file}: port this request expression before importing. On-demand pages can render named Astro.params and literal values as text`);
    bad(`${file}: use a fixed string or number for this Astro expression`);
  };
  const expression = (code) => unwrap(parseModule(`(${code})`, file + '.ts').body[0]?.expression);
  for (const item of statements) {
    if (item === statement || item.type === 'ImportDeclaration' && item.importKind === 'type') continue;
    if (exportedConst(item, 'prerender')?.value === true) continue;
    if (item.type === 'ImportDeclaration' && /^\.{1,2}\/.*\.(astro|svg)$/.test(item.source.value) && item.specifiers.length === 1 && item.specifiers[0].type === 'ImportDefaultSpecifier') {
      const target = posix.join(posix.dirname(file), item.source.value);
      if (!target.startsWith('src/') || !plan.project.has(target)) bad(`${file}: ${item.source.value} must be a component or image file inside src/`);
      if (target.endsWith('.svg')) images.set(item.specifiers[0].local.name, target);
      else imports.set(item.specifiers[0].local.name, target);
    } else if (item.type === 'VariableDeclaration' && item.kind === 'const') {
      for (const { id, init } of item.declarations) {
        if (id.type === 'Identifier') names.set(id.name, literal(init));
        else if (id.type === 'ObjectPattern' && fields(init)) {
          const record = fields(init);
          for (const field of id.properties) {
            const key = keyOf(field);
            if (field.value?.type !== 'Identifier' || key === undefined || !Object.hasOwn(record, key)) bad(`${file}: pass a fixed value for Astro.${init.property.name}.${key ?? '…'}`);
            names.set(field.value.name, record[key]);
          }
        } else bad(`${file}: use a named constant or read named Astro.props or Astro.params fields`);
      }
    } else if (!['TSInterfaceDeclaration', 'TSTypeAliasDeclaration'].includes(item.type)) {
      if (server) bad(`${file}: port this on-demand frontmatter first. The importer cannot translate server logic such as access checks, redirects or data fetching`);
      bad(`${file}: port this frontmatter first. Only local Astro components, types and fixed constants can be imported`);
    }
  }
  plan.moved.add(file);
  const visit = (node) => {
    if (node.name === 'style' && ast.children.includes(node)) return [];
    if (node.type === 'frontmatter' || node.type === 'comment' || node.type === 'doctype') return [];
    if (text(node)) return { type: 'text', value: decodeHTML(node.value) };
    if (node.type === 'expression' && node.children.every(text)) {
      const value = literal(expression(node.children.map((child) => child.value).join('')));
      return value instanceof Code ? { type: 'param', value } : { type: 'text', value: String(value) };
    }
    if (!['component', 'element'].includes(node.type)) bad(`${file}: port this Astro ${node.type} before importing`);
    if (node.name === 'meta' && node.attributes.length === 2 &&
        node.attributes.some((attr) => attr.name === 'name' && attr.kind === 'quoted' && attr.value === 'generator') &&
        node.attributes.some((attr) => attr.name === 'content' && attr.kind === 'expression' && attr.value.trim() === 'Astro.generator')) {
      plan.note(file, 'removed the Astro generator tag because SpacePress now builds this page');
      return [];
    }
    if (node.name === 'svg') checkIcon(node);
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
      else if (kind === 'expression' || kind === 'shorthand') {
        const expr = expression(kind === 'shorthand' ? name : value);
        if (node.name === 'img' && name === 'src' && expr?.type === 'MemberExpression' && !expr.computed && expr.property.name === 'src' && images.has(expr.object.name)) {
          attrs.src = { asset: svgAsset(plan, images.get(expr.object.name)) };
          continue;
        }
        attrs[name] = literal(expr);
        if (node.type !== 'component' && attrs[name] instanceof Code) bad(`${file}: port request-dependent ${name} attributes before importing`);
      } else bad(`${file}: write a fixed value for ${name}`);
      if (node.type !== 'component') attrs[name] = String(attrs[name]);
    }
    const children = node.children.flatMap(visit);
    if (node.type === 'component') {
      const target = imports.get(node.name);
      if (!target) bad(`${file}: import ${node.name} from a local .astro file`);
      return expand(plan, target, { props: attrs, slot: children, parents: [...parents, file], params, styles, server });
    }
    if (node.name === 'slot') {
      if (node.attributes.length || !parents.length) bad(`${file}: only default slots in a component can be imported`);
      return slot.length ? slot : children;
    }
    if (scope && !/^(html|head|body|meta|title|link)$/.test(node.name)) attrs[`data-astro-cid-${scope}`] = '';
    return { type: 'element', name: node.name, attrs, children };
  };
  return ast.children.flatMap(visit);
}

const tags = /^(a|abbr|address|article|aside|b|blockquote|br|caption|cite|code|dd|del|details|div|dl|dt|em|figcaption|figure|footer|h[1-6]|header|hr|i|img|kbd|li|main|mark|nav|ol|p|pre|svg|path|q|s|section|small|span|strong|sub|summary|sup|table|tbody|td|tfoot|th|thead|time|tr|u|ul)$/;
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
    else if (name === 'link' && attrs.rel === 'icon' && attrs.href && Object.keys(attrs).every((key) => ['rel', 'href', 'type', 'sizes'].includes(key))) (metadata.links ??= []).push(attrs);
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
  const parsed = template(plan, file);
  const onDemand = parsed.statements.find((item) => exportedConst(item, 'prerender')?.value === false);
  const routes = onDemand ? [serverRoute(file, onDemand)] : astroPaths(file, parsed.statements);
  for (const route of routes) {
    const styles = new Set();
    const nodes = expand(plan, file, { ...route, styles }, parsed);
    writePage(plan, file, route, document(nodes), styles);
  }
}

function writePage(plan, file, { parts, server }, { body, metadata }, styles) {
  const assets = new Map();
  const path = '/' + parts.join('/');
  if (!body.length) bad('this page has no content');
  const fields = new Map();
  const field = (name, value) => {
    if (server) return `{${source(value)}}`;
    let key = name;
    for (let i = 2; fields.has(key); i++) key = name + i;
    fields.set(key, value);
    return `{copy.${key}}`;
  };
  const render = (node, parent) => {
    if (node.type === 'param') return `{${source(node.value)}}`;
    if (text(node)) {
      const value = node.value.replace(/[ \t\r\n]+/g, ' ');
      if (!value.trim()) return value ? '{" "}' : '';
      const key = /^h\d$/.test(parent) ? 'heading' : parent === 'a' ? 'label' : parent === 'p' ? 'paragraph' : 'text';
      return field(key, value);
    }
    const { name, attrs, children } = node;
    if (name === 'pre' && (children.length !== 1 || !text(children[0]) || /[\t\n\r]| {2}|^ | $/.test(children[0].value))) bad('port whitespace-sensitive preformatted text before importing');
    if (name === 'path' && parent !== 'svg') bad('put SVG paths inside an inline icon');
    if (!tags.test(name)) bad(`port <${name}> before importing this Astro page`);
    const attributes = Object.entries(attrs).map(([key, value]) => {
      if (value.asset) {
        if (!assets.has(value.asset)) assets.set(value.asset, 'image' + assets.size);
        return ` src={${assets.get(value.asset)}}`;
      }
      const entry = name === 'a' && key === 'href' || name === 'img' && ['src', 'alt'].includes(key)
        ? field(key, value) : `{${key === 'style' ? style(value) : source(value)}}`;
      return ` ${key === 'class' ? 'className' : key}=${entry}`;
    }).join('');
    if (['br', 'img', 'hr'].includes(name)) return `<${name}${attributes} />`;
    return `<${name}${attributes}>${children.map((child) => render(child, name)).join('')}</${name}>`;
  };
  const markup = body.map((node) => render(node)).join('');
  const imports = (out) => [
    ...(!server ? ['import "./astro.css";'] : []),
    ...Array.from(styles, (scope) => `import "${relativeImport(out, `sp/components/astro-${scope}.css`)}";`),
    ...Array.from(assets, ([asset, name]) => `import ${name} from ${JSON.stringify(relativeImport(out, asset))};`),
  ].map((line) => line + '\n').join('');
  if (server) return serverPage(plan, file, parts, metadata, markup, imports);
  const words = slug(parts.join('-') || 'home').split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join('');
  const block = `Astro${words}`;
  const component = claim(plan, `sp/components/${block}.tsx`, `${file}:${path}`);
  if (component !== `sp/components/${block}.tsx`) bad(`another page has the same block name ${block}. Rename one page`);
  if (!fields.size) bad('add editable copy or an image to this page');
  const { title = fields.get('heading') || words, description, ...head } = metadata;
  const output = astroPageFile(plan, file, parts, { head });
  plan.files.set(component, `${imports(component)}\nexport function ${block}(copy: {\n${[...fields.keys()].map((key) => `  ${key}: string;`).join('\n')}\n}) {\n  return (<>\n    ${markup}\n  </>);\n}\n`);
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
    plan.block('package.json', 'this is an EmDash project. Import its content separately with spacepress-migrate --from emdash content <seed.json> --out <new-dir> and use spacepress-migrate --from emdash theme for an official Astro template. Set --frontend on the content import to edit marked fields in Space Canvas. Signed previews are read-only');
    return;
  }
  for (const file of project.files) {
    try {
      if (/^astro\.config\.[cm]?[jt]s$/.test(file)) { config(plan, file); plan.moved.add(file); }
      else if (file === 'server.js') plan.block(file, 'port the custom npm start server before importing');
      else if (/^src\/(middleware[./]|actions[./]|(?:app|fetch)\.[cm]?[jt]s$|content\.config\.|content\/config\.)/.test(file)) plan.block(file, 'port request handlers and collections before importing this static site');
      else if (file.startsWith('src/pages/')) {
        if (file.endsWith('.md')) markdownPage(plan, file);
        else if (file.endsWith('.astro')) page(plan, file);
        else if (/\.[jt]s$/.test(file)) astroEndpoint(plan, file);
        else bad('port this route to a fixed .astro page or Markdown before importing');
      }
    } catch (error) {
      if (!(error instanceof ImportError)) throw error;
      plan.block(file, error.message);
    }
  }
  if (!plan.routes.length && !project.files.some((file) => file.startsWith('src/pages/'))) plan.block('src/pages', 'no static Astro pages found');
  // Hide the WordPress title only when the source supplies its own markup
  // or uses the title purely as metadata.
  plan.files.set('sp/components/astro.css', '.wp-block-post-title { display: none; }\n');
  plan.files.set('sp/app/document.css', '');
  plan.files.set('sp/app/layout.tsx', 'import "./document.css";\nimport type { LayoutProps } from "spacepress/app";\nexport default function Layout({ children }: LayoutProps) { return <>{children}</>; }\n');
}
