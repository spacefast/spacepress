import { f } from "spacepress";
import { CollectionLoop, type PageProps } from "spacepress/app";

// The page's own `page`, with a default: the loop is on the page the page says it is.
export const search = { page: f.integer().default(2) };

export default function Paged({ search }: PageProps<"paged">) {
  return (
    <main>
      <p id="page">{search.page}</p>
      <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage={1}>
        {(change) => <h2>{change.title}</h2>}
      </CollectionLoop>
    </main>
  );
}
