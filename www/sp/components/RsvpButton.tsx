"use client";
import { useState } from "react";
import { useMutation } from "spacepress/react";
import { api } from "../_generated/api";

export function RsvpButton({ initial }: { initial: number }) {
  const [left, setLeft] = useState(initial);
  const rsvp = useMutation(api.previewRsvp);
  const submit = async (event: Event) => {
    event.preventDefault();
    const form = (event.target as HTMLButtonElement).form;
    if (!form?.reportValidity()) return;
    const seats = Number(new FormData(form).get("seats"));
    const result = await rsvp.mutate({ seats }).catch(() => null);
    if (result) setLeft(result.remaining);
  };
  return (
    <div className="event-actions">
      <span role="status">{left} of 5 left</span>
      <button disabled={rsvp.pending} onClick={submit}>
        Try RSVP
      </button>
      {rsvp.error && <p role="alert">Please try again.</p>}
    </div>
  );
}
