// JSX types for SpacePress's TSX (`"jsxImportSource": "spacepress"` in tsconfig): components compile to PHP
// that renders React's HTML (docs/decisions/2026-11-08-tsx-to-php.md). Types only.
// Shared components can accept browser event handlers in React while exposing
// only the props the native compiler can render under jsxImportSource: "spacepress".
declare const nativeProps: unique symbol;
export interface NativeProps<Props> { readonly [nativeProps]: Props }

export namespace JSX {
  type LibraryManagedAttributes<C, P> = C extends NativeProps<infer Props> ? Props : P;
  /** Rendered HTML: what a component returns. */
  interface Element {
    readonly __spHtml: true;
  }
  interface ElementChildrenAttribute {
    children: {};
  }
  type Child = Element | string | number | bigint | boolean | null | undefined;
  type Children = Child | Children[];
  interface IntrinsicAttributes {
    key?: string | number;
  }
  interface IntrinsicElements {
    [tag: string]: {
      children?: Children;
      className?: string;
      style?: Record<string, string | number | undefined>;
      [attribute: string]: unknown;
    };
  }
}
export declare function jsx(type: unknown, props: unknown, key?: unknown): JSX.Element;
export declare const jsxs: typeof jsx;
export declare const Fragment: unique symbol;
