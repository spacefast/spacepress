import { files } from "spacepress";

export const clips = files({ accept: ["text/plain"], maxBytes: 20_000_000, access: { read: "anyone", create: "anyone", delete: "admin" } });
