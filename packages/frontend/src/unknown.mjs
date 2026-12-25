// Draws a component when some of its props are known only per request. Each of those is one value, `Unknown`, that
// stands for anything. The project's code is changed so that whatever it makes of `Unknown` is `Unknown` too, and an
// element with it in an attribute, or in its place, is left out with all it holds. What remains is the same whatever
// the props turn out to be. Code this can't follow stops its whole component.
import { transformWithOxc } from 'vite';

const HELPER = Symbol.for('spacepress.unknown');
/** In a JSON text, stands for a value that isn't known. */
export const MARK = '\u0000sp-unknown';

class Stop extends Error {}
/** Each `Stop` that no component of the project was left out for. Code in between may have caught it and gone on. */
const open = new Set();
const stop = () => { const error = new Stop('it depends on data known only per request'); open.add(error); throw error; };
export const Unknown = new Proxy(function unknown() {}, {
  get: (_target, name) => typeof name === 'symbol' ? stop() : Unknown,
  ...Object.fromEntries(['set', 'has', 'ownKeys', 'getPrototypeOf', 'setPrototypeOf', 'getOwnPropertyDescriptor', 'defineProperty', 'deleteProperty', 'apply', 'construct'].map((name) => [name, stop])),
});

const plain = (value) => { const proto = Object.getPrototypeOf(value); return Array.isArray(value) || proto === null || proto === Object.prototype; };
/** Whether `value` is or holds `Unknown`. One too large to look through counts as if it did. */
function holds(value) {
  const seen = new Set([value]);
  for (const item of seen) {
    if (item === Unknown || seen.size > 5000) return true;
    if (item && typeof item === 'object') for (const one of Object.values(item)) if (one === Unknown || (one && typeof one === 'object')) seen.add(one);
  }
  return false;
}

// Built-in functions that only read what they are given.
const READS = new Set([String, Number, Boolean, BigInt, parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, encodeURI, decodeURI, JSON.stringify, JSON.parse, Object.keys, Object.values, Object.entries, Object.fromEntries, Object.hasOwn, Array.isArray, Array.from, Date.parse, ...Object.getOwnPropertyNames(Math).map((name) => Math[name])]);
/** Methods of built-in values that change nothing. */
const METHODS = new Set(['at', 'charAt', 'concat', 'endsWith', 'entries', 'every', 'filter', 'find', 'findIndex', 'findLast', 'flat', 'flatMap', 'format', 'get', 'getTime', 'has', 'hasOwnProperty', 'includes', 'indexOf', 'join', 'keys', 'lastIndexOf', 'localeCompare', 'map', 'match', 'normalize', 'padEnd', 'padStart', 'reduce', 'repeat', 'replace', 'replaceAll', 'slice', 'some', 'split', 'startsWith', 'substring', 'toFixed', 'toISOString', 'toLocaleDateString', 'toLocaleLowerCase', 'toLocaleString', 'toLocaleTimeString', 'toLocaleUpperCase', 'toLowerCase', 'toString', 'toUpperCase', 'trim', 'trimEnd', 'trimStart', 'values']);
/** Array methods that pass each item on as it is, or only move it. */
const MOVES = new Set(['forEach', 'map', 'push', 'reverse', 'slice', 'unshift']);
/** React's functions that only keep what they are given. */
const KEEPS = ['createContext', 'use', 'useCallback', 'useContext', 'useDebugValue', 'useDeferredValue', 'useEffect', 'useImperativeHandle', 'useInsertionEffect', 'useLayoutEffect', 'useMemo', 'useReducer', 'useRef', 'useState', 'useSyncExternalStore'];

/** Packages that join class names, and do nothing else. */
const NAMES = /^(classnames|clsx|tailwind-merge)$/;
/** The package an import names, also behind the name that `commonjsPackages` gives its file. */
const joins = (source) => NAMES.test((/^spacepress:commonjs:.*\/node_modules\/(.*)$/.exec(source)?.[1] ?? source).split('/')[0]);

const followed = new WeakMap();
/** Whether a function's own code was changed below, so it can be given `Unknown`. */
function follows(fn) {
  if (!followed.has(fn)) followed.set(fn, Function.prototype.toString.call(fn).includes('$sp'));
  return followed.get(fn);
}
/** The contexts that the project's own code made. */
const contexts = new WeakSet();
function component(type) {
  if (typeof type === 'function') return follows(type);
  if (!type || typeof type !== 'object') return typeof type === 'symbol';
  // A package that made a context reads it too.
  return type.type ? component(type.type) : type.render ? component(type.render) : contexts.has(type._context ?? type);
}

