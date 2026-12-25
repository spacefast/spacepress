import { notFound, redirect } from "spacepress/app";
import type { RouteRequest } from "spacepress/app";

export const access = "anyone";

function leave(to: string) {
  if (to === "gone") notFound();
  redirect(`/${to}`, 307);
}

export function GET(request: RouteRequest) {
  const to = request.query.get("to");
  if (to) leave(to);
  return Response.json({ stayed: true });
}
