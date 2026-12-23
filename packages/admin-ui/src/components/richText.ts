// Reading and writing rich text without changing what the visual editor can't hold.
import { elementFromString, getSchema } from "@tiptap/core";
import { DOMParser as ModelParser, DOMSerializer } from "@tiptap/pm/model";
import { StarterKit } from "@tiptap/starter-kit";

export const extensions = [
  StarterKit.configure({
    // An added empty paragraph would be saved with the text.
    trailingNode: false,
    link: { openOnClick: false, HTMLAttributes: { target: null, rel: null } },
  }),
];

// Without the tag, a comment or <style> at the start would land outside the body, unseen.
const parse = (html: string) =>
  new DOMParser().parseFromString(`<body>${html}`, "text/html").body;

/** Text written before the field had an editor: blank lines part its paragraphs. */
export function toEditor(value: string): string {
  if (/[<]/.test(value) || !value.trim()) return value;
  return value
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

/** The editor wraps every list item in a paragraph, which themes space differently. */
function unwrapItems(body: HTMLElement) {
  for (const item of body.querySelectorAll("li")) {
    const paragraphs = [...item.children].filter(({ tagName }) => tagName === "P");
    const [only] = paragraphs;
    if (paragraphs.length === 1 && only === item.firstElementChild && !only.attributes.length) {
      only.replaceWith(...only.childNodes);
    }
  }
}

/** What the editor holds, as it is saved. */
export function fromEditor(html: string): string {
  const body = parse(html);
  if (!body.textContent?.trim() && !body.querySelector("hr")) return "";
  unwrapItems(body);
  return body.innerHTML;
}

const SAME = new Map([["b", "strong"], ["i", "em"], ["del", "s"], ["strike", "s"]]);
const BLOCKS = "address,article,blockquote,body,div,dl,figure,h1,h2,h3,h4,h5,h6,hr,li,ol,p,pre,section,table,ul".split(",");
const isBlock = (node: Node | null) =>
  !node || (node instanceof Element && BLOCKS.includes(node.localName));

/** Markup with what makes no difference to a reader taken out. */
function canonical(node: Node, pre = false): string {
  if (node.nodeType === Node.TEXT_NODE) {
    const value = node.nodeValue ?? "";
    if (pre) return JSON.stringify(value);
    let words = value.replace(/\s+/g, " ");
    // Space at the edge of a block is not drawn.
    const parentIsBlock = isBlock(node.parentNode);
    if (node.previousSibling ? isBlock(node.previousSibling) : parentIsBlock) words = words.trimStart();
    if (node.nextSibling ? isBlock(node.nextSibling) : parentIsBlock) words = words.trimEnd();
    return words && JSON.stringify(words);
  }
  if (!(node instanceof Element)) return `<!${node.nodeValue}>`;
  const name = SAME.get(node.localName) ?? node.localName;
  const attributes = [...node.attributes].map((a) => ` ${a.name}=${JSON.stringify(a.value)}`).sort();
  const inner = [...node.childNodes].map((child) => canonical(child, pre || name === "pre")).join("");
  return `<${name}${attributes.join("")}>${inner}</${name}>`;
}

let schema: ReturnType<typeof getSchema> | undefined;

/**
 * Whether the visual editor would give this text back as it is. It drops what it has no
 * button for, such as images, classes and block comments, so such text is edited as HTML.
 */
export function isEditable(value: string): boolean {
  if (!value.trim()) return true;
  schema ??= getSchema(extensions);
  const html = toEditor(value);
  const before = parse(html);
  // Read as the editor reads it: that drops a line break alone between two words.
  const holder = document.createElement("div");
  holder.append(
    DOMSerializer.fromSchema(schema).serializeFragment(
      ModelParser.fromSchema(schema).parse(elementFromString(html)).content,
    ),
  );
  const after = parse(holder.innerHTML);
  // As it would be saved: a paragraph of its own in a list item would be lost.
  unwrapItems(after);
  return canonical(before) === canonical(after);
}
