import { escapeHtml } from "../mapping.ts";

export type Page = { components: string; tags: string[]; imports: string; layout: string; title: string; fields: number; warnings: string[] };

export function tag(name: string, values: Map<string, unknown>) {
  const props = Array.from(values, ([key, value]) => {
    const encoded = typeof value === "string"
      ? '"' + escapeHtml(value).replaceAll("\r", "&#13;").replaceAll("\n", "&#10;") + '"'
      : "{" + JSON.stringify(value) + "}";
    return " " + key + "=" + encoded;
  });
  return "<" + name + props.join("") + " />";
}

/** The page prop name for a field: the label, then `item2Label`, `item3Label`, … once it is taken. */
export function uniqueKey(values: ReadonlyMap<string, unknown>, label: string): string {
  let key = label;
  for (let n = 2; values.has(key); n++) key = "item" + n + label[0]!.toUpperCase() + label.slice(1);
  return key;
}

/** Whether an imported URL is web content: http(s), and for a link also mailto: and tel:. */
export function safeUrl(value: string, link: boolean): boolean {
  const url = URL.parse(value, "https://example.invalid/");
  return url !== null && (["https:", "http:"].includes(url.protocol) || (link && ["mailto:", "tel:"].includes(url.protocol)));
}
