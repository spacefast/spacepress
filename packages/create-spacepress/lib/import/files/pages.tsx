// Browser stand-ins for the Pages Router APIs this app used before SpacePress. Yours to edit or replace.
import { Children, Component, createContext, isValidElement, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { ComponentType, FormHTMLAttributes, ReactNode } from "react";
import { address, entry, mask, moves, navigate, type Address } from "./browser";

type Query = Record<string, string | string[] | undefined>;
type Options = { shallow?: boolean; scroll?: boolean; locale?: string | false };
const listeners = new Map<string, Set<(...args: any[]) => void>>();
const events = {
  on: (name: string, run: (...args: any[]) => void) => { listeners.set(name, (listeners.get(name) ?? new Set()).add(run)); },
  off: (name: string, run: (...args: any[]) => void) => { listeners.get(name)?.delete(run); },
  emit: (name: string, ...args: unknown[]) => { for (const run of listeners.get(name) ?? []) run(...args); },
};
moves.add((what, url) => {
  if (what === "cancel") events.emit("routeChangeError", Object.assign(new Error("Route Cancelled"), { cancelled: true }), url, { shallow: false });
  else events.emit(what === "start" ? "routeChangeStart" : "routeChangeComplete", url, { shallow: false });
});
const changed = new Set<() => void>();
const listen = (run: () => void) => {
  const update = () => { run(); };
  changed.add(run);
  window.addEventListener("popstate", update);
  window.addEventListener("hashchange", update);
  document.addEventListener("sp:navigated", update);
  return () => { changed.delete(run); window.removeEventListener("popstate", update); window.removeEventListener("hashchange", update); document.removeEventListener("sp:navigated", update); };
};
const current = () => window.location.pathname + window.location.search + window.location.hash;
// The browser keeps an entry's state when it reloads, and then the page of the address itself is open.
if (typeof window !== "undefined" && window.history.state?.spShown !== undefined) {
  const { spShown: _shown, spMask: _mask, ...state } = window.history.state;
  window.history.replaceState(state, "");
}
/** The search the page reads: the address's own, or the one of the `href` shown at that address. */
const search = (): string => window.history.state?.spMask ?? window.location.search;
const plain = (path: string) => path.replace(/(.)\/$/, "$1");
/** A `#` link adds an entry with no state, and the page still reads the search it is shown with. */
let masked: { at: string; state: object } | undefined;
function keepMask() {
  const at = window.location.pathname + window.location.search;
  const { state } = window.history;
  if (state?.spShown === undefined && masked?.at === at && entry !== "traverse") window.history.replaceState(masked.state, "");
  else masked = state?.spMask === undefined ? undefined : { at, state };
}
if (typeof window !== "undefined") {
  window.addEventListener("popstate", keepMask);
  document.addEventListener("sp:navigated", () => { masked = undefined; keepMask(); });
}
/** Adds an address for the page that is open. SpacePress's router reads `spShown` on Back. */
function stay(target: URL, url: string, replace: boolean, spMask?: string) {
  events.emit("routeChangeStart", url, { shallow: true });
  const { spMask: _was, ...state } = window.history.state ?? {};
  const spShown = state.spShown ?? window.location.pathname + window.location.search;
  window.history[replace ? "replaceState" : "pushState"]({ ...state, spShown, ...(spMask === undefined ? {} : { spMask }) }, "", target);
  keepMask();
  for (const run of changed) run();
  events.emit("routeChangeComplete", url, { shallow: true });
}
/** A page without data of its own can show another search at once. One with data asks the server for `as`. */
let open: { hasData: boolean } | undefined;
mask.open = (href, as, { replace = false }) => {
  const page = new URL(href, window.location.href);
  const target = new URL(as, window.location.href);
  const shown = new URL(window.history.state?.spShown ?? window.location.href, window.location.href);
  if (!open || open.hasData || page.origin !== shown.origin || plain(page.pathname) !== plain(shown.pathname) || plain(target.pathname) === plain(page.pathname)) return false;
  stay(target, target.pathname + target.search + target.hash, replace, page.search);
  return true;
};

/** Moves within a page keep it loaded, as shallow routing did. Any other move shows the next page. */
function go(href: Address, as: Address | undefined, options: Options | undefined, replace: boolean): Promise<boolean> {
  const url = address(as ?? href);
  const target = new URL(url, window.location.href);
  const same = target.origin === window.location.origin && target.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
  const inPage = Boolean(target.hash) && target.search === window.location.search;
  if (same && (options?.shallow || inPage)) {
    stay(target, url, replace, inPage ? window.history.state?.spMask : undefined);
  } else if (as === undefined || !mask.open?.(address(href), target.href, { replace })) navigate(target.href, { replace, scroll: options?.scroll });
  return Promise.resolve(true);
}
const actions = {
  push: (href: Address, as?: Address, options?: Options) => go(href, as, options, false),
  replace: (href: Address, as?: Address, options?: Options) => go(href, as, options, true),
  reload: () => window.location.reload(),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
  prefetch: (_href: string, ..._rest: unknown[]) => Promise.resolve(),
  beforePopState: (_run: unknown) => {},
  events,
};

type Route = { route: string; params: Query };
const RouteContext = createContext<Route>({ route: "/", params: {} });
const PagesRoute = RouteContext.Provider;

export type NextRouter = ReturnType<typeof usePagesRouter>;
export function usePagesRouter() {
  const { route, params } = useContext(RouteContext);
  const first = route.replace(/\[\[?(?:\.\.\.)?([^\]]+)\]\]?/g, (_all, name: string) => [params[name] ?? []].flat().map(encodeURIComponent).join("/"));
  const path = useSyncExternalStore(listen, current, () => first);
  const asked = useSyncExternalStore(listen, search, () => "");
  const [isReady, ready] = useState(false);
  useEffect(() => ready(true), []);
  return useMemo(() => {
    const query: Query = {};
    const given = new URLSearchParams(asked);
    for (const name of new Set(given.keys())) { const all = given.getAll(name); query[name] = all.length > 1 ? all : all[0]; }
    return { ...actions, route, pathname: route, query: { ...query, ...params } as Record<string, any>, asPath: path, basePath: "", isReady, isFallback: false, isPreview: false, locale: undefined as string | undefined, locales: undefined as string[] | undefined, defaultLocale: undefined as string | undefined };
  }, [path, asked, isReady, route, params]);
}
const Router = Object.assign({}, actions, { ready: (run: () => void) => run() });
Object.defineProperties(Router, { asPath: { get: current }, pathname: { get: () => window.location.pathname }, query: { get: () => Object.fromEntries(new URLSearchParams(window.location.search)) } });
export { Router };
export function withRouter(Inner: ComponentType<any>) {
  return function WithRouter(props: Record<string, unknown>) { return <Inner {...props} router={usePagesRouter()} />; };
}

