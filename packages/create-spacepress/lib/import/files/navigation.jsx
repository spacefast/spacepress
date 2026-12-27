// React bindings for the SpacePress route tree. Every page mounts the same
// provider, so a client navigation can keep its parent layouts mounted.
import React, { Component, Suspense, createContext, forwardRef, memo, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
export * from './transitions.js';
export { defaultParseSearch, defaultStringifySearch, stripSearchParams } from './urls.js';

const Router = createContext(null);
const Depth = createContext(-1);
const select = (value, options) => options?.select ? options.select(value) : value;

export function useRouter({ warn = true } = {}) {
  const router = useContext(Router)?.router;
  if (!router && warn) throw new Error('Navigation requires a RouterProvider');
  return router;
}

// The URL changes before route data is ready. Subscribe to the selected value
// so a pending URL cannot restart effects that depend on the displayed match.
export function useRouterState({ select } = {}) {
  const { router, read } = useContext(Router);
  const snapshot = useMemo(() => {
    let previous, result;
    return () => {
      const current = read();
      if (current !== previous) {
        result = select ? select(current) : current;
        previous = current;
      }
      return result;
    };
  }, [read, select]);
  return useSyncExternalStore(router.subscribeState, snapshot, snapshot);
}
export function useMatches(options) { return useRouterState({ select: state => select(state.matches, options) }); }
export function useLocation(options) { return useRouterState({ select: state => select(state.location, options) }); }
export function useCanGoBack() {
  const router = useRouter();
  const location = useLocation();
  return router.history.canGoBack?.() ?? (location.state?.__TSR_index > 0);
}

function useValue(options, key) {
  const matches = useMatches();
  const index = useContext(Depth);
  const match = options?.from ? matches.find((item) => item.routeId === options.from)
    : options?.strict === false || index < 0 ? matches.at(-1) : matches[index];
  if (!match) {
    if (options?.shouldThrow === false) return;
    throw new Error('No active route for ' + (options?.from ?? 'this component'));
  }
  return select(key ? match[key] : match, options);
}
export function useMatch(options) { return useValue(options); }
export function useSearch(options) { return useValue(options, 'search'); }
export function useParams(options) { return useValue(options, 'params'); }
export function useLoaderData(options) { return useValue(options, 'loaderData'); }
export function useLoaderDeps(options) { return useValue(options, 'loaderDeps'); }
export function useRouteContext(options) { return useValue(options, 'context'); }
export function useNavigate({ from } = {}) {
  const router = useRouter();
  return useCallback((options) => router.navigate({ from, ...options }), [router, from]);
}

export function getRouteApi(id) {
  return {
    id,
    useMatch(options) { return useMatch({ from: this.id, ...options }); },
    useSearch(options) { return useSearch({ from: this.id, ...options }); },
    useParams(options) { return useParams({ from: this.id, ...options }); },
    useLoaderData(options) { return useLoaderData({ from: this.id, ...options }); },
    useLoaderDeps(options) { return useLoaderDeps({ from: this.id, ...options }); },
    useRouteContext(options) { return useRouteContext({ from: this.id, ...options }); },
    useNavigate() { return useNavigate({ from: useRouter().routesById[this.id]?.fullPath }); },
  };
}

export function createRoute(options) {
  return {
    ...getRouteApi(options.id),
    options,
    children: [],
    // Assign only the new keys. Spreading options would read pending-time getters too early.
    update(next) { Object.assign(this.options, next); return this; },
    addChildren(children) { this.children = Object.values(children); return this; },
    _addFileChildren(children) { return this.addChildren(children); },
    _addFileTypes() { return this; },
    lazy(load) { this.lazyFn = load; return this; },
  };
}
export function createRootRoute(options = {}) {
  return Object.assign(createRoute(options), { id: '__root__', isRoot: true });
}
export const createRootRouteWithContext = () => createRootRoute;
export const createFileRoute = (id) => (options) => Object.assign(createRoute(options), { id });
export const createLazyRoute = createFileRoute;

function visibleState(state) {
  if (!state.showPending || !state.pendingMatches) return state;
  // Retain settled layout data while the incoming route shows its own fallback.
  const matches = state.pendingMatches.map((next, index) => {
    const current = state.matches[index];
    return next.status === 'success' && next.id === current?.id ? current : next;
  });
  return { ...state, matches };
}

export function RouterContextProvider({ router, children }) {
  const store = useMemo(() => {
    let previous, visible;
    return { router, read() {
      if (previous !== router.state) {
        previous = router.state;
        visible = visibleState(previous);
      }
      return visible;
    } };
  }, [router]);
  return <Router.Provider value={store}><Depth.Provider value={-1}>{children}</Depth.Provider></Router.Provider>;
}

export function RouterProvider({ router }) {
  useEffect(() => {
    if (!router.state.resolvedLocation) void router.load();
    return () => router.destroy();
  }, [router]);
  return <RouterContextProvider router={router}><HeadContent /><Outlet /></RouterContextProvider>;
}

class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromProps({ match }, state) {
    return state.match === match ? null : { match, error: null };
  }
  static getDerivedStateFromError(error) { return { error }; }
  reset = () => this.setState({ error: null });
  render() {
    const { children, fallback: Fallback, missing: NotFound } = this.props;
    const { error } = this.state;
    if (error?.isNotFound) return <NotFound data={error.data} />;
    return error ? <Fallback error={error} reset={this.reset} /> : children;
  }
}

