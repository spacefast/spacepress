"use client";
import { useUpload } from "spacepress/react";
import { api } from "#sp/api";

/** Uploads to show and steer. */
export function Clips() {
  const clips = useUpload(api.clips);
  const total = clips.files.length;
  return (
    <section className="clips">
      <input type="file" aria-label="Clips" multiple onChange={(event: Event) => clips.start((event.target as HTMLInputElement).files)} />
      <b>{total} clips, {clips.pending ? "sending" : "idle"}</b>
      <ul>
        {clips.files.map((file) => (
          <li key={file.uploadId}>
            <span>{file.name} {file.phase} {file.loaded} of {file.total}</span>
            <button className="pause" onClick={() => clips["pause"](file.uploadId)}>Pause</button>
            <button className="resume" onClick={() => clips.resume(file.uploadId)}>Resume</button>
            <button className="cancel" onClick={() => clips.cancel(file.uploadId)}>Cancel</button>
          </li>
        ))}
      </ul>
      <button className="clear" onClick={() => clips.clear()}>Clear</button>
    </section>
  );
}
