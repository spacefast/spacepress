import type { ReactNode } from "react";
export const editable = true;
export function Accent({ children }: { children: ReactNode }) { return <mark>{children}</mark>; }
export function Slab({ title, lede }: { title: ReactNode; lede: string }) {
  return <header><h2>{title}</h2><p>{lede}</p></header>;
}
export function Tiles({ steps }: { steps: { title: string; body: string }[] }) {
  return <ol>{steps.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.body}</span></li>)}</ol>;
}
