"use client";
import { useReducer } from "react";

export const islandRuntime = "react";

// A layout and its pages render it.
export function Both({ id, start, note }: { id: string; start: number; note?: string }) {
  const [n, add] = useReducer((v: number) => v + 2, start);
  return <button id={id} onClick={add}>{id} {n}{note}</button>;
}
