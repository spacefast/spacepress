import type { RouteCtx, RouteRequest } from "spacepress";
import { FEATURED_EXAMPLES } from "../../../data/featured-examples";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const rows = await db.examples.list({
    where: { name: { in: FEATURED_EXAMPLES } },
    orderBy: { position: "asc", id: "asc" },
    limit: 100,
  });
  const data = rows.map((row) => ({
    name: row.name,
    title: row.title,
    summary: row.summary,
    repo: row.repo,
    path: row.path,
    playgroundUrl: `/play?example=${row.name}`,
    githubUrl: `https://github.com/${row.repo}/tree/main/${row.path}`,
  }));

  return Response.json({ examples: data });
}
