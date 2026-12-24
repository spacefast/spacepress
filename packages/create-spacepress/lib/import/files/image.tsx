/** @jsxImportSource react */
// Stands in for `next/image` in browser code: an <img> with the same props. Yours to edit or replace.
import { useCallback, useRef } from "react";
import type { ImgHTMLAttributes, Ref } from "react";

export type StaticImageData = { src: string; width: number; height: number; blurDataURL?: string };
export type ImageLoaderProps = { src: string; width: number; quality?: number };
type ImageSource = string | { src: string; width?: number; height?: number } | { default: { src: string; width?: number; height?: number } };
export type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { ref?: Ref<HTMLImageElement>; src: ImageSource; fill?: boolean; priority?: boolean; preload?: boolean; layout?: string; objectFit?: string; objectPosition?: string; quality?: unknown; placeholder?: unknown; blurDataURL?: unknown; unoptimized?: boolean; loader?: unknown };
/** What the old `layout` prop did, as Next.js still reads it. */
const LAYOUTS: Record<string, object> = { responsive: { width: "100%", height: "auto" }, intrinsic: { maxWidth: "100%", height: "auto" } };
export default function Image({ src, layout, objectFit, objectPosition, fill = layout === "fill", priority, preload, quality: _q, placeholder: _p, blurDataURL: _b, unoptimized: _u, loader: _l, style, ref, ...rest }: ImageProps) {
  // An image in the page's first HTML can load, or fail, before React listens. Its `src` set again tells React, as in Next.js.
  const listens = Boolean(rest.onLoad ?? rest.onError);
  const started = useRef(false);
  const own = useCallback((img: HTMLImageElement | null) => {
    if (img && !started.current) { started.current = true; if (img.complete && listens) img.src = img.src; }
    if (typeof ref === "function") return ref(img);
    if (ref) ref.current = img;
  }, [ref, listens]);
  const file: { src: string; width?: number; height?: number } = typeof src === "string" ? { src } : "default" in src ? src.default : src;
  // An imported image knows its size. One side alone keeps its shape.
  let { width, height } = rest;
  if (!fill && file.width && file.height) {
    if (width == null && height == null) ({ width, height } = file);
    else if (height == null) height = Math.round(file.height * Number(width) / file.width);
    else if (width == null) width = Math.round(file.width * Number(height) / file.height);
  }
  const cover = fill ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" } : undefined;
  return <img loading={priority || preload ? "eager" : "lazy"} decoding="async" {...rest} width={width} height={height} ref={own} src={file.src} style={{ ...cover, ...(objectFit || objectPosition ? { objectFit, objectPosition } as object : undefined), ...style, ...(layout ? LAYOUTS[layout] : undefined) }} />;
}
