export const editable = true;
const SIGNS: Record<string, { sign: string }> = { Comet: { sign: "+" } };
function Sign({ label, icon }: { label: string; icon: boolean }) {
  return icon ? <i>{SIGNS[label]!.sign}</i> : <b>{label}</b>;
}
export function Planet({ icon = false }: { icon?: boolean }) {
  return <aside><p>Planet words</p><Sign label="Comet" icon={icon} /></aside>;
}
