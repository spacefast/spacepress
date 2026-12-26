// Stands in for `getImageProps()` from `next/image` in server code. It shows the file as it is, as Next.js does with
// `unoptimized`. Yours to edit or replace.
type File = { src: string; width?: number; height?: number };
type Options = { src: string | File; alt: string; width?: number; height?: number; fill?: boolean; sizes?: string; priority?: boolean; preload?: boolean; loading?: "lazy" | "eager"; className?: string; quality?: number; unoptimized?: boolean };
type Style = { position?: string; height?: string; width?: string; left?: number; top?: number; right?: number; bottom?: number; color: string };
type Props = { alt: string; loading?: "lazy" | "eager"; width?: number; height?: number; decoding: string; className?: string; style: Style; sizes?: string; srcSet?: string; src: string };

export function getImageProps(options: Options): { props: Props } {
  const { src, alt, fill, className, loading, priority, preload } = options;
  const file: File = typeof src === "string" ? { src } : src;
  let width = options.width;
  let height = options.height;
  if (!fill && file.width && file.height) {
    if (!width && !height) { width = file.width; height = file.height; }
    else if (width && !height) height = Math.round(file.height * width / file.width);
    else if (height && !width) width = Math.round(file.width * height / file.height);
  }
  const inline = file.src === "" || file.src.startsWith("data:") || file.src.startsWith("blob:");
  const lazy = !priority && !preload && !inline && (loading === undefined || loading === "lazy");
  const style: Style = fill ? { position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" } : { color: "transparent" };
  return { props: { alt, loading: lazy ? "lazy" : loading, width, height, decoding: "async", className, style, sizes: undefined, srcSet: undefined, src: file.src } };
}
