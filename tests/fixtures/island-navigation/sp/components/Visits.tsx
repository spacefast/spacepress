"use client";
import { useState } from "react";

// Compiled to WordPress's Interactivity API. With another `count`, a `<Live>` region draws it anew with WordPress's router.
export function Visits({ count }: { count: number }) {
  const [more, setMore] = useState(0);
  return <button id="visits" onClick={() => setMore(more + 1)}>{count} visits and {more}</button>;
}
