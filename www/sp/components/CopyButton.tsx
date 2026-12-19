"use client";

import { useState } from "react";

export function CopyButton({
  text, label, description, variant = "inline",
}: {
  text?: string;
  label: string;
  description?: string;
  variant?: "inline" | "code";
}) {
  const [feedback, setFeedback] = useState("");
  const style = variant === "code" ? "sp-copy-btn" : "sp-copy-inline";
  const copy = async (event: { currentTarget: EventTarget | null }) => {
    if (feedback !== "") return;
    let content = text;
    // Without `text`, copy the code beside the button: a sibling <sp-code>, or the homepage sample's <pre>.
    if (content === undefined && event.currentTarget instanceof HTMLElement) {
      const code = event.currentTarget.parentElement?.querySelector("sp-code");
      if (code instanceof HTMLElement) {
        content = code.dataset.spSource ?? (code.textContent ?? "").replace(/^\n+|\n+$/g, "");
      } else {
        const pre = event.currentTarget.closest(".home-source")?.querySelector("pre");
        if (pre) content = (pre.textContent ?? "").replace(/^\n+|\n+$/g, "");
      }
    }
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setFeedback("Copied");
    } catch {
      setFeedback("Copy failed");
    }
    setTimeout(() => setFeedback(""), 1400);
  };
  return (
    <button
      type="button"
      className={feedback === "Copied" ? `${style} is-copied` : style}
      aria-label={feedback || description}
      aria-live="polite"
      onClick={copy}
    >
      {feedback || label}
    </button>
  );
}
