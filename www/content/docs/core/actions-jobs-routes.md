---
uid: zr_cafaa9320a72607c6f4f
title: Queries, Mutations, Jobs, Hooks & HTTP Routes
description: Server functions with query() and mutation(), Action Scheduler jobs, transactional hooks, custom routes, connectors, and file buckets.
order: 3
status: published
publishedAt: 2026-11-21T09:06:00.000Z
---
## Server functions

Use `query()` to read data and `mutation()` to write it. SpacePress validates
the input before passing it to the handler as the second parameter.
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

const limits = { limit: f.integer().min(1).max(100).default(20) };

export const openTasks = query({ access: "authenticated", input: limits }, async ({ db }, { limit }) => {
  return await db.tasks.list({ where: { done: false }, limit });
});

export const completeTask = mutation(
  { access: "authenticated", idempotent: true, input: { id: tasks.id } },
  async ({ db }, { id }) => await db.tasks.update(id, { done: true }),
);
```

The same fields define validation, the generated client, OpenAPI and WordPress
Abilities exposed through MCP. Use a plain object like `limits` to share fields
across actions. Spread it into a larger input with `{ ...limits, id: tasks.id }`.

The caller may omit `limit`. The handler receives `20` when the caller omits it.
You can infer both types from the same object.

```ts
type OpenTasksInput = f.input<typeof limits>; // { limit?: number }
type OpenTasksArgs = f.infer<typeof limits>;  // { limit: number }
```

A missing top-level `.optional()` field stays absent. Inside groups and repeater
items, an omitted optional field becomes `null`. For an action with an existing
TypeScript contract you can omit `input` and annotate the second parameter,
such as `async (ctx, { id }: { id: number }) => ...`. Jobs use this annotation form.

Pick only values callers should provide. Reusing `tasks.id` requires an integer.
It does not check whether that row exists or grant permission to modify it.
Use the caller's `db` and set the action's own access rule. Access runs before
input validation. Check permissions that depend on the input inside the handler.

| Option | On | What it does |
|---|---|---|
| `input` | both | A map of field builders or column references. Omit it to use the handler annotation. |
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
import { f, query } from "spacepress";
import { createHash } from "node:crypto";

export const checksum = query({ input: { text: f.text() } }, (_ctx, { text }) => {
	return createHash("sha256").update(text).digest("hex") as string;
});
```

Use `isUtf8(bytes)` or `isAscii(bytes)` from `node:buffer` to validate an upload before decoding it. Both check the selected bytes of a Buffer or typed-array view, or the full contents of an ArrayBuffer.

Module results are checked JavaScript values. Use a scalar assertion such as `as string` to check a value in typed code. Encode bytes as hex or base64 before returning them from a handler.

For Bun-style binary operations, import `bytes` from `spacepress/server`. `bytes.xxHash32(input, seed?)` returns an unsigned 32-bit checksum and accepts an unsigned 32-bit integer seed. Use `bytes.deflateSync` and `bytes.inflateSync` for raw DEFLATE, or `bytes.gzipSync` and `bytes.gunzipSync` for gzip. They take a string, ArrayBuffer, or byte view and return a plain Uint8Array. Compression uses default settings, decompression reads one stream, and output is capped at 16 MiB. Use `node:zlib` for compression options and concatenated gzip members.

