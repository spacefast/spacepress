---
uid: zr_8ef18da62562fe42af48
title: Pages, Layouts & Interactive Islands
description: File-based TSX routing compiled to PHP, progressive forms, "use client" Interactivity API islands, and static export.
order: 4
status: published
publishedAt: 2026-11-21T09:07:00.000Z
---
## File-based routing in `sp/app/`

A page is a TSX component that SpacePress compiles to PHP. WordPress
renders its HTML for the visitor. A component that uses native HTML
controls can respond to input without adding any component JavaScript.

```tsx
// sp/app/events/page.tsx
export default function Events() {
	return (
		<details>
			<summary>What should I bring?</summary>
			<p>A blanket and a red flashlight.</p>
		</details>
	);
}
```

Open `/events` and select the question to reveal the answer. The browser
handles the disclosure. For client state, live data, or event handlers,
add an interactive island.

| File under `sp/app/` | Purpose |
|---|---|
| `layout.tsx` | Share a template, metadata, or CSS across pages. |
| `page.tsx` | Render the home page at `/`. |
| `blog/[slug]/page.tsx` | Match a single segment such as `/blog/first-post`. |
| `docs/[...path]/page.tsx` | Match nested paths under `/docs`. |
| `(group)/about/page.tsx` | Group related files while keeping the URL `/about`. |
| `not-found.tsx` | Render the 404 page. |
| `login.tsx` | Customize the WordPress sign-in screen. |

