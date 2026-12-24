---
uid: zr_79c58e3d26cdbacc20be
title: Schema & Storage
description: "Collections, SQL tables, WordPress built-in kinds, field builders, and migrations."
order: 1
status: published
publishedAt: 2026-11-21T09:04:00.000Z
---
A *kind* is a named set of records. Its export name becomes the property you
use on `db`. For example, `export const tasks = table(...)` gives you
`db.tasks` in server functions and pages.

## Choosing a storage kind

| Builder             | Storage                     | When to use                                                                                                    |
|---------------------|-----------------------------|----------------------------------------------------------------------------------------------------------------|
| `collection()`      | WordPress custom post type  | Editorial items needing Gutenberg, drafts, revisions, staged versions, comments, URL routing, or Markdown sync |
| `table()`           | Dedicated SQL table         | Relational app records, high-volume data, compound indexes (`.index()`), strict SQL migrations                 |
| `extend("posts" \| "pages", ...)` | Built-in WordPress `post` / `page` | Native WordPress posts or pages extended with typed meta fields, sync, and comments |
| `extend("users", ...)` | `wp_users` + `wp_usermeta`  | Typed user profiles without duplicating WordPress accounts                                                     |
| `taxonomy()`        | WordPress term tables       | Flat or hierarchical vocabularies attached via `on: [...]` or `f.terms()`                                      |

## Turn on WordPress posts

A new site has no blog until the app asks for one. Export `extend("posts")` from
`sp/schema.ts`, or read `db.posts` in a page or server function.

```ts
import { extend } from "spacepress";

export const posts = extend("posts");
```

This turns on the **Posts** screen, post URLs, categories, tags, the feed and the
sitemap. Until then those addresses answer 404 and any posts stay in the database.
WordPress's untouched "Hello world!" is never listed. To keep it, open it by ID in the
editor and save it once.

The same goes for `/users` in the REST API: declare `extend("users")` or read
`db.users`. Accounts, sign-in, `/me` and the Users screen work either way. `/menus`
answers where a theme or plugin registers a menu location. Put an app's own
navigation in `layout.tsx`.

A site that already had posts when you first deploy this version keeps them, and
an existing app keeps `/users` and `/menus`. SpacePress decides this once. Run
`spacepress doctor --site <url>` to see why posts are on or off, then add
`extend("posts")` to keep them explicitly.

## Link WordPress content to a SQL table

An editor can publish a guide with the WordPress block editor. Each reader
can have a separate bookmark for that guide. The guide needs a post type,
while a bookmark only needs a pair of IDs.

```ts
// sp/schema.ts
import { collection, f, table } from "spacepress";

export const guides = collection({
	title: f.text().max(120),
	content: f.richText(),
});

export const bookmarks = table({
	guide: f.ref(guides),
	userId: f.integer(),
}, {
	access: { read: "admin", create: "admin", update: "admin", delete: "admin" },
}).index(["guide", "userId"], { unique: true });
```

