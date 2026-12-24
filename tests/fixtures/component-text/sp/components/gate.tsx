import type { ReactNode } from "react";
export const editable = true;
export function Gate({ staff, admin, rows, info }: { staff: boolean; admin: ReactNode; rows: { title: string; body: string }[]; info: { summary: string } }) {
  return <aside>{staff && <div>{admin}{rows.map((row) => <p key={row.title}>{row.title}{row.body}</p>)}<em>{info.summary}</em></div>}</aside>;
}
const SIGNS: Record<string, { sign: string }> = { Comet: { sign: "+" } };
export function Pick({ choices, facts }: { choices: { label: string }[]; facts: { text: ReactNode; caption?: string }[] }) {
  return <div>{choices.map((choice) => <i key={choice.label}>{SIGNS[choice.label]!.sign}</i>)}{facts.map((fact, i) => <p key={i}>{fact.text}{fact.caption}</p>)}</div>;
}
