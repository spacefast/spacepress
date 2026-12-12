---
uid: zr_cafaa9320a72607c6f4f
title: Queries, Mutations, Jobs, Hooks & HTTP Routes
description: Server functions with query() and mutation(), Action Scheduler jobs, transactional hooks, custom routes, connectors, and file buckets.
order: 3
status: published
publishedAt: 2026-11-21T09:06:00.000Z
---
## Server functions

Use `query()` to read data and `mutation()` to write it. SpacePress checks
the input against the second parameter's type before calling the handler.
The first parameter supplies the context, including the visitor's `db`.

Put the exports in `sp/server.ts` or another `.ts` file under `sp/` outside
the reserved directories. In this shared task board, any signed-in member
can read, create and complete tasks. For private projects, [filter rows by
membership](/docs/core/queries-and-access#declarative-access-rules). Permission
to call a function alone doesn't grant access to rows.

```ts
// sp/server.ts
import { f, mutation, query, table } from "spacepress";

export const tasks = table({
	title: f.text().min(1),
	done: f.boolean().default(false),
	project: f.integer(),
}, {
	access: { read: "authenticated", create: "authenticated", update: "authenticated" },
});

export const openTasks = query({ access: "authenticated" }, async ({ db }, { limit }: { limit?: number }) => {
  return await db.tasks.list({ where: { done: false }, limit: limit ?? 20 });
});

export const completeTask = mutation({ access: "authenticated", idempotent: true }, async ({ db }, { id }: { id: number }) => {
  return await db.tasks.update(id, { done: true });
});
```

| Option | On | What it does |
|---|---|---|
| `access` | both | Who may call it. Default `"editor"`. A function rule can run read-only queries; see [access rules](/docs/core/queries-and-access#declarative-access-rules). |
| `rateLimit` | both | Calls per user (or per address when signed out), such as `"10/min"`. A mutation open to `"anyone"` defaults to `"30/min"`; `false` turns it off. |
| `agents` | both | Publish it as an Ability agents can discover. Default `true`. |
| `idempotent` | mutation | Enable retries with an `Idempotency-Key` header. |
| `destructive` | mutation | Mark the Ability as destructive so a client can ask for confirmation. |
| `signature` | mutation | Verify a signed webhook (`{ secret, header, scheme }`) instead of an access rule. |

The compiler rejects a query that writes data, including writes inside
functions it calls. A mutation runs in a database transaction. An uncaught
exception rolls back its writes, queued jobs, and queued mail.

### Call a server function

| Caller | Interface |
|---|---|
| A page | [Form bound to a mutation](/docs/core/pages-and-islands#forms-that-post-to-an-action) |
| A client component | `useMutation(api.completeTask)` with a generated `#sp/api` reference |
| A [typed client](/docs/integrations/astro-and-clients#how-calls-reach-wordpress) | The WordPress Ability named `<app>/complete-task` |
| An HTTP client | `POST /wp-json/spacepress/v1/actions/completeTask`. Queries also accept `GET`. |

### Retry a mutation

When you send an HTTP request to an idempotent mutation, choose an
`Idempotency-Key` for that operation. If the connection breaks, send the same
body and key as the same user. A completed request returns its recorded
result with the header `Idempotent-Replayed: true`. Reusing the key with a
different body returns `409 idempotency_mismatch`. Give each new operation
a fresh key.

## Node built-ins

Server handlers can import `node:buffer`, `node:crypto`, `node:events`, `node:path`, `node:querystring`, `node:string_decoder`, `node:util`, and `node:zlib`. The bare module names work too. Use `crypto.subtle` and `crypto.getRandomValues` for Web Crypto.

```ts
import { query } from "spacepress";
import { createHash } from "node:crypto";

export const checksum = query({}, (_ctx, { text }: { text: string }) => {
	return createHash("sha256").update(text).digest("hex") as string;
});
```

Use `isUtf8(bytes)` or `isAscii(bytes)` from `node:buffer` to validate an upload before decoding it. Both check the selected bytes of a Buffer or typed-array view, or the full contents of an ArrayBuffer.

Module results are checked JavaScript values. Use a scalar assertion such as `as string` to check a value in typed code. Encode bytes as hex or base64 before returning them from a handler.

For Bun-style binary operations, import `bytes` from `spacepress/server`. `bytes.xxHash32(input, seed?)` returns an unsigned 32-bit checksum and accepts an unsigned 32-bit integer seed. Use `bytes.deflateSync` and `bytes.inflateSync` for raw DEFLATE, or `bytes.gzipSync` and `bytes.gunzipSync` for gzip. They take a string, ArrayBuffer, or byte view and return a plain Uint8Array. Compression uses default settings, decompression reads one stream, and output is capped at 16 MiB. Use `node:zlib` for compression options and concatenated gzip members.

RSA-PSS and OAEP digests other than SHA-1 require PHP 8.5. The compatibility reference lists the supported operations, input limits, and differences from Node. [Tested compiler compatibility](/docs/reference/language-support#node-modules)

## Background jobs

Queue work that can wait until the transaction commits. For example, after
creating a task, ask a worker to generate a summary a minute later.
If the mutation rolls back, the job never runs.

```ts
import { job, mutation } from "spacepress";

export const summarize = job({ retries: 5 }, async ({ db }, { id }: { id: number }) => {
	const task = await db.tasks.get(id);
	if (!task) return;
	const res = await fetch(`https://api.example.com/summaries/${id}`, {
		method: "POST",
		headers: { "Idempotency-Key": `summary-${id}` },
		body: JSON.stringify({ title: task.title }),
	});
	if (!res.ok) throw new Error("Summary request failed");
});

export const addTask = mutation(
	{ access: "authenticated" },
	async ({ db }, { title, project }: { title: string; project: number }) => {
		const row = await db.tasks.create({ title, project });
		await summarize.enqueue({ id: row.id }, { delay: 60, key: `summary-${row.id}` });
		return row;
	},
);
```

- WordPress Action Scheduler runs the job when it becomes due and a worker is available. `delay` is in seconds.
- A queue `key` combines duplicates while they wait. A running job can still retry after a failure. The default is three retries. Set `retries` to an integer between 0 and 20.
- `once(key, fn)` reuses a saved result. A rollback also rolls back the receipt. For an external effect, use a service that accepts an idempotency key and reuse it across attempts.
- Set `every: "1h"` for a recurring job. The minimum interval is one minute. Use `cron("0 3 * * *", handler)` for a daily job at 03:00 UTC.
- A job's `fetch()` can take up to 60 seconds and read up to 16 MiB. Request handlers allow 10 seconds and 1 MiB.
- Jobs become WordPress Abilities only when you set `agents: true`.

## Transactional hooks & WordPress hooks

- Chain `.on({ beforeCreate, afterCreate, beforeUpdate, afterUpdate, beforeDelete, afterDelete, beforeRestore, afterRestore, beforePurge, afterPurge, onPublish })` onto a collection or table (`onPublish` applies to collections). Hooks run inside the write's transaction; a throw aborts the request and rolls it back.
- Declare typed WordPress core actions and filters with `wp.action(hook, (ctx, ...args) => ...)` and `wp.filter(hook, (ctx, value, ...args) => ...)` imported from `"spacepress/server/wp"` and exported from `sp/server.ts` (or any `sp/*.ts` module).

## Custom HTTP routes

Create `sp/app/<path>/route.ts` when you need to choose the URL, status,
headers, or response body. Export a handler for each supported method
(`GET`, `POST`, `PUT`, `PATCH`, or `DELETE`). Set `access` for an ordinary
route or `signature` for a signed webhook. This example serves
`GET /api/schedule` using an `events` collection with drafts enabled.

```ts
// sp/app/api/schedule/route.ts
import type { RouteCtx, RouteRequest, RouteResponse } from "spacepress/server";

export const access = "anyone";

export async function GET(request: RouteRequest, { db }: RouteCtx): Promise<RouteResponse> {
  const limit = Number(request.query.get("limit") ?? "10");
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return { status: 400, body: "Use a limit between 1 and 100." };
  }
  const rows = await db.events.list({ where: { status: "published" }, limit });
  return { status: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(rows) };
}
```

## Connectors

`connectors`, passed on the handler's `ctx`, calls a tool the host manages, such as a Space's Slack or GitHub connection. Credentials stay with the host; the app names a role and a tool.

- `await connectors.call(role, tool, args?)` calls it now and returns its answer.
- `await connectors.enqueue(role, tool, args?, { key?, delay? })` queues the call in the current transaction. It runs after commit, outside any transaction, and retries with backoff. A queued call runs at least once and may repeat.
- `await connectors.crm.deals.list(args?)` is the same call written as a path: the first name is the role and the rest, joined with dots, is the tool, so it compiles to `connectors.call("crm", "deals.list", args)`. `connectors.crm.deals.list.enqueue(args?, { key?, delay? })` queues it the same way.

A host can declare its roles and tools so the editor checks the arguments and types the answers. Put the declaration in a `.d.ts` file your `tsconfig.json` includes, such as `sp/_generated/connectors.d.ts`.

```ts
import "spacepress";

declare module "spacepress" {
  interface Register {
    connectors: {
      crm: { "deals.list": { input: { stage?: string }; output: { id: string }[] } };
      slack: { post_message: { input: { channel: string; text: string } } };
    };
  }
}
```

With no declaration, dot-path calls return `unknown`. With a declaration, use `connectors.call(role, tool, args?)` for roles and tools outside it. Use the explicit form for tools named `enqueue` or ending in `.enqueue`. A final `.enqueue` in a dot path queues the preceding tool.

The host answers through the `sp_connectors_call` filter; see the [Host Contract](/docs/reference/host-contract). Without a host that handles it, a call fails with `503`.

## Private files

Define a private upload bucket with `files({ accept, maxBytes, access })`. Files live on local disk or in S3-compatible storage (`uploads: { backend: "s3", ... }` in `defineConfig()`). The S3 endpoint, like a webhook URL, gets the same address policy as `fetch`: loopback, private and link-local addresses are refused and redirects are not followed; a site plugin can open one with `sp_fetch_allow_address`.

```ts
import { files } from "spacepress";

export const attachments = files({
  accept: ["application/pdf", "image/*"],
  maxBytes: 10_000_000,
  access: { create: "authenticated", read: "authenticated" },
});
```

- Islands upload with [`uploadFile(api.attachments, file)`](/docs/core/pages-and-islands#upload-a-file-from-an-island); external clients use `client.files.attachments.upload(file)`.
- Loading a `f.file(bucket)` column through `with` gives a signed URL that lasts 5 minutes.
- Hooks, queries, mutations, routes and jobs read files through `ctx.files`: `await files.attachments.get(id)` returns the metadata and a signed URL (or `null`), `await files.attachments.readText(id)` the UTF-8 text, and `await files.attachments.readBase64(id)` the bytes as base64, up to 16 MiB. Access rules can't read files.

## Reading CSV and decimal amounts

Import the helpers from `spacepress/server` and call them inside a server function. For example, a semicolon-delimited price list can use commas for decimal fractions.

```ts
import { query } from "spacepress";
import { parseCsv, parseMinorUnits, formatMinorUnits, HttpError } from "spacepress/server";
import type { MoneyFormat } from "spacepress/server";

const euros: MoneyFormat = { scale: 2, decimalSeparator: ",", groupSeparator: "." };

export const previewPrices = query({ access: "editor" }, async (_ctx, { text }: { text: string }) => {
  return parseCsv(text, ";").map((row) => {
    const [label, price] = row;
    if (row.length !== 2 || !label || price === undefined) {
      throw new HttpError(422, "invalid_input", "Each row needs a label and a price.");
    }
    const minor = parseMinorUnits(price, euros);
    return { label, minor, display: formatMinorUnits(minor, euros) };
  });
});
```

`parseCsv(text, delimiter)` returns all records as `string[][]`, including any header. Pass a one-byte delimiter such as a comma, semicolon, pipe or tab. A double quote, carriage return, line feed or NUL is invalid. The reader skips an initial UTF-8 BOM and accepts LF and CRLF record endings. Inside a double-quoted cell, delimiters and line endings are data. Write `""` for a literal quote. A backslash is ordinary data. Empty and trailing cells are empty strings. An empty document has zero records, and a blank record has one empty cell.

The input limit is 262,144 bytes (256 KiB), including the BOM. The result can contain up to 4,096 records and 65,536 cells in total. Exceeding any limit or using an invalid delimiter throws `HttpError` with status `422` and code `invalid_input`. The reader follows PHP's permissive `fgetcsv` quoting rules. In particular, an open quote can consume the rest of the document as one field. Validate column counts and required headers in the caller. As with other handler validation errors, an `HttpError` propagates out of the handler.

`parseMinorUnits(text, format)` accepts ASCII digits, an optional leading sign, and up to `scale` fractional digits. The integer part needs at least one digit. For example, `"-1.234,5"` with the format above gives `-123450`. Grouping is optional on input. When present, the first group has one through three digits and each later group has three. Currency symbols, exponents, and excess fractional digits cause `invalid_input`. Spaces are allowed only as configured group separators. Input is limited to 256 bytes.

`formatMinorUnits(minorUnits, format)` prints exactly `scale` fractional digits and inserts the configured grouping separator. With the same format, `-123450` gives `"-1.234,50"`. Set `scale` to an integer from 0 through 12. Use a period or comma for `decimalSeparator`. Set `groupSeparator` to an empty string to disable grouping, or use a distinct period, comma, straight or curly apostrophe (U+2019), space, nonbreaking space (U+00A0), or narrow nonbreaking space (U+202F).

Both money helpers throw `HttpError` with status `422` and code `invalid_input` for an invalid amount or format. Minor units must fit in the inclusive range from `-(2**53 - 1)` through `2**53 - 1`. Formatting also requires a whole number.
