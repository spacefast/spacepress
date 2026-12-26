import type { ComponentClass, ComponentProps, ComponentType, ReactNode } from 'react';

// The app augments these interfaces from its route tree and router entry.
export interface FileRoutesByPath {}
export interface Register {}
export interface HistoryState {}
export interface StaticDataRouteOption {}
export type SearchSchemaInput = { __TSearchSchemaInput__?: 'TSearchSchemaInput' };
export type AnySchema = Record<string, unknown>;
export type RegisteredRouter = Register extends { router: infer R } ? R : AnyRouter;

type Params = Record<string, string>;
type Capture<S> = S extends '$' ? '_splat' : S extends `$${infer Key}` ? Key : never;
type Keys<S> = S extends `${infer Head}/${infer Tail}` ? Capture<Head> | Keys<Tail> : Capture<S>;
type RouteParams<I> = string extends I ? Params : Record<Keys<I>, string>;
type FileId = [keyof FileRoutesByPath] extends [never] ? string : keyof FileRoutesByPath;
type Entry<I> = I extends keyof FileRoutesByPath ? FileRoutesByPath[I] : never;
type Parent<I> = Entry<I> extends { parentRoute: { types: infer T } } ? T : {};
type Inherited<I, K> = K extends keyof Parent<I> ? Parent<I>[K] : {};
type Contribution<T> = [Awaited<T>] extends [never] ? {} : Awaited<T> extends object ? Awaited<T> : {};

export type RouteIds<Tree> = Tree extends { fileTypes: { id: infer Id } } ? Id : keyof FileRoutesByPath | '__root__';
type TypedRoute = { types: { fullSearchSchema: unknown } };
export type RouteById<Tree, I> = I extends keyof FileRoutesByPath
  ? FileRoutesByPath[I] extends { preLoaderRoute: infer R extends TypedRoute } ? R : never
  : I extends '__root__' ? Extract<Tree, TypedRoute> : Route<string, AnySchema, AnySchema, unknown, unknown>;
type RegisteredRoute<I> = RouteById<RegisteredRouter['routeTree'], I>;
type Field<I, K> = RegisteredRoute<I> extends { types: infer T } ? K extends keyof T ? T[K] : never : never;

export interface ParsedLocation {
  href: string;
  publicHref: string;
  external: boolean;
  pathname: string;
  params: Params;
  state: HistoryState & { __TSR_key?: string; __TSR_index: number };
  hash: string;
  search: AnySchema;
  searchStr: string;
}
type Change<T> = T | boolean | ((previous: T) => T);
type ByPath = RegisteredRouter['routeTree'] extends { fileTypes: { fileRoutesByFullPath: infer Map } } ? Map : {};
type SearchAt<F> = F extends keyof ByPath ? ByPath[F] extends { types: { fullSearchSchema: infer S } } ? S : AnySchema : AnySchema;
interface Destination<F extends string = string, S = SearchAt<F>> {
  to?: string;
  href?: string;
  from?: F;
  params?: Change<Partial<Params>>;
  search?: AnySchema | boolean | ((previous: S) => AnySchema);
  state?: Change<HistoryState>;
  hash?: Change<string>;
  replace?: boolean;
  resetScroll?: boolean;
  reloadDocument?: boolean;
  ignoreBlocker?: boolean;
  hashScrollIntoView?: boolean | ScrollIntoViewOptions;
}
type NavigateFn = <F extends string = string>(options: Destination<F>) => Promise<void>;
export function defaultParseSearch(query: string): AnySchema;
export function defaultStringifySearch(search: AnySchema): string;
type Middleware = (args: { search: AnySchema; next(search: AnySchema): AnySchema }) => AnySchema;
export function stripSearchParams<S extends object>(defaults: Partial<S> | (keyof S)[] | true): Middleware;
export function redirect(options: Destination & { statusCode?: number; throw?: boolean }): { options: Destination };
export function notFound(options?: { data?: unknown; routeId?: string; throw?: boolean }): NotFoundRouteProps;
export function isRedirect(value: unknown): value is ReturnType<typeof redirect>;
export function isNotFound(value: unknown): value is ReturnType<typeof notFound>;

