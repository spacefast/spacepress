/** @jsxImportSource react */
// Browser stand-ins for the router, link and image APIs this app used before SpacePress.
// WordPress serves every page. Links and the router show the next one without loading a new document, so
// what the layout's components hold stays. An address with a query loads in full, unless a page declares
// each of its names in `search`: a plugin may act on it. Yours to edit or replace.
import { lazy, Suspense, createContext, createElement, useCallback, useContext, useMemo, useRef, useSyncExternalStore } from "react";
import type { AnchorHTMLAttributes, ComponentType, ImgHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";

const listen = (change: () => void) => {
  const events = ["popstate", "hashchange", "sp:navigated"] as const;
  for (const name of events) { window.addEventListener(name, change); document.addEventListener(name, change); }
  return () => { for (const name of events) { window.removeEventListener(name, change); document.removeEventListener(name, change); } };
};
const useAddress = () => useSyncExternalStore(listen, () => window.location.pathname + window.location.search, () => "/");
const trimmed = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export const usePathname = () => trimmed(useAddress().split("?")[0]);
export function useSearchParams() {
  const search = useAddress().split("?")[1] ?? "";
  return useMemo(() => new URLSearchParams(search), [search]);
}
type Move = { replace?: boolean; scroll?: boolean };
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
export function navigate(href: string, { replace = false, scroll = true }: Move = {}): void {
  const url = new URL(href, window.location.href);
  const here = window.location;
  const inPage = url.href.includes("#") && url.pathname === here.pathname && url.search === here.search;
  if (!inPage && url.origin === here.origin) {
    cancel?.();
    const end = (what: Step) => { document.removeEventListener("sp:navigated", shown); window.removeEventListener("popstate", left); cancel = undefined; tell(what, url); };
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
const Params = createContext<Record<string, string | string[]>>({});
export const PageParams = Params.Provider;
export const useParams = <T = Record<string, string | string[]>>() => useContext(Params) as T;

export type Address = string | { pathname?: string; query?: Record<string, unknown>; hash?: string };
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
  const search = new URLSearchParams(Object.entries(query).filter(([key, value]) => value != null && !used.has(key)).flatMap(([key, value]) => [value].flat().map((one) => [key, String(one)]))).toString();
  return path + (search ? "?" + search : "") + (href.hash ?? "");
}
type NextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: Address; as?: Address; replace?: boolean; scroll?: boolean; shallow?: boolean; prefetch?: unknown; children?: ReactNode };
/** `as` is the address the visitor sees, and WordPress finds the page by it. */
export function NextLink({ href, as, replace, scroll, shallow: _shallow, prefetch: _prefetch, onClick, ...rest }: NextLinkProps) {
  return <a {...rest} href={address(as ?? href)} onClick={(event) => { onClick?.(event); follow(event, { replace, scroll }, as === undefined ? undefined : address(href)); }} />;
}
/** Leaves every click to the browser that isn't a plain one on a link of this site. */
function follow(event: MouseEvent<HTMLAnchorElement>, move: Move, page?: string) {
  const link = event.currentTarget;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download") || link.origin !== window.location.origin) return;
  if (link.href.includes("#") && link.pathname === window.location.pathname && link.search === window.location.search) return;
  event.preventDefault();
  if (page === undefined || !mask.open?.(page, link.href, move)) navigate(link.href, move);
}
type ImageSource = string | { src: string; width?: number; height?: number } | { default: { src: string } };
type NextImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { ref?: Ref<HTMLImageElement>; src: ImageSource; fill?: boolean; priority?: boolean; preload?: boolean; layout?: string; objectFit?: string; objectPosition?: string; quality?: unknown; placeholder?: unknown; blurDataURL?: unknown; unoptimized?: boolean; loader?: unknown };
/** What the old `layout` prop did, as Next.js still reads it. */
const LAYOUTS: Record<string, object> = { responsive: { width: "100%", height: "auto" }, intrinsic: { maxWidth: "100%", height: "auto" } };
export function NextImage({ src, layout, objectFit, objectPosition, fill = layout === "fill", priority, preload, quality: _q, placeholder: _p, blurDataURL: _b, unoptimized: _u, loader: _l, style, ref, ...rest }: NextImageProps) {
  // An image in the page's first HTML can load, or fail, before React listens. Its `src` set again tells React, as in Next.js.
  const listens = Boolean(rest.onLoad ?? rest.onError);
  const started = useRef(false);
  const own = useCallback((img: HTMLImageElement | null) => {
    if (img && !started.current) { started.current = true; if (img.complete && listens) img.src = img.src; }
    if (typeof ref === "function") return ref(img);
    if (ref) ref.current = img;
  }, [ref, listens]);
  const url = typeof src === "string" ? src : "default" in src ? src.default.src : src.src;
  const cover = fill ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" } : undefined;
  return <img loading={priority || preload ? "eager" : "lazy"} decoding="async" {...rest} ref={own} src={url} style={{ ...cover, ...(objectFit || objectPosition ? { objectFit, objectPosition } as object : undefined), ...style, ...(layout ? LAYOUTS[layout] : undefined) }} />;
}
export function dynamic<P extends object>(load: (() => Promise<ComponentType<P> | { default: ComponentType<P> }>) | { loader: () => Promise<ComponentType<P> | { default: ComponentType<P> }>; loading?: ComponentType }, options: { loading?: ComponentType; ssr?: boolean } = {}) {
  const run = typeof load === "function" ? load : load.loader;
  const Loading = options.loading ?? (typeof load === "function" ? undefined : load.loading);
  const Loaded = lazy(async () => { const found = await run(); return "default" in found ? found : { default: found as ComponentType<P> }; });
  // The build can't wait for the file, so its HTML and the first render both show the loading state.
  return function Dynamic(props: P) {
    const here = useSyncExternalStore(never, () => true, () => false);
    const wait = Loading ? <Loading /> : null;
    return here ? <Suspense fallback={wait}>{createElement(Loaded as unknown as ComponentType<P>, props)}</Suspense> : wait;
  };
}
const never = () => () => {};

export type ImageProps = NextImageProps;
export type LinkProps = NextLinkProps;
export type StaticImageData = { src: string; width: number; height: number; blurDataURL?: string };
export type ImageLoaderProps = { src: string; width: number; quality?: number };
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
