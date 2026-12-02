// `export const metadata` (docs/core/pages-and-islands.md, "Head tags with metadata").
import type { Metadata } from "spacepress/app";

export const head: Metadata = {
  links: [
    { rel: "alternate", href: "/es/", hreflang: "es-ES" },
    { rel: "preload", href: "/f.woff2", as: "font", type: "font/woff2", crossorigin: "" },
    { rel: "icon", href: "/i.png", sizes: "32x32" },
    { rel: "alternate", href: "/feed.xml", type: "application/rss+xml", title: "Feed" },
  ],
  jsonLd: { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", name: "x", sameAs: ["a"], n: 1, ok: true, none: null }] },
  scripts: ["/app.js", { inline: "a()" }, { src: "/b.js" }, { src: "https://c.example/c.js", strategy: "defer" }],
};
export const many: Metadata = { jsonLd: [{ "@type": "A" }, { "@type": "B" }] };

// @ts-expect-error an inline script always runs before paint
export const deferredInline: Metadata = { scripts: [{ inline: "a()", strategy: "defer" }] };
// @ts-expect-error a classic script is inline or loaded, not both
export const both: Metadata = { scripts: [{ inline: "a()", src: "/a.js" }] };
// @ts-expect-error `crossorigin` is a CORS mode
export const cors: Metadata = { links: [{ rel: "preload", href: "/f", crossorigin: "yes" }] };
// @ts-expect-error JSON-LD is plain data
export const fn: Metadata = { jsonLd: { name: () => "x" } };
