// Number formatting options the ES2022 library doesn't declare, written in place and kept in a variable.
(12).toLocaleString("en-US", { style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger" });
new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, roundingMode: "ceil", roundingIncrement: 5 });
const rounded = { maximumFractionDigits: 0, roundingMode: "halfEven", roundingIncrement: 5 };
new Intl.NumberFormat("en-US", rounded);
const whole = { minimumFractionDigits: 2, trailingZeroDisplay: "stripIfInteger" };
(10.25).toLocaleString("en-US", whole);
// @ts-expect-error a rounding mode is text
new Intl.NumberFormat("en-US", { roundingMode: 5 });
export {};
