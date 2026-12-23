/** @jsxImportSource react */
"use client";
import { useContext } from "react";
import { Total } from "./store";

export const islandRuntime = "react";
export const islandRouter = true;

const go = (href: string) => {
  if (document.dispatchEvent(new CustomEvent("sp:navigate", { cancelable: true, detail: { href } }))) window.location.assign(href);
};

export function Counter({ label }: { label: string }) {
  const { total, add } = useContext(Total);
  return (
    <section>
      <h2 id="label">{label} counter</h2>
      <button id="add" onClick={add}>{label} {total}</button>
      <button id="go-about" onClick={() => go("/about?from=push#label")}>about</button>
      <button id="go-api" onClick={() => go("/api/hello")}>api</button>
    </section>
  );
}
