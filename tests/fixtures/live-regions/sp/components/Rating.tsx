"use client";
import { useState } from "react";

// Keeps what the visitor chose in a hidden field of its own.
export function Rating() {
  const [stars, setStars] = useState(0);
  return (
    <span>
      <input type="hidden" name="name" value={`${stars} stars`} />
      <button type="button" onClick={() => setStars(4)}>Four stars</button>
    </span>
  );
}
