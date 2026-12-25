"use client";
import { useState } from "react";
import type { ReactNode as Rendered } from "react";
import type { ReactNode } from "spacepress/app";

export const islandRuntime = "react";

// The server children leave the document while it is closed.
export function Panel({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(true);
  return <section><button id="toggle" onClick={() => setOpen(!open)}>{open ? "Close" : "Open"}</button>{open ? (children as Rendered) : null}</section>;
}
