"use client";
import { useState } from "react";

// Shows a record it is given, and counts for itself.
export function Pick({ name }: { name: string }) {
  const [n, setN] = useState(0);
  return <button type="button" className="pick" onClick={() => setN(n + 1)}>{name} {n}</button>;
}
