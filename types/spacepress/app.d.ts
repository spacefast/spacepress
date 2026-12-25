// "spacepress/app": pages, layouts and HTTP routes under <dir>/app/ (docs/spec/rendering.md §2–§4).
// The native compiler lowers these helpers to PHP. Link also renders in React.
/// <reference path="./assets.d.ts" />
import type { AccessCtx, Action, f, FieldsConfig, KindOrderBy, KindRow, KindWhere, KindWith, LoopableKind, ReadOnlyDb, RouteRequest, RouteResponse, User, WebResponse } from "./index.d.ts";
import type { JSX, NativeProps, ReactChild } from "./jsx-runtime.d.ts";

/** A `URL` object. By its shape, so that a project without the browser's types can use this file. */
interface Address { readonly href: string; toString(): string }

export type { RouteRequest, RouteResponse };

/**
 * What `sp/app/proxy.ts` returns. It runs before every request that its `export const matcher` fits (all of
 * them without one), before pages, files and Markdown copies. A Response, or an object with a `status`, is the
 * answer: `{ status: 307, headers: { location: "/login" } }`. Anything else lets the request go on.
 */
export type ProxyResult = WebResponse | void | null | {
  status?: number;
  /** Response headers, also when the request goes on. As pairs, one name can come twice, such as `set-cookie`. */
  headers?: Record<string, string> | [string, string][];
  body?: string;
  /** Shows another address of this site here. */
  rewrite?: string;
  /** All the headers `headers()`, `cookies()` and route handlers read instead of the visitor's. */
  requestHeaders?: Record<string, string>;
  /** Cookies `cookies()` reads besides the visitor's. Without it, those in `set-cookie` headers. */
  requestCookies?: Record<string, string>;
};

/**
 * The app's routes, by id (the folder below `sp/app/`) → the params its folders bind.
 * `spacepress build` writes the map to `sp/_generated/routes.d.ts`, which augments this interface.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface Routes {}

/** Anything a component can render: what `children` may be. */
export type ReactNode = JSX.Children;

/** A path the app serves, checked against the generated route map once it exists. */
export type Href = keyof Routes extends never ? string : RoutePaths | `${RoutePaths}?${string}` | `${RoutePaths}#${string}` | `http${string}` | `mailto:${string}` | `#${string}` | `?${string}`;
type RoutePaths = { [K in keyof Routes]: Routes[K] extends { path: infer P extends string } ? P : never }[keyof Routes];

type Params<R> = R extends keyof Routes ? (Routes[R] extends { params: infer P } ? P : Record<string, string>) : Record<string, string | string[]>;

/**
 * What a page receives: `params` from its folder names (`[slug]` a string, `[...rest]` and
 * `[[...rest]]` arrays), `search` parsed by `export const search`, the signed-in `user` (or null),
 * and a read-only `db` bound to the current visitor.
 */
export interface PageProps<R extends keyof Routes | string = string, S = Record<string, any>> {
  params: Params<R>;
  search: SearchParams<S>;
  user: User | null;
  db: ReadOnlyDb;
}

// Shared templates may read a key that only some of their pages bind.
type ImageParamKeys<P> = P extends unknown ? keyof P : never;
type ImageParams<P, K extends PropertyKey = ImageParamKeys<P>> =
  P extends unknown ? P & Partial<Record<Exclude<K, keyof P>, never>> : never;

/** A public social image receives the canonical page path and anonymous read-only data. */
export interface ImageProps<R extends keyof Routes | string = string> {
  params: ImageParams<Params<R>>;
  path: string;
  meta: { title: string; description: string; logo: string };
  style: { colors: Record<string, string>; radius: string; fonts: { sans: string; heading: string; mono: string } };
  db: ReadOnlyDb;
}

/** What a layout receives: its params, current user, read-only db, and the rendered children. */
export interface LayoutProps<R extends keyof Routes | string = string> {
  params: Params<R>;
  user: User | null;
  db: ReadOnlyDb;
  children: JSX.Element;
}

