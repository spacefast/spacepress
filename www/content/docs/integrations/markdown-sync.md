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

### One file, or one folder per record

A pattern without a `*` names exactly one file. `AGENTS.md` and `DESIGN.md` stay plain Markdown: with no front matter, the whole file is the record's body, and sync writes it back the same way.

```ts
import { defineConfig, f, table } from "spacepress";

export const agents = table({ body: f.richText().optional() }, { content: "body", sync: "AGENTS.md" });
```

`<dir>/*/<FILE>.md` makes each folder one record, named by its slug. The entry file holds the record, and every other file in the folder travels with it in a `files` field: each file's text (or base64 bytes), size and SHA-256. Hidden files such as `.env`, and key files such as `*.pem` or `id_rsa`, never leave the machine.

```ts
import { collection, f } from "spacepress";

export const skills = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  description: f.text().optional(),
  body: f.richText().optional(),
  files: f.json<Record<string, { sha256: string; size: number; text?: string; base64?: string }>>().optional(),
}, { title: "title", content: "body", sync: "skills/*/SKILL.md" });
```

A companion file is at most 1 MiB, and a folder's companion files at most 2 MiB together. Both sides merge the same way as any record: a file changed on one side syncs, and a change on both sides is a conflict.

### Public agent skills

`defineConfig({ agentSkills: skills })` publishes that one kind at `/.well-known/agent-skills/index.json` ([Agent Skills discovery 0.2.0](https://github.com/cloudflare/agent-skills-discovery-rfc)). Up to 500 published items are listed with the SHA-256 of the bytes their URL serves: `/.well-known/agent-skills/<slug>/SKILL.md`, or `/.well-known/agent-skills/<slug>.zip` when the item has companion files and PHP's `ZipArchive` extension is available (falling back to `SKILL.md` otherwise). The kind must be readable by anyone. Drafts, private items, password-protected items and every other kind stay out. Older clients of discovery 0.1 read `/.well-known/skills/index.json` instead: each entry lists its folder's `files`, and each file is served at `/.well-known/skills/<slug>/<path>`.

### Markdown export

`/markdown-export.json?after=<id>` lists every page that has a Markdown twin, 50 at a time and oldest first. Each entry has its URL, twin URL, title, last change, the twin's Markdown and that Markdown's SHA-256. `next` is the cursor for the following page, or `null` at the end. Indexers can build a complete copy before switching to it. The export shows only what a signed-out visitor can read.

### References and terms

A synced record can point at another synced kind through `f.ref()` or `f.terms()` using either the target record's `slug` or its `uid` (`zr_…`):

```ts
import { collection, f, taxonomy } from "spacepress";

export const authors = collection({
  name: f.text(),
  slug: f.slug({ source: "name" }),
}, { title: "name", sync: "content/authors/*.md" });

export const recipes = collection({
  title: f.text(),
  author: f.ref(authors),
  body: f.richText().optional(),
}, { title: "title", content: "body", sync: "content/recipes/*.md" });

export const cuisine = taxonomy({}, { on: [recipes], sync: "content/cuisines/*.json" });
```

```md
---
title: Pasta
author: ada-lovelace
cuisine: [italian]
---
Boil the water.
```

During `spacepress check` and `spacepress build`, SpacePress resolves target slugs to their canonical `uid`s in the compiled seed data, catches missing or ambiguous slugs at the file and line, and verifies every field type and rule against your schema. When a referenced kind doesn't sync locally or has no `slug` column—or when pushing directly with two-way `spacepress sync`—write its `uid` (`zr_…`).

A term's description is its `body`. `spacepress check` refuses terms on a synced kind whose taxonomy doesn't sync, because the record would have no way to name them.

When a sync stops on a conflict, edit the draft under `.sp/conflicts/<uid>.md` below its `#` header lines, then run `spacepress sync resolve <uid>`. If the header is lost, the next `spacepress sync` puts it back above your edit.

A synced page can use the app's [block components](/docs/core/pages-and-islands#components-as-blocks) as tags on lines of their own, such as `<Callout type="warning">` or `<Pricing tiers={[{"name":"Pro","price":9}]} />`, and code fences with `title="…"`, marked lines `{2,4-5}` and `group="…"`. `spacepress sync` writes them back the same way. [`@spacepress/docs`](/docs/integrations/docs-package) ships a ready-made set.

## Running sync & CI workflows

- Run `spacepress sync` to perform a 3-way merge between local Markdown files and WordPress. Front matter is validated against your TypeScript schema before writing.
- Run `spacepress init --github` to scaffold GitHub Actions for automated content sync.
- Configure `spacepress git-dispatch` so edits saved inside WordPress Admin trigger a repository dispatch event automatically.
- Enable `seed: true` in `defineConfig()` to populate synced records when a fresh deployment activates the plugin without overwriting existing editorial changes.

A successful sync exits with code `0`. A sync that completes with unresolved conflicts exits with code `5` and reports the conflict drafts under `.sp/conflicts/`. With `--pr`, it opens or updates the pull request with those drafts and exits with code `0`, so a scheduled workflow stays green; the pull request comment names the conflicts. `spacepress sync --check` exits with code `2` when it finds pending changes or conflicts, and `0` when the sides agree.
