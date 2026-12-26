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

This page stays in code. Add `export const editable = true` to `page.tsx` to let editors [change its copy in Gutenberg](/docs/operations/admin#edit-a-react-page). `spacepress sync` brings their changes back into the file.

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

Folder names keep their capital letters: `api/uploadToken/route.ts` answers
`/api/uploadToken` and not `/api/uploadtoken`. Two addresses can't differ only
in capital letters, even in different route groups. A `page.md` whose folder is
renamed gets a new WordPress Page, also when only its capitals change, and the
old Page stays in WordPress. A file that has had an `id` in its front matter
since it was first published keeps its Page and the edits. Adding the `id` later
starts a new Page too.

Export `const search = { page: f.integer().default(1) }` to parse a typed
query parameter. Use `PageProps<typeof search>` to infer the parsed values.
A name you declare is your page's, even one WordPress also uses, such as
`?tag=` or `?page=` on the front page. If the address also has a WordPress name
you don't declare, such as `?feed=`, WordPress answers it. `?rest_route=` is
always WordPress's. A missing optional search value becomes `null`. Search
fields accept scalar columns and literal defaults. Validate values in the page.
The router rejects fields with `.validate()` or a default callback.
See [Protect a private page](#protect-a-private-page) to require sign-in.
Import [per-route types](/docs/getting-started/project-structure#per-route-types-types)
such as `PageProps` and `LayoutProps` from `"./$types"`.

### Protect a private page

Protect the page and its data separately. A page rule doesn't cover other ways to
read the same records, such as the REST API.

1. **The page.** Export `access` from the page, or from a layout to cover every page
   below it. SpacePress checks it before any of the page's code runs. It also covers
   the page's Markdown copy, `<Live>` regions and `/llms.txt`.
2. **The data.** Give the collection a `read`
   [access rule](/docs/core/queries-and-access#declarative-access-rules). It applies
   to SpacePress's API, to your pages, to a post's own address and to
   [WordPress's own lists](/docs/core/queries-and-access#wordpresss-own-lists), such as
   Latest Posts, archives and search.

```tsx
// sp/app/members/layout.tsx
import type { LayoutProps } from "spacepress/app";

export const access = "authenticated";

export default function Members({ children }: LayoutProps) {
  return <main>{children}</main>;
}
```

Don't rely on a check inside a layout, such as `if (!user) redirect("/")`, to keep
content private. Use it to choose what a visitor sees. SpacePress applies the result
to the Markdown copy, `<Live>` regions and `/llms.txt`, and stores a `page.md` below
the layout as a private WordPress page. That status can be out of date. While the page
is still published, anyone can read it through WordPress's REST API and search. With
`access` on the layout, SpacePress stores the page as private without running the
layout, and it stays private unless an editor publishes it.

- SpacePress updates it when it installs a build, when someone publishes the page and,
  on self-hosted sites, once a day. If the layout fails at that moment, the status stays
  as it was.
- A page with a password stays published, because WordPress removes the password of a
  private page.
- WordPress's REST API, search, feeds and sitemap don't run layouts for posts and
  collection items. Set those posts to private, or use a collection's access rule.

### Share a layout with Gutenberg

Each `layout.tsx` wraps the files beneath it. The root `sp/app/layout.tsx` also
wraps [pages created in WordPress](/docs/operations/admin#create-a-page-in-wordpress)
and the default 404. A layout can be the only file in `sp/app/` if editors
create all the pages in WordPress. Set a WordPress front page or add a
`page.tsx` or `page.md` at the root to serve `/`.

If the header and footer live in `sp/app/(site)/layout.tsx`, add
`export const pageLayout = true` there. Gutenberg and visitors see the same
root and group layouts. Only one layout can declare this default.

WordPress installs a sample page at `/sample-page/`. An app with `sp/app/` answers
it with a 404 and leaves it out of the sitemap until someone edits it or sets it
as the front page or posts page. A site installed in another language keeps its
translated sample page: move that one to the trash at
`/wp-admin/edit.php?post_type=page`.

Use CSS, Tailwind or `defineConfig({ style })` for site styles. When upgrading,
`export const template = "blank"` still works and can be removed. For named
templates, move the header and footer into `layout.tsx`, replace `<TemplatePart>`
with React components and remove the template export.

Move styles from `sp/theme.json` into code before publishing. The compiler
leaves that file intact and no longer applies its styles. `spacepress styles pull`
is retired. WordPress keeps its saved theme settings. Apps with React layouts
use an internal WordPress theme for compatibility.

### Head tags with `metadata`

`export const metadata` (an object, or a function of the page props) sets the
document head. A page's fields override its layouts' field by field; `links`,
`jsonLd` and `scripts` add up from the root layout down, each entry once.

```tsx
export const metadata = {
  title: { default: "Field Notes", template: "%s · Field Notes" },
  description: "Notes.",
  canonical: "/", // Set this on the home page. Other pages need their own URL.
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

- Set `metadata.canonical` on each page that needs a preferred URL. SpacePress
  resolves a local path against the site, applies its permalink format and uses
  the same absolute URL for the canonical link and `og:url` when it prints Open
  Graph tags. A `links` entry with `rel: "canonical"` supplies a fallback. The
  dedicated field takes precedence, so avoid setting it to `"/"` in a shared layout.
- `openGraph.url` sets `og:url` apart from the canonical. Use it on a page
  without a canonical, such as a `noindex` page, that still has a share card.
  Use an `http(s)` URL without a user name, or a path below the site's home URL. Pages inherit a
  layout's value, so set it on the page.
- `lang` sets `<html lang>`, such as `"es-ES"` on a translated page. Without it,
  the page uses the site's language. A right-to-left language such as `"ar"` also
  sets `dir="rtl"`. A `<Link>` to a page in another language updates both.
  WordPress's own right-to-left styles still follow the site's language.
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
- To choose a font to load early, set `preload: true` on a
  [bundled font](#style), or add a font preload to `links` as shown above.
  Without either, SpacePress preloads a font only when the page and its blocks
  reference a single font file. Otherwise the browser selects the faces and
  character ranges it needs.
- To advertise your own RSS feed, add `{ rel: "alternate", href: "/news.xml", type: "application/rss+xml" }`
  to `links`. This replaces the default posts feed link. The [feed URLs](#feeds)
  and comments feed still work.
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
load. A stylesheet that a script added, as CSS-in-JS libraries do, also stays on
for later pages. One that a script turned off stays off. Crawlers load each page fully, so they always read its own head. A script
module the next page names loads on that navigation, once per document, as a
`"use client"` component's code does. A classic script doesn't: it runs when a
document loads. Put behaviour a page needs after a navigation in a script
module or a `"use client"` component, and keep classic scripts for what must
happen before the first paint.

All of them print through WordPress's script and head APIs, so plugins that
add nonces or manage scripts see them.

## Stylesheets and CSS modules

Import a `.css` file from a page, layout or component. SpacePress links it on
every page that reaches the import, in import order, and minifies it.

```tsx
// sp/app/page.tsx
import "./home.css";
import styles from "./card.module.css";

export default function Home() {
  return <article className={styles.card}>Hello</article>;
}
```

A `.module.css` file renames its classes, so two files can both define `.card`.
Reuse a class with `composes`, and use `:global()` for a class that something
else puts on the page:

```css
/* sp/app/card.module.css */
.card {
  composes: surface from "./base.module.css";
  composes: is-layout-flow from global;
  color: var(--ink);
}

.card :global(.wp-block-image) {
  margin: 0;
}
```

`styles.card` is then the names of all three classes. `composes` works in a rule
for one class. The rules of the file it names load first, so `.card` can override
them. `@keyframes` keep their names, unless another stylesheet has a different
animation with the same name. Then one gets a number, like `spin2`, unless a
stylesheet uses the name without defining it, one defines it only inside a
condition such as `@media`, or a custom property, a `@property` or a `@function`
of the module mentions it. Read the name from the module when you need it in a
`style` prop: `styles.spin`. The build warns when a `style` prop that it can
read has the old name.

`@import` inlines a file beside the stylesheet or one an installed package has,
such as `@import "modern-normalize"`. Inside a module, the imported
classes are renamed too. A remote `@import` stays a link. Files that
`url()` names are copied with the stylesheet.

An imported file is copied into each stylesheet that imports it. A project can
repeat at most 32 MB of CSS through imports, nesting and `composes`, and a large
token file that hundreds of modules import adds up. Import shared tokens once, in
the layout: every page in it can use them.

SpacePress writes CSS for Chrome and Edge 111, Firefox 114 and Safari 16.4, the
browsers Vite targets by default. It rewrites nesting and adds the prefixes they
need. What browsers skip, such as a `*zoom: 1` hack in an old package, is left out
with a warning that names the file and line. An element name after `&`, as in
`.card { &form { } }`, gets a warning too: browsers skip it, and the output has
`form.card`, which works. Tailwind needs the [frontend build](#separate-browser-entries). Sass, Less
and `@value` aren't supported.

## Run a browser module on a page

Import a `.client.ts` or `.client.tsx` file for its side effects. Write the relative
path with its extension. Put the import in a layout to share it across the pages
that layout wraps.

```tsx
// sp/app/help/page.tsx
import "./copy.client.ts";

export default function Help() {
  return <button data-copy="support@example.org">Copy email</button>;
}
```

```ts
// sp/app/help/copy.client.ts
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const text = event.target.closest<HTMLElement>("[data-copy]")?.dataset.copy;
  if (text) void navigator.clipboard.writeText(text);
});
```

SpacePress bundles the module, its dependencies and any CSS it imports. The
page loads the generated script and styles without a `browser` setting or
`metadata.scripts` entry. Install any npm packages the browser module imports.

A module runs once per document. The listener above works after client navigation
because it handles clicks on the document. For behavior that should start and stop
with a component, render a `"use client"` component instead. Keep scripts that have
to run before the first paint in the page's inline metadata.

## Built-in server components (`spacepress/app`)

| Component | Purpose |
|---|---|
| `<Link>` | Navigate between pages with the WordPress Interactivity Router. |
| `<Image>` | [Load responsive images](#responsive-imported-images) and prioritize the main image. |
| `<Content>` | Render WordPress blocks through `the_content`. A picture from `public/` (not an SVG) or an import tells the browser its shape. Where your CSS gives it a width, such as `width: 100%`, the text below doesn't move as it loads. |
| `<Html>` | Render sanitized HTML. |
| `<CollectionLoop>` | [List a collection](#list-a-collection) through the WordPress Query Loop. |
| `<Comments>` | Show a WordPress comment thread. |
| `<Pagination>`, `<Search>`, `<SearchResults>` | Browse lists and search results. |
| `<LoginForm>` | Render a WordPress sign-in form. |
| `<Live id="...">` | Mark a region for live updates. |

### Navigate with Link

Import `Link` from `"spacepress/app"` in a page or a React island. A root-relative
document link keeps visitors on the current host, including an embedded preview.
The next example uses a native server component. Its `prefetch` prop is only
available with the WordPress router. For `sp/app/notes/page.tsx` and
`sp/app/map/page.tsx`, the generated routes omit trailing slashes.
WordPress applies the site's permalink format.

```tsx
import { Link } from "spacepress/app";

export function Navigation() {
  return (
    <nav>
      <Link href="/notes" prefetch>Notes</Link>
      <Link href="/map" reloadDocument>Open map</Link>
    </nav>
  );
}
```

Use `prefetch` to prepare a page for navigation and `reloadDocument` for a
page that runs a script on document load. On server pages rendered per request,
`requireAuth` tells WordPress to build a sign-in URL for signed-out visitors.
Enforce access on the destination page too.

In a React island, write `<Link href="/notes">Notes</Link>`. It renders an
ordinary anchor. React accepts `reloadDocument` and excludes the WordPress
options `prefetch` and `requireAuth`.

To show another page from React without loading a new document, export
`islandRouter` from the island's file and dispatch a cancelable `sp:navigate`
event. SpacePress cancels the event when it takes over, so load the address
yourself when it doesn't:

```tsx
"use client";
export const islandRuntime = "react";
export const islandRouter = true;

function open(href: string) {
  const event = new CustomEvent("sp:navigate", { cancelable: true, detail: { href } });
  if (document.dispatchEvent(event)) window.location.assign(href);
}

export function OpenNotes() {
  return <button onClick={() => open("/notes")}>Notes</button>;
}
```

`detail` also takes `replace: true`, to replace the history entry, and
`scroll: false`, to keep the scroll position. An address that isn't a page of
the app loads in full. So does one with a query name that no page of the app
declares in `search`, because a plugin may act on it, as WooCommerce does on
`?add-to-cart=1`. An island that a page renders starts again on the next page, as it would after a page load. One that only
layouts render keeps its state, and gets the next page's props. One that both render keeps its state
only with the same props. An island with `islandRouter`, or with HTML from the build, starts again with other props in
a layout too, and the islands in its children with it. A change of the query alone isn't a next page: there, only an island with `islandRouter`, or with HTML from the build, starts again when its props change. Give an island a `key` to start it again when the
key changes.

### Render a nested document

A server component can render a tree of unknown depth. Give the nodes a
non-generic type alias and the component an explicit return type. In this example
the `type` field tells TypeScript which nodes have children.

```tsx
// sp/components/Inline.tsx
import type { JSX } from "spacepress/jsx-runtime";

type TextNode =
  | { type: "text"; value: string }
  | { type: "strong"; children: TextNode[] };

export function Inline({ node }: { node: TextNode }): JSX.Element {
  switch (node.type) {
    case "text":
      return <>{node.value}</>;
    case "strong":
      return <strong>{node.children.map((child) => <Inline node={child} />)}</strong>;
  }
}
```

Pass a node to `<Inline node={node} />` in your page. The recursive reference must
go through a field, array element or map value. Render text as a JSX expression
so the renderer escapes it.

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
- A required ID can point to a hidden row or a missing attachment. `CollectionLoop` and `KindRow` require a check even for required IDs. Use `item.author?.name`, `item.cover?.url` and `item.gallery?.map(...)`. Use the same guards in `db` queries, where API 1 still accepts direct reads of required targets for compatibility.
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

A collection with a [permalink](/docs/core/schema-and-storage#permalinks-and-feeds) has WordPress's own feed below the fixed start of its pattern, and each term has one below its URL:

| Permalink | Feed |
| --- | --- |
| `changes: "/whats-new/[slug]"` | `/whats-new/feed/rss2/` |
| `tags: "/whats-new/tags/[slug]"` | `/whats-new/tags/cli/feed/` |
| `posts: "/blog/[slug]"` | `/blog/feed/rss2/` |

Pages that loop over the collection, and pages at its permalink, link the feed from `<head>`. Say what an item's date and description are, and how many items a feed holds, on the collection:

```ts
export const changes = collection(
  { title: f.text(), date: f.date(), description: f.text({ multiline: true }).optional(), tags: f.terms(tags) },
  { feed: { date: "date", description: "description", size: 50 } },
);
```

Without `feed`, an item is dated when it was published, described by WordPress's excerpt, and a feed holds WordPress's own number of items (10). `date` may also be `publishedAt`, `createdAt` or `updatedAt`. Every item lists its terms as `<category>`. Atom is at `/whats-new/feed/atom/`.

A feed is the same document for everyone. It shows what a signed-out visitor may read, even when an editor asks for it: items they may not read are left out, a title, content or excerpt field they may not read is empty, a password-protected post is not listed, and a term they may not read has no feed. This applies to every feed WordPress serves, including search and comments feeds. Set `feed: false` on a custom collection to turn off its feed and omit its items and comments from other feeds. WordPress posts always have a feed.

Use the link in the page head to subscribe. The short address `/whats-new/feed/` also serves RSS until an item named `feed` takes it. The link ending in `/feed/rss2/` keeps working. When a child term or an app page owns a term’s feed URL, the link uses an explicit format or a query such as `?feed=rss2`.

A feed answers `If-None-Match` with `304 Not Modified` until the document changes. Writing an item or term purges the feeds that show it from the host's page cache.

### Sitemap

WordPress's sitemap at `/wp-sitemap.xml` lists every collection with a
permalink and every public page in `sp/app/`, the home page included. It shows
what a signed-out visitor can open, and leaves out pages whose `metadata` sets
`robots: { index: false }`.

An item's `lastmod` is WordPress's own modified date, `updatedAt`.

A page in `sp/app/` has no `lastmod` unless its `metadata`, or a layout's, sets
`modified`, such as `modified: "2026-12-04"`.

A dynamic page that doesn't serve a collection's permalink, such as
`sp/app/compare/[slug]/page.tsx`, lists its URLs with `staticParams()`. That
works for a page rendered per request and for a [prebuilt one](#static-export).
SpacePress renders each URL as a signed-out visitor and leaves out the ones that
visitor can't open. `staticParams()` can read drafts and private items, so call
`notFound()` in the page for the ones it shouldn't show.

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

Import a local JPEG, PNG, or WebP and pass its URL to `<Image>` or `<img>`. When packaging the plugin, SpacePress can produce smaller versions at widths of 480, 960, and 1600 pixels. JPEG inputs produce JPEG files. PNG and WebP inputs produce lossless WebP files. The generated `srcset` includes only widths below the original that save bytes. Set `sizes` to match your layout. A priority image's preload uses the same candidates as the image. On a plain `<img>`, an explicit `srcSet` takes precedence.

```tsx
// sp/app/page.tsx
import { Image } from "spacepress/app";
import cover from "./cover.jpg";

export default function Home() {
  return <Image src={cover} alt="The observatory at dusk" sizes="(max-width: 48rem) 100vw, 48rem" priority />;
}
```

Reserve `priority` for the main image visible on first load. It loads eagerly
with high fetch priority. Other `<Image>` elements default to lazy loading
and asynchronous decoding. SpacePress fills in dimensions from the imported
image. Rebuilding the same inputs keeps the generated asset URLs stable so
returning visitors can reuse cached files.

For small images such as logos, SpacePress tries widths of 80 and 48 pixels.
The source must fit within 480 × 480 pixels and weigh at least 1 KiB.
Each smaller version must save at least 512 bytes over the next larger one.
For a fixed display width that fits a generated size, `<img src={logo} width={36} height={36} alt="Acme" />`
gets `sizes="36px"` automatically. If CSS changes the width, supply `sizes`
yourself, for example `sizes="(max-width: 700px) 40px, 48px"`.

The original file stays available. SpacePress preserves transparency in
small images and skips resizing larger transparent images. It also skips
images with animation, rotation, high bit depth, an embedded color profile,
or more than 24 megapixels. WordPress media attachments keep the sizes produced by the media library.

### Forms that post to an action

A `<form action={contact}>` in a page or server component posts to the action.
It works before any JavaScript loads. The form is sent form-encoded with the
return path and, for a signed-in render, the REST nonce. The browser comes back
to the page with a `303`. Once the router script runs, the same post goes
through `fetch` and the page swaps in place.

```ts
// sp/server.ts
import { f, mutation } from "spacepress";

export const contact = mutation(
	{ access: "anyone", rateLimit: "5/min", input: { email: f.email(), message: f.text().min(1) } },
	async ({ mail }, { email, message }) => {
		await mail.send({ to: "team@example.com", replyTo: email, subject: "New message", text: message });
		return { ok: true };
	},
);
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

### Send a file with a form

A file field posts to a mutation input declared with [`f.upload(bucket)`](/docs/core/actions-jobs-routes#take-a-file-in-a-mutation). Add no `encType`, and write the field in the form's own JSX: one that another component renders isn't uploaded.

```tsx
<form action={submitReport}>
	<label>Title <input name="title" required /></label>
	<label>Scan <input name="scan" type="file" accept="image/*,application/pdf" /></label>
	{state.error && <p role="alert">{state.error.message}</p>}
	<button>Send</button>
</form>
```

The browser uploads the file first and then posts the form with a reference to it. While it uploads, the form has `aria-busy="true"` and ends with a `<progress data-sp-form-progress>`. It also dispatches `sp:upload` events, whose `detail` has `files`, `loaded` and `total`. Resetting the form cancels the upload. If the upload fails, the form explains why and stops before submitting. Submit again to continue a resumable upload. If the site may have stored the whole file but the reply was lost, check for the file first. Choose it again if the form asks you to and you still need to upload it. If the mutation refuses the form, the file stays chosen and isn't uploaded again.

Without JavaScript the form still posts its other fields. A form with a chosen file then comes back with an error at that field.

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

Import standard React hooks (`useState`, `useEffect`, `useRef`) from `"react"`, SpacePress client hooks (`useLive`, `useMutation`, `useMount`, `useEvent`, `sharedState`, `uploadFile`, `useUpload`) from `"spacepress/react"`, and typed references (`api`) from `"#sp/api"`. For supported hooks, SpacePress renders the initial HTML in PHP and compiles the interactive logic into a WordPress Interactivity API store. This path runs without React in the browser. [Components that import React libraries](#react-islands-with-npm-packages) use a different runtime.

The compiler renders static labels, attributes and children once. For example,
a counter can show a long description without copying it into the browser's
state. Props used by handlers, effects and reactive expressions still travel
with the island. Inside `<Live>`, SpacePress also keeps server-rendered props
so a change to the description can refresh the island.

<Warning title="Server modules stay on the server">
A `"use client"` file cannot import runtime values from `"spacepress/server"` or `"spacepress/server/*"`, even through another module. From `"spacepress/app"`, you can import types and the named [`Link`](#navigate-with-link) component. Importing `Link` as a value selects the React runtime. Keep helpers such as `notFound` in the server page. Use `api` to read and write data.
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

`spacepress build` writes `sp/_generated/api`: typed references to every kind, action and file bucket, with no server code in them. This example uses the [tasks table](/docs/core/actions-jobs-routes#server-functions) and the `addTask` mutation in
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

A third argument takes `filename`, `onProgress`, `signal` and `uploadId`. The upload [continues after a dropped connection](/docs/core/actions-jobs-routes#continue-an-interrupted-upload).

To show progress, or let the visitor pause and cancel, use `useUpload`:

```tsx
"use client";
import { useUpload } from "spacepress/react";
import { api } from "#sp/api";

export function Photos() {
  const photos = useUpload(api.photos);
  return (
    <div>
      <input type="file" multiple onChange={(event: Event) => photos.start((event.target as HTMLInputElement).files)} />
      <ul>
        {photos.files.map((file) => (
          <li key={file.uploadId}>
            {file.name}: {file.phase} <progress value={file.loaded} max={file.total} />
            <button hidden={file.phase !== "uploading"} onClick={() => photos.pause(file.uploadId)}>Pause</button>
            <button hidden={file.phase !== "paused"} onClick={() => photos.resume(file.uploadId)}>Resume</button>
            <button hidden={file.phase !== "failed"} onClick={() => photos.retry(file.uploadId)}>Try again</button>
            <button onClick={() => photos.remove(file.uploadId)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

`photos` also has `loaded`, `total` and `pending` for all files together. `pause`, `resume`, `retry`, `cancel` and `remove` act on every upload when you pass no ID. `remove` takes an upload off the list and never deletes a stored file. `start` resolves to the stored files. See [the phases](/docs/core/actions-jobs-routes#continue-an-interrupted-upload).

For a mutation with an [`f.upload()` input](/docs/core/actions-jobs-routes#take-a-file-in-a-mutation), pass the file to `mutate`. The handle then has the same `uploads`, without `start`:

```tsx
const submit = useMutation(api.submitReport);
// in a handler
await submit.mutate({ title, scan: input.files?.[0] });
// in the markup
<progress value={submit.uploads.loaded} max={submit.uploads.total} />
```

### Browser code in handlers and effects

Handlers and effects take ordinary browser code: loops (`for`, `for…of`, `for…in`, `while`, `do…while`) with `break`, `continue` and labels, `switch`, `try`, `throw`, and nested callbacks, including `async` ones such as a click listener that awaits `navigator.clipboard.writeText(…)`. They can call browser globals such as `fetch`, `localStorage`, `setTimeout`, `requestAnimationFrame`, `IntersectionObserver`, `performance` and `URL`, and set page properties such as `document.title` or `window.location.href`. State still changes only through its setter, and props are read-only. Write a browser API the build doesn't recognize as `window.<name>`.

Only the component is compiled for the browser, not the rest of its file or the code it imports. Declare a constant or helper inside the component, or pass a value as a prop. To share a helper between components, bundle them as [React islands](#react-islands-with-npm-packages) with `export const islandRuntime = "react"`; their imports are bundled too.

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

You can also select the React runtime explicitly.

```tsx
// sp/components/Counter.tsx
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

Put `"use client"` on the island entry. Components it imports can accept `children`
without a `/** @jsxImportSource react */` comment. With React's types installed,
`spacepress check` infers the element type for DOM events and refs in local components
and linked workspace packages. Keep event handlers and refs in components that
only run in the browser.

SpacePress manages the React root for each island. An island inside another island's `children` renders through the outer one, so it can read the contexts the outer one provides. When the WordPress router
keeps the island's DOM element, the island starts again or keeps its local state, as
[Navigate with Link](#navigate-with-link) says. When the element goes away, SpacePress unmounts the root. Render
server-provided `children` where they belong in the React tree, including
inside a portal. SpacePress moves the server markup there. Avoid copying it
or calling `createRoot` on an island yourself.

The build renders an island to HTML when its props are fixed. The island can read
`PUBLIC_` environment variables through `import.meta.env`, as in
`import.meta.env.PUBLIC_NAME`. Other variables are empty there, as they are in
the browser. Read them in a page and pass what the visitor may see as a prop.

### Publish a React island from source

When a host captures your source before compiling it, run `npx spacepress frontend`
in the project root first. The source bundle needs `sp/_generated/react-islands.json`
and the whole `public/spacepress-islands/` directory, including shared modules,
editor scripts and stylesheets. Generate these files in the publishing workspace.
Keep them out of Git. If the compiler names a missing island script or stylesheet,
rebuild the frontend and capture the files together.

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

Write a component tag on its own line in `page.md`. SpacePress finds a matching typed function in `sp/components/`, including a named default export. Each tag becomes a block that you can edit in Gutenberg. Reusing the same component on different pages gives each instance its own props.

Use `export const blocks` to resolve duplicate names, make components available before a page uses them, or restrict which exports a file offers. An empty list opts the file out of discovery. For example, this file exposes only `Pricing`.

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

For a React island, the editor mounts the component and tracks direct prop references in JSX, including simple mapped list items. An expression such as `formatPrice(price)` stays in code. Edit its input in the sidebar. Hooks, event handlers and fetched data stay in the application. Saving stores the block props and any inner blocks. The editor's field annotations stay out of public markup.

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

### Sections people can move and restyle

A section written into `page.tsx` stays where the code puts it. To let people move, copy, restyle or remove
a section, put the page in `page.md` and make each section a component. Use a union of text literals for a
choice of style, and `children` for text that can grow:

```tsx
// sp/components/note.tsx
import type { ReactNode } from "spacepress/app";

export function Note({ tone = "marsh", children }: { tone?: "marsh" | "reed"; children: ReactNode }) {
  return <section className={"note " + tone}>{children}</section>;
}
```

```md
<Note tone="marsh">

### Getting to the island

The ferry leaves on the hour.

</Note>
```

The component owns the styles. Gutenberg owns the order and the blocks inside. `tone` is a choice in the
toolbar and the sidebar, and the heading and paragraph are ordinary blocks.

### Edit several pages together

In SpacePress Admin, open a page in **Space Canvas**. **Pages and sections** lists the other pages and
the sections of the open one. **Show all pages** puts every page side by side. Unsaved changes and Undo cover
every page you opened, and **Preview** shows all of them with your unsaved text.

**Save Version** keeps the text and layout changes to every page as one private, numbered version. Visitors
still see the live pages, and the version is there when you open the editor again. **Review & publish** then
lists every page and shared text that would change. Only **Publish** in that list makes them live, all of them
or none. Nothing is published if someone has saved one of the pages since. A change to a page's settings, such
as its address, is not part of a version. Open the menu with your Space’s name and choose **Editing tools**
to change those settings. Choose **Back to Space Canvas** to resume editing pages.

Changes that you have not saved yet stay in the browser tab. After a reload or a crash the editor offers to put
them back, unless the page or the code of the site has changed since. Signing out removes them.

**Share for review**, in the same menu, moves the unsaved changes to a review that anyone who can edit all of
its pages can preview and publish.

#### Edit with other people

With [collaborative editing](/docs/operations/admin#enable-experimental-collaborative-editing) on, people who
can edit a page see each other's text, selections and pointers on it as they work. Their faces are in the
toolbar and beside the page they have open. Choose one to go to that person or to follow them. Following ends
when you click, scroll or type. Undo takes back only your own changes.

- **Saving.** Everyone sees who saved the latest version. If the connection drops, you can keep typing.
  **Save Version** comes back once the others have your changes.
- **Publishing.** **Publish** makes the version you reviewed live. Changes made since then stay unsaved, and
  the review says that they are there.
- **Notes.** Select a block or some words and choose **Notes**. Only people who can edit the page see notes,
  their replies and mentions. If the block is removed, the note asks for a new location. Open notes do not
  stop you from publishing.

Pages written in React, and shared text, are edited by one person at a time. If someone saves such a page while
you have changes to it, the editor asks which one to keep. Notes work there too.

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
as `"./styles.css": "./src/styles.css"`. SpacePress links a block stylesheet on Markdown
pages that name the block and on pages where WordPress renders it. The editor
and pages with `<Live>` regions include all registered block styles because
new blocks can appear without a full page load.

If your site relied on a block stylesheet for shared layout styles, import
that stylesheet in the layout too. For example, the
[documentation package](/docs/integrations/docs-package) uses a layout
import to style the navigation even on pages with no blocks.

A package that calls `definePlugin()` can ship islands too. Each one is a
`browser` entry in `sp/_generated/plugins.lock.json`, named by its path in the
package and a hash of its code and everything it imports, stylesheets and
assets included: `spacepress-plugin-widget/src/Counter.tsx@sha256-…`. A new or
changed island shows up as a lock change to review, and
`spacepress build --frozen` refuses one the lock doesn't list.

An upgrade of SpacePress can change that hash too, because the hash covers the
stylesheets as built. This happens when a new version prints CSS differently, as
the one that added `composes` does. If `--frozen` or CI then stops with `F4201`,
run `spacepress build` without `--frozen`, review the change to
`sp/_generated/plugins.lock.json` and commit it.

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

Every field is optional. Define the site's public identity here once. On Spacefast,
these values also supply defaults for sign-in screens and shared links. Explicit
Spacefast overrides and private link restrictions still apply. Keep confidential
values out of `meta`, including on a private site. The project `name` identifies
the plugin and does not supply a public title.

| Key | What |
|---|---|
| `title`, `description` | A page's `metadata` overrides these defaults. A layout's `title.template` only wraps page titles. They override WordPress's Site Title and Tagline while the build is active. Omit a field to keep its WordPress setting. |
| `logo` | The site's mark for the WordPress logo, sign-in screen and host. |
| `favicon` | Without it, the first of `favicon.ico`, `favicon.svg`, `favicon.png`, `public/favicon.*`, `sp/app/favicon.ico`, `sp/app/icon.svg`, `sp/app/icon.png`. WordPress uses its saved Site Icon if the build supplies none. A page whose `metadata.links` declare an `icon` or `apple-touch-icon` prints only its own; WordPress's sign-in screen, wp-admin and pages without icon links still show the site icon. An `.ico` or `.svg` favicon is printed as the 32×32 browser icon only, never as a touch icon or tile image, which need a PNG. |
| `ogImage` | A file, an HTTPS URL or a route such as `/share/card` that returns an image on request. Without it, SpacePress looks for `opengraph-image.tsx`, then `opengraph-image.png`, `public/opengraph-image.png` or `public/og.png`. Without any of those, a site with a `title` gets a 1200×630 card the build draws in its style. |

WordPress serves an image in `public/` at its root-relative URL (`/favicon.svg`), except a path WordPress answers itself,
such as `/favicon.ico`, which is copied like any other file. Any other image file in the project
(`svg`, `png`, `jpg`, `jpeg`, `webp`, `avif`, `ico`, `gif`) is copied into the app plugin's assets,
named by a hash of its bytes. File paths must stay inside the project. External URLs must use `https://`.

For a different card per page, return `ogImage` from the page's `metadata`
function. A null or omitted image inherits the parent card. An explicit
`openGraph.image` in the same object takes priority.

```tsx
// sp/app/notes/[slug]/page.tsx
import type { PageProps } from "spacepress/app";

export const metadata = async ({ params }: PageProps<"notes/[slug]">) => ({
  title: `Note ${params.slug}`,
  ogImage: `/cards/${params.slug}.png`,
});
```

Serve the image at that URL from a file or a route. A custom build script can
use a browser such as Chromium to capture artwork and save it under
`public/cards/` before you build. The published site needs only the image.

To draw one card for the site, put `opengraph-image.tsx` at the project root.
The build draws it once with [Takumi](https://github.com/kane50613/takumi).
Its default export takes `meta` (`title`, `description`, `logo`) and `style`
(`colors.<role>`, `radius`, `fonts.<slot>`) as separate parameters. Use JSX
with inline styles and values available at build time.

### Render a social card per page

Place `opengraph-image.tsx` next to a page. Use `sp/app/opengraph-image.tsx`
for a default that applies across the site. Child pages inherit the nearest
template, and each card gets the matched page's metadata.

```tsx
// sp/app/opengraph-image.tsx
import type { ImageProps } from "spacepress/app";

export default function Card({ meta, style }: ImageProps) {
  return (
    <div style={{ width: "100%", height: "100%", padding: 80,
                  backgroundColor: style.colors.background, color: style.colors.foreground }}>
      <h1 style={{ fontSize: 76 }}>{meta.title}</h1>
    </div>
  );
}
```

At the app root, import `ImageProps` from `spacepress/app` or `./$types` and
use it as the parameter type to opt into per-page rendering. You can rename
the import and destructure the parameter. Without that type, the root file
keeps its original role as a build-time site card.

To customize the image for a route or subtree, add a closer template.

```tsx
// sp/app/notes/[slug]/opengraph-image.tsx
import type { ImageProps } from "spacepress/app";

export default function Card({ meta, params }: ImageProps<"notes/[slug]">) {
  return <div style={{ fontSize: 76 }}>{params.slug} · {meta.title}</div>;
}
```

For `/notes/first/`, both the Open Graph and Twitter tags now point to
`/__sp/og/notes/first/image`. An explicit page or layout image still wins.
Keeping managed cards under `/__sp/og/` avoids host rules that make image
files publicly cacheable for long periods.

The component receives the canonical `path`, route `params`, public `meta`,
style tokens and a read-only `db`. It runs as a signed-out visitor. Use inline
styles and import local PNG, SVG, JPEG or WebP assets for `img`. The renderer
makes no network requests. It returns a 1200×630 PNG.

SpacePress checks access before returning an image, including a cached one.
It tracks the page and card reads separately. Changes to tracked data, fonts,
or the compiled template invalidate the card. Calls with untracked inputs such
as `fetch` disable reuse unless the template exports `export const maxAge = 3600`
(seconds, up to a day). The image address stays stable. Clients can check the
`ETag` on a later request. Other sites may retain images they have downloaded.

On a cache miss, SpacePress calls the native Takumi renderer. A cache hit
serves the PNG without launching the renderer. Local development and static
export supply the renderer. Run `spacepress export --site-url https://example.com`
to write local social images alongside the HTML.

On your own WordPress host, set `SP_IMAGE_BINARY` to the absolute path of the
SpacePress CLI or the standalone `spacepress-image` executable. To build just
the renderer, run `cargo build --locked --release --no-default-features --features og --bin spacepress-image`.
Set `SP_IMAGE_CACHE_DIR` to a writable directory outside the web root if your
host has no private storage. A host can use `sp_image_allowed` to deny access
to either path.

### `style`

| Key | What |
|---|---|
| `appearance` | `"light"` (the default), `"dark"`, or `"system"`, which follows the visitor's setting. A `.dark` or `.light` class forces one. |
| `colors.light`, `colors.dark` | Any of the 19 roles: `background`, `foreground`, `card`, `cardForeground`, `popover`, `popoverForeground`, `primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `muted`, `mutedForeground`, `accent`, `accentForeground`, `destructive`, `destructiveForeground`, `border`, `input`, `ring`. Unset roles come from SpacePress's neutral base. A `#hex` background set without its foreground gets white or near-black text, whichever reaches WCAG AA (4.5:1). |
| `radius` | `none`, `sm`, `md`, `lg`, `xl`, `full`, or any length. |
| `fonts` | `sans`, `heading` (defaults to `sans`), `mono`, and optional `bundle` (local `.woff2`/`.ttf`/`.otf` files or WordPress.com font CDN family names bundled at build time for pages, WordPress, and Takumi cards). See [bundled fonts](#bundled-fonts). |
| `layout` | `contentWidth` and `wideWidth`. |
| `tokens` | More CSS variables, the same in both modes. |

`spacepress build` uses these settings in WordPress and in the stylesheets
it generates.

#### Bundled fonts

```ts
style: {
  fonts: {
    sans: "Inter, ui-sans-serif, system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
    bundle: [
      { family: "Inter", src: "./fonts/inter-var.woff2", weight: "100 900", preload: true },
      "JetBrains Mono",
    ],
  },
},
```

An entry is a family name from WordPress.com's font CDN (`"JetBrains Mono"`),
`{ family, weights?, style? }` for more weights from the CDN, or
`{ family, src, weight?, style?, unicodeRange? }` for a file in the project. For a
family split into subset files, give each file its `unicodeRange`, such as
`"U+0000-00FF, U+0131"` for Latin and `"U+0100-02AF, U+1E00-1EFF"` for
Latin Extended. A page then downloads a file only when its text needs it. The build
downloads CDN fonts once and serves every face from the app plugin with
`font-display: swap`. Pages never request another host. The bundle may hold up
to 24 MiB, with at most 4 MiB a file. A page downloads only the faces its text
uses.

- **No layout shift on swap.** For each bundled family that `sans`, `heading` or
  `mono` names, the build measures its
  regular face and adds a `'<Family> Fallback'` face: Arial, Times New Roman or
  Courier New (or their metric-compatible Liberation and Croscore fonts),
  resized with `size-adjust`, `ascent-override`, `descent-override` and
  `line-gap-override`. The generic family at the end of the stack picks which
  one (`serif`, `monospace`, else sans). The build places it right after the
  family in `sans`, `heading` and `mono`, so `--font-sans` reads
  `Inter, 'Inter Fallback', ui-sans-serif, …`. This is the same calculation
  as capsize, Next.js `next/font`, Nuxt Fonts and Astro. If a file can't be
  read, the build prints a hint and the family loads without a fallback.
- **`preload: true`** prints `<link rel="preload" as="font" crossorigin>` for
  that face on every app page. For a CDN family split into character subsets,
  only the Basic Latin subset is preloaded. A local entry is preloaded as you
  set it. Preload only the one or two faces
  that the first screen needs. With any `preload: true`, SpacePress stops
  guessing a font to preload. A page's font preloads in `links` still print.
- **Open Graph cards** load only the bundled faces, and fonts installed in the
  WordPress Font Library, of families a card names in `font-family` or `font`.
  Glyphs those fonts lack come from the renderer's built-in Inter, so name a
  symbol or script font in the card's stack if the card needs it. For a family
  split into character subsets, cards load the Basic Latin subset. The default
  card uses `sans` and `heading`.

- **CSS variables and Tailwind v4.** The site and the editor canvas get `--background`, `--primary`,
  `--radius`, `--font-sans`, `--font-heading`, `--font-mono` and the rest, with the dark variant.
  `sp/_generated/theme.css` maps them to Tailwind utilities (`bg-primary`, `text-muted-foreground`,
  `rounded-lg`, `font-heading`).
- **Host tokens.** `sp/_generated/theme-tokens.css` (also shipped as the app plugin's
  `sp/app/theme-tokens.css`) holds the same names with fixed values.

The `style` entry of `spacepress-manifest.json` lists the colors, fonts, radius and the sheet's path,
with `loginFonts` for the sign-in screen: a `https://fonts-api.wp.com/css2` stylesheet for each font
WordPress.com's font CDN serves, and each slot's stack. A font the CDN doesn't serve falls back to
the system stack there, so the sign-in screen never loads fonts from another host. The `meta` entry
lists the title, description and each image's `url`, `kind` (`asset`, `public` or `url`) and asset
file. Both settings are optional.

## Static export

Set `output: "static"` in `defineConfig()` to render every page as a signed-out
visitor. SpacePress lists the published items for a page that serves a
collection's permalink. On other dynamic pages, return one set of parameters
per URL from `staticParams()`.

```tsx
// sp/app/visits/[day]/page.tsx
import type { PageProps, StaticParams } from "./$types";

export function staticParams(): StaticParams {
  return [{ day: "saturday" }, { day: "sunday" }];
}

export default function Visit({ params }: PageProps) {
  return <h1>Visit on {params.day}</h1>;
}
```

```bash
npx spacepress export --site-url https://your-site.example
```

Deploy the contents of `sp/dist/static/` to your static host. Use `--base /guide`
for a site served under `/guide`. The public origin in `--site-url` lets the
exporter write canonical URLs and a sitemap.

By default, the exporter starts a temporary local WordPress with your project's
content. To export saved content from an existing WordPress site, sign in as an
editor or administrator and pass `--site https://your-wordpress.example`. The site
must run the same build as your checkout. The exporter checks same-site links
and reports destinations missing from the export.

Keep `output: "server"` for pages with a request-specific `search`, an access
rule on the page or layout, or HTTP handlers. You can still prebuild individual
public pages on WordPress with `export const prerender = true` and the same
rules for listing dynamic URLs.

If your self-hosted fonts allow subsetting, run `spacepress export --subset-fonts`. SpacePress reads the text WordPress rendered across the exported routes, including translated content and form labels. It emits a content-hashed WOFF2 face for those characters when that face is smaller. The browser can still fetch the original font for content added by a client component. When that content mixes characters from both faces, kerning and ligatures can differ at the boundary. Leave subsetting off for editable text that needs identical shaping after every change.

The exporter handles inline styles and directly linked stylesheets with a single local `url()` source per face. It preserves the face’s weight, style, and OpenType layout features. Fonts with restricted embedding rights and faces with an authored `unicode-range`, `local()`, multiple sources, or a remote URL keep their original CSS. Pages with a Content Security Policy and resources with integrity metadata keep their original references. Font processing runs inside the CLI.

## Page caching on WordPress

Run `spacepress check --json` and inspect `routePlan` for each route's cache class, shared cache window, declared query parameters, and dependencies. The plan includes the route's layouts and metadata.

| Cache class | Meaning |
|---|---|
| `immutable` | A fixed route with literal markup and no editable fields or runtime reads. |
| `anonymous-public` | A route with known data dependencies. |
| `request-private` | A route that uses viewer state or has an `access` rule. |
| `unknown` | The compiler could not establish the route's dependencies. |

WordPress can make a response private at runtime. Examples include signed-in requests, WooCommerce cart requests, and pages that set a cookie.

A public page or post made in WordPress is cached the same way at its permalink,
unless its layout is `request-private`. Saving it purges its URL. A block inside
it that lists other content can stay up to one cache window behind. If that content
has a `read` rule that returns a filter, a write to any of its records purges the page. Pages with a
password stay private, and so does a page whose plugin defines `DONOTCACHEPAGE`.

For a fixed route with no query string, the compiler's purge map can cover the reads that the render made. Other shareable pages record their reads by URL, including query variants. Committed writes purge affected URLs and their Markdown twins.

SpacePress renders editable TSX pages on request so saved changes can reach visitors immediately. With `output: "server"`, it also picks pages to prebuild by itself: those with a fixed path whose code gives every visitor the same output. The page can use components, props, constants and client components.

SpacePress doesn't pick a page when the page, a layout or anything they call:

- reads WordPress data, the visitor, the current time, a random value, an environment variable or an outside service
- shows a form that posts to a mutation, or text that the editor can change

If a page SpacePress picked still reads one of these while it is being saved, SpacePress doesn't store it and renders it on request. A shared cache can still keep that answer for its [usual time](#limit-how-long-a-page-is-shared). A plugin can print something that changes, such as a time in the page's head. SpacePress can't tell, so set `prerender = false` on such a page.

A `page.md` stays a WordPress page. Apps with a WooCommerce store, locale routing, or compiled WordPress hooks prebuild only the pages that ask for it. Dates and numbers formatted without a time zone or locale use the server's settings, so name both on a prebuilt page.

Set `export const prerender = false` to render a page on request. Set `export const prerender = true` to prebuild an eligible page explicitly.

On WordPress, Action Scheduler runs `sp_prebuild` in the background. When
a write invalidates a prebuilt page, WordPress renders it on request until
the replacement is ready.

### Limit how long a page is shared

SpacePress purges a cached page when the WordPress data it read changes. It can't see a change in an outside service. Export `revalidate` from a page that reads one, to say how many seconds shared caches may keep it:

```tsx
export const revalidate = 60;
```

The default is 300 seconds, which is also the longest. Use `0` to render the page for every visitor. A prebuilt page can't export it.

### Check a public response

Request the same URL twice without cookies. Replace the example URL with a
public page's final address. The second request sends the first response's
`ETag` back to the server.

```bash
url=https://your-site.example/notes/
curl -sS -D - -o /dev/null --etag-save page.etag "$url"
curl -sS -D - -o /dev/null --etag-compare page.etag "$url"
```

Look for `Cache-Control` and `ETag`. Eligible buffered HTML, prebuilt files and
cacheable `route.ts` responses support conditional requests. If the validator
still matches, expect `304 Not Modified` with no body. SpacePress marks that
response private so a shared cache cannot serve the empty body to other
visitors. `X-SpacePress-Prebuilt: 1` identifies a file served by the PHP
prebuilt-page handler.

For a public page, `max-age=0` tells the browser to revalidate and `s-maxage`
sets the shared cache lifetime in seconds. With the WP Cloud
`edge_cache_purge_uris` hook active, SpacePress also advertises
`stale-while-revalidate` for the shorter of that lifetime and 60 seconds.
Other hosts default to zero. For a positive shared lifetime, set
`SP_APP_STALE_WHILE_REVALIDATE` in `wp-config.php` or the server environment
to a number of seconds. Use `0` to turn it off.