/**
 * What `sp/app/login.tsx` receives: wp-login.php's sign-in view, after WordPress has run the
 * sign-in. Messages are plain text (WordPress's own, after `login_errors` and `login_messages`).
 */
export interface LoginProps {
  params: Record<string, never>;
  user: User | null;
  db: ReadOnlyDb;
  /** Why the last attempt failed: a wrong password, too many attempts, … */
  errors: string[];
  /** Notices: "You are now logged out.", "Check your email…", … */
  messages: string[];
  /** The login to fill in again after a wrong password; empty otherwise. */
  login: string;
  /** Whether "Remember Me" was checked on the last attempt. */
  remember: boolean;
  /** Where WordPress sends the visitor after signing in. */
  redirectTo: string;
  /** wp-login.php's URL: where the form posts. */
  action: string;
  lostPasswordUrl: string;
  /** wp-login.php's registration URL when the site lets anyone register, else null. */
  registerUrl: string | null;
}

/** `export const metadata` in a page or layout, or a function of the page props returning it. */
export interface Metadata {
  /** A page title, or (in a layout) a default plus a `%s` template child pages fill. `absolute` leaves the template out. */
  title?: string | { default: string; template: string } | { absolute: string; template?: string | null } | null;
  description?: string | null;
  /** The page's language as `<html lang>` names it (`"es-ES"`). Default: the site's. */
  lang?: string;
  /** A sharing image URL, site path or imported asset. Null inherits the parent image. A sibling openGraph.image wins. */
  ogImage?: string | null;
  /** An absolute URL or a path on this site. */
  canonical?: string;
  /**
   * The robots meta tag. `index`/`follow` false add `noindex`/`nofollow`, true writes `index`/`follow`
   * out; `maxImagePreview` sets `max-image-preview` (WordPress's default on a public site is `large`).
   * Other rules keep the crawlers' names, `googleBot` has its own tag, and text is every rule as written.
   */
  robots?: string | (RobotsRules & { maxImagePreview?: "none" | "standard" | "large"; googleBot?: string | RobotsRules }) | null;
  /**
   * Open Graph tags. `title` and `description` default to the page's; `image` and `video` may be a
   * path on this site or an imported asset. The image's and video's details print only with them.
   */
  openGraph?: {
    title?: string | TitleParts;
    description?: string;
    type?: string;
    siteName?: string;
    /** `og:locale`, such as `"en_US"`. */
    locale?: string;
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    imageAlt?: string;
    /** `og:image:type`, such as `"image/png"`. */
    imageType?: string;
    video?: string;
    videoType?: string;
    videoWidth?: number;
    videoHeight?: number;
    /** `og:url`, a URL or a path on this site. Without it, `og:url` is the canonical URL. */
    url?: string | Address | null;
  } & OpenGraphMore | null;
  /** Twitter card tags: `card` is `"summary"` or `"summary_large_image"`, `site` the site's handle. */
  twitter?: {
    card?: string; site?: string; title?: string | TitleParts; description?: string; image?: string; imageAlt?: string;
    siteId?: string; creator?: string; creatorId?: string; images?: OneOrMany<MediaFile>;
    /** For `card: "player"`. */
    players?: OneOrMany<{ playerUrl: string | Address; streamUrl: string | Address; width: number; height: number }>;
    /** For `card: "app"`. */
    app?: { name?: string; id: Partial<Record<"iphone" | "ipad" | "googleplay", string | number>>; url?: Partial<Record<"iphone" | "ipad" | "googleplay", string | Address>> };
  } | null;
  /** `<meta name="viewport">`, in place of `width=device-width, initial-scale=1` (`viewport-fit=cover`, say). */
  viewport?: string | Viewport;
  /** `<meta name="theme-color">`: the browser's own chrome color, or one for each `media`. */
  themeColor?: OneOrMany<string | { color: string; media?: string }> | null;
  colorScheme?: string | null;
  /** What a path in `alternates`, `openGraph` and `twitter` is below. Default: this site. */
  metadataBase?: string | Address | null;
  applicationName?: string | null;
  authors?: OneOrMany<{ name?: string; url?: string | Address }> | null;
  generator?: string | null;
  keywords?: OneOrMany<string> | null;
  referrer?: string | null;
  creator?: string | null;
  publisher?: string | null;
  category?: string | null;
  classification?: string | null;
  abstract?: string | null;
  /** `rel="canonical"` and `rel="alternate"` links, by language, media query and type. */
  alternates?: {
    canonical?: string | Address | { url: string | Address; title?: string } | null;
    languages?: Record<string, AlternateLink>;
    media?: Record<string, AlternateLink>;
    types?: Record<string, AlternateLink>;
  } | null;
  icons?: OneOrMany<MetadataIcon> | { icon?: OneOrMany<MetadataIcon>; shortcut?: OneOrMany<MetadataIcon>; apple?: OneOrMany<MetadataIcon>; other?: OneOrMany<MetadataIcon> } | null;
  manifest?: string | Address | null;
  verification?: { google?: OneOrMany<string | number> | null; yahoo?: OneOrMany<string | number> | null; yandex?: OneOrMany<string | number> | null; me?: OneOrMany<string | number> | null; other?: Record<string, OneOrMany<string | number>> };
  appleWebApp?: boolean | { capable?: boolean; title?: string; statusBarStyle?: string; startupImage?: OneOrMany<string | { url: string; media?: string }> } | null;
  formatDetection?: Partial<Record<"telephone" | "date" | "address" | "email" | "url", boolean>> | null;
  itunes?: { appId: string; appArgument?: string } | null;
  facebook?: { appId?: string; admins?: OneOrMany<string> } | null;
  pinterest?: { richPin?: string | boolean } | null;
  appLinks?: Record<string, OneOrMany<Record<string, string | number | boolean | Address | undefined>> | undefined> | null;
  archives?: OneOrMany<string> | null;
  assets?: OneOrMany<string> | null;
  bookmarks?: OneOrMany<string> | null;
  pagination?: { previous?: string | Address | null; next?: string | Address | null };
  /** Any other `<meta name>`, one tag for each value. Robots rules belong in `robots`. */
  other?: Record<string, OneOrMany<string | number>>;
  /** Classes for `<html>` and `<body>`. A page's join its layouts'. */
  htmlClass?: string;
  bodyClass?: string;
  /** More `<meta>` tags. Each layout's and the page's all appear, each once. */
  meta?: ({ content: string; media?: string } & ({ name: string } | { property: string }))[];
  /**
   * In the root layout: `"next"` joins a page's metadata with its layouts' as Next.js does. Each field a file
   * sets replaces the whole field above it, where SpacePress joins `openGraph`, `twitter` and `robots` key by key.
   * `create-spacepress --import` sets it.
   */
  merge?: "next";
  /** When the page's content last changed (`"2026-12-04"` or an ISO timestamp): its sitemap `lastmod`. */
  modified?: string;
  /**
   * More `<link>`s for the head (`rel="alternate"` with `hreflang`, `rel="preload"` with `as` and
   * `crossorigin`, icons with `sizes`, …). Each layout's and the page's all appear, each once.
   */
  links?: MetadataLink[];
  /**
   * JSON-LD for the head, each document in its own `<script type="application/ld+json">`:
   * `{ "@context": "https://schema.org", "@graph": [...] }`. Each layout's and the page's all appear.
   */
  jsonLd?: JsonLd | JsonLd[];
  /**
   * Scripts the page loads, each once, layouts' first. A string is a script module: a path on this
   * site (a file in `public/`), an https:// URL or an imported `.js?url` asset. An object is a
   * classic script: `{ inline }` runs in `<head>` before the page paints (a theme or signed-in
   * hint), and `{ src, strategy }` loads one, blocking in `<head>` by default, or `"defer"`/`"async"`.
   * `<Link>` navigation within one template keeps the document: a module the next page names
   * loads then, once per document; a classic script runs only when a document loads.
   */
  scripts?: (string | MetadataScript)[];
}

