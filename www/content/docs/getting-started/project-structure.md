---
uid: zr_e76e7a887030c99a122b
title: Project Structure
description: Find app code, generated types, and build output. Learn which files to commit.
order: 2
status: published
publishedAt: 2026-11-21T09:02:00.000Z
---
## Directory layout

The [starter](/docs/getting-started/installation) defines its collections in `spacepress.config.ts`. Larger projects can move them into `sp/schema.ts`. The tree shows a project after `npx spacepress build`.

<FileTree>
<File name="spacepress.config.ts" highlight />

<File name="tsconfig.json" />

<Folder name="sp">
<File name="schema.ts" />

<File name="server.ts" />

<Folder name="app">
<File name="layout.tsx" />

<File name="page.tsx" />
</Folder>

<Folder name="components" defaultOpen={false}>
</Folder>

<Folder name="_generated" defaultOpen={false}>
<File name="api.js" />

<File name="api.d.ts" />

<File name="db.d.ts" />

<File name="routes.d.ts" />

<File name="openapi.json" />

<Folder name="client">
</Folder>

<Folder name="types">
</Folder>

<Folder name="migrations">
</Folder>
</Folder>

<Folder name="dist" defaultOpen={false}>
</Folder>
</Folder>

<Folder name="content" defaultOpen={false}>
</Folder>

<Folder name="emails" defaultOpen={false}>
</Folder>

<Folder name="public" defaultOpen={false}>
</Folder>
</FileTree>

