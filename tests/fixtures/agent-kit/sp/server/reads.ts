import { query } from "spacepress";

export const shoppingItems = query({ access: "anyone" }, async ({ db }) => {
  const items = await db.shoppingList.list({ orderBy: { id: "asc" } });
  return items.map((item) => item.name);
});

export const getEvent = query({ access: "anyone" }, async ({ db }, input: { slug: string }) => {
  return await db.cookingEvents.get({ slug: input.slug });
});
