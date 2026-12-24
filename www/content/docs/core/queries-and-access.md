---
uid: zr_863af58e96e756fc5907
title: Queries & Access Control
description: Visitor-scoped and system database handles, filtering operators, and declarative access rules.
order: 2
status: published
publishedAt: 2026-11-21T09:05:00.000Z
---
## Which records a query can read

Pages, layouts and metadata receive a read-only `db` in their props. Queries and mutations receive `db` in their first handler argument. These handles apply the current visitor's access rules, draft visibility, and field masks.

```ts
import { query } from "spacepress";

export const recentNotes = query({ access: "anyone" }, async ({ db }) => {
  return await db.notes.list({ orderBy: { publishedAt: "desc" }, limit: 20 });
});
```

A server component or helper without a context can import `{ db }` from
`"spacepress/server"`. The imported handle applies the same visitor rules.

If a page or layout fails a read access check, SpacePress renders the 404
page. If that page also fails a read check, SpacePress returns a plain 404.
Keep public site identity in [`meta`](/docs/core/pages-and-islands#site-identity-and-style)
so the layout can render it without reading a restricted record.

<Warning title="System reads bypass access rules">
`db.system` bypasses visitor permissions. Check who can call the function
before you use it, and return only fields the caller may see. Jobs and
access rules already receive a system handle.
</Warning>

## Read one record or a page of results

| Method | Result |
|---|---|
| `db.notes.get(id)` | One record or `null`. You can also pass a filter such as `{ slug }`. |
| `db.notes.list({ limit, offset })` | An array of rows. |
| `db.notes.count({ where })` | The number of matching rows. |
| `db.notes.paginate({ limit, cursor })` | An object with `rows` and a cursor for the next page. The default limit is 20 and the maximum is 100. |

Select the columns a list displays. Pass the cursor from one response to
the next request, keeping the filters and sort order the same. A `null`
cursor means the list has ended.

```ts
import { f, query } from "spacepress";

export const noteTitles = query(
	{ access: "anyone", input: { cursor: f.text().optional() } },
	async ({ db }, { cursor }) => {
		return await db.notes.paginate({
			columns: { id: true, title: true },
			orderBy: { publishedAt: "desc" },
			limit: 10,
			cursor: cursor ?? null,
		});
	},
);
```

For example, the first request can omit `cursor`. To start over after changing
the filters, omit it again.

### Page a changing feed by ID

Use `keyset: "desc"` for highest IDs first or `"asc"` for lowest IDs first.
The server reads past the last returned ID. Publishing a new item at the top
or deleting an item from the previous page won't shift the next page.

```ts
const first = await db.notes.paginate({ keyset: "desc", limit: 10 });
if (first.cursor !== null) {
  const older = await db.notes.paginate({
    keyset: "desc",
    limit: 10,
    cursor: first.cursor,
  });
}
```

The cursor is the last returned ID as a decimal string, including zero or
negative IDs if your table uses them. Pass it back unchanged, keeping
the same direction and filters. You can omit `id` from `columns`. The kind
must have a readable integer `id` primary key. Each request applies current
permissions and filters, so newly eligible rows beyond the boundary can appear.

For other sorts such as publication date, use `orderBy` without `keyset`.
Those cursors track offsets. Start a new page sequence when changing modes.

## Filtering with `where`

A bare scalar tests equality. For example, `where: { published: true, score: { gte: 3, lt: 5 } }` requires all three conditions. Use `AND` and `OR` with arrays of filters and `NOT` with one filter.

| Field or comparison | Operators |
|---|---|
| Scalar equality and ordering | `eq`, `ne`, `gt`, `gte`, `lt`, `lte` |
| Membership in an array of scalar values | `in`, `notIn` |
| String patterns | `like`, `notLike`, `ilike`, `notIlike`. The latter two ignore case. Use `%` for any sequence, as in `{ title: { ilike: "ship%" } }`. |
| Null checks | `isNull: true`, `isNotNull: true` |
| List fields | `has` for one item, `eq: []` for an empty list |
| JSON fields | `eq` and `ne` compare the whole value. For a post-backed group, repeater or blocks field, filter on a scalar field instead. |

## Load related records

By default, a reference holds an ID. Use `with` to replace it with a related
row. For example, an admin viewing the [bookmarks table](/docs/core/schema-and-storage#link-wordpress-content-to-a-sql-table)
can request just the title of each guide.

```ts
const bookmarks = await db.bookmarks.list({
  columns: { id: true },
  with: { guide: { columns: { title: true } } },
  limit: 20,
});
return bookmarks.map((bookmark) => ({
  id: bookmark.id,
  title: bookmark.guide?.title ?? "Unavailable guide",
}));
```

- A top-level `where` filters bookmarks. A `where` inside `with.guide` filters the attached guide and keeps the bookmark. A missing or hidden guide can be `null` even when its ID is required.
- A to-many relation returns an array. Nest `where`, `orderBy` and `limit` under that relation to select a separate list for each parent. Use another `with` there to load the next level.
- `with: { cover: true }` loads a media field. For a [file bucket](/docs/core/actions-jobs-routes#private-files), a caller without read permission gets the file ID instead of the file object. Check for an object before reading its URL.

The compiler can narrow server reads automatically when it can follow which
fields a page, handler or helper uses. If you return an entire row, the
caller can see every readable field on it. Use explicit `columns` to keep
an API response small and stable as the schema grows. Access rules still
decide which fields each visitor may read.

## Search

`list({ search })` and `count({ search })` on a kind, `?search=` on its API and core list routes, `GET /search` and core's `/wp/v2/search` match words at the start of a word in the kind's searchable fields. Results keep the list's own order. In SpacePress's own lists, and wherever a request names a SpacePress `orderBy`, records that sort alike come in the order of their primary key, so pages don't repeat or skip a match. WordPress's routes keep WordPress's order otherwise.

By default the searchable fields are the title, the content and every `f.text()` or `f.richText()` field. Mark fields with `.searchable()` to choose them yourself. Once any field of a kind is marked, only the title, the content and the marked fields are searched. `.searchable(false)` removes a field, including the title or content:

```ts
import { collection, f } from "spacepress";

export const recipes = collection({
  title: f.text(),
  method: f.richText().searchable(),
  chef: f.email().searchable(),
  // Not searched: other fields are marked, and this one isn't.
  supplierCode: f.text().optional(),
  // Never searched, whatever else is marked.
  internalName: f.text().optional().searchable(false),
});
```

`.searchable()` takes `f.text()`, `f.richText()`, `f.email()`, `f.url()` and `f.slug()` fields of a collection or table. It isn't valid on `f.select()`, numbers or other kinds, nor inside a group, repeater or blocks field or a taxonomy.

Access still applies to every search. A reader matches only the rows their read rule returns and only the fields they may read. A word found only in a field hidden from the reader never matches. When a build changes a kind's searchable fields, a queued job rebuilds that kind's index.

## Declarative access rules

The roles in ascending order are `guest`, `subscriber`, `author`, `editor`, and
`admin`. Naming a role admits that role and every higher role.

For a new `table()` or custom `collection()`, anyone can read by default.
Creating, updating, and deleting records require an editor. The restore rule
inherits the delete rule. Only the system can purge records by default.
For native WordPress posts and pages, the user's WordPress capabilities
for that post type still apply to creating, changing and deleting them,
also through SpacePress's API and in actions. To restore one from the trash or
delete it for good, the user needs to be allowed to delete it. A restore brings
back the status the record had, so for any status other than draft or pending
they also need to be allowed to publish. WordPress's own trash screen brings a
record back as a draft.

Choose a rule for each operation you need to change.

- Use `"anyone"`, `"authenticated"`, `"system"`, a role name, or a boolean.
- Use `"self"` for a user's own record in `extend("users", ...)`. It applies to read, update, and delete.
- Return a boolean from a function to allow or deny an operation. A create rule decides on the incoming data and must return a boolean.
- Return a filter to restrict reads, updates, or deletes to matching rows. An attempt to update a row outside the filter returns `404`.

### WordPress's own lists

The `read` rule of a collection, and of WordPress's own posts and pages, also covers the lists WordPress makes while it renders a page for a visitor:

- blocks such as Latest Posts, Query Loop, Page List, Breadcrumbs and Latest Comments
- archives, search results, sticky posts and previous and next links
- `WP_Query`, `get_posts()`, `get_pages()`, `get_comments()` and `wp_get_archives()` in a theme or plugin
- embeds of a post from the same site, a post's `/embed/` page and its oEmbed answer
- WordPress's REST API, including search, comments, media and the terms of a post

Each visitor sees the records the rule lets them read, and counts and page numbers match. Feeds, `/llms.txt` and Markdown copies always show what a signed-out visitor may read. A post with a password stays in the list if the rule allows it, as WordPress lists it.

If a plugin answers a list itself, such as an external search service, its own total and page count aren't used, because they would count hidden records. SpacePress asks the plugin for its first matches and lists and counts only the ones the visitor may read. It stops at 100 of those, or at the page size if that is larger, and after ten more requests to the plugin on top of its first answer. A long result can therefore end early and show a lower total than the service has.

- A plugin that answers a query only once is taken at its first answer: the readable records on that page are listed, and the total counts no later page.
- A plugin that reads the page number from the address instead of from the query can give a visitor under a rule fewer pages.

This doesn't make such a search safe for secret words. From how long an answer takes, or from the total of a search with around 100 matches, a visitor can sometimes still tell that a hidden record contains a word. Filter by the rule in the service itself if hidden text has to stay secret, or if visitors need every match.

Where WordPress answers for a post or page, a hidden record gets the answer of one that doesn't exist: at its own address and ID, for its comments and comment form, for trackbacks, and on the attachment page of a file attached to it. An `sp/app/` route of your own, such as `/notes/[slug]`, answers 404 for both, but their cache headers differ, because only a missing record's 404 may be shared for a short time. The user who uploaded a file can still open its attachment page. On a site where a rule can hide posts, pages or a collection's records, shared caches don't keep the 404 of an address WordPress has nothing at. WordPress's lists of authors leave out an author when the visitor can't read any of their records. Scheduled jobs, WP-CLI and a plugin's own REST routes still count all of them.

A page below a hidden parent page is left out of `get_pages()` lists too, because WordPress builds those from the top page down.

When the rule is a function, archives and other pages your theme renders stay out of shared caches. Pages in `sp/app/` and WordPress pages inside its layout can still be shared, and a write to a record the rule looks at purges them.

This filter doesn't apply in wp-admin, scheduled jobs, WP-CLI, or plugin code that runs before WordPress has parsed the request. wp-admin's post lists, SpacePress's API and WordPress's REST routes check the rule themselves.

Other parts of wp-admin don't check it. Users who can sign in to wp-admin and write posts can see the title and address of a hidden record on the dashboard, in the classic editor's link dialog and in "Find Posts". Authors can also see its files in the media library, and over XML-RPC if the site has it on.

A `read` rule takes no other permission away. Deleting a post or page for good, with `force=true` in REST or from the trash in wp-admin, needs a `purge` rule such as `purge: "editor"`, because only the system can purge by default. Moving one to the trash doesn't.

Once pages or one of their fields has a `read` rule, `/wp/v2/pages` answers as `/wp/v2/posts` does. A page the reader may not read is not found, and so is a page with a password unless the request has it. Fields with their own `read` rule are left out. Without a rule, WordPress's own answers don't change.

These can also show that a hidden record exists, or name it:

- SQL that a plugin writes itself, and code that loads one post by its ID with `get_post()`
- a classic menu item that links to the record, which shows its title on the page
- the address of a page below a hidden page, which contains the hidden page's slug
- the file of an attachment, for whoever has its address
- the days marked in the Calendar block
- post counts, such as those of a category or tag
- the comments feed of a hidden page, which has a link in it where that of a missing page has none

WordPress's search route, `/wp/v2/search`, also finds posts by the searchable fields your app added, when the app sets their address with `permalinks`. A search that excludes a word, such as `tea -green`, looks only in the title, content and excerpt. If a plugin answers that search itself, only the plugin's own matches are listed.

WooCommerce lists its products itself. A `read` rule on `products` doesn't change the shop's own lists.

### Queries inside access rules

Access functions on collections, tables, queries, mutations, routes and file buckets receive a read-only system `db`. Read rows with `db.<kind>.list()`. This read rule checks project membership without exposing
the membership table. The other rules still control writes.

```ts
import { f, table } from "spacepress";

export const projects = table({ name: f.text() }, {
  access: { read: "authenticated", create: "editor", update: "editor", delete: "editor" },
});

export const members = table({
  userId: f.integer(),
  project: f.ref(projects).onDelete("cascade"),
  role: f.select(["viewer", "editor"]),
}, { access: { read: "admin", create: "admin", update: "admin", delete: "admin" } });

export const tasks = table({
  title: f.text(),
  project: f.ref(projects).onDelete("cascade"),
}, {
  access: {
    async read({ user, db }) {
      if (!user) return false;
      const rows = await db.members.list({ where: { userId: user.id } });
      return { project: { in: rows.map((row) => row.project) } };
    },
    create: "editor",
    update: "editor",
    delete: "editor",
  },
});
```

- SpacePress caches rules evaluated without row `data` for the current request. A database write or rollback clears that cache.
- Writes, visitor-scoped `db` reads (imported from `"spacepress/server"`), `fetch`, mail, jobs, `once`, connectors, Abilities and WordPress functions are refused in access rules.
- Field rules (`.access()` on a column) stay synchronous and can't query, so they never run one query per row.

### Field masks

`.access({ read, create, update })` on a column strips the field from answers, or refuses writes to it, for callers the rule doesn't admit. It applies on REST, pages, Abilities and client queries alike.
