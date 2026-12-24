/** @jsxImportSource react */
// Stands in for `next/dynamic` in browser code. Yours to edit or replace.
import { lazy, Suspense, createElement, useSyncExternalStore } from "react";
import type { ComponentType } from "react";

export default function dynamic<P extends object>(load: (() => Promise<ComponentType<P> | { default: ComponentType<P> }>) | { loader: () => Promise<ComponentType<P> | { default: ComponentType<P> }>; loading?: ComponentType }, options: { loading?: ComponentType; ssr?: boolean } = {}) {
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
