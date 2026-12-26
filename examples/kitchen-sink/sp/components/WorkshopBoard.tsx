"use client";

import { useEffect, useRef, useState } from "react";
import { sharedState, useEvent, useLive, useMount, useUpload } from "spacepress/react";
import { api } from "../_generated/api";
import styles from "./WorkshopBoard.module.css";

export const display = sharedState({ dismissals: 0 });

export function WorkshopBoard() {
  // The element `ref={toggle}` is on: read in handlers and effects, in the browser.
  const toggle = useRef<HTMLButtonElement>();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const handouts = useUpload(api.handouts);
  const openWorkshops = useLive(api.events.list({
    where: { registrationOpen: true }, columns: { id: true }, limit: 100,
  }));
  const workshops = openWorkshops.data;
  const count = workshops ? workshops.length : 0;
  useMount(() => { setReady(true); });
  // Escape closed the panel: put the keyboard back on the button that opens it.
  useEffect(() => {
    if (display.dismissals > 0) toggle.current?.focus();
  }, [display.dismissals]);
  useEvent("keydown", (event) => {
    if (open && event.key === "Escape") {
      setOpen(false);
      display.dismissals += 1;
    }
  });

  return (
    <aside className={styles.board}>
      <button ref={toggle} type="button" disabled={!ready} aria-expanded={open} onClick={() => { setOpen(!open); }}>
        Workshops with open registration
      </button>
      <p className={styles.count} hidden={!open}>{count} workshops have open registration.</p>
      <label hidden={!open}>
        Upload handout
        <input type="file" accept="application/pdf" multiple
          onChange={(event: Event) => handouts.start((event.target as HTMLInputElement).files)} />
      </label>
      <ul hidden={!open}>
        {handouts.files.map((file) => (
          <li key={file.uploadId}>
            {file.name}: {file.phase} <progress value={file.loaded} max={file.total} />
            <button type="button" hidden={file.phase !== "failed"} onClick={() => handouts.retry(file.uploadId)}>Continue</button>
            <button type="button" hidden={file.phase !== "uploading"} onClick={() => handouts.cancel(file.uploadId)}>Cancel</button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
