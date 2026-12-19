import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "System Architecture",
  description: "Compile-time TypeScript lowering, OPcache chunk splitting, shadow tables, and Nginx static delivery.",
};

export default function Page() {
  return <PillarPage slug="architecture" title={metadata.title} description={metadata.description} />;
}