export interface ErrorComponentProps { error: Error; reset(): void; info?: { componentStack: string } }
export interface NotFoundRouteProps { data?: unknown; routeId?: string }
interface Match<I extends string = string, C = AnySchema, S = AnySchema, D = unknown, L = unknown> {
  id: string;
  routeId: I;
  pathname: string;
  params: RouteParams<I>;
  staticData: StaticDataRouteOption;
  status: 'pending' | 'success' | 'error' | 'notFound' | 'redirected';
  context: C;
  search: S;
  loaderData: D;
  loaderDeps: L;
  error?: unknown;
  meta?: AnySchema[];
}
interface Load<I extends string, C, S, L> {
  params: RouteParams<I>;
  context: C;
  search: S;
  deps: L;
  preload: boolean;
  cause: 'enter' | 'stay' | 'preload';
  abortController: AbortController;
  location: ParsedLocation;
  matches: Match[];
  navigate: NavigateFn;
  buildLocation(options: Destination): ParsedLocation;
  route: Node;
}
interface Screens {
  // Avoid evaluating a screen's return type while inferring the route its hooks use.
  component?: ((props: {}) => void) | ComponentClass;
  loadComponent?: () => Promise<NonNullable<Screens['component']>>;
  pendingComponent?: ComponentType;
  errorComponent?: ComponentType<ErrorComponentProps>;
  notFoundComponent?: ComponentType<NotFoundRouteProps>;
  shellComponent?: ComponentType<{ children: ReactNode }>;
}
interface Options<I extends string, C, S, B, D, L, OwnSearch = S> extends Screens {
  staticData?: StaticDataRouteOption;
  validateSearch?: { validate(search: AnySchema): OwnSearch }['validate'] | { parse(search: unknown): OwnSearch };
  search?: { middlewares?: Middleware[] };
  loaderDeps?: (args: { search: S }) => L;
  beforeLoad?: (args: Load<I, C, S, unknown>) => B;
  loader?: ((args: Load<I, C & Contribution<B>, S, L>) => D) | { handler(args: Load<I, C & Contribution<B>, S, L>): D };
  shouldReload?: boolean | ((args: Load<I, C & Contribution<B>, S, L>) => boolean | undefined);
  remountDeps?: (args: { params: RouteParams<I>; search: S; deps: L }) => unknown;
  head?: (args: {
    match: Match<I, C & Contribution<B>, S, Awaited<D>, L>;
    matches: Match[];
    params: RouteParams<I>;
    loaderData: Awaited<D>;
    location: ParsedLocation;
  }) => object;
  onLeave?: (match: Match<I, C & Contribution<B>, S, Awaited<D>, L>) => void;
  pendingMs?: number;
  pendingMinMs?: number;
  gcTime?: number;
  staleTime?: number;
  ssr?: boolean | 'data-only';
  preload?: boolean;
  caseSensitive?: boolean;
  codeSplitGroupings?: string[][];
}
type Select<T, R> = { select?: (value: T) => R; structuralSharing?: boolean };
type Hook<T> = <R = T>(options?: Select<T, R>) => R;
interface Hooks<I extends string, C, S, D, L> {
  id: I;
  useMatch: Hook<Match<I, C, S, D, L>>;
  useParams: Hook<RouteParams<I>>;
  useRouteContext: Hook<C>;
  useSearch: Hook<S>;
  useLoaderData: Hook<D>;
  useLoaderDeps: Hook<L>;
  useNavigate(): (options: Destination<string, S>) => Promise<void>;
}
interface Node {
  id: string;
  path?: string;
  fullPath: string;
  to: string;
  options: Screens & { staticData?: StaticDataRouteOption };
}
interface Route<I extends string, C, S, D, L, Spec extends Screens = Screens> extends Node, Hooks<I, C, S, D, L> {
  id: I;
  options: Spec & { component?: ComponentType };
  types: { context: C; fullSearchSchema: S; loaderData: D; loaderDeps: L };
  update(options: { id?: string; path?: string; getParentRoute?: () => Node }): this;
  addChildren(children: Node[] | Record<string, Node>): this;
  _addFileChildren(children: object): this;
  _addFileTypes<T>(): this & { fileTypes: T };
  lazy(load: () => Promise<unknown>): this;
}
type Define<I extends string, C, P> = <S = {}, B = void, D = undefined, L = {}>(
  ...args: I extends '__root__' ? [options?: Options<I, C, P & S, B, D, L, S>] : [options: Options<I, C, P & S, B, D, L, S>]
) => Route<I, C & Contribution<B>, P & S, Awaited<D>, L, Options<I, C, P & S, B, D, L, S>>;
export function createRootRouteWithContext<C>(): Define<'__root__', C, {}>;
export const createRootRoute: Define<'__root__', {}, {}>;
export function createFileRoute<I extends FileId>(id: I): Define<I, Inherited<I, 'context'>, Inherited<I, 'fullSearchSchema'>>;
type ChildId<P, I> = `${P extends '__root__' ? '' : P & string}/${I extends `/${infer Part}` ? Part : I & string}`;
export function createRoute<P extends Node & { types: { context: object; fullSearchSchema: object } }, I extends string, S = {}, B = void, D = undefined, L = {}>(
  options: Options<ChildId<P['id'], I>, P['types']['context'], S, B, D, L> & { path?: I; id?: I; getParentRoute: () => P },
): Route<ChildId<P['id'], I>, P['types']['context'] & Contribution<B>, P['types']['fullSearchSchema'] & S, Awaited<D>, L>;
export const createLazyRoute: typeof createFileRoute;
export function getRouteApi<I extends FileId | '__root__'>(id: I): Hooks<I, Field<I, 'context'>, Field<I, 'fullSearchSchema'>, Field<I, 'loaderData'>, Field<I, 'loaderDeps'>>;

