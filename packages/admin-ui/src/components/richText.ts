// Reading and writing rich text without changing what the visual editor can't hold.
import { elementFromString, Extension, getSchema } from "@tiptap/core";
import { DOMParser as ModelParser, DOMSerializer } from "@tiptap/pm/model";
import { StarterKit } from "@tiptap/starter-kit";

/** What WordPress writes on the elements of its own blocks. */
const BLOCK_CLASS: Record<string, string> = {
  heading: "wp-block-heading",
  bulletList: "wp-block-list",
  orderedList: "wp-block-list",
  blockquote: "wp-block-quote",
  horizontalRule: "wp-block-separator has-alpha-channel-opacity",
};

/** Keeps those classes, and a heading's anchor, which the editor would drop. */
const KeepBlockMarkup = Extension.create({
  name: "keepBlockMarkup",
  addGlobalAttributes: () => [
    ...Object.entries(BLOCK_CLASS).map(([type, name]) => ({
      types: [type],
      attributes: {
        class: {
          default: null,
          keepOnSplit: false,
          parseHTML: (element: HTMLElement) => (element.className === name ? name : null),
        },
      },
    })),
    { types: ["heading"], attributes: { id: { default: null, keepOnSplit: false } } },
  ],
});

export const extensions = [
  KeepBlockMarkup,
  StarterKit.configure({
    // An added empty paragraph would be saved with the text.
    trailingNode: false,
    link: { openOnClick: false, HTMLAttributes: { target: null, rel: null } },
  }),
];

// Without the tag, a comment or <style> at the start would land outside the body, unseen.
const parse = (html: string) =>
  new DOMParser().parseFromString(`<body>${html}`, "text/html").body;

const BLOCK_COMMENT = /<!--\s+\/?wp:[\s\S]*?-->/g;

/** Whether the text is stored as WordPress blocks. */
export const hasBlocks = (value: string) => value.search(BLOCK_COMMENT) >= 0;

/** Text written before the field had an editor: blank lines part its paragraphs. */
export function toEditor(value: string): string {
  if (hasBlocks(value)) return value.replace(BLOCK_COMMENT, "");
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

/** Marks each element as the WordPress block it is, the way WordPress writes it. */
function markBlocks(parent: Element) {
  for (const element of [...parent.children]) {
    const mark = (name: string, nodeType?: string, attributes: Record<string, unknown> = {}) => {
      const className = nodeType && BLOCK_CLASS[nodeType];
      if (className) element.className = className;
      const json = Object.keys(attributes).length ? ` ${JSON.stringify(attributes)}` : "";
      const next = element.nextElementSibling;
      element.before(new Comment(` wp:${name}${json} `), "\n");
      element.after("\n", new Comment(` /wp:${name} `), ...(next ? ["\n\n"] : []));
    };
    const tag = element.localName;
    if (tag === "p") mark("paragraph");
    else if (/^h[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      mark("heading", "heading", level === 2 ? {} : { level });
    } else if (tag === "ul") mark("list", "bulletList");
    else if (tag === "ol") {
      const start = Number(element.getAttribute("start") ?? 1);
      mark("list", "orderedList", { ordered: true, ...(start === 1 ? {} : { start }) });
    } else if (tag === "blockquote") mark("quote", "blockquote");
    else if (tag === "hr") mark("separator", "horizontalRule");
    else if (tag === "pre") {
      element.className = "wp-block-code";
      mark("code");
    } else if (tag === "li") {
      // A WordPress list item holds text, not paragraphs.
      for (const paragraph of [...element.children].filter(({ localName }) => localName === "p")) {
        if (paragraph.previousSibling) paragraph.before(document.createElement("br"));
        paragraph.replaceWith(...paragraph.childNodes);
      }
      mark("list-item");
    } else continue;
    if (["ul", "ol", "li", "blockquote"].includes(tag)) markBlocks(element);
  }
}

/** What the editor holds, as it is saved: as blocks when the text was stored as blocks. */
export function fromEditor(html: string, asBlocks = false): string {
  const body = parse(html);
  if (!body.textContent?.trim() && !body.querySelector("hr")) return "";
  unwrapItems(body);
  if (asBlocks) markBlocks(body);
  return body.innerHTML;
}

const SAME = new Map([["b", "strong"], ["i", "em"], ["del", "s"], ["strike", "s"]]);
const BLOCKS = "address,article,blockquote,body,div,dl,figure,h1,h2,h3,h4,h5,h6,hr,li,ol,p,pre,section,table,ul".split(",");
const isBlock = (node: Node | null) =>
  !node || node instanceof Comment || (node instanceof Element && BLOCKS.includes(node.localName));

/** A block's comment without attributes that only repeat a default. */
function canonicalComment(value: string): string {
  const [, name, json] = /^\s*wp:(?:core\/)?(heading|list)\s+(\{.*\})\s*$/s.exec(value) ?? [];
  if (!name || !json) return value.trim();
  try {
    const entries = Object.entries(JSON.parse(json) as Record<string, unknown>).filter(
      ([key, set]) => !(name === "heading" ? key === "level" && set === 2 : key === "ordered" && set === false),
    );
    return `wp:${name} ${JSON.stringify(entries.sort(([a], [b]) => (a < b ? -1 : 1)))}`.replace(/ \[\]$/, "");
  } catch {
    return value.trim();
  }
}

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
  if (node instanceof Comment) return `<!${canonicalComment(node.data)}>`;
  if (!(node instanceof Element)) return `<!${node.nodeValue}>`;
  const name = SAME.get(node.localName) ?? node.localName;
  const attributes = [...node.attributes].map((a) => ` ${a.name}=${JSON.stringify(a.value)}`).sort();
  const inner = [...node.childNodes].map((child) => canonical(child, pre || name === "pre")).join("");
  return `<${name}${attributes.join("")}>${inner}</${name}>`;
}

let schema: ReturnType<typeof getSchema> | undefined;

/**
 * Whether the visual editor would give this text back as it is. It drops what it has no
 * button for, such as images, classes and other blocks, so such text is edited as HTML.
 */
export function isEditable(value: string): boolean {
  if (!value.trim()) return true;
  schema ??= getSchema(extensions);
  const html = toEditor(value);
  const asBlocks = hasBlocks(value);
  const before = parse(asBlocks ? value : html);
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
  if (asBlocks) markBlocks(after);
  return canonical(before) === canonical(after);
}
