import { query } from "spacepress";

// nav() and pager() read as the action's caller.
export const tree = query({ access: "anyone" }, async ({ db }) => {
  const items = await db.guides.nav();
  return items.map((item) => item.title);
});
export const systemTree = query({ access: "anyone" }, async ({ db }) => {
  const items = await db.system.guides.nav();
  return items.map((item) => item.title);
});
export const next = query({ access: "anyone" }, async ({ db }, input: { id: number }) => {
  const pager = await db.guides.pager(input.id);
  return pager.next === null ? null : pager.next.title;
});
