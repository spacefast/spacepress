// Stands in for `next/dynamic` in browser code. Yours to edit or replace.
import { createContext, createElement, lazy, Suspense, useContext, useState, useSyncExternalStore } from "react";
import type { ComponentType, Context } from "react";

type Found<P> = ComponentType<P> | { default: ComponentType<P> };
type Options = { loading?: ComponentType<any>; ssr?: boolean };
/** The element (true on earlier compilers) while a component replaces the HTML the server sent for it. That HTML stays until every part has loaded. */
const Replacing = ((globalThis as unknown as Record<symbol, Context<Element | boolean>>)[Symbol.for("spacepress.replacing")] ??= createContext<Element | boolean>(false));

export default function dynamic<P = {}>(load: (() => Promise<Found<P>>) | (Options & { loader: () => Promise<Found<P>> }), options: Options = {}) {
  const run = typeof load === "function" ? load : load.loader;
  const { loading: Loading, ssr = true } = { ...(typeof load === "function" ? {} : load), ...options };
  const Loaded = lazy(async () => { const found = await run(); return "default" in found ? found : { default: found as ComponentType<P> }; }) as unknown as ComponentType<P & {}>;
  // With `ssr: false`, the HTML and the first render both show the loading state.
  return function Dynamic(props: P & {}) {
    const here = useSyncExternalStore(never, () => true, () => ssr);
    const [whole] = useState(Boolean(useContext(Replacing)));
    const wait = Loading ? <Loading isLoading pastDelay error={null} /> : null;
    if (!here) return wait;
    return whole && ssr ? createElement(Loaded, props) : <Suspense fallback={wait}>{createElement(Loaded, props)}</Suspense>;
  };
}
const never = () => () => {};
