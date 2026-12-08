import type { JSX } from "./jsx-runtime.d.ts";

export declare function Html(props: { lang?: string; children?: JSX.Children }): JSX.Element;
export declare function Body(props: { children?: JSX.Children }): JSX.Element;
export declare function Text(props: { children?: JSX.Children }): JSX.Element;
export declare function Button(props: { href: string; children?: JSX.Children }): JSX.Element;
