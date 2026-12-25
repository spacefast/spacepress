---
uid: zr_b52abeed3074aa6e7cf3
title: Two-Way Markdown & Git Sync
description: Sync Markdown and JSON records with WordPress, pull page edits into Git and resolve conflicts before publishing.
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

Open the matching file under `content/notes/` to see the edit. For collections, sync applies changes **in both directions**. Even with `--no-commit`, it can change WordPress. In a Git repository, the default command commits the paths it writes. Review the content and the per-site record history in `.sp/sync-base.json` together if you make your own commit.

Without `--site`, sync uses the project's running local site. For a remote site, pass `--site https://example.com` to each command after [signing in](/docs/operations/cli-and-deploy#preview-a-deployment).

## Choose a sync command

| Command | When to use it |
| --- | --- |
| `spacepress sync status` | Preview the plan without writing. Pending work alone still returns success. |
| `spacepress sync --check --json` | Check the same plan in automation. Pending changes or conflicts return exit code `2`. |
| `spacepress sync --only docs,posts` | Apply changes to the named synced collections. This skips app pages. |
| `spacepress sync --adopt` | Record a starting point for collection files and records that already match. This leaves content unchanged. |
| `spacepress sync --watch --interval 5 --no-commit` | Sync immediately, on local file changes and every five seconds until Ctrl-C. The default interval is two seconds. |

## Pull page edits

