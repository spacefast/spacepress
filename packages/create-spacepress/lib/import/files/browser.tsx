// Stands in for `next/navigation` and TanStack's router in the browser. tsconfig.json gives it that name.
// WordPress serves every page. Links and the router show the next one without loading a new document, so
// what the layout's components hold stays. An address with a query loads in full, unless a page declares
// each of its names in `search`: a plugin may act on it. Yours to edit or replace.
import { createContext, useContext, useMemo, useState, useSyncExternalStore } from "react";
import type { AnchorHTMLAttributes, ComponentType, Context, MouseEvent, ReactNode } from "react";

// A nested island redraws inside its own server element. Read that text once,
// before React replaces it. A later mount has no server text to preserve.
const Replacing = ((globalThis as unknown as Record<symbol, Context<Element | boolean>>)[Symbol.for("spacepress.replacing")] ??= createContext<Element | boolean>(false));
export function ServerYear({ marker }: { marker: string }) {
  const root = useContext(Replacing);
  const [year] = useState(() => {
    if (typeof root === "boolean") return;
    const element = root.querySelector(`[data-sp-year="${marker}"]`);
    if (element?.closest("[data-sp-react-island]") === root) return element.textContent?.match(/^[0-9]{4}$/)?.[0];
  });
  return <>{year ?? new Date().getFullYear()}</>;
}

const listen = (change: () => void) => {
  const events = ["popstate", "hashchange", "sp:navigated"] as const;
  for (const name of events) { window.addEventListener(name, change); document.addEventListener(name, change); }
  return () => { for (const name of events) { window.removeEventListener(name, change); document.removeEventListener(name, change); } };
};
/** The build draws a component for the page it is on, and says here which one that is. */
type Drawn = { path: string; read: boolean };
const drawing = () => (globalThis as unknown as Record<symbol, Drawn | undefined>)[Symbol.for("spacepress.address")];
const drawn = () => { const at = drawing(); if (at) at.read = true; return at?.path ?? "/"; };
/** Without its query, which the build can't know. React asks again right after the first render. */
const first = () => (typeof window === "undefined" ? drawn() : window.location.pathname);
const useAddress = () => useSyncExternalStore(listen, () => window.location.pathname + window.location.search, first);
const trimmed = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export const usePathname = () => trimmed(useAddress().split("?")[0]);
export function useSearchParams() {
  // The query is the visitor's own. As on a static page of Next.js, the Suspense boundary around this shows its fallback.
  if (drawing()) throw new Error("it reads the address's query outside of a Suspense boundary");
  const url = useAddress();
  const search = url.includes("?") ? url.slice(url.indexOf("?") + 1) : "";
  return useMemo(() => new URLSearchParams(search), [search]);
}
type Move = { replace?: boolean; scroll?: boolean; onComplete?: () => void };
/** Told when a move to another page starts, when that page is shown, and when another move or Back came first. */
type Step = "start" | "complete" | "cancel";
export const moves = new Set<(what: Step, address: string) => void>();
const tell = (what: Step, url: URL) => { for (const run of moves) run(what, url.pathname + url.search + url.hash); };
let cancel: (() => void) | undefined;
/** A new fragment also fires `popstate`, and isn't Back or Forward. */
export let entry: string | undefined;
const entries = typeof window === "undefined" ? undefined : (window as unknown as { navigation?: EventTarget }).navigation;
entries?.addEventListener("currententrychange", (event) => { entry = (event as Event & { navigationType?: string }).navigationType; });
/** The Pages Router's: shows `href` at another address, when that is the page already open. */
export const mask: { open?: (href: string, as: string, move: Move) => boolean } = {};
/** SpacePress's router takes this event and shows the page. Without it, or for another site, the browser loads it. */
export function navigate(href: string, { replace = false, scroll = true, onComplete }: Move = {}): void {
  const url = new URL(href, window.location.href);
  const here = window.location;
  const inPage = url.href.includes("#") && url.pathname === here.pathname && url.search === here.search;
  if (!inPage && url.origin === here.origin) {
    cancel?.();
    const end = (what: Step) => {
      document.removeEventListener("sp:navigated", shown);
      window.removeEventListener("popstate", left);
      cancel = undefined;
      if (what === "complete") onComplete?.();
      tell(what, url);
    };
    // `back`: SpacePress's router took Back, so `popstate` doesn't come here.
    const shown = (event: Event) => { const { asked, back } = (event as CustomEvent).detail ?? {}; if (asked === url.href) end("complete"); else if (back) end("cancel"); };
    const left = (event: PopStateEvent) => { if (entries ? entry === "traverse" : event.state !== null) end("cancel"); };
    cancel = () => end("cancel");
    tell("start", url);
    document.addEventListener("sp:navigated", shown);
    window.addEventListener("popstate", left);
    if (!document.dispatchEvent(new CustomEvent("sp:navigate", { cancelable: true, detail: { href: url.href, replace, scroll } }))) return;
  }
  if (replace) here.replace(url); else here.assign(url);
}
const router = {
  push: (href: string, options?: Move) => navigate(href, { scroll: options?.scroll }),
  replace: (href: string, options?: Move) => navigate(href, { replace: true, scroll: options?.scroll }),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
  refresh: () => window.location.reload(),
  prefetch: (_href: string) => {},
};
export const useRouter = () => router;
/** Styles collected on the server went into the first response. Here each library adds its own. */
export const useServerInsertedHTML = (_render: () => unknown) => {};
export const redirect = (href: string): never => { window.location.replace(href); throw new Error("Leaving this page"); };
export const notFound = (): never => { throw new Error("This page could not be found"); };
/** This site's addresses with parts that change, as in the folders of the old app. */
const ROUTES: string[] = [];
/** A part of the address as Next.js gives it: `x%3Ay` for `x:y`. */
function encoded(part: string): string { try { return encodeURIComponent(decodeURIComponent(part)); } catch { return part; } }
function paramsOf(path: string): Record<string, string | string[]> {
  const given = path.split("/").filter(Boolean);
  route: for (const route of ROUTES) {
    const found: Record<string, string | string[]> = {};
    const parts = route.split("/").filter(Boolean);
    for (const [i, part] of parts.entries()) {
      const [, optional, rest, name] = /^\[(\[?)(\.\.\.)?([^\]]+)\]+$/.exec(part) ?? [];
      if (rest) { if (given.length > i) found[name] = given.slice(i).map(encoded); else if (!optional) continue route; return found; }
      if (given[i] === undefined || (!name && given[i] !== part)) continue route;
      if (name) found[name] = encoded(given[i]);
    }
    if (given.length === parts.length) return found;
  }
  return {};
}
export function useParams<T = Record<string, string | string[]>>(): T {
  const path = usePathname();
  return useMemo(() => paramsOf(path), [path]) as T;
}

