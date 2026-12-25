import { files } from "spacepress";

export const papers = files({ accept: ["text/plain"], maxBytes: 1000, access: { read: "anyone", create: "admin" } });
