import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Enterprise Platform",
  description: "Dedicated clusters, SSO/OIDC federation, audit trails, and zero-downtime rollouts.",
};

export default function Page() {
  return <PillarPage slug="enterprise" title={metadata.title} description={metadata.description} />;
}
