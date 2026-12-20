import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "About Enterprise Atlas",
  description: "Built to run massive declarative apps on WordPress at Nginx speeds.",
};

export default function Page() {
  return <PillarPage slug="about" title={metadata.title} description={metadata.description} />;
}