interface HistoryLocation extends Pick<ParsedLocation, 'href' | 'pathname' | 'hash' | 'state'> { search: string }
interface HistoryMove { current: HistoryLocation; next: HistoryLocation; action: string }
export interface RouterHistory {
  location: HistoryLocation;
  length: number;
  destroy(): void;
  createHref(href: string): string;
  canGoBack(): boolean;
  back(): void;
  forward(): void;
  go(distance: number): void;
  push(href: string, state?: HistoryState): void;
  replace(href: string, state?: HistoryState): void;
  block(fn: (move: HistoryMove) => boolean | Promise<boolean>): () => void;
  subscribe(listener: (event: { action: { type: string }; location: HistoryLocation }) => void): () => void;
}
export function createMemoryHistory(options?: { initialEntries?: string[]; initialIndex?: number }): RouterHistory;
export function createBrowserHistory(options?: {
  window?: Window;
  parseLocation?: () => HistoryLocation;
  createHref?: (href: string) => string;
}): RouterHistory;
export function parseHref(href: string, state?: HistoryState): HistoryLocation;
interface RouterOptions<Tree> {
  defaultSsr?: boolean | 'data-only';
  routeTree: Tree;
  history?: RouterHistory;
  context?: object;
  basepath?: string;
  defaultStaleTime?: number;
  defaultPreload?: false | 'intent' | 'render' | 'viewport';
  defaultPreloadStaleTime?: number;
  defaultPendingMs?: number;
  defaultPendingMinMs?: number;
  defaultPendingComponent?: Screens['pendingComponent'];
  defaultErrorComponent?: Screens['errorComponent'];
  defaultNotFoundComponent?: Screens['notFoundComponent'];
  scrollRestoration?: boolean;
  scrollRestorationBehavior?: ScrollBehavior;
  scrollToTopSelectors?: (string | (() => Element | null | undefined))[];
}
interface RouterState {
  matches: Match[];
  pendingMatches?: Match[];
  location: ParsedLocation;
  resolvedLocation?: ParsedLocation;
  status: 'idle' | 'pending';
  isLoading: boolean;
  showPending: boolean;
}
interface RouterEvent {
  toLocation: ParsedLocation;
  fromLocation?: ParsedLocation;
  pathChanged: boolean;
  hrefChanged: boolean;
  hashChanged: boolean;
}
export interface AnyRouter<Tree = Node> {
  routeTree: Tree;
  options: RouterOptions<Tree>;
  history: RouterHistory;
  state: RouterState;
  latestLocation: ParsedLocation;
  routesById: Record<string, Node>;
  routesByPath: Record<string, Node>;
  getMatchedRoutes(path: string): [Node[], Params, Node | undefined] & { matchedRoutes: Node[]; routeParams: Params; foundRoute?: Node };
  buildLocation(options: Destination): ParsedLocation;
  navigate: NavigateFn;
  load(): Promise<void>;
  destroy(): void;
  subscribeState(listener: () => void): () => void;
  block: RouterHistory['block'];
  invalidate(): Promise<void>;
  update(options: Partial<RouterOptions<Tree>>): void;
  subscribe(event: string, callback: (event: RouterEvent) => void): () => void;
}
export function createRouter<O extends RouterOptions<Node>>(options: O): AnyRouter<O['routeTree']> & { options: O };
export function useRouter(options: { warn: false }): RegisteredRouter | undefined;
export function useRouter(): RegisteredRouter;
export const useRouterState: Hook<RouterState>;
export const useLocation: Hook<ParsedLocation>;
type KnownMatch<I extends string> = I extends string ? MatchAt<I> : never;
export const useMatches: Hook<KnownMatch<FileId | '__root__'>[]>;
export function useNavigate(options?: { from?: string }): NavigateFn;
export function useCanGoBack(): boolean;
type Scope<I, Throw> = { from?: I; strict?: boolean; shouldThrow?: Throw };
type Scoped<K> = {
  <I extends string, R = never, Throw extends boolean = true>(
    options: Scope<I, Throw> & { select: (value: Field<I, K>) => R },
  ): Throw extends true ? R : R | undefined;
  <I extends string = string, Throw extends boolean = true>(
    options?: Scope<I, Throw>,
  ): Throw extends true ? Field<I, K> : Field<I, K> | undefined;
};
export const useSearch: Scoped<'fullSearchSchema'>;
export const useRouteContext: Scoped<'context'>;
export const useLoaderData: Scoped<'loaderData'>;
export const useLoaderDeps: Scoped<'loaderDeps'>;
export function useParams<I extends string = string, R = RouteParams<I>, Throw extends boolean = true>(
  options?: Scope<I, Throw> & Select<RouteParams<I>, R>,
): Throw extends true ? R : R | undefined;
type MatchAt<I extends string> = Match<I, Field<I, 'context'>, Field<I, 'fullSearchSchema'>, Field<I, 'loaderData'>, Field<I, 'loaderDeps'>>;
export function useMatch<I extends string = string, R = MatchAt<I>, Throw extends boolean = true>(
  options?: Scope<I, Throw> & Select<MatchAt<I>, R>,
): Throw extends true ? R : R | undefined;
export function useBlocker(options: {
  shouldBlockFn(args: HistoryMove): boolean | Promise<boolean>;
  enableBeforeUnload?: boolean | (() => boolean);
  withResolver?: boolean;
}): { status: 'blocked' | 'idle'; proceed?: () => void; reset?: () => void };