Export `const search = { page: f.integer().default(1) }` to parse a typed
query parameter. Use `export const access = "authenticated"` to require sign-in.
Import [per-route types](/docs/getting-started/project-structure#per-route-types-types)
such as `PageProps` and `LayoutProps` from `"./$types"`.

With `template = "theme"`, WordPress renders the TSX page in the block theme's
**Page content** block (`<!-- wp:sp/page /-->`). Use the Site Editor to change
the header, footer, or other blocks around it. Use `template = "blank"` when
your layout supplies those elements.

### Head tags with `metadata`

`export const metadata` (an object, or a function of the page props) sets the
document head. A page's fields override its layouts' field by field; `links`,
`jsonLd` and `scripts` add up from the root layout down, each entry once.

```tsx
export const metadata = {
  title: { default: "Field Notes", template: "%s · Field Notes" },
  description: "Notes.",
  canonical: "/",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  themeColor: "#030303",
  robots: { index: true, follow: true, maxImagePreview: "large" },
  openGraph: {
    type: "website",
    siteName: "Field Notes",
    locale: "en_US",
    image: "/og.png",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "A notebook",
    imageType: "image/png",
  },
  twitter: { card: "summary_large_image", site: "@fieldnotes", imageAlt: "A notebook" },
  links: [
    { rel: "alternate", href: "/es/", hreflang: "es-ES" },
    { rel: "preload", href: "/fonts/brand.woff2", as: "font", type: "font/woff2", crossorigin: "" },
    { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "32x32" },
  ],
  jsonLd: { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", name: "Field Notes" }] },
  scripts: [
    "/app.js", // a script module: public/app.js
    { inline: 'document.documentElement.dataset.theme = localStorage.getItem("theme") ?? "dark";' },
    { src: "/consent.js", strategy: "defer" },
  ],
};
```

- `viewport` replaces the default `width=device-width, initial-scale=1`, and
  `themeColor` prints `<meta name="theme-color">`.
- `robots` sets the robots meta tag: `index` and `follow` (false adds
  `noindex`/`nofollow`, true writes `index`/`follow` out) and
  `maxImagePreview` (`"none"`, `"standard"` or `"large"`, WordPress's default
  on a public site).
- `openGraph` takes `title`, `description`, `type`, `siteName`, `locale`,
  `image` with `imageWidth`, `imageHeight`, `imageAlt` and `imageType`, and
  `video` with `videoType`, `videoWidth` and `videoHeight`. `twitter` takes
  `card`, `site`, `title`, `description`, `image` and `imageAlt`. An image's
  details print only with the image.
- `links` take `rel` and `href`, and optionally `type`, `hreflang`, `title`,
  `sizes`, `as` and `crossorigin` (`""` prints a bare `crossorigin`).
- `jsonLd` is one JSON-LD document or a list of them. Each prints in its own
  `<script type="application/ld+json">`, with `<`, `>` and `&` escaped inside
  the JSON.
- A string in `scripts` is a script module: a path on this site (a file in
  `public/`), an `https://` URL, or an imported `.js?url` asset. An object is
  a classic script. `{ inline }` (a string, or an imported `./hint.js?raw`)
  runs at the top of `<head>`, before any stylesheet, so a theme or signed-in
  hint is in place before the page paints. `{ src }` loads a script there the
  same way; add `strategy: "defer"` or `"async"` to load it without blocking.

`<Link>` navigation within one template swaps only the page and keeps the
document, head included: the new page's title changes, and its other head tags
(links, JSON-LD, meta tags) stay as the first page printed them until a full
load. Crawlers load each page fully, so they always read its own head. A script
module the next page names loads on that navigation, once per document, as a
`"use client"` component's code does. A classic script doesn't: it runs when a
document loads. Put behaviour a page needs after a navigation in a script
module or a `"use client"` component, and keep classic scripts for what must
happen before the first paint.

All of them print through WordPress's script and head APIs, so plugins that
add nonces or manage scripts see them.

## Built-in server components (`spacepress/app`)

| Component | Purpose |
|---|---|
| `<Link>` | Navigate between pages with the WordPress Interactivity Router. |
| `<Content>` | Render WordPress blocks through `the_content`. |
| `<Html>` | Render sanitized HTML. |
| `<CollectionLoop>` | [List a collection](#list-a-collection) through the WordPress Query Loop. |
| `<Comments>` | Show a WordPress comment thread. |
| `<Pagination>`, `<Search>`, `<SearchResults>` | Browse lists and search results. |
| `<LoginForm>` | Render a WordPress sign-in form. |
| `<TemplatePart>` | Include part of the current theme. |
| `<Live id="...">` | Mark a region for live updates. |

### List a collection

`<CollectionLoop>` lists a collection's items. Use it instead of mapping over `db.<kind>.list()` yourself: WordPress runs the loop (`core/query` and `core/post-template`), so plugins and themes see each post, and SpacePress pages it and purges it for you.

```tsx
// sp/app/whats-new/page.tsx
import { CollectionLoop } from "spacepress/app";

export default function WhatsNew() {
  return (
    <CollectionLoop
      kind="changes"
      orderBy={{ date: "desc", position: "asc", slug: "asc" }}
      with={{ tags: true }}
      perPage={50}
      empty={<p>No changes yet.</p>}
    >
      {(change) => (
        <article id={change.slug}>
          <h2>{change.title}</h2>
          <time>{change.date}</time>
          <p>{change.tags.map((tag) => tag.name).join(", ")}</p>
        </article>
      )}
    </CollectionLoop>
  );
}
```

- `kind` takes the export name of a collection with a permalink. SpacePress can infer the permalink from a page that loads one item by slug. Your editor suggests eligible names from the generated `LoopableKind` type.
- The child receives `(item, index, items)` for the current page. Compare the date with `items[index - 1]?.date` to print a heading only when a new day starts.
- `where`, `orderBy` and `with` work as in `db.<kind>.list()`. Keys sort in the order written. Here the slug breaks ties when two changes share a date and position.
- A terms field holds IDs by default. With `with={{ tags: true }}`, both `item` and each row in `items` contain tag objects. For a separate component, import `KindRow` from `spacepress` and use `KindRow<"changes", { tags: true }>` for its prop.
- The visitor's read rules apply to items, drafts, fields and related rows. Even a required ID can point to a hidden row. Use `item.author?.name` for a loaded reference and `item.gallery?.map(...)` for an optional media list.
- SpacePress evaluates `empty` only when the visitor sees no items. It replaces the loop wrapper and keeps the feed link in the page head.
- `perPage` is 20 by default and at most 100. Later pages are `?page=2`, with the same links `<Pagination>` renders. `perPage="all"` puts every item on one page.
- Changes to items or loaded relations purge cached pages that read them.

**Term pages need no filter.** Give the taxonomy a permalink and put the same loop on the page at that path. The loop lists the term in the URL, and a term that does not exist is a 404:

```ts
// spacepress.config.ts
export default defineConfig({
  permalinks: { changes: "/whats-new/[slug]", tags: "/whats-new/tags/[slug]" },
});
```

```tsx
// sp/app/whats-new/tags/[slug]/page.tsx
<CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc" }}>
  {(change) => <h2>{change.title}</h2>}
</CollectionLoop>
```

Pass `inherit={false}` to list every item on a term's page, or `where={{ tags: { has: tag.id } }}` to filter by a term anywhere else. Either way the page is a 404 when the URL names no term the visitor may read.

WordPress's wrappers around each item carry the post's id and type, not its terms: a term is a field with its own read rule, so show the terms you want in the item's markup. A page that declares its own `search.page` must make it a whole number (`f.integer().default(1)`), since the loop reads the same `?page=N`; the loop then shows the page `search.page` gives, its default included. With a default other than 1 the address without `page` is that page, so the links to page one say `?page=1`. A page number past the last page shows the last page; if your page prints `search.page` itself, it prints the number it was given.

### Feeds

Do not write an RSS route. A collection with a permalink has WordPress's own feed below the fixed start of its pattern, and each term has one below its URL:

| Permalink | Feed |
| --- | --- |
| `changes: "/whats-new/[slug]"` | `/whats-new/feed/` |
| `tags: "/whats-new/tags/[slug]"` | `/whats-new/tags/cli/feed/` |
| `posts: "/blog/[slug]"` | `/blog/feed/` (WordPress's posts feed moves there) |

Pages that loop over the collection, and pages at its permalink, link the feed from `<head>`. Say what an item's date and description are, and how many items a feed holds, on the collection:

```ts
export const changes = collection(
  { title: f.text(), date: f.date(), description: f.text({ multiline: true }).optional(), tags: f.terms(tags) },
  { feed: { date: "date", description: "description", size: 50 } },
);
```

Without `feed`, an item is dated when it was published, described by WordPress's excerpt, and a feed holds WordPress's own number of items (10). `date` may also be `publishedAt`, `createdAt` or `updatedAt`. Every item lists its terms as `<category>`. Atom is at `/whats-new/feed/atom/`.

A feed is the same document for everyone. It shows what a signed-out visitor may read, even when an editor asks for it: items they may not read are left out, a title, content or excerpt field they may not read is empty, a password-protected post is not listed, and a term they may not read has no feed. This applies to every feed WordPress serves, including search and comments feeds. `feed: false` turns a collection's feed off; its address is then a 404.

A feed has one address: `/whats-new/feed` redirects to `/whats-new/feed/`. It answers `If-None-Match` with `304 Not Modified` until the document changes, and a write to an item or a term purges the feeds that show it from a host's page cache.

If an item's slug is `feed`, that item keeps `/whats-new/feed/` and the feed moves to `/whats-new/feed/rss2/`. A term named `feed` below another term does the same to its parent's feed. Links to the feed follow.

### List public files

Put files under `public/` and use their root-relative paths in `FileList`. Pass filenames as they appear on disk, including spaces. SpacePress encodes each link and uses the filename as its label.

```tsx
import { FileList } from "spacepress/app";

export default function Downloads() {
  return <FileList paths={["/downloads/guide.pdf", "/downloads/price list.csv"]} />;
}
```

You can also pass a `string[]` from your own data source. Only pass paths intended for the page’s audience.

### Responsive imported images

Import a local JPEG, PNG, or WebP and pass its URL to `<Image>` or `<img>`. When packaging the plugin, SpacePress can produce smaller WebP files at widths of 480, 960, and 1600 pixels. The generated `srcset` includes only widths below the original that save bytes. Set `sizes` to match your layout. A priority image's preload uses the same candidates as the image. An explicit `srcSet` takes precedence.

The original file stays available. SpacePress skips resizing for images with
animation, transparency, rotation, high bit depth, or an embedded color
profile. It also skips images larger than 24 megapixels. WordPress media attachments keep the sizes produced by the media library.

### Forms that post to an action

A `<form action={contact}>` in a page or server component posts to the action.
It works before any JavaScript loads. The form is sent form-encoded with the
return path and, for a signed-in render, the REST nonce. The browser comes back
to the page with a `303`. Once the router script runs, the same post goes
through `fetch` and the page swaps in place.

```ts
// sp/server.ts
import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";

export const contact = mutation({ access: "anyone", rateLimit: "5/min" }, async ({ mail }, { email, message }: { email: string; message: string }) => {
	if (!email.includes("@")) throw new HttpError(422, "invalid_input", "Enter an email address", "/email");
	await mail.send({ to: "team@example.com", replyTo: email, subject: "New message", text: message });
	return { ok: true };
});
```

```tsx
// sp/app/contact/page.tsx
import { useFormState } from "spacepress/app";
import { contact } from "../../server";

export default function Contact() {
	const state = useFormState(contact);
	return (
		<form action={contact}>
			{state.result && <p role="status">Thanks, we got it.</p>}
			{state.error && <p role="alert">{state.error.message}</p>}
			<label>Email <input name="email" type="email" required /></label>
			{state.error && state.error.fields.email && <small>{state.error.fields.email}</small>}
			<label>Message <textarea name="message" required /></label>
			<button>Send</button>
		</form>
	);
}
```

- **Typed fields.** Each literal `name` inside the form must be one of the
  action's inputs, or the build fails at that field. Controls the browser never
  sends (`type="button"`, `disabled`, a `formAction` elsewhere) aren't checked. `state.values` and
  `state.error.fields` are typed by the same inputs.
- **Numeric inputs.** For a mutation input typed `number`, the form decoder trims the submitted text and parses signed decimals and exponents (for example, `-1.5` or `2e3`). An empty control is omitted. Invalid text reaches validation as a field error. An HTML `type="number"` control bound to a `string` input still supplies text.
- **Field errors.** An `HttpError` with a `pointer` (`"/email"`), or an input
  the action's types refuse, comes back in `state.error.fields`. The field it
  names gets `aria-invalid="true"`.
- **Refill and reset.** After an error, each field gets back what was typed and
  each checkbox or radio what was chosen, over a `defaultValue` or
  `defaultChecked` the page wrote. A `value` the page sets still wins. A password
  is never refilled. After a success, the form starts over with the values the
  page renders.
- **Several forms for one action.** With a form per row, the state comes back
  only on the form that posted.
- **Inline fields only.** The name check and the automatic state apply to fields
  written in the form's own JSX, including inside `.map()`. A field rendered by
  another component inside the form gets neither; use `useFormState` there.
- **Pending.** While a JavaScript submit is in flight, the form has
  `aria-busy="true"` and its submit buttons are disabled. Style
  `form[aria-busy="true"]`.
- **State attribute.** After a submit, the form has
  `data-sp-form-state="success"` or `"error"`.

### Show a WordPress comment thread

Enable comments on the kind in `sp/schema.ts`. The SpacePress blog uses native WordPress posts.

```ts
import { extend } from "spacepress";

export const posts = extend("posts", {
	comments: { moderation: "first-time", threaded: 2 },
});
```

Pass the route's post to `<Comments>` in `sp/app/blog/[slug]/page.tsx`.

```tsx
import { Comments, notFound } from "spacepress/app";
import type { PageProps } from "./$types";

export default async function Post({ db, params }: PageProps) {
	const post = await db.posts.get({ slug: params.slug });
	if (!post) notFound();
	return <Comments for={post} />;
}
```

The component shows the thread to signed-out readers and a form to signed-in
readers. The form works without JavaScript. WordPress holds comments for review
until the commenter has an approved comment. Editors manage the thread under
**Comments** in wp-admin.

You can pass the same post to `<Comments>` on another page. Both places show
the same WordPress comment thread.

## "use client" interactive islands

Put the island in its own `.tsx` file under `sp/components/`, start it with `"use client";`, and export a capitalized function by name. Import that component into the server page. Destructure any props at the top level, call hooks in the component body, and return a single HTML element such as `<div>` so the compiler can attach interactivity directives.

Import standard React hooks (`useState`, `useEffect`, `useRef`) from `"react"`, SpacePress client hooks (`useLive`, `useMutation`, `useMount`, `useEvent`, `sharedState`, `uploadFile`) from `"spacepress/react"`, and typed references (`api`) from `"#sp/api"`. For supported hooks, SpacePress renders the initial HTML in PHP and compiles the interactive logic into a WordPress Interactivity API store. This path runs without React in the browser. [Components that import React libraries](#react-islands-with-npm-packages) use a different runtime.

<Warning title="Server modules stay on the server">
A `"use client"` file cannot import runtime values from `"spacepress/server"`, `"spacepress/server/*"`, or `"spacepress/app"`, directly or through another module. The build refuses it. Read and write data through `api` instead.
</Warning>

### Defer an island

A `"use client"` component loads as soon as the page loads by default. To defer the JavaScript for a component farther down the page, export a loading policy from its file.

```tsx
"use client";
import { useState } from "react";

export const islandLoading = "visible";

export function MoreDetails() {
  const [open, setOpen] = useState(false);
  return <button onClick={() => setOpen(!open)}>{open ? "Hide details" : "Show details"}</button>;
}
```

| `islandLoading` | When the implementation loads |
| --- | --- |
| `"visible"` | The component enters the viewport. |
| `"idle"` | The browser has idle time, with a two-second timeout. |
| `{ media: "(min-width: 60rem)" }` | The media query matches, including after a resize. |

PHP still renders the component and any initial `useLive` results. WordPress loads a small entry for the initial bindings. Focus, pointer input or an island action can start the implementation early. An action received during loading runs once the module arrives if its element is still on the page. Each instance starts its mount callbacks, effects and live subscriptions when activated. Browsers without the selected scheduling API start loading on the next timer.

SpacePress keeps a component eager when it uses a global event listener, accepts a DOM event argument, reads a DOM ref, or accesses `window`, `document` or `navigator`. These components can depend on the original event or browser gesture, for example when opening a file picker. Derived values that need an action during hydration also keep the component eager.

### Live reads and mutations with `api`

`spacepress build` writes `sp/_generated/api`: typed references to every kind, action, global and file bucket, with no server code in them. This example uses the [tasks table](/docs/core/actions-jobs-routes#server-functions) and the `addTask` mutation in
[Background jobs](/docs/core/actions-jobs-routes#background-jobs). The first
read and subsequent updates use the visitor's permissions.

```tsx
// sp/components/TaskList.tsx
"use client";
import { useState } from "react";
import { useLive, useMutation } from "spacepress/react";
import { api } from "#sp/api";

export function TaskList({ project }: { project: number }) {
  const [title, setTitle] = useState("");
  const tasks = useLive(api.tasks.list({ where: { project, done: false }, limit: 20 }));
  const add = useMutation(api.addTask);
  const problem = add.error?.message;
  return (
    <div>
      <ul>
        {(tasks.data ?? []).map((task) => <li key={task.id}>{task.title}</li>)}
      </ul>
      <input aria-label="Task title" value={title} onInput={(event: Event) => setTitle((event.target as HTMLInputElement).value)} />
      <button
        type="button"
        disabled={add.pending}
        onClick={async () => {
          await add.mutate({ title, project });
          setTitle("");
        }}
      >
        Add
      </button>
      {problem && <p role="alert">{problem}</p>}
    </div>
  );
}
```

- **`useLive(api.<kind>.list(query))`** or **`useLive(api.<kind>.get(id))`** returns `{ data, error, loading }`. The server answers the read as the visitor in the first render, so `data` is there before any script runs. The browser then subscribes to the same read and updates `data` when the rows change. The query takes `where`, `orderBy`, `limit`, `offset`, `with` and `columns`, typed by the kind.
- **`useMutation(api.<name>)`** returns `{ mutate, pending, error, reset }`. `mutate(input)` runs the query or mutation as the app's WordPress Ability, with the visitor's REST nonce, and resolves to its result. `pending` and `error` are reactive state.
- A string such as `useLive("tasks")` is refused. So is importing these hooks from `"spacepress/client"`.

### Upload a file from an island

`uploadFile(bucket, file)` sends a browser `File` or `Blob` to a [`files()` bucket](/docs/core/actions-jobs-routes#private-files) and resolves to the stored file's `id`, `filename`, `mime`, `size` and a signed `url`. Pass a typed bucket reference from `#sp/api` (`uploadFile(api.attachments, file)`) or a string literal naming an exported bucket; the build checks it. Call it in an event handler or effect:

```tsx
"use client";
import { useState } from "react";
import { uploadFile } from "spacepress/react";

export function Attach() {
  const [name, setName] = useState("");
  const onChange = async (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const saved = await uploadFile("attachments", file);
    setName(saved.filename);
  };
  return (
    <label>
      Attach a file <input type="file" onChange={onChange} />
      {name && <span>Uploaded {name}</span>}
    </label>
  );
}
```

An `onDrop` handler can read `event.dataTransfer.files` too. The bucket's `create` rule decides who may upload.

### Browser code in handlers and effects

Handlers and effects take ordinary browser code: loops (`for`, `for…of`, `for…in`, `while`, `do…while`) with `break`, `continue` and labels, `switch`, `try`, `throw`, and nested callbacks, including `async` ones such as a click listener that awaits `navigator.clipboard.writeText(…)`. They can call browser globals such as `fetch`, `localStorage`, `setTimeout`, `requestAnimationFrame`, `IntersectionObserver` and `URL`, and set page properties such as `document.title` or `window.location.href`. State still changes only through its setter, and props are read-only.

A callback that runs later, such as a timer, an event listener or a promise callback, can read derived values and refs and call the component's other handlers: the compiler runs those reads in the scope of the handler that set the callback up (the Interactivity API's `withScope`). A handler can call another handler; `await` the call when the other handler is `async`. `this`, `arguments` and `var` aren't supported in client code: read the element from the event or a `useRef()`, use a rest parameter, and declare with `let` or `const`.

```tsx
"use client";
import { useMount } from "spacepress/react";

export function CopyButtons({ label }: { label: string }) {
  useMount(() => {
    for (const pre of Array.from(document.querySelectorAll("pre"))) {
      const code = pre.querySelector("code");
      if (!code || pre.querySelector(".copy")) continue;
      const button = document.createElement("button");
      button.className = "copy";
      button.textContent = label;
      button.addEventListener("click", async () => {
        await navigator.clipboard.writeText(code.textContent ?? "");
        button.textContent = "Copied";
      });
      pre.append(button);
    }
  });
  return <span hidden />;
}
```

## React islands with npm packages

SpacePress bundles a React 19 island when a `"use client"` component imports a
third-party library such as Radix UI, imports `react-dom`, or uses a React API
outside the supported hook set. A type-only import does not select this runtime.
Install the runtime dependencies in your project.

```bash
npm install react@19 react-dom@19
npm install --save-dev @types/react@19 @types/react-dom@19
```

You can also select the React runtime explicitly. Keep the JSX comment in the starter so Vite uses the React JSX runtime for this file.

```tsx
// sp/components/Counter.tsx
/** @jsxImportSource react */
"use client";
import { useState } from "react";

export const islandRuntime = "react";
export const islandLoading = "visible";

export function Counter({ start }: { start: number }) {
	const [count, setCount] = useState(start);
	return <button type="button" onClick={() => setCount(count + 1)}>{count}</button>;
}
```

Import `Counter` in a page and render `<Counter start={0} />`. SpacePress loads
the bundle when the component enters the viewport.

### Separate browser entries

For an independent browser bundle, install React, React DOM and your library
in the project. Point the config at your entry file. SpacePress uses Vite to build it.

```ts
// spacepress.config.ts
import { defineConfig } from "spacepress";

export default defineConfig({ name: "site", browser: { counter: "browser/counter.tsx" } });
```

`browser: true` builds `browser/index.ts`. `spacepress build`, `dev`, `push` and `export` build the
entries first, and `spacepress frontend` runs that step alone. A page loads an entry through the
generated metadata: `export const metadata = frontend.counter`, imported from
`sp/_generated/frontend`.

To render the island's first frame on the server, keep its markup in a pure view: a server
component with props and no hooks or event handlers, such as `sp/components/Counter.view.tsx`. The
page renders the view in PHP. The browser entry imports the same file and calls `hydrateRoot` on
that markup. PHP prints what React's `renderToStaticMarkup` prints. It doesn't print React's `<!-- -->`
markers between adjacent text nodes, so in a view write `` {`${label}: `} ``, never `{label}: `.
The [frontend package README](https://github.com/spacefast/spacepress/tree/main/packages/frontend#readme)
has the whole example, including Tailwind stylesheets.

## Components as blocks

A file in `sp/components/` can list components that content may use as blocks:

```tsx
// sp/components/pricing.tsx
export const blocks = ["Pricing"];

export function Pricing({ heading, tiers, ctaLabel, ctaHref }: {
  heading: string;
  tiers: { name: string; price: number; features?: string[] }[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="pricing">
      <h2>{heading}</h2>
      <ul>
        {tiers.map((tier) => (
          <li className="tier">
            <h3>{tier.name}</h3>
            <p>${tier.price}/mo</p>
          </li>
        ))}
      </ul>
      {ctaHref && <a href={ctaHref}>{ctaLabel}</a>}
    </section>
  );
}
```

A block's props are its attributes. A prop can be text, a union of text
literals, a number, a boolean, or a list or object of those. A function, a
`ReactNode` other than `children`, or a `Date` is a build error. If the
component takes `children`, the block holds inner blocks wherever the
component places them.

In the block editor, you edit the block on its own preview. The preview is the
component as the site renders it, and it needs no editor code:

| Click | Edits |
|---|---|
| Text the component shows from a prop | the prop, typed in place in its own styles |
| An image whose `src` is a prop | the prop, picked from the Media Library; an empty `imageAlt` or `alt` beside it gets the picture's alt text |
| A link whose `href` is a prop | its label in place, and its URL in a popover |
| An item of a list prop | the item's fields in place, with move up, move down, duplicate, add and remove |

Choices and booleans are in the block toolbar. Every prop, nested ones too, is
also a field in the sidebar. That is where you edit a prop the preview doesn't
show as text, such as a price the component formats. A text prop named like a
picture (`image`, `logoUrl`, `photo.url`) gets a Media Library field, and one
named like a link (`href`, `ctaUrl`) gets a URL field. Only the editor's preview
carries the edit markers, so the page a visitor sees has none.

A Markdown page writes a list or object prop as JSON:

```md
<Pricing heading="Plans" tiers={[{"name":"Free","price":0},{"name":"Pro","price":9}]} />
```

## Components from npm packages

An installed package can ship `.tsx` components, both server components and
`"use client"` islands, plus the stylesheets they need. Import them from a page,
a layout, or a file in `sp/components/`:

```tsx
// sp/components/docs.tsx
import "@acme/docs-ui/styles.css";
export { Callout, Steps, Step } from "@acme/docs-ui";
export const blocks = ["Callout", "Steps", "Step"];
```

A package exports a stylesheet like any other file, with an `exports` entry such
as `"./styles.css": "./src/styles.css"`. A stylesheet that a block component
file imports links on every route, because content can place the block on any
page. The [documentation package](/docs/integrations/docs-package) in this
repository uses this pattern.

A package that calls `definePlugin()` can ship islands too. Each one is a
`browser` entry in `sp/_generated/plugins.lock.json`, named by its path in the
package and a hash of its code and everything it imports, stylesheets and
assets included: `spacepress-plugin-widget/src/Counter.tsx@sha256-…`. A new or
changed island shows up as a lock change to review, and
`spacepress build --frozen` refuses one the lock doesn't list.

## Site identity and style

`meta` is what anyone may see about the site, even when the Space is private: the page `<head>`,
Open Graph cards, and the sign-in and access screens. `style` is how the site looks. Both are plain
data in `defineConfig()`:

```ts
import { defineConfig } from "spacepress";

export default defineConfig({
	name: "field-notes",
	meta: {
		title: "Field Notes",
		description: "What we learned this week",
	},
	style: {
		colors: { light: { primary: "#0f766e" } },
		fonts: { sans: "Inter, sans-serif", heading: "Fraunces, serif" },
	},
});
```

### `meta`

| Key | What |
|---|---|
| `title`, `description` | The default page title and description; a page's own `metadata` overrides them, and a layout's `title.template` doesn't wrap the site title. They also fill WordPress's Site Title and Tagline while those are empty. |
| `logo` | The site's mark, for hosts and the default sharing image. |
| `favicon` | Without it, the first of `favicon.ico`, `favicon.svg`, `favicon.png`, `public/favicon.*`, `sp/app/favicon.ico`, `sp/app/icon.svg`, `sp/app/icon.png`. A Site Icon chosen in WordPress still wins. |
| `ogImage` | Without it, `opengraph-image.png`, `public/opengraph-image.png` or `public/og.png`. Without any of those, a site with a `title` gets a 1200×630 card the build draws in its style. |

WordPress serves an image in `public/` at its root-relative URL (`/favicon.svg`), except a path WordPress answers itself,
such as `/favicon.ico`, which is copied like any other file. Any other image file in the project
(`svg`, `png`, `jpg`, `jpeg`, `webp`, `avif`, `ico`, `gif`) is copied into the app plugin's assets,
named by a hash of its bytes. Paths must stay inside the project, and URLs must be `https://`.

To draw your own card, add `opengraph-image.tsx` at the project root or in `sp/app/`. Its default
export returns JSX made of `div`, `span`, `p`, `h1`–`h6` and `img` with `style={{ … }}` objects. Its
first parameter is `meta` (`title`, `description`, `logo`) and its second is the style
(`colors.<role>`, `radius`, `fonts.<slot>`). The build draws it once with
[takumi](https://github.com/kane50613/takumi) and needs no JavaScript runtime, so anything it can't
work out at build time (a call, a variable it doesn't know) is a build error.

### `style`

| Key | What |
|---|---|
| `appearance` | `"light"` (the default), `"dark"`, or `"system"`, which follows the visitor's setting. A `.dark` or `.light` class forces one. |
| `colors.light`, `colors.dark` | Any of the 19 roles: `background`, `foreground`, `card`, `cardForeground`, `popover`, `popoverForeground`, `primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `muted`, `mutedForeground`, `accent`, `accentForeground`, `destructive`, `destructiveForeground`, `border`, `input`, `ring`. Unset roles come from SpacePress's neutral base. A `#hex` background set without its foreground gets white or near-black text, whichever reaches WCAG AA (4.5:1). |
| `radius` | `none`, `sm`, `md`, `lg`, `xl`, `full`, or any length. |
| `fonts` | `sans`, `heading` (defaults to `sans`), `mono`. |
| `layout` | `contentWidth` and `wideWidth`. |
| `tokens` | More CSS variables, the same in both modes. |

`spacepress build` uses these settings in WordPress and in the stylesheets
it generates.

- **WordPress Global Styles.** A generated theme.json in the app plugin holds the palette, the font
  families, the radius sizes and the layout widths. It is merged into the theme layer, so the public
  site and the block editor canvas render with the same values, and the site owner can still change
  them in the Styles screen. `sp/theme.json`, when you have one, is merged over it by preset slug:
  your colors are added to the generated ones, and a color with the same slug replaces it.
- **CSS variables and Tailwind v4.** The site and the editor canvas get `--background`, `--primary`,
  `--radius`, `--font-sans`, `--font-heading`, `--font-mono` and the rest, with the dark variant.
  `sp/_generated/theme.css` maps them to Tailwind utilities (`bg-primary`, `text-muted-foreground`,
  `rounded-lg`, `font-heading`).
- **Host tokens.** `sp/_generated/theme-tokens.css` (also shipped as the app plugin's
  `sp/app/theme-tokens.css`) holds the same names with fixed values and no WordPress variables.

The `style` entry of `spacepress-manifest.json` lists the colors, fonts, radius and the sheet's path,
with `loginFonts` for the sign-in screen: a `https://fonts-api.wp.com/css2` stylesheet for each font
WordPress.com's font CDN serves, and each slot's stack. A font the CDN doesn't serve falls back to
the system stack there, so the sign-in screen never loads fonts from another host. The `meta` entry
lists the title, description and each image's `url`, `kind` (`asset`, `public` or `url`) and asset
file. Both settings are optional.

## Static export

Set `output: "static"` in `defineConfig()` and export `staticParams()` on dynamic routes, then run `spacepress export` to emit a standalone static site to `sp/dist/static/`.

If your self-hosted fonts allow subsetting, run `spacepress export --subset-fonts`. SpacePress reads the text WordPress rendered across the exported routes, including translated content and form labels. It emits a content-hashed WOFF2 face for those characters when that face is smaller. The browser can still fetch the original font for content added by a client component. When that content mixes characters from both faces, kerning and ligatures can differ at the boundary. Leave subsetting off for editable text that needs identical shaping after every change.

The exporter handles inline styles and directly linked stylesheets with a single local `url()` source per face. It preserves the face’s weight, style, and OpenType layout features. Fonts with restricted embedding rights and faces with an authored `unicode-range`, `local()`, multiple sources, or a remote URL keep their original CSS. Pages with a Content Security Policy and resources with integrity metadata keep their original references. Font processing runs inside the CLI.

## Page caching on WordPress

Run `spacepress check --json` and inspect `routePlan` for each route's cache class, shared cache window, declared query parameters, and dependencies. The plan includes the route's layouts and metadata.

| Cache class | Meaning |
|---|---|
| `immutable` | A fixed route with literal markup and a blank template. |
| `anonymous-public` | A route with known data dependencies. |
| `request-private` | A route that uses viewer state or has an `access` rule. |
| `unknown` | The compiler could not establish the route's dependencies. |

WordPress can make a response private at runtime. Examples include signed-in requests, WooCommerce cart requests, and pages that set a cookie.

For a fixed route with no query string, the compiler's purge map can cover the reads that the render made. Other shareable pages record their reads by URL, including query variants. Committed writes purge affected URLs and their Markdown twins.

SpacePress automatically prebuilds eligible literal pages on apps without a WooCommerce store, locale routing, or compiled WordPress hooks. Set `export const prerender = false` to opt out. Set `export const prerender = true` to prebuild an eligible page explicitly.
