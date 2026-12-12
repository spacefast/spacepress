"use client";

import { useRef } from "react";
import type { ReactNode } from "spacepress/app";

export function CodeDialog({ name, children }: { name: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>View code</button>
      <dialog ref={dialog} className="feature-panel" aria-label={name}>
        <div className="demo-row">
          <strong>{name}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <>{children}</>
      </dialog>
    </div>
  );
}
