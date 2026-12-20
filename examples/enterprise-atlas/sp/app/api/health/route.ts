import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const s = await db.site.get();
  return Response.json({ ok: true, brand: s.brandName, status: s.statusBanner });
}
