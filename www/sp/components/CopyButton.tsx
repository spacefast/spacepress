"use client";

import { useState } from "react";

export function CopyButton({
  text, label, description, variant = "inline",
}: {
  text: string;
  label: string;
  description?: string;
  variant?: "inline" | "code";
}) {
  const [feedback, setFeedback] = useState("");
  const style = variant === "code" ? "sp-copy-btn" : "sp-copy-inline";
  const copy = async () => {
    if (feedback !== "") return;
    try {
      await navigator.clipboard.writeText(text);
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
