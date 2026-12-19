import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Contact Engineering Sales",
  description: "Reach our architecture team for migration planning and load-testing reviews.",
};

export default function Page() {
  return <PillarPage slug="contact" title={metadata.title} description={metadata.description} />;
}
