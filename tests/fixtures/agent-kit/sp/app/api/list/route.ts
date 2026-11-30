import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const items = await db.shoppingList.list();
  return Response.json(items.map((item) => item.name));
}
