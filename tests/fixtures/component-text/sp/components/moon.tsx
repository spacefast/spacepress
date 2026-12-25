import { notFound } from "spacepress/app";
export const editable = true;
const SIGNS: Record<string, { sign: string }> = { Luna: { sign: "+" } };
function Sign({ label, icon }: { label: string; icon: boolean }) {
  if (icon && !SIGNS[label]) notFound();
  return <b>{icon ? "found" : label}</b>;
}
export function Moon({ icon = false }: { icon?: boolean }) {
  return <aside><p>Moon words</p><Sign label="Luna" icon={icon} /></aside>;
}
