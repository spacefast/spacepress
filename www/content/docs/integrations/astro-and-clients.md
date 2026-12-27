---
uid: zr_989fad54379af473492f
title: Astro & Generated Typed Clients
description: The generated api references and typed client, how calls reach WordPress, React hooks, and @spacepress/astro.
order: 4
status: published
publishedAt: 2026-11-21T09:12:00.000Z
---
After cloning a project or changing the schema, run `npx spacepress generate`
to refresh the frontend types and client locally. It leaves migrations and
lock files alone. Both `spacepress dev` and `spacepress build` also write
these files to `sp/_generated/` (or `<dir>/_generated/` with `defineConfig({ dir })`).
Neither import includes server code. See [what to commit](/docs/getting-started/project-structure#what-to-commit).

| File | What it is | Use it from |
|---|---|---|
| `api.js` / `api.d.ts` (`#sp/api`) | Typed references: `api.<kind>.list(query)`, `api.<kind>.paginate(query)`, `api.<kind>.get(id, query)`, `api.<query>(input)`, `api.<mutation>`, `api.<bucket>` | `"use client"` islands with `useLive(api.<kind>.list(...))`, `useMutation(api.<name>)` and `uploadFile(api.<bucket>, file)` from `"spacepress/react"`, and external React apps |
| `client/` | A dependency-free `fetch` client: `createClient(options)` for kinds, actions, media, revisions, uploads, sign-in and live subscriptions; `react.ts` with `createHooks(React)` | Next.js, Vite, Astro, Node, Bun, Deno, mobile |

## How calls reach WordPress

Each kind's `list`, `get`, `create`, `update`, `delete`, offset pagination and staged steps and each query and mutation (`client.actions.<name>`) run as one of the app's WordPress Abilities through core's run route:

```text
/wp-json/wp-abilities/v1/abilities/<app>/<name>/run
```

`client.posts.list()` runs `<app>/posts-list` and `client.actions.rate()` runs `<app>/rate`. WordPress checks each ability's input schema, permission and output. Run answers are `private, no-store`.

The app API under `/wp-json/spacepress/v1/` carries the rest: `count()`, keyset pagination and live subscriptions, media, revisions, soft-delete `restore` and `purge`, `auth.me()`, uploads, file downloads, sign-in, the schema, and every call on a kind that has no abilities, such as a taxonomy. Route all of `/wp-json/*` to WordPress and never cache it.

A query or mutation with `agents: false` stays off REST discovery and MCP, but the run route still serves it to the app's own typed client.

## The typed client

Run `npx spacepress generate` in the [starter project](/docs/getting-started/installation). Use the generated client from a server script or external frontend. Replace the example REST root with your WordPress site's URL followed by `/wp-json`.

```ts
import { createClient, SpacePressError } from "./sp/_generated/client";

const client = createClient({ url: "https://example.test/wp-json" });

try {
	const notes = await client.notes.list({ orderBy: { publishedAt: "desc" }, limit: 10 });
	const greeting = await client.actions.greet({ name: "Ada" });
	console.log(greeting.message, notes.map((note) => note.title));
} catch (error) {
	if (error instanceof SpacePressError) {
		console.error(error.status, error.code, error.pointer);
	}
	throw error;
}
```

The folder holds the whole client and your app's types, and needs no TypeScript settings. In Node, import `./sp/_generated/client/index.ts` by its full name.

On a SpacePress page, `createClient()` finds the API and the signed-in visitor by itself. For a custom API namespace, pass `api` along with `url`.

### Static pages and PWAs

`createClient()` also works on a page WordPress doesn't render, such as a file in `public/` or a PWA's cached shell. Bundle `sp/_generated/client/client.js` with your page's script, or copy it into `public/`. Its first request asks WordPress who is signed in, so there is no nonce to handle.

```js
import { createClient } from "./client.js";

const client = createClient();
const user = await client.auth.me();
await client.files.attachments.upload(photo);
```

A client keeps the login of its first request. If that login ends or another account signs in, its next request fails with `409` and the code `session_changed`, so an upload never lands in the wrong account. Create a new client to continue. Do the same after a visitor signs in. This also applies when you pass the site's own address as `url`.

For work queued offline, store `user.id` with each item. Before sending an item, check that `client.auth.me()` on the same client returns that ID.

The page's origin must send `/wp-json/` and `/wp-admin/admin-ajax.php` to WordPress, and a service worker must pass both through. A stored answer may belong to another account. If the page only makes public calls, use `createClient({ wordpress: false })`, which skips the sign-in check.

For external sign-in, set `auth: { clientId, redirectUri }` to use SpacePress Identity. Keep application passwords in server-side code.

For a changing feed use `client.notes.paginate({ keyset: "desc", limit: 10 })`.
Both awaiting and subscribing use the same [ID boundary](/docs/core/queries-and-access#page-a-changing-feed-by-id)
through `_live`. In a client component, use `useLive(api.notes.paginate({ keyset: "desc", limit: 10 }))`. Omit `orderBy`, `offset` and `deleted` in this mode.
The `#sp/api` reference returns plain rows. Use `client.notes.paginate()` or a
server query to load related records with `with`.

### Filtered relations

In the [blog example](https://github.com/spacefast/spacepress/tree/main/examples/blog),
each comment has a required `postId`. Load the post with the comment and
show its title only if the post matches the filter.

```ts
const comment = await client.comments.get(1, {
  with: { postId: { where: { status: "published" } } },
});
console.log(comment.postId?.title ?? "Post unavailable");
```

The generated client types `comment.postId` as `Post | null`. A nested
`where`, positive `offset` or `limit: 0` can exclude even a required target.
Guard unfiltered relations too when access rules may hide the related
record. See [loading related records](/docs/core/queries-and-access#load-related-records).

### Live subscriptions

Use `await` for a single response. To keep a list current, call
`.subscribe()` on the same query. Call the returned function when
the list closes. This example uses a Stop updates button.

```ts
function watchNotes(list: HTMLUListElement) {
  return client.notes.list({ limit: 10 }).subscribe(
    notes => {
      list.replaceChildren(...notes.map(note => {
        const item = document.createElement("li");
        item.textContent = note.title;
        return item;
      }));
    },
    error => { list.textContent = error.message; },
  );
}

const list = document.querySelector("ul");
const button = document.querySelector("#stop-updates");
if (list && button) {
  const stop = watchNotes(list);
  button.addEventListener("click", stop, { once: true });
}
```

The client delivers the initial result and subsequent changes. A failed
read calls the error handler and leaves the subscription active. Writes
through the same client trigger a refresh. Without a live transport the
client polls at an adaptive interval. A hidden or prerendered tab defers
subscription reads until it becomes visible. There is no need to run a
timer or resubscribe on every tab switch.

## React hooks

**In SpacePress `"use client"` islands**, import `useLive`, `useMutation`, `uploadFile` and `useUpload` from `"spacepress/react"` and pass them references from `"#sp/api"` (`sp/_generated/api`). Supported hooks compile to WordPress Interactivity API state. [React library imports](/docs/core/pages-and-islands#react-islands-with-npm-packages) can select a bundled React runtime. See [Pages, Layouts & Interactive Islands](/docs/core/pages-and-islands#use-client-interactive-islands).

**In an external React app** (React 18+, or Preact through `preact/compat`), use the generated `client/react`. You pass it your React, so the hooks use the React your app already bundles:

```ts
import * as React from "react";
import { createClient } from "./sp/_generated/client";
import { createHooks } from "./sp/_generated/client/react";

export const client = createClient({ url: "https://example.test/wp-json" });
export const { useQuery, useMutation, useUpload } = createHooks(React);
```

Use the hooks inside a component. React stops the subscription on unmount.
Pass `{ enabled: false }` as the second argument to `useQuery` to pause it.

```tsx
export function NoteList() {
  const { data, loading, error } = useQuery(client.notes.list({ limit: 20 }));
  if (loading) return <p>Loading notes…</p>;
  if (error) return <p>{error.message}</p>;
  return <ul>{data?.map(note => <li key={note.id}>{note.title}</li>)}</ul>;
}
```

For the starter mutation, call
`const greeting = useMutation((name: string) => client.actions.greet({ name }))`
in the component and `await greeting.mutate("Ada")` in its event handler.
Use `greeting.pending` to disable the submit button and `greeting.error` to
show failures. Supply an `optimistic` callback as a mutation option to
update cached data while a request runs. The hooks roll back that change
if the request fails.

`useUpload(client.files.attachments)` returns the same handle as in [an island](/docs/core/pages-and-islands#upload-a-file-from-an-island).
For an action with an [`f.upload()` input](/docs/core/actions-jobs-routes#take-a-file-in-a-mutation), pass the action itself,
`useMutation(client.actions.submitReport)`, so that the handle has its `uploads`.

The `spacepress` npm package also exports `spacepress/client` and `spacepress/react`. If an external app only needs the generated client, copy the complete `sp/_generated/client/` directory into it and refresh that copy each time the schema changes.

## `@spacepress/astro`

Use Node.js 22.23.4 or later and Astro 7.4 or later within the 7.x series. The [Astro integration](https://github.com/spacefast/spacepress/tree/main/packages/astro) ships in the SpacePress repository. With a checkout at `../spacepress`, run this command in your Astro project.

```bash
npm install --install-links ../spacepress/packages/astro
```

Set `SP_URL` to the WordPress site URL in the Astro environment. Choose a loader based on when you need the data.

- `spLoader(kind, options)`: a build-time Content Layer loader with typed relation and media expansion. Set `rendered: "never"` for indexes that only need row fields, so changed entries skip the WordPress rendered-body request.
- `spLiveLoader(kind, options)`: a live loader that returns `cacheHint.tags` (`<kind>`, `<kind>:<id>`).
- `spWebhook(options)`: an Astro endpoint that verifies the `SpacePress-Signature` header of SpacePress's webhooks and invalidates those cache tags.

Set `frontend: "https://your-astro-site.com"` in `defineConfig()` so WordPress permalinks, previews and feeds point to the Astro site.


### Receivers that require bearer authentication

An EmDash webhook receiver can require a bearer token in addition to the
SpacePress event signature. Set the token on that webhook in `spacepress.config.ts`.

```ts
import { defineConfig, env, extend } from "spacepress";

export const posts = extend("posts", { fields: {} });

export default defineConfig({
	name: "news",
	webhooks: [{
		url: env("RECEIVER_URL"),
		secret: env("SIGNING_SECRET"),
		bearerToken: env("RECEIVER_TOKEN"),
		events: ["posts.updated"],
	}],
});
```

Bearer authentication requires an HTTPS receiver. WordPress sends the token in
`Authorization` and signs the event body with `SpacePress-Signature`. Each
delivery attempt reads the current environment values, including retries.
