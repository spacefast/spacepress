"use client";
import type { ReactNode as Rendered } from "react";
import type { ReactNode } from "spacepress/app";

export const islandRuntime = "react";

export function Frame({ title, children }: { title: string; children?: ReactNode }) {
  return <section title={title}>{children as Rendered}</section>;
}
