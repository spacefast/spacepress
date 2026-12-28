---
uid: zr_c0f65a9c5941e13d8ec8
title: Storage migrations and revisions
description: Review schema changes, resolve conflicting migrations, and recover deleted or edited records.
order: 3
status: published
publishedAt: 2026-12-12T12:36:00.000Z
---
A migration changes the database schema. A revision records a change to one row.
To recover an earlier version of a record, use [revision history](#revision-history).
To undo a schema change, edit the [schema](/docs/core/schema-and-storage) and build a new migration.

## Migration files

`spacepress build` compares the current schema with the operations in
`sp/_generated/migrations/`. Commit each new directory with the source change that produced it.

```text
sp/_generated/migrations/
	20261121180000_7k9m2x_init/
		ops.json
		migration.sql
```

The directory name is the migration ID. It contains a UTC timestamp, a hash of
the operations, and a description. The compiler reads each `ops.json` in ID order
to reconstruct the previous schema. The runtime applies the SQL in
`migration.sql`, replacing `{prefix}` with the site's WordPress table prefix.

Keep the directories from both branches when you merge. Run `spacepress check`
afterward. If two migrations assign incompatible types to the same column, the
compiler reports the conflicting IDs. Review the two source changes together.
Never rewrite a migration that a site has already applied.

In the tables it creates, SpacePress also indexes the fields that reference
another record. It stops when the table has 48 indexes beside its primary key,
because the database allows 64 in all, and it leaves out an index whose name is
taken. A newer compiler can therefore add an index migration to an
app whose schema you didn't change. Commit it like any other migration. It keeps
the existing data. A site with `SP_DISABLE_AUTO_MIGRATE` answers SpacePress
requests with 503 until you run `wp spacepress migrate`.

## Schema changes

| Change | Result |
|---|---|
| Add a table | SpacePress creates `{prefix}sp_<name>` unless the table uses another storage name. |
| Add a required column to an existing table | Supply a literal default for existing rows. If no single value fits, add an optional field first and backfill the data. |
| Widen a text column | The build accepts a change that preserves existing values. A shorter maximum that narrows the SQL type fails the build. |
| Remove a field | SpacePress retires the column. It can relax constraints and remove indexes so new writes can omit that field. Existing values stay in the database. |
| Remove a table | The migration retires the table. The new app no longer exposes it. |
| Rename an API field | Keep its SQL column with `.column()`. Use `.alias()` to accept the old name in requests. |

For example, a table once had a field named `title`. This schema exposes it as
`name`, keeps the existing `title` column, and accepts `title` in writes and filters.

```ts
// sp/schema.ts
import { f, table } from "spacepress";

export const projects = table({
	name: f.text().column("title").alias("title"),
});
```

To rename the TypeScript export for a table, set `storageName` to its original
storage name. For example, `storageName: "projects"` keeps `{prefix}sp_projects`.
An alias on a field does not preserve the old table's API route.

## How a site applies migrations

The site records applied IDs per app in `{prefix}sp__migrations`. It applies
missing IDs in order, even when a merged branch introduces an ID older than
one the site already ran. Each completed schema migration records the SHA-256
hash of its SQL before prefix substitution.

MySQL commits schema statements individually. SpacePress records each successful
step as `<id>:<n>` so a retry can skip it. A process can stop between a database
commit and the progress record. On retry, SpacePress checks the database object
against the statement. An exact match lets the migration continue. A different
or unverifiable definition requires an operator to inspect the database.

Ordinary schema migrations reject operations such as `DROP TABLE`, `DROP COLUMN`,
and `TRUNCATE`. Permanent schema cleanup requires the separate
`spacepress/danger` migration provider and an explicit CLI operation. The site
records the operator, reason, and affected row count in the migration history.

## Soft deletes and restores

By default, `table()` and `collection()` keep deleted records. A SQL row gets a
deletion timestamp. A WordPress post moves to Trash. A normal list excludes
both. Use `deleted: "only"` to list deleted records or `deleted: "include"` for
both sets. These reads require permission to restore or delete the records.

| Call | Effect |
|---|---|
| `db.projects.delete(id)` | Marks the row deleted. Children linked with `.onDelete("cascade")` share its deletion group. |
| `db.projects.restore(id)` | Restores the row and children in that deletion group. Children deleted separately stay deleted. |
| `db.projects.purge(id)` | Permanently removes a record. The default rule permits only the system. |

For a soft-deletable SQL table, unique indexes on user fields include the
internal `_live` column. A deleted row releases its unique values. If an active
row takes one of them, a restore can fail with `409 unique_violation`. Resolve
the conflict before retrying. The sync identifier `uid` remains unique across
active and deleted records.

<Warning title="Check retention before relying on recovery">
With `softDelete: false`, a delete permanently removes the record. A configured
`retention` policy can also remove deleted records or older revisions.
SpacePress keeps them indefinitely by default.
</Warning>

## Revision history

Revisions are enabled by default for collections and tables. Each revision
records the operation, timestamp, user when available, and schema migration.
Use the revision list for that record to choose the versions to compare.

| Call | Result |
|---|---|
| `db.projects.revisions.list(id)` | Revision summaries, including the operation and changed fields. |
| `db.projects.revisions.get(id, version)` | A snapshot of the row at that revision. |
| `db.projects.revisions.diff(id, from, to)` | Changed fields and their old and new values. |
| `db.projects.revisions.restore(id, version)` | Writes an earlier version of the row back as a new revision. |

A read-only [query](/docs/core/actions-jobs-routes#server-functions) can list,
read, or compare versions. A restore needs a write context such as a mutation.
Use `db.projects.restore(id)` to return a deleted row to its active state.
