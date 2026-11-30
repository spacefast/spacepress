import { collection, f } from "spacepress";

// Drafts are for staff: anyone reads published notes, authors and up read drafts too.
export const notes = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }).optional(),
}, {
  title: "title",
  access: {
    read: "anyone",
    readDrafts: "author",
    create: "author",
    update: "editor",
    delete: "editor",
  },
});
