"use client";

import { useRef, useState } from "react";
import { useEvent } from "spacepress/react";
import type { ReactNode } from "spacepress/app";

export function MobileNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEvent("keydown", (event) => {
    if (event.key !== "Escape" || !open || event.defaultPrevented) return;
    if (document.querySelector("dialog[open]")) return;
    event.preventDefault();
    setOpen(false);
    button.current?.focus();
  }, "document");

  useEvent("click", (event) => {
    if (open && event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
  }, "document");

  return (
    <div ref={root} className="sp-mobile-nav">
      <button
        ref={button}
        type="button"
        className="sp-nav-toggle"
        aria-controls="sp-mobile-navigation"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>
      <nav
        id="sp-mobile-navigation"
        className={open ? "sp-mobile-drawer is-open" : "sp-mobile-drawer"}
        aria-label="Mobile navigation"
        onClick={(event: MouseEvent) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
      >
        <>{children}</>
      </nav>
    </div>
  );
}
