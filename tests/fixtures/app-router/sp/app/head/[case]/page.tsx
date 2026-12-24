import type { PageProps } from "spacepress/app";

// Invalid computed metadata fails the page, just as invalid literal metadata fails the build.
export const metadata = ({ params }: PageProps<"head/[case]">) => {
  const name = params.case;
  if (name === "comment") return { scripts: [{ inline: 'void "<!--";' }] };
  if (name === "close") return { scripts: [{ inline: "void '</SCRIPT>';" }] };
  if (name === "both") return { scripts: [{ inline: "void 0;", src: "/a.js" }] };
  if (name === "deferInline") return { scripts: [{ inline: "void 0;", strategy: "defer" }] };
  if (name === "badSrc") return { scripts: [{ src: "javascript:alert(1)" }] };
  if (name === "badStrategy") return { scripts: [{ src: "/a.js", strategy: "lazy" }] };
  if (name === "jsonFn") return { jsonLd: { name: "Info", detail: () => "missing" } };
  if (name === "jsonNested") return { jsonLd: [{ name: "Info", list: [1, { when: new Date(0) }] }] };
  if (name === "robots") return { robots: { maxImagePreview: "huge" } };
  if (name === "graph") return { openGraph: { imageWidth: "1200" } };
  if (name === "ogImage") return { ogImage: 42 };
  if (name === "lang") return { lang: 42 };
  if (name === "spanish") return { lang: "es-ES" };
  if (name === "arabic") return { lang: "ar" };
  if (name === "digits") return { lang: "ar-EG-u-nu-latn" };
  if (name === "azeri") return { lang: "az-Arab" };
  if (name === "badGraphUrl") return { openGraph: { url: `//${name}/` } };
  if (name === "graphUrl") return { robots: { index: false }, openGraph: { url: "/shared/" } };
  if (name === "bothImages") return { ogImage: "/fallback.png", openGraph: { image: "/specific.png" } };
  return { scripts: [{ inline: "void 0;" }], ogImage: undefined };
};

export default function Case({ params }: PageProps<"head/[case]">) {
  return <h1 className="case">{params.case}</h1>;
}
