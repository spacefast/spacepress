"use client";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function Like({ start, children }: { start: number; children?: ReactNode }) {
  const [count, setCount] = useState(start);
  return <div className={cn("p-4", count > start && "text-red-500")}><button id="like" onClick={() => setCount(count + 1)}>Likes {count}</button>{children}</div>;
}
