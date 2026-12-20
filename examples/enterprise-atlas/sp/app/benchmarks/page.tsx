import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Performance Benchmarks",
  description: "Measured warm/cold SQL counts, OPcache chunk sizes, and sub-millisecond static delivery.",
};

export default function Page() {
  return <PillarPage slug="benchmarks" title={metadata.title} description={metadata.description} />;
}
