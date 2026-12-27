"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function SearchLink() {
  const q = useSearchParams().get("q") ?? "owls";
  return <Link id="again" href={{ pathname: "/search-notes", query: { q }, hash: "q" }}>Search again</Link>;
}

export default function About() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <>
    <p id="about">{ready ? "Ready in the browser" : "Waiting"}</p>
    <span id="published" suppressHydrationWarning>{new Date().getFullYear()}</span>
    {ready && <span id="later" suppressHydrationWarning>{new Date().getFullYear()}</span>}
    <span id="local">{new Date().getFullYear()}</span>
    <Suspense fallback={null}><SearchLink /></Suspense>
  </>;
}
