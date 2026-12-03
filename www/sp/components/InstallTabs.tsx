"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "spacepress/app";

export function InstallTabs({
  command, agentCopy, cliCopy, note,
}: {
  command: string;
  agentCopy: ReactNode;
  cliCopy: ReactNode;
  note: ReactNode;
}) {
  const [cli, setCli] = useState(false);
  const agentTab = useRef<HTMLButtonElement>(null);
  const cliTab = useRef<HTMLButtonElement>(null);

  const switchTab = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = event.key === "Home" ? false : event.key === "End" ? true : !cli;
    setCli(next);
    if (next) cliTab.current?.focus();
    else agentTab.current?.focus();
  };

  return (
    <div className="sp-install-box">
      <div className="sp-install-tabs" role="tablist" aria-label="Start method" onKeyDown={switchTab}>
        <button ref={agentTab} id="sp-agent-tab" type="button" role="tab" aria-controls="sp-agent-panel"
          className={cli ? "sp-install-tab" : "sp-install-tab is-active"}
          aria-selected={!cli} tabIndex={cli ? -1 : 0} onClick={() => setCli(false)}>
          Agent prompt
        </button>
        <button ref={cliTab} id="sp-cli-tab" type="button" role="tab" aria-controls="sp-cli-panel"
          className={cli ? "sp-install-tab is-active" : "sp-install-tab"}
          aria-selected={cli} tabIndex={cli ? 0 : -1} onClick={() => setCli(true)}>
          CLI
        </button>
      </div>
      <div className="sp-cli-pill" id="sp-agent-panel" role="tabpanel" aria-labelledby="sp-agent-tab" hidden={cli}>
        <span className="sp-agent-preview">
          <code>Read https://spacepress.dev/start.md and https://spacepress.dev/rules.md, then build a SpacePress app…</code>
        </span>
        <>{agentCopy}</>
      </div>
      <div className="sp-cli-pill" id="sp-cli-panel" role="tabpanel" aria-labelledby="sp-cli-tab" hidden={!cli}>
        <span>
          <span className="sp-prompt">$ </span>
          <code>{command}</code>
        </span>
        <>{cliCopy}</>
      </div>
      <>{note}</>
    </div>
  );
}
