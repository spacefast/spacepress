// Intl.NumberFormat rounding options and day periods, in typed TypeScript and package JavaScript. Expectations come from Node 22.
import { defineConfig, mutation } from "spacepress";
import { dropCents, formatAll, roundTo, roundUp } from "./intl-options-helpers.mjs";

const run = (handler: () => unknown) => mutation({}, handler);

export const roundingModes = run(() => {
  const values = [1.1, -1.1, 2.5, -2.5, 3.5, 0];
  const digits = { maximumFractionDigits: 0 };
  return [
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "ceil" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "floor" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "expand" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "trunc" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "halfCeil" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "halfFloor" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "halfTrunc" })),
    values.map((n) => n.toLocaleString("en-US", { ...digits, roundingMode: "halfEven" })),
    new Intl.NumberFormat("en-US", { notation: "compact", roundingMode: "floor" }).format(1990),
  ];
});

export const cashRounding = run(() => {
  const francs = new Intl.NumberFormat("en-US", { style: "currency", currency: "CHF", roundingIncrement: 5 });
  return [1.22, 1.23, 1.275, -1.23].map((n) => francs.format(n));
});

export const wholePrices = run(() => {
  const price = { style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger" } as const;
  const euros = { style: "currency", currency: "EUR", currencyDisplay: "name", trailingZeroDisplay: "stripIfInteger" } as const;
  return [
    [12, 12.5, 0, -3, 1234.004].map((n) => n.toLocaleString("en-US", price)),
    [1, 1.5, 2].map((n) => n.toLocaleString("en-US", euros)),
    new Intl.NumberFormat("en-US", price).formatToParts(12),
  ];
});

export const packages = run(() => [dropCents(12), roundUp(1.01), roundTo(7, 5), roundTo(1234, 250)]);

export const roundingIncrements = run(() => {
  const name = (options: object) => { try { return new Intl.NumberFormat("en-US", options).format(7); } catch (e) { return (e as Error).name; } };
  return [
    [3, 7, 0, -5, 15, 5001, NaN, null, "5", 5.5, undefined].map((step) => roundTo(7, step)),
    name({ roundingIncrement: 5 }), name({ roundingIncrement: 5, maximumSignificantDigits: 2 }), name({ roundingIncrement: 5, notation: "compact" }),
    name({ roundingIncrement: 5, minimumFractionDigits: 1, maximumFractionDigits: 2 }),
  ];
});

export const storedOptions = run(() => {
  const halfEven = { maximumFractionDigits: 0, roundingMode: "halfEven" };
  const fives = { maximumFractionDigits: 0, roundingIncrement: 5 };
  const whole = { minimumFractionDigits: 2, trailingZeroDisplay: "stripIfInteger" };
  return [new Intl.NumberFormat("en-US", halfEven).format(2.5), (12).toLocaleString("en-US", fives), (10).toLocaleString("en-US", whole), (10.25).toLocaleString("en-US", whole)];
});

export const roundingPriorities = run(() =>
  ["auto", "morePrecision", "lessPrecision", undefined, "bad"].map((priority) => [roundTo(7, 5, priority), roundTo(-7, 5, priority)]),
);

export const wideBigInts = run(() => {
  const days = { style: "unit", unit: "day", unitDisplay: "long" } as const;
  return [
    1000000000000000004n.toLocaleString("cs-CZ", days),
    1000000000000000000n.toLocaleString("en-US", { style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger" }),
    1234567890123456789n.toLocaleString("en-US", { maximumFractionDigits: 0, roundingMode: "ceil" }),
    1234567890123456789n.toLocaleString("en-US", { maximumSignificantDigits: 3 }),
    new Intl.NumberFormat("en-US", { style: "currency", currency: "CHF", roundingIncrement: 5 }).format(9223372036854775807n),
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, roundingIncrement: 5 }).formatToParts(1000000000000000n),
    [123456789012344n, 123456789012346n].map((n) => n.toLocaleString("en-US", { maximumFractionDigits: 0, roundingIncrement: 5 })),
    (10n ** 4000n + 1n).toLocaleString("en-US", { maximumSignificantDigits: 3 }).length,
  ];
});

export const dayPeriods = run(() => {
  const nine = new Date("1970-01-01T09:05:00Z");
  return [
    nine.toLocaleTimeString("en-US", { timeZone: "UTC", hour: "numeric", minute: "2-digit", dayPeriod: "long" }),
    nine.toLocaleTimeString("en-US", { timeZone: "UTC", hour: "numeric", dayPeriod: "short" }),
    nine.toLocaleTimeString("en-GB", { timeZone: "UTC", hour: "numeric", dayPeriod: "long" }),
    nine.toLocaleTimeString("en-GB", { timeZone: "UTC", hour: "numeric", hour12: true, dayPeriod: "long" }),
    new Intl.DateTimeFormat("en-US", { timeZone: "UTC", hour: "numeric", dayPeriod: "long" }).formatToParts(nine),
    ["en-US", "en-GB"].map((tag) => new Intl.DateTimeFormat(tag, { timeZone: "UTC", hour: "numeric", dayPeriod: "long" }).resolvedOptions().dayPeriod ?? "unused"),
  ];
});

export const decimalStrings = run(() => {
  const texts = ["1.22500000000000001", "-1.22500000000000001", "1.225", "1234567890123.1251", "1234567890123.1250", "1.22999999999999999999", " 0.00500000000000000001 ", "9.99999999999999999e2"];
  const usd = { style: "currency", currency: "USD" };
  return [
    formatAll(texts, { ...usd, roundingMode: "halfEven" }),
    formatAll(texts.slice(0, 3), { ...usd, roundingMode: "halfTrunc" }),
    formatAll(["1.22999999999999999999", "-1.22000000000000000001"], { ...usd, roundingMode: "floor" }),
    formatAll(["1.22000000000000000001", "7.50000000000000000001"], { maximumSignificantDigits: 1, roundingMode: "ceil" }),
    formatAll(["1.02500000000000000001", "1.025", "1.07499999999999999999"], { ...usd, roundingIncrement: 5 }),
    formatAll(["0.12500000000000000001"], { style: "percent", roundingMode: "halfEven" }),
    formatAll(["1250.0000000000000001", "1250"], { notation: "compact", roundingMode: "halfEven" }),
    formatAll([{ valueOf: () => "1.22500000000000001" }], { ...usd, roundingMode: "halfEven" }),
  ];
});

export default defineConfig({ name: "language-intl-options" });
