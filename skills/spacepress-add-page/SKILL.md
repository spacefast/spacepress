---
name: spacepress-add-page
description: "Use when adding a page or an HTTP route to a SpacePress project under `sp/app/`: a `page.tsx` rendered by WordPress on each request, a `layout.tsx`, a dynamic segment such as `[slug]`, a guarded section, or a `route.ts` that answers its own HTTP methods."
compatibility: "Targets SpacePress 1.0 (WordPress 7.1+, PHP 8.2+). Requires the `spacepress` CLI and Node.js 22+."
---

# Add a page under sp/app/

## When to use

- The app should render a URL itself, from TSX, instead of leaving it to the WordPress theme.
- A URL needs raw HTTP handlers: a webhook, a form target, a file download.

`sp/app/` is optional. Without it, WordPress and its theme render every URL.

## Inputs required

- The URL, and which part of it varies.
- The kinds the page reads: the `schema` tool, or `AGENTS.md`.
- Who may see it.

## Procedure

1. Map the URL to a folder. `sp/app/recipes/[slug]/page.tsx` serves `/recipes/<slug>`.
   `[x]` is one segment, `[...x]` one or more, `[[...x]]` zero or more; `(group)` adds no segment
   and `_private` is never routed.

2. Write the page: a default-exported component, async when it reads data.

   ```tsx
   // sp/app/recipes/[slug]/page.tsx
   import { Content, notFound, type PageProps } from "spacepress/app";
   import { db } from "spacepress/server";

   export const metadata = ({ params }: PageProps<"recipes/[slug]">) => ({ title: params.slug });

   export default async function Recipe({ params }: PageProps<"recipes/[slug]">) {
     const recipe = await db.recipes.get({ slug: params.slug });
     if (!recipe) notFound();
     return (
       <article>
         <h1>{recipe.title}</h1>
         <Content value={recipe.body} />
       </article>
     );
   }
   ```

3. Reads on a page run as the visitor: drafts, rows they may not read and hidden fields never
   reach the HTML. Do not use `db.system.<kind>` on a page to get around that.

   To list a collection, use `<CollectionLoop>` rather than mapping over `list()`. WordPress runs
   the loop, pages it with `?page=N` and purges the page when an item changes:

   ```tsx
   // sp/app/recipes/page.tsx
   import { CollectionLoop } from "spacepress/app";

   export default function Recipes() {
     return (
       <CollectionLoop kind="recipes" orderBy={{ title: "asc", slug: "asc" }} perPage={20} empty={<p>No recipes yet.</p>}>
         {(recipe) => <h2>{recipe.title}</h2>}
       </CollectionLoop>
     );
   }
   ```

   The kind needs a permalink (`permalinks: { recipes: "/recipes/[slug]" }` in `defineConfig()`).
   Choose a name from the generated `LoopableKind`. Use `with={{ tags: true }}` to load a terms
   field as rows. The callback infers their type. A shared component can import `KindRow` from
   `spacepress` and accept `KindRow<"recipes", { tags: true }>`. Keep day headings in the page
   using the callback's `(item, index, items)`. Use `empty` for the no-results message.
   On a page at a taxonomy's permalink the same loop lists that term's items. If the page declares
   its own `search.page`, make it `f.integer().default(1)`: the loop reads the same `?page=N`. Do not write
   an RSS route: the kind's feed is `/recipes/feed/`, and `feed: { date, description, size }` on
   the collection says what it shows. A feed lists what a signed-out visitor may read.

4. Shared chrome goes in `layout.tsx`; it wraps every page below its folder. To require sign-in
   for a section, export `access` from its layout: `export const access = "subscriber";`.

5. For raw HTTP, add `route.ts` at the URL's folder and export a function per method, with who
   may call it:

   ```ts
   // sp/app/api/recipes/route.ts
   import { db } from "spacepress/server";

   export const access = "anyone";

   export async function GET() {
     const rows = await db.recipes.list({ limit: 20 });
     return Response.json(rows.map((r) => r.title));
   }
   ```

6. Point TypeScript at SpacePress's JSX types in `tsconfig.json`:
   `{ "compilerOptions": { "jsx": "react-jsx", "jsxImportSource": "spacepress" } }`.

7. Run `spacepress check`, then `spacepress build`. The build writes `sp/_generated/routes.d.ts`, which
   types `PageProps<"recipes/[slug]">` and checks `<Link href>` against the app's routes.

## Verification

- `spacepress check` exits 0, and the `schema` tool lists the page under `routes` with its pattern.
- With the dev site running, open the URL on the address `spacepress dev status` reports. A URL no
  route serves renders `sp/app/not-found.tsx`.

## Failure modes / debugging

- "has both page.tsx and route.ts": one URL, one file. Export the HTTP handlers from `page.tsx`.
- A folder named like a WordPress path (`wp-admin`, `wp-json`, `feed`) is a build error: rename it.
- "`<kind>` has no permalink for the loop's items": add the kind to `permalinks` in `defineConfig()`.
- A misspelled export (`metdata`) is a build error at the file, with the fix.
- TSX compiles to PHP, so only the documented subset works: no React hooks or browser APIs in a
  server component. `spacepress check` names the construct.

## Escalation

- Anything [Pages, Layouts & Interactive Islands](https://spacepress.dev/md/docs/core/pages-and-islands.md) does not describe (client-side interactivity, prerendering): search the
  documentation first, and do not invent an API for it.

Reference: [Pages, Layouts & Interactive Islands](https://spacepress.dev/md/docs/core/pages-and-islands.md) (the folder rules, metadata, guards, links) and
[Queries, Mutations, Jobs, Hooks & HTTP Routes](https://spacepress.dev/md/docs/core/actions-jobs-routes.md) (HTTP routes).
