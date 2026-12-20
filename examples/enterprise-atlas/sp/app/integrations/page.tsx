import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Ecosystem Integrations",
  description: "Native webhooks, WordPress Abilities, Batcache, WP Cloud Edge, and Action Scheduler.",
};

export default function Page() {
  return <PillarPage slug="integrations" title={metadata.title} description={metadata.description} />;
}
