type Item = { id: number; title: string; price: number; label: string; tone?: "warm" | "cool" };

const items: { id: number; title: string; price: number; label: string; tone: string }[] = [
  { id: 1, title: "Mug", price: 12, label: "New", tone: "warm" },
];

function List({ heading, items }: { heading: string; items: Item[] }) {
  return <ul title={heading}>{items.map((item) => <li key={item.id}>{item.title} {item.tone}</li>)}</ul>;
}

export function Card() {
  return <List heading="Shop" items={items} />;
}

export function Inline() {
  return <List heading="Shop" items={[{ id: 1, title: "Mug", price: 12, label: "New" }, { id: 2, title: "Cup", price: 9, label: "New", tone: "blue" }]} />;
}
