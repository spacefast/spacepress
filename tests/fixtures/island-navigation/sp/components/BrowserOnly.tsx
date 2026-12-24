/** @jsxImportSource react */
"use client";
import { go } from "./go";

export const islandRuntime = "react";
export const islandRouter = true;

// The build can't draw it, so React writes its first HTML in the browser.
export function BrowserOnly() {
  return <p id="drawn">{window.location.pathname} <button id="go-words" onClick={() => go("/words")}>words</button></p>;
}
