import type { PageProps } from "spacepress/app";
import { ProductCard } from "../../components/Cards";

export const metadata = { title: "Marketplace" };

export default async function MarketplacePage({ db }: PageProps) {
  const list = await db.products.list({ orderBy: { downloads: "desc" }, limit: 40 });
  return (
    <section>
      <h1>App Marketplace</h1>
      <div className="atlas-grid">
        {list.map((p) => <ProductCard product={p} />)}
      </div>
    </section>
  );
}
