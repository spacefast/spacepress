import { defineConfig, f, table } from "spacepress";

export const contacts = table({
  email: f.text().max(191).unique().optional(),
  active: f.boolean().default(false).optional(),
  parentId: f.ref(() => contacts).optional(),
}, { existingTable: "adopt_legacy_contacts" });
export const bookmarks = table({ contactId: f.ref(contacts).optional() });

export default defineConfig({ name: "adoption-indexes" });
