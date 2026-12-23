import { notFound, type PageProps, type StaticParams } from "spacepress/app";

// The page renders per request; its known addresses are still in the sitemap. A repeated one is listed
// once, one the page has nothing for (`gone`) and one another route serves (`special`) not from here.
export async function staticParams(): Promise<StaticParams<"things/[id]">> {
  return [{ id: "7" }, { id: "a b" }, { id: "7" }, { id: "gone" }, { id: "special" }];
}

// A page with parameters and no metadata anywhere: no code Page, so WordPress's main query found
// nothing at this address; the page is still a 200 titled with the site's name.
export default function Thing({ params }: PageProps<"things/[id]">) {
  if (params.id === "gone") notFound();
  return <h1 className="thing">Thing {params.id}</h1>;
}