/** Puts what the changed code calls in place. `lost` says whether code may have caught a `Stop` and gone on. */
export function helpers(React, runtime) {
  const makers = new Set([React.createElement, runtime.jsx, runtime.jsxs]);
  /** The component whose code runs now, and the one that made each ref which a function it passes on changes. */
  let now;
  /** The components left out whole. */
  let left = new Set();
  let dropped = new Set();
  const watched = new WeakMap();
  /** What the packages in `NAMES` export. */
  const names = new Set();
  const keeps = new Set(KEEPS.map((name) => React[name]));
  /** The props of elements React hasn't drawn yet. A component called with others was called by the app's own code. */
  const owned = new WeakSet();
  const byReact = (made) => { if (typeof made?.type === 'function') owned.add(made.props); return made; };
  /** A function of the project that other code calls: that code would take `Unknown` for a real value. */
  const guarded = (value) => {
    if (typeof value === 'function' && value !== Unknown && follows(value) && !value.prototype?.isReactComponent) {
      return Object.assign(function (...args) { const out = value.apply(this, args); return holds(out) ? stop() : out; }, value);
    }
    if (!value || typeof value !== 'object' || !plain(value) || value.$$typeof || !Object.values(value).some((one) => typeof one === 'function')) return value;
    return Array.isArray(value) ? value.map(guarded) : Object.fromEntries(Object.entries(value).map(([name, one]) => [name, guarded(one)]));
  };
  const shown = (child) => child === Unknown ? null : Array.isArray(child) ? child.map(shown) : child;
  const runs = (one) => typeof one === 'function' && one !== Unknown;
  const element = (make, [type, props, ...rest]) => {
    if (type === Unknown) return Unknown;
    if (props === Unknown || (props && props.ref === Unknown)) return stop();
    const { children, key, ...own } = props ?? {};
    // React's own, such as a fragment, show their children as an element of the page does.
    const host = typeof type === 'string';
    const shows = host || (typeof type !== 'function' && !type.type && !type.render);
    const classic = make === React.createElement;
    if (host || !component(type)) {
      if (holds(own)) return Unknown;
      // A package's component may read its children, and an element of the page only shows them.
      if (!host && (holds(children) || (classic && holds(rest)))) return Unknown;
      if (!host) for (const name of Object.keys(own)) own[name] = guarded(own[name]);
    }
    const given = { ...own, ...('children' in (props ?? {}) ? { children: shows && typeof children !== 'function' ? shown(children) : component(type) ? children : guarded(children) } : {}) };
    if (classic) return byReact(make(type, key === undefined || key === Unknown ? given : { ...given, key }, ...(shows ? rest.map(shown) : rest)));
    return byReact(make(type, given, ...rest.map((one) => one === Unknown ? undefined : one)));
  };
  const call = (fn, args, safe) => {
    if (fn === Unknown) return safe || !args.some(runs) ? Unknown : stop();
    if (fn === React.useState && args[0] === Unknown) return fn(() => Unknown);
    if (makers.has(fn)) return element(fn, args);
    if (fn === React.createContext) { const made = fn(...args); contexts.add(made); return made; }
    if (fn === JSON.parse && typeof args[0] === 'string' && args[0].includes('\\u0000sp-unknown')) return JSON.parse(args[0], (_key, value) => value === MARK ? Unknown : value);
    if (typeof fn !== 'function' || keeps.has(fn) || follows(fn)) return fn(...args);
    if (args.some((one) => contexts.has(one))) return stop();
    if (!args.some(holds)) return fn(...(React.memo === fn || React.forwardRef === fn || React.lazy === fn || React.createRef === fn ? args : args.map(guarded)));
    // Another package's function may keep what it is given.
    return READS.has(fn) || names.has(fn) ? Unknown : stop();
  };
  const method = (self, name, args, safe) => {
    if (self === Unknown || name === Unknown) return safe || !args.some(runs) ? Unknown : stop();
    const fn = self[name];
    if (typeof fn !== 'function' || makers.has(fn) || keeps.has(fn) || READS.has(fn) || fn === React.cloneElement) return typeof fn === 'function' || fn === Unknown ? call(fn, args, safe) : self[name](...args);
    if (follows(fn)) return self[name](...args);
    const inside = typeof self === 'object' && self !== console && holds(self);
    if (self === console) return undefined;
    const moves = Array.isArray(self) && MOVES.has(name);
    if (!inside && !args.some(holds)) return self[name](...(moves ? args : args.map(guarded)));
    if (moves && (name === 'push' || name === 'unshift' || !args.includes(Unknown)) && args.every((one) => typeof one !== 'function' || follows(one))) return self[name](...args);
    const builtIn = !['object', 'function'].includes(typeof self) || Array.isArray(self) || [Date, Map, Set, RegExp, Intl.NumberFormat, Intl.DateTimeFormat].some((kind) => self instanceof kind);
    return builtIn && METHODS.has(name) && (safe || !args.some(runs)) ? Unknown : stop();
  };
  /** Notes what a part that is left out could have run. */
  const drop = (at, values) => {
    if (typeof at === 'number' || at === 'any') dropped.add(at);
    const seen = new Set(values?.());
    for (const one of seen) {
      if (one === Unknown || !one || !['object', 'function'].includes(typeof one)) continue;
      if (typeof one === 'function' || one.$$typeof || seen.size > 5000) { dropped.add('any'); return; }
      for (const next of Object.values(one)) seen.add(next);
    }
  };
  const noting = (work) => (fn, args, safe, at, values) => { const out = work(fn, args, safe); if (out === Unknown) drop(at, values); return out; };
  const choose = (value, safe, go, at, values) => { if (value !== Unknown) return go(); if (!safe) return stop(); drop(at, values); return Unknown; };
  globalThis[HELPER] = {
    call: noting(call),
    method: (self, name, args, safe, at, values) => { const out = method(self, name, args, safe); if (out === Unknown) drop(at, values); return out; },
    make: (kind, args) => kind === Unknown ? stop() : follows(kind) || !args.some(holds) ? new kind(...args) : [Date, URL, URLSearchParams, Intl.NumberFormat, Intl.DateTimeFormat].includes(kind) ? Unknown : stop(),
    test: (value) => value === Unknown ? stop() : value,
    if: (value, yes, no, safe, ...at) => choose(value, safe, () => value ? yes() : no(), ...at),
    and: (value, next, safe, ...at) => choose(value, safe, () => value && next(), ...at),
    or: (value, next, safe, ...at) => choose(value, safe, () => value || next(), ...at),
    of: (values, make) => values.includes(Unknown) ? Unknown : make(...values),
    in: (name, all) => name === Unknown || all === Unknown || all?.[name] === Unknown ? Unknown : name in all,
    keys: (all) => holds(all) ? stop() : all,
    caught: (error) => { if (error instanceof Stop) throw error; return error; },
    names: (fn) => { if (typeof fn === 'function') names.add(fn); if (typeof fn?.default === 'function') names.add(fn.default); },
    starts() { const was = now; now = {}; return was; },
    ends(was) { now = was; },
    watch(ref) { watched.set(ref, now); return ref; },
    // A part that was left out could have changed it, which nothing here would show.
    ref(it) { if (it && typeof it === 'object' && watched.has(it) && (!now || watched.get(it) !== now)) open.add(new Stop('a component reads another one\'s ref')); return it; },
    // React draws an element's props once. After that they are the component's own to pass on.
    enter: (props) => Boolean(props) && typeof props === 'object' && owned.delete(props),
    shown: (value, drawn) => drawn ? shown(value) : value,
    left: (error, drawn, name, at) => { if (!drawn || !(error instanceof Stop)) throw error; open.delete(error); left.add(name); drop(at); return null; },
  };
  return { byReact, lost: () => { const was = open.size > 0; open.clear(); return was; }, left: () => { const was = [...left]; left = new Set(); return was; }, dropped: () => { const was = dropped; dropped = new Set(); return was; }, remove: () => { delete globalThis[HELPER]; } };
}

