// Reads a Next.js Pages Router project. Next.js already sends every page component to the browser, so a
// page stays React. Its data loader and API handlers become PHP, and never reach the browser.
import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, posix } from 'node:path';
import { effects, evaluate, isFunction, line, shake, tagName, attribute, unwrap, walk } from './ast.mjs';
import { browserModule, place, renamed } from './client.mjs';
import { API, DATA, PAGES_SHIM, STATIC, apiSource, dataSource, staticList, staticSource } from './pages-shim.mjs';
import { isScript, isStyle, manifestAt, relativeImport, slug } from './project.mjs';
import { styleFile } from './server.mjs';
import { paramsType, tanstackMetadata } from './route.mjs';
import { atLoad, contextKeys, draws, loadEffects, mayMatter, origin, serverScript, through, writeScripts } from './serverjs.mjs';
import { declared, reachable, uses } from './scope.mjs';
import { claim, claimRoute } from './claim.mjs';
import { replacesElements } from './mdx.mjs';


/** Compiles an MDX page that uses components, with the project's own MDX. Returns whether it could. */
function mdxPage(plan, file) {
  const { project } = plan;
  if (!/^(import|export)\s|<[A-Z]/m.test(project.read(file))) return false;
  try {
    const mdx = createRequire(join(project.root, 'package.json'))('@mdx-js/mdx');
    // MDX 1 writes JSX for its own element function, which its React package provides.
    const text = mdx.compileSync ? String(mdx.compileSync(project.read(file), { jsx: true }))
      : `/** @jsxRuntime classic */\n/** @jsx mdx */\nimport React from "react";\nimport { mdx } from "@mdx-js/react";\n${mdx.sync(project.read(file)).replace(/\/\* @jsx mdx \*\//, '')}`;
    project.cache.set(file, project.inspect(file, text));
    return true;
  } catch { return false; }
}

const LOADERS = ['getStaticProps', 'getServerSideProps'];
const serverParts = (program) => [...LOADERS, 'getStaticPaths', 'config'].map((name) => exported(program, name)?.statement).filter(Boolean);
/** The statements of a page that its browser code starts from. */
const browserParts = (program) => { const server = serverParts(program); return program.body.filter((item) => !server.includes(item) && (/^Export/.test(item.type) || effects(program).includes(item))); };
const DRAFTS = /\b(setDraftMode|setPreviewData|clearPreviewData)\b/;
const pascal = (text) => text.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, _sep, char) => char.toUpperCase());