export type Address = string | { pathname?: string; query?: Record<string, unknown>; search?: string; hash?: string };
/** `{ pathname: "/users/[id]", query: { id: 7 } }` is /users/7. What the path doesn't use is the search. */
export function address(href: Address): string {
  if (typeof href === "string") return href;
  const query = { ...href.query };
  const used = new Set<string>();
  const path = (href.pathname ?? "").replace(/\/?\[(\[?)(\.\.\.)?([^[\]]+)\]\]?/g, (all, optional: string, _rest, name: string) => {
    const value = query[name];
    const parts = [value ?? []].flat().map((part) => encodeURIComponent(String(part)));
    // An empty part would make `//name`, which is another site. Next.js finds no page for one either.
    if ((value == null && !optional) || parts.includes("")) return all;
    used.add(name);
    return parts.length ? (all.startsWith("/") ? "/" : "") + parts.join("/") : "";
  }) || (href.pathname ? "/" : "");
  const search = href.search || new URLSearchParams(Object.entries(query).filter(([key]) => !used.has(key)).flatMap(([key, value]) => [value].flat().map((one) => [key, String(one ?? "")]))).toString();
  const hash = href.hash ?? "";
  return path.replace(/\?/g, "%3F").replace(/#/g, "%23") +
    (search && !search.startsWith("?") ? "?" : "") + search.replace("#", "%23") +
    (hash && !hash.startsWith("#") ? "#" : "") + hash;
}
/** Leaves every click to the browser that isn't a plain one on a link of this site. */
export function follow(event: MouseEvent<HTMLAnchorElement>, move: Move, page?: string) {
  const link = event.currentTarget;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download") || link.origin !== window.location.origin) return;
  if (link.href.includes("#") && link.pathname === window.location.pathname && link.search === window.location.search) return;
  event.preventDefault();
  if (page === undefined || !mask.open?.(page, link.href, move)) navigate(link.href, move);
}
export type Metadata = Record<string, unknown>;
export type NextPage<_Props = any, _Initial = any> = ComponentType<any>;
export type NextPageContext = any;
export type AppProps<_Props = any> = { Component: ComponentType<any>; pageProps: any; router: any };

type Target = { to?: string; href?: string; params?: Record<string, unknown>; search?: Record<string, unknown>; hash?: string; replace?: boolean };
export function routeHref({ to, href, params = {}, search, hash }: Target): string {
  if (href) return href;
  const path = (to ?? window.location.pathname).split("/").map((part) => part === "$" ? String(params._splat ?? "") : part.startsWith("$") ? encodeURIComponent(String(params[part.slice(1)] ?? "")) : part).join("/").replace(/^\/{2,}/, "/");
  return address({ pathname: path, query: search, hash: hash ? "#" + hash : "" });
}
type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & Target & { activeProps?: AnchorHTMLAttributes<HTMLAnchorElement>; inactiveProps?: AnchorHTMLAttributes<HTMLAnchorElement>; activeOptions?: { exact?: boolean }; preload?: unknown; resetScroll?: boolean; children?: ReactNode };
export function RouterLink({ to, href, params, search, hash, replace, activeProps, inactiveProps, activeOptions, preload: _p, resetScroll, className, onClick, ...rest }: RouterLinkProps) {
  const url = routeHref({ to, href, params, search, hash });
  const path = usePathname();
  const own = trimmed(url.split(/[?#]/)[0]);
  const active = path === own || (!activeOptions?.exact && own !== "/" && path.startsWith(own + "/"));
  const state = active ? activeProps : inactiveProps;
  return <a {...rest} {...state} href={url} aria-current={active ? "page" : undefined} className={[className, state?.className].filter(Boolean).join(" ") || undefined} onClick={(event) => { onClick?.(event); follow(event, { replace, scroll: resetScroll }); }} />;
}
export const RouterUseNavigate = () => (target: Target) => { const url = routeHref(target); navigate(url, { replace: target.replace }); return Promise.resolve(); };
export const RouterUseRouter = () => ({ navigate: RouterUseNavigate(), invalidate: async () => window.location.reload(), history: window.history });
export const RouterUseLocation = () => ({ pathname: usePathname(), searchStr: useSearchParams().toString() });

type RouteValue = { loaderData?: unknown; params?: Record<string, string> };
const RouteContext = createContext<RouteValue>({});
export const RouteData = RouteContext.Provider;
/** The page's own route: the loader's result and the URL params, as PHP rendered them. */
export const Route = {
  useLoaderData: (): any => useContext(RouteContext).loaderData,
  useParams: (): any => useContext(RouteContext).params,
};
