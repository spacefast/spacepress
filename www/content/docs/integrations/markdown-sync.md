---
uid: zr_b52abeed3074aa6e7cf3
title: Two-Way Markdown & Git Sync
description: Synchronize Markdown/JSON files in Git with WordPress collections and taxonomies.
order: 1
status: published
publishedAt: 2026-11-21T09:09:00.000Z
---
## Try a local sync

Start the [notes app](/docs/getting-started/installation) and edit one note in WordPress. In the project directory, inspect pending changes before syncing.

```bash
npx spacepress sync status
npx spacepress sync --no-commit
```

Open the matching file under `content/notes/` to see the edit. Sync compares each file and its WordPress record with their last agreed version. It applies changes in both directions. By default, the command commits the files it writes in a Git repository. The `--no-commit` flag leaves them for you to review.

Without `--site`, sync uses the project's running local site. For a remote site, pass `--site https://example.com` to both commands after [signing in](/docs/operations/cli-and-deploy#preview-a-deployment).

## Configure sync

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
import { f, table } from "spacepress";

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
  content: f.richText().optional(),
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

With `seed: true`, `spacepress check` and `spacepress build` resolve slugs to UIDs in the compiled seed data. They report missing or ambiguous slugs and invalid field values. Use the UID when a referenced kind has no local sync files or no `slug` column. Also use UIDs for direct two-way sync.

A term's description is its `body`. `spacepress check` refuses terms on a synced kind whose taxonomy doesn't sync, because the record would have no way to name them.

### Resolve conflicts

When a sync stops on a conflict, edit the draft under `.sp/conflicts/<uid>.md` below its `#` header lines, then run `spacepress sync resolve <uid>`. If the header is lost, the next `spacepress sync` puts it back above your edit.

### Use components in Markdown

A synced page can use the app's [block components](/docs/core/pages-and-islands#components-as-blocks) as tags on lines of their own, such as `<Callout type="warning">` or `<Pricing tiers={[{"name":"Pro","price":9}]} />`, and code fences with `title="…"`, marked lines `{2,4-5}` and `group="…"`. `spacepress sync` writes them back the same way. [`@spacepress/docs`](/docs/integrations/docs-package) ships a ready-made set.

## Automate sync with GitHub Actions

Run `npx spacepress init --github` in your Git repository. Review and commit `.github/workflows/spacepress-sync.yml`. Configure the following values in **Settings** under **Secrets and variables**, then **Actions**.

| Name | Type | Value |
|---|---|---|
| `SP_SITE_URL` | Variable | The WordPress site URL |
| `SP_APP_PASSWORD` or `SP_TOKEN` | Secret | One credential with permission to update the synced content |

The workflow runs `spacepress sync --pr`. A push to the default branch that changes synced files sends those edits to WordPress. The scheduled run brings site edits back in a pull request. Configure `spacepress git-dispatch` on the target site to trigger a run when an editor saves.

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Success. With `--pr`, review the pull request for any conflicts. |
| `1` | Sync error |
| `2` | `--check` found changes or conflicts |
| `3` | Invalid arguments or setup problem |
| `4` | Authentication or permission failure |
| `5` | A sync finished with unresolved conflicts in `.sp/conflicts/` |
