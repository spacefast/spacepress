// A server file of the app's own that only starts Next.js and hands it every request. WordPress takes its
// place. Like simple.mjs, this knows a short list of forms, and everything else counts as doing more.
import { isFunction, keyOf, unwrap, walk } from './ast.mjs';
import { isType } from './scope.mjs';

/** What such a file may use from Node and Firebase. */
const LIBRARY = { http: ['createServer'], https: ['createServer'], http2: ['createServer', 'createSecureServer'], url: ['parse'], path: ['join', 'resolve'], fs: ['readFileSync'], 'firebase-functions': ['https'] };
/** Options that change nothing a visitor could notice. Others, such as `requestCert`, decide who gets in. */
const OPTIONS = { next: ['dev', 'dir', 'hostname', 'port', 'quiet', 'turbo', 'turbopack', 'conf'], conf: ['distDir'], server: ['key', 'cert', 'allowHTTP1'] };
const named = (node) => !node.computed && node.property.type === 'Identifier' ? node.property.name : undefined;
const required = (node) => node?.type === 'CallExpression' && node.callee.name === 'require' && node.arguments.length === 1 && node.arguments[0].type === 'StringLiteral' ? node.arguments[0].value : undefined;

/** Whether `program` does nothing but start Next.js and pass each request on as it came. */
export function onlyStarts(program) {
  let passes = false;
  const inits = new Map();
  const module = (spec) => { const name = spec.replace(/^node:/, ''); return name === 'next' ? 'next' : Object.hasOwn(LIBRARY, name) ? `library ${name}` : /^\.\/(src\/)?next\.config(\.\w+)?$/.test(name) ? 'value' : undefined; };
  /** What a member of something is, or undefined when this file may not use it. */
  const member = (on, name) => {
    if (on === 'value') return name && 'value';
    if (on === 'next') return name === 'default' ? 'next' : undefined;
    if (on === 'library firebase-functions') return name === 'https' ? 'firebase' : undefined;
    return on?.startsWith('library ') && LIBRARY[on.slice(8)].includes(name) ? `call ${name}` : undefined;
  };
  const options = (node, allowed, names) => node.type === 'ObjectExpression' && node.properties.every((item) => item.type === 'ObjectProperty' && allowed.includes(keyOf(item)) && (keyOf(item) === 'conf' ? options(unwrap(item.value), OPTIONS.conf, names) : keyOf(item) === 'dir' ? here(unwrap(item.value)) : kind(item.value, names) === 'value'));
  /** Next.js's own folder. Another one would be another app. */
  const here = (node) => node.name === '__dirname' || (node.type === 'StringLiteral' && /^\.?\/?$/.test(node.value));
  const values = (list, names) => list.every((item) => kind(item, names) === 'value');
  /** `(req, res) => handle(req, res)`, with the parsed address when it is passed on. */
  const listener = (raw, names) => {
    const fn = unwrap(raw);
    if (!fn) return false;
    if (kind(fn, names) === 'handle') return passes = true;
    if (!isFunction(fn) || fn.generator || fn.params.length !== 2 || fn.params.some((item) => item.type !== 'Identifier')) return false;
    const [req, res] = fn.params.map((item) => item.name);
    const inner = new Map([...names, [req, 'request'], [res, 'response']]);
    const hands = (node) => {
      const call = node?.type === 'AwaitExpression' ? unwrap(node.argument) : node;
      if (call?.type !== 'CallExpression') return false;
      // `app.prepare().then(() => handle(req, res))`
      if (call.callee.type === 'MemberExpression' && named(call.callee) === 'then' && kind(call.callee.object, inner) === 'ready' && call.arguments.length === 1) { const next = call.arguments[0]; return isFunction(next) && !next.params.length && hands(sole(next)); }
      const [first, second, third, ...more] = call.arguments.map(unwrap);
      return kind(call.callee, inner) === 'handle' && first?.name === req && second?.name === res && (!third || inner.get(third.name) === 'address') && !more.length;
    };
    if (fn.body.type !== 'BlockStatement') return hands(unwrap(fn.body)) && (passes = true);
    return fn.body.body.every((item, i, all) => {
      if (i === all.length - 1) return hands(unwrap(item.type === 'ReturnStatement' ? item.argument : item.type === 'ExpressionStatement' ? item.expression : undefined)) && (passes = true);
      const [one, more] = item.type === 'VariableDeclaration' && item.kind === 'const' ? item.declarations : [];
      const init = unwrap(one?.init);
      if (more || one?.id.type !== 'Identifier' || inner.has(one.id.name) || init?.type !== 'CallExpression' || kind(init.callee, inner) !== 'call parse') return false;
      const [address, query, extra] = init.arguments;
      if (extra || address?.type !== 'MemberExpression' || address.object.name !== req || named(address) !== 'url' || query?.value !== true) return false;
      inner.set(one.id.name, 'address');
      return true;
    });
  };
  const sole = (fn) => unwrap(fn.body.type !== 'BlockStatement' ? fn.body : fn.body.body.length !== 1 ? undefined : fn.body.body[0].argument ?? fn.body.body[0].expression);
  const logs = (node, names) => node?.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.object.name === 'console' && !names.has('console') && values(node.arguments, names);
  /** `(err) => console.error(err)` or `() => console.log("ready")` */
  const says = (fn, names) => isFunction(fn) && fn.params.every((item) => item.type === 'Identifier') && logs(sole(fn), new Map([...names, ...fn.params.map((item) => [item.name, 'value'])]));

  function kind(raw, names) {
    const node = unwrap(raw);
    if (!node) return undefined;
    const all = (...list) => values(list, names) ? 'value' : undefined;
    switch (node.type) {
      case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': case 'NullLiteral': return 'value';
      case 'Identifier': return names.get(node.name) ?? (/^(undefined|__dirname)$/.test(node.name) ? 'value' : undefined);
      case 'TemplateLiteral': return all(...node.expressions);
      case 'LogicalExpression': case 'BinaryExpression': return all(node.left, node.right);
      case 'ConditionalExpression': return all(node.test, node.consequent, node.alternate);
      case 'UnaryExpression': return node.operator === 'delete' ? undefined : all(node.argument);
      case 'MemberExpression': return node.object.type === 'MemberExpression' && node.object.object.name === 'process' && !names.has('process') && named(node.object) === 'env' ? named(node) && 'value' : member(kind(node.object, names), named(node));
      case 'CallExpression': break;
      default: return undefined;
    }
    if (required(node)) return module(required(node));
    const { callee, arguments: args } = node;
    if (/^(parseInt|Number|String)$/.test(callee.name) && !names.has(callee.name)) return all(...args);
    const called = kind(callee, names);
    if (called === 'next') return !args.length || (args.length === 1 && options(unwrap(args[0]), OPTIONS.next, names)) ? 'app' : undefined;
    if (/^call (parse|join|resolve|readFileSync)$/.test(called)) return all(...args);
    if (/^call create(Secure)?Server$/.test(called)) {
      const given = args.length && unwrap(args[0]).type === 'ObjectExpression' ? args[0] : undefined;
      const [fn, more] = given ? args.slice(1) : args;
      return !more && (!given || options(unwrap(given), OPTIONS.server, names)) && (!fn || listener(fn, names)) ? 'server' : undefined;
    }
    if (callee.type !== 'MemberExpression') return undefined;
    const [on, name] = [kind(callee.object, names), named(callee)];
    if (on === 'app') return args.length ? undefined : name === 'getRequestHandler' ? 'handle' : name === 'prepare' ? 'ready' : undefined;
    if (on === 'firebase') return name === 'onRequest' && args.length === 1 && listener(args[0], names) ? 'function' : undefined;
    if (on === 'ready' && name === 'then') { const [fn, more] = args; return !more && isFunction(fn) && !fn.params.length && fn.body.type === 'BlockStatement' && statements(fn.body.body, new Map(names)) ? 'started' : undefined; }
    if (on === 'server' && name === 'on') return args.length === 2 && ((args[0].value === 'request' && listener(args[1], names)) || (args[0].value === 'error' && says(args[1], names))) ? 'server' : undefined;
    // A second address, such as "127.0.0.1", would keep visitors out, and so would a socket file.
    if (on === 'server' && name === 'listen') { const [port, fn, more] = args; return !more && port && numeric(port) && kind(port, names) === 'value' && (!fn || says(fn, names)) ? 'server' : undefined; }
    return undefined;
  }
  /** Whether a port can't be fixed text that isn't a number. */
  function numeric(raw) {
    let sure = true;
    walk(raw, (node) => {
      if (node.type === 'StringLiteral' && !/^\d*$/.test(node.value)) sure = false;
      if (node.type === 'Identifier' && inits.has(node.name) && !numeric(inits.get(node.name))) sure = false;
    });
    return sure;
  }
  function statements(list, names) {
    return list.every((item) => {
      if (isType(item) || item.type === 'EmptyStatement') return true;
      if (item.type === 'ImportDeclaration') return item.specifiers.length > 0 && item.specifiers.every((part) => { const from = module(item.source.value); const found = part.type === 'ImportSpecifier' ? member(from, part.imported.name) : from; if (found) names.set(part.local.name, found); return Boolean(found); });
      if (item.type === 'VariableDeclaration') return item.kind === 'const' && item.declarations.every(({ id, init }) => {
        const found = kind(init, names);
        if (found === 'value' && id.type === 'Identifier') inits.set(id.name, init);
        const parts = id.type === 'ObjectPattern' ? id.properties.map((part) => [part.value, part.type === 'ObjectProperty' && member(found, keyOf(part))]) : [[id, found]];
        return parts.every(([part, is]) => { if (!is || part?.type !== 'Identifier' || names.has(part.name)) return false; names.set(part.name, is); return true; });
      });
      if (item.type !== 'ExpressionStatement') return false;
      const node = unwrap(item.expression);
      // `exports.app = https.onRequest(…)`
      if (node.type === 'AssignmentExpression') return node.operator === '=' && node.left.type === 'MemberExpression' && node.left.object.name === 'exports' && kind(node.right, names) === 'function';
      return logs(node, names) || /^(server|started)$/.test(kind(node, names) ?? '');
    });
  }
  return statements(program.body, new Map()) && passes;
}

/** Whether a firebase.json only sends every address to one function. Its `headers` and `redirects` would be lost. */
export function onlyForwards({ hosting, functions, ...rest }) {
  const own = (value, keys) => value === undefined || (value !== null && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).every((key) => keys.includes(key)));
  const [rule, more] = Array.isArray(hosting?.rewrites) ? hosting.rewrites : [];
  return !Object.keys(rest).length && own(hosting, ['public', 'ignore', 'rewrites']) && own(functions, ['source', 'predeploy', 'runtime'])
    // Firebase kept the files in `ignore` off the site.
    && [hosting?.ignore ?? []].flat().every((path) => ['firebase.json', '**/.*', '**/node_modules/**'].includes(path))
    && hosting?.public === 'public' && !more && rule?.source === '**' && typeof rule.function === 'string' && Object.keys(rule).length === 2;
}
