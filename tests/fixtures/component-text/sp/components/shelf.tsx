export const editable = true;
type Mark = "New" | "Sale";
const PLAN: { title: Mark; text: string } = { title: "New", text: "Plan words" };
const ROWS: { title: Mark }[] = [{ title: "Sale" }];
const DEAL = { title: "Sale", text: "Deal words" } satisfies { title: Mark; text: string };
const BOTH = { title: "New", text: "Both words" } as const;
const PLAIN = [{ title: "Plain words" }];
function Badges({ items }: { items: { label: Mark; text: string }[] }) {
  return <ul>{items.map((item) => <li><b>{item.label}</b>{item.text}</li>)}</ul>;
}
function Notes({ items }: { items: { label: string }[] }) {
  return <ul>{items.map((item) => <li>{item.label}</li>)}</ul>;
}
function Tag({ title }: { title: Mark }) {
  return <i>{title}</i>;
}
function Info({ info }: { info: { label: Mark; summary: string } }) {
  return <p><b>{info.label}</b>{info.summary}</p>;
}
export function Shelf() {
  return (
    <section>
      <h2>Shelf words</h2>
      <p><b>{PLAN.title}</b>{PLAN.text}</p>
      <p><b>{DEAL.title}</b>{DEAL.text}</p>
      <p><b>{BOTH.title}</b><Tag title={BOTH.title as Mark} />{BOTH.text}</p>
      <ul>{ROWS.map((row) => <li>{row.title}</li>)}</ul>
      <ul>{PLAIN.map((row) => <li>{row.title}</li>)}</ul>
      <Badges items={[{ label: "New", text: "Badge words" }]} />
      <Notes items={[{ label: "Note words" }]} />
      <Info info={{ label: "New", summary: "Info words" }} />
    </section>
  );
}
