"use client";
import { useEffect, useState } from "react";

export default function About() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <p id="about">{ready ? "Ready in the browser" : "Waiting"}</p>;
}
