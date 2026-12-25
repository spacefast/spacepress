// JSX types for SpacePress's TSX (`"jsxImportSource": "spacepress"` in tsconfig): components compile to PHP
// that renders React's HTML (docs/decisions/2026-11-08-tsx-to-php.md). Types only.
// Shared components can accept browser event handlers in React while exposing
// only the props the native compiler can render under jsxImportSource: "spacepress".
declare const nativeProps: unique symbol;
export interface NativeProps<Props> { readonly [nativeProps]: Props }

// Merge with the host's React types when installed. Without React the lookup
// yields never, so native projects need no React dependency.
declare global {
  namespace React {
    interface AnchorHTMLAttributes<T> {}
    interface CSSProperties {}
  }
}
type Anchor = React.AnchorHTMLAttributes<unknown>;
export type ReactChild = Anchor[Extract<"children", keyof Anchor>];
export type ReactElement = Extract<ReactChild, { type: unknown; props: unknown; key: unknown }>;
type ReactStyle = [keyof React.CSSProperties] extends [never] ? never : React.CSSProperties;

export namespace JSX {
  type LibraryManagedAttributes<C, P> = C extends NativeProps<infer Props> ? Props : P;
  // The compiler mounts React islands at the native JSX call site.
  type ComponentResult = Children | ReactChild;
  type ElementType = keyof IntrinsicElements
    | ((...args: never[]) => ComponentResult | Promise<ComponentResult>)
    | (new (...args: never[]) => { render(): unknown });
  /**
   * Rendered HTML: what a component returns. A React island can render the same component, so with React's
   * types installed it is also an element there.
   */
  type Element = { readonly __spHtml: true } & ([ReactElement] extends [never] ? unknown : ReactElement);
  interface ElementChildrenAttribute {
    children: {};
  }
  // React's own children too, for a component whose props use React's types. The compiler refuses the ones PHP
  // can't render, such as a promise.
  type Child = Element | ReactChild | string | number | bigint | boolean | null | undefined;
  type Children = Child | Children[];
  interface IntrinsicAttributes {
    key?: string | number;
  }
  type Capital = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
  interface IntrinsicElements {
    [tag: string]: {
      // An editor reads a React island with these types too, so a handler's event needs no annotation.
      [handler: `on${Capital}${string}`]: ((event: any) => unknown) | null | undefined;
      // Only a browser component can have one. The compiler refuses it in what PHP renders.
      ref?: ((element: any) => unknown) | object | null;
      children?: Children;
      className?: string;
      style?: Record<string, string | number | undefined> | ReactStyle;
      [attribute: string]: unknown;
    };
  }
}
export declare function jsx(type: unknown, props: unknown, key?: unknown): JSX.Element;
export declare const jsxs: typeof jsx;
export declare const Fragment: unique symbol;
