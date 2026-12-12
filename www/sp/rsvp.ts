import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";

export const previewRsvp = mutation(
  { access: "anyone", rateLimit: "60/min" },
  async (_, { seats }: { seats: number }) => {
    if (!Number.isInteger(seats) || seats < 1 || seats > 5) {
      throw new HttpError(422, "invalid_input",
        "Choose 1 to 5 seats.", "/seats");
    }
    return { seats, remaining: 5 - seats };
  },
);
