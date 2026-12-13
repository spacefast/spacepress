import type { PageProps } from "spacepress/app";
import { PlanToggle } from "../../components/PlanToggle";

export const prerender = true;
export const metadata = { title: "Pricing" };

export default async function PricingPage({ db }: PageProps) {
  const p = await db.pricing.get();
  return (
    <section>
      <h1>Transparent Platform Pricing ({p.currency})</h1>
      <PlanToggle starter={p.starterMonthly} pro={p.proMonthly} />
      <div className="atlas-card">
        <h3>Enterprise</h3>
        <p className="atlas-meta">{p.enterpriseLabel} — dedicated edge rules, Batcache tuning, and 24/7 SRE support.</p>
      </div>
    </section>
  );
}
