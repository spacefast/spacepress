// The same route tree supplies the links and the layout chain for a direct visit.
export function defaultParseSearch(query) {
  const values = Object.create(null);
  for (const [key, text] of new URLSearchParams(query)) {
    const number = Number(text);
    const value = text === 'true' || text === 'false' ? text === 'true' : Number.isFinite(number) && String(number) === text ? number : text;
    if (!(key in values)) values[key] = value;
    else if (Array.isArray(values[key])) values[key].push(value);
    else values[key] = [values[key], value];
  }
  for (const key of Object.keys(values)) {
    if (typeof values[key] !== 'string') continue;
    try { values[key] = JSON.parse(values[key]); } catch { /* a plain string */ }
  }
  return values;
}

export function defaultStringifySearch(search) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value === undefined) continue;
    // Quote strings that would otherwise come back as numbers, flags or objects.
    if (typeof value === 'string') {
      try { JSON.parse(value); } catch { query.set(key, value); continue; }
    }
    query.set(key, typeof value === 'string' || typeof value === 'object' ? JSON.stringify(value) : String(value));
  }
  return query.size ? '?' + query : '';
}

function equal(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && equal(a[key], b[key]));
}

export function stripSearchParams(defaults) {
  return ({ search, next }) => {
    const result = { ...next(search) };
    if (defaults === true) return {};
    if (Array.isArray(defaults)) for (const key of defaults) delete result[key];
    else for (const [key, value] of Object.entries(defaults)) if (equal(result[key], value)) delete result[key];
    return result;
  };
}

export function applySearchMiddleware(routes, search, update = (value) => value) {
  const middlewares = routes.flatMap((route) => route.options.search?.middlewares ?? []);
  const apply = (value, i) => i === middlewares.length
    ? update(value)
    : middlewares[i]({ search: value, next: (next) => apply(next, i + 1) });
  return apply(search, 0);
}

const trim = (path) => path.replace(/\/+$/, '') || '/';
const segments = (path) => path === '/' ? [] : trim(path).slice(1).split('/');
const append = (base, part) => (base === '/' ? '' : base) + '/' + part.replace(/^\/+/, '');
const update = (value, before, fallback) => value === true ? before : typeof value === 'function' ? value(before) : value || fallback;

