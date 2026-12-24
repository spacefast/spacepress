export const editable = true;
const MARKS: Record<string, { mark: string }> = { Star: { mark: "*" } };
function Badge({ label, icon }: { label: string; icon: boolean }) {
  return icon ? <i>{MARKS[label]!.mark}</i> : <b>{label}</b>;
}
function Icon({ children }: { children: string }) {
  return <i>{MARKS[children]!.mark}</i>;
}
function Tag({ title }: { title: "New" | "Sale" }) {
  return <em>{title}</em>;
}
function Price({ title, staffLabel, staff }: { title: string; staffLabel: string; staff: boolean }) {
  return <p>{title}{staff && <small>{staffLabel}</small>}</p>;
}
export function Rating({ icon = false, staff = false }: { icon?: boolean; staff?: boolean }) {
  return (
    <section>
      <h2>Rating words</h2>
      <Badge label="Star" icon={icon} />
      <Icon>Star</Icon>
      <Tag title="New" />
      <Price title="Price words" staffLabel="Margin words" staff={staff} />
    </section>
  );
}
