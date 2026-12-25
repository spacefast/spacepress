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

// An island with server children of its own, which React draws.
export function Remark({ label, children }: { label: string; children?: ReactNode }) {
  return <aside id="remark">{label}{children as Rendered}</aside>;
}