function Failed() { return <h1>Unable to load this page</h1>; }
function Missing() { return <h1>Page not found</h1>; }

function PendingScreen({ router, match, children }) {
  useLayoutEffect(() => { router.pendingShown(match); }, [router, match]);
  return children;
}

export const Outlet = memo(function RouteOutlet() {
  const router = useRouter();
  const matches = useMatches();
  const depth = useContext(Depth) + 1;
  const match = matches[depth];
  const options = router.options;
  const Pending = options.defaultPendingComponent;
  if (!match) {
    if (!depth) return Pending ? <Pending /> : null;
    const parent = matches[depth - 1];
    if (!parent?.globalNotFound) return null;
    const NotFound = router.routesById[parent.routeId].options.notFoundComponent ?? options.defaultNotFoundComponent ?? Missing;
    return <NotFound data={parent.error?.data} />;
  }
  const route = router.routesById[match.routeId].options;
  const View = route.component ?? Outlet;
  const ErrorView = route.errorComponent ?? options.defaultErrorComponent ?? Failed;
  const NotFound = route.notFoundComponent ?? options.defaultNotFoundComponent ?? Missing;
  const Waiting = route.pendingComponent ?? Pending;
  const fallback = Waiting ? <Waiting /> : null;
  let content = <View />;
  if (match.status === 'error') {
    content = <ErrorView error={match.error} reset={router.invalidate} />;
  } else if (match.status === 'notFound' && !match.globalNotFound) {
    content = <NotFound data={match.error?.data} />;
  } else if (match.status === 'pending') {
    content = Waiting && <PendingScreen router={router} match={match}>{fallback}</PendingScreen>;
  }
  const deps = match.status === 'success' ? route.remountDeps?.({ ...match, deps: match.loaderDeps }) : undefined;
  const key = match.routeId + (deps === undefined ? '' : JSON.stringify(deps));
  return <Depth.Provider value={depth}>
    <Boundary key={key} match={match} fallback={ErrorView} missing={NotFound}>
      <Suspense fallback={fallback}>{content}</Suspense>
    </Boundary>
  </Depth.Provider>;
});

export function ClientOnly({ children }) { return children; }
export function Navigate(options) {
  const navigate = useNavigate();
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) { sent.current = true; void navigate(options); }
  }, [navigate, options]);
  return null;
}

