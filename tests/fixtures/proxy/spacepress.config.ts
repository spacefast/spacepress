// app/proxy.ts keeps members' pages closed (tests/app_router.rs `a_proxy_runs_for_every_way_a_page_leaves`).
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "gate",
  trailingSlash: false,
  headers: [{ source: "/(.*)", headers: [{ key: "X-Rule", value: "1" }, { key: "X-Both", value: "rule" }] }],
  redirects: [{ source: "/first", destination: "/members", permanent: false }],
  rewrites: { beforeFiles: [{ source: "/m", destination: "/members" }] },
});
