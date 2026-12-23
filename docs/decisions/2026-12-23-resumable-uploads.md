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
  the client asks the tus route about the same key: it gets the stored file, or sends the bytes there.
- Larger: tus. The client first asks `GET …/tus`, once per bucket. An older site answers 404 and gets the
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
stored beside the file. The site keeps only its hash. A row in `sp__uploads` holds the account, size
and received bytes; its row lock (SQLite: the write transaction) lets one worker write at a time, and
the part, the stored file and the finished mark commit together. A failed commit costs one part. A row
instead of `flock()` also works when PHP runs on several machines with shared files.

Every step runs as the visitor, with the same session check as any other request. There is no
separate grant that could expire during a long upload. Another account gets 409 `session_changed`.
Someone signed out is known only by the `uploadId`, which must be 22 to 64 random characters.

The bucket's rule, size and quota are checked at the start, on every part and at the commit. The type is
read from the bytes, as before: images, audio, video and PDF are refused after the first part, anything
else at the end, because a part of a JSON or Office file does not show its type.

## Unfinished parts

They live in the private files directory, never in a public path. Their bytes count towards the
bucket's quota while an upload grows. One visitor has at most 50 unfinished uploads and 2.5 GiB, one site
10 GiB (`sp_uploads_partial_bytes`); a single upload is always allowed. After 24 hours without a write
the next upload or the existing hourly maintenance removes them. Stored files are never removed. The record
of a finished upload lasts seven days, like other receipts.

A site with S3 uploads and no private local directory (`sp_private_dir`) does not offer tus and keeps the
multipart request.

## Checking the bytes

`crypto.subtle` cannot hash a large file in steps, and a JavaScript SHA-256 would add weight to every
client. Each part carries its SHA-256. The whole file is identified by the SHA-256 of its 1 MiB blocks'
SHA-256 digests, which the browser computes without holding the file. The site compares it before the commit, and
starts over when the same `uploadId` arrives with other bytes, so a file edited between two visits is never
mixed. The cost is reading the file once before the first part. Without `crypto.subtle` (plain HTTP) an
upload continues after a drop but not after a reload.
