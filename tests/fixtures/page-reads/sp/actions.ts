import { mutation, query } from "spacepress";

// What pages read: one query, called by the layout, the page and `metadata`. It runs once per
// request for each input (tests/php/page_reads.php counts its database reads).
export const listNotes = query({ access: "anyone" }, async ({ db }, input: { limit: number }) => {
  const notes = await db.notes.list({ orderBy: { id: "desc" }, limit: input.limit });
  return { titles: notes.map((n) => n.title) };
});

// `db.system` bypasses visitor rules: it reads every row, as the system does.
export const trustedTitles = mutation({ access: "anyone" }, async ({ db }) => {
  const rows = await db.system.notes.list({ orderBy: { id: "asc" } });
  return rows.map((n) => n.title).join(",");
});

// `db.<kind>` reads as the action's caller.
export const visitorTitles = mutation({ access: "anyone" }, async ({ db }) => {
  const rows = await db.notes.list({ orderBy: { id: "asc" } });
  return rows.map((n) => n.title).join(",");
});
