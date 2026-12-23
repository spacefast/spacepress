// The same options as an npm package would pass them, through SpacePress's checked JavaScript.
export const dropCents = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger" });
export const roundUp = (n) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, roundingMode: "ceil" }).format(n);
export const roundTo = (n, step, priority) => {
  try {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, roundingIncrement: step, roundingPriority: priority }).format(n);
  } catch (e) {
    return e.name;
  }
};
export const formatAll = (values, options) => {
  const formatter = new Intl.NumberFormat("en-US", options);
  return values.map((value) => formatter.format(value));
};