The unique index prevents duplicate bookmarks for the same reader and guide.
The table is private to admins. To let readers manage their own bookmarks,
check the signed-in user in a [mutation](/docs/core/actions-jobs-routes#server-functions)
and derive the user ID from that session.

## Permalinks and feeds

SpacePress can infer a collection's permalink from a page that looks up a
record by slug. To set the URL explicitly, including on a headless site, add
the collection's export name to `permalinks`. For the guides above, add
`slug: f.slug({ source: "title" }).optional()` to the fields and configure
the item URLs in your project.

```ts
// spacepress.config.ts
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "handbook",
  permalinks: { guides: "/guides/[slug]" },
});
```

Serve the item page at `/guides/[slug]` in your frontend. WordPress supplies
RSS at `/guides/feed/rss2/` and Atom at `/guides/feed/atom/`. Both show only
what signed-out readers can see. Pass `{ feed: { size: 20 } }` as the second
argument to `collection()` to include up to 20 items, or `{ feed: false }` to
exclude this custom collection from feeds. See [feeds](/docs/core/pages-and-islands#feeds)
for custom dates, descriptions and taxonomy subscriptions.

## Site settings

Use [`meta` in the project config](/docs/core/pages-and-islands#site-identity-and-style)
for the public site title, description and images. The `global()` builder is
deprecated. When migrating an existing settings record, copy only public
values to `meta`. Keep private or user-specific values in records with
[access rules](/docs/core/queries-and-access#declarative-access-rules).

## Field builders

Fields are required by default. Use `.optional()` for a nullable field or
`.default(value)` to supply a value when a writer omits the field.

- **Scalars:** `f.text({ multiline? })`, `f.integer()`, `f.number()`, `f.boolean()`, `f.date()`, `f.timestamp()`, `f.json<T>()`
- **Semantic:** `f.email()`, `f.url()`, `f.slug({ source })`, `f.richText()`, `f.select([...])` (`.many()` for multi-select)
- **Relations & Media:** `f.ref(kind)` (`.many()`, `.onDelete("cascade" | "restrict" | "setNull")`, `.reverse("name")`), `f.terms(taxonomy)`, `f.media({ accept })`, `f.file(bucket)`
- **Structured:** `f.group(fields)`, `f.repeater(fields)`, `f.blocks(layouts)`

Use `f.number()` for a finite number, including fractions. Store a calendar date in `f.date()` as `YYYY-MM-DD` and an instant in `f.timestamp()` as a UTC ISO string. In compiled handlers, `Date.now()` gives epoch milliseconds. Use `new Date().toISOString().slice(0, 10)` for today in UTC. For calendar arithmetic, use UTC methods such as `getUTCDate()` and `setUTCDate()`.

## Reuse fields and infer types

Define a plain object of field builders or columns once. Pass it to a table,
collection, group, repeater or
[server function](/docs/core/actions-jobs-routes#server-functions).

```ts
import { f, table, mutation, type InferSelectModel } from "spacepress";

const line = {
  description: f.text().min(1).max(200),
  quantity: f.integer().min(1).default(1),
};
export const orders = table({
  lines: f.repeater(line).min(1),
  fulfilled: f.boolean().default(false),
}, { access: { read: "editor", create: "editor" } });

type Order = InferSelectModel<typeof orders>;

export const placeOrder = mutation(
  { access: "editor", input: { lines: orders.lines } },
  async ({ db }, input) => await db.orders.create(input),
);
```

The caller controls only the lines. The order's fulfillment state stays under
server control. A column reference copies value constraints and defaults.
Indexes, storage names, relationships and permissions belong to the original kind.
Use `f.ref()` for a new relationship. Each list of relationships needs its own
`f.ref(kind).many()` or `f.terms(taxonomy)` declaration. To accept an array of
IDs in an action, use `f.json<number[]>()`.

Use `KindRow<"orders">` to refer to the registered row by name in a reusable
package. Use `InferInsertModel<typeof orders>` for a create operation and
`Pick<Order, "id" | "lines">` for selected columns. Use `f.json<T>()` for a
predefined JSON format such as a signed manifest. SpacePress handles serialization.

## Modifiers and safe renames

| Goal | Modifiers |
|---|---|
| Check a value | `.min(n)`, `.max(n)`, `.pattern(/.../)`, or `.validate((value, ctx) => ...)` |
| Require distinct values | `.unique()`. For a unique text field, also set `.max(n)` with a limit of 191 characters or fewer. |
| Supply a value | `.default(value)`, `.defaultNow()`, or `.onUpdate(fn)` |
| Configure the editor | `.ui({ label, help, placeholder, width })` and `.showIf({ ... })` |
| Include or exclude a field in [search](/docs/core/queries-and-access#search) | `.searchable()` or `.searchable(false)` |

For a SQL table, keep the existing column when you change a field name with
`.column("old_name")`. Use `.alias("oldName")` if callers still send the
previous field name. [See a rename example](/docs/reference/storage-migrations-revisions#schema-changes).

## Migrations

Run `npx spacepress check` to validate the schema without writing files.
Run `npx spacepress build` to generate the plugin and any new migrations.
Commit each new folder under `sp/_generated/migrations/`, including both
`ops.json` and `migration.sql`.

Adding a required column to an existing table needs a literal default for
existing rows. Removing a field retires the column and preserves its data.
The compiler rejects changes that narrow the SQL type and could lose data.

<Warning title="Keep applied migrations intact">
A site records the IDs it has applied. To change the schema again, edit the
TypeScript source and build a new migration.
</Warning>

## Soft deletes and revisions

By default, deleting a record hides it from ordinary reads.
`db.bookmarks.restore(id)` restores a deleted bookmark.
`db.bookmarks.revisions.restore(id, version)` restores an earlier version of
its fields. Both operations require a write context.

See [storage migrations and revisions](/docs/reference/storage-migrations-revisions)
for migration conflicts, restore permissions, retention, and revision history.
