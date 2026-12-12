---
uid: zr_989fad54379af473492f
title: Astro & Generated Typed Clients
description: The generated api references and typed client, how calls reach WordPress, React hooks, and @spacepress/astro.
order: 4
status: published
publishedAt: 2026-11-21T09:12:00.000Z
---
Every `spacepress build` writes two things a frontend can import from `sp/_generated/` (or `<dir>/_generated/` with `defineConfig({ dir })`). Neither contains server code.

| File | What it is | Use it from |
|---|---|---|
| `api.js` / `api.d.ts` (`#sp/api`) | Typed references: `api.<kind>.list(query)`, `api.<kind>.get(id, query)`, `api.<query>(input)`, `api.<mutation>`, `api.<global>.get()`, `api.<bucket>` | `"use client"` islands with `useLive(api.<kind>.list(...))`, `useMutation(api.<name>)` and `uploadFile(api.<bucket>, file)` from `"spacepress/react"`, and external React apps |
| `client/` | A dependency-free `fetch` client: `createClient(options)` for kinds, actions, globals, media, revisions, uploads, sign-in and live subscriptions; `react.ts` with `createHooks(React)` | Next.js, Vite, Astro, Node, Bun, Deno, mobile |

## How calls reach WordPress

Each kind's `list`, `get`, `create`, `update`, `delete`, pagination and staged steps, each query and mutation (`client.actions.<name>`), and each global's reads and writes run as one of the app's WordPress Abilities through core's run route:

```text
/wp-json/wp-abilities/v1/abilities/<app>/<name>/run
```

`client.posts.list()` runs `<app>/posts-list`, `client.actions.rate()` runs `<app>/rate`, and a global's `get()` runs `<app>/global-<name>-get`. WordPress checks each ability's input schema, permission and output. Run answers are `private, no-store`.

The app API under `/wp-json/spacepress/v1/` carries the rest: `count()` and live subscriptions, media, revisions, soft-delete `restore` and `purge`, `auth.me()`, uploads, file downloads, sign-in, the schema, and every call on a kind that has no abilities, such as a taxonomy. Route all of `/wp-json/*` to WordPress and never cache it.

A query or mutation with `agents: false` stays off REST discovery and MCP, but the run route still serves it to the app's own typed client.

## The typed client

Run `npx spacepress build` in the [starter project](/docs/getting-started/installation). Use the generated client from a server script or external frontend. Replace the example REST root with your WordPress site's URL followed by `/wp-json`.

```ts
import { createClient, SpacePressError } from "./sp/_generated/client/index.ts";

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

On a SpacePress page, `createClient()` reads the REST root, API namespace, and signed-in visitor's nonce from the page. Signed-out pages omit the nonce so they can be cached. For a custom API namespace, pass `api` along with `url`.

For external sign-in, set `auth: { clientId, redirectUri }` to use SpacePress Identity. Keep application passwords in server-side code.

A collection read such as `client.notes.list()` returns a `Query`. Use `await` for one response, or call `.subscribe()` for updates. Call the returned function to unsubscribe. The generated `client/README.md` covers sign-in, live updates, and uploads.

## React hooks

**In SpacePress `"use client"` islands**, import `useLive`, `useMutation` and `uploadFile` from `"spacepress/react"` and pass them references from `"#sp/api"` (`sp/_generated/api`). Supported hooks compile to WordPress Interactivity API state. [React library imports](/docs/core/pages-and-islands#react-islands-with-npm-packages) can select a bundled React runtime. See [Pages, Layouts & Interactive Islands](/docs/core/pages-and-islands#use-client-interactive-islands).

**In an external React app** (React 18+, or Preact through `preact/compat`), use the generated `client/react.ts`. You pass it your React, so the hooks use the React your app already bundles:

```ts
import * as React from "react";
import { createClient } from "./sp/_generated/client/index.ts";
import { createHooks } from "./sp/_generated/client/react.ts";

export const client = createClient({ url: "https://example.test/wp-json" });
export const { useQuery, useMutation } = createHooks(React);
```

`useQuery(client.notes.list({ limit: 20 }))` keeps a read current. `useMutation((name: string) => client.actions.greet({ name }))` wraps the starter mutation. Supply an `optimistic` callback to update cached data while a request runs. The hooks roll back that change if the request fails.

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
