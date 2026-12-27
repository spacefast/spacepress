// Dates that name no day, and the fields date and time methods always show. Expectations come from Node 22.
import { defineConfig, mutation } from "spacepress";
import { compared, isInvalid } from "./date-defaults-helpers.mjs";

const run = (handler: () => unknown) => mutation({}, handler);

export const comparedDates = run(() => compared());

export const datesWithoutADay = run(() =>
  ["12:00", "10:30:45Z", "2:30 PM", "Mon, 10:30", "10:30 Thu", "noon", "now", "+1 day", "2 days 12:00", "GMT+02:00", "UTC"].map((s) => [isNaN(Date.parse(s)), isInvalid(s)]),
);

export const literalClocks = run(() => [isNaN(Date.parse("25:00")), isNaN(new Date("12:00").getTime())]);

export const yearsWithAZone = run(() => ["2024 UTC", "1830 GMT", "2024 EST", "2024 GMT+0200", "Mon 2024 Z"].map((s) => Date.parse(s)));

export const givenDates = run(() =>
  [
    "2024-01-02T03:04:05Z", "2024-01-02T03:04:05.678+02:00", "2024-01-02 03:04:05Z", "Tue, 02 Jan 2024 10:00:00 GMT",
    "Tue Jan 02 2024 10:00:00 GMT+0100 (Central European Standard Time)", "Jan 2, 2024 10:00 AM UTC", "2 Jan 2024 10:00 GMT",
    "1/2/2024 10:00 GMT", "Jan 2 2024 10:00 EST", "10:00 GMT 2 Jan 2024",
  ].map((s) => new Date(s).getTime()),
);

export const defaultFields = run(() => {
  const date = new Date("2024-03-05T19:07:00Z");
  return [
    date.toLocaleDateString("en-GB", { timeZone: "UTC", hour: "numeric", minute: "2-digit" }),
    date.toLocaleDateString("en-GB", { timeZone: "UTC", timeZoneName: "short" }),
    date.toLocaleTimeString("en-GB", { timeZone: "UTC", month: "short", day: "numeric" }),
    date.toLocaleString("en-GB", { timeZone: "UTC", timeZoneName: "short" }),
    date.toLocaleDateString("en-GB", { timeZone: "UTC", month: "long" }),
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", era: "short" }).format(date),
    date.toLocaleTimeString("en-US", { timeZone: "UTC", hour: "numeric", dayPeriod: "long" }),
    date.toLocaleDateString("en-US", { timeZone: "UTC", hour: "numeric", dayPeriod: "long" }),
  ];
});

export const datesAfterAZone = run(() =>
  ["1999 GMT 12/24", "1999 GMT+02:00 1 Jan", "2024 GMT 5 PM", "2024 GMT 12/24 5 PM", "2024  GMT", "2024 EST"].map((s) => Date.parse(s)),
);

export const defaultFieldParts = run(() => {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", timeZoneName: "short" });
  const { year, month, day, hour } = format.resolvedOptions();
  return [format.formatToParts(new Date("2024-03-05T19:07:00Z")), year, month, day, hour ?? "none"];
});

export default defineConfig({ name: "language-date-defaults" });
