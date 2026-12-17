// "spacepress/app" content helpers: headings(), blocks(), footnotes(), apiReference(), <Content components>, and hierarchical db.<kind>.nav()/pager().
import {
  Content,
  headings,
  blocks,
  footnotes,
  apiReference,
  type NavItem,
  type Heading,
  type Footnote,
  type AccordionBlock,
  type CodeBlock,
  type ParsedBlock,
  type CodeComponentProps,
  type AccordionComponentProps,
  type FootnotesComponentProps,
  type QuoteComponentProps,
  type TableComponentProps,
  type ReactNode,
  type ApiField,
  type ApiOperation,
} from "spacepress/app";
import { db } from "spacepress/server";

declare const item: { id: number; content: string | null };

declare function Faq(props: { items: { q: string; a: string }[] }): ReactNode;
declare function DefaultedFaq(props?: { title?: string; items?: { q: string; a: string }[] }): ReactNode;
declare function Callout(props: { type: "note" | "warning"; title?: string; children?: ReactNode }): ReactNode;
declare function CodeCard(props: CodeComponentProps): ReactNode;
declare function AccordionCard(props: AccordionComponentProps): ReactNode;
declare function FootnotesList(props: FootnotesComponentProps): ReactNode;
declare function QuoteCard(props: QuoteComponentProps): ReactNode;
declare function TableCard(props: TableComponentProps): ReactNode;

export async function docsPage(): Promise<string[]> {
  const tree: NavItem[] = await db.topics.nav(item);
  const { prev, next } = await db.topics.pager(item.id);
  const toc: Heading[] = headings(item);
  const out: string[] = tree.flatMap((a) => [a.title, ...a.children.map((b) => b.href)]);
  if (prev) out.push(prev.href);
  if (next) out.push(next.title);
  for (const h of toc) {
    const depth: 2 | 3 = h.depth;
    out.push(`${depth}#${h.id}`);
  }
  // @ts-expect-error: a pager link has no children
  out.push(String(prev?.children));
  // @ts-expect-error: headings() is not a promise
  void headings(item).then;
  return out;
}

export function documentQueries(): string[] {
  const accs: AccordionBlock[] = blocks(item, "core/accordion");
  const codes: CodeBlock[] = blocks(item, "core/code");
  const quotes: ParsedBlock[] = blocks(item, "core/quote");
  const faqs = blocks(item, Faq);
  const defaultedFaqs = blocks(item, DefaultedFaq);
  const callouts = blocks(item, Callout);
  const notes: Footnote[] = footnotes(item);

  const out: string[] = [];
  for (const df of defaultedFaqs) {
    out.push(df.title ?? "");
  }
  for (const acc of accs) {
    for (const entry of acc.items) {
      out.push(`${entry.id}:${entry.heading}:${entry.content}`);
    }
  }
  for (const code of codes) {
    out.push(`${code.language}:${code.code}:${code.title ?? ""}:${code.highlight ?? ""}`);
  }
  for (const q of quotes) {
    out.push(`${q.name}:${q.innerHtml}:${String(q.attrs.citation ?? "")}`);
  }
  for (const faq of faqs) {
    for (const qa of faq.items) {
      out.push(`${qa.q} -> ${qa.a}`);
    }
  }
  for (const c of callouts) {
    const kind: "note" | "warning" = c.type;
    const inner: string | undefined = c.innerHtml;
    out.push(`${kind}:${c.title ?? ""}:${inner ?? ""}`);
    // @ts-expect-error: children is replaced by innerHtml on extracted block data
    void c.children;
  }
  for (const fn of notes) {
    out.push(`${fn.id}:${fn.content}`);
  }
  // @ts-expect-error: blocks() requires a block name with namespace/name or a component
  blocks(item, "accordion");
  // @ts-expect-error: blocks() is not a promise
  void blocks(item, "core/code").then;
  // @ts-expect-error: footnotes() is not a promise
  void footnotes(item).then;

  void Content({ value: item.content, for: item });
  void Content({
    value: item.content,
    for: item,
    components: {
      code: CodeCard,
      accordion: AccordionCard,
      footnotes: FootnotesList,
      quote: QuoteCard,
      table: TableCard,
      "core/code": ({ code, language, html }) => `${language}:${code}:${html}`,
      "vendor/card": ({ name, attrs, innerHtml, html }) => {
        const blockName: string = name;
        const raw: Record<string, unknown> = attrs;
        return `${blockName}:${innerHtml}:${html}:${String(raw.label ?? "")}`;
      },
    },
  });
  void Content({
    value: item.content,
    components: {
      // @ts-expect-error: unknown short key without namespace/name
      bogus: () => null,
    },
  });

  return out;
}

export function reference(): string[] {
  const api = apiReference();
  const partner = apiReference("partner-api.json");
  const ops: ApiOperation[] = api.tags.flatMap((t) => t.operations);
  const fields: ApiField[] = ops.flatMap((o) => [...o.params, ...o.body, ...o.responses.flatMap((r) => r.fields)]);
  const lines = fields.map((f) => `${"  ".repeat(f.depth)}${f.name}: ${f.type}${f.required ? "" : "?"} ${f.constraints.join(", ")} ${f.in}`);
  // @ts-expect-error: a source is a path, not a document
  apiReference({ openapi: "3.1.0" });
  // @ts-expect-error: apiReference() is not a promise
  void api.then;
  return [api.title, api.server, partner.version, ...ops.map((o) => `${o.method} ${o.path} ${o.slug} ${o.curl}`), ...lines];
}
