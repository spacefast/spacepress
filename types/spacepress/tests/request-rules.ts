import { defineConfig } from "spacepress";

defineConfig({
  trailingSlash: false,
  wordpressUrls: false,
  headers: [{ source: "/(.*)", headers: [{ key: "X-Frame-Options", value: "DENY" }] }],
  redirects: [
    { source: "/old/:slug", destination: "/blog/:slug", permanent: true },
    { source: "/away", destination: "https://garden.example", statusCode: 302, has: [{ type: "host", value: "garden.example" }] },
  ],
  rewrites: {
    beforeFiles: [{ source: "/:slug.md", destination: "/markdown/:slug", missing: [{ type: "cookie", key: "plain" }] }],
  },
});
defineConfig({ rewrites: [{ source: "/a", destination: "/b" }] });

// @ts-expect-error a redirect says whether it is permanent
defineConfig({ redirects: [{ source: "/a", destination: "/b" }] });
// @ts-expect-error one status, not two
defineConfig({ redirects: [{ source: "/a", destination: "/b", permanent: true, statusCode: 301 }] });
// @ts-expect-error a host condition needs a value
defineConfig({ headers: [{ source: "/a", has: [{ type: "host" }], headers: [{ key: "x", value: "y" }] }] });
// @ts-expect-error the groups are beforeFiles, afterFiles and fallback
defineConfig({ rewrites: { before: [{ source: "/a", destination: "/b" }] } });
