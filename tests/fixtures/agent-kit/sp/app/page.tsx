import { shoppingItems } from "../server/reads";

export const metadata = { title: "Shopping list" };

export default async function Home() {
  const items = await shoppingItems();
  return (
    <ul>
      {items.map((name) => <li>{name}</li>)}
    </ul>
  );
}
