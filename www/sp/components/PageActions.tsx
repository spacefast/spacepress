"use client";

import { useRef, useState } from "react";
import { useEvent } from "spacepress/react";

export function PageActions({ mdPath, title }: { mdPath: string; title: string }) {
  const fullMdUrl = `https://spacepress.dev${mdPath}`;
  const prompt = `Read ${fullMdUrl} (${title}) and help me with questions about it.`;
  const chatgptUrl = `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
  const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;

  const actions = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [markdown, setMarkdown] = useState("");

  useEvent("click", (event) => {
    if (open && event.target instanceof Node && !actions.current?.contains(event.target)) setOpen(false);
  }, "document");
  useEvent("keydown", (event) => {
    if (!open || event.key !== "Escape" || event.defaultPrevented) return;
    if (document.querySelector("dialog[open]")) return;
    event.preventDefault();
    setOpen(false);
    toggle.current?.focus();
  }, "document");

  const copy = async () => {
    if (feedback !== "") return;
    try {
      let text = markdown;
      if (text === "") {
        const response = await fetch(mdPath);
        if (!response.ok) throw new Error("Markdown unavailable");
        text = await response.text();
        setMarkdown(text);
      }
      await navigator.clipboard.writeText(text);
      setOpen(false);
      setFeedback("Copied Markdown");
    } catch {
      setOpen(false);
      setFeedback("Copy failed");
    }
    setTimeout(() => setFeedback(""), 1600);
  };

  return (
    <div ref={actions} className="sp-page-actions">
      <blockquote className="sp-sr-only">
        For AI coding agents: start with{" "}
        <a href="/start.md">/start.md</a> (build playbook) and{" "}
        <a href="/rules.md">/rules.md</a> (compiler rules), see{" "}
        <a href="/llms.txt">/llms.txt</a> for the complete documentation index, or read this page as Markdown at{" "}
        <a href={mdPath}>{mdPath}</a>.
      </blockquote>
      <button type="button" className={feedback === "Copied Markdown" ? "sp-pa-main is-copied" : "sp-pa-main"} aria-live="polite" onClick={copy}>
        {feedback || "Copy Markdown"}
      </button>
      <button
        type="button"
        className="sp-pa-caret"
        ref={toggle}
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="More page actions"
      >
        ▾
      </button>
      <div className="sp-pa-menu" role="menu" hidden={!open}>
        <button type="button" role="menuitem" onClick={copy}>
          <span>Copy as Markdown</span>
          <small>Clean GFM for LLMs</small>
        </button>
        <a role="menuitem" href={mdPath} target="_blank" rel="noopener noreferrer">
          <span>View Markdown</span>
          <small>.md source ↗</small>
        </a>
        <a role="menuitem" href={chatgptUrl} target="_blank" rel="noopener noreferrer">
          <span>Open in ChatGPT</span>
          <small>Ask about this page ↗</small>
        </a>
        <a role="menuitem" href={claudeUrl} target="_blank" rel="noopener noreferrer">
          <span>Open in Claude</span>
          <small>Ask about this page ↗</small>
        </a>
        <a role="menuitem" href="/start.md" target="_blank" rel="noopener noreferrer">
          <span>start.md</span>
          <small>Agent build playbook ↗</small>
        </a>
        <a role="menuitem" href="/rules.md" target="_blank" rel="noopener noreferrer">
          <span>rules.md</span>
          <small>Compiler rules ↗</small>
        </a>
        <a role="menuitem" href="/llms.txt" target="_blank" rel="noopener noreferrer">
          <span>llms.txt</span>
          <small>Full site index ↗</small>
        </a>
      </div>
    </div>
  );
}
