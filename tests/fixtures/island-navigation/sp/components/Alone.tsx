/** @jsxImportSource react */
"use client";
import { useEffect, useState } from "react";
import { go } from "./go";

export const islandRuntime = "react";
export const islandRouter = true;

export function Alone({ name, items }: { name: string; items: string[] }) {
  const [count, set] = useState(0);
  // As CSS-in-JS libraries do: one stylesheet, added once.
  useEffect(() => {
    if (document.getElementById("made-alone")) return;
    const style = Object.assign(document.createElement("style"), { id: "made-alone", textContent: "#count { color: rgb(1, 2, 3); }" });
    document.head.append(style);
  }, []);
  const shallow = (at: string) => history.pushState({ ...history.state, spShown: history.state?.spShown ?? location.pathname + location.search }, "", at);
  return (
    <section>
      <button id="count" onClick={() => set(count + 1)}>{name} {count}</button>
      <button id="go-two" onClick={() => go("/alone/two")}>two</button>
      <button id="go-words" onClick={() => go("/words")}>words</button>
      <ul id="items">{items.map((item) => <li key={item}>{item}</li>)}</ul>
      <button id="shallow" onClick={() => { shallow("?tab=1"); shallow("?tab=2"); }}>shallow</button>
      <button id="go-slow" onClick={() => go("/words?slow")}>slow</button>
    </section>
  );
}
