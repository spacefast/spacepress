import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";

// One form per row on /queue: the row's hidden id names what it changes.
export const rename = mutation({ access: "anyone" }, async ({ db }, { id, name }: { id: number; name: string; note?: string; was?: string; elements?: string; contains?: string; querySelector?: string; parentElement?: string }) => {
  await db.system.signatures.update(id, { name });
  return id;
});
// Refuses a long name, which comes back in the form.
export const shorten = mutation({ access: "anyone" }, async ({ db }, { id, name }: { id: number; name: string }) => {
  if (name.length > 8) throw new HttpError(422, "invalid_input", "Too long", "/name");
  await db.system.signatures.update(id, { name });
  return id;
});
// Adds a record, as a message form does.
export const post = mutation({ access: "anyone" }, async ({ db }, { name }: { name: string }) => {
  await db.system.signatures.create({ name });
  return 1;
});
// Changes nothing the page shows.
export const report = mutation({ access: "anyone" }, async (_, { id }: { id: number; name?: string }) => id);
// Names the records the visitor ticked.
export const tick = mutation({ access: "anyone" }, async ({ db }, { ids }: { ids?: string[] }) => {
  await db.system.signatures.create({ name: `ticked ${(ids ?? []).join("+")}` });
  return 1;
});
export const remove = mutation({ access: "anyone" }, async ({ db }, { id }: { id: number; note?: string }) => {
  await db.system.signatures.delete(id);
  return id;
});
