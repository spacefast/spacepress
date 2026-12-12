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

<CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc", slug: "asc" }} with={{ tags: true }} perPage={50}>
  {(change) => <article id={change.slug}>{change.title}</article>}
</CollectionLoop>
```

| Prop | Meaning |
| --- | --- |
| `kind` | A `collection()` (or `extend("posts")`) with a permalink, by its export name, as a literal. |
| `orderBy` | `db.<kind>.list()`'s `orderBy`: one object, keys sorting in the order written. |
| `where` | `db.<kind>.list()`'s `where`, checked against the schema. |
| `with` | Load related rows under the visitor's read rules, as in `list()`. |
| `empty` | Markup evaluated only when the visitor sees no items. It replaces the wrapper and preserves feed discovery. |
| `perPage` | Items per page, 20 by default and at most 100, paged by `?page=N`. `"all"` lists every item on one page. |
| `inherit` | On a page at a taxonomy's permalink, list only the term in the URL. Default `true`. |
| `className` | Added to the loop's wrapper. |
| child | One function, `(item, index, items) => markup`. `item` is the kind's row, typed from the schema. |

The compiler and the generated `LoopableKind` use the same test for eligibility. The database
query compiler checks `where`, `orderBy` and `with` and records dependencies on loaded relations.
With `with={{ tags: true }}`, both the item and the page array use `KindRow<"changes", { tags: true }>`.
This lets a component accept a loaded row without declaring its fields again.

An `orderBy` object keeps the order of its keys in JavaScript and compiled PHP. The changelog
chooses a slug to break ties and compares adjacent dates to group entries by day. Other sites
can choose their own order and headings. An array of sort keys remains a build error.

**Term archives use both the URL and `where`.** A page whose folders serve a taxonomy's permalink
(`sp/app/whats-new/tags/[slug]/page.tsx` for `permalinks: { tags: "/whats-new/tags/[slug]" }`)
already has a `kind` binding on its route. The loop reads the term from that binding and narrows
itself to it, so the tag page is the index page's loop with nothing added. `inherit={false}` lists
every item on such a page. An explicit `where` (`where={{ tags: { has: tag.id } }}`) costs nothing
extra, since it is the filter `list()` takes, and combines with the term by `AND`.

A page at a taxonomy's permalink that renders a loop is the app's 404 when the URL names no term
the visitor may read, whether the loop narrows by the term or not. `inherit` chooses the filter; it
does not decide whether the page exists.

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
read is never in the query, and a field they may not read is never in `item`.

Two things core would add on its own are taken out, because they would show what the read hid:

- A plugin's query hook can add posts to the loop's query, or change how many it asks for. The
  loop's query is its own: last on `query_loop_block_query_vars` it is replaced by the loop's
  posts, order and size, so nothing another hook set there is kept (`offset`, `showposts`,
  `post__not_in`). A last `the_posts` filter on that query then returns exactly the selected
  posts in their order: one a hook added is dropped, and one a hook's limit left out
  (`pre_get_posts` setting `showposts`) is read by its id. Core prints a wrapper for each
  selected post and for no other.
- `get_post_class()` reads a post's terms itself and adds a `<taxonomy>-<term>` class for each. An
  item's terms are fields with read rules, and a term has its own. Core adds no taxonomy classes to
  the `<li class="wp-block-post">` wrapper of a loop's item; the page's function shows the terms
  the visitor may read. Any other `post_class()` call, a theme's inside an item included, is its
  caller's and keeps its classes. Core's own call can't be told from another that asks for the
  same thing, so `get_post_class( 'wp-block-post', $id )` for a post of a loop being rendered gets
  no term classes either; for any other post it gets them.

A loop may be rendered inside another loop's item. Core ends every loop by setting its template
tags up for the main query's post; the outer item's are set up again for its own post. A loop that
is not inside another leaves them as core set them.

An item function that stops the render (`notFound()`, an error) is caught at the item, so core's
loop finishes and puts back the block context it set, and is thrown again once the loop is done.

Pushing the rule
into core's own query as SQL clauses (the REST controller's approach) was not used here: it would
need the ordering, the term filter, draft visibility and the `onRead` extension fallback
reimplemented for a second query shape, and the rows would still have to be read again for the
typed `item`.

Pagination is `<Pagination>`'s: `?page=N`, rendered by the same code, inside the loop's wrapper.
The count is the kind's own `count()` for the same filter and visitor. A route that renders a paged
loop declares `page` as one of its query parameters, so `/whats-new/?page=2` is shared and purged
like page one, whether the loop is written in the page or in a component the page renders.
`perPage="all"` renders no pagination and reads no page parameter. The page number is read from the
request's query string, the one the page's typed `search` reads, so a `<Live>` region's refresh of
`?page=2` renders page two.

The loop reads and bounds the page number as follows:

| Request | Page shown |
| --- | --- |
| The page declares `search.page` (`f.integer().default(2)`) | The value the page reads: the default when the parameter is absent, 2 for `?page=02`. |
| The page declares no `search.page` | `?page=N` parsed as a typed integer field parses it; anything else is page 1. |
| A page past the last one (`?page=9` of 2) | The last page, which is also the one `<Pagination>` marks current. |
| Below 1 | Page 1. |

The loop keeps its number inside the pages it has. A page that prints its own `search.page` prints
the value it read, so `?page=9` of 2 shows the loop's last page beside a page that says 9, and
`?page=0` shows page 1 beside a 0. A page that prints the number bounds it the same way, or leaves
it to the loop's links.

Page one's link drops `page`, so it has one address. On a page whose `search.page` defaults to
another page (`f.integer().default(2)`) the address without `page` is that page, so there the
links to page one say `?page=1`. The links are this page's address below WordPress's home URL, so
a site in a subdirectory (`/site`) links `/site/whats-new/?page=2`.

### 3. Caching and purges

The compiler records a `List` dependency on the kind for the route, the same one
`db.<kind>.list()` records. Nothing new was added to the purge path:

- a literal route (`/whats-new`) gets a fixed purge: any write to the kind purges it;
- a route with parameters (the tag page) is recorded in the read index as having listed the kind,
  and is purged from there, as are later pages (`/whats-new/?page=2`);
- `<CollectionLoop>` no longer makes a route's cache class unknown, unlike other components.

A kind's feed and a term's feed are recorded in the same read index as a page. Serving one records
its address (`/whats-new/feed/atom/`, `/whats-new/feed/?paged=2`) with the rows it read: the kind
as a listing, each taxonomy whose terms it printed, and for a term's feed the term's own row, which
titles the feed even when no item has the term. A write to an item, or to a term, purges every feed
address that was served and read it. A term renamed in wp-admin reports itself to the index the
same way (`edited_term`), so the feeds that print it as a `<category>` are purged too. `Purges.php`
still names a post's kind feed and term feeds directly, for a host that listens before any feed was
served.

A feed has one address. The spelling without the trailing slash (`/whats-new/feed`) redirects to
the one the permalink structure gives, so there is one copy to record and purge. Only an address
that answers is recorded: a 404 (`?paged=21`, a page past the feed's last) and a redirect add
nothing to the index. A site that serves no theme (`WP_USE_THEMES` off) never runs
`template_redirect`; its feeds are redirected, recorded and validated on `wp` instead.

A feed no purge is sure to reach is sent `private, no-store`, so no shared cache keeps it:

- an address the index can't record (an undeclared query parameter, more than 20 query variants);
- a feed core's own query fills, which reads nothing the index sees, unless its address is exactly
  the one a write's purge names. That is a category's, tag's or other term's feed and the site's
  posts feed, each at the address core links (`get_term_feed_link()`, `get_feed_link()`) with no
  query string, when that link is one the purge would announce (on this site's host: with an
  external front end core links a category's feed there, and it is private here). Every other
  spelling core also answers (`/category/news/rss2/`, `/category/news/feed/rss2/`,
  `?cat=1&feed=rss2`) is private, and so are a search's feed, a feed of several post types and a
  date or author archive's feed. A hierarchical taxonomy's feed lists the posts of a term's
  descendants, so a write to a post purges the feeds and archives of its terms' ancestors too, and
  a change of the category or tag base purges the site;
- every comments feed. A comment's write purges the pages of its item and no site-wide feed, so
  `/comments/feed/` in a shared cache would miss new comments until its window ran out. Purging
  the site's comments feed on each comment was not added: a busy thread would purge on every
  approval, and feed readers poll with the feed's own validator.

These hold with or without a purge listener. A kind's or a term's own feed on a site where no
host listens for purges is recorded nowhere and sent with WordPress's own headers, like a page
there: nothing is kept that a purge would have to reach.

A feed a plugin registered with `add_feed()` keeps the caching the plugin gives it.

### 4. Feeds

A feed is WordPress's own (`feed-rss2.php`, `feed-atom.php`), reached by rewrite rules SpacePress adds.

| Feed | Address |
| --- | --- |
| A kind with a permalink | Below the literal start of the pattern: `/whats-new/[slug]` gives `/whats-new/feed/`. |
| WordPress's posts | The same rule: `permalinks: { posts: "/blog/[slug]" }` gives `/blog/feed/`. `get_feed_link()` returns it, so core's head link points there. `/feed/` still answers; the app redirects it if it wants one address. |
| A term of a taxonomy with a permalink | `<term URL>/feed/`, the address `get_term_feed_link()` already returned. |

A pattern that starts with a placeholder (`/[year]/[slug]`) has no literal start, so that kind has
no feed of its own. When two kinds have the same literal start, the first one declared has the
feed. A route the app wrote at `<start>/feed`, or one segment below it, keeps that address and the
kind has no feed there. The other formats are `<feed>/atom/`, `<feed>/rdf/` and `<feed>/rss2/`.
Core's shorter `/atom/` form is not added, because below a kind's permalink it is an item's address.

**An item or term named `feed` keeps its address.** A published item whose slug is `feed` is the
page at `/notes/feed/`, and under a `[...path]` taxonomy permalink a child term named `feed` is the
page at `<parent>/feed/`. The feed is then at `<feed>/rss2/`. One check decides this for routing,
for the links to the feed (`get_feed_link()`, `get_term_feed_link()`, the head link, the feed's own
`<atom:link rel="self">`) and for purges, so a link never points at the HTML page. Links are
printed on every page, so the answer for items is kept in an autoloaded option (`sp_feed_items`)
that a write to an item named `feed` updates; a page render asks the database nothing for it
(`tests/read_budget.rs`). The option is stored with the feed addresses of the build that wrote it.
A build whose kinds have other feeds (a feed turned on, a permalink moved) looks again once.

A term keeps its complete path. When only the short feed address is taken, the parent
links the format explicitly.

| Address, with `runtime` > `feed` as terms | Answer |
| --- | --- |
| `/areas/runtime/feed/` | The child term's page. |
| `/areas/runtime/feed/rss2/` | The feed of `runtime`, the address `get_term_feed_link()` returns for it. |
| `/areas/runtime/feed/feed/` | The child term's feed, the address its page links. |
| `/areas/runtime/feed/feed/atom/` | The child term's feed as Atom. |

If `rss2` is also a term below `feed`, its page keeps `/areas/runtime/feed/rss2/`. The
parent's feed link becomes `/areas/runtime/?feed=rss2`. WordPress resolves the path first,
then applies the requested format to that term. The same rule covers Atom and RDF.
Creating, renaming or deleting a term at a feed address purges the ancestor's page and
the affected feed links.

A kind's own feed still reserves the explicit format address (`/notes/feed/rss2/`), even
for nested items.

**A feed is a signed-out visitor's document, whoever asks.** A feed request runs with no user and
no post-password cookie, as a sitemap request does, so an editor's cookie or an unlocked post
changes nothing. A kind's feed and a term's feed list the kind's own read for that visitor:
published items only, under the read rule and field read rules. A term feed lists the term's items
of every attached kind that has a permalink. A password-protected post is in no kind's feed.

Those feeds list exactly the items the read selected, in that order: a last `the_posts` filter on
the feed's query drops a post a plugin's query hook added and reads one a hook's limit left out,
as the loop's does.

A REST request is never a feed, whatever its query string says (`/wp-json/…?feed=rss2`): it keeps
its user and its headers. A feed a plugin registered with `add_feed()` is answered signed-out and
without the items a visitor may not read, like any feed, but keeps core's query and size, core's
validators, its own caching and the address core links it at (`get_feed_link( 'dailybrief' )` is
`/feed/dailybrief/`, not below the posts' permalink). Core serves a feed name with leading
underscores as the name without them (`?feed=_rss2` is `rss2`, `?feed=comments-_rss2` the comments
feed in `rss2`), so those are core's formats here too.

With an external front end (`frontend: "https://…"`) a term's page is on that site and its feed
stays on WordPress, which serves it: `get_term_feed_link()` is built from the term's path under
WordPress's own home URL, also when WordPress lives below a path (`/site`) the front end's
addresses don't have.

Core gives the `taxonomy_feed_link` filter a finished link and no term. Right before that, it asks
for the term's page link. SpacePress records the term ID by taxonomy and page URL after the
`term_link` filters already registered when it builds the URL. It strips the feed suffix from
core's link and asks the matching term for its page link again. If there is no candidate, or the
answer changed, core's feed link stands. This lets a plugin ask for other terms' links in between
and catches changes made after SpacePress recorded the link. Two terms given the same page URL
remain indistinguishable to the feed filter. The last one recorded wins.

A plugin can ask for the parent's feed while building a child's page link, even using that feed as
the child's link. Both calls must give it the same parent feed. For example, when a child is named
`feed`, the parent feed ends in `/feed/rss2/`. Returning core's `/feed/` on the second call would
send readers to the child's HTML page and could leave the child feed at `/feed/rss2/feed/`, a 404.
SpacePress keeps the last confirmed page URL for each term during the request. Checking a term
clears only that term's entry. A plugin can ask for an unrelated feed on `taxonomy_feed_link`
before the child's check without losing the parent's URL. Each check records the terms it sees
separately. A nested feed uses the local feed address only if the taxonomy,
term ID and page URL seen again match a confirmed result. A new or changed mapping keeps core's
link. An exception propagates, and the check ends in `finally`.

An ordinary match adds one `get_term_link()` call. A missing candidate or a feed requested during
a check adds none. When a filter asks for each term's parent feed up a chain of `n` terms, core
visits all `n` once and the checks visit chains of lengths 1 through `n`. That makes
`n + n(n + 1)/2` calls to the filter (27 for six terms). This counts filter calls only. Building
a hierarchical path also reads its ancestors, and default feeds check for a child named `feed`.

The same holds for the feeds core serves on its own, which these addresses don't cover: a search's
feed, a date or author archive's, a feed of several post types, and comments feeds. Each keeps
core's query, with every kind's read rule added to it as SQL, so an item a visitor may not read is
not listed and its comments are not in the site's comments feed. The items it does list are read as
the visitor, for the field rules below.

When the kind's title, content or excerpt field has a read rule the visitor does not pass, that
part of each item is empty in the feed: core prints those from the post itself, which would skip
the field's rule.

**A feed that does not exist is a 404, not an empty document:**

| Request | Answer |
| --- | --- |
| A kind with `feed: false`, at any address (`?post_type=sp_notes&feed=rss2` included) | 404 |
| A term a signed-out visitor may not read, or one that no kind with a feed has | 404, for an editor too |
| A page past the last one a feed reads (`?paged=21`, and `?paged=-21`, which core reads as 21) | 404 |
| A page past 20 that a plugin's query hook set after the request was read (on `pre_get_posts` before priority 20, where SpacePress reads it), in any feed of posts (a category's included) | 404, and nothing is read |
| A page past the feed's last one, in the request or set by a query hook | 404 |
| A term with no items, or a kind with none | 200, an empty feed |

**Validators.** Core answers a feed's `If-None-Match` and `If-Modified-Since` from the newest post
date of the post types registered `public`. A kind's post type is not `public`, and no post date
changes when a term is renamed, so core answered `304 Not Modified` to a feed that had changed.
Core's `ETag` and `Last-Modified` are removed from every feed in one of core's formats. The `ETag`
sent instead is a hash of the whole document: the feed is held until its template has finished, also
when a plugin flushes part of it early, and hashed once. A request that sends it back gets `304`,
as one of a list, as a weak validator, or as `*`. A `HEAD` is answered like a `GET`, with the
`ETag` and without the document. The document is whole when core's feed template has returned
(`wp_after_load_template`). A plugin that ends the buffer before that (`ob_end_flush()` in
`rss2_head`), or stops the request there (`exit`), leaves part of the document: that response is
sent as it is, with no `ETag` and never as a `304`. So is a feed a plugin renders with a template
of its own in place of core's. What a `shutdown` hook prints after core has closed its buffers is
after the document and not in the hash. The `ETag` changes exactly when the feed does, for any reason. The
cost is that a `304` still renders the feed, and that a feed is sent in one piece; a host's page
cache in front (purged as above) is what saves the render.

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

A link belongs to the document whose render asked for it. A render that fails or calls `notFound()`
links nothing, so the error page that replaces it has only its own links. A term's feed is linked
only when a signed-out visitor may read the term, and with the name they read: an editor's page for
an editors-only term links the kind's feed and no term feed.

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
| a paged loop on a page whose `search` declares `page` as text | ``` `search.page` is not a whole number, and this page's <CollectionLoop> reads `?page=N` as its page number ```, at the `page` field |

