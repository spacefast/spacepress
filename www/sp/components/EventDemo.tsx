"use client";

import { useState } from "react";

export function EventDemo({ sky, mountains }: { sky: string; mountains: string }) {
  const [going, setGoing] = useState(false);

  return (
    <figure className="event-demo">
      <div className="event-art">
        <img src={mountains} alt="" />
        <img src={sky} alt="" />
        <h3>Perseid meteor shower</h3>
        <p>August 12 · Sunset Ridge</p>
      </div>
      <div className="event-actions">
        <span role="status">{going ? "You’re going! 4 spots left" : "5 spots left"}</span>
        <button type="button" onClick={() => setGoing(!going)}>
          {going ? "Cancel RSVP" : "RSVP"}
        </button>
      </div>
      <figcaption>Interactive example · Reservations stay in this tab.</figcaption>
    </figure>
  );
}
