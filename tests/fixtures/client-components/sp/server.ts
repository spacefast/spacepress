import { table, mutation, f, files } from "spacepress";

export const like = mutation({ access: "anyone" }, async (_ctx, { postId }: { postId: number }) => { return postId + 100; });

// A kind anyone may read and write, so a browser test can add a row as another visitor and watch
// a `useLive` list pick it up.
export const guestbook = table({ name: f.text() }, { access: { read: "anyone", create: "anyone", update: "admin", delete: "admin" } });

// Files of the account that uploads them, for the browser test that changes the account meanwhile.
export const photos = files({ accept: ["text/plain"], maxBytes: 1000, access: { create: "authenticated", read: "owner", delete: "owner" } });
// Large enough to be sent in parts.
export const clips = files({ accept: ["text/plain"], maxBytes: 10_000_000, access: { create: "authenticated", read: "owner", delete: "owner" } });
