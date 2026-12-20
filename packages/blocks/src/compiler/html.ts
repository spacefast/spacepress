import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse, type DefaultTreeAdapterTypes as Html } from "parse5";
import { hasErrors, type Diagnostic } from "../diagnostics.ts";
import { isInlineTag } from "../mapping.ts";
import type { ContentNode, SourceLocation } from "../nodes.ts";
import { compileNodes, type ContentResult } from "./content.ts";
import { safeUrl } from "./import-page.ts";

// The TSX mapper validates block attributes. Inline attributes are printed
// as HTML, so the importer only accepts known editorial ones.
function inlineAttribute(tag: string, name: string): boolean {
  return ["class", "id", "title", "lang", "dir", "aria-label"].includes(name)
    || (tag === "a" && ["href", "rel", "target"].includes(name))
    || (tag === "time" && name === "datetime");
}

interface PageHead {
  title?: string;
  description?: string;
}

/** Only accept metadata the route can reproduce or the layout supplies. */
function readHead(node: Html.Element, head: PageHead): string | undefined {
  const { tagName, attrs, childNodes } = node;
  const props = Object.fromEntries(attrs.map(({ name, value }) => [name, value]));
  if (tagName === "title" && !attrs.length) {
    const text = childNodes[0];
    if (head.title !== undefined || !text || !("value" in text) || !text.value.trim()) return "Expected one nonempty <title>.";
    head.title = text.value.replace(/[ \t\n\r\f]+/g, " ").trim();
    return;
  }
  if (tagName === "meta") {
    if (attrs.length === 1 && props.charset?.toLowerCase() === "utf-8") return;
    if (attrs.length === 2 && props.content?.trim()) {
      if (props.name?.toLowerCase() === "description" && head.description === undefined) {
        head.description = props.content.trim();
        return;
      }
      if (props.name?.toLowerCase() === "viewport" && /^width=device-width,initial-scale=1(?:\.0+)?$/i.test(props.content.replace(/\s/g, ""))) return;
    }
    return `Unsupported or duplicate <meta${props.name ? ` name="${props.name}"` : ""}>. Use UTF-8, the standard device viewport and one description.`;
  }
  return `Unsupported <${tagName}> in <head>. Keep scripts, stylesheets and other site metadata in the SpacePress layout.`;
}

/** Preserve a distinct body heading. The Page renders its own title once. */
function takeTitle(nodes: ContentNode[], documentTitle?: string): string | undefined {
  const index = nodes.findIndex((node) => node.kind !== "text" || node.text.trim() !== "");
  const first = nodes[index];
  if (first?.kind !== "element") return;
  if (["article", "main", "section", "div"].includes(first.tag)) return takeTitle(first.children, documentTitle);
  if (first.tag !== "h1" || Object.keys(first.props).length !== 0 || first.children.length !== 1) return;
  const text = first.children[0];
  if (text?.kind !== "text" || (documentTitle && documentTitle !== text.text.trim())) return;
  nodes.splice(index, 1);
  return text.text.trim();
}

/** Parse inert HTML as data. Never load the file as a module or mount it in a browser. */
export async function importPage(file: string, title?: string): Promise<ContentResult> {
  const diagnostics: Diagnostic[] = [];
  const failed = { markup: "", blocks: [], diagnostics };
  const resolved = path.resolve(file);
  const location = (at?: { startLine: number; startCol: number } | null): SourceLocation =>
    ({ file: resolved, line: at?.startLine ?? 1, column: at?.startCol ?? 1 });
  let input: string;
  try {
    input = new TextDecoder("utf-8", { fatal: true }).decode(await readFile(file));
  } catch (error) {
    diagnostics.push({ code: "not_content", severity: "error", message: String(error), loc: location() });
    return failed;
  }
  // Fragment parsing silently drops attributes on html/head/body.
  const head: PageHead = {};
  const document = parse(input, {
    sourceCodeLocationInfo: true,
    onParseError(error) {
      if (error.code !== "missing-doctype") diagnostics.push({
        code: "not_content", severity: "error", message: `Invalid HTML (${error.code}).`, loc: location(error),
      });
    },
  });
  function convert(node: Html.ChildNode, preserveSpace: boolean): ContentNode[] {
    // Gutenberg treats newlines in rich text as hard breaks. HTML indentation
    // is collapsible whitespace except inside preformatted content.
    if ("value" in node) return [{ kind: "text", text: preserveSpace ? node.value : node.value.replace(/[ \t\n\r\f]+/g, " ") }];
    const pos = node.sourceCodeLocation;
    const loc = location(pos);
    if (!("tagName" in node)) {
      if (node.nodeName === "#documentType" && node.name === "html" && !node.publicId && !node.systemId) return [];
      diagnostics.push({ code: "unmappable_element", severity: "error", message: "Only an HTML5 doctype is supported. Remove comments and other declarations.", loc });
      return [];
    }
    const tag = node.tagName;
    if (node.parentNode?.nodeName === "head") {
      const problem = readHead(node, head);
      if (problem) diagnostics.push({ code: "unmappable_element", severity: "error", message: problem, loc });
      return [];
    }
    const preserve = preserveSpace || tag === "pre";
    const children = node.childNodes.flatMap((child) => convert(child, preserve));
    if (!preserve && !isInlineTag(tag)) {
      const first = children[0];
      const last = children.at(-1);
      if (first?.kind === "text") first.text = first.text.replace(/^ /, "");
      if (last?.kind === "text") last.text = last.text.replace(/ $/, "");
    }
    if (["html", "head", "body"].includes(tag)) {
      for (const { name, value } of node.attrs) {
        const language = tag === "html" && name === "lang" && value.trim() !== "";
        diagnostics.push({
          code: language ? "layout_language" : "unmappable_element", severity: language ? "warning" : "error",
          message: language
            ? `The site controls the document language. Check that the layout uses lang="${value}".`
            : `The page cannot preserve "${name}" on <${tag}>. Move it to the layout or a supported content element.`,
          loc: location(node.sourceCodeLocation?.attrs?.[name] ?? pos),
        });
      }
      return children;
    }
    const props = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
    for (const { name, value } of node.attrs) {
      if ((isInlineTag(tag) && !inlineAttribute(tag, name))
        || (["href", "src"].includes(name) && !safeUrl(value, name === "href"))
        || (tag === "img" && ["width", "height"].includes(name) && !/^\d+$/.test(value))) {
        diagnostics.push({
          code: "unmappable_element", severity: "error", message: `Unsupported "${name}" on <${tag}>.`,
          loc: location(node.sourceCodeLocation?.attrs?.[name] ?? pos),
        });
      }
    }
    return [{ kind: "element", tag, props, children, loc }];
  }
  const nodes = document.childNodes.flatMap((node) => convert(node, false));
  const pageTitle = title?.trim() ?? takeTitle(nodes, head.title) ?? head.title;
  if (!pageTitle) diagnostics.push({
    code: "not_content", severity: "error", message: "The page needs a title.",
    hint: "Provide a <title>, start with a plain <h1> or set --title.", loc: location(),
  });
  const result = await compileNodes(nodes, diagnostics);
  if (!result.markup) {
    if (hasErrors(result.diagnostics)) return result;
    diagnostics.push({ code: "not_content", severity: "error", message: "The page has no body content.", loc: location() });
    return failed;
  }
  const description = head.description ? `description: ${JSON.stringify(head.description)}\n` : "";
  return { ...result, markup: `---\ntitle: ${JSON.stringify(pageTitle)}\n${description}status: draft\n---\n\n${result.markup}` };
}
