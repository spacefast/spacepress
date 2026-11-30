import { collection, f } from "spacepress";

// A docs tree whose read rule hides members-only items from visitors.
export const guides = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  members: f.boolean().default(false),
}, {
  hierarchical: true,
  access: { read: (ctx) => (ctx.user ? true : { members: false }) },
});

// onPublish sees `previous: null` for a row created published (the draft row when a draft is published).
export const notes = collection({ title: f.text(), firstPublish: f.boolean().optional() }).on({
  onPublish: async ({ row, previous, db }) => {
    await db.system.notes.update(row.id, { firstPublish: previous === null });
  },
});
