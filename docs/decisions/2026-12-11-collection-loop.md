# `<CollectionLoop>` and the feeds of kinds with a permalink

- **Date:** 2026-12-11
- **Status:** Accepted

## Context

A page in `sp/app/` that lists a collection's items wrote the list by hand: `db.<kind>.list()`, a
paging loop, and, for a feed, a `route.ts` that printed RSS. WordPress already has both: the Query
Loop (`core/query` and `core/post-template`) and its feeds. A hand-written list is invisible to the
Site Editor and to plugins, and a hand-written feed repeats what `wp-includes/feed-rss2.php` does.

Measured on the runtime before this change, for a kind with `permalinks: { changes: "/whats-new/[slug]" }`
and a taxonomy at `/whats-new/tags/[slug]`:

- the kind's only feed was `/?post_type=sp_changes&feed=rss2`; its post type has no archive and no
  rewrite rule, so `get_post_type_archive_feed_link()` returns false;
- WordPress linked a term feed at `/whats-new/tags/cli/feed/`, which answered 404 because the
  taxonomy's rewrite rule had no feed form, and a write purged that dead address;
- feed items had no description (core prints the excerpt, and a kind without a body has none), no
  `<category>` for SpacePress taxonomy terms, the insert time as their date, and ten items per feed;
- WordPress's posts feed stayed at `/feed/` when the posts' permalink was `/blog/[slug]`.

## Decisions

### 1. The API

```tsx
import { CollectionLoop } from "spacepress/app";

<CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc" }} perPage={50}>
  {(change) => <article id={change.slug}>{change.title}</article>}
</CollectionLoop>
```

| Prop | Meaning |
| --- | --- |
| `kind` | A `collection()` (or `extend("posts")`) with a permalink, by its export name, as a literal. |
| `orderBy` | `db.<kind>.list()`'s `orderBy`: one object, keys sorting in the order written. |
| `where` | `db.<kind>.list()`'s `where`, checked against the schema. |
| `perPage` | Items per page, 20 by default and at most 100, paged by `?page=N`. `"all"` lists every item on one page. |
| `inherit` | On a page at a taxonomy's permalink, list only the term in the URL. Default `true`. |
| `className` | Added to the loop's wrapper. |
| child | One function, `(item, index, items) => markup`. `item` is the kind's row, typed from the schema. |

`orderBy` is the object form `list()` already takes, not an array of single-key objects. An object's
keys keep their order in JavaScript and in the compiled PHP array, so `{ date: "desc", position: "asc" }`
already means "by date, then by position". One form for both keeps the types and the compiler
check (`order_by`) shared. The array form is a build error that says so.

**Term archives use both the URL and `where`.** A page whose folders serve a taxonomy's permalink
(`sp/app/whats-new/tags/[slug]/page.tsx` for `permalinks: { tags: "/whats-new/tags/[slug]" }`)
already has a `kind` binding on its route. The loop reads the term from that binding and narrows
itself to it, so the tag page is the index page's loop with nothing added. A term that does not
exist is the app's 404. `inherit={false}` lists every item on such a page. An explicit `where`
(`where={{ tags: { has: tag.id } }}`) costs nothing extra, since it is the filter `list()` takes,
and combines with the term by `AND`.

The term narrows only a kind that has a `terms` field for that taxonomy. A loop over another kind
on the same page is not narrowed.

### 2. Rendering

The loop is rendered by `render_block()` on a `core/query` block that holds a `core/post-template`
block. The template holds one SpacePress block, `sp/collection-item`, whose render callback calls
the page's compiled function for the post WordPress's loop is on. So the markup is core's
(`<div class="wp-block-query …"><ul class="wp-block-post-template"><li class="wp-block-post post-N type-sp_changes …">`),
core runs the loop (`WP_Query`, `the_post()`, `post_class`, `render_block`), and the item markup is
the app's TSX with typed fields.

Which posts the loop holds is decided before core runs: the kind's own read, the same call
`db.<kind>.list()` makes for this visitor, returns the page of rows. That read applies the read
rule, draft visibility and field read rules. The loop's query is then exactly those ids, in that
order (`query_loop_block_query_vars` → `post__in`, `orderby: post__in`). A row the visitor may not
read is never in the query, and a field they may not read is never in `item`. Pushing the rule
into core's own query as SQL clauses (the REST controller's approach) was not used here: it would
need the ordering, the term filter, draft visibility and the `onRead` extension fallback
reimplemented for a second query shape, and the rows would still have to be read again for the
typed `item`.

Pagination is `<Pagination>`'s: `?page=N`, rendered by the same code, inside the loop's wrapper.
The count is the kind's own `count()` for the same filter and visitor. A route that renders a paged
loop declares `page` as one of its query parameters, so `/whats-new/?page=2` is shared and purged
like page one. `perPage="all"` renders no pagination and reads no page parameter.

### 3. Caching and purges

The compiler records a `List` dependency on the kind for the route, the same one
`db.<kind>.list()` records. Nothing new was added to the purge path:

