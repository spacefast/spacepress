/** @jsxImportSource react */
"use client";
import { useState } from "react";
import type { ReactNode as Rendered } from "react";
import type { ReactNode } from "spacepress/app";
import { Total } from "./store";

export const islandRuntime = "react";

export function Store({ children }: { children?: ReactNode }) {
  const [total, set] = useState(0);
  return (
    <Total.Provider value={{ total, add: () => set((n) => n + 1) }}>
      <output id="total">total {total}</output>
      {children as Rendered}
    </Total.Provider>
  );
}