type OneOrMany<T> = T | T[];
type TitleParts = { default: string; template: string } | { absolute: string; template?: string | null };
type AlternateLink = string | Address | { url: string | Address; title?: string }[] | null;
type MediaFile = string | Address | { url: string | Address; secureUrl?: string | Address; alt?: string; type?: string; width?: string | number; height?: string | number };
type MetadataIcon = string | Address | { url: string | Address; rel?: string; type?: string; sizes?: string; color?: string; media?: string; fetchPriority?: "high" | "low" | "auto" };
type RobotsRules = {
  index?: boolean; follow?: boolean; noarchive?: boolean; nosnippet?: boolean; noimageindex?: boolean; nocache?: boolean;
  notranslate?: boolean; indexifembedded?: boolean; nositelinkssearchbox?: boolean; unavailable_after?: string;
  "max-video-preview"?: number | string; "max-image-preview"?: "none" | "standard" | "large"; "max-snippet"?: number;
};
/** Open Graph's own lists, and what each `type` adds. */
interface OpenGraphMore {
  images?: OneOrMany<MediaFile>;
  videos?: OneOrMany<MediaFile>;
  audio?: OneOrMany<MediaFile>;
  determiner?: string; countryName?: string; ttl?: number;
  emails?: OneOrMany<string>; phoneNumbers?: OneOrMany<string>; faxNumbers?: OneOrMany<string>; alternateLocale?: OneOrMany<string>;
  publishedTime?: string; modifiedTime?: string; expirationTime?: string; section?: string | null;
  authors?: OneOrMany<string | Address> | null; tags?: OneOrMany<string> | null;
  isbn?: string | null; releaseDate?: string | null; firstName?: string | null; lastName?: string | null; username?: string | null; gender?: string | null;
  duration?: number | null; albums?: OneOrMany<OpenGraphItem> | null; musicians?: OneOrMany<string | Address> | null; songs?: OneOrMany<OpenGraphItem> | null;
  creators?: OneOrMany<string | Address> | null; actors?: OneOrMany<OpenGraphItem> | null; directors?: OneOrMany<string | Address> | null; writers?: OneOrMany<string | Address> | null; series?: string | Address | null;
}
type OpenGraphItem = string | Address | { url: string | Address; disc?: number; track?: number; role?: string };

