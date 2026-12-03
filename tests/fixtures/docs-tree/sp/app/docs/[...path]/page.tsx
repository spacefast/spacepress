import { Html, type PageProps } from "spacepress/app";
import { Blocks } from "../../../components/Blocks";
import type { DocsPage } from "../../../components/tree";

async function load(path: string): Promise<DocsPage> {
  const res = await fetch(`${process.env.DOCS_API}/pages/${path}`);
  return (await res.json()) as DocsPage;
}

export const metadata = async ({ params }: PageProps<"docs/[...path]">) => {
  const page = await load(params.path.join("/"));
  return { title: page.title, description: page.description };
};

export default async function Doc({ params }: PageProps<"docs/[...path]">) {
  const page = await load(params.path.join("/"));
  return (
    <article className="doc">
      <h1>{page.title}</h1>
      <div className="note"><Html value={page.note} /></div>
      <Blocks nodes={page.body} />
    </article>
  );
}
