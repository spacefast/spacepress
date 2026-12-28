import { f, table } from "spacepress";

// A page's `<Live>` region shows how many there are, and anyone may add one.
export const visits = table({ name: f.text() }, { access: { read: "anyone", create: "anyone", update: "admin", delete: "admin" } });
