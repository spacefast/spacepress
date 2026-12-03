"use client";

import { useState } from "react";
import { useMount } from "spacepress/react";

type Section = { id: string; num: string; title: string };

export function HandbookContents({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useMount(() => {
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver((entries) => {
      const first = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (first) setActive(first.target.id);
    }, { rootMargin: "-84px 0px -68% 0px" });
    for (const section of sections) {
      const heading = document.getElementById(section.id);
      if (heading) spy.observe(heading);
    }
    return () => spy.disconnect();
  });

  return (
    <aside className="sp-toc" aria-label="Handbook contents">
      <p className="sp-toc-title">In this handbook</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined}
              className={active === section.id ? "is-active" : ""} onClick={() => setActive(section.id)}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", opacity: 0.7 }}>{section.num}</span>
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
