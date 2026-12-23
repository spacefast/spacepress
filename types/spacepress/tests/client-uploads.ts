import type { MediaClient, UploadOptions } from "@spacepress/client";

declare const media: MediaClient;
declare const file: Blob;

const options: UploadOptions = { uploadId: "x", onProgress: ({ loaded, total }) => void (loaded / total), signal: new AbortController().signal };
void media.upload(file, { ...options, title: "Cover", alt: "A cover", filename: "cover.png" });
// @ts-expect-error a misspelt option
void media.upload(file, { onProgres: () => {} });
