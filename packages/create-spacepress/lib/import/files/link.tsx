// Stands in for `next/link` in browser code. Yours to edit or replace.
import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { address, follow, type Address } from "./browser";

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: Address; as?: Address; replace?: boolean; scroll?: boolean; shallow?: boolean; prefetch?: unknown; children?: ReactNode };
// A layout can change shape between pages. WordPress then replaces its island,
// losing the navigation link where the next Tab would have started in Next.js.
function keepFocus(link: HTMLAnchorElement) {
  const island = "[data-sp-react-island]";
  const region = "nav,header,[role=navigation]";
  const name = link.closest(island)?.getAttribute("data-sp-react-island");
  const menu = link.closest(region);
  if (!name || !menu || document.activeElement !== link) return;
  const { href, textContent, ariaLabel } = link;
  return () => {
    if (link.isConnected || document.activeElement !== document.body) return;
    const matches = Array.from(document.links).filter((item) => {
      if (item.href !== href || item.textContent !== textContent || item.ariaLabel !== ariaLabel) return false;
      const owner = item.closest(region);
      return owner?.localName === menu.localName && owner.ariaLabel === menu.ariaLabel &&
        item.closest(island)?.getAttribute("data-sp-react-island") === name && item.getClientRects().length;
    });
    if (matches.length === 1) matches[0].focus({ preventScroll: true });
  };
}
/** `as` is the address the visitor sees, and WordPress finds the page by it. */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, as, replace, scroll, shallow: _shallow, prefetch: _prefetch, onClick, ...rest }, ref) {
  return <a {...rest} ref={ref} href={address(as ?? href)} onClick={(event) => {
    onClick?.(event);
    const onComplete = event.detail === 0 ? keepFocus(event.currentTarget) : undefined;
    follow(event, { replace, scroll, onComplete }, as === undefined ? undefined : address(href));
  }} />;
});
export default Link;
