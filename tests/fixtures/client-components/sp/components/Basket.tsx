"use interactive";
import { sharedState } from "spacepress/interactive";

export const basket = sharedState({ n: 0, step: 2 });

export function BasketAdd() {
  return <button type="button" onClick={() => { const __spShared = basket.step; basket.n += __spShared; }}>Add</button>;
}

export function BasketTotal() {
  const label = `${basket.n} in the basket`;
  return <output>{label}</output>;
}

