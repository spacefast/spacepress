import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const list = await db.metrics.list({ orderBy: { sortOrder: "asc" }, limit: 20 });
  return {
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ metrics: list }),
  };
}
