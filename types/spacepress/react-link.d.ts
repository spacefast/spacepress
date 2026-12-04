import type { ComponentPropsWithRef, ReactElement } from "react";

/** Render a document link with the consuming application's React instance. */
export declare function Link(props: ComponentPropsWithRef<"a"> & {
  href: string;
  reloadDocument?: boolean;
}): ReactElement;