/** `metadata.viewport` by its settings. */
export interface Viewport {
  width?: string | number;
  height?: string | number;
  initialScale?: number;
  minimumScale?: number;
  maximumScale?: number;
  userScalable?: boolean;
  viewportFit?: "auto" | "cover" | "contain";
  interactiveWidget?: "resizes-visual" | "resizes-content" | "overlays-content";
  themeColor?: OneOrMany<string | { color: string; media?: string }> | null;
  colorScheme?: string | null;
}

/** One `<link>` in the head. */
export interface MetadataLink {
  rel: string;
  href: string;
  type?: string;
  hreflang?: string;
  title?: string;
  sizes?: string;
  as?: string;
  crossorigin?: "" | "anonymous" | "use-credentials";
  media?: string;
  color?: string;
  fetchpriority?: "high" | "low" | "auto";
}

/** A classic (non-module) script in `metadata.scripts`. */
export type MetadataScript =
  | { inline: string; src?: never; strategy?: "blocking" }
  | { src: string; inline?: never; strategy?: "blocking" | "defer" | "async" };

/** A JSON-LD document: plain JSON data. */
export type JsonLd = { [key: string]: JsonLdValue };
type JsonLdValue = string | number | boolean | null | JsonLdValue[] | { [key: string]: JsonLdValue };

