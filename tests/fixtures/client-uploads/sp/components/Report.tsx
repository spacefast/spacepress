"use client";
import { useState } from "react";
import { useMutation, useUpload } from "spacepress/react";
import { api } from "#sp/api";

/** An action that takes the files themselves, and shows their uploads. */
export function Report({ title }: { title: string }) {
  const [sent, setSent] = useState("");
  const submit = useMutation(api.submitReport);
  const problem = submit.error?.message;
  const onSubmit = async (event: Event) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const [attachment, scans] = Array.from(form.querySelectorAll('input[type="file"]')).map((input) => (input as HTMLInputElement).files);
    const saved = await submit.mutate({
      title: (form.elements.namedItem("title") as HTMLInputElement).value,
      attachment: attachment?.[0],
      pages: Array.from(scans ?? []).map((scan) => ({ scan })),
    });
    setSent(`${saved.attachment}:${saved.pages.join()}`);
  };
  return (
    <form className="report" onSubmit={onSubmit}>
      <input name="title" defaultValue={title} />
      <input type="file" aria-label="Attachment" />
      <input type="file" aria-label="Scans" multiple />
      <progress value={submit.uploads.loaded} max={submit.uploads.total} />
      <ul>
        {submit.uploads.files.map((file) => <li key={file.uploadId}>{file.name} {file.phase}</li>)}
      </ul>
      {problem && <p role="alert">{problem}</p>}
      <button disabled={submit.pending}>Send</button>
      <output>{sent}</output>
    </form>
  );
}
