import { mutation } from "spacepress";

export const vote = mutation({ access: "anyone" }, async (_ctx, { choice }: { choice: string }) => choice);