type AccessRule = "anyone" | "authenticated" | "guest" | "subscriber" | "author" | "editor" | "admin" | boolean | ((ctx: AccessCtx) => boolean);

/** `export const access` on a page, layout, or route.ts. A page with HTTP handlers can give each its own rule. */
export type Access = AccessRule | { page?: AccessRule; handlers: AccessRule };
/** @deprecated Renamed to `Access`. */
export type Guard = Access;

/**
 * `export async function staticParams(): Promise<StaticParams<"blog/[slug]">>` in a dynamic page: one
 * entry per URL to prebuild, or to list in the sitemap when the page renders per request, with a value for each folder parameter (Astro's `getStaticPaths`).
 */
export type StaticParams<R extends keyof Routes | string = string> = Params<R>[];

/** PageProps<typeof search> receives the parsed values. Missing optional search values are null. */
export type SearchParams<S> = string extends keyof S ? S : S extends FieldsConfig
  ? { [K in keyof S]-?: K extends keyof f.infer<S>
      ? undefined extends f.infer<S>[K] ? Exclude<f.infer<S>[K], undefined> | null : f.infer<S>[K]
      : never }
  : S;

/**
 * A module-level value made when a request first reads it, and kept for that request:
 * `const origin = perRequest(() => process.env.ORIGIN || "https://example.com")`. For values that depend on
 * where or when the site runs. Other module-level values are worked out once, in the build.
 */
export declare function perRequest<T>(make: () => T): T;
/** Stops the render and answers with `app/not-found.tsx` and a 404. */
export declare function notFound(): never;
/** Stops the render and redirects (302 unless given 301, 303, 307 or 308). */
export declare function redirect(url: string, status?: 301 | 302 | 303 | 307 | 308): never;

/**
 * What the last submit of a `<form action={action}>` on this page left: read once, when the page
 * the form came back to renders (with or without JavaScript). `pending` is always false: while a
 * submit is in flight the form has `aria-busy="true"` instead. `error.fields` holds the message of
 * the input field an error is about (the problem's `pointer`), keyed by the action's input fields;
 * `values` is what was typed, to fill the form again (never a password field).
 *
 * Inside the form's own JSX, a field named after an input gets this state by itself:
 * `aria-invalid="true"` when the error is about it, and after an error the value that was typed
 * (over the page's `defaultValue`, such as an edit form's stored value; a `value` the page sets
 * wins) or the boxes that were checked. With several
 * forms for one action on a page, only the one that posted gets it. The form gets
 * `data-sp-form-state="success"` or `"error"`; after a success it starts over with the values the
 * page renders, with or without JavaScript.
 */
export declare function useFormState<TResult = unknown, TInput = any>(action: Action<TInput, TResult>): FormState<Awaited<TResult>, TInput>;
/** Per input field of an action: the message or the typed text, when there is one. */
export type FormFields<TInput> = { [K in keyof TInput & string]?: string };
export interface FormState<TResult, TInput = Record<string, unknown>> {
  pending: boolean;
  error: { code: string; message: string; fields: FormFields<TInput> } | null;
  result: TResult | null;
  values: FormFields<TInput>;
}

/**
 * The thread on `for` (an item of a kind with `comments` on), as the visitor may read it, and a
 * form that posts a comment without JavaScript. Who may comment, moderation and reply depth are
 * the kind's comment options, enforced wherever a comment is created, never props.
 */
export declare function Comments(props: { for: { id: number }; className?: string }): JSX.Element;
/**
 * Part of a server page the browser keeps current: `<Live id="notes">{rows.map(…)}</Live>`. When
 * anything the page read for it changes, the region is rendered again as the visitor and swapped in
 * place. `id` is a literal, unique on the page; it names the region to the server.
 */
export declare function Live(props: { id: string; children?: JSX.Children }): JSX.Element;
/** Link to public files using raw root-relative paths, in the order supplied. */
export declare function FileList(props: { paths: readonly string[] }): JSX.Element;