function activeLink(here, next, { exact, includeHash, includeSearch = true } = {}) {
  const path = next.pathname.replace(/\/$/, '');
  const current = here.pathname.replace(/\/$/, '');
  if (current !== path && (exact || !current.startsWith(path + '/'))) return false;
  if (includeHash && here.hash !== next.hash) return false;
  if (!includeSearch) return true;
  if (exact && Object.keys(here.search).length !== Object.keys(next.search).length) return false;
  return Object.keys(next.search).every((key) => JSON.stringify(here.search[key]) === JSON.stringify(next.search[key]));
}
export function useLinkProps({
  to, href, from, params, search, hash, state, replace, resetScroll, hashScrollIntoView,
  reloadDocument, ignoreBlocker, viewTransition, preload, preloadDelay, activeOptions,
  activeProps, inactiveProps, disabled, onClick, children, ...rest
}) {
  const router = useRouter();
  const { location: here, isLoading } = useRouterState();
  const options = { to, href, from, params, search, hash, state, replace, resetScroll, hashScrollIntoView, reloadDocument, ignoreBlocker, viewTransition };
  const next = router.buildLocation(options);
  const url = next.publicHref ?? next.href;
  const isActive = !next.external && activeLink(here, next, activeOptions);
  const isTransitioning = isLoading && !next.external && here.publicHref === url;
  const extra = isActive ? activeProps : inactiveProps;
  const props = typeof extra === 'function' ? extra() : extra;
  return {
    ...rest, ...props,
    className: [rest.className, props?.className].filter(Boolean).join(' ') || undefined,
    style: props?.style ? { ...rest.style, ...props.style } : rest.style,
    ...(isActive && { 'data-status': 'active', 'aria-current': 'page' }),
    ...(isTransitioning && { 'data-transitioning': 'transitioning' }),
    ...(disabled && { 'aria-disabled': true, role: 'link' }),
    href: disabled ? undefined : url || undefined,
    children: typeof children === 'function' ? children({ isActive, isTransitioning }) : children,
    onClick(event) {
      if (disabled || !url) { event.preventDefault(); return; }
      onClick?.(event);
      const link = event.currentTarget;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
          (link.target && link.target !== '_self') || link.hasAttribute('download') || next.external || reloadDocument) return;
      event.preventDefault();
      void router.navigate(options);
    },
  };
}
export function createLink(Anchor) {
  return forwardRef(function RouteLink(props, ref) {
    return <Anchor {...useLinkProps(props)} ref={ref} />;
  });
}
export const Link = createLink('a');

const idle = { status: 'idle' };
export function useBlocker(options) {
  const router = useRouter();
  const current = useRef(options);
  current.current = options;
  const [result, setResult] = useState(idle);
  useEffect(() => {
    let finish, attempt = 0;
    const release = router.block(async (move) => {
      const id = ++attempt;
      finish?.(true);
      const { shouldBlockFn, withResolver } = current.current;
      if (!await shouldBlockFn(move)) return false;
      if (!withResolver || id !== attempt) return true;
      return new Promise((resolve) => {
        const settle = (blocked) => {
          if (finish !== settle) return;
          finish = null;
          setResult(idle);
          resolve(blocked);
        };
        finish = settle;
        setResult({ status: 'blocked', ...move, proceed: () => settle(false), reset: () => settle(true) });
      });
    });
    const warn = (event) => {
      const { enableBeforeUnload } = current.current;
      if (typeof enableBeforeUnload === 'function' ? enableBeforeUnload() : enableBeforeUnload) {
        event.preventDefault();
        event.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', warn);
    return () => { ++attempt; release(); finish?.(true); window.removeEventListener('beforeunload', warn); };
  }, [router]);
  return result;
}

// Route metadata is inherited by name, with the most specific route winning.
export function useTags() {
  const matches = useMatches();
  return useMemo(() => {
    const tags = new Map();
    for (const match of matches) {
      for (const attrs of match.meta ?? []) {
        if ('title' in attrs) tags.set('title', { tag: 'title', children: attrs.title });
        else {
          const key = attrs.name ?? attrs.property ?? attrs.httpEquiv;
          if (key) tags.set('meta:' + key, { tag: 'meta', attrs });
        }
      }
      for (const attrs of match.links ?? []) {
        const key = attrs.rel === 'canonical' ? 'canonical' : JSON.stringify(attrs);
        tags.set('link:' + key, { tag: 'link', attrs });
      }
    }
    return [...tags.values()];
  }, [matches]);
}
export function Asset({ tag, attrs, children }) {
  useLayoutEffect(() => {
    if (tag === 'title') {
      const previous = document.title;
      document.title = children;
      return () => { if (document.title === children) document.title = previous; };
    }
    if (tag !== 'meta' && tag !== 'link') return;
    const names = tag === 'link' ? (attrs.rel === 'canonical' ? ['rel'] : ['rel', 'href']) : ['name', 'property', 'httpEquiv'];
    const keys = names.filter((key) => attrs[key] != null);
    const old = [...document.head.querySelectorAll(tag)].find((node) => keys.every((key) => node.getAttribute(key) === attrs[key]));
    if (old && Object.entries(attrs).every(([key, value]) => old.getAttribute(key) === value)) return;
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value != null) node.setAttribute(key, value);
    if (old) old.replaceWith(node); else document.head.append(node);
    return () => { if (old) node.replaceWith(old); else node.remove(); };
  }, [tag, attrs, children]);
  return null;
}
export function HeadContent() {
  return useTags().map((tag) => <Asset key={JSON.stringify(tag)} {...tag} />);
}
// SpacePress owns document scripts. There is no second client entry to inject.
export function Scripts() { return null; }
