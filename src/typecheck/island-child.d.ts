// A file used from an island may also be rendered by PHP. Preserve the native
// element brand, custom tags and props while inferring React event targets.
import type { JSX as Native } from "spacepress/jsx-runtime";
import type { JSX as React } from "react/jsx-runtime";

type BrowserProps<Props> = Pick<Props, Extract<keyof Props, `on${string}` | "ref">>;

export namespace JSX {
  type Element = Native.Element;
  type ElementType = Native.ElementType;
  type ElementChildrenAttribute = Native.ElementChildrenAttribute;
  type IntrinsicAttributes = Native.IntrinsicAttributes;
  type LibraryManagedAttributes<C, P> = Native.LibraryManagedAttributes<C, P>;
  type IntrinsicElements = Native.IntrinsicElements & {
    [K in keyof React.IntrinsicElements]: Native.IntrinsicElements[K] & BrowserProps<React.IntrinsicElements[K]>;
  };
}
