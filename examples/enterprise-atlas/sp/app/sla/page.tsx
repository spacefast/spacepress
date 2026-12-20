import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Service Level Agreement",
  description: "99.99% edge availability backed by multi-region CDN and Atomic failover.",
};

export default function Page() {
  return <PillarPage slug="sla" title={metadata.title} description={metadata.description} />;
}