For an [editable app page](/docs/operations/admin#edit-the-page-you-are-viewing), sync brings WordPress edits back to its `page.md` or `page.tsx`. A build and deployment send local page changes to the site. The following commands also process all configured collections, so review the plan before applying it.

```bash
npx spacepress sync --site https://example.com --check
npx spacepress sync --site https://example.com --no-commit
git diff
```

Look for the saved title, description and blocks in a file such as `sp/app/guide/page.md`. Code-owned metadata such as the canonical URL stays in place. You can pull further editor saves before publishing if you leave the pulled file unchanged.

For [React pages](/docs/operations/admin#edit-a-react-page), WordPress sends the changed values and a fingerprint of the original file. Text from a component file goes back to that file. The CLI only writes to a component that a page in your project imports. The CLI parses your local TSX and patches the matching literals. It preserves imports, styles and surrounding code. The local receipt in `.sp/page-bases/` lets you pull again before publishing. Publish the synced file to make its values the new defaults. Editing these pages requires permission to publish pages and to read and edit private pages. If a component has a pending edit to text your account can't see on any page, sync stops and asks for an administrator. If a component file was moved, removed or opted out while it had pending edits, an administrator's sync keeps those edits in `.sp/conflicts/page-<hash>.json` for you to copy into the code. An earlier CLI stops and asks for an update when a site has pending component edits.

Markdown page export requires a signed-in user with `edit_pages` and permission to read and edit the individual page. Scoped credentials also need the `personal` grant. The export includes published, unprotected app pages backed by a source file. Guarded routes, unpublished drafts and WordPress-only copies stay out. If the app extends the WordPress pages collection, its collection sync rules apply instead.

### Recover a page conflict

If a pending edit meets a missing or independently changed local file, `--check` reports a conflict. Running `sync --no-commit` leaves your source alone. An edit whose value no longer fits its field, such as a list whose items have a new property, is a conflict of that file too. If your local change caused it, follow the steps for React below. If no version of the file accepts the value, correct it on the site.

For React, review the changed fields in `.sp/conflicts/page-<hash>.json`. Save your local work separately, restore the TSX file, and any file whose types you changed, from the published commit or your last pull, then rerun sync. Review and publish the result before reapplying your local changes. If a different source version is already running, it serves its own defaults and holds the pending edits for review.

For Markdown, sync writes the editor version to `.sp/conflicts/page-<hash>.md`.

1. Save your local work separately and review the editor copy.
2. Put the editor copy at the original `page.md` path. Run the check again and address any other pending changes.
3. Publish that version first. Reapply your local work on top of it and review the result before publishing again.

The `sync resolve` command below is for collection records. Page conflicts use the source path and the next build.

### Check before pushing

Before a real `spacepress push`, SpacePress checks for pending page edits on sites that expose page sync. If the site is recorded in `.sp/sync-base.json`, it also checks the configured collections. Pending changes in either direction, conflicts, refusals or errors can stop the push. Run sync against the same site, review its output and retry after the checks are clear. A `push --dry-run` skips this check.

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

On a `hierarchical` collection, a `**` pattern maps folders to parents and children. A folder's `index.md` is the folder's own page. For example, `content/docs/setup/install.md` has the slug `install` and the parent `content/docs/setup/index.md`. Leave `slug` and `parent` out of the front matter because the path supplies both.

For a new record in this collection, create a Markdown file with the required fields and omit `uid`. Sync assigns one when it applies changes. Keep that ID when renaming a file or changing its slug. Omit the old ID when making a copy.

On the first sync with a site, SpacePress matches records without inferring deletions. Once a record has an agreed version, removing its file can trash an unchanged site record. Trashing the record in WordPress can remove an unchanged local file. A deletion on one side and an edit on the other produce a conflict.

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

### Dates in seed files

A collection with `seed: "content/guides/*.md"` in its options is filled from files when you publish, and edits on the site stay there. Its files can set WordPress's own dates:

```md
---
title: Vercel vs Netlify
publishedAt: 2026-12-04
updatedAt: 2026-12-09
---
```

`updatedAt` is WordPress's modified date, which the sitemap uses. Without it, a new item starts with its `publishedAt`, and a later change to its file is dated by the publish that imports it.

A save in WordPress sets the date again, and that date stays until a change to the file is imported. An item whose content was edited in WordPress no longer takes changes from its file, so it keeps its date for good. Files in a two-way `sync` can't set `updatedAt`, because every save on the site changes it.

If your files already keep a date in a field of your own, add `updatedAt` and keep the old field. Removing a field from a collection changes its stored items, so later imports treat them as edited on the site and skip changes from their files.

On a site that imported items before it had this feature, the first publish can't tell an old date from one set by a save that left the content alone, such as a new author. It may replace that date with the file's.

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

Sync merges independent edits where possible. If two edits disagree, it leaves that record alone and continues with other records. Run `sync --no-commit` to create `.sp/conflicts/<uid>.md`.

1. Compare the sections labeled `files`, `base` and `wordpress`. Keep the initial `#` header lines.
2. Below the header, keep one final record with its UID and remove all conflict markers. Leaving only `(deleted)` below the header removes the record on both sides.
3. Run `npx spacepress sync resolve <uid> --no-commit` with the actual UID and the same site. This writes the resolution to both sides. Review the files and run `sync --check` again.

If the header is missing, another sync restores it above your edits. If the record changed after the conflict appeared, move your draft aside, run sync again and compare your draft with the fresh versions.

### Use components in Markdown

A synced page can use the app's [block components](/docs/core/pages-and-islands#components-as-blocks) as tags on lines of their own, such as `<Callout type="warning">` or `<Pricing tiers={[{"name":"Pro","price":9}]} />`, and code fences with `title="…"`, marked lines `{2,4-5}` and `group="…"`. `spacepress sync` writes them back the same way. [`@spacepress/docs`](/docs/integrations/docs-package) ships a ready-made set.

## Automate sync with GitHub Actions

Run `npx spacepress init --github` in your Git repository. Review and commit `.github/workflows/spacepress-sync.yml`. Configure the following values in **Settings** under **Secrets and variables**, then **Actions**.

| Name | Type | Value |
|---|---|---|
| `SP_SITE_URL` | Variable | The WordPress site URL |
| `SP_APP_PASSWORD` or `SP_TOKEN` | Secret | One credential with permission to update the synced content |

The workflow runs `spacepress sync --pr` with GitHub's `GITHUB_TOKEN`. Allow it to write contents and pull requests. A push to the default branch that changes synced files sends those edits to WordPress. The hourly run also checks for site edits. Both runs use a fresh checkout of the default branch and update one pull request per site. When only the sync base changes and no sync PR is open, the command tries to push that update directly to the default branch.

Sync fetches every pending edit that its credential can read, including text that a page shows only to staff. It writes each edit to its source file, or to `.sp/conflicts` if it can't, and `--pr` puts both on the branch. In a public repository, everyone can read them.

Keep edits off the generated branch. For a record conflict, make the site and the file on the default branch agree, then run the workflow again. A manual commit on the sync branch stops automatic updates until the PR is merged or closed.

To trigger a run when an editor saves a synced record, configure `SP_GITHUB_REPOSITORY` as `owner/name` and `SP_GITHUB_DISPATCH_TOKEN` on the WordPress host. Check the setup with `wp spacepress git-dispatch status`. Saves within the default 60-second window share one notification. The hourly workflow works without this setup.

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Success. With `--pr`, review the pull request for any conflicts. |
| `1` | Sync error |
| `2` | `--check` found changes or conflicts |
| `3` | Invalid arguments or setup problem |
| `4` | Authentication or permission failure |
| `5` | A sync finished with unresolved conflicts in `.sp/conflicts/` |
