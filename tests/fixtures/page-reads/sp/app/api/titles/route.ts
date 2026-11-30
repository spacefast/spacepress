import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const notes = await db.notes.list({ orderBy: { id: "asc" } });
  return new Response(notes.map((n) => n.title).join(","));
}
