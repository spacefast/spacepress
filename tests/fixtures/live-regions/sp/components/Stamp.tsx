"use client";
import { useRef } from "react";
import { useMount } from "spacepress/react";

export function Stamp() {
  const box = useRef<HTMLTimeElement>(null);
  useMount(() => { if (box.current) box.current.replaceChildren("local time"); });
  return <p className="stamp"><time ref={box}>server time</time></p>;
}
