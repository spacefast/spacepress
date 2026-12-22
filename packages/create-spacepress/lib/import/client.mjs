// Browser code keeps running as React. Its framework imports point at one small file the project owns.
import { posix } from 'node:path';
import { Edits, line, walk } from './ast.mjs';
import { isScript, relativeImport } from './project.mjs';

export const SHIM = 'src/spacepress/browser.tsx';
const NEXT = {
  'next/link': { default: 'NextLink' },
  'next/image': { default: 'NextImage' },
  'next/navigation': { useRouter: 'useRouter', usePathname: 'usePathname', useSearchParams: 'useSearchParams' },
  'next/dynamic': { default: 'dynamic' },
};
const TANSTACK = { '@tanstack/react-router': Object.fromEntries(['Link', 'useRouter', 'useNavigate', 'useLocation'].map((name) => [name, `Router${name[0].toUpperCase()}${name.slice(1)}`])) };
export const FRAMEWORK = /^(next($|\/)|@next\/|geist\/font|server-only$|@tanstack\/(react-router|react-start|start-|router-|react-router-))/;

export const SERVER_IMPORT = /^(node:|(fs|path|os|child_process|crypto|http|https|net|stream|zlib)(\/|$)|next\/(headers|cache|server)|server-only$|@tanstack\/react-start)/;

/** Rewrites one browser module in place and queues the modules it imports. */
export function browserModule(plan, file, { prepare } = {}) {
  if (plan.browser.has(file)) return;
  const { project } = plan;
  const module = project.module(file);
  plan.browser.set(file, null);
  const serverOnly = module.imports.find((item) => !item.target && !item.typeOnly && SERVER_IMPORT.test(item.source));
  if (serverOnly && !prepare) plan.block(`${file}:${line(module.text, (serverOnly.dynamic ?? serverOnly.node).start)}`, `browser code reaches this file, which uses ${serverOnly.source}`);
  const edits = new Edits(module.text);
  const dropped = new Set();
  prepare?.(edits, module, dropped);
  const at = (node) => `${file}:${line(module.text, node.start)}`;
  if (module.action) plan.block(at(module.program), 'browser code calls this "use server" module. Move each function into a mutation() in sp/server.ts and call it with useMutation(api.<name>)');
  for (const item of module.imports) {
    if (dropped.has(item.node)) continue;
    const node = item.dynamic ?? item.node.source;
    if (item.target) {
      if (isScript(item.target) && !item.typeOnly) browserModule(plan, item.target);
      if (!item.source.startsWith('.')) edits.replace(node.start, node.end, JSON.stringify(isScript(item.target) ? relativeImport(file, item.target) : withDot(posix.relative(posix.dirname(file), item.target)) + (item.source.match(/\?.*$/)?.[0] ?? '')));
      continue;
    }
    if (!FRAMEWORK.test(item.source) || item.typeOnly) { if (item.typeOnly && FRAMEWORK.test(item.source)) edits.remove(item.node); continue; }
    const table = { ...NEXT, ...TANSTACK }[item.source.replace(/\.js$/, '')];
    const specifiers = (item.node?.specifiers ?? []).filter((specifier) => specifier.importKind !== 'type');
    const names = specifiers.map((specifier) => [specifier, specifier.type === 'ImportDefaultSpecifier' ? 'default' : specifier.imported?.name]);
    const missing = names.filter(([, name]) => !table?.[name]);
    if (!item.node || item.node.type !== 'ImportDeclaration' || missing.length) {
      plan.block(at(node), `browser code uses ${missing.map(([, name]) => name).filter(Boolean).join(', ') || 'an import'} from ${item.source}, which has no equivalent in a SpacePress island`);
      continue;
    }
    plan.shim = true;
    edits.replace(item.node.start, item.node.end, `import { ${names.map(([specifier, name]) => table[name] === specifier.local.name ? table[name] : `${table[name]} as ${specifier.local.name}`).join(', ')} } from ${JSON.stringify(relativeImport(file, SHIM))};`);
  }
  walk(module.program, (node, [parent]) => {
    if (dropped.has(node)) return false;
    if (node.type !== 'MemberExpression') return;
    const text = module.text.slice(node.start, node.end);
    if (text === 'process.env' && !(parent?.object === node && !parent.computed && /^(NEXT_PUBLIC_|NODE_ENV$)/.test(parent.property.name))) { plan.block(at(node), 'browser code can only read public variables from process.env'); return; }
    if (parent?.object === node) return;
    const name = /^(?:process\.env\.NEXT_PUBLIC_|import\.meta\.env\.VITE_)(\w+)$/.exec(text)?.[1];
    if (name) { edits.replace(node.start, node.end, `import.meta.env.PUBLIC_${name}`); plan.env.add(`${text.split('.').at(-1)} → PUBLIC_${name}`); }
  });
  const text = edits.render();
  // This project also has SpacePress's JSX, so each React file says which one it uses.
  plan.browser.set(file, module.jsx && !/@jsxImportSource/.test(text) ? `/** @jsxImportSource react */\n${text}` : text);
}

const withDot = (path) => path.startsWith('.') ? path : `./${path}`;

export const shimSource = `/** @jsxImportSource react */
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
const trimmed = (path: string) => (path.length > 1 ? path.replace(/\\/$/, "") : path);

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

type Address = string | { pathname?: string; query?: Record<string, unknown>; hash?: string };
function address(href: Address): string {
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
export function dynamic<P extends object>(load: () => Promise<ComponentType<P> | { default: ComponentType<P> }>, options: { loading?: ComponentType } = {}) {
  const Loaded = lazy(async () => { const found = await load(); return "default" in found ? found : { default: found as ComponentType<P> }; });
  return (props: P) => <Suspense fallback={options.loading ? createElement(options.loading) : null}>{createElement(Loaded as unknown as ComponentType<P>, props)}</Suspense>;
}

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
`;
