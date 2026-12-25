"use client";
import { useReducer } from "react";

export const islandRuntime = "react";

// A layout and its pages render it.
export function Both({ id, start }: { id: string; start: number }) {
  const [n, add] = useReducer((v: number) => v + 2, start);
  return <button id={id} onClick={add}>{id} {n}</button>;
}
