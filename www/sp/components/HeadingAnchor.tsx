"use client";

import { useState } from "react";

export function HeadingAnchor({ id, label }: { id: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const hash = `#${id}`;

  const copy = async (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !navigator.clipboard) return;
    event.preventDefault();
    history.replaceState(history.state, "", hash);
    if (copied) return;
    try {
      await navigator.clipboard.writeText(new URL(hash, location.href).href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // The address bar still points to this section when clipboard access fails.
    }
  };

  return (
    <a href={hash} aria-label={`Copy link to ${label}`}
      className={copied ? "sp-heading-anchor is-copied" : "sp-heading-anchor"} onClick={copy}>#</a>
  );
}
