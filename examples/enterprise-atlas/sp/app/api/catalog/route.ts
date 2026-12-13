import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(req: RouteRequest, { db }: RouteCtx) {
  const limit = Number(req.query.get("limit") ?? "12");
  const products = await db.products.list({
    columns: { id: true, name: true, slug: true, priceCents: true, downloads: true },
    orderBy: { downloads: "desc" },
    limit: limit > 0 && limit <= 50 ? limit : 12,
  });
  return {
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ count: products.length, products }),
  };
}
