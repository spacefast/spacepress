export interface FrontendOptions {
  /** The SpacePress project directory. Defaults to the current directory. */
  root?: string;
  /** The app directory, `defineConfig({ dir })`, relative to root. Defaults to "sp" (or "." for project root). */
  dir?: string;
  /** Public browser entries, relative to root. Defaults to { main: "browser/index.ts" }. */
  entries?: Record<string, string>;
  /** JSX uses React by default. Other JSX transforms are scoped to the supplied project-relative globs. */
  frameworks?: {
    preact?: string[];
    vue?: boolean;
  };
}

export interface EntryMetadata {
  /** The island's file, from the project's root. */
  source: string;
  scripts: string[];
  /** Its stylesheets in import order: `/spacepress-islands/…`, or a file the compiler wrote. */
  styles: string[];
  links: { rel: "stylesheet" | "modulepreload"; href: string }[];
}

/** Compile the entries and write the generated WordPress route metadata. */
export function buildFrontend(options?: FrontendOptions): Promise<Record<string, EntryMetadata>>;

export interface ReactIslandSsrCase {
  key: string;
  props: Record<string, unknown>;
  hasChildren: boolean;
}

export interface ReactIslandInput {
  id: string;
  namespace: string;
  source: string;
  exportName: string;
  isDefault: boolean;
  loading?: string | null;
  isBlock: boolean;
  blockName?: string | null;
  ssrCases?: ReactIslandSsrCase[];
}

export interface ReactIslandEntry {
  scripts: string[];
  links: { rel: "stylesheet" | "modulepreload"; href: string }[];
  blockScripts?: string[];
  blockLinks?: { rel: "stylesheet" | "modulepreload"; href: string }[];
  /** HTML by the props' key, with `@` and an address or route pattern when it depends on that. */
  ssr?: Record<string, string>;
  /** Keys of `ssr` whose HTML the browser draws again, since it depends on the time or on chance. */
  redraw?: string[];
  /** Keys of `ssr` whose HTML holds only for an address without a query. */
  query?: string[];
  /** Names in the island's JSON whose values `ssr` has a key for without knowing them. */
  live?: string[][];
  loading?: string;
}

/** Bundle Tier 3 `"use client"` React 19 islands, optional Gutenberg editor bundles, and build-time SSR HTML. */
export function buildReactIslands(options?: {
  root?: string;
  dir?: string;
  islands?: ReactIslandInput[];
  /** The app's pages, which the build runs to find what each island is given (`reactApp`). */
  pages?: { file: string; layouts: string[]; pattern: string; addresses?: string; missing?: boolean }[];
  /** The app's sitemaps, which the build runs to find more addresses of its pages. */
  sitemaps?: { file: string; path: string }[];
  /** Stylesheets that PHP pages use too, by path: the compiler's file, and its name for each class. */
  styles?: Record<string, { file: string; classes: Record<string, string> }>;
  logLevel?: "info" | "warn" | "error" | "silent";
}): Promise<Record<string, ReactIslandEntry>>;
