"use client";

import { useRef, useState } from "react";
import { useEvent, useMount } from "spacepress/react";

// `match` holds the lowercased title, group and searchable text, computed once when the index loads.
type SearchItem = {
  href: string; title: string; description: string; group: string;
  match: { title: string; group: string; text: string };
};
const initialItems: SearchItem[] = [];

export function SiteSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [shortcut, setShortcut] = useState("⌘K");
  const [items, setItems] = useState(initialItems);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const terms = normalized.split(/\s+/);
  const results = normalized === "" ? items.slice(0, 10) : items
    .map((item) => {
      const { title, group, text } = item.match;
      const score = terms.every((term) => typeof term === "string" && text.includes(term))
        ? terms.reduce((sum, term) => {
            if (typeof term !== "string") return sum;
            if (title.startsWith(term)) return sum + 10;
            if (title.includes(term)) return sum + 6;
            return sum + (group.includes(term) ? 3 : 1);
          }, 0)
        : 0;
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((entry) => entry.item);

  useMount(() => {
    if (!/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)) setShortcut("Ctrl K");
  });

  const show = async () => {
    if (!dialog.current || dialog.current.open) return;
    setQuery("");
    dialog.current.showModal();
    input.current?.focus();
    if (status === "loading" || status === "ready") return;
    setStatus("loading");
    try {
      const response = await fetch("/search-index.json");
      if (!response.ok) throw new Error("Search index unavailable");
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid search index");
      const pages: SearchItem[] = [];
      for (const entry of data) {
        if (typeof entry?.href === "string" && entry.href.startsWith("/") && !entry.href.startsWith("//") &&
            typeof entry.title === "string" && typeof entry.description === "string" && typeof entry.group === "string") {
          const keywords = typeof entry.keywords === "string" ? entry.keywords : "";
          const title = entry.title.toLowerCase();
          const group = entry.group.toLowerCase();
          const text = `${title} ${group} ${entry.description.toLowerCase()} ${entry.href.toLowerCase()} ${keywords.toLowerCase()}`;
          pages.push({ href: entry.href, title: entry.title, description: entry.description, group: entry.group, match: { title, group, text } });
        }
      }
      setItems(pages);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };

  const close = () => dialog.current?.close();

  useEvent("keydown", async (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.current?.open) close();
      else await show();
      return;
    }
    const target = event.target;
    const editing = target instanceof Element &&
      target.closest("input, textarea, select, [contenteditable='true'], sp-sandbox, sp-play");
    if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !editing && !dialog.current?.open) {
      event.preventDefault();
      await show();
    }
  }, "document");

  const navigateResults = (event: KeyboardEvent) => {
    if (event.isComposing || !(event.target instanceof HTMLElement)) return;
    const target = event.target;
    const field = target === input.current;
    if (!field && !target.matches(".sp-search-results a")) return;
    const links = Array.from(dialog.current?.querySelectorAll<HTMLAnchorElement>(".sp-search-results a") ?? []);
    if (links.length === 0) return;
    if (field && event.key === "Enter") {
      event.preventDefault();
      links[0]?.click();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const index = links.findIndex((link) => link === target);
      if (event.key === "ArrowDown") links[(index + 1) % links.length]?.focus();
      else if (index === 0) input.current?.focus();
      else links[index < 0 ? links.length - 1 : index - 1]?.focus();
    }
  };

  return (
    <div>
      <button type="button" className="sp-search-trigger" aria-label="Search documentation"
        aria-haspopup="dialog" onClick={show}>
        <span>Search</span>
        <kbd>{shortcut}</kbd>
      </button>
      <dialog ref={dialog} className="sp-search-modal" aria-label="Search SpacePress"
        onKeyDown={navigateResults} onClick={(event: MouseEvent) => {
          if (event.target === dialog.current) close();
        }}>
        <div className="sp-search-input-row">
          <input ref={input} type="search" className="sp-search-input" aria-label="Search documentation"
            placeholder="Search Reference, Handbook, Examples, Blog…" autoComplete="off" spellCheck={false}
            value={query} onInput={(event: Event) => {
              if (event.target instanceof HTMLInputElement) setQuery(event.target.value);
            }} />
          <button type="button" className="sp-search-esc" aria-label="Close search" onClick={close}>Esc</button>
        </div>
        <ul className="sp-search-results" aria-label="Search results">
          {results.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={(event: MouseEvent) => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) close();
              }}>
                <div className="sp-search-row-top">
                  <strong>{item.title}</strong>
                  <span className="sp-search-group">{item.group}</span>
                </div>
                <p>{item.description}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="sp-search-empty" role="status" hidden={results.length > 0}>
          {status === "error" ? "Search is unavailable." : status === "ready" ? "No pages match." : "Loading search…"}
        </p>
        <div className="sp-search-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </dialog>
    </div>
  );
}