The compatibility reference lists the supported operations, input limits, and differences from Node. [Tested compiler compatibility](/docs/reference/language-support#node-modules)

## Background jobs

Queue work that can wait until the transaction commits. For example, after
creating a task, ask a worker to generate a summary a minute later.
If the mutation rolls back, the job never runs.

```ts
// sp/jobs.ts
import { job, mutation } from "spacepress";
import { tasks } from "./server";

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
	{ access: "authenticated", input: { title: tasks.title, project: tasks.project } },
	async ({ db }, { title, project }) => {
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
- Pass a value through `encodeURIComponent()` before you put it in a `fetch()` address. `fetch()` refuses an address string whose path has `.` or `..` between slashes, also when it is encoded. `new URL()` resolves those itself, so encode values before you pass them to it, and refuse a value that is only `.` or `..`.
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

### Verified downloads

A public GET handler can return an attachment from a public file bucket or a remote HTTPS URL. The request path must end in `/<sha256>/<filename>`. Supply a lowercase SHA-256, byte count and filename from a trusted record. Start the filename with an ASCII letter or digit. The remaining characters can be ASCII letters, digits, dots, underscores, plus signs or hyphens. The limit is 200 characters in total.

```ts
return { download: { filename, size, sha256, bucket: "assets", fileId } };
```

For remote downloads, supply `url` in place of `bucket` and `fileId`. For remote HTTPS and S3 downloads, the full file must fit within 256 MiB, even when requesting a range. Never forward an arbitrary request URL. SpacePress checks each redirect, verifies the bytes before sending headers and handles HEAD and conditional requests. The runtime controls content type, disposition and caching. Public anonymous downloads opt into immutable caching for a year. Use a separate URL for content that changes.

### Resume a verified download

Keep the strong `ETag` from the original response, including the quotes.
If you saved the first 1,024 bytes, send these headers on the next GET to
the same URL.

```http
Range: bytes=1024-
If-Range: "<sha256>"
```

Append the response only when the status is `206 Partial Content` and
`Content-Range` starts at the saved length. A different or weak ETag, a
malformed range or multiple ranges can return the entire file with `200`.
Replace the partial copy in that case. A `416` response includes the full
length in `Content-Range: bytes */<size>`. Check the local length and digest
before deciding whether to start again. Partial responses stay out of shared
caches. HEAD returns the full file's headers without a body.

## Connectors

`connectors`, passed on the handler's `ctx`, calls a tool the host manages, such as a Space's Slack or GitHub connection. Credentials stay with the host; the app names a role and a tool.

- `await connectors.call(role, tool, args?)` calls it now and returns its answer.
- `await connectors.enqueue(role, tool, args?, { key?, delay? })` queues the call in the current transaction. It runs after commit, outside any transaction, and retries with backoff. A queued call runs at least once and may repeat.
- `await connectors.crm.deals.list(args?)` is the same call written as a path: the first name is the role and the rest, joined with dots, is the tool, so it compiles to `connectors.call("crm", "deals.list", args)`. `connectors.crm.deals.list.enqueue(args?, { key?, delay? })` queues it the same way.

A host can declare its roles and tools so the editor checks the arguments and types the answers. Put the declaration in a `.d.ts` file your `tsconfig.json` includes, such as `sp/connectors.d.ts`.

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
- Loading an `f.file(bucket)` column through `with` gives authorized readers a signed URL that lasts five minutes. Other readers receive the ID.
- Your app’s pages and WordPress’s own pages and posts that show a signed URL are shared for at most one minute, and never at the WP Cloud edge. They are not prebuilt on WordPress, even with `prerender = true`. A feed that shows a signed URL is not shared.
- Hooks, queries, mutations, routes and jobs read files through `ctx.files`: `await files.attachments.get(id)` returns the metadata and a signed URL (or `null`), `await files.attachments.readText(id)` the UTF-8 text, and `await files.attachments.readBase64(id)` the bytes as base64, up to 16 MiB. Access rules can't read files.

<Warning title="Check permission before sharing a file">
`ctx.files` performs trusted server reads. Before returning a signed URL
or file contents, verify the caller can read that file. Anyone holding
the download URL can use it until it expires or the file is retired.
</Warning>

### Take a file in a mutation

Declare `f.upload(bucket)` in a mutation's `input`. The caller passes the `File`. The client uploads it to the bucket first, in parts that continue after a dropped connection, and the handler gets the stored file's ID.

```ts
import { f, files, mutation, table } from "spacepress";

export const scans = files({ accept: ["image/*", "application/pdf"], maxBytes: 50_000_000, access: { create: "authenticated", read: "owner" } });

export const reports = table({ title: f.text(), scan: f.file(scans).optional() }, { access: { create: "authenticated" } });

export const submitReport = mutation(
  { access: "authenticated", input: { title: f.text().min(3), scan: f.upload(scans).optional() } },
  async ({ db }, input) => await db.reports.create(input),
);
```

```ts
await client.actions.submitReport({ title: "Leak", scan: file });
```

- If the mutation fails after the upload, the file stays stored. Call it again with the same `File` object and nothing is uploaded twice. After a success the same `File` counts as a new one.
- The upload checks the bucket's rules and the mutation's `access` rule before it takes any bytes.
- The mutation receives a signed reference, never a bare file ID. Only the visitor who uploaded the file can use it, for that input of that mutation, for seven days. Anything else fails with `422` and the code `invalid_file_ref`.
- It works in groups and repeaters: `f.repeater({ photo: f.upload(photos) })`. A `query()`, a table and a signed mutation can't use it.
- To upload before the visitor sends the rest, name the input: `await client.files.scans.upload(file, { for: "submitReport.scan" })`. Pass the result, or its `ref`, as the input. For a custom client, send `file` and `for=submitReport.scan` to `POST /files/scans/attachment` with an `Idempotency-Key`. For [resumable uploads](#continue-an-interrupted-upload), start at `/files/scans/attachment/tus` with `for` in `Upload-Metadata`. Keep the attachment path for every part and retry. If an older site refuses it, wait for the update. An ordinary upload cannot guarantee an action reference.
- `f.file(bucket)` in an input still takes the ID of any file in the bucket. Check in the handler whose file it is.

A [form](/docs/core/pages-and-islands#send-a-file-with-a-form) and [`useMutation`](/docs/core/pages-and-islands#upload-a-file-from-an-island) use the same input and show the progress.

### Continue an interrupted upload

`client.files.attachments.upload(file)` and `client.media.upload(file)` continue after a dropped connection from the bytes the site already has, and store the file once. Options report progress, stop the upload, and name it so that it can continue later:

```ts
const uploadId = crypto.randomUUID(); // keep it with the file
const stop = new AbortController();

const saved = await client.files.attachments.upload(file, {
  uploadId,
  signal: stop.signal,
  onProgress: ({ loaded, total }) => showProgress(loaded / total),
});
```

Call it again with the same `uploadId` and file to continue, also after a page reload. Over plain HTTP a new call sends the file from the start, because the browser can check that it is the same file only over HTTPS. If the file was already stored, you get that file back. Unfinished parts are kept for 24 hours after the last one arrived. Progress moves once per part.

To show and steer an upload, start it as a task:

```ts
const task = client.files.attachments.uploadTask(file);
const stop = task.subscribe(() => {
  const { phase, loaded, total, error } = task.getSnapshot();
  showProgress(phase, loaded / total, error?.message);
});
task.pause();
task.resume(); // from the bytes the site has
const saved = await task.result;
```

`phase` is `uploading`, `paused`, `failed`, `cancelling`, `cancelled` or `stored`. Only `stored` says that the site has the file. `retry()` continues a failed upload; read `result` again after it. `cancel()` removes the parts and never deletes a stored file: if the last bytes had already arrived, the task ends as `stored`. When the site can't be asked, it ends as `cancelled` with the error code `outcome_unknown`. A client sends three tasks at a time.

`client.files.attachments.uploads()` returns a list with the same methods for several files. Neither needs a framework.

The bucket's `create` rule, `maxBytes` and quota apply when the upload starts, to every part, and when the file is stored. `maxBytes` is the real limit: it also applies where PHP's `upload_max_filesize` is lower. Set it with that in mind for a bucket that anyone may upload to. Media files keep the limit WordPress shows on its upload screen.

An upload belongs to the account that began it: after another sign-in it fails with `409` and the code `session_changed`. A signed-out visitor is known only by the `uploadId`, so keep it secret. Use a new one for each file and after a cancel.

Unfinished uploads may take 10 GB of a site's disk together, and a quarter of that for one visitor. Visitors without an account of their own share half of it. A site plugin can change the total with the `sp_uploads_partial_bytes` filter.

### Delegate one upload

For an ordinary upload, use `client.files.attachments.upload(file)`, also from
a [static page or PWA](/docs/integrations/astro-and-clients#static-pages-and-pwas). If a
separate uploader needs to send bytes without a WordPress session, give it
a signed PUT URL. A signed-in site member with a role and the bucket's
`create` permission requests the URL. On the site's own pages, the generated
client's `sessionFetch` sends that request as the signed-in member. This
example uses the default API namespace.

```ts
import { createSession, sessionFetch } from "./sp/_generated/client";

const session = createSession({
  me: () => "/wp-json/spacepress/v1/me",
  error: (status, code, detail) => new Error(detail),
});
if (!session) throw new Error("Open this page on the site itself");
const memberFetch = sessionFetch(session);

async function requestUpload(file: File) {
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  const sha256 = Array.from(new Uint8Array(digest), byte =>
    byte.toString(16).padStart(2, "0")
  ).join("");
  const response = await memberFetch("/wp-json/spacepress/v1/files/attachments/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename: file.name, size: file.size, sha256 }),
  });
  if (!response.ok) throw new Error(`Upload request failed (${response.status})`);
  return (await response.json()).data;
}