type Anchor = ComponentProps<'a'>;
export type LinkProps<F extends string = string> = Destination<F> & Omit<Anchor, 'children'> & {
  children?: ReactNode | ((state: { isActive: boolean; isTransitioning: boolean }) => ReactNode);
  activeOptions?: { exact?: boolean; includeSearch?: boolean; includeHash?: boolean };
  activeProps?: Anchor | (() => Anchor);
  inactiveProps?: Anchor | (() => Anchor);
  preload?: boolean | 'intent' | 'render' | 'viewport';
  preloadDelay?: number;
  disabled?: boolean;
};
export function Link<F extends string = string>(props: LinkProps<F>): ReactNode;
export function createLink<P>(anchor: ComponentType<P>): ComponentType<Omit<P, keyof LinkProps> & LinkProps>;
export function useLinkProps(options: LinkProps): Anchor;
export const Navigate: ComponentType<Destination>;
export const Outlet: ComponentType;
export function RouterProvider(props: { router: AnyRouter }): ReactNode;
export function RouterContextProvider(props: { router: AnyRouter; children?: ReactNode }): ReactNode;
export const ClientOnly: ComponentType<{ children?: ReactNode; fallback?: ReactNode }>;
interface Tag { tag: string; attrs?: AnySchema; children?: ReactNode }
export function useTags(): Tag[];
export const Asset: ComponentType<Tag>;
export const HeadContent: ComponentType;
export const Scripts: ComponentType;
