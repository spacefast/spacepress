// Number formatting options the ES2022 library doesn't declare, written in place and kept in a variable.
(12).toLocaleString("en-US", { style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger" });
new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, roundingMode: "ceil", roundingIncrement: 5 });
const rounded = { maximumFractionDigits: 0, roundingMode: "halfEven", roundingIncrement: 5 };
new Intl.NumberFormat("en-US", rounded);
const whole = { minimumFractionDigits: 2, trailingZeroDisplay: "stripIfInteger" };
(10.25).toLocaleString("en-US", whole);
const text = { maximumFractionDigits: 0, roundingIncrement: "5" };
(10).toLocaleString("en-US", text);
declare const settings: { maximumFractionDigits: number; roundingIncrement: string | null; roundingMode: string | null; trailingZeroDisplay: unknown };
new Intl.NumberFormat("en-US", settings);
export {};
