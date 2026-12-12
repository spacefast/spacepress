"use client";

import { useRef, useState } from "react";

export function AgentPrompt({ command, ideas }: { command: string; ideas: string[] }) {
  const [index, setIndex] = useState(0);
  const [idea, setIdea] = useState(ideas[0]);
  const preview = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  const prompt = idea.trim() + "\n\nUse SpacePress. Read https://spacepress.dev/start.md and https://spacepress.dev/rules.md first. " +
    "For a new project, run `" + command + "` and enter the project directory. Follow AGENTS.md. " +
    "Run `npx spacepress check` and resolve diagnostics. Start local WordPress with `npm run dev`, verify the app and share the local URL.";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("manual");
      preview.current?.showModal();
      setTimeout(() => manual.current?.select(), 0);
    }
  };

  const another = () => {
    const next = (index + 1) % ideas.length;
    setIndex(next);
    setIdea(ideas[next]);
    setStatus("");
    input.current?.focus();
  };

  return (
    <div className="launch">
      <div className="launch-box">
        <textarea ref={input} aria-label="Describe your app" placeholder="What would you like to build?"
          rows={3} value={idea} onInput={() => {
            setIdea(input.current?.value ?? "");
            setStatus("");
          }} />
        <div className="launch-actions">
          <button type="button" className="launch-shuffle" onClick={another}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2c2 0 3.5-1.6 5-3.5M14 9c1.4-2 3-3 5-3h2m-4-4 4 4-4 4" />
            </svg>
            Another idea
          </button>
          <button type="button" className="launch-preview" aria-haspopup="dialog"
            onClick={() => {
              setStatus("");
              preview.current?.showModal();
            }}>
            View full prompt
          </button>
          <button type="button" className="launch-copy" onClick={copy} disabled={!idea.trim()} aria-live="polite">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="8" y="8" width="13" height="13" rx="3" />
              <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
            </svg>
            {status === "copied" ? "Copied" : "Copy prompt"}
          </button>
        </div>
        <dialog ref={preview} className="launch-manual" aria-label="Full prompt">
          <label htmlFor="full-prompt">{status === "manual" ? "Clipboard unavailable. Select and copy the full prompt below." : "Full prompt with setup instructions"}</label>
          <textarea ref={manual} id="full-prompt" rows={9} readOnly value={prompt} />
          <div className="launch-actions">
            <button type="button" className="launch-preview" onClick={() => preview.current?.close()}>Hide prompt</button>
            <button type="button" className="launch-copy" onClick={copy} disabled={!idea.trim()} aria-live="polite">
              {status === "copied" ? "Copied" : "Copy prompt"}
            </button>
          </div>
        </dialog>
      </div>
      <p className="launch-hint" role="status">
        Paste into your coding agent.{" "}
        Preview with <a href="https://wordpress.studio/">WordPress Studio ↗</a>
      </p>
    </div>
  );
}
