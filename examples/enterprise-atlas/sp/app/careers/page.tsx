import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Careers at Atlas",
  description: "Join our compiler, PHP runtime, and distributed edge engineering teams.",
};

export default function Page() {
  return <PillarPage slug="careers" title={metadata.title} description={metadata.description} />;
}
