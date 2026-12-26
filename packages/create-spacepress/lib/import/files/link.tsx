// Stands in for `next/link` in browser code. Yours to edit or replace.
import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { address, follow, type Address } from "./browser";

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: Address; as?: Address; replace?: boolean; scroll?: boolean; shallow?: boolean; prefetch?: unknown; children?: ReactNode };
/** `as` is the address the visitor sees, and WordPress finds the page by it. */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, as, replace, scroll, shallow: _shallow, prefetch: _prefetch, onClick, ...rest }, ref) {
  return <a {...rest} ref={ref} href={address(as ?? href)} onClick={(event) => { onClick?.(event); follow(event, { replace, scroll }, as === undefined ? undefined : address(href)); }} />;
});
export default Link;
