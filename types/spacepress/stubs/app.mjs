import { createElement, forwardRef } from "react";

// Match the URL forms accepted by native Link. Keep the authored href so the
// browser resolves relative links against the document, including in previews.
function linkHref(href) {
  if (typeof href !== "string") return undefined;
  const normalized = href.replace(/^[\x00-\x20]+|[\x00-\x20]+$/g, "").replace(/[\t\n\r]/g, "");
  if (/^(?:[/\\]{2}|\\)/.test(normalized)) return undefined;
  const scheme = /^([^/?#:]*):/.exec(normalized);
  return !scheme || /^(?:https?|mailto)$/i.test(scheme[1]) ? href : undefined;
}

export const Link = forwardRef(function Link({ href, reloadDocument, prefetch, requireAuth, ...anchor }, ref) {
  if (requireAuth) {
    throw new Error("Link requireAuth needs the WordPress request. Render it in a SpacePress server component.");
  }
  return createElement("a", { ...anchor, ref, href: linkHref(href) });
});
