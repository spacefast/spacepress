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

`db.site.get()` checks the `site` global's `access.read` rule. If a page or
layout can't read it, SpacePress renders the 404 page. If that page also
fails a read check, SpacePress returns a plain 404. Keep settings a public
layout needs in a separate global with `read: "anyone"` and restrict updates.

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
import { query } from "spacepress";

export const noteTitles = query(
	{ access: "anyone" },
	async ({ db }, { cursor }: { cursor?: string }) => {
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

## Search

`list({ search })` and `count({ search })` on a kind, `?search=` on its API and core list routes, `GET /search` and core's `/wp/v2/search` match words at the start of a word in the kind's searchable fields. Results keep the list's own order.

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

`.searchable()` takes `f.text()`, `f.richText()`, `f.email()`, `f.url()` and `f.slug()` fields of a collection or table. It isn't valid on `f.select()`, numbers or other kinds, nor inside a group, repeater or blocks field, a global or a taxonomy.

Access still applies to every search. A reader matches only the rows their read rule returns and only the fields they may read. A word found only in a field hidden from the reader never matches. When a build changes a kind's searchable fields, a queued job rebuilds that kind's index.

## Declarative access rules

The roles in ascending order are `guest`, `subscriber`, `author`, `editor`, and
`admin`. Naming a role admits that role and every higher role.

For a new `table()` or custom `collection()`, anyone can read by default.
Creating, updating, and deleting records require an editor. The restore rule
inherits the delete rule. Only the system can purge records by default.
For native WordPress posts and pages, the user's WordPress capabilities
still apply.

Choose a rule for each operation you need to change.

- Use `"anyone"`, `"authenticated"`, `"system"`, a role name, or a boolean.
- Use `"self"` for a user's own record in `extend("users", ...)`. It applies to read, update, and delete.
- Return a boolean from a function to allow or deny an operation. A create rule decides on the incoming data and must return a boolean.
- Return a filter to restrict reads, updates, or deletes to matching rows. An attempt to update a row outside the filter returns `404`.

### Queries inside access rules

Access functions on collections, tables, globals, queries, mutations, routes and file buckets receive a read-only system `db`. Read rows with `db.<kind>.list()` or a global with `db.<global>.get()`. This read rule checks project membership without exposing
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
