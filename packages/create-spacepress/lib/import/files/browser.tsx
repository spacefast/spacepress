/** @jsxImportSource react */
// Browser stand-ins for the router, link and image APIs this app used before SpacePress.
// WordPress serves every page, so navigation loads a document. Yours to edit or replace.
import { lazy, Suspense, createContext, createElement, useContext, useMemo, useSyncExternalStore } from "react";
import type { AnchorHTMLAttributes, ComponentType, ImgHTMLAttributes, ReactNode } from "react";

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
const router = {
  push: (href: string, _options?: unknown) => window.location.assign(href),
  replace: (href: string, _options?: unknown) => window.location.replace(href),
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
export function address(href: Address): string {
  if (typeof href === "string") return href;
  const query = new URLSearchParams(Object.entries(href.query ?? {}).filter(([, value]) => value != null).map(([key, value]) => [key, String(value)])).toString();
  return (href.pathname ?? "") + (query ? "?" + query : "") + (href.hash ?? "");
}
type NextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: Address; replace?: boolean; scroll?: boolean; prefetch?: unknown; children?: ReactNode };
export function NextLink({ href, replace: _replace, scroll: _scroll, prefetch: _prefetch, ...rest }: NextLinkProps) {
  return <a {...rest} href={address(href)} />;
}
type ImageSource = string | { src: string; width?: number; height?: number } | { default: { src: string } };
type NextImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: ImageSource; fill?: boolean; priority?: boolean; preload?: boolean; quality?: unknown; placeholder?: unknown; blurDataURL?: unknown; unoptimized?: boolean; loader?: unknown };
export function NextImage({ src, fill, priority, preload, quality: _q, placeholder: _p, blurDataURL: _b, unoptimized: _u, loader: _l, style, ...rest }: NextImageProps) {
  const url = typeof src === "string" ? src : "default" in src ? src.default.src : src.src;
  const cover = fill ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" } : undefined;
  return <img loading={priority || preload ? "eager" : "lazy"} decoding="async" {...rest} src={url} style={{ ...cover, ...style }} />;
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
  const path = (to ?? window.location.pathname).split("/").map((part) => part === "$" ? String(params._splat ?? "") : part.startsWith("$") ? encodeURIComponent(String(params[part.slice(1)] ?? "")) : part).join("/");
  return address({ pathname: path, query: search, hash: hash ? "#" + hash : "" });
}
type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & Target & { activeProps?: AnchorHTMLAttributes<HTMLAnchorElement>; inactiveProps?: AnchorHTMLAttributes<HTMLAnchorElement>; activeOptions?: { exact?: boolean }; preload?: unknown; resetScroll?: boolean; children?: ReactNode };
export function RouterLink({ to, href, params, search, hash, replace: _r, activeProps, inactiveProps, activeOptions, preload: _p, resetScroll: _s, className, ...rest }: RouterLinkProps) {
  const url = routeHref({ to, href, params, search, hash });
  const path = usePathname();
  const own = trimmed(url.split(/[?#]/)[0]);
  const active = path === own || (!activeOptions?.exact && own !== "/" && path.startsWith(own + "/"));
  const state = active ? activeProps : inactiveProps;
  return <a {...rest} {...state} href={url} aria-current={active ? "page" : undefined} className={[className, state?.className].filter(Boolean).join(" ") || undefined} />;
}
export const RouterUseNavigate = () => (target: Target) => { const url = routeHref(target); target.replace ? window.location.replace(url) : window.location.assign(url); return Promise.resolve(); };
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