- a literal route (`/whats-new`) gets a fixed purge: any write to the kind purges it;
- a route with parameters (the tag page) is recorded in the read index as having listed the kind,
  and is purged from there, as are later pages (`/whats-new/?page=2`);
- `<CollectionLoop>` no longer makes a route's cache class unknown, unlike other components.

`Purges.php` adds the kind's own feed to the addresses a post's write purges. The term feed it
already purged now exists.

### 4. Feeds

A feed is WordPress's own (`feed-rss2.php`, `feed-atom.php`), reached by rewrite rules SpacePress adds.

| Feed | Address |
| --- | --- |
| A kind with a permalink | Below the literal start of the pattern: `/whats-new/[slug]` gives `/whats-new/feed/`. |
| WordPress's posts | The same rule: `permalinks: { posts: "/blog/[slug]" }` gives `/blog/feed/`. `get_feed_link()` returns it, so core's head link points there. `/feed/` still answers; the app redirects it if it wants one address. |
| A term of a taxonomy with a permalink | `<term URL>/feed/`, the address `get_term_feed_link()` already returned. |

A pattern that starts with a placeholder (`/[year]/[slug]`) has no literal start, so that kind has
no feed of its own. When two kinds have the same literal start, the first one declared has the
feed. A route the app wrote at `<start>/feed` keeps that address, and so does a published item whose
slug is `feed` (`/notes/feed/` is then the item; the kind's feed is still at `/notes/feed/rss2/`).
The other formats are `<feed>/atom/`, `<feed>/rdf/` and `<feed>/rss2/`. Core's shorter `/atom/`
form is not added, because below a kind's permalink it is an item's address.

What a feed lists is the kind's read for a signed-out visitor, whoever asks: published items only,
under the kind's read rule and field read rules. A feed is one document at one address, so a
signed-in editor's cookie does not change it. A term feed lists the term's items of every attached
kind that has a permalink. When the kind's title, content or excerpt field has a read rule the
visitor does not pass, that part of each item is empty in the feed: core prints those from the post
itself, which would skip the field's rule.

**A kind names its feed's date, description and size with one option:**

```ts
export const changes = collection(
  { title: f.text(), date: f.date(), description: f.text({ multiline: true }).optional(), tags: f.terms(tags) },
  { feed: { date: "date", description: "description", size: 50 } },
);
```

| `feed` | Default | Effect |
| --- | --- | --- |
| `date` | when the item was published | A `date()` or `timestamp()` field. Items are ordered by it, newest first, and `<pubDate>` is it. A `date()` is that day at 00:00 UTC. |
| `description` | WordPress's excerpt | A `text()` field, printed as text. |
| `size` | WordPress's own setting (10) | How many items a feed holds, 1 to 100. |

`feed: false` turns a kind's feed off. An explicit option was chosen over "the first `f.date()`
field": a kind with two dates (shipped, announced) would get one silently, and renaming a field
would change a public feed. `extend("posts", { feed: { size } })` sizes WordPress's posts feed;
posts keep core's date and excerpt unless the option names fields.

Every item lists the terms of its kind's taxonomies as `<category>`, after core's own categories
and tags.

**Head links.** A page that renders a loop links that kind's feed (or the term's feed, when the
loop is narrowed to a term) with `<link rel="alternate" type="application/rss+xml">`. A page at a
kind's or a taxonomy's permalink links that kind's or term's feed whether it renders a loop or not.
WordPress's posts feed is linked by core on every page, as before, at its new address. A static
export links no feed.

### 5. Compiler errors

Each is reported at the prop, with the fix:

| Mistake | Message |
| --- | --- |
| `kind="nots"` | ``there is no kind `nots` to loop over`` (with a "did you mean") |
| a kind without a permalink | ``` `memos` has no permalink for the loop's items ``` and the `permalinks` line to add |
| a taxonomy or table | ``` `topics` isn't a collection: WordPress's loop lists posts ``` |
| `orderBy={{ dat: "desc" }}` | ``"notes" has no column `dat`` (with a "did you mean") |
| `orderBy={[…]}` | ``` `<CollectionLoop orderBy>` is one object, as `list()` takes it ``` |
| an unknown `where` field | ``"notes" has no column or relation `nope`` |
| no child, or markup for a child | ``` `<CollectionLoop>` needs a function that renders one item ``` |
| in a `"use client"` component | ``` `<CollectionLoop>` is for server components ``` |
| `feed: { date: "title" }` | ``` `feed.date` is a date() or timestamp() field, and `title` is not ``` |

## Costs

- A loop reads its page of rows and then WordPress reads the same posts by id. The second read is
  a primary-key lookup of at most 100 posts.
- `perPage="all"` reads the whole kind for the page. It is for lists that are one page by design
  (a changelog); the default is 20.
- Each page of a feed reads the pages before it (`?paged=3` reads three pages of items), capped at
  page 20.
- A page with a loop is purged on any write to the kind. That is the existing rule for a page that
  lists a kind.
- The Site Editor does not show the loop as an editable block inside the app's page: the page is
  one `sp/page` block there, as before. What changed is the front end: core's loop and hooks run.
