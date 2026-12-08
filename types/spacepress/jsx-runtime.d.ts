export namespace JSX {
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
