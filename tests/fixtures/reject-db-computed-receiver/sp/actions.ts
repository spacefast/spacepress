import { query, table, f } from "spacepress";
export const notes = table({ title: f.text() });
// `choose()` would never run: every `db` member compiles to the same database.
export const count = query({ access: "anyone" }, async ({ db }) => {
  let evaluated = false;
  const choose = () => {
    evaluated = true;
    return db;
  };
  const rows = await choose().notes.count();
  return { evaluated, rows };
});
