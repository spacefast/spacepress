// <Search> and <SearchResults> (docs/pages.md, "Search"): the form and the results list.
import { Search, SearchResults } from "spacepress/app";

export const form = Search({});
export const labelled = Search({ action: "/find", label: "Search workshops", placeholder: "bread", className: "search" });
// @ts-expect-error the form's field is always `q`: it has no `name` to set
export const renamed = Search({ name: "s" });
// @ts-expect-error a label is text
export const numbered = Search({ label: 3 });

// `q` comes from the page's `search` export, so it may be absent.
declare const query: string | undefined;
export const everywhere = SearchResults({ q: query });
export const oneKind = SearchResults({ kind: "events", q: "bread", page: 2, perPage: 20, className: "results" });
export const empty = SearchResults({ q: null });
// @ts-expect-error the results need the query, even an absent one
export const noQuery = SearchResults({ kind: "events" });
// @ts-expect-error a page is a number
export const wrongPage = SearchResults({ q: "bread", page: "2" });
// @ts-expect-error the kind is its name, not the kind
export const wrongKind = SearchResults({ q: "bread", kind: { name: "events" } });

// `.searchable()` on a collection's text fields: which fields `search` matches.
import { collection, f } from "spacepress";

export const recipes = collection({
  title: f.text(),
  intro: f.richText().searchable(),
  author: f.email().searchable(),
  internalNotes: f.text().optional().searchable(false),
  servings: f.integer(),
});
export const explicitOn = f.text().searchable(true);
// @ts-expect-error a number isn't searched: filter it with `where`
export const countSearch = f.integer().searchable();
// @ts-expect-error the flag is a boolean
export const wrongFlag = f.text().searchable("yes");

// <CollectionLoop> (docs/decisions/2026-12-11-collection-loop.md): a registered kind's items, typed.
import { CollectionLoop } from "spacepress/app";
import type { JSX } from "spacepress/jsx-runtime";

declare const markup: JSX.Element;
export const loop = CollectionLoop({
  kind: "posts",
  where: { title: { like: "A%" } },
  orderBy: { title: "asc", id: "desc" },
  perPage: 10,
  children: (post, index, posts) => {
    const title: string = post.title;
    const count: number = index + posts.length;
    return [title, count, markup];
  },
});
export const every = CollectionLoop({ kind: "posts", perPage: "all", inherit: false, className: "list", children: () => markup });
// @ts-expect-error the kind is one the app registered
export const unknownKind = CollectionLoop({ kind: "nope", children: () => markup });
// @ts-expect-error orderBy names the kind's own fields
export const unknownOrder = CollectionLoop({ kind: "posts", orderBy: { nope: "asc" }, children: () => markup });
// @ts-expect-error the loop needs the function that renders an item
export const noChild = CollectionLoop({ kind: "posts" });
// @ts-expect-error `perPage` is a number or "all"
export const wrongSize = CollectionLoop({ kind: "posts", perPage: "many", children: () => markup });
export const itemFields = CollectionLoop({
  kind: "posts",
  // @ts-expect-error an item has only its kind's fields
  children: (post) => post.nope,
});

// `feed` names the kind's own date and text fields.
export const dated = collection(
  { title: f.text(), day: f.date(), summary: f.text().optional() },
  { feed: { date: "day", description: "summary", size: 50 } },
);
export const noFeed = collection({ title: f.text() }, { feed: false });
// @ts-expect-error the feed date is a date or timestamp field
export const wrongDate = collection({ title: f.text(), day: f.date() }, { feed: { date: "title" } });
