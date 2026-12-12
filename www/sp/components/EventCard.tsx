import { useFormState } from "spacepress/app";
import { previewRsvp } from "../rsvp";
import { RsvpButton } from "./RsvpButton";

export function EventCard() {
  const { result, error } = useFormState(previewRsvp);
  return (
    <section>
      <h4>Perseid meteor shower</h4>
      <p>August 12 · Sunset Ridge</p>
      <form action={previewRsvp}>
        <label>Seats
          <input name="seats" type="number" required
            min={1} max={5} autoFocus={!!(result || error)}
            defaultValue={result?.seats ?? 1} />
        </label>
        <RsvpButton initial={result?.remaining ?? 5} />
        {error && <p role="alert">{error.message}</p>}
      </form>
    </section>
  );
}
