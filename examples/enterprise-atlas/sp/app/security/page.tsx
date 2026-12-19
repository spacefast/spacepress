import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Security & Compliance",
  description: "SOC 2 Type II, strict CSP, isolated private storage, and sealed runtime guarantees.",
};

export default function Page() {
  return <PillarPage slug="security" title={metadata.title} description={metadata.description} />;
}
