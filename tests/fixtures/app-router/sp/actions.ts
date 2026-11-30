import { query } from "spacepress";

// What the pages read, as the visitor.
export const noteTitles = query({ access: "anyone" }, async ({ db }) => {
  const notes = await db.notes.list({ orderBy: { id: "asc" } });
  return notes.map((n) => n.title);
});

export const getNote = query({ access: "anyone" }, async ({ db }, input: { slug: string }) => {
  return await db.notes.get({ slug: input.slug });
});
