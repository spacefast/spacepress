"use client";
import { useReducer } from "react";

export const islandRuntime = "react";

// Only a layout renders it.
export function Bar({ id, start }: { id: string; start: number }) {
  const [n, add] = useReducer((v: number) => v + 2, start);
  return <button id={id} onClick={add}>{id} {n}</button>;
}