| Path | What it holds |
|---|---|
| `spacepress.config.ts` | `export default defineConfig({ name, dir?, ... })`. It can also define kinds itself. |
| `sp/*.ts` | SpacePress loads TypeScript modules outside the reserved folders automatically. Use `schema.ts` for [data definitions](/docs/core/schema-and-storage) and `server.ts` for [queries, mutations, and jobs](/docs/core/actions-jobs-routes). |
| `sp/app/` | File-based TSX pages and layouts, and `route.ts` handlers. |
| `sp/components/` | Server components, `"use client"` islands, and block components for Markdown. |
| `sp/_generated/` | Local compiler output alongside [migration history and locks](#what-to-commit). |
| `sp/dist/wp-content/` | The compiled WordPress plugins. The starter excludes this directory from Git. |
| `content/` | [Markdown and JSON content](/docs/integrations/markdown-sync) that syncs with WordPress. |
| `emails/` | [React Email templates](/docs/integrations/react-email). |
| `public/` | Static files served from the site root. With `sp/app/proxy.ts`, a redirect or a `beforeFiles` rewrite, files that pages don't load, such as PDFs, are sent after these have run, and only at their own address. |

## A folder of Markdown files

Run `npx spacepress build` in a folder of Markdown files. SpacePress creates the project in memory. You can omit `spacepress.config.ts`, `package.json`, and `sp/`.

- Each `.md` file is a [`page.md`](/docs/core/pages-and-islands): a real WordPress Page that the file
  starts and an editor can change in wp-admin.
- `index.md` (else `README.md`) is its folder's page, and every other file is `/<folder>/<name>`, as a
  lowercase slug. A single file, or the first top-level one when no `index.md` exists, is the home page.
- A page's title is its `title` front matter, else its first `# Heading`, else its file name. The
  `page.md` keys (`title`, `description`, `status`, `canonical`, `robots`, `id`) are read, and any other
  key is ignored.
- Relative links to other Markdown files point at their pages, and relative links or images to static
  files (`./photo.png`) publish those files. Files that no page links to are never published.
- Folders and files that start with `_` or `.`, and `node_modules/`, are skipped.

To add application code, create `spacepress.config.ts` and move each file to `sp/app/<route>/page.md`. Set `id` in the front matter to preserve the WordPress page when its file moves.

## Customizing the app directory (`dir`)

SpacePress defaults to `sp/` so it can sit beside an existing `index.html`, Next.js or Astro app at the repository root. Set `dir` to move the app's sources, `_generated/` and `dist/` into another relative folder:

```ts
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "my-app",
  dir: "cms",
});
```

The compiler, the route scanner (`cms/app/`), `cms/_generated/`, `cms/dist/`, `spacepress add` and `spacepress init` all follow it. To scaffold that layout, append `-- --dir cms` to the [scaffold command](/quick-start). `content/`, `emails/` and `public/` stay at the project root.

## Per-route types (`./$types`)

`spacepress build` writes a `$types.d.ts` for every page and layout folder under `sp/_generated/types/sp/app/`. With `rootDirs` in `tsconfig.json`, a page imports its own types without repeating its route:

```json title="tsconfig.json"
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "jsxImportSource": "spacepress",
    "rootDirs": [".", "./sp/_generated/types"]
  }
}
```

```tsx title="sp/app/notes/[slug]/page.tsx"
import { notFound } from "spacepress/app";
import type { PageProps } from "./$types";

export default async function Note({ db, params }: PageProps) {
  const note = await db.notes.get({ slug: params.slug });
  if (!note) notFound();
  return <h1>{note.title} ({params.slug})</h1>;
}
```

`./$types` exports `PageProps`, `LayoutProps` and `StaticParams`. The starter's `tsconfig.json` already sets this up.

## Import paths

Choose imports for the environment that runs the code.

| Import path | Runs on | What it provides |
|---|---|---|
| `"spacepress"` | Build time (schema and config) | `defineConfig`, `definePlugin`, `collection`, `table`, `taxonomy`, `extend`, `files`, `f` field builders, `query`, `mutation`, `job`, `cron`, `env`, shared types |
| `"spacepress/server"` | Server (PHP) | `db` for standalone server components and helpers, `HttpError` |
| `"spacepress/server/wp"` | Server (PHP) | `wp` (`wp.action`, `wp.filter`), `abilities`, WordPress core functions, `WP_Post` / `WP_User` / `WP_Query` |
| `"spacepress/app"` | Pages and layouts, plus `Link` in React | `Link`, `CollectionLoop`, `FileList`, `Content`, `Html`, `Image`, `Live`, `Comments`, `Pagination`, `Search`, `LoginForm`, `headings`, `apiReference`, `useFormState`, `notFound`, `redirect`, and the `PageProps` / `LayoutProps` / `RouteRequest` types |
| `"spacepress/commerce"`, `"spacepress/admin"`, `"spacepress/danger"` | Build time | Commerce builders (`store`), admin builders (`adminScreen`), and destructive-migration opt-in (`destructiveMigrations`) |
| `"react"` | `"use client"` islands | `useState`, `useEffect`, `useRef`, compiled to the WordPress Interactivity API |
| `"spacepress/react"` | `"use client"` islands and external React apps | `useLive`, `useMutation`, `useMount`, `useEvent`, `sharedState`, `uploadFile`, `useUpload` |
| `"#sp/api"` | Client components | Typed references for `useLive` and `useMutation`: `api.<kind>.list()`, `api.<name>` |
| `"spacepress/client"` | Browser, Node, Bun, Deno | `createClient`, `bind`, `SpacePressError`, `watch`, `registerRealtimeTransport` |

See [typed clients and React hooks](/docs/integrations/astro-and-clients) for external frontends. Configure [site styles](/docs/core/pages-and-islands#site-identity-and-style) with `defineConfig({ style })`.

Keep `"spacepress/server"`, `"spacepress/server/*"` and server page helpers out of client components and their shared helpers. Use `import type` for type-only dependencies. A named [`Link` import from `"spacepress/app"`](/docs/core/pages-and-islands#navigate-with-link) also works in a React island. For a source deployment, [bundle the island before uploading](/docs/core/pages-and-islands#publish-a-react-island-from-source).

Pages and layouts receive a visitor-scoped `db` in their props. Queries and mutations receive `db` in their first handler argument. Use `db.<kind>` for visitor access and `db.system.<kind>` for an explicit trusted operation. Hierarchical kinds expose `nav()` and `pager()` on the same handle.

## What to commit

After cloning, run `npx spacepress generate` to recreate the types, API references, typed client, OpenAPI document and theme CSS locally. This leaves migrations and locks unchanged. Both `spacepress build` and `spacepress dev` also generate these files.

Commit your source files. Under `sp/_generated/`, keep the following inputs in Git.

- `sp/_generated/migrations/`: one folder per migration, each with `ops.json` and `migration.sql`. It is the schema history every deploy upgrades from.
- `sp/_generated/wp-plugins.lock.json`: WordPress plugin versions and SHA-256 checksums.
- `sp/_generated/plugins.lock.json`: the capabilities granted to `use` plugin packages, including the islands they ship.
- `sp/_generated/abilities.json` and `sp/_generated/runtime-schema.json`, when you pull Abilities or runtime schema versions.

The starter ignores local compiler output, `sp/dist/` and local WordPress state under `.sp/`. For an existing app, add these rules to `.gitignore` and untrack any previously committed local outputs. Adjust `sp/` if you configured a different app directory.

```gitignore
sp/_generated/*
!sp/_generated/migrations/
!sp/_generated/wp-plugins.lock.json
!sp/_generated/plugins.lock.json
!sp/_generated/abilities.json
!sp/_generated/runtime-schema.json
```
