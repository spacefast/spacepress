/** Inline nodes of a docs document. */
export type Inline =
  | { type: "text"; value: string }
  | { type: "strong"; children: Inline[] }
  | { type: "emphasis"; children: Inline[] }
  | { type: "code"; value: string }
  | { type: "link"; href: string; children: Inline[] }
  | { type: "kbd"; value: string }
  | { type: "break" }
  | { type: "image"; src: string; alt: string };

/** One highlighted token: its text and its color in each theme. */
export type Token = { text: string; light: string; dark: string };

/** Block nodes of a docs document. */
export type Block =
  | { type: "heading"; depth: number; id: string; children: Inline[] }
  | { type: "paragraph"; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Block[][] }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] }
  | { type: "blockquote"; children: Block[] }
  | { type: "rule" }
  | { type: "code"; lang: string; title: string | null; lines: Token[][] }
  | { type: "callout"; kind: string; children: Block[] }
  | { type: "steps"; items: { title: string; children: Block[] }[] }
  | { type: "tabs"; items: { label: string; children: Block[] }[] };

export type DocsPage = { path: string; title: string; description: string; note: string; body: Block[] };
