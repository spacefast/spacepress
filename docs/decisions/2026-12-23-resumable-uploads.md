# Continue an upload from the bytes the site already has

A phone on a bad connection lost the whole file when one request dropped, and a retry after a lost
answer stored a second copy. `client.files.<bucket>.upload()` and `client.media.upload()` now send a
file in parts, continue after a drop, and store it once.

WordPress has no resumable upload: its REST media route takes one request, and plupload's chunks in
wp-admin have no server side in core. The signed PUT needs an account with a role, one exact SHA-256
and five minutes. So the runtime answers a subset of [tus 1.0](https://tus.io/protocols/resumable-upload)
(creation, checksum, expiration, termination) at `/files/<bucket>/tus` and `/media/tus`.

## Which path a file takes

- Up to 1 MiB: the multipart request, as before, now with an `Idempotency-Key`. If its answer is lost,
  the client asks the tus route about the same key: it gets the stored file, or sends the bytes there. An answer
  that names no stored file (a login page of a public network, an empty 200) counts as lost.
- Larger: tus. The client first asks `GET …/tus`. An older site answers 404 and gets the
  multipart request before any byte was sent. The question uses no new header, so another origin's
  preflight passes on an older site too. An older site ignores the key, so there a lost answer stays an error.

## Parts

The site names the largest part: 8 MiB, less when `post_max_size` or `memory_limit` is lower.
`upload_max_filesize` limits only multipart files, so a bucket's `maxBytes` now applies above it. Media
keeps WordPress's own limit (`wp_max_upload_size()`, filter `upload_size_limit`), because that is what a
site's owner set. The client starts at 1 MiB (nginx's default body limit), grows on a fast connection
and shrinks to 256 KiB on a slow one or after a 413. When a host refuses `PATCH`, it sends `POST` with
`X-HTTP-Method-Override`, which WordPress already reads. `fetch` reports no progress inside a request,
so progress moves once per part.

## One owner, one file

The caller's random `uploadId` names the upload, so it exists before the first answer arrives and can be
stored beside the file. It is a secret: with it, someone signed out gets the stored file back. So it travels
in a header, never in an address, which servers log. The site keeps only its hash, and that hash is the
upload's address, which alone only says where the upload stands. Adding a part or cancelling takes the secret,
or the account that began the upload. So someone signed out must send an `uploadId`; an account may leave it out. A row in `sp__uploads` holds the account, size
and received bytes; its row lock (SQLite: the write transaction) lets one worker write at a time, and
the part, the stored file and the finished mark commit together. A failed commit costs one part. A row
instead of `flock()` also works when PHP runs on several machines with shared files.

Every step runs as the visitor, with the same session check as any other request. There is no
separate grant that could expire during a long upload. Another account gets 409 `session_changed`.
Someone signed out is known only by the `uploadId`, which must be 22 to 64 random characters. When such a
visitor becomes a guest meanwhile, the client finishes the upload signed out, as it was begun. The site never
hands an upload from one account to another, so nobody can take one over.

The bucket's rule, size and quota are checked at the start, on every part and at the commit. The type is
read from the bytes, as before: images, audio, video and PDF are refused after the first part, anything
else at the end, because a part of a JSON or Office file does not show its type.

## Unfinished parts

They live in the private files directory, never in a public path. One visitor has at most 500 unfinished
uploads and 2.5 GiB, one site 10 GiB (`sp_uploads_partial_bytes`). A single upload may pass its visitor's
share, never the site's room. Visitors without an account of their own, guests included, stay within half of the
site's room, so people who have one keep the rest. When there is no room and nothing was sent, the client sends the file as
one request.

What is stored never exceeds a quota: the commit checks it under the quota lock, for every kind of upload.
Before that, an upload is refused early when its own size does not fit next to the stored files. Other people's
unfinished parts are not counted, because an abandoned upload would then block a bucket for a day. So stored files and
parts together can take more disk than the quota: about twice as much when one upload waits, more when several
do, up to the limits above. The room for unfinished parts is read without a lock, so uploads that send a part at the same
moment can pass it together, each by at most that one part.

An upload without bytes takes no room, but a row. One visitor can have 2000 of them, enough for many people behind
one address. A row stores at most 4 KB of names and alt text.

A cancelled upload loses its parts at once; [its row stays for an hour](2026-12-26-action-files.md#cancelling).

An upload expires 24 hours after its last part, or an hour after it began when none came. Every upload and the
existing hourly maintenance remove expired ones, those with bytes first. Bytes that can't be removed keep their
record, expired, and the next cleanup tries again. Stored files are never removed. The
record of a finished upload lasts seven days, like other receipts.

A site with S3 uploads and no private local directory (`sp_private_dir`) does not offer tus and keeps the
multipart request. Its `GET …/tus` answers `chunkBytes: 0`, so a client knows that it can send the whole file again under the same id.

## Checking the bytes

`crypto.subtle` cannot hash a large file in steps, and a JavaScript SHA-256 would add weight to every
client. Each part carries its SHA-256. The whole file is identified by the SHA-256 of its 1 MiB blocks'
SHA-256 digests, which the browser computes without holding the file. The site compares it before the commit, and
starts over when the same `uploadId` arrives with other bytes, so a file edited between two visits is never
mixed. The cost is reading the file once before the first part. Without `crypto.subtle` (plain HTTP) an
upload continues after a drop but not after a reload.

## Known costs

- The last part holds the upload's row while the site hashes and copies the file: 0.97 s for 300 MB. On SQLite,
  which previews use, other writes wait that long.
- A bucket's `maxBytes` is now the real limit. Before, PHP's `upload_max_filesize` (2 MB by default) often
  applied first, also for signed-out visitors where the bucket lets anyone upload.
- A media file is one attachment, however often it is sent. When PHP is killed while WordPress makes the image's sizes,
  the files it had already written stay in the uploads directory without one, as after any interrupted WordPress upload.
- After a rollback to a runtime without this, nothing there knows the records in `sp__uploads`. A page that is
  still open and sends an already stored file again with the same `uploadId` stores a second copy, which someone
  has to delete by hand. Unfinished parts stay in `.uploads` in the private files directory until the newer runtime
  is back and removes them. An operator who stays on the older one can delete that directory.
