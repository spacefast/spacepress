/** @jsxImportSource react */
"use client";
import { use, useEffect, useState } from "react";
import { go } from "./go";

export const islandRuntime = "react";
export const islandRouter = true;

let data: Promise<void> | undefined;

// As a page for members does: it reads its data in the browser and then sends some visitors away.
export function Waits() {
  if (typeof window !== "undefined" && !location.search.includes("now")) use(data ??= new Promise((resolve) => setTimeout(resolve, 300)));
  const [count, set] = useState(0);
  useEffect(() => { if (!location.search.includes("stay")) go("/styled"); }, []);
  return <button id="waits" onClick={() => set(count + 1)}>waits {count}</button>;
}
