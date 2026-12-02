---
uid: zr_b52abeed3074aa6e7cf3
title: Two-Way Markdown & Git Sync
description: Synchronize Markdown/JSON files in Git with WordPress collections and taxonomies.
order: 1
status: published
publishedAt: 2026-11-21T09:09:00.000Z
---
## Configuring sync

Add a `sync` glob to any `collection()`, `extend("posts" | "pages", ...)`, `taxonomy()`, `product()`, or `table()`:

```ts
import { collection, f } from "spacepress";

export const docs = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  content: f.richText().optional(),
}, {
  hierarchical: true,
  sync: "content/docs/**/*.md",
});
```

On a `hierarchical` collection, a `**` pattern maps folders to parents and children; a folder's `index.md` is the folder's own page. Every synced record gets a `uid` in its front matter that never changes, so renames and slug changes stay linked.

A synced kind can carry terms when the taxonomy syncs too. Each term is a file with its own `uid`, and the record lists the terms it has by those uids:

```ts
import { collection, f, taxonomy } from "spacepress";

export const recipes = collection({ title: f.text(), body: f.richText().optional() }, {
  title: "title", content: "body", sync: "content/recipes/*.md",
});
export const cuisine = taxonomy({}, { on: [recipes], sync: "content/cuisines/*.json" });
```

```md
---
title: Pasta
cuisine: [zr_3f0c9e1a2b4d5e6f7a8b]
---
Boil the water.
```

A term's description is its `body`. `spacepress check` refuses terms on a synced kind whose taxonomy doesn't sync, because the record would have no way to name them.

When a sync stops on a conflict, edit the draft under `.sp/conflicts/<uid>.md` below its `#` header lines, then run `spacepress sync resolve <uid>`. If the header is lost, the next `spacepress sync` puts it back above your edit.

A synced page can use the app's [block components](/docs/core/pages-and-islands#components-as-blocks) as tags on lines of their own, such as `<Callout type="warning">` or `<Pricing tiers={[{"name":"Pro","price":9}]} />`, and code fences with `title="…"`, marked lines `{2,4-5}` and `group="…"`. `spacepress sync` writes them back the same way. [`@spacepress/docs`](/docs/integrations/docs-package) ships a ready-made set.

## Running sync & CI workflows

- Run `spacepress sync` to perform a 3-way merge between local Markdown files and WordPress. Front matter is validated against your TypeScript schema before writing.
- Run `spacepress init --github` to scaffold GitHub Actions for automated content sync.
- Configure `spacepress git-dispatch` so edits saved inside WordPress Admin trigger a repository dispatch event automatically.
- Enable `seed: true` in `defineConfig()` to populate synced records when a fresh deployment activates the plugin without overwriting existing editorial changes.

A successful sync exits with code `0`. A sync that completes with unresolved conflicts exits with code `5` and reports the conflict drafts under `.sp/conflicts/`. With `--pr`, it opens or updates the pull request with those drafts and exits with code `0`, so a scheduled workflow stays green; the pull request comment names the conflicts. `spacepress sync --check` exits with code `2` when it finds pending changes or conflicts, and `0` when the sides agree.
