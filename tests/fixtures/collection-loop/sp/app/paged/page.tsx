import { f } from "spacepress";
import { CollectionLoop, Live, type PageProps } from "spacepress/app";

// The page's own `page`, with a default: the loop is on the page the page says it is.
export const search = { page: f.integer().default(2) };

export default function Paged({ search }: PageProps<"paged">) {
  return (
    <main>
      <p id="page">{search.page}</p>
      <Live id="list">
        <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage={1}>
          {(change) => <h2>{change.title}</h2>}
        </CollectionLoop>
      </Live>
    </main>
  );
}
