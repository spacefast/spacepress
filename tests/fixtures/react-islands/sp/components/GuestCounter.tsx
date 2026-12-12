"use client";
import { useState } from "react";

export const islandRuntime = "react";
export const blocks = ["GuestCounter"];

export function GuestCounter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      {`${label}: ${count}`}
    </button>
  );
}