export function planPages(plan, files, markdown) {
  const { project } = plan;
  const routes = new Set(files);
  plan.withoutLoaders = (file, ...rest) => { if (routes.has(file)) withoutLoaders(plan, file, ...rest); };
  /** Every project file a page and _app load, by import. `later` adds what they load once running. */
  plan.browserOf = (file, later) => { const seen = new Set(); const queue = [file, app].filter(Boolean); while (queue.length) { const name = queue.pop(); if (seen.has(name)) continue; seen.add(name); for (const item of project.module(name).imports) if (item.target && isScript(item.target) && !item.typeOnly && (later || !item.dynamic)) queue.push(item.target); } return seen; };
  /** Every project file whose components a page can show, now or once it runs. What only its loader uses stays on the server. */
  plan.shownBy = (page) => {
    const files = new Set();
    let any = false;
    const queue = [page, app].filter(Boolean);
    while (queue.length) {
      const name = queue.pop();
      if (files.has(name)) continue;
      files.add(name);
      const { program, imports, unknown } = project.module(name);
      const live = routes.has(name) ? reachable(program, browserParts(program)) : undefined;
      const runs = (node) => !live || [...live.kept].some((unit) => unit.start <= node.start && unit.end >= node.end);
      if (unknown.some(runs)) any = true;
      for (const item of imports) {
        if (!item.target || !isScript(item.target) || item.typeOnly) continue;
        const names = item.node?.type === 'ImportDeclaration' ? item.node.specifiers : [];
        if (item.dynamic ? runs(item.dynamic) : !live || !names.length || names.some((part) => live.used.has(part.local.name))) queue.push(item.target);
      }
    }
    return { files, any };
  };
  const dir = files[0].startsWith('src/') ? 'src/pages' : 'pages';
  const name = (file) => file.slice(dir.length + 1).replace(/\.\w+$/, '');
  const special = (wanted) => files.find((file) => name(file) === wanted);
  const app = special('_app');
  plan.app = app;
  const layout = document(plan, special('_document'));
  if (app) {
    const { text, program } = project.module(app);
    if (/getServerSideProps/.test(text)) plan.block(app, 'getServerSideProps in _app never ran. Remove it, or move it into the pages');
    Object.assign(layout, headValues(plan, app, program, layout));
    plan.appHead = layout;
  }
  plan.headTags = layout.tags;
  oneRobots(plan, app ?? special('_document'), layout.tags);
  for (const file of files) {
    const route = name(file).replace(/(^|\/)index$/, '');
    if (/^_(app|document|error)$/.test(name(file)) || name(file) === '500') { if (/^(_error|500)$/.test(name(file))) { plan.moved.add(file); plan.note(file, 'left out: SpacePress shows sp/app/error.tsx when a page fails'); } continue; }
    if (/\.(test|spec|stories)$/.test(name(file))) continue;
    plan.current = file;
    if (/%[0-9a-f]{2}/i.test(route) || route.split('/').some((part) => /^[_.(@]/.test(part))) { plan.block(file, 'SpacePress folders can\'t use this name. Rename it'); continue; }
    if (/\.mdoc$/.test(file)) { plan.block(file, 'this Markdoc page has no automatic SpacePress equivalent. Turn it into plain Markdown, or a page in JavaScript'); continue; }
    if (/^api(\/|$)/.test(name(file))) { api(plan, file, route); continue; }
    const custom = /\.mdx?$/.test(file) && replacesElements(plan);
    if (custom) { plan.block(file, custom); continue; }
    if (/\.mdx$/.test(file) && mdxPage(plan, file)) { plan.routes.push({ path: `/${route}`, file }); page(plan, file, route, app, `${posix.join('sp/app', route)}/page.tsx`); continue; }
    if (/\.mdx?$/.test(file)) { plan.routes.push({ path: `/${route}`, file }); markdown(plan, file, posix.join('sp/app', route)); continue; }
    if (name(file) !== '404') plan.routes.push({ path: `/${route}`, file });
    page(plan, file, route, app, name(file) === '404' ? 'sp/app/not-found.tsx' : `${posix.join('sp/app', route)}/page.tsx`);
  }
  plan.current = undefined;
  hiddenLoaders(plan, [app, ...files].filter(Boolean));
  hiddenHeads(plan);
  const styles = markdownApp(plan, app, files.filter((file) => plan.files.has(`${posix.join('sp/app', name(file).replace(/(^|\/)index$/, ''))}/page.md`)));
  if (!plan.files.has('sp/app/layout.tsx')) {
    const values = tanstackMetadata(plan, layout, special('_document') ?? app ?? dir, () => false);
    plan.files.set('sp/app/document.css', '');
    plan.files.set('sp/app/layout.tsx', `import type { ReactNode } from "spacepress/app";\nimport "./document.css";\n${styles}${Object.keys(values).length ? `\nexport const metadata = ${JSON.stringify(values)};\n` : ''}\nexport default function RootLayout({ children }: { children: ReactNode }) {\n  return <>{children}${layout.after ?? ''}</>;\n}\n`);
  }
  writeScripts(plan);
}

/**
 * Next.js calls getInitialProps on whatever a page exports, wherever it was added. So a page's component
 * is followed to the function it is, through each wrapper, and anything that can't be followed is refused.
 */
function hiddenLoaders(plan, entries) {
  const { project } = plan;
  for (const file of plan.browser.keys()) {
    const module = project.module(file);
    walk(module.program, (node, [parent]) => {
      const named = (node.type === 'Identifier' && node.name === 'getInitialProps') || (node.type === 'StringLiteral' && node.value === 'getInitialProps');
      if (named && parent?.type !== 'JSXAttribute') plan.block(`${file}:${line(module.text, node.start)}`, 'getInitialProps runs before the page, in the browser and on the server, and may check who sees it. Turn it into getServerSideProps in each page');
    });
  }
  for (const file of plan.browser.keys()) {
    const { program, text } = project.module(file);
    const mine = declared(program);
    walk(program, (node, [parent]) => {
      const shared = (one) => /^(Function|Object)$/.test(one?.name ?? '') && !mine.has(one.name);
      const all = node.type === 'MemberExpression' && shared(node.object) && node.property.name === 'prototype' && !(parent?.type === 'MemberExpression' && parent.object === node && !parent.computed);
      if (all || (node.type === 'VariableDeclarator' && (shared(node.init) && (node.id.type !== 'ObjectPattern' || node.id.properties.some((item) => item.key?.name === 'prototype'))))) plan.block(`${file}:${line(text, node.start)}`, 'this adds to every function or object, pages included. Add it to the ones that need it');
    });
  }
  for (const file of entries) if (plan.browser.has(file)) {
    const from = origin(project, file, 'default');
    const why = from?.file ? wrapped(plan, from.file, from.local) : from?.spec ? adds(project, from.spec) : 'can\'t tell which component this file exports';
    if (why) plan.block(file, `${why}. A wrapper can check who sees the page before it opens. Export the component itself, and use \`export const access\` for the check`);
  }
}
const nodeOf = (project, file, local) => { const { program } = project.module(file); return local === 'default' ? program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration : declared(program).get(local)?.unit; };

/** Why the component called `local` in `file` might hold a getInitialProps, or undefined when it plainly can't. */
function wrapped(plan, file, local, seen = new Set()) {
  if (seen.has(`${file}#${local}`)) return undefined;
  seen.add(`${file}#${local}`);
  const { project } = plan;
  const { program } = project.module(file);
  const given = handed(plan, file, local) ?? elsewhere(plan, file, local);
  if (given) return given;
  const resolve = (name) => {
    const at = declared(program).get(name);
    if (!at) return `can't tell what ${name} is here`;
    if (!at.specifier) return wrapped(plan, file, name, seen);
    const from = through(project, file, at);
    return from?.spec ? adds(project, from.spec) : from?.file && from.local ? wrapped(plan, from.file, from.local, seen) : `can't tell what ${name} is here`;
  };
  const component = (raw) => {
    const node = unwrap(raw);
    if (!node) return 'can\'t tell which component this file exports';
    if (isFunction(node)) return undefined;
    if (node.type === 'VariableDeclarator') return component(node.init);
    if (/^Export(Named|Default)Declaration$/.test(node.type)) return component(node.declaration);
    if (/^Class/.test(node.type)) {
      for (const item of node.body.body) if (item.type === 'StaticBlock' || (item.static && ((item.computed && unwrap(item.key).type !== 'StringLiteral') || own(item)))) return 'this class changes itself while it is made, or has a static name that isn\'t written out';
      const base = unwrap(node.superClass); return !base || base.type === 'Identifier' ? base && resolve(base.name) : base.type === 'MemberExpression' && base.object.type === 'Identifier' ? resolve(base.object.name) : 'this class extends something the importer can\'t follow';
    }
    if (node.type === 'Identifier') return resolve(node.name);
    if (node.type !== 'CallExpression') return 'can\'t tell which component this file exports';
    // A wrapper: what it is made of, and each component it is given.
    return maker(project, file, node.callee) ?? functionsIn(project, file, node.arguments) ?? node.arguments.map(unwrap).filter((item) => /^(Identifier|CallExpression|Class\w*)$/.test(item.type) || isFunction(item)).map((item) => item.type === 'Identifier' && declared(program).get(item.name) === undefined ? undefined : component(item)).find(Boolean);
  };
  return component(nodeOf(project, file, local));
}
/** Whether a static member uses the class through `this`. */
function own(item) { let found = false; walk(item, (node, [parent, over]) => { if (node.type === 'ThisExpression' && !(parent.type === 'NewExpression' && parent.callee === node) && !(parent.type === 'MemberExpression' && parent.object === node && !parent.computed && !(over.type === 'AssignmentExpression' && over.left === parent))) found = true; }); return found; }
/** What a file does with a component besides drawing and exporting it. Any function it is given to can add to it. */
function handed(plan, file, local, seen = new Set()) {
  if (seen.has(local)) return undefined;
  seen.add(local);
  const { project } = plan;
  for (const { name, node, write, path, type } of uses(project.module(file).program).found) {
    if (name !== local || type || node.type === 'JSXIdentifier') continue;
    if (write) return 'this component is replaced by another after it is made';
    let held = false;
    for (let i = 0, at = node; i < path.length; at = path[i], i++) {
      const parent = path[i];
      if (/^TS|^ParenthesizedExpression$/.test(parent.type)) continue;
      if (/MemberExpression$/.test(parent.type) && parent.object === at) {
        const over = path[i + 1];
        if (held) return 'this component is put in a list or an object, and used from there. Use it by its own name';
        if (/^(prototype|__proto__|constructor)$/.test(parent.property.name ?? parent.property.value ?? '')) return 'this component is changed through its prototype';
        if (parent.computed && parent.property.type !== 'StringLiteral' && over) return 'this component gets a property whose name isn\'t written out';
        break;
      }
      if (/^(ArrayExpression|ObjectExpression|SpreadElement|ConditionalExpression|LogicalExpression|SequenceExpression)$/.test(parent.type) || (parent.type === 'ObjectProperty' && parent.value === at)) { if (!(parent.type === 'ConditionalExpression' && parent.test === at)) held ||= !/^(Cond|Log|Seq)/.test(parent.type); continue; }
      if (parent.type === 'VariableDeclarator' && parent.init === at) {
        if (held || parent.id.type !== 'Identifier') return 'this component is put in a list or an object, and used from there. Use it by its own name';
        const why = handed(plan, file, parent.id.name, seen);
        if (why) return why;
        break;
      }
      if (/^(Optional)?CallExpression$|^NewExpression$/.test(parent.type) && parent.arguments.includes(at)) {
        if (held) return 'this component is put in a list or an object, and used from there. Use it by its own name';
        const { object, property: method } = unwrap(parent.callee);
        if (/^(Object|Reflect)$/.test(object?.name ?? '')) return `this component is changed with ${object.name}.${method.name}()`;
        const why = maker(project, file, parent.callee);
        if (why) return why;
        break;
      }
      if (/^Assignment(Expression|Pattern)$/.test(parent.type) && parent.right === at) return 'this component is given another name. Use it by its own name';
      if (parent.type === 'ReturnStatement' || (parent.type === 'ArrowFunctionExpression' && parent.body === at)) return 'a function gives this component to other code. Use it by its own name';
      if (parent.type === 'TaggedTemplateExpression' || parent.type === 'TemplateLiteral') return 'this component is handed to a template. Use it by its own name';
      if (held) return 'this component is put in a list or an object, and used from there. Use it by its own name';
      break;
    }
  }
  return undefined;
}
/** The same in every other browser file that imports it. */
function elsewhere(plan, file, local) {
  const all = 'this component is used through `import *` or `import()`. Import it by name';
  const { named, whole, late } = users(plan);
  for (const { other, name } of named.get(`${file}#${local}`) ?? []) if (other !== file) { const why = handed(plan, other, name); if (why) return `${why} (in ${other})`; }
  // `import * as all from "./components"; attach(all.Page)`
  const is = (from) => from?.file === file && from.local === local;
  for (const { other, from, found } of whole) if (other !== file && passesOn(plan.project, from, file) && found.some((use) => !(use.parent.type === 'MemberExpression' && !use.parent.computed && !is(origin(plan.project, from, use.parent.property.name))))) return `${all} (in ${other})`;
  for (const { other, target } of late) if (passesOn(plan.project, target, file)) return `${all} (in ${other})`;
  return undefined;
}
/** Every import of each component in the app's browser files: by name, through `import *`, and with `import()`. */
function users(plan) {
  if (plan.users?.size === plan.browser.size) return plan.users;
  const { project } = plan;
  const out = { size: plan.browser.size, named: new Map(), whole: [], late: [] };
  for (const other of plan.browser.keys()) {
    const { program } = project.module(other);
    for (const [name, at] of declared(program)) {
      if (!at.specifier || at.type) continue;
      const from = through(project, other, at);
      if (from?.namespace) { const found = uses(program).found.filter((use) => use.name === name && !use.type && use.node.type !== 'JSXIdentifier'); if (found.length) out.whole.push({ other, from: from.file, found }); }
      else if (from?.file) { const key = `${from.file}#${from.local}`; if (!out.named.has(key)) out.named.set(key, []); out.named.get(key).push({ other, name }); }
    }
    walk(program, (node, over) => {
      const source = node.type === 'ImportExpression' ? node.source : node.type === 'CallExpression' && node.callee.type === 'Import' ? node.arguments[0] : undefined;
      const target = source?.type === 'StringLiteral' && project.resolve(other, source.value);
      if (!target || !isScript(target)) return;
      // `dynamic(() => import("./page"))` and `lazy(() => import("./page").then((m) => m.Page))` only draw it.
      const pick = over[0]?.type === 'MemberExpression' && over[0].property.name === 'then' && over[1]?.type === 'CallExpression' && over[1].callee === over[0] ? unwrap(over[1].arguments[0]) : undefined;
      const plain = !over[0] || !pick ? !pick : isFunction(pick) && pick.params[0]?.type === 'Identifier' && pick.body.type !== 'BlockStatement' && picked(unwrap(pick.body), pick.params[0].name);
      const [fn, call] = over.slice(pick ? 2 : 0);
      if (!(plain && isFunction(fn) && fn.body.type !== 'BlockStatement' && call?.type === 'CallExpression' && /^(dynamic|lazy)$/.test(call.callee.name ?? call.callee.property?.name ?? ''))) out.late.push({ other, target });
    });
  }
  plan.users = out;
  return out;
}
/** `m.Page` or `({ default: m.Page })` */
function picked(node, name) { return node.type === 'ObjectExpression' ? node.properties.every((item) => item.value && picked(unwrap(item.value), name)) : node.type === 'MemberExpression' && !node.computed && node.object.name === name; }
/** Whether a file is `to`, or exports what `to` has. */
function passesOn(project, from, to, seen = new Set()) {
  if (from === to) return true;
  if (seen.has(from)) return false;
  seen.add(from);
  const { program, imports } = project.module(from);
  return program.body.some((node) => /^Export/.test(node.type)) && imports.some((item) => item.target && isScript(item.target) && !item.typeOnly && passesOn(project, item.target, to, seen));
}
/** The same for the function a component is given to, and the functions that one is made from: `compose(withAuth)(Page)`. */
function maker(project, file, raw) {
  let callee = unwrap(raw);
  while (callee.type === 'CallExpression' || /MemberExpression$/.test(callee.type)) {
    if (callee.type === 'CallExpression') { const why = functionsIn(project, file, callee.arguments); if (why) return why; }
    callee = unwrap(callee.type === 'CallExpression' ? callee.callee : callee.object);
  }
  if (isFunction(callee)) return parts(project, file, callee);
  if (callee.type !== 'Identifier') return 'this component is made by a function the importer can\'t follow';
  const at = declared(project.module(file).program).get(callee.name);
  if (!at) return /^(console|String|Boolean)$/.test(callee.name) ? undefined : `can't tell what ${callee.name} is here`;
  const from = at.specifier ? through(project, file, at) : { file, local: callee.name };
  return from?.spec ? adds(project, from.spec) : from?.file && from.local ? parts(project, from.file, from.local) : `can't tell what ${callee.name} is here`;
}
/** The functions among a wrapper's arguments. A component among them is drawn, so what it uses adds nothing here. */
function functionsIn(project, file, args) {
  for (const item of args) {
    const node = unwrap(item.type === 'SpreadElement' ? item.argument : item);
    if (isFunction(node)) { if (!draws(node)) { const why = parts(project, file, node); if (why) return why; } continue; }
    if (/^(ArrayExpression|ObjectExpression)$/.test(node.type)) { const why = functionsIn(project, file, (node.elements ?? node.properties.map((one) => one.value ?? one)).filter(Boolean)); if (why) return why; continue; }
    if (node.type === 'CallExpression') { const why = maker(project, file, node.callee) ?? functionsIn(project, file, node.arguments); if (why) return why; continue; }
    if (node.type !== 'Identifier') continue;
    const at = declared(project.module(file).program).get(node.name);
    if (!at) continue;
    const from = at.specifier ? through(project, file, at) : { file, local: node.name };
    if (from?.spec) { const why = adds(project, from.spec); if (why) return why; continue; }
    if (!from?.file || !from.local) continue;
    const root = nodeOf(project, from.file, from.local);
    const made = unwrap(root?.type === 'VariableDeclarator' ? root.init : root?.declaration ?? root);
    if (!made || /^Class/.test(made.type) || (isFunction(made) && draws(made)) || /Literal$/.test(made.type)) continue;
    const why = parts(project, from.file, from.local);
    if (why) return why;
  }
  return undefined;
}
/** The same for everything a project's own wrapper function uses, in whichever file. `local` is its name, or the function itself. */
function parts(project, file, local, seen = new Set()) {
  const key = typeof local === 'string' ? `${file}#${local}` : local;
  if (seen.has(key)) return undefined;
  seen.add(key);
  const { program } = project.module(file);
  const root = typeof local === 'string' ? nodeOf(project, file, local) : local;
  if (!root) return `can't tell what ${local} is here`;
  let odd;
  const { kept, used } = reachable(program, [root]);
  for (const unit of kept) walk(unit, (node, [parent]) => { if (node.type === 'AssignmentExpression' && node.left.computed && node.left.property.type !== 'StringLiteral' && node.left.property.type !== 'NumericLiteral') odd = 'this wrapper sets a property whose name isn\'t written out'; if (node.type === 'CallExpression' && node.callee.object?.name === 'Object' && /^define/.test(node.callee.property?.name ?? '') && parent) odd = 'this wrapper adds properties with Object.defineProperty()'; });
  if (odd) return odd;
  // `let wrap = plain; wrap = withAuth`, and `hoc.wrap = withAuth`
  for (const { name, write, parent, path } of uses(program).found) {
    if (!(name === local || used.has(name)) || declared(program).get(name)?.specifier) continue;
    const over = path[1];
    if (write || (/MemberExpression$/.test(parent?.type ?? '') && parent.object.name === name && over?.type === 'AssignmentExpression' && over.left === parent && !/^(displayName|propTypes|defaultProps)$/.test(parent.property.name ?? ''))) return `${name} is changed after it is made`;
  }
  for (const name of used) {
    const at = declared(program).get(name);
    if (!at?.specifier) continue;
    const from = through(project, file, at);
    const why = from?.spec ? adds(project, from.spec) : from?.file ? parts(project, from.file, from.local ?? 'default', seen) : undefined;
    if (why && !(from?.file && from.namespace)) return why;
    if (from?.namespace) return `import what this wrapper needs from ${from.file} by name`;
  }
  return undefined;
}
/** The files a loader runs first, itself included. */
function loaderFiles(plan, file, seen = new Set()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const { target } of plan.scripts.get(`php:${file}`)?.imports ?? []) if (target && plan.scripts.has(`php:${target}`)) loaderFiles(plan, target, seen);
  return seen;
}
/** The folder whose node_modules holds a package that code in `from` imports. */
function nearest(from, spec) { const base = spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/'); for (let at = from; at !== dirname(at); at = dirname(at)) if (existsSync(join(at, 'node_modules', base))) return at; return undefined; }
/** Whether any file of a package mentions getInitialProps. The whole package is read. */
const PLAIN = /^(react|react-dom|next)$/;
const known = new Map();
function adds(project, spec) {
  if (spec.startsWith('node:')) return undefined;
  const base = spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/');
  if (PLAIN.test(base)) return undefined;
  const home = join(project.root, 'node_modules', base);
  if (!known.has(home)) {
    let left = 20_000;
    const search = (dir) => { for (const item of readdirSync(dir, { withFileTypes: true })) { if (left-- < 0) throw new Error('too big'); const path = join(dir, item.name); if (item.isDirectory() ? item.name !== 'node_modules' && search(path) : /\.([cm]?[jt]sx?|es\d?|jsm)$/.test(item.name) && !/\.d\.[cm]?ts$/.test(item.name) && looks(readFileSync(path, 'utf8'))) return true; } return false; };
    // A package can pass on another's wrapper as its own.
    const more = new Set();
    const looks = (raw) => { const text = raw.replace(/\\u\{?([0-9a-f]{2,4})\}?|\\x([0-9a-f]{2})/gi, (_, a, b) => String.fromCharCode(parseInt(a ?? b, 16))); for (const [, next] of text.matchAll(/(?:\bfrom\s*|\brequire\(\s*|\bimport\(?\s*)["']([^"'.][^"']*)["']/g)) if (!next.startsWith(`${base}/`)) more.add(next); return /getInitialProps|`get\$\{[^}]*\}(Props|\$\{[^}]*\})`|getInitial\$\{|\}InitialProps`|["'`](getInitial\w{0,4}|(Initial)?Props|get)["'`]\s*[+\],.]+[^;\n]{0,40}Props|["'`]InitialProps["'`]/.test(text); };
    let why;
    known.set(home, undefined);
    try {
      const real = realpathSync(home);
      // `"imports": { "#guard": "other-package" }`
      const inner = (value) => { if (typeof value === 'string') { if (!value.startsWith('.')) more.add(value); } else for (const one of Object.values(value ?? {})) inner(one); };
      inner(manifestAt(real).imports);
      if (search(real)) why = `${base} adds getInitialProps to components it wraps`; else for (const next of more) { const root = nearest(real, next); why ??= root && adds({ root }, next); } } catch { why = `can't read ${base} to see what it adds to a component`; }
    known.set(home, why);
  }
  return known.get(home);
}

/** Whether every page that can show this <Head> or tag has it in the HTML. Another page can show this one's component. */
const inHtml = (plan, file, node) => plan.tagsRead?.has(node) && (file === plan.app || plan.origins.values().every((page) => { if (page === file) return true; const { files, any } = plan.shownBy(page); return !files.has(file) && !any; }));

const CANONICAL = 'this page replaces _app\'s canonical link once its JavaScript runs, so search engines would first see _app\'s. Remove the one in _app';
/** An element's attributes with fixed values. The last one of a name counts. `rest` says that a spread may add others. */
function attributesOf(plan, file, element) {
  const scope = plan.project.scopeAt(file, element);
  const out = { values: {}, unknown: new Set(), rest: false };
  for (const item of element.openingElement.attributes) {
    const value = !item.name ? evaluate(item.argument, scope) : !item.value ? true : item.value.type === 'StringLiteral' ? item.value.value : evaluate(item.value.expression, scope);
    const set = (name, one) => { if (one === undefined) { delete out.values[name]; out.unknown.add(name); } else { out.unknown.delete(name); out.values[name] = one; } };
    if (item.name) set(item.name.name, value);
    else if (value && typeof value === 'object') for (const [name, one] of Object.entries(value)) set(name, one);
    else { out.rest = true; for (const name of Object.keys(out.values)) set(name, undefined); }
  }
  return out;
}
/** Whether an attribute matches, or can't be read. */
const maybe = ({ values, unknown, rest }, name, pattern) => unknown.has(name) || (values[name] === undefined ? rest : pattern.test(String(values[name])));
/** A <meta> that tells one crawler or all of them something. */
const forCrawlers = (plan, file, element) => maybe(attributesOf(plan, file, element), 'name', /robots|bot\b/i);
const TAGS = new Set(['title', 'meta', 'link', 'script', 'style']);
/** A tag in a <Head> takes the place of an earlier one with its key. */
const keyOfTag = (read) => ({ key: read?.values.key, anyKey: !read || read.unknown.has('key') || (read.rest && read.values.key === undefined) });

/** Search engine rules in a component's <Head> would only be added by JavaScript, too late for a crawler. */
function hiddenHeads(plan) {
  for (const file of plan.browser.keys()) {
    const module = plan.project.module(file);
    const local = module.imports.find((item) => item.source.replace(/\.js$/, '') === 'next/head')?.node?.specifiers[0]?.local.name;
    const late = (node) => plan.block(`${file}:${line(module.text, node.start)}`, 'these robots rules would only be added by JavaScript, so search engines could miss them. Write them in a <Head> in the page itself, with fixed values');
    const replaces = (node) => { if (file !== plan.app && plan.appHead?.links.some((item) => item.rel === 'canonical')) plan.block(`${file}:${line(module.text, node.start)}`, CANONICAL); };
    walk(module.program, (node, ancestors) => {
      if (node.type !== 'JSXElement') return;
      // Whichever way it reaches a <Head>: as a child of a component, or under another name for Head. Only tags already in the HTML are known.
      if (!inHtml(plan, file, node)) {
        if (tagName(node) === 'meta' && forCrawlers(plan, file, node)) late(node);
        else if (plan.robotsKeys && TAGS.has(tagName(node))) { const { key, anyKey } = keyOfTag(attributesOf(plan, file, node)); if (anyKey || plan.robotsKeys.has(String(key))) plan.block(`${file}:${line(module.text, node.start)}`, 'this tag can take the place of a robots tag with the same key. Remove the key from the robots tag'); }
        if ((tagName(node) === 'link' && maybe(attributesOf(plan, file, node), 'rel', /canonical/i)) || (/^[A-Z]/.test(tagName(node)) && attribute(node, 'canonical'))) replaces(node);
      }
      const seo = node.openingElement.attributes.some((item) => /^(noindex|nofollow|robotsProps)$/i.test(item.name?.name ?? ''));
      if (seo || (local && tagName(node) === local && !inHtml(plan, file, node) && /robots|noindex/i.test(module.text.slice(node.start, node.end)))) late(node);
    });
  }
  if (plan.lateHead) plan.note([...plan.lateHead][0], `<Head> tags that depend on data are added by JavaScript in ${plan.lateHead.size} file${plan.lateHead.size === 1 ? '' : 's'}. Link previews that don't run it won't see them. Move them to \`metadata\` in the page under sp/app/`);
}

/** Markdown pages compile to PHP, outside _app. Its stylesheets move to the layout. Anything else would be lost. */
function markdownApp(plan, app, pages) {
  if (!app || !pages.length) return '';
  const { program, imports } = plan.project.module(app);
  const fn = unwrap(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration);
  const name = fn?.type === 'Identifier' ? fn.name : undefined;
  const view = name ? unwrap(program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).map((item) => item.id?.name === name ? item.init ?? item : undefined).find(Boolean)) : fn;
  const last = isFunction(view) ? view.body.type === 'BlockStatement' ? view.body.body.length === 1 ? view.body.body[0].argument : undefined : view.body : undefined;
  const plain = unwrap(last)?.type === 'JSXElement' && tagName(unwrap(last)) === 'Component';
  const styles = imports.filter((item) => item.target && isStyle(item.target));
  if (!plain || imports.some((item) => !item.typeOnly && !styles.includes(item) && !/^(next\/app|react)$/.test(item.source))) { plan.block(pages[0], 'this Markdown page is shown inside _app, which SpacePress runs only for React pages. Turn the page into .tsx, or move what _app adds into sp/app/layout.tsx'); return ''; }
  plan.moved.add(app);
  return styles.map((item) => { const path = posix.relative('sp/app', styleFile(plan, item.target)); return `import ${JSON.stringify(path.startsWith('.') ? path : `./${path}`)};\n`; }).join('');
}

/** _document's language, body classes and head tags. It never ran in the browser. */
function document(plan, file) {
  const out = { meta: [], links: [], scripts: [], tags: [] };
  if (!file) return out;
  plan.moved.add(file);
  const module = plan.project.module(file);
  const refuse = (node, reason) => plan.block(`${file}:${line(module.text, node.start)}`, reason);
  const scope = (node) => plan.project.scopeAt(file, node);
  const read = (item) => !item.value ? true : item.value.type === 'StringLiteral' ? item.value.value : evaluate(item.value.expression, scope(item));
  walk(module.program, (node, ancestors) => {
    if (node.type !== 'JSXElement') return;
    const tag = tagName(node);
    if (tag === 'Html' || tag === 'body') {
      for (const item of node.openingElement.attributes) {
        const value = read(item);
        if (item.name?.name === 'lang') { if (typeof value === 'string' && !/^en\b/i.test(value)) plan.note(file, `set the site language to "${value}" in WordPress (Settings → General)`); }
        else if (item.name?.name === 'className' && typeof value === 'string') plan.bodyClasses.push(...value.split(/\s+/).filter(Boolean));
        else if (item.name?.name === 'style' && value && typeof value === 'object') plan.fontCss.add(`${tag === 'Html' ? 'html' : 'body'} { ${Object.entries(value).map(([key, item]) => `${key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}: ${item};`).join(' ')} }`);
        else refuse(item, `<${tag}> can only keep a fixed className, style and lang. WordPress prints this element`);
      }
      return;
    }
    if (['Main', 'NextScript'].includes(tag)) return false;
    if (tag === 'Head') { collect(plan, file, node, out, refuse); return false; }
    if (!ancestors.some((item) => item.type === 'JSXElement' && tagName(item) === 'body')) return;
    // Fixed markup beside the page, such as the element a portal draws into.
    let fixed = !node.children.some((child) => child.type === 'JSXExpressionContainer' && child.expression.type !== 'JSXEmptyExpression') && /^[a-z]/.test(tag) && tag !== 'script';
    walk(node, (part) => { if (part.type === 'JSXSpreadAttribute' || (part.type === 'JSXAttribute' && part.value?.type === 'JSXExpressionContainer')) fixed = false; if (part.type === 'JSXElement' && /^[A-Z]/.test(tagName(part)) && !['Main', 'NextScript'].includes(tagName(part))) fixed = false; });
    if (/<(Main|NextScript)\b/.test(module.text.slice(node.start, node.end))) { if (node.openingElement.attributes.length) refuse(node, 'this element wraps the whole page. Move it into _app'); return; }
    if (fixed) out.after = (out.after ?? '') + module.text.slice(node.start, node.end);
    // It was drawn after the page was decided, so it can't have been a check on who may see it.
    else if (/^[A-Z]/.test(tag) && !node.children.length) plan.note(file, `<${tag}> was left out. It only ran on the server. If you need its script, render it in _app`);
    else refuse(node, 'move this part of _document into _app');
    return false;
  });
  const from = origin(plan.project, file, 'default');
  const base = (at) => { const node = nodeOf(plan.project, at.file, at.local); const value = unwrap(node?.type === 'VariableDeclarator' ? node.init : node?.declaration ?? node); return isFunction(value) || /^Class/.test(value?.type ?? '') ? value : undefined; };
  // The CSS of each one, in the order the document returns them: the last rule wins.
  const drawn = new Map([...(from?.file === file ? drawnStyles(base(from)) : [])].map((node) => [node, undefined]));
  walk(module.program, (node, ancestors) => {
    if (node.type !== 'JSXElement' || tagName(node) !== 'style' || ancestors.some((item) => item.type === 'JSXElement' && tagName(item) === 'Html')) return;
    // Fixed CSS moves to the site's own stylesheet. A page is in #__next here too.
    const given = Object.fromEntries(node.openingElement.attributes.map((item) => [item.name?.name ?? '...', read(item)]));
    const css = given.dangerouslySetInnerHTML?.__html;
    const media = 'media' in given ? given.media : 'all';
    const always = /^\s*(all)?\s*$/i.test(media);
    // Inside @media, an @import does nothing. One from `/` is a file of the site, which the build would look for on disk.
    if (drawn.has(node) && !('...' in given) && !('type' in given && given.type !== 'text/css') && typeof css === 'string' && !/<\/style/i.test(css) && typeof media === 'string' && !/@import\s+(url\(\s*)?["']?\/(?!\/)/i.test(css) && (always || !/[{};]/.test(media) && !/@(import|namespace)\b/i.test(css))) {
      drawn.set(node, always ? css.trim() : `@media ${media.trim()} {\n${css.trim()}\n}`);
      return;
    }
    plan.note(`${file}:${line(module.text, node.start)}`, 'the CSS in this <style> was left out. Put it in a stylesheet that _app imports');
  });
  for (const css of drawn.values()) if (css) plan.fontCss.add(css);
  if (from?.spec ? !STYLES.test(from.spec) : !from?.file || !base(from)) plan.block(file, 'can\'t see what this document does, and it may check the request. Write it as one class or function, with no wrapper');
  else if (from.file && !onlyStyles(plan.project, from.file)) { let loads = false; for (const name of [file, from.file]) walk(plan.project.module(name).program, (node) => { if ((node.type === 'Identifier' && node.name === 'getInitialProps') || (/^Class/.test(node.type) && node.superClass && through2(plan.project, name, node.superClass))) loads = true; }); if (loads) plan.block(file, 'its getInitialProps does more than collect styles, and may check the request. Move that into `export const access` or getServerSideProps, then remove it'); }
  for (const name of new Set([file, from?.file].filter(Boolean))) walk(plan.project.module(name).program, (node) => { if (node.type === 'ThrowStatement') plan.block(`${name}:${line(plan.project.module(name).text, node.start)}`, 'this can stop every page from being shown, and SpacePress would drop it. Move the check into the pages it protects'); });
  const seen = new Set();
  const load = (name) => { if (seen.has(name)) return; seen.add(name); const own = plan.project.module(name); for (const unit of atLoad(own.program)) if (mayMatter(plan.project, name, unit)) plan.block(`${name}:${line(own.text, unit.start)}`, 'this runs when _document loads and may be a check, which SpacePress would drop. Move it into the pages it protects'); for (const item of own.imports) if (item.target && isScript(item.target) && !item.typeOnly) load(item.target); };
  load(file);
  if (from?.file && from.file !== file) plan.block(from.file, 'write this document in pages/_document itself, so its markup can move');
  return out;
}

/** The <style> elements that the document's getInitialProps always returns in `styles`. */
function drawnStyles(view) {
  const found = new Set();
  const own = view?.body?.body?.find?.((item) => /^Class.*Method$/.test(item.type) && item.static && item.key.name === 'getInitialProps');
  let body = own?.body.body ?? [];
  // As styled-components writes it: `try { return … } finally { sheet.seal(); }`.
  if (body.at(-1)?.type === 'TryStatement' && !body.at(-1).handler) body = [...body, ...body.at(-1).block.body];
  const constant = new Map(body.flatMap((item) => item.type === 'VariableDeclaration' && item.kind === 'const' ? item.declarations : []).map((item) => [item.id.name, item.init]));
  const visit = (raw, depth = 0) => {
    const node = unwrap(raw);
    if (!node || depth > 20) return;
    if (node.type === 'JSXElement' && tagName(node) === 'style') found.add(node);
    else if (node.type === 'JSXFragment') for (const child of node.children) visit(child, depth + 1);
    else if (node.type === 'JSXExpressionContainer') visit(node.expression, depth + 1);
    else if (node.type === 'ArrayExpression') for (const item of node.elements) visit(item, depth + 1);
    else if (node.type === 'SpreadElement') visit(node.argument, depth + 1);
    else if (node.type === 'CallExpression' && node.callee.property?.name === 'toArray' && (node.callee.object.name ?? node.callee.object.property?.name) === 'Children') visit(node.arguments[0], depth + 1);
    else if (node.type === 'Identifier') visit(constant.get(node.name), depth + 1);
  };
  // One way out, so nothing decides whether these are drawn.
  let exits = 0;
  if (own) walk(own.body, (node) => { if (node.type === 'ReturnStatement') exits++; return isFunction(node) ? false : undefined; });
  const last = body.at(-1);
  if (exits === 1 && last?.type === 'ReturnStatement' && unwrap(last.argument)?.type === 'ObjectExpression') {
    // What is spread after it could have styles of its own.
    const item = unwrap(last.argument).properties.findLast((one) => one.type === 'SpreadElement' || keyName(one) === 'styles');
    if (item?.type === 'ObjectProperty') visit(item.value);
  }
  return found;
}

/** Whether a class extends one of the project's own, whose loader would come along. */
const through2 = (project, file, superClass) => { const at = superClass.type === 'Identifier' && declared(project.module(file).program).get(superClass.name); return Boolean(at && (at.specifier ? through(project, file, at)?.file : true)); };

const STYLES = /^(react|react-dom(\/server)?|next\/document|styled-components|@emotion\/.+|@mantine\/.+|@chakra-ui\/.+|@compiled\/.+|@stitches\/.+|@expo\/next-adapter.*|react-native(-web)?|react-fela|fela.*|@gympass\/yoga|antd|@ant-design\/.+|jss|react-jss|@mui\/.+|twin\.macro|goober)$/;
/** Whether a file that sets getInitialProps never looks at the request, and calls only style packages. */
function onlyStyles(project, file, seen = new Set()) {
  if (seen.has(file)) return true;
  seen.add(file);
  const { program, imports } = project.module(file);
  let plain = true;
  walk(program, (node, [parent]) => {
    if (node.type === 'ThrowStatement') plain = false;
    const name = node.type === 'Identifier' ? node.name : node.type === 'StringLiteral' && parent?.computed ? node.value : '';
    if (/^(req|res|request|response|cookies?|headers|process|fetch|redirect|query|pathname|asPath)$/.test(name)) plain = false;
  });
  return plain && imports.every((item) => item.typeOnly || !item.source || (item.target ? !isScript(item.target) || onlyStyles(project, item.target, seen) : STYLES.test(item.source)));
}

/** The tags of one <Head> that have fixed values. Returns whether every tag did. */
function collect(plan, file, element, out, refuse) {
  let whole = true;
  for (const child of element.children) {
    if (child.type === 'JSXText' || (child.type === 'JSXExpressionContainer' && child.expression.type === 'JSXEmptyExpression')) continue;
    const tag = child.type === 'JSXElement' ? tagName(child) : '';
    const scope = plan.project.scopeAt(file, child);
    const read = TAGS.has(tag) ? attributesOf(plan, file, child) : undefined;
    const attributes = read?.values ?? {};
    out.tags.push({ ...attributes, ...keyOfTag(read), tag, document: Boolean(refuse) });
    let known = Boolean(read) && !read.rest && !read.unknown.size;
    const parts = known ? child.children.map((part) => part.type === 'JSXText' ? part.value.trim() : part.type === 'JSXExpressionContainer' ? evaluate(part.expression, scope) : undefined) : [];
    if (parts.some((part) => !['string', 'number'].includes(typeof part))) known = false;
    // A rule that hides a page from search engines has to be in the first response, or not at all.
    const source = plan.project.module(file).text.slice(child.start, child.end);
    if (!known && (/robots|noindex/i.test(source) || (tag === 'meta' && forCrawlers(plan, file, child)))) plan.block(file, 'these robots rules depend on the page\'s data, so search engines could miss them. Write them with fixed values');
    if (!known && plan.app && file !== plan.app && (/canonical/.test(source) || (tag === 'link' && maybe(read, 'rel', /canonical/i))) && plan.appHead?.links.some((item) => item.rel === 'canonical')) plan.block(file, CANONICAL);
    if (!known || tag === 'style') { whole = false; refuse?.(child, 'move this tag into a <Head> in _app, with fixed values'); continue; }
    (plan.tagsRead ??= new Set()).add(child);
    if (tag === 'title') out.meta.push({ title: parts.join('') });
    else if (tag === 'meta') out.meta.push(attributes);
    else if (tag === 'link') out.links.push(attributes);
    else if (refuse) { const inline = attributes.dangerouslySetInnerHTML?.__html ?? parts.join(''); out.scripts.push(attributes.src ? { src: attributes.src, async: Boolean(attributes.async) } : { children: inline }); } else whole = false;
  }
  return whole;
}

/**
 * SpacePress prints one robots tag. Next.js prints each that has a key of its own, and only the last without one.
 * _document's come on top. `tags` are in the order they are shown.
 */
function oneRobots(plan, file, tags) {
  const rules = tags.filter((item) => item.tag === 'meta' && (item.name ?? item.property) === 'robots');
  if (!rules.length) return;
  for (const { key } of rules) if (key !== undefined) (plan.robotsKeys ??= new Set()).add(String(key));
  const says = ({ content }) => typeof content === 'string' ? [/noindex|none/i, /nofollow|none/i].map((rule) => rule.test(content)).join() : '';
  const after = (item) => item.document ? [] : tags.slice(tags.indexOf(item) + 1).filter((one) => !one.document);
  const same = (item, one) => one.key !== undefined && String(one.key) === String(item.key);
  const gone = (item) => item.key === undefined ? !item.anyKey && after(item).some((one) => rules.includes(one)) : after(item).some((one) => same(item, one));
  // Whether another tag takes this one's place can't always be told.
  const unsure = (item) => item.anyKey || (item.key !== undefined && after(item).some((one) => one.anyKey));
  const last = rules.at(-1);
  if (rules.some((item) => (unsure(item) || !gone(item)) && says(item) !== says(last)) || unsure(last) || gone(last) || !says(last)) plan.block(file, 'Next.js can print more than one of these robots tags, or leave one out because of its key, and SpacePress prints one. Write a single robots tag, without a key');
}

/** Fixed <Head> tags in a page or in _app, so they are in the HTML and not only added by JavaScript. */
function headValues(plan, file, program, out = { meta: [], links: [], scripts: [], tags: [] }) {
  const local = plan.project.module(file).imports.find((item) => item.source.replace(/\.js$/, '') === 'next/head')?.node?.specifiers[0]?.local.name;
  if (!local) return out;
  // Only what the page's own component always shows. Another component in the file may not be used.
  const view = component(program);
  const sole = view && (view.body.type !== 'BlockStatement' || returns(view) === 1);
  walk(program, (node, ancestors) => {
    if (node.type !== 'JSXElement' || tagName(node) !== local || !ancestors.includes(view) || ancestors.slice(0, ancestors.indexOf(view)).some(isFunction)) return;
    const late = () => { (plan.lateHead ??= new Set()).add(file); out.tags.push({ tag: '', anyKey: true }); return false; };
    if (!sole) return late();
    if (file === plan.app && !comesFirst(program, node, ancestors.slice(0, ancestors.indexOf(view)))) plan.block(`${file}:${line(plan.project.module(file).text, node.start)}`, 'this <Head> may come after the page, and its tags would then replace the page\'s own. Write it straight into the markup, above <Component {...pageProps} />');
    // Anywhere but straight in the markup, the page may not show it: in a condition, or kept in a variable or a prop.
    const around = ancestors.slice(0, ancestors.indexOf(view));
    const sure = around.every((item) => /^(JSX(Element|Fragment|ExpressionContainer)|TS(As|Satisfies|NonNull)Expression|ReturnStatement|BlockStatement)$/.test(item.type));
    // A component may leave out its children too. Only for robots rules is that worth refusing.
    let crawlers = false;
    if (sure && around.some((item) => item.type === 'JSXElement' && !/^([a-z]|(React\.)?Fragment$)/.test(tagName(item)))) walk(node, (item) => { if (item.type === 'JSXElement' && tagName(item) === 'meta' && forCrawlers(plan, file, item)) crawlers = true; });
    if (crawlers) plan.block(file, 'the component around this <Head> may leave it out, and its robots rules with it. Write the <Head> outside that component');
    if (!sure) { if (/robots|noindex/i.test(plan.project.module(file).text.slice(node.start, node.end))) plan.block(file, 'these robots rules only apply sometimes, so search engines could miss them. Write them straight into the page\'s markup, outside any condition'); if (file !== plan.app && /canonical/.test(plan.project.module(file).text.slice(node.start, node.end)) && plan.appHead?.links.some((item) => item.rel === 'canonical')) plan.block(file, CANONICAL); return late(); }
    (plan.tagsRead ??= new Set()).add(node);
    if (!collect(plan, file, node, out)) (plan.lateHead ??= new Set()).add(file);
    return false;
  });
  return out;
}

/** Whether _app surely shows this <Head> before the page: it is in the markup itself, and `Component` is only ever used as an element after it. */
function comesFirst(program, head, ancestors) {
  let sure = !ancestors.some((item) => /^(VariableDeclarator|AssignmentExpression|ObjectProperty|ArrayExpression)$/.test(item.type));
  walk(program, (node, [parent, above]) => {
    if (!/^(JSX)?Identifier$/.test(node.type) || node.name !== 'Component' || /^(TS(?!As|NonNull|Satisfies)|Import)/.test(parent.type)) return;
    if (/^JSX(Opening|Closing)Element$/.test(parent.type)) { if (node.start < head.start) sure = false; return; }
    if (parent.type === 'ObjectProperty' && above?.type === 'ObjectPattern' && parent.value.type === 'Identifier' && parent.value.name === 'Component') return;
    // Component.getLayout and (Component as Page).getLayout
    const member = /^TS/.test(parent.type) ? above : parent;
    if (!/^(Optional)?MemberExpression$/.test(member?.type) || member.property === node) sure = false;
  });
  return sure;
}

/** The function behind a file's default export, through one wrapper such as memo() or observer(). */
function component(program) {
  let node = unwrap(program.body.find((item) => item.type === 'ExportDefaultDeclaration')?.declaration);
  for (let i = 0; i < 4 && node && !isFunction(node); i++) {
    if (node.type === 'CallExpression') node = unwrap(node.arguments[0]);
    else if (node.type === 'Identifier') { const { name } = node; const found = program.body.flatMap((item) => (item.declaration ?? item).declarations ?? [item.declaration ?? item]).find((item) => item.id?.name === name); node = found?.type === 'VariableDeclarator' ? unwrap(found.init) : found; } else return undefined;
  }
  return isFunction(node) ? node : undefined;
}
const returns = (fn) => { let count = 0; walk(fn.body, (node) => { if (isFunction(node)) return false; if (node.type === 'ReturnStatement') count += 1; return undefined; }); return count; };

const exported = (program, wanted) => {
  for (const statement of program.body) {
    if (statement.type !== 'ExportNamedDeclaration' || statement.exportKind === 'type') continue;
    const node = statement.declaration;
    if (node?.id?.name === wanted) return { statement, fn: node };
    const item = node?.declarations?.find((part) => part.id.name === wanted);
    if (item) return { statement, fn: unwrap(item.init) };
    if (statement.specifiers?.some((part) => (part.exported.name ?? part.exported.value) === wanted)) return { statement, fn: undefined };
  }
  return undefined;
};

/** The browser's copy of a page: its component, without the loader or anything only the loader used. */
function withoutLoaders(plan, file, edits, module, dropped) {
  const { program } = module;
  const server = serverParts(program);
  if (!server.length) return;
  for (const statement of server) if ((statement.declaration?.declarations?.length ?? 1) > 1 || (!statement.declaration && statement.specifiers.length > 1)) plan.block(file, 'export one loader per statement, so it can stay out of the browser');
  shake(module, browserParts(program), edits, dropped);
}
function island(plan, file, route, app, id) {
  const out = claim(plan, `sp/components/islands/${slug(id)}.tsx`, `page ${file}`);
  browserModule(plan, file);
  if (app) browserModule(plan, app);
  plan.pagesShim = plan.shim = true;
  plan.files.set(out, `// @ts-nocheck\n/** @jsxImportSource react */\n"use client";\n${app ? `import App from ${JSON.stringify(relativeImport(out, place(plan, app)) + renamed(app, place(plan, app)))};\n` : ''}import Page from ${JSON.stringify(relativeImport(out, place(plan, file)) + renamed(file, place(plan, file)))};\nimport { PageRoot } from ${JSON.stringify(relativeImport(out, PAGES_SHIM))};\n\nexport const islandRuntime = "react";\n\nexport function ${id}({ json }: { json: string }) {\n  return <div id="__next"><PageRoot json={json}${app ? ' app={App}' : ''} page={Page} /></div>;\n}\n`);
  plan.islands.set(`${file}#default#page`, { id, file: out });
  return out;
}

function page(plan, file, route, app, out) {
  const { project } = plan;
  const module = project.module(file);
  const { program, text } = module;
  if (!program.body.some((item) => item.type === 'ExportDefaultDeclaration' || item.specifiers?.some((part) => part.exported?.name === 'default'))) { plan.block(file, 'this page has no default export'); return; }
  claimRoute(plan, out, file);
  const taken = [...plan.islands.values()].map((item) => item.id.toLowerCase());
  const base = `${pascal(route.replace(/\[+(\.\.\.)?|\]+/g, '')) || 'Home'}Page`.replace(/^(\d)/, 'Page$1');
  let id = base;
  for (let n = 2; taken.includes(id.toLowerCase()); n++) id = `${base}${n}`;
  const at = island(plan, file, route, app, id);
  plan.origins.set(out, file);
  const type = paramsType(route);
  const path = `/${route}`;
  const head = headValues(plan, file, program);
  if (head.tags.length) oneRobots(plan, file, [...plan.headTags, ...head.tags]);
  const values = tanstackMetadata(plan, head, file, () => false);
  const metadata = Object.keys(values).length ? `\nexport const metadata = ${JSON.stringify(values)};\n` : '';
  const found = LOADERS.map((name) => [name, origin(project, file, name)]).find(([, at]) => at);
  if ([...uses(program).globals].some((name) => /^(exports|module)$/.test(name))) { plan.block(file, 'this page uses CommonJS exports. Write it with import and export, so its loader can be seen'); return; }
  const kind = found?.[0];
  if (!kind) {
    const json = type === '{}' ? `{${JSON.stringify(JSON.stringify({ pageProps: {}, route: path, params: {} }))}}` : `{JSON.stringify({ pageProps: {}, route: ${JSON.stringify(path)}, params })}`;
    if (type !== '{}') plan.unrendered.add(id);
    plan.files.set(out, `import { ${id} } from ${JSON.stringify(relativeImport(out, at))};\n${metadata}\nexport default function Page(${type === '{}' ? '' : `{ params }: { params: ${type} }`}) {\n  return <${id} json=${json} />;\n}\n`);
    return;
  }
  const [, { file: home, local: name }] = found;
  const held = home && nodeOf(project, home, name);
  const fn = held && unwrap(held.type === 'VariableDeclarator' ? held.id.type === 'Identifier' ? held.init : undefined : held.declaration ?? held);
  if (!isFunction(fn)) { plan.block(file, `write ${kind} as a function. If it checks who may see the page, use \`export const access\` instead`); return; }
  const direct = exported(program, kind)?.statement.declaration;
  if (!direct) { plan.block(file, `write ${kind} in this file, so it can stay out of the browser`); return; }
  if (kind === 'getStaticProps') {
    if (type !== '{}' && !origin(project, file, 'getStaticPaths')) { plan.block(file, 'this page has params and no getStaticPaths'); return; }
    const script = serverScript(plan, file, [kind, ...(type === '{}' ? [] : ['getStaticPaths'])], 'node', { page: true });
    const live = refreshed(plan, file, out, route, id);
    (plan.staticPages ??= []).push({ file, script, out, route: path, component: id, from: relativeImport(out, at), island: at, metadata, live });
    // Until the first build has run the loader, there is nothing to show.
    plan.files.set(out, `import { notFound${live ? ', redirect' : ''} } from "spacepress/app";\nimport { ${id} } from ${JSON.stringify(relativeImport(out, at))};\n${live ? `${live.imports}\n` : ''}${metadata}${live ? `\n${live.kept.replace('BUILT', '0').replace('UNTIL', '-1')}\n` : ''}\nexport default function Page(${live ? '{ kept }: { kept: string | null }' : ''}) {\n  if (1 + 1 === 2) notFound();\n${live ? live.code : ''}  return <${id} json="{}" />;\n}\n`);
    if (live) plan.runs.at(-1).live = live;
    return;
  }
  const keys = contextKeys(fn);
  const known = ['params', 'query', 'preview', 'previewData', 'draftMode', 'locale', 'locales', 'defaultLocale'];
  if (keys?.has('resolvedUrl')) { plan.block(file, `${kind} reads resolvedUrl, and a SpacePress page doesn't get the address with its query. Build it from params and the query values it needs`); return; }
  const other = keys && [...keys].filter((key) => !known.includes(key));
  if (!keys) { plan.block(file, `${kind} passes its whole context on. Pass the values it needs`); return; }
  if (other.length) { plan.block(file, `${kind} reads ${other.join(', ')}. A SpacePress page can't read the raw request or set headers while it loads. If this checks who may see the page, use \`export const access\``); return; }
  const search = keys.has('query') ? queryKeys(fn, [...type.matchAll(/(\w+): /g)].map(([, name]) => name)) : [];
  if (!search) { plan.block(file, 'can\'t tell which query values this reads. Read each one by name, such as query.page'); return; }
  plan.unrendered.add(id);
  (plan.runs ??= []).push({ out, script: file, name: kind });
  plan.files.set(DATA, dataSource);
  serverScript(plan, file, [kind], 'php', { page: true });
  // The page's and _app's files also ran on the server. One that could stop the request stopped this loader.
  // Those the loader imports still run before it.
  const mine = loaderFiles(plan, file);
  const packages = new Set([...mine].flatMap((name) => project.module(name).imports.filter((item) => !item.target && !item.typeOnly).map((item) => `package ${item.source}`)));
  for (const name of plan.browserOf(file)) {
    const own = project.module(name);
    for (const unit of atLoad(own.program)) {
      if (mine.has(name) && (name !== file || plan.scripts.get(`php:${file}`).kept.has(unit))) continue;
      const { stops, touches } = loadEffects(project, name, unit);
      if (stops || [...touches].some((one) => one !== name && (mine.has(one) || packages.has(one)))) plan.block(`${name}:${line(own.text, unit.start)}`, `this runs when the file loads and can stop the request or change what ${kind} in ${file} reads. Move it into ${kind}`);
    }
  }
  const props = [type === '{}' ? '' : 'params', search.length ? 'search' : ''].filter(Boolean);
  const types = [type === '{}' ? '' : `params: ${type}`, search.length ? `search: { ${search.map((key) => `${JSON.stringify(key)}: string | null`).join('; ')} }` : ''].filter(Boolean);
  const query = [type === '{}' ? '' : '...params', ...search.map((key) => `${JSON.stringify(key)}: search[${JSON.stringify(key)}] ?? undefined`)].filter(Boolean);
  plan.files.set(out, `${search.length ? 'import { f } from "spacepress";\n' : ''}import { notFound, redirect } from "spacepress/app";\nimport { ${id} } from ${JSON.stringify(relativeImport(out, at))};\n/*import run*/\nimport { pageData } from ${beside(out, DATA)};\n${search.length ? `\nexport const search = { ${search.map((key) => `${JSON.stringify(key)}: f.text().optional()`).join(', ')} };\n` : ''}${metadata}\nexport default async function Page(${props.length ? `{ ${props.join(', ')} }: { ${types.join('; ')} }` : ''}) {\n  const data = await pageData(run, { params: ${type === '{}' ? '{}' : 'params'}, query: { ${query.join(', ')} }, preview: false, draftMode: false }, ${JSON.stringify(path)}/*load*/);\n${leave('  ')}  return <${id} json={String(data.json)} />;\n}\n`);
}
/** The import path of another written file. */
const beside = (out, target) => { const found = posix.relative(posix.dirname(out), target); return JSON.stringify(found.startsWith('.') ? found : `./${found}`); };
/** Follows a loader's answer that isn't props. */
const leave = (indent) => [`if (data.kind === "notFound") notFound();`, ...[301, 302, 303, 308].map((code) => `if (data.kind === "redirect" && data.status === ${code}) redirect(String(data.to), ${code});`), 'if (data.kind === "redirect") redirect(String(data.to), 307);'].map((text) => `${indent}${text}\n`).join('');

/** Whether the code run before the build names this setting, other than to turn it off. */
function says(plan, file, key) {
  const seen = new Set();
  const data = (value) => Boolean(value) && typeof value === 'object' && Object.entries(value).some(([name, one]) => (name === key && one !== false) || data(one));
  const look = (name) => {
    if (/\.json$/.test(name)) return data(plan.project.json(name));
    const entry = plan.scripts.get(`node:${name}`);
    if (!entry || seen.has(name)) return false;
    seen.add(name);
    let found = false;
    for (const unit of entry.kept) walk(unit, (node) => { if (node.type === 'ObjectProperty' && keyName(node) === key && node.value.type === 'BooleanLiteral' && !node.value.value) return false; if ((node.type === 'Identifier' && node.name === key) || (node.type === 'StringLiteral' && node.value === key)) found = true; return undefined; });
    return found || entry.imports.some(({ target }) => target && look(target));
  };
  return look(file);
}

/**
 * `revalidate` and `fallback` load data after the build. The loader then also compiles to PHP, and the page
 * exports `kept`, from which SpacePress gets a newer answer than the build's. Undefined when the page needs neither, or when
 * PHP can't run its loader (`plan.still`), so it stays as at the last build.
 */
function refreshed(plan, file, out, route, id) {
  const fallback = /\[/.test(route) && says(plan, file, 'fallback');
  if (plan.exported || !(fallback || says(plan, file, 'revalidate'))) return undefined;
  // WordPress shows this page at other addresses, so there is none to load it for.
  if (out === 'sp/app/not-found.tsx') { plan.still.set(file, 'it is the page for missing addresses'); return undefined; }
  if (plan.still.has(file)) return undefined;
  plan.live.add(file);
  plan.files.set(DATA, dataSource);
  serverScript(plan, file, ['getStaticProps'], 'php', { page: true });
  const params = /\[/.test(route);
  const given = params ? `{ params }: { params: { ${[...route.matchAll(/\[+(\.\.\.)?([^\]]+)\]+/g)].map(([, rest, name]) => `${JSON.stringify(name)}: string${rest ? '[]' : ''}`).join('; ')} } }` : '';
  const live = {
    imports: `/*import run*/\nimport { pageData } from ${beside(out, DATA)};`,
    // SpacePress runs these before the page, with the address's params and nothing else.
    kept: `export const kept = {\n  built: BUILT,\n  until: (${given}) => UNTIL,\n  load: async (${given}) => String(JSON.stringify(await pageData(run, { params: ${params ? 'params' : '{}'}, preview: false, draftMode: false }, ${JSON.stringify(`/${route}`)}/*load*/))),\n};`,
    code: `  if (kept) {\n    const data = JSON.parse(kept) as { kind: string; json: string; to: string; status: number };\n${leave('    ')}    return <${id} json={data.json} />;\n  }\n`,
  };
  (plan.runs ??= []).push({ out, script: file, name: 'getStaticProps' });
  return live;
}
/** The pages that load data after the build and use this source file, or a package that holds it, to do it. */
export function loadersIn(plan, file = '') {
  const inside = /.*node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(file)?.[1];
  const packages = (page) => [...loaderFiles(plan, page)].flatMap((name) => plan.scripts.get(`php:${name}`)?.imports ?? []).filter((item) => !item.target).map((item) => item.source);
  if (!inside) return [...plan.live].filter((page) => loaderFiles(plan, page).has(file));
  const direct = [...plan.live].filter((page) => packages(page).some((spec) => spec === inside || spec.startsWith(`${inside}/`)));
  // Another package brought it in.
  return direct.length ? direct : [...plan.live].filter((page) => packages(page).length);
}

/** Query names a loader reads, or undefined when they can't all be named. */
function queryKeys(fn, params) {
  const keys = new Set();
  let sure = true;
  const pattern = (node) => { for (const item of node.properties ?? []) if (item.type === 'ObjectProperty' && keyName(item)) keys.add(keyName(item)); else sure = false; };
  const [param] = fn.params;
  const aliases = new Set();
  if (param?.type === 'Identifier') walk(fn.body, (node) => {
    if (node.type !== 'VariableDeclarator' || node.id.type !== 'ObjectPattern' || node.init?.name !== param.name) return;
    const item = node.id.properties.find((one) => keyName(one) === 'query');
    if (item?.value.type === 'Identifier') aliases.add(item.value.name); else if (item) pattern(item.value);
  });
  const inline = param?.type === 'ObjectPattern' ? param.properties.find((item) => keyName(item) === 'query') : undefined;
  if (inline?.value.type === 'ObjectPattern') pattern(inline.value);
  if (inline?.value.type === 'Identifier') aliases.add(inline.value.name);
  walk(fn.body, (node, [parent]) => {
    const hit = (node.type === 'Identifier' && aliases.has(node.name) && !(/MemberExpression$/.test(parent?.type ?? '') && parent.property === node) && parent?.type !== 'ObjectProperty') || (!inline && /MemberExpression$/.test(node.type) && node.property.name === 'query' && node.object.name === param?.name);
    if (!hit) return;
    if (/MemberExpression$/.test(parent?.type ?? '') && parent.object === node && (!parent.computed || parent.property.type === 'StringLiteral')) keys.add(parent.property.name ?? parent.property.value);
    else if (parent?.type === 'VariableDeclarator' && parent.id.type === 'ObjectPattern') pattern(parent.id);
    else sure = false;
  });
  return sure ? [...keys].filter((key) => !params.includes(key)) : undefined;
}
const keyName = (item) => item.computed ? undefined : item.key?.name ?? item.key?.value;

function api(plan, file, route) {
  const { program, text } = plan.project.module(file);
  if (DRAFTS.test(text)) {
    plan.moved.add(file);
    plan.note(file, 'left out: SpacePress has no draft mode cookie. Visitors see published content only. Preview drafts in WordPress or your content system');
    return;
  }
  const config = exported(program, 'config');
  if (config && /bodyParser|externalResolver/.test(text.slice(config.statement.start, config.statement.end))) { plan.block(file, 'this handler reads the raw request stream. Rewrite it as a SpacePress route, which gets the body as text'); return; }
  if (/\b(new Response|Response\.json|NextResponse)\b/.test(text)) { plan.block(file, 'this handler returns a Response, as edge handlers do. Move it to app/, as a route.ts file, first'); return; }
  if (/set-cookie/i.test(text) && /setHeader\(\s*["']set-cookie["']\s*,\s*\[/i.test(text)) { plan.block(file, 'a SpacePress route sends one Set-Cookie header. Set one cookie per answer'); return; }
  if (/\bOPTIONS\b|access-control-allow/i.test(text)) plan.note(file, 'SpacePress routes don\'t answer OPTIONS, so other sites\' browsers can\'t make requests that need a preflight');
  const out = `${posix.join('sp/app', route)}/route.ts`;
  claimRoute(plan, out, file);
  plan.origins.set(out, file);
  serverScript(plan, file, ['default']);
  // Node's request holds much more than the converted one. A check on a missing part would quietly pass.
  const at = origin(plan.project, file, 'default');
  const fn = at?.file ? unwrap(((node) => node?.type === 'VariableDeclarator' ? node.init : node?.declaration ?? node)(nodeOf(plan.project, at.file, at.local))) : undefined;
  for (const name of loaderFiles(plan, file)) { const own = plan.project.module(name); walk(own.program, (node, [parent]) => { const key = /MemberExpression$/.test(node.type) ? node.property : node.type === 'ObjectProperty' && parent?.type === 'ObjectPattern' ? node.key : undefined; let on = node.type === 'MemberExpression' && node.object; while (/MemberExpression$/.test(on?.type ?? '')) on = on.object; if (key && !declared(own.program).get(on?.name)?.specifier && /^(socket|connection|remoteAddress|rawHeaders|rawTrailers|trailers|httpVersion\w*|aborted|complete|preview|previewData|draftMode)$/.test(key.name ?? key.value ?? '')) plan.block(`${name}:${line(own.text, node.start)}`, `a SpacePress route has no ${key.name ?? key.value} on its request. If this is a check, use a request header your host sets`); }); }
  if (isFunction(fn) && fn.params[0]) { const read = contextKeys({ params: [fn.params[0]], body: fn.body }); const other = read && [...read].filter((key) => !['method', 'headers', 'url', 'query', 'body', 'cookies'].includes(key)); if (other?.length) plan.block(file, `this handler reads ${other.map((key) => `req.${key}`).join(', ')}, which a SpacePress route doesn't have`); }
  (plan.runs ??= []).push({ out, script: file, name: 'default' });
  plan.files.set(API, apiSource);
  const local = (target) => { const found = posix.relative(posix.dirname(out), target); return JSON.stringify(found.startsWith('.') ? found : `./${found}`); };
  plan.files.set(out, `import type { RouteRequest } from "spacepress/app";\n/*import run*/\nimport { answer } from ${local(API)};\n\nexport const access = "anyone";\n\nasync function reply(request: RouteRequest) {\n  const made = JSON.parse(String(await answer(run, request, ${JSON.stringify([...route.matchAll(/\[\.\.\.([^\]]+)\]/g)].map(([, name]) => name))}/*load*/))) as { status: number; headers: Record<string, string>; body: string };\n  return new Response(made.status === 204 || made.status === 304 ? null : made.body, { status: made.status, headers: made.headers });\n}\n${['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((method) => `export async function ${method}(request: RouteRequest) { return await reply(request); }\n`).join('')}`);
}

/** Lists the pages data/build.mjs loads. After redirects and rewrites, which change what is at an address. */
export function writeStatic(plan) {
  if (!plan.staticPages?.length) return;
  plan.files.set(STATIC, staticSource);
  plan.files.set('data/pages.mjs', staticList(plan.staticPages));
  const count = plan.staticPages.length;
  plan.note(STATIC, `runs getStaticProps for ${count} page${count === 1 ? '' : 's'} before each build, so ${count === 1 ? 'it is' : 'they are'} in the HTML`);
  const shown = new Set(plan.staticPages.map((item) => item.file));
  for (const file of plan.live) if (shown.has(file)) plan.note(file, 'its getStaticProps also runs in PHP on the site, for `revalidate` and for addresses getStaticPaths doesn\'t list. WordPress keeps each answer. The first visit after the window still gets the saved page and schedules one refresh of that page with WP-Cron, so a page nobody visits is never refreshed. Set the environment variables it reads on the site too. A page whose data has changed since the build appears once its JavaScript runs, until the next build');
  for (const [file, why] of plan.still) if (shown.has(file)) plan.note(file, `its data stays as it was at the last build. \`revalidate\` doesn't refresh it, and an address getStaticPaths doesn't list answers 404. PHP can't run its getStaticProps: ${why}`);
}
