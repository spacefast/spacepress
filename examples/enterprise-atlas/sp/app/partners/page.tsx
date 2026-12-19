import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Solution Partners",
  description: "Agencies and cloud engineers delivering high-scale SpacePress deployments.",
};

export default function Page() {
  return <PillarPage slug="partners" title={metadata.title} description={metadata.description} />;
}