/** What Next.js did around every page: the app, the page and its data. */
export function PageRoot({ json, app: Outer = App, page }: { json: string; app?: ComponentType<any>; page: ComponentType<any> }) {
  const { pageProps, route, params } = useMemo(() => JSON.parse(json) as { pageProps: Record<string, unknown> } & Route, [json]);
  const value = useMemo(() => ({ route, params }), [route, params]);
  useEffect(() => { const mine = { hasData: Object.keys(pageProps).length > 0 }; open = mine; return () => { if (open === mine) open = undefined; }; }, [pageProps]);
  return <PagesRoute value={value}><Routed app={Outer} page={page} pageProps={pageProps} /></PagesRoute>;
}
function Routed({ app: Outer, page, pageProps }: { app: ComponentType<any>; page: ComponentType<any>; pageProps: Record<string, unknown> }) {
  return <Outer Component={page} pageProps={pageProps} router={usePagesRouter()} />;
}
export class App extends Component<{ Component: ComponentType<any>; pageProps: any; router?: any }> {
  render(): ReactNode { const { Component: Page, pageProps } = this.props; return <Page {...pageProps} />; }
}

const ATTRIBUTES: Record<string, string> = { charSet: "charset", httpEquiv: "http-equiv", className: "class", crossOrigin: "crossorigin", hrefLang: "hreflang" };
/** Puts its children in the document's head once the page runs. Fixed titles are also in the HTML. */
export function Head({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const added: Element[] = [];
    const visit = (nodes: ReactNode): void => Children.forEach(nodes, (child) => {
      if (!isValidElement<Record<string, any>>(child)) return;
      if (typeof child.type !== "string") { visit(child.props.children); return; }
      const text = [child.props.children ?? []].flat(9).join("");
      if (child.type === "title") { document.title = text; return; }
      const key = child.type === "meta" ? (["name", "property", "httpEquiv"].find((name) => child.props[name])) : undefined;
      if (child.props.charSet) return;
      const tag = document.createElement(child.type);
      for (const [name, value] of Object.entries(child.props)) if (name !== "children" && name !== "dangerouslySetInnerHTML" && value != null && value !== false) tag.setAttribute(ATTRIBUTES[name] ?? name, value === true ? "" : String(value));
      const html = child.props.dangerouslySetInnerHTML?.__html ?? text;
      if (html) tag.textContent = html;
      if (key) document.head.querySelector(child.type + "[" + (ATTRIBUTES[key] ?? key) + "=" + JSON.stringify(child.props[key]) + "]")?.remove();
      document.head.append(tag);
      added.push(tag);
    });
    visit(children);
    return () => { for (const tag of added) tag.remove(); };
  });
  return null;
}
export function Script({ strategy: _strategy, onLoad, onReady, onError, children, dangerouslySetInnerHTML, src, id, ...rest }: Record<string, any>) {
  useEffect(() => {
    const key = id ?? src;
    if (key && document.querySelector("script[data-loaded-by=" + JSON.stringify(key) + "]")) { onReady?.(); return; }
    const tag = document.createElement("script");
    if (key) tag.dataset.loadedBy = key;
    if (id) tag.id = id;
    for (const [name, value] of Object.entries(rest)) if (value != null && value !== false) tag.setAttribute(ATTRIBUTES[name] ?? name, value === true ? "" : String(value));
    tag.addEventListener("load", (event) => { onLoad?.(event); onReady?.(); });
    if (onError) tag.addEventListener("error", onError);
    if (src) tag.src = src; else tag.textContent = dangerouslySetInnerHTML?.__html ?? [children ?? []].flat(9).join("");
    document.body.append(tag);
    if (!src) onReady?.();
  }, []);
  return null;
}
const MESSAGES: Record<number, string> = { 400: "Bad Request", 404: "This page could not be found", 405: "Method Not Allowed", 500: "Internal Server Error" };
export function ErrorPage({ statusCode = 404, title }: { statusCode?: number; title?: string; withDarkMode?: boolean }) {
  return <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif" }}><h1 style={{ fontSize: 20, fontWeight: 500 }}>{statusCode} | {title ?? MESSAGES[statusCode] ?? "An unexpected error has occurred"}</h1></div>;
}
export function Form({ action, replace: _replace, scroll: _scroll, prefetch: _prefetch, ...rest }: FormHTMLAttributes<HTMLFormElement> & { action: string; replace?: boolean; scroll?: boolean; prefetch?: unknown }) {
  return <form {...rest} action={action} />;
}
