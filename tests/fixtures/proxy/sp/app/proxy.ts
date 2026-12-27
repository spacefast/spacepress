import type { ProxyResult, RouteRequest } from "spacepress/app";
import { isClosed } from "../lib/closed";

export const matcher = ["/((?!api|open\\.txt).*)"];

export default async function proxy(request: RouteRequest): Promise<ProxyResult> {
  const cookies = request.headers["cookie"] ?? "";
  if (request.path === "/broken") throw new Error("broken");
  if (request.path === "/teapot") return new Response("no coffee", { status: 418, headers: { "x-pot": "1", "cache-control": "public, max-age=60" } });
  if (request.path === "/teams" && request.query.get("team") === "red") return new Response("not yours", { status: 403 });
  if (request.path === "/alias") return { rewrite: "/seen?from=alias" };
  if (isClosed(request.path) && !cookies.includes("pass=yes")) {
    return { status: 307, headers: { location: "/open?next=" + encodeURIComponent(request.path) } };
  }
  return {
    headers: [["set-cookie", "a=1; Path=/"], ["set-cookie", "b=2; Path=/"], ["x-both", "proxy"]],
    requestHeaders: { ...request.headers, "x-theme": request.path === "/seen" ? "light" : "dark" },
  };
}
