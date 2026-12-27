import type { MediaClient, UploadOptions } from "@spacepress/client";

declare const media: MediaClient;
declare const file: Blob;

const options: UploadOptions = { uploadId: "x", onProgress: ({ loaded, total }) => void (loaded / total), signal: new AbortController().signal };
void media.upload(file, { ...options, title: "Cover", alt: "A cover", filename: "cover.png" });
// @ts-expect-error a misspelt option
void media.upload(file, { onProgres: () => {} });

// A task and a list of a bucket.
import type { FileBucketClient, UploadList, UploadTask } from "@spacepress/client";
import { createHooks, useMutation, useUpload, type ActionRef, type BucketRef } from "spacepress/react";
import { f, files, mutation, table } from "spacepress";

declare const bucket: FileBucketClient;
const task: UploadTask = bucket.uploadTask(file, { for: "submitReport.attachment" });
task.subscribe(() => void (task.getSnapshot().phase === "stored" && task.getSnapshot().file?.ref));
void task.result.then((saved) => saved.id);
// @ts-expect-error a task is stopped with pause() or cancel()
bucket.uploadTask(file, { signal: new AbortController().signal });
const list: UploadList = bucket.uploads();
void list.start([file]).then(([saved]) => saved.url);

// The hooks, with references from `#sp/api`.
declare const api: { clips: BucketRef<"clips">; submit: ActionRef<{ title: string; scan: Blob | { readonly ref?: string } | string; pages?: { scan: Blob | string }[] }, { id: number }>; rename: ActionRef<{ title: string }, string> };
const clips = useUpload(api.clips, { for: "submit.scan" });
clips.files.map((one) => `${one.name} ${one.loaded / one.total}`);
// @ts-expect-error not a phase
void (clips.files[0].phase === "done");
const submit = useMutation(api.submit);
void submit.mutate({ title: "x", scan: file }).then((saved) => saved.id);
submit.uploads.retry();
// @ts-expect-error the files go in the input
submit.uploads.start(file);
// @ts-expect-error an action without files has no uploads
void useMutation(api.rename).uploads;
declare const React: Parameters<typeof createHooks>[0];
createHooks(React).useUpload(bucket).start(file);

// Authoring: the caller passes a file, the handler gets its id.
const scans = files({ accept: ["image/*"], maxBytes: 10 });
const input = { scan: f.upload(scans), extra: f.upload(scans).optional() };
mutation({ input }, async (_ctx, { scan, extra }) => {
  const id: number = scan;
  const none: number | undefined = extra;
  return [id, none];
});
const sent: f.input<typeof input> = { scan: file };
// @ts-expect-error an id says nothing about whose file it is
const guessed: f.input<typeof input> = { scan: 12 };
void sent, guessed, table;

// A hand-written recursive input, and an action used as a callback.
type Tree = { name: string; children: Tree[] };
declare const save: ActionRef<Tree, number>;
void useMutation(save).mutate({ name: "a", children: [] });
import type { BoundClient } from "@spacepress/client";
declare const bound: BoundClient<{ actions: { rename: { input: { title: string }; output: string }; submit: { input: { scan: Blob }; output: number } } }>;
void [{ title: "x" }].map(bound.actions.rename);
void bound.actions.submit({ scan: file }, { uploads: list });
createHooks(React, bound).useAction(api.submit).uploads.retry();
// @ts-expect-error a scoped write without files has no upload list
void createHooks(React, bound).useAction(api.rename).uploads;
const forwarded = (options: UploadOptions) => bucket.upload(file, options);
void forwarded;