/**
 * Numbered links to the other pages of a listing, as a `<nav>` that works without JavaScript:
 * `<Pagination page={search.page} pages={Math.ceil(total / 20)} />`. Each link is this URL with
 * only `param` (default `"page"`) changed; page 1 drops it. Many pages collapse around the current one.
 */
export declare function Pagination(props: { page: number; pages: number; param?: string; className?: string; "aria-label"?: string }): JSX.Element;
/**
 * The sign-in form wp-login.php reads (`log`, `pwd`, `rememberme`, `redirect_to`), with the fields
 * plugins add through `login_form`. It posts to wp-login.php, so WordPress runs the sign-in: the
 * second factor, attempt limits and every `authenticate` filter apply. In `login.tsx` it shows
 * wp-login.php's errors and messages above the fields (`notices={false}` leaves them to the page)
 * and refills the login; anywhere else it signs in and comes back to the page it is on. `links`
 * (default true) adds "Register" (when open) and "Lost your password?".
 */
export declare function LoginForm(props: { className?: string; submitLabel?: string; notices?: boolean; links?: boolean }): JSX.Element;
/** Props passed to a `<Content components={{ code }} />` renderer. */
export interface CodeComponentProps {
  code: string;
  language: string;
  title?: string;
  highlight?: string;
  group?: string;
  html: string;
}

/** Props passed to a `<Content components={{ footnotes }} />` renderer. */
export interface FootnotesComponentProps {
  items: Footnote[];
  html: string;
}

/** Props passed to a `<Content components={{ accordion }} />` renderer. */
export interface AccordionComponentProps {
  items: AccordionItem[];
  html: string;
}

/** Props passed to a `<Content components={{ quote }} />` renderer. */
export interface QuoteComponentProps {
  html: string;
  citation?: string;
}

/** Props passed to a `<Content components={{ table }} />` renderer. */
export interface TableComponentProps {
  html: string;
  caption?: string;
}

/** Props passed to a `<Content components={{ "namespace/name": ... }} />` renderer for other blocks. */
export interface BlockComponentProps {
  name: string;
  attrs: Record<string, unknown>;
  innerHtml: string;
  html: string;
}

type CoreBlockOverride<K extends string> =
  K extends "code" | "core/code" ? (props: CodeComponentProps) => JSX.Children :
  K extends "footnotes" | "core/footnotes" ? (props: FootnotesComponentProps) => JSX.Children :
  K extends "accordion" | "core/accordion" ? (props: AccordionComponentProps) => JSX.Children :
  K extends "quote" | "core/quote" ? (props: QuoteComponentProps) => JSX.Children :
  K extends "table" | "core/table" ? (props: TableComponentProps) => JSX.Children :
  K extends `${string}/${string}` ? (props: BlockComponentProps) => JSX.Children :
  never;

type ContentComponentOverrides<C> = {
  [K in keyof C & string]: CoreBlockOverride<K>;
};

/**
 * A post body (block markup) rendered through `the_content`, with optional block render overrides
 * and optional `for` item to scope WordPress post context (automatically inferred for `value={row.content}`).
 */
export declare function Content<C extends Record<string, unknown> = {}>(props: {
  value: string | null | undefined;
  for?: { id: number } | null | undefined;
  components?: C & ContentComponentOverrides<C>;
}): JSX.Element;
/** Trusted markup: a literal is placed as written; any other value goes through `wp_kses_post`. */
export declare function Html(props: { value: string | null | undefined }): JSX.Element;
/**
 * An optimized `<img>`: accepts an imported image URL, a `?meta` image object (`{ src, width, height, format }`),
 * or a WordPress media attachment object. Fills intrinsic `width`/`height` automatically, defaults to
 * `loading="lazy"` + `decoding="async"`, emits responsive `srcset` from WordPress media sizes, and
 * emits `<link rel="preload" as="image" fetchpriority="high">` when `priority` is true.
 */
