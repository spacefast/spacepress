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
export const spanish: Metadata = { lang: "es-ES" };
// @ts-expect-error a page is in one language
export const languages: Metadata = { lang: ["en", "es"] };
export const many: Metadata = { jsonLd: [{ "@type": "A" }, { "@type": "B" }] };

// @ts-expect-error an inline script always runs before paint
export const deferredInline: Metadata = { scripts: [{ inline: "a()", strategy: "defer" }] };
// @ts-expect-error a classic script is inline or loaded, not both
export const both: Metadata = { scripts: [{ inline: "a()", src: "/a.js" }] };
// @ts-expect-error `crossorigin` is a CORS mode
export const cors: Metadata = { links: [{ rel: "preload", href: "/f", crossorigin: "yes" }] };
// @ts-expect-error JSON-LD is plain data
export const fn: Metadata = { jsonLd: { name: () => "x" } };

// The head spacefast.com prints: viewport, theme color, robots and the full social card.
export const site: Metadata = {
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  themeColor: "#030303",
  robots: { index: true, follow: true, maxImagePreview: "large" },
  openGraph: {
    type: "website",
    siteName: "Spacefast",
    locale: "en_US",
    image: "/og.png",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Spacefast",
    imageType: "image/png",
    video: "/clip.mp4",
    videoType: "video/mp4",
    videoWidth: 1280,
    videoHeight: 720,
  },
  twitter: { card: "summary_large_image", site: "@spacefast", title: "t", description: "d", image: "/og.png", imageAlt: "a" },
};
// A noindex page has no canonical, and its card still names its URL.
export const typo: Metadata = { robots: { index: false, follow: false }, openGraph: { url: "https://spacefast.com/typo/" } };
// @ts-expect-error `max-image-preview` takes none, standard or large
export const preview: Metadata = { robots: { maxImagePreview: "huge" } };
// @ts-expect-error an image's size is a number of pixels
export const width: Metadata = { openGraph: { imageWidth: "1200" } };
