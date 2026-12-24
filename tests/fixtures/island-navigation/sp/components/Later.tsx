/** @jsxImportSource react */
"use client";
import { useContext } from "react";
import { Total } from "./store";

export const islandRuntime = "react";

// Only /about and /bare have it, so its script comes with the navigation there.
export function Later() {
  return <output id="later">later {useContext(Total).total}</output>;
}
