import type { RouteRequest } from "spacepress/app";

export const access = "anyone";

export function GET(request: RouteRequest) {
  return Response.json({ theme: request.headers["x-theme"] ?? null });
}