export declare function Image(props: {
  src:
    | string
    | { readonly src: string; readonly width?: number; readonly height?: number; readonly format?: string }
    | { readonly url: string; readonly width?: number | null; readonly height?: number | null; readonly sizes?: Record<string, { readonly url: string; readonly width: number; readonly height?: number }> };
  alt: string;
  width?: number | string;
  height?: number | string;
  sizes?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  className?: string;
  id?: string;
  style?: Record<string, string | number | undefined>;
}): JSX.Element;
// Merge with the host's ref types without requiring React in native projects.
declare global {
  namespace React {
    interface RefAttributes<T> {}
  }
}
type AnchorElement = typeof globalThis extends { HTMLAnchorElement: { prototype: infer Anchor } } ? Anchor : never;
type ReactAnchor = React.AnchorHTMLAttributes<AnchorElement> & React.RefAttributes<AnchorElement>;
type ReactLinkElement = Extract<ReactChild, { type: unknown; props: unknown; key: unknown }>;

interface NativeLinkProps {
  href: Href;
  children?: JSX.Children;
  /** Load the destination document in the current browsing context. */
  reloadDocument?: boolean;
  prefetch?: boolean;
  /** WordPress only. Override automatic sign-in routing for a local destination. */
  requireAuth?: boolean;
  className?: string;
  id?: string;
  title?: string;
  rel?: string;
  target?: string;
  "aria-current"?: string;
  /** The link's name for assistive technology, such as when it shows only an icon. */
  "aria-label"?: string;
}

type ReactLinkProps = Omit<ReactAnchor, "href"> & Pick<NativeLinkProps, "href" | "reloadDocument"> & {
  requireAuth?: never;
};

/**
 * Link to a route in native pages or React. Native pages use the WordPress router
 * for eligible links. React renders an ordinary anchor during SSR and hydration.
 */
export declare const Link: NativeProps<NativeLinkProps> & ((
  props: ReactLinkProps
) => JSX.Element & ([ReactLinkElement] extends [never] ? unknown : ReactLinkElement));

/** A GET search form using the app's `q` query parameter. */
export declare function Search(props: { action?: Href; label?: string; placeholder?: string; className?: string }): JSX.Element;

/** Search results from one kind with a canonical route, or from every searchable kind with one. */
export declare function SearchResults(props: { kind?: string; q: string | null | undefined; page?: number; perPage?: number; className?: string }): JSX.Element;

// Generic inference otherwise accepts misspellings alongside valid keys. Walk the supplied
// selection only. Nested filters retain the database's own operator and relation types.
type LoopSelection<Selection, Options> = {
  [K in keyof Selection]: K extends keyof Options
    ? K extends "where" ? Selection[K]
      : Selection[K] extends object ? LoopSelection<Selection[K], Extract<Options[K], object>>
      : Selection[K]
    : never;
};

/**
 * A kind's items through WordPress's Query Loop, each rendered by the child function. The items,
 * their order and their fields are what `db.<kind>.list()` gives this visitor.
 *
 * ```tsx
 * <CollectionLoop kind="notes" orderBy={{ date: "desc" }} perPage={20}>
 *   {(note) => <article id={note.slug}>{note.title}</article>}
 * </CollectionLoop>
 * ```
 */
export declare function CollectionLoop<K extends LoopableKind, const W extends KindWith<K> = {}>(props: {
  /** A collection with a permalink, by its export name. */
  kind: K;
  where?: KindWhere<K>;
  /** Load related rows as in `db.<kind>.list({ with: { tags: true } })`. */
  with?: W & LoopSelection<W, KindWith<K>>;
  /** Sort keys in order: `{ date: "desc", position: "asc" }`. */
  orderBy?: KindOrderBy<K>;
  /** Items per page (20 by default, at most 100), paged by `?page=N`; `"all"` lists every item on one page. */
  perPage?: number | "all";
  /** On a page at a taxonomy's permalink, list only the items of the term in the URL. Default true. */
  inherit?: boolean;
  className?: string;
  /** Rendered when the visitor's query returns no items. */
  empty?: JSX.Children;
  children: (item: KindRow<K, W>, index: number, items: KindRow<K, W>[]) => JSX.Children;
}): JSX.Element;

