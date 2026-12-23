import { db } from "spacepress/server";

export const access = "anyone";

export async function GET() {
  return Response.json((await db.notes.list()).length);
}
