/** @jsxImportSource react */
// Stands in for `next/image` in browser code: an <img> with the same props and styles. Without a `loader` it shows the
// file as it is, as Next.js does with `unoptimized`. Yours to edit or replace.
import { useCallback, useRef, useState } from "react";
import type { CSSProperties, ImgHTMLAttributes, Ref } from "react";

export type StaticImageData = { src: string; width: number; height: number; blurDataURL?: string; blurWidth?: number; blurHeight?: number };
export type ImageLoaderProps = { src: string; width: number; quality?: number };
export type ImageLoader = (props: ImageLoaderProps) => string;
type File = { src: string; width?: number; height?: number; blurDataURL?: string; blurWidth?: number; blurHeight?: number };
type ImageSource = string | File | { default: File };
export type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & { ref?: Ref<HTMLImageElement>; src: ImageSource; fill?: boolean; priority?: boolean; preload?: boolean; layout?: string; objectFit?: string; objectPosition?: string; quality?: number | `${number}`; placeholder?: string; blurDataURL?: string; unoptimized?: boolean; loader?: ImageLoader; overrideSrc?: string; onLoadingComplete?: (img: HTMLImageElement) => void; lazyBoundary?: string; lazyRoot?: unknown };

const DEVICES = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
const SIZES = [32, 48, 64, 96, 128, 256, 384, ...DEVICES];
/** What the old `layout` prop did, as Next.js still reads it. */
const LAYOUTS: Record<string, CSSProperties> = { responsive: { width: "100%", height: "auto" }, intrinsic: { maxWidth: "100%", height: "auto" } };
const number = (value: unknown) => (value === undefined || value === "" ? undefined : typeof value === "number" ? value : /^\d+$/.test(String(value)) ? parseInt(String(value), 10) : undefined);

function widths(width: number | undefined, sizes: string | undefined): [number[], "w" | "x"] {
  if (sizes) {
    const parts = [...sizes.matchAll(/(^|\s)(1?\d?\d)vw/g)].map((match) => parseInt(match[2], 10));
    return [parts.length ? SIZES.filter((size) => size >= DEVICES[0] * Math.min(...parts) * 0.01) : SIZES, "w"];
  }
  if (width === undefined) return [DEVICES, "w"];
  return [[...new Set([width, width * 2].map((wanted) => SIZES.find((size) => size >= wanted) ?? SIZES[SIZES.length - 1]))], "x"];
}
const blurred = (url: string, width?: number, height?: number, fit?: unknown) => {
  const box = width && height ? `viewBox='0 0 ${width} ${height}'` : "";
  const keep = box ? "none" : fit === "contain" ? "xMidYMid" : fit === "cover" ? "xMidYMid slice" : "none";
  return `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' ${box}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${keep}' style='filter: url(%23b);' href='${url}'/%3E%3C/svg%3E")`;
};

type State = { loaded?: boolean; failed?: boolean };
function imgProps({ src, sizes, unoptimized, priority, preload, loading, quality, width, height, layout, fill = layout === "fill", style, overrideSrc, placeholder = "empty", blurDataURL, objectFit, objectPosition, loader, decoding = "async", onLoadingComplete: _c, lazyBoundary: _b, lazyRoot: _r, ref: _ref, ...rest }: ImageProps, { loaded, failed }: State) {
  const file: File = typeof src === "string" ? { src } : "default" in src ? src.default : src;
  const url = file.src ?? "";
  if (!sizes && (layout === "responsive" || layout === "fill")) sizes = "100vw";
  let [wide, high] = [number(width), number(height)];
  // An imported image knows its size. One side alone keeps its shape.
  if (!fill && file.width && file.height) {
    if (!wide && !high) [wide, high] = [file.width, file.height];
    else if (wide && !high) high = Math.round(file.height * wide / file.width);
    else if (high && !wide) wide = Math.round(file.width * high / file.height);
  }
  const inline = !url || /^(data|blob):/.test(url);
  const lazy = !priority && !preload && !inline && (loading === "lazy" || loading === undefined);
  const look: CSSProperties = { ...(fill ? { position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, objectFit, objectPosition } as CSSProperties : undefined), ...(failed ? undefined : { color: "transparent" }), ...style, ...(layout ? LAYOUTS[layout] : undefined) };
  const blur = blurDataURL ?? file.blurDataURL;
  const small = [file.blurWidth ? file.blurWidth * 40 : wide, file.blurHeight ? file.blurHeight * 40 : high] as const;
  const image = loaded ? undefined : placeholder === "blur" ? blur && blurred(blur, ...small, look.objectFit) : placeholder.startsWith("data:image/") ? `url("${placeholder}")` : undefined;
  if (image) Object.assign(look, { backgroundSize: !look.objectFit || ["contain", "fill", "none", "scale-down", "cover"].includes(look.objectFit) ? look.objectFit === "fill" ? "100% 100%" : look.objectFit === "contain" ? "contain" : "cover" : look.objectFit, backgroundPosition: look.objectPosition || "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: image });
  let made: { src: string; srcSet?: string; sizes?: string } = { src: url };
  if (loader && !unoptimized && !inline) {
    const [list, kind] = widths(wide, sizes);
    const at = (size: number) => loader({ src: url, quality: number(quality), width: size });
    made = { sizes: !sizes && kind === "w" ? "100vw" : sizes, srcSet: list.map((size, i) => `${at(size)} ${kind === "w" ? size : i + 1}${kind}`).join(", "), src: at(list[list.length - 1]) };
  }
  return { ...rest, loading: lazy ? "lazy" as const : loading, width: wide, height: high, decoding, "data-nimg": fill ? "fill" : "1", style: look, sizes: made.sizes, srcSet: made.srcSet, src: overrideSrc || made.src };
}

/** The props for an <img> or a CSS background of your own. */
export function getImageProps(props: ImageProps) {
  const { "data-nimg": _mark, ...all } = imgProps(props, {});
  return { props: all };
}

export default function Image(props: ImageProps) {
  const { ref, onLoad, onError, onLoadingComplete, placeholder } = props;
  const [state, setState] = useState<State>({});
  // An image in the page's first HTML can load, or fail, before React listens. Its `src` set again tells React, as in Next.js.
  const listens = Boolean(onLoad ?? onError ?? onLoadingComplete ?? (placeholder && placeholder !== "empty"));
  const started = useRef(false);
  const own = useCallback((img: HTMLImageElement | null) => {
    if (img && !started.current) { started.current = true; if (img.complete && listens) img.src = img.src; }
    if (typeof ref === "function") return ref(img);
    if (ref) ref.current = img;
  }, [ref, listens]);
  return <img {...imgProps(props, state)} ref={own} onLoad={(event) => { if (placeholder && placeholder !== "empty") setState((was) => ({ ...was, loaded: true })); onLoad?.(event); onLoadingComplete?.(event.currentTarget); }} onError={(event) => { setState({ loaded: true, failed: true }); onError?.(event); }} />;
}
