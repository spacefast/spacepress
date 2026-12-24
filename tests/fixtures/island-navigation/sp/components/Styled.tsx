/** @jsxImportSource react */
"use client";
import { useEffect } from "react";

export const islandRuntime = "react";

// As CSS-in-JS libraries do: one stylesheet, added once.
export function Styled() {
  useEffect(() => {
    if (document.getElementById("made-styled")) return;
    document.head.append(Object.assign(document.createElement("style"), { id: "made-styled", textContent: "#styled { color: rgb(1, 2, 3); }" }));
  }, []);
  return <p id="styled">styled</p>;
}
