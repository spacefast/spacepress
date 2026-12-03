// The members app for the legacy-users suite: the users kind extended as design §6.2 shapes it,
// with defaults of each usermeta storage form (text, boolean, date, timestamp, multiple select) and
// a column without one.
import { defineConfig, extend, f } from "spacepress";
export const members = extend("users", {
  fields: {
    name: f.text().max(80),
    plan: f.select(["free", "pro"]).default("free"),
    newsletter: f.boolean().default(true),
    joinedOn: f.date().default("2026-03-01").optional(),
    welcomedAt: f.timestamp().default("2026-03-01T12:00:00+02:00").optional(),
    topics: f.select(["news", "events", "jobs"]).many().default(["news", "events"]),
    bio: f.text().max(200).optional(),
  },
  access: { read: "self", update: "self", create: "anyone", delete: "admin" },
});
export default defineConfig({ name: "members" });
