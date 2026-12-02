import { Link, type LayoutProps } from "spacepress/app";

// Draws its own header and footer: the blank block template, so the theme's parts don't double them
// (docs/pages.md "Block templates").
export const template = "blank";

export const metadata = {
  title: { default: "Field Notes", template: "%s · Field Notes" },
  description: "Notes.",
  openGraph: { type: "article" },
  twitter: { card: "summary_large_image" },
  links: [
    { rel: "describedby", href: "/llms.txt", type: "text/plain" },
    { rel: "alternate", href: "/es/", hreflang: "es-ES" },
    { rel: "preload", href: "/fonts/brand.woff2", as: "font", type: "font/woff2", crossorigin: "" },
    { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "32x32" },
    { rel: "alternate", href: "/feed.xml", type: "application/rss+xml", title: "Field Notes" },
    // A stylesheet link: the blocking scripts still come before it.
    { rel: "stylesheet", href: "/print.css" },
  ],
  // A site-wide JSON-LD graph; the page adds its own document.
  jsonLd: { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", name: "Field Notes", url: "/" }] },
  // Runs in <head> before the page paints: a hint from localStorage on <html>.
  scripts: [
    { inline: 'document.documentElement.dataset.hint = localStorage.getItem("hint") || "none";' },
    { src: "/consent.js", strategy: "defer" },
  ],
};

export default function Root({ children }: LayoutProps) {
  return (
    <div className="site">
      <nav><Link href="/">Home</Link> <Link href="/notes" prefetch>Notes</Link></nav>
      <main>{children}</main>
    </div>
  );
}
