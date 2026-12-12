"use client";

import { useState } from "react";

export function EventDemo() {
  const [going, setGoing] = useState(false);
  return (
    <div className="event-actions">
      <span role="status">
        {going ? 4 : 5} spots left
      </span>
      <button onClick={() => setGoing(!going)}>
        {going ? "Cancel RSVP" : "RSVP"}
      </button>
    </div>
  );
}
