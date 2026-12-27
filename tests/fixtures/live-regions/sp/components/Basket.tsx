"use client";
import { useState } from "react";

// Draws a list the server didn't write.
export function Basket() {
  const [items, setItems] = useState<string[]>([]);
  return <div className="basket"><button type="button" onClick={() => setItems([...items, `item ${items.length}`])}>Add</button><ol>{items.map((item) => <li key={item}>{item}</li>)}</ol></div>;
}
