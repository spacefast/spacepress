"use interactive";
import { sharedState } from "spacepress/interactive";

export const basket = sharedState({ n: 0, step: 2 });

export function BasketAdd() {
  return <button type="button" onClick={() => { basket.n += basket.step; }}>Add</button>;
}

export function BasketTotal() {
  const label = `${basket.n} in the basket`;
  return <output>{label}</output>;
}

