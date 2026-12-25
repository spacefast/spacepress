/** @jsxImportSource react */
"use client";
import { use, useEffect, useState } from "react";
import { go } from "./go";

export const islandRuntime = "react";
export const islandRouter = true;

let data: Promise<void> | undefined;

// As a page for members does: it reads its data in the browser and then sends some visitors away.
export function Waits() {
  return <div><Drawn /><Waiting /></div>;
}

function Drawn() {
  return <i>{typeof window !== "undefined" && location.search.includes("wrong") ? "browser" : "server"}</i>;
}

function Waiting() {
  if (typeof window !== "undefined" && !location.search.includes("now")) {
    Object.assign(window, { waiting: true });
    use(data ??= new Promise((resolve) => { if (!location.search.includes("wrong")) setTimeout(resolve, 300); }));
  }
  const [count, set] = useState(0);
  useEffect(() => { if (!location.search.includes("stay")) go("/styled"); }, []);
  return <button id="waits" onClick={() => set(count + 1)}>waits {count}</button>;
}