function resolvePath(from, to, params) {
  const parts = to.startsWith('/') ? [] : segments(from);
  for (const part of to.split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  const path = parts.map((part) => {
    if (part === '$') return String(params._splat ?? '').split('/').map(encodeURIComponent).join('/');
    if (part.startsWith('$')) return encodeURIComponent(params[part.slice(1)]);
    return part;
  });
  if (path.at(-1) === '') path.pop();
  return '/' + path.join('/').replace(/^\/+/, '');
}

function decoded(text) {
  // Keep encoded path separators intact until the route has been split.
  try { return decodeURI(text.replace(/%25/gi, '%2525')); } catch { return text; }
}

export function makeUrls(root, basepath = '/') {
  const routesById = Object.create(null);
  const routesByPath = Object.create(null);
  const candidates = [];
  function visit(route, parent) {
    const { path, id = path } = route.options;
    route.parentRoute = parent;
    route.id = parent ? append(parent === root ? '/' : parent.id, id) : '__root__';
    route.path = parent ? path?.replace(/^\/(?!$)/, '') : '/';
    route.fullPath = !parent ? '/' : path ? append(parent.fullPath, path) : parent.fullPath;
    route.to = trim(route.fullPath);
    routesById[route.id] = route;
    if (parent && path) {
      const index = path.endsWith('/');
      if (index || !routesByPath[route.to]) routesByPath[route.to] = route;
      const parts = segments(route.to);
      // A literal wins over a parameter, and an index wins over an empty splat.
      const rank = parts.map((part) => part === '$' ? '1' : part.startsWith('$') ? '3' : '4').join('') + (index ? '2' : '');
      candidates.push({ route, parts, rank, index });
    }
    for (const child of route.children ?? []) visit(child, route);
  }
  visit(root);
  candidates.sort((a, b) => b.rank.localeCompare(a.rank));

  function getMatchedRoutes(pathname) {
    const given = segments(pathname);
    let params = Object.create(null);
    let found;
    let values;
    try { values = given.map(decodeURIComponent); } catch { values = []; }
    if (values.length === given.length) {
      next: for (const { route, parts, index } of candidates) {
        if (parts.length > values.length + (parts.at(-1) === '$' ? 1 : 0)) continue;
        const captures = Object.create(null);
        let i = 0;
        for (const part of parts) {
          if (part === '$') {
            captures._splat = captures['*'] = values.slice(i).join('/');
            i = values.length;
            break;
          }
          const value = values[i++];
          if (!value) continue next;
          if (part.startsWith('$')) captures[part.slice(1)] = value;
          else if (route.options.caseSensitive ? part !== value : part.toLowerCase() !== value.toLowerCase()) continue next;
        }
        // Keep a partial parent only for a nested not-found screen. A complete
        // match in a lower ranked branch still takes precedence.
        if (i < values.length) {
          if (found || index) continue;
          captures['**'] = values.slice(i).join('/');
        }
        params = captures;
        found = route;
        if (i === values.length) break;
      }
    }
    const routes = [];
    for (let route = found ?? root; route; route = route.parentRoute) routes.unshift(route);
    return Object.assign([routes, params, found], { matchedRoutes: routes, routeParams: params, foundRoute: found });
  }

  // A srcdoc frame has a null location origin even when it shares the host's origin.
  const base = [globalThis.location?.origin, globalThis.origin].find((origin) => /^https?:/.test(origin)) ?? 'https://spacepress.invalid';
  const prefix = trim(basepath) === '/' ? '' : trim(basepath);
  function parseLocation(address, state = {}) {
    const url = new URL(address, base);
    const allowed = /^(https?:|mailto:|tel:)$/.test(url.protocol);
    const external = !allowed || url.origin !== base;
    const path = prefix && (url.pathname === prefix || url.pathname.startsWith(prefix + '/')) ? url.pathname.slice(prefix.length) || '/' : url.pathname;
    const pathname = decoded(path);
    const href = !allowed ? '' : external ? url.href : path + url.search + url.hash;
    const params = external ? {} : getMatchedRoutes(pathname).routeParams;
    return { href, publicHref: external ? href : prefix + href, external, pathname, params, state, hash: decoded(url.hash.slice(1)), search: defaultParseSearch(url.search), searchStr: url.search };
  }

  function buildLocation(options, current) {
    const { href, from, to = '.' } = options;
    const state = update(options.state, current.state, {});
    if (href != null || /^(?:[a-z][a-z\d+.\-]*:|\/\/)/i.test(to)) {
      const result = parseLocation(new URL(href ?? to, new URL(current.href ?? current.pathname, base)), state);
      result.href = result.publicHref;
      return result;
    }
    const match = !current.params || (!from && options.params && !to.startsWith('/')) ? getMatchedRoutes(current.pathname) : undefined;
    const before = current.params ?? match.routeParams;
    const params = options.params === false ? {} : { ...before, ...update(options.params, before, {}) };
    const relative = routesById[from]?.fullPath ?? from ?? match?.foundRoute?.fullPath ?? current.pathname;
    const address = resolvePath(relative, to, params);
    const location = parseLocation(prefix + address, state);
    if (location.external) return location;
    const routes = getMatchedRoutes(location.pathname).matchedRoutes;
    location.search = applySearchMiddleware(routes, current.search ?? {}, (search) => update(options.search, search, location.search));
    location.searchStr = defaultStringifySearch(location.search);
    location.hash = update(options.hash, current.hash, location.hash);
    const url = new URL(location.publicHref, base);
    url.search = location.searchStr;
    url.hash = location.hash;
    location.href = location.publicHref = url.pathname + url.search + url.hash;
    return location;
  }

  return { routesById, routesByPath, getMatchedRoutes, parseLocation, buildLocation };
}