`feed.date` may name a timestamp every collection has without declaring it: `publishedAt`,
`createdAt` or `updatedAt`. A page may declare `page: f.integer().default(1)` itself and read the
same number the loop does. `kind` names a collection by its export; the name another collection
stores its rows under (`storageName`) never takes it.

## Costs

- A loop reads its page of rows and then WordPress reads the same posts by id. The second read is
  a primary-key lookup of at most 100 posts.
- `perPage="all"` reads the whole kind for the page. It is for lists that are one page by design
  (a changelog); the default is 20.
- Each page of a feed reads the pages before it (`?paged=3` reads three pages of items). Page 20 is
  the last; a later one is a 404.
- Every feed request, core's own included, runs as a signed-out visitor. A plugin that serves a
  private feed to a signed-in user through WordPress's feed query no longer sees that user.
- A conditional request for a feed renders the feed to compare its hash before answering `304`, and
  a `HEAD` renders it too. A feed is sent once its template has finished, not as it is printed.
- A search's feed, a feed of several post types, a date or author archive's feed, every comments
  feed and every spelling of a term's or the posts feed other than the one core links are never
  kept by a shared cache.
- `get_post_class( 'wp-block-post', $id )` called by a theme for a post of a loop being rendered
  gets no term classes, like core's own call.
- `/whats-new/feed` costs a redirect to `/whats-new/feed/`.
- A loop's `<li>` wrappers have no `<taxonomy>-<term>` classes. A theme that styles posts by term
  class on those wrappers styles them from the item function's own markup instead.
- A page with a loop is purged on any write to the kind. That is the existing rule for a page that
  lists a kind.
- The Site Editor does not show the loop as an editable block inside the app's page: the page is
  one `sp/page` block there, as before. What changed is the front end: core's loop and hooks run.
