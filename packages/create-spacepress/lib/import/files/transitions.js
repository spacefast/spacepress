// Route callbacks run in the browser. The URL is committed before the loaders
// start, but the new page is published only after its guards have succeeded.
import { applySearchMiddleware, defaultStringifySearch, makeUrls } from './urls.js';

export function redirect(options) {
  const value = { isRedirect: true, options };
  if (options.throw) throw value;
  return value;
}
export const isRedirect = (value) => value?.isRedirect === true;
export function notFound(options = {}) {
  const value = { ...options, isNotFound: true };
  if (options.throw) throw value;
  return value;
}
export const isNotFound = (value) => value?.isNotFound === true;

function listen(listeners, listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function parseHref(href, state = {}) {
  const { pathname, search, hash } = new URL(href, 'https://spacepress.invalid');
  return { href: pathname + search + hash, pathname, search, hash, state };
}

const key = () => Math.random().toString(36).slice(2);
function entry(href, state, index) {
  const id = key();
  return parseHref(href, { ...state, __TSR_index: index, __TSR_key: id, key: id });
}

export function createMemoryHistory({ initialEntries = ['/'], initialIndex = initialEntries.length - 1 } = {}) {
  const entries = initialEntries.map((href, i) => entry(href, {}, i));
  let index = initialIndex;
  return historyStore(entries[index], {
    length: () => entries.length,
    write(next, replace) {
      if (!replace) entries.length = ++index;
      entries[index] = next;
    },
    go(delta, visit) {
      const target = Math.max(0, Math.min(index + delta, entries.length - 1));
      if (target !== index) return visit(entries[target], 'GO', () => { index = target; });
    },
  });
}

// A same-origin frame can share the host's address bar. pushState doesn't
// dispatch popstate, so notify the other stores on that window after writing.
export function createBrowserHistory({ window: host = window, parseLocation, createHref = (href) => href } = {}) {
  const { history, location } = host;
  const read = parseLocation ?? (() => parseHref(location.href, history.state));
  function readEntry(index) {
    const next = read();
    if (Number.isInteger(next.state?.__TSR_index)) return next;
    // Hash links and host-side navigation can create entries without router state.
    const normalized = entry(next.href, next.state, index);
    history.replaceState(normalized.state, '');
    return normalized;
  }
  const changed = 'spacepress:history';
  const store = historyStore(readEntry(0), {
    length: () => history.length,
    createHref,
    write(next, replace) {
      history[replace ? 'replaceState' : 'pushState'](next.state, '', createHref(next.href));
      host.dispatchEvent(new host.CustomEvent(changed, { detail: store }));
    },
    go: (delta) => history.go(delta),
    start(visit) {
      const moved = (event) => {
        if (event.detail === store) return;
        const next = readEntry(store.location.state.__TSR_index);
        const delta = next.state.__TSR_index - store.location.state.__TSR_index;
        if (next.href === store.location.href && !delta) return;
        void visit(next, delta > 0 ? 'FORWARD' : delta < 0 ? 'BACK' : 'REPLACE', undefined, () => {
          if (delta) history.go(-delta);
          else history.replaceState(store.location.state, '', createHref(store.location.href));
        });
      };
      host.addEventListener('popstate', moved);
      host.addEventListener(changed, moved);
      return () => {
        host.removeEventListener('popstate', moved);
        host.removeEventListener(changed, moved);
      };
    },
  });
  return store;
}

function historyStore(initial, driver) {
  let location = initial;
  let attempt = 0, stop;
  const listeners = new Set(), blockers = new Set();
  async function visit(next, type, commit, undo, options = {}) {
    const id = ++attempt;
    if (!options.ignoreBlocker) for (const block of blockers) {
      const denied = await block({ current: location, next, action: type });
      if (id !== attempt) return;
      if (denied) { undo?.(); return; }
    }
    commit?.();
    location = next;
    await Promise.all([...listeners].map((fn) => fn({ location, action: { type }, options })));
  }
  function write(replace, href, state, options) {
    const next = entry(href, state, location.state.__TSR_index + (replace ? 0 : 1));
    return visit(next, replace ? 'REPLACE' : 'PUSH', () => driver.write(next, replace), undefined, options);
  }
  const go = (delta) => driver.go(delta, visit);
  return {
    get location() { return location; },
    get length() { return driver.length(); },
    createHref: driver.createHref ?? ((href) => href),
    canGoBack: () => location.state.__TSR_index > 0,
    // Canonicalizing a query belongs to the current visit. A regular replace
    // would issue a new key and start the same guards and loaders again.
    replaceHref(href) {
      location = parseHref(href, location.state);
      driver.write(location, true);
    },
    push: (href, state, options) => write(false, href, state, options),
    replace: (href, state, options) => write(true, href, state, options),
    go, back: () => go(-1), forward: () => go(1),
    block: (fn) => listen(blockers, fn),
    subscribe(fn) {
      if (!listeners.size) stop = driver.start?.(visit);
      listeners.add(fn);
      return () => { if (listeners.delete(fn) && !listeners.size) stop?.(); };
    },
    destroy() { ++attempt; stop?.(); listeners.clear(); blockers.clear(); },
  };
}

function checked(value) {
  if (isRedirect(value) || isNotFound(value)) throw value;
  return value;
}

function searchOf(validator, search) {
  if (!validator) return search;
  if (validator['~standard']) {
    const result = validator['~standard'].validate(search);
    if (result.then) throw new Error('Search validation must be synchronous');
    if (result.issues) throw new Error(result.issues.map((issue) => issue.message).join(', '));
    return { ...search, ...result.value };
  }
  return { ...search, ...(typeof validator === 'function' ? validator(search) : validator.parse(search)) };
}

function scrollTargets(options) {
  return [window, ...(options.scrollToTopSelectors ?? []).map((selector) =>
    typeof selector === 'function' ? selector() : document.querySelector(selector))];
}

export function createRouter(options) {
  const urls = makeUrls(options.routeTree, options.basepath);
  const history = options.history ?? (typeof window === 'undefined' ? createMemoryHistory() : createBrowserHistory());
  const current = () => urls.parseLocation(history.location.href, history.location.state);
  const listeners = new Set(), events = new Map(), offsets = new Map();
  let state = { location: current(), matches: [], isLoading: true, status: 'pending', showPending: true };
  let active, unsubscribe, pending;
  // Only a mounted fallback starts the minimum. A fast loader or a router
  // used without React must never wait for a screen nobody saw.
  function pendingShown(match) {
    if (match.abortController !== active || pending?.id === match.id) return;
    const route = urls.routesById[match.routeId].options;
    const minimum = route.pendingMinMs ?? options.defaultPendingMinMs ?? 0;
    const screen = pending = { id: match.id };
    if (minimum > 0) screen.wait = new Promise((done) => {
      const timeout = setTimeout(() => { screen.wait = undefined; done(); }, minimum);
      active.signal.addEventListener('abort', () => { clearTimeout(timeout); done(); }, { once: true });
    });
  }
  function publish(patch) {
    state = { ...state, ...patch };
    // A cold visit has no previous page. Ancestors that are already mounted
    // must see the same route chain through router.state as through hooks.
    if (!state.resolvedLocation && state.pendingMatches) state.matches = state.pendingMatches;
    for (const notify of listeners) notify();
  }
  function emit(type, change) {
    for (const fn of events.get(type) ?? []) fn({ ...change, type });
  }
  function start() {
    unsubscribe ??= history.subscribe(({ action, options: move }) => resolve(current(), action.type, move));
  }
  const buildLocation = (move) => urls.buildLocation(move, state.location);
  async function navigate(move) {
    start();
    const next = buildLocation(move);
    if (!next.publicHref) throw new Error('Invalid navigation address');
    if (next.external || (move.reloadDocument && typeof window !== 'undefined')) {
      if (typeof window === 'undefined') throw new Error('External navigation needs a browser');
      window.location[move.replace ? 'replace' : 'assign'](next.publicHref);
      return;
    }
    await history[move.replace ? 'replace' : 'push'](next.publicHref, next.state, move);
  }

  async function resolve(location, action, move = {}) {
    active?.abort();
    pending = undefined;
    const abortController = active = new AbortController();
    const { signal } = abortController;
    const { resolvedLocation: fromLocation, matches: previous } = state;
    const { matchedRoutes: routes, routeParams: params, foundRoute } = urls.getMatchedRoutes(location.pathname);
    const missing = (!foundRoute && location.pathname !== '/') || Object.hasOwn(params, '**');
    // A partial leaf has no outlet for a missing child. Do not run that page's loader.
    if (missing && foundRoute && !foundRoute.children?.length) routes.pop();
    // Validate from parent to child. Each route keeps its inherited defaults
    // even if search middleware removes those values from the address bar.
    const searches = [];
    let invalid;
    try {
      let search = location.search;
      for (const route of routes) {
        search = searchOf(route.options.validateSearch, search);
        searches.push(search);
      }
      const query = defaultStringifySearch(applySearchMiddleware(routes, search));
      if (query !== defaultStringifySearch(location.search)) {
        const url = new URL(location.publicHref, 'https://spacepress.invalid');
        url.search = query;
        history.replaceHref(url.pathname + url.search + url.hash);
        location = current();
      }
    } catch (error) {
      invalid = { index: Math.min(searches.length, routes.length - 1), error };
    }
    const change = { fromLocation, toLocation: location, pathChanged: fromLocation?.pathname !== location.pathname,
      hrefChanged: fromLocation?.href !== location.href, hashChanged: fromLocation?.hash !== location.hash };
    if (action) emit('onBeforeNavigate', change);
    emit('onBeforeLoad', change);
    if (fromLocation && action && options.scrollRestoration && typeof window !== 'undefined') {
      offsets.set(fromLocation.state.__TSR_key, scrollTargets(options).map((el) =>
        el && [el.scrollX ?? el.scrollLeft, el.scrollY ?? el.scrollTop]));
    }
    const parts = location.pathname.split('/');
    const matches = routes.map((route, index) => {
      const path = route.fullPath.replace(/\/$/, '');
      const pathname = path.endsWith('/$') ? location.pathname : parts.slice(0, path.split('/').length).join('/') || '/';
      const id = route.id + ':' + pathname;
      const old = previous[index];
      const prior = old?.id === id && old.status === 'success' ? old : undefined;
      return { id, index, routeId: route.id, fullPath: route.fullPath, pathname, params, search: searches[index] ?? location.search,
        status: prior ? 'success' : 'pending', cause: prior ? 'stay' : 'enter', staticData: route.options.staticData ?? {},
        loaderData: prior?.loaderData, context: prior?.context, abortController };
    });
    const first = matches.find((match) => match.status === 'pending');
    const delay = first && (routes[first.index].options.pendingMs ?? options.defaultPendingMs ?? 1000);
    const snapshot = () => matches.map((match) => ({ ...match }));
    publish({ location, status: 'pending', isLoading: true, pendingMatches: snapshot(),
      showPending: !fromLocation || delay === 0 });
    const timer = fromLocation && delay > 0 && Number.isFinite(delay) ? setTimeout(() => {
      if (!signal.aborted) publish({ showPending: true });
    }, delay) : undefined;
    signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
    // On a direct visit, load descendants while the parent's fallback is
    // visible. When it can leave, reveal only the latest unfinished child.
    function showProgress() {
      if (!signal.aborted && matches.some((item) => item.status === 'pending')) {
        publish({ pendingMatches: snapshot() });
      }
    }
    let index = 0;
    async function prepare() {
      let context = options.context ?? {};
      for (index = 0; index < matches.length; index++) {
        if (invalid?.index === index) throw invalid.error;
        const match = matches[index], route = routes[index];
        if (route.lazyFn) {
          const lazy = await route.lazyFn();
          if (signal.aborted) return;
          Object.assign(route.options, lazy.options);
          route.lazyFn = undefined;
        }
        const spec = route.options;
        const { search } = match;
        match.loaderDeps = spec.loaderDeps?.({ search });
        const input = { context, params, search, matches, location, navigate, buildLocation, route, abortController,
          deps: match.loaderDeps, cause: match.cause, preload: false };
        if (spec.context) context = { ...context, ...spec.context(input) };
        if (spec.beforeLoad) {
          const extra = checked(await spec.beforeLoad({ ...input, context }));
          if (signal.aborted) return;
          context = { ...context, ...extra };
        }
        match.context = context;
        if (spec.loader) {
          const before = previous[index];
          const args = { ...input, context, parentMatchPromise: Promise.resolve(matches[index - 1]) };
          const fresh = match.cause === 'stay' && !move.force &&
            JSON.stringify(match.loaderDeps) === JSON.stringify(before.loaderDeps);
          const reload = fresh && (typeof spec.shouldReload === 'function' ? spec.shouldReload(args) : spec.shouldReload);
          if (!fresh || (reload ?? Date.now() - before.updatedAt >= (spec.staleTime ?? options.defaultStaleTime ?? 0))) {
            const load = typeof spec.loader === 'function' ? spec.loader : spec.loader.handler;
            match.loaderData = checked(await load(args));
            if (signal.aborted) return;
            match.updatedAt = Date.now();
          } else match.updatedAt = before.updatedAt;
        }
        // Finish a split view before committing the navigation. Scroll restoration
        // and onResolved listeners expect the new page to be ready to render.
        if (spec.loadComponent && !spec.component) {
          const component = await spec.loadComponent();
          if (signal.aborted) return;
          if (!component) throw new Error('Missing component for ' + route.id);
          spec.component = component;
        }
        match.status = 'success';
        if (!fromLocation && index + 1 < matches.length) {
          if (pending?.wait) pending.wait.then(showProgress);
          else showProgress();
        }
        if (signal.aborted) return;
      }
      if (missing) {
        const boundary = routes.findLastIndex((route) => route.options.notFoundComponent);
        if (boundary >= 0) matches.length = boundary + 1;
        matches.at(-1).globalNotFound = true;
      }
    }
    function fail(error) {
      if (isRedirect(error)) throw error;
      matches.length = index + 1;
      if (isNotFound(error)) {
        const boundary = matches.findLast((match) => error.routeId
          ? match.routeId === error.routeId : routes[match.index].options.notFoundComponent);
        if (boundary) matches.length = boundary.index + 1;
        error = { ...error, routeId: matches.at(-1).routeId };
        if (matches.length === 1) {
          Object.assign(matches[0], { error, status: 'success', globalNotFound: true });
          return;
        }
      }
      Object.assign(matches.at(-1), { error, status: isNotFound(error) ? 'notFound' : 'error', globalNotFound: false });
    }
    try {
      await prepare().catch(fail);
      if (signal.aborted) return;
      // Successful layouts still supply metadata when a descendant failed.
      for (index = 0; index < matches.length; index++) {
        const match = matches[index], head = routes[index].options.head;
        if (!head || match.status !== 'success') continue;
        const tags = await head({ ...match, match, matches, location });
        if (signal.aborted) return;
        if (tags) for (const name of ['meta', 'links', 'scripts', 'styles']) match[name] = tags[name];
      }
    } catch (error) {
      if (signal.aborted) return;
      if (isRedirect(error)) {
        const redirects = (move.redirects ?? 0) + 1;
        if (redirects <= 16) return navigate({ ...error.options, replace: true, ignoreBlocker: true, redirects });
        error = new Error('Too many redirects');
      }
      fail(error);
    } finally { clearTimeout(timer); }
    if (signal.aborted) return;
    if (pending?.wait) {
      await pending.wait;
      if (signal.aborted) return;
    }
    for (const old of previous) if (matches[old.index]?.id !== old.id) urls.routesById[old.routeId].options.onLeave?.(old);
    publish({ matches, location, resolvedLocation: location, pendingMatches: undefined,
      status: 'idle', isLoading: false, showPending: false });
    emit('onLoad', change);
    emit('onResolved', change);
    if (action && move.resetScroll !== false && typeof window !== 'undefined') window.requestAnimationFrame(() => {
      if (signal.aborted) return;
      const saved = offsets.get(location.state.__TSR_key);
      const target = location.hash && document.getElementById(location.hash);
      if (target && move.hashScrollIntoView !== false) target.scrollIntoView();
      else scrollTargets(options).forEach((el, i) => el?.scrollTo?.({
        left: saved?.[i]?.[0] ?? 0, top: saved?.[i]?.[1] ?? 0, behavior: options.scrollRestorationBehavior ?? 'auto',
      }));
    });
  }

  return {
    ...urls, history, options, pendingShown, routeTree: options.routeTree, buildLocation, navigate,
    get state() { return state; },
    get latestLocation() { return state.location; },
    load() { start(); return resolve(current()); },
    invalidate() { return resolve(current(), undefined, { force: true }); },
    update(next) { Object.assign(options, next); },
    block: (fn) => history.block(fn),
    subscribeState: (fn) => listen(listeners, fn),
    subscribe(name, fn) {
      if (!events.has(name)) events.set(name, new Set());
      return listen(events.get(name), fn);
    },
    destroy() { active?.abort(); unsubscribe?.(); unsubscribe = undefined; },
  };
}
