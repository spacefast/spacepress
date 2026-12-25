// Rules before pages (tests/app_router.rs `request_rules_answer_as_nextjs_does`). Next.js 16.4.5 gave the expected answers.
import { defineConfig } from "spacepress";

const markdown = ["/fixed", "/blog/:slug"];

export default defineConfig({
  name: "rules",
  trailingSlash: false,
  headers: [
    { source: "/(.*)", headers: [{ key: "X-Frame-Options", value: "DENY" }] },
    { source: "/blog/:slug", headers: [{ key: "X-Slug", value: "is-:slug" }] },
    { source: "/leaf.txt", headers: [{ key: "X-Leaf", value: "1" }] },
  ],
  redirects: [
    { source: "/Old/:slug", destination: "/blog/:slug", permanent: true },
    { source: "/plans/hidden", destination: "/fixed", permanent: false },
    // A cache leaves these two out of its key, so nobody else may get either answer.
    { source: "/ad", has: [{ type: "query", key: "gclid" }], destination: "/fixed", permanent: true },
    { source: "/", has: [{ type: "query", key: "utm_source", value: "old" }], destination: "/fixed", permanent: true },
    { source: "/ext", destination: "https://garden.example", permanent: false },
    { source: "/deep/:path*", destination: "/docs/:path*?from=deep", permanent: false },
    { source: "/who", has: [{ type: "query", key: "name", value: "(?<name>.+)" }], destination: "/blog/:name", permanent: false },
    { source: "/fixed", missing: [{ type: "cookie", key: "seen" }], has: [{ type: "header", key: "X-Gate" }], destination: "/", statusCode: 303 },
  ],
  rewrites: {
    beforeFiles: [
      ...markdown.map((source) => ({ source: `${source}\\.md`, destination: `/docs/markdown${source}` })),
      ...markdown.map((source) => ({
        source,
        has: [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }],
        destination: `/docs/markdown${source}`,
      })),
      { source: "/:slug\\.txt", missing: [{ type: "query", key: "raw" }], destination: "/blog/:slug" },
    ],
    afterFiles: [
      { source: "/fixed", destination: "/blog/never" },
      { source: "/list/:kind", destination: "/blog/list" },
    ],
    fallback: [{ source: "/:any(\\w+)", destination: "/blog/fallback" }],
  },
});
