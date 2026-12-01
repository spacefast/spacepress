import { mutation } from "spacepress";
import { db, HttpError } from "spacepress/server";

// The server validates input before calling the handler.
export const greet = mutation({ access: "anyone" }, ({ name }: { name: string }) => {
  if (name.length < 1 || name.length > 60) {
    throw new HttpError(422, "invalid_input", "name must be 1 to 60 characters", "/name");
  }
  return { message: `Hello, ${name}!` };
});

// Globals use the trusted API. Only the public site name is rendered.
export async function publicSiteName() {
  const site = await db.globals.site.get();
  return site.name;
}
