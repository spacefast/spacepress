# Files for an action go through the bucket's upload

A form or a mutation that takes a file used to need three steps in the app: upload, keep the ID, send it. The handler
then had to check whose file the ID was. `f.upload(bucket)` does this once, over the
[resumable upload](2026-12-23-resumable-uploads.md) that was there. Actions still take JSON only: no multipart, no second transport.

## A reference, not an ID

File IDs are consecutive numbers. A file uploaded by someone signed out has no owner, so a check on the row can't tell
two such visitors apart. So the upload names the input it is for (`for: "submitReport.scan"`), and its answer has a
`ref`: the ID and the uploader, signed for that site, app, bucket and input. The action accepts only this. It checks the
signature, that the caller is the account in it, and, with the handler, that the file still exists in the bucket,
belongs to that account and is at most seven days old, as long as the upload answers a repeated request.

For someone signed out, the reference itself is the proof, as the `uploadId` is for the upload. Only the answer to the
upload carries it, and that answer needs the secret `uploadId`.

`f.file(bucket)` in an input still takes an ID, with no new checks: existing apps rely on it.

An action uses the bucket's `/attachment` path for the whole file and every part. Its upload records also belong to
that path. Older workers ignore extra metadata on ordinary uploads. They refuse the separate path, so a client can
retry on an updated worker without creating a file that has no reference. Ordinary uploads keep their existing paths.

## Order and retries

The action's access rule is checked when the upload begins, on every part and at the commit, so nobody fills a bucket for an action they
may not run. The rule is checked again when the action runs. The file is stored before the action, in its own
transaction, so a refused action keeps it. The client remembers the upload of each `File` object by input and account,
and a repeated call sends the same reference, so an `Idempotency-Key` sees the same body.

When another write makes a signed-out visitor a guest during the upload, the action still goes signed out: the file is
the signed-out visitor's.

A file whose action never succeeds stays in the bucket, as one whose ID nobody used did before. Nothing removes it by itself.

## Cancelling

A visitor can cancel when the last bytes are already sent. The client then asks the site. A stored file is kept and the
upload ends as `stored`. When the site has not stored it, it keeps the row, without bytes, for an hour, so a whole file
that arrives late is refused with 410 `upload_cancelled`. When the site can't be asked, the client says that it doesn't know.
