import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Terms of Service",
  description: "Enterprise licensing, uptime commitments, and transparent operational boundaries.",
};

export default function Page() {
  return <PillarPage slug="terms" title={metadata.title} description={metadata.description} />;
}