async function sendUpload(url: string, file: File) {
  const response = await fetch(url, {
    method: "PUT",
    credentials: "omit",
    headers: { "Content-Type": "application/octet-stream" },
    body: file,
  });
  if (!response.ok) throw new Error(`Upload failed (${response.status})`);
  return (await response.json()).data;
}
```

Pass the returned `url` to `sendUpload` with the original file. Keep the
URL private. Use a single filename of at most 200 characters, without a path. The POST returns `method`, `url` and `expiresAt`. The link
lasts five minutes and covers one bucket, filename, byte count and lowercase
SHA-256 digest. The PUT sends raw bytes. SpacePress checks the issuer's
current permission, the file contents and the bucket's size and MIME rules.

The PUT returns `201` with a receipt containing `id`, `bucket`, `filename`,
`mime`, `size` and `sha256`. Retry the same URL with the same bytes before
expiry to recover that receipt after a lost response. To download, a caller
with read access requests `client.files.attachments.get(receipt.id)` for a
fresh signed read URL. Signed read URLs accept GET and HEAD.

### Reuse file bytes across revisions

Store the receipt's ID in an `f.file(attachments)` field. On local storage
that supports hard links, separate uploads to the same bucket can share
verified, identical bytes automatically. Each upload keeps its own ID,
owner, filename and permissions. Retiring one copy leaves other copies
readable under their own rules and preserves bytes for revision restores.

## Reading CSV and decimal amounts

Import the helpers from `spacepress/server` and call them inside a server function. For example, a semicolon-delimited price list can use commas for decimal fractions.

```ts
import { f, query } from "spacepress";
import { parseCsv, parseMinorUnits, formatMinorUnits, HttpError } from "spacepress/server";
import type { MoneyFormat } from "spacepress/server";

const euros: MoneyFormat = { scale: 2, decimalSeparator: ",", groupSeparator: "." };

export const previewPrices = query({ access: "editor", input: { text: f.text() } }, async (_ctx, { text }) => {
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