/** One item of `db.<kind>.nav()`'s tree. The tree is four levels deep: the fourth level's `children` is empty. */
export interface NavItem {
  id: number;
  title: string;
  href: Href;
  current: boolean;
  open: boolean;
  children: NavItem[];
}

/** One end of `db.<kind>.pager()`. */
export interface PagerLink {
  id: number;
  title: string;
  href: Href;
}

/** One `##` or `###` heading of an item, with its GitHub-style anchor id. */
export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

/** The item's `##` and `###` headings, for a table of contents. */
export declare function headings(item: unknown): Heading[];

/** One native WordPress footnote stored in the post's `footnotes` meta. */
export interface Footnote {
  id: string;
  content: string;
}

/** One item inside a `core/accordion` block. */
export interface AccordionItem {
  id: string;
  heading: string;
  content: string;
}

/** A parsed `core/accordion` block returned by `blocks(item, "core/accordion")`. */
export interface AccordionBlock {
  items: AccordionItem[];
}

/** A parsed `core/code` block returned by `blocks(item, "core/code")`. */
export interface CodeBlock {
  code: string;
  language: string;
  title?: string;
  highlight?: string;
  group?: string;
}

/** A parsed block returned by `blocks(item, "namespace/name")` for any other block name. */
export interface ParsedBlock {
  name: string;
  attrs: Record<string, unknown>;
  innerHtml: string;
}

/** Props extracted from a component block by `blocks(item, Component)`. */
type ComponentBlockData<P> = "children" extends keyof NonNullable<P>
  ? Omit<NonNullable<P>, "children"> & { innerHtml?: string }
  : NonNullable<P>;

/** Extract typed block instances from an item's content (recursively across nested blocks). */
export declare function blocks(item: unknown, target: "core/accordion"): AccordionBlock[];
export declare function blocks(item: unknown, target: "core/code"): CodeBlock[];
export declare function blocks(item: unknown, target: `${string}/${string}`): ParsedBlock[];
export declare function blocks<P extends Record<string, any>>(
  item: unknown,
  target: (props: P) => JSX.Children,
): ComponentBlockData<P>[];
export declare function blocks(item: unknown, target: () => JSX.Children): Record<string, never>[];

/** Native WordPress footnotes stored on the item (`footnotes` post meta). */
export declare function footnotes(item: unknown): Footnote[];

/** One parameter or property of an operation. `depth` is how far it is nested. */
export interface ApiField {
  name: string;
  depth: number;
  type: string;
  required: boolean;
  description: string;
  constraints: string[];
  in: string;
}

/** One response of an operation, with the fields of its body. */
export interface ApiResponse {
  status: string;
  description: string;
  type: string;
  fields: ApiField[];
}

/** One operation, with request samples a reader copies. */
export interface ApiOperation {
  id: string;
  slug: string;
  method: string;
  path: string;
  summary: string;
  description: string;
  access: string;
  params: ApiField[];
  bodyType: string;
  body: ApiField[];
  responses: ApiResponse[];
  curl: string;
  fetch: string;
}

/** A tag of the document and its operations, in the document's order. */
export interface ApiTag {
  name: string;
  slug: string;
  description: string;
  operations: ApiOperation[];
}

/** An OpenAPI document, flat enough for a page to render: see `apiReference()`. */
export interface ApiReference {
  title: string;
  version: string;
  description: string;
  server: string;
  tags: ApiTag[];
}

/**
 * An OpenAPI 3.1 document as tags, operations and fields a page maps over: the app's own API (what
 * `spacepress build` writes) or, given a path, a JSON file in `public/`.
 */
export declare function apiReference(source?: string): ApiReference;
