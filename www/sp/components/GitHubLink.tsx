"use client";

import { useState } from "react";
import { useMount } from "spacepress/react";

export function GitHubLink() {
  const [stars, setStars] = useState(0);
  const thousands = stars / 1000;
  const count = stars < 1000 ? String(stars) :
    `${thousands >= 10 ? Math.round(thousands) : thousands.toFixed(1).replace(/\.0$/, "")}k`;

  useMount(() => {
    const load = async () => {
      const key = "sp:gh-stars:spacefast/spacepress";
      try {
        const cached: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null");
        if (cached && typeof cached === "object" && "ts" in cached && "stars" in cached &&
            typeof cached.ts === "number" && typeof cached.stars === "number" &&
            Date.now() - cached.ts < 30 * 60 * 1000) {
          setStars(cached.stars);
          return;
        }
      } catch {
        // Session storage is optional.
      }

      try {
        const response = await fetch("/gh-stars.json");
        if (!response.ok) return;
        const meta: unknown = await response.json();
        if (!meta || typeof meta !== "object") return;
        let next = "stars" in meta && typeof meta.stars === "number" ? meta.stars : 0;
        if (next > 0) setStars(next);
        if ("public" in meta && meta.public === true) {
          const live = await fetch("https://api.github.com/repos/spacefast/spacepress", {
            headers: { Accept: "application/vnd.github+json" },
          });
          if (live.ok) {
            const data: unknown = await live.json();
            if (data && typeof data === "object" && "stargazers_count" in data && typeof data.stargazers_count === "number") {
              next = data.stargazers_count;
              setStars(next);
            }
          }
        }
        sessionStorage.setItem(key, JSON.stringify({ stars: next, ts: Date.now() }));
      } catch {
        // Keep any count the site's snapshot provided.
      }
    };
    void load();
  });

  return (
    <a className="sp-btn sp-btn-ghost sp-btn-sm sp-hide-sm sp-gh-btn"
      href="https://github.com/spacefast/spacepress" target="_blank" rel="noopener noreferrer">
      <span>GitHub</span>
      <span className="sp-gh-stars" hidden={stars <= 0} aria-label={`${stars} GitHub stars`}>★ {count}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