const EFFECTS = /^(useEffect|useLayoutEffect|useInsertionEffect|useImperativeHandle)$/;
const HANDLER = /^on[A-Z]/;
const ENDS = /^(notFound|redirect|permanentRedirect|forbidden|unauthorized|unstable_rethrow)$/;
const CHANGES = /^(add|append|assign|clear|copyWithin|defineProperty|delete|fill|pop|push|reverse|set|setItem|shift|sort|splice|unshift)$/;
const GLOBALS = new Set(['String', 'Number', 'Boolean', 'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURIComponent', 'decodeURIComponent', 'encodeURI', 'decodeURI']);

/**
 * Changes the project's code. `ends` gets each file that, while it draws, can end the page (a `throw`, `notFound()`)
 * or change what other code reads. What this leaves out could have done that, and then the rest would differ too.
 * `parts` gets the names each file could load with `import()` meanwhile, `packs` the packages its code uses, and
 * `drops` what each part that may be left out could run: files of the project, and packages.
 */
export function unknownValues({ own, ends, parts, packs, drops }) {
  return {
    name: 'spacepress:unknown-values',
    enforce: 'post',
    async transform(code, id) {
      const file = id.split('?')[0];
      if (!own(file) || !/\.[cm]?[jt]sx?$/.test(file)) return null;
      // Leaves fewer forms to follow: no `?.`, `??` or `||=`.
      const lowered = await transformWithOxc(code, 'module.js', { target: 'es2019', sourcemap: false });
      const { transformAsync } = await import('@babel/core');
      const written = new Set(code.match(/[\w$]+/g));
      // What each import leads to. React, and packages that only join names, keep nothing.
      const places = new Map();
      for (const source of new Set([...lowered.code.matchAll(/\bfrom\s*(["'])(.+?)\1/g)].map(([, , name]) => name))) {
        if (/^react(-dom)?(\/|$)/.test(source) || joins(source)) continue;
        const to = (await this.resolve(source, id))?.id.split('?')[0];
        // An image, a stylesheet or data runs nothing.
        if (to && /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp|json|css|s[ac]ss|less)(\.mjs)?$/i.test(to)) continue;
        places.set(source, to && own(to) ? { file: to } : { pack: source.split('/node_modules/').at(-1) });
      }
      const { code: out } = await transformAsync(lowered.code, { babelrc: false, configFile: false, compact: false, plugins: [[follow, { written, places, drops, uses: (name) => packs.set(file, (packs.get(file) ?? new Set()).add(name)), part: (name) => parts.set(file, [...(parts.get(file) ?? []), name]), ends: (why) => { if (!ends.has(file)) ends.set(file, why); } }]] });
      return { code: out, map: null };
    },
  };
}

function follow({ types: t, template }, { written, ends, part, places, uses, drops }) {
  const help = (name, ...args) => { const node = t.callExpression(t.memberExpression(t.identifier('$sp'), t.identifier(name)), args); node.done = true; return node; };
  const later = (body) => { const fn = t.arrowFunctionExpression([], body); fn.done = true; return fn; };
  const from = (path) => path?.isImportDefaultSpecifier() || path?.isImportSpecifier() || path?.isImportNamespaceSpecifier() ? path.parent.source.value : undefined;
  /** The function an identifier names, when nothing else is ever put there. */
  const named = (path, name) => {
    const binding = path.scope.getBinding(name);
    if (!binding?.constant) return undefined;
    const fn = binding.path.isVariableDeclarator() && binding.path.get('id').isIdentifier() ? binding.path.get('init') : binding.path;
    return fn.isFunction() ? fn : undefined;
  };
  /** Whether nothing is lost when `path` never runs: it changes nothing that code outside it could read. */
  const skips = (path, seen = new Set()) => {
    if (seen.has(path.node)) return true;
    seen.add(path.node);
    let ok = true;
    const see = (at) => {
      const { node } = at;
      if (t.isAssignmentExpression(node)) ok &&= t.isIdentifier(node.left) && (!written.has(node.left.name) || Boolean(at.scope.getBinding(node.left.name)?.path.findParent((up) => up === path)));
      else if (t.isUpdateExpression(node) || t.isUnaryExpression(node, { operator: 'delete' }) || t.isAwaitExpression(node) || t.isYieldExpression(node) || t.isThrowStatement(node) || t.isTaggedTemplateExpression(node)) ok = false;
      else if (t.isNewExpression(node)) ok &&= t.isIdentifier(node.callee) && /^(Date|URL|URLSearchParams)$/.test(node.callee.name) && !at.scope.hasBinding(node.callee.name, true);
      else if (t.isCallExpression(node)) {
        const { callee } = node;
        if (t.isMemberExpression(callee)) ok &&= !callee.computed && (METHODS.has(callee.property.name) || /^(createElement|parse|stringify|max|min|round|floor|ceil|abs)$/.test(callee.property.name));
        else if (!t.isIdentifier(callee)) ok = false;
        else {
          const binding = at.scope.getBinding(callee.name);
          const source = from(binding?.path);
          const fn = named(at, callee.name);
          ok &&= binding ? /^react\/jsx(-dev)?-runtime$/.test(source ?? '') || joins(source ?? '') || (fn !== undefined && skips(fn.get('body'), seen)) : GLOBALS.has(callee.name);
        }
      }
    };
    see(path);
    path.traverse({ enter: see });
    return ok;
  };
  const flag = (...paths) => t.booleanLiteral(paths.every((path) => skips(path)));
  /** The same for what a call is given: a function there could run, whether it is written there or has a name. */
  const given = (path) => {
    if (path.isSpreadElement()) return given(path.get('argument'));
    if (path.isFunction()) return skips(path.get('body'));
    if (!path.isIdentifier()) return skips(path);
    const fn = named(path, path.node.name);
    return fn !== undefined && fn.node !== path.scope.block && skips(fn.get('body'));
  };
  const waits = (path) => { let found = false; path.traverse({ Function: (inner) => inner.skip(), AwaitExpression() { found = true; }, YieldExpression() { found = true; } }); return found; };
  const list = (args) => t.arrayExpression(args);
  /** Whether a function never runs while the page is drawn: an effect, a handler of an element, or what only those use. */
  const idles = new Map();
  /** The loader in `dynamic(loader, { ssr: false })`: what it loads is never drawn during the build. */
  const browserPart = (at) => {
    const call = at.parentPath;
    if (!call.isCallExpression() || at.key !== 0 || !t.isIdentifier(call.node.callee) || !/(^next|\/src\/spacepress)\/dynamic(\.tsx)?$/.test(from(call.scope.getBinding(call.node.callee.name)?.path) ?? '')) return false;
    const [, options] = call.node.arguments;
    return t.isObjectExpression(options) && options.properties.every((one) => t.isObjectProperty(one) && !one.computed) && options.properties.some((one) => one.key.name === 'ssr' && t.isBooleanLiteral(one.value, { value: false }));
  };
  /** `onClick` in what an element is given, after JSX. An element of the page only gets its `ref` in the browser. */
  const passed = (at) => {
    const made = at.isObjectProperty() && at.parentPath.key === 1 && at.parentPath.parentPath;
    if (!made || !made.isCallExpression() || !/^(_?jsxs?|_?jsxDEV|createElement)\d*$/.test(made.node.callee.property?.name ?? made.node.callee.name ?? '')) return false;
    const name = at.node.key.name ?? at.node.key.value ?? '';
    return HANDLER.test(name) || (name === 'ref' && t.isStringLiteral(made.node.arguments[0]));
  };
  const idleFunction = (fn) => {
    if (idles.has(fn.node)) return idles.get(fn.node);
    idles.set(fn.node, true);
    const call = fn.parentPath;
    const called = call.isCallExpression() ? call.node.callee.property?.name ?? call.node.callee.name : undefined;
    let found = (EFFECTS.test(called) && fn.key === 0) || (called === 'addEventListener' && fn.key === 1) || browserPart(fn);
    if (passed(call)) found = true;
    const wrapped = call.isCallExpression() && /^useCallback$/.test(call.node.callee.property?.name ?? call.node.callee.name) ? call : fn;
    const name = fn.node.id?.name ?? (wrapped.parentPath.isVariableDeclarator() ? wrapped.parent.id.name : undefined);
    const binding = name && (fn.isFunctionDeclaration() ? fn.parentPath.scope : wrapped.scope).getBinding(name);
    if (!found && binding?.constant && binding.referencePaths.length) {
      found = binding.referencePaths.every((use) => {
        if (use.isExportDeclaration() || use.parentPath.isExportSpecifier() || use.parentPath.isExportDefaultDeclaration()) return false;
        if (passed(use.parentPath) || browserPart(use)) return true;
        if (use.key === 1 && use.listKey === 'arguments' && /^(add|remove)EventListener$/.test(use.parent.callee.property?.name ?? '')) return true;
        // In the list that says when an effect runs again.
        if (use.parentPath.isArrayExpression() && use.parentPath.parentPath.isCallExpression() && use.parentPath.key === 1 && /^use/.test(use.parentPath.parent.callee.property?.name ?? use.parentPath.parent.callee.name)) return true;
        return idle(use);
      });
    }
    idles.set(fn.node, found);
    return found;
  };
  /** What only a browser has. In Node, code that reads it throws, and what comes after it never runs. */
  const BROWSER = /^(document|window|location|history)$/;
  const needs = new Map();
  const needsBrowser = (statement) => {
    if (needs.has(statement.node)) return needs.get(statement.node);
    const part = statement.isIfStatement() ? statement.get('test') : statement.isExpressionStatement() || statement.isVariableDeclaration() ? statement : undefined;
    let found = false;
    part?.parentPath.traverse({
      Statement(at) { if (at.node !== part.node) at.skip(); },
      Function: (at) => at.skip(),
      ConditionalExpression: (at) => at.skip(),
      LogicalExpression: (at) => at.skip(),
      UnaryExpression(at) { if (at.node.operator === 'typeof') at.skip(); },
      ReferencedIdentifier(at) { if (BROWSER.test(at.node.name) && !at.scope.hasBinding(at.node.name, true) && (at.node === part.node || at.findParent((up) => up.node === part.node))) found = true; },
    });
    needs.set(statement.node, found);
    return found;
  };
  const afterBrowser = (path) => Boolean(path.findParent((at) => at.isStatement() && !at.isFunctionDeclaration() && at.listKey === 'body' && at.parentPath.isBlockStatement() && at.getAllPrevSiblings().some(needsBrowser)));
  const idle = (path) => afterBrowser(path) || Boolean(path.findParent((at) => at.isFunction() && idleFunction(at)));
  const root = (node) => { let at = node; while (t.isMemberExpression(at) || t.isCallExpression(at)) at = at.object ?? at.callee; return at; };
  const ownRef = (binding) => { const init = binding?.constant && binding.path.isVariableDeclarator() && binding.path.node.init; return Boolean(init) && t.isCallExpression(init) && (init.callee.property?.name ?? init.callee.name) === 'useRef'; };
  /** Whether `path` runs with the code that made the binding, and not in a function that another component could call. */
  const near = (path, binding) => {
    const home = binding.scope.getFunctionParent()?.path.node;
    for (let fn = path.getFunctionParent(); fn && fn.node !== home; fn = fn.getFunctionParent()) {
      const { callee } = fn.parent;
      if (!(fn.parentPath.isCallExpression() && fn.listKey === 'arguments' && t.isMemberExpression(callee) && (METHODS.has(callee.property.name) || MOVES.has(callee.property.name))) && callee !== fn.node) return false;
    }
    return true;
  };
  /** Whether another component could read what `node` is part of. */
  const shared = (path, node) => {
    let at = node;
    while (t.isMemberExpression(at)) at = at.object;
    if (t.isThisExpression(at)) return !path.findParent((up) => up.isClassMethod({ kind: 'constructor' }));
    if (!t.isIdentifier(at)) return !t.isPattern(at);
    const binding = path.scope.getBinding(at.name);
    if (!binding) return !BROWSER.test(at.name);
    if (binding.scope.path.isProgram()) return true;
    const init = binding.path.isVariableDeclarator() ? binding.path.node.init : undefined;
    if (init && t.isIdentifier(root(init)) && BROWSER.test(root(init).name) && !path.scope.hasBinding(root(init).name, true)) return false;
    // Another component that reads this ref is noticed when it does.
    if (ownRef(binding) && node !== at) { if (!near(path, binding)) binding.path.node.watched = true; return false; }
    return !near(path, binding) || (node !== at && !(init && /^(ArrayExpression|ObjectExpression|NewExpression)$/.test(init.type)));
  };
  /** Whether code runs once, when its file loads, whatever the data is: outside every function, or in one run on the spot. */
  const atLoad = (path) => {
    for (let fn = path.getFunctionParent(); fn; fn = fn.getFunctionParent()) {
      const { callee } = fn.parent;
      if (!fn.parentPath.isCallExpression() || !(callee === fn.node || (fn.listKey === 'arguments' && t.isMemberExpression(callee) && (METHODS.has(callee.property.name) || MOVES.has(callee.property.name))))) return false;
    }
    return true;
  };
  /** Whether a call makes a new list, which nothing else holds yet. */
  const fresh = (node, path) => t.isCallExpression(node) && t.isMemberExpression(node.callee) && !node.callee.computed && (/^(concat|filter|flat|flatMap|map|slice|split)$/.test(node.callee.property.name)
    || (/^(entries|from|keys|values)$/.test(node.callee.property.name) && /^(Array|Object)$/.test(node.callee.object.name) && !path.scope.hasBinding(node.callee.object.name, true)));
  const writes = (path, node) => {
    if (idle(path) || (t.isMemberExpression(node) && fresh(node.object, path)) || !shared(path, node)) return;
    // A part that only loads with other data could still change another file's values.
    const binding = path.scope.getBinding(root(node).name);
    const init = binding?.path.isVariableDeclarator() && root(binding.path.node.init);
    if (atLoad(path) && binding && !from(binding.path) && !(t.isIdentifier(init) && /^(globalThis|global|self|process)$/.test(init.name))) return;
    ends('change what other components read');
  };
  /** A handler passed on under such a name never runs while the page is drawn, as long as nothing calls it or gives it another name. */
  const handler = (path) => {
    let at = path;
    while (at.parentPath.isLogicalExpression() || at.parentPath.isConditionalExpression()) { if (at.key === 'test' || (at.key === 'left' && at.parent.operator === '&&')) return true; at = at.parentPath; }
    const { parentPath: up } = at;
    if (up.isObjectProperty()) return HANDLER.test(up.node.key.name ?? up.node.key.value ?? '');
    if (up.isAssignmentExpression({ operator: '=' }) && at.key === 'right') return t.isMemberExpression(up.node.left) && !up.node.left.computed && HANDLER.test(up.node.left.property.name ?? '');
    if (up.isUnaryExpression() || up.isBinaryExpression() || up.isIfStatement() || (up.isArrayExpression() && up.key === 1 && up.parentPath.isCallExpression())) return true;
    if (up.isCallExpression() && at.listKey === 'arguments' && t.isIdentifier(up.node.callee)) { const to = named(up, up.node.callee.name)?.node.params[at.key]; return HANDLER.test((t.isAssignmentPattern(to) ? to.left : to)?.name ?? ''); }
    return false;
  };
  /** What `path` could run: the project's files and the packages behind its names, and the values only known when it runs. */
  const reach = (path) => {
    const out = { files: new Set(), packs: new Set(), values: new Set(), any: false };
    const walked = [];
    const seen = new Set();
    const walk = (at) => {
      if (seen.has(at.node)) return;
      seen.add(at.node);
      walked.push(at.node);
      const see = (use) => {
        const binding = use.scope.getBinding(use.node.name);
        if (!binding || idle(use) || binding.path.findParent((up) => up === path)) return;
        const source = from(binding.path);
        if (source !== undefined) { const to = places.get(source); if (to) out[to.file ? 'files' : 'packs'].add(to.file ?? to.pack); return; }
        if (binding.path.isVariableDeclarator() && binding.constant && binding.path.node.init) walk(binding.path.get('init'));
        else if (binding.path.isFunctionDeclaration() || binding.path.isClassDeclaration()) walk(binding.path);
        // What a function is given comes from the code that calls it, which is looked at too.
        else if (walked.some((node) => binding.path.findParent((up) => up.node === node) || binding.path.node === node)) return;
        else if (path.scope.getBinding(use.node.name) === binding) out.values.add(use.node.name);
        else out.any = true;
      };
      if (at.isReferencedIdentifier()) see(at);
      at.traverse({ ReferencedIdentifier: see });
    };
    walk(path);
    return out;
  };
  /** Says at run time that `path` was left out. A value from elsewhere is looked at then: it may be a function or an element. */
  const site = (path) => {
    const { files, packs, values, any } = reach(path);
    if (any) return t.stringLiteral('any');
    const inside = [...values].filter((name) => path.scope.hasBinding(name, true) && !path.scope.getBinding(name).path.isProgram());
    if (!files.size && !packs.size && !inside.length) return t.nullLiteral();
    return t.numericLiteral(drops.push({ files: [...files], packs: [...packs] }) - 1);
  };
  const valuesOf = (path) => { const names = [...reach(path).values]; return names.length ? later(list(names.map((name) => t.identifier(name)))) : t.nullLiteral(); };
  const exits = {
    ThrowStatement(path) { if (!idle(path)) ends('end the page'); },
    // A file this can't name could do that too.
    Import(path) {
      if (idle(path)) return;
      const name = path.parent.arguments?.[0] ?? path.parent.source;
      if (t.isStringLiteral(name)) part(name.value); else ends('load a file this build can\'t name');
    },
    ReferencedIdentifier(path) {
      const binding = path.scope.getBinding(path.node.name);
      const at = binding?.path.node;
      const pack = places.get(from(binding?.path))?.pack;
      if (pack && !idle(path)) uses(pack);
      if ((ENDS.test(path.node.name) || (t.isImportSpecifier(at) && ENDS.test(at.imported.name ?? at.imported.value))) && !idle(path)) ends('end the page');
      if (HANDLER.test(path.node.name) && !named(path, path.node.name) && !idle(path) && !handler(path)) ends('call a handler while it draws');
    },
    MemberExpression(path) {
      const name = path.node.property.name ?? path.node.property.value;
      if (ENDS.test(name) && !idle(path)) ends('end the page');
      if (HANDLER.test(name) && (!path.node.computed || t.isStringLiteral(path.node.property)) && !idle(path) && !path.parentPath.isAssignmentExpression({ left: path.node }) && !handler(path)) ends('call a handler while it draws');
    },
    ObjectPattern(path) {
      for (const one of path.node.properties) if (t.isObjectProperty(one) && !idle(path)) {
        const to = t.isAssignmentPattern(one.value) ? one.value.left : one.value;
        if (HANDLER.test(one.key.name ?? '') && !HANDLER.test(to.name ?? '') && (!t.isIdentifier(to) || path.scope.getBinding(to.name)?.referenced !== false)) ends('call a handler while it draws');
        if (one.key.name === 'current') ends('change what other components read');
      }
    },
    AssignmentExpression(path) { writes(path, path.node.left); },
    UpdateExpression(path) { writes(path, path.node.argument); },
    CallExpression(path) {
      const { callee } = path.node;
      if (t.isMemberExpression(callee) && callee.computed && !t.isLiteral(callee.property) && !idle(path) && !atLoad(path)) ends('call a function this build can\'t name');
      if (t.isMemberExpression(callee) && CHANGES.test(callee.property.name ?? '')) writes(path, callee.object === undefined ? callee : t.memberExpression(callee.object, callee.property));
    },
  };
  const changes = {
    Function: { enter(path) { if (!path.node.done && !path.getFunctionParent()) path.node.site ??= site(path); }, exit(path) {
      const { node } = path;
      if (node.done || node.seen) return;
      node.seen = true;
      if (!t.isBlockStatement(node.body)) node.body = t.blockStatement([t.returnStatement(node.body)]);
      const name = node.id?.name ?? (t.isVariableDeclarator(path.parent) ? path.parent.id.name : undefined);
      // React runs these. One that can't be followed is missing alone.
      const drawn = path.getFunctionParent() === null && !path.isMethod() && !node.async && !node.generator && (/^[A-Z]/.test(name ?? '') || t.isExportDefaultDeclaration(path.parent));
      if (drawn) {
        const at = path.isArrowFunctionExpression() ? path.arrowFunctionToExpression({ noNewArrows: true }) ?? path : path;
        at.node.seen = true;
        const { body } = at.node;
        at.traverse({ Function: (inner) => inner.skip(), ReturnStatement: ({ node: back }) => { if (back.argument) back.argument = help('shown', back.argument, t.identifier('$drawn')); } });
        body.body = [template.statement('const $drawn = $sp.enter(arguments[0]), $was = $sp.starts();')(), template.statement('try { BODY } catch (error) { return $sp.left(error, $drawn, NAME, SITE); } finally { $sp.ends($was); }')({ BODY: body.body, NAME: t.stringLiteral(name ?? 'the default export'), SITE: node.site })];
      }
      node.body.directives.unshift(t.directive(t.directiveLiteral('$sp')));
    } },
    ImportDeclaration(path) {
      if (joins(path.node.source.value)) for (const one of path.node.specifiers) path.insertAfter(t.expressionStatement(help('names', t.cloneNode(one.local))));
    },
    VariableDeclarator: { exit({ node }) { if (node.watched) { node.watched = false; node.init = help('watch', node.init); } } },
    MemberExpression: { exit(path) {
      const { node, parent } = path;
      if (node.read || (node.computed ? node.property.value : node.property.name) !== 'current' || (t.isAssignmentExpression(parent) && parent.left === node && parent.operator === '=')) return;
      node.read = true;
      node.object = help('ref', node.object);
    } },
    CatchClause: { exit(path) {
      if (path.node.seen) return;
      path.node.seen = true;
      const error = path.scope.generateUidIdentifier('error');
      const { param } = path.node;
      path.node.param = error;
      path.node.body.body.unshift(...[t.expressionStatement(help('caught', error)), ...(param ? [t.variableDeclaration('let', [t.variableDeclarator(param, error)])] : [])]);
    } },
    'IfStatement|WhileStatement|DoWhileStatement|ForStatement': { exit({ node }) { if (node.test && !node.tested) { node.tested = true; node.test = help('test', node.test); } } },
    TaggedTemplateExpression: { exit({ node }) { if (node.tested) return; node.tested = true; node.quasi.expressions = node.quasi.expressions.map((one) => help('keys', one)); } },
    SwitchStatement: { exit({ node }) { if (node.tested) return; node.tested = true; node.discriminant = help('test', node.discriminant); for (const one of node.cases) if (one.test) one.test = help('test', one.test); } },
    ForInStatement: { exit({ node }) { if (node.tested) return; node.tested = true; node.right = help('keys', node.right); } },
    ConditionalExpression: { exit(path) {
      const { node } = path;
      if (waits(path)) node.test = help('test', node.test);
      else path.replaceWith(help('if', node.test, later(node.consequent), later(node.alternate), node.safe, ...node.site));
    }, enter(path) { path.node.safe = flag(path.get('consequent'), path.get('alternate')); path.node.site = [site(path), valuesOf(path)]; } },
    LogicalExpression: { exit(path) {
      const { node } = path;
      if (waits(path)) node.left = help('test', node.left);
      else path.replaceWith(help(node.operator === '&&' ? 'and' : 'or', node.left, later(node.right), node.safe, ...node.site));
    }, enter(path) { path.node.safe = flag(path.get('right')); path.node.site = [site(path.get('right')), valuesOf(path.get('right'))]; } },
    BinaryExpression: { exit(path) {
      const { node } = path;
      if (node.done) return;
      if (node.operator === 'in') { path.replaceWith(help('in', node.left, node.right)); return; }
      if (node.operator === 'instanceof' || t.isLiteral(node.left) && t.isLiteral(node.right)) return;
      const [a, b] = [t.identifier('a'), t.identifier('b')];
      const made = t.binaryExpression(node.operator, a, b);
      made.done = true;
      const fn = t.arrowFunctionExpression([a, b], made);
      fn.done = true;
      path.replaceWith(help('of', list([node.left, node.right]), fn));
    } },
    UnaryExpression: { exit(path) {
      const { node } = path;
      if (node.done || !['!', 'typeof', '+', '-', '~'].includes(node.operator) || t.isLiteral(node.argument) || (t.isIdentifier(node.argument) && !path.scope.hasBinding(node.argument.name, true))) return;
      const a = t.identifier('a');
      const made = t.unaryExpression(node.operator, a);
      made.done = true;
      const fn = t.arrowFunctionExpression([a], made);
      fn.done = true;
      path.replaceWith(help('of', list([node.argument]), fn));
    } },
    TemplateLiteral: { exit(path) {
      const { node } = path;
      if (node.done || !node.expressions.length || t.isTaggedTemplateExpression(path.parent) || waits(path)) return;
      const names = node.expressions.map((_, i) => t.identifier(`v${i}`));
      const made = t.templateLiteral(node.quasis, names);
      made.done = true;
      const fn = t.arrowFunctionExpression(names, made);
      fn.done = true;
      path.replaceWith(help('of', list(node.expressions), fn));
    } },
    CallExpression: { enter(path) {
      if (!path.node.done) { path.node.safe = t.booleanLiteral(path.get('arguments').every(given)); path.node.site = [site(path), valuesOf(path)]; }
    }, exit(path) {
      const { node } = path;
      const { callee } = node;
      if (node.done || t.isImport(callee) || t.isSuper(callee) || (t.isIdentifier(callee) && callee.name === 'require') || t.isMetaProperty(callee.object)) return;
      if (t.isMemberExpression(callee)) {
        if (t.isSuper(callee.object) || t.isPrivateName(callee.property)) return;
        path.replaceWith(help('method', callee.object, callee.computed ? callee.property : t.stringLiteral(callee.property.name), list(node.arguments), node.safe, ...(node.site ?? [])));
      } else path.replaceWith(help('call', callee, list(node.arguments), node.safe, ...(node.site ?? [])));
    } },
    NewExpression: { exit(path) { path.replaceWith(help('make', path.node.callee, list(path.node.arguments))); } },
  };
  return { visitor: { Program(path) {
    path.traverse(exits);
    path.traverse(changes);
    path.unshiftContainer('body', template.statement(`const $sp = globalThis[Symbol.for("spacepress.unknown")]`)());
  } } };
}
