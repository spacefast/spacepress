import { PillarPage } from "../../components/Cards";

export const prerender = true;

export const metadata = {
  title: "Privacy Policy",
  description: "Zero third-party trackers, encrypted sessions, and explicit data residency controls.",
};

export default function Page() {
  return <PillarPage slug="privacy" title={metadata.title} description={metadata.description} />;
}
