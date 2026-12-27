// Writes what robots.ts, sitemap.ts and manifest.ts return as the text Next.js sent. Yours to edit or replace.
type One = string | string[];
type Rule = { userAgent?: One; allow?: One; disallow?: One; crawlDelay?: number; other?: Record<string, string | number | (string | number)[] | undefined> };
export type RobotsFile = { rules: Rule | Rule[]; sitemap?: One; host?: string };
export type SitemapEntry = {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
  alternates?: { languages?: Record<string, string | undefined> };
  images?: string[];
};
export type SitemapFile = SitemapEntry[];
export type ManifestFile = Record<string, unknown>;

const list = (value: One | undefined): string[] => value === undefined || value === "" ? [] : Array.isArray(value) ? value : [value];
const lines = (name: string, value: One | undefined) => list(value).map((item) => `${name}: ${item}\n`).join("");

const others = (more: Rule["other"]) => Object.entries(more ?? {}).map(([name, value]) => value === undefined ? "" : (Array.isArray(value) ? value : [value]).map((item) => `${name}: ${item}\n`).join("")).join("");

export function robotsText(data: RobotsFile): string {
  const rules = Array.isArray(data.rules) ? data.rules : [data.rules];
  const groups = rules.map((rule) => `${lines("User-Agent", rule.userAgent || "*")}${lines("Allow", rule.allow)}${lines("Disallow", rule.disallow)}${rule.crawlDelay ? `Crawl-delay: ${rule.crawlDelay}\n` : ""}${others(rule.other)}\n`);
  return `${groups.join("")}${data.host ? `Host: ${data.host}\n` : ""}${lines("Sitemap", data.sitemap)}`;
}

function entryText(item: SitemapEntry): string {
  const languages = Object.entries(item.alternates?.languages ?? {}).map(([language, href]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${href}" />\n`).join("");
  const images = (item.images ?? []).map((image) => `<image:image>\n<image:loc>${image}</image:loc>\n</image:image>\n`).join("");
  const changed = item.lastModified;
  const date = changed === undefined || changed === "" ? "" : `<lastmod>${typeof changed === "string" ? changed : changed.toISOString()}</lastmod>\n`;
  const often = item.changeFrequency ? `<changefreq>${item.changeFrequency}</changefreq>\n` : "";
  const priority = item.priority === undefined ? "" : `<priority>${item.priority}</priority>\n`;
  return `<url>\n<loc>${item.url}</loc>\n${languages}${images}${date}${often}${priority}</url>\n`;
}

export function sitemapText(data: SitemapFile): string {
  const images = data.some((item) => (item.images ?? []).length > 0) ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : "";
  const languages = data.some((item) => Object.keys(item.alternates ?? {}).length > 0) ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${images}${languages}>\n${data.map(entryText).join("")}</urlset>\n`;
}
