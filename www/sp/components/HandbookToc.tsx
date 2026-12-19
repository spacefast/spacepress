"use client";

import { useRef } from "react";
import { useMount } from "spacepress/react";
import type { ReactNode } from "spacepress/app";

export function HandbookToc({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement | null>(null);

  const markActive = (id: string) => {
    const container = root.current;
    if (!container || !id) return;
    const target = `#${id}`;
    for (const link of Array.from(container.querySelectorAll("ol a"))) {
      if (link.getAttribute("href") === target) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  useMount(() => {
    const container = root.current;
    if (!container) return;
    const onClick = (event: Event) => {
      const target = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
      const href = target?.getAttribute("href");
      if (href && href.length > 1) markActive(href.slice(1));
    };
    container.addEventListener("click", onClick);
    if (!("IntersectionObserver" in window)) {
      return () => container.removeEventListener("click", onClick);
    }
    const visible = new Set<HTMLElement>();
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!(entry.target instanceof HTMLElement)) continue;
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const first = Array.from(visible)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
      if (first) markActive(first.id);
    }, { rootMargin: "-84px 0px -68% 0px" });
    for (const link of Array.from(container.querySelectorAll("ol a[href^='#']"))) {
      const id = link.getAttribute("href")?.slice(1);
      const heading = id ? document.getElementById(id) : null;
      if (heading) spy.observe(heading);
    }
    return () => {
      container.removeEventListener("click", onClick);
      spy.disconnect();
    };
  });

  return (
    <aside ref={root} className="sp-toc" aria-label="Handbook contents">
      {children}
    </aside>
  );
}
