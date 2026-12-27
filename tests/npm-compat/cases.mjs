import { createHash } from "node:crypto";
import { jose } from "./jose.mjs";

export const hash = (source) => createHash("sha256").update(source).digest("hex");

// Calls stay in source form so both Node and SpacePress execute the same expressions.
export const probes = [
  {
    name: "url-join",
    javascript: ["bare", "source"],
    version: "5.0.0",
    entry: "lib/url-join.js",
    binding: "urlJoin",
    format: "esm",
    body: `let invalid = ""; try { urlJoin("https://example.com", 42); } catch (error) { invalid = error.name + ":" + error.message; } const parts = ["https:", "example.com/", "/notes", "?q=tea", "?page=2"]; const joined = urlJoin(parts); return { joined, parts, variadic: urlJoin("https://example.com/", "/notes/", "#top"), file: urlJoin("file:", "/tmp", "notes.txt"), empty: urlJoin(), trailing: urlJoin("/notes/", "next///"), invalid };`,
  },
  {
    name: "just-template",
    javascript: ["bare"],
    version: "2.2.0",
    entry: "index.mjs",
    binding: "template",
    format: "esm",
    body: `return {nested: template("Hello {{user.name}} ({{count}})", {user: {name: "Ada"}, count: 2}), repeated: template("{{name}}/{{name}}", {name: "tea"}), falsy: template("{{first}}/{{no}}/{{empty}}/{{missing}}", {first: 0, no: false, empty: ""}), unicode: template("{{name}}!", {name: "école 你好"}), plain: template("Hello", {})};`,
  },
  {
    name: "clsx",
    javascript: ["source"],
    version: "2.1.1",
    entry: "dist/clsx.mjs",
    binding: "clsx",
    format: "esm",
    body: `return { basic: clsx("card", "active"), nested: clsx(["a", ["b", false]], {selected: true, hidden: false}, 0, 3), empty: clsx(false, null, undefined, "") };`,
  },
  {
    name: "escape-html",
    javascript: ["bare", "source"],
    version: "1.0.3",
    entry: "index.js",
    binding: "escapeHtml",
    format: "cjs-named-function",
    body: `return { plain: escapeHtml("hello"), markup: escapeHtml(${JSON.stringify('<b title="x">&\'你好</b>')}), empty: escapeHtml(""), number: escapeHtml(123) };`,
  },
  {
    name: "ms",
    javascript: ["bare"],
    version: "2.1.3",
    entry: "index.js",
    binding: "ms",
    format: "cjs-anonymous-function",
    body: `return { parse: ms("2 days"), negative: ms("-1.5h"), invalid: ms("nonsense") ?? null, short: ms(5400000), long: ms(5400000, {long: true}), first: ms(0) };`,
  },
  {
    name: "just-clone",
    javascript: ["bare"],
    version: "6.2.0",
    entry: "index.mjs",
    binding: "clone",
    format: "esm",
    fixture: `export function fixture() { return {set: new Set([{value: 2}]), map: new Map([["a", {value: 3}]]), date: new Date(0), pattern: /ab/gi}; }`,
    body: `const original = {title: "before", nested: {value: 1}, list: [1, 2]}; const copied = clone(original); copied.nested.value = 9; copied.list.push(3); const source = fixture(); const special = clone(source); special.map.get("a").value = 4; return {original, copied, primitive: clone(5), empty: clone({}), special: {set: Array.from(special.set), map: Array.from(special.map), sourceMap: Array.from(source.map), epoch: special.date.getTime(), pattern: special.pattern.source, flags: special.pattern.flags, matches: special.pattern.test("AB")}};`,
  },
  {
    name: "just-capitalize",
    javascript: ["bare", "source"],
    version: "3.2.0",
    entry: "index.mjs",
    binding: "capitalize",
    format: "esm",
    body: `let invalid = ""; try { capitalize(null); } catch (error) { invalid = error.name + ":" + error.message; } return { mixed: capitalize("hELLO WORLD"), empty: capitalize(""), unicode: capitalize("éCOLE"), punctuation: capitalize("!WOW"), invalid };`,
  },
  {
    // Each `typed` probe also runs as TypeScript: these annotations are all that changes in its source.
    typed: (source) => source.replace("function isNumber(num)", "function isNumber(num: unknown)"),
    name: "is-number",
    javascript: ["bare"],
    version: "7.0.0",
    entry: "index.js",
    binding: "isNumber",
    format: "cjs-anonymous-function",
    body: `return { number: isNumber(3), numericString: isNumber("3.5"), whitespace: isNumber("  "), hex: isNumber("0xff"), nan: isNumber(NaN), infinite: isNumber(Infinity), nil: isNumber(null), object: isNumber({}) };`,
  },
  {
    // Changes module variables while it writes, so it isn't a query.
    name: "feed",
    javascript: ["bare"],
    version: "4.2.2",
    entry: "lib/feed.js",
    binding: "Feed",
    named: true,
    bareOnly: true,
    action: "mutation",
    format: "cjs-package",
    body: `const at = () => new Date(Date.UTC(2026, 0, 2, 3, 4, 5));
      const make = (extra, item) => { const feed = new Feed({ id: "https://a.example/", link: "https://a.example/?a=1&b=2", title: "Beans & <peas>", description: "All ]]> of it", copyright: "© Ada", updated: at(), ...extra }); feed.addItem({ title: "One <b>&amp;</b>", link: "https://a.example/one?a=1&b=2", date: at(), description: "Text & such", ...item }); return feed; };
      const full = make({ language: "en", ttl: 60, image: "https://a.example/i.png", feed: "https://a.example/rss?x=1&y", hub: "https://hub.example/", author: { name: "Ada" } }, { id: "one", guid: "g", content: "<p>Hi</p>", author: [{ name: "Ada", email: "ada@a.example", link: "https://ada.example" }], category: [{ name: "Green", domain: "https://c.example" }], published: at(), image: "https://a.example/one.jpg" });
      full.addCategory("Food"); full.addContributor({ name: "Bo", email: "bo@a.example", link: "https://bo.example" });
      return [make({}, {}).rss2(), full.rss2(), full.atom1(), full.json1()];`,
  },
  {
    name: "yaml",
    javascript: ["bare"],
    version: "2.8.3",
    entry: "browser/index.js",
    binding: "parse",
    named: true,
    bareOnly: true,
    action: "mutation",
    format: "esm",
    body: `const texts = ["version: 1.2.3\\nfiles:\\n  - url: Beans-1.2.3.zip\\n    sha512: abc/+==\\n    size: 123456\\nreleaseDate: '2026-01-02T03:04:05.678Z'\\n", "", "hello", "a: ~\\nb: Null\\nc:\\nd: False\\ne: yes\\n", "a: 12\\nb: -3.5\\nc: 1e3\\nd: 0x1F\\ne: 0o17\\nf: 1_000\\ng: 012\\nh: 1.10\\n", "a: \\"line\\\\nnext \\\\u00e9 \\\\x41\\"\\nb: 'it''s'\\nc: \\"multi\\n  line\\n\\n  text\\"\\n", "a: |\\n  one\\n   two\\n\\n  three\\nb: >\\n  one\\n  two\\n\\n  three\\nc: |-\\n  end\\nd: |+\\n  keep\\n\\n", "a: {x: 1, y: [1, {z: 3}], \\"q r\\": 's'}\\nb: [a, b]\\n", "base: &b {x: 1}\\nuse: *b\\nlist: [&s one, *s]\\n", "a:\\n  b:\\n    - c: 1\\n      d: 2\\n    - e\\n", "a: !!str 12\\nb: !!int '3'\\n", "url: https://a.example:80/x?y=1#z\\ntime: 12:30:45\\n", "%YAML 1.2\\n---\\na: 1\\n...\\n", "a: 1\\r\\nb:\\r\\n  - x\\r\\n", "a: 1\\na: 2\\n", "a:\\n  - b\\n c: d\\n", "a: [1, 2\\n", "a: *none\\n", "a:\\n\\tb: 1\\n", "a: 1\\n---\\nb: 2\\n"];
      const read = (text, ...rest) => { try { return parse(text, ...rest); } catch (error) { return error.name + ": " + error.message; } };
      return [...texts.map((text) => read(text)), read("a: yes\\nb: 012\\n<<: {c: 1}\\n", { version: "1.1" }), read("a: 1\\nb: [2]\\n", (key, value) => typeof value === "number" ? value * 2 : value), read("a: 1\\n", { schema: "failsafe" })];`,
  },
  {
    name: "ts-dedent",
    version: "2.3.0",
    entry: "src/index.ts",
    binding: "dedent",
    format: "esm",
    body: `return {plain: dedent("plain"), multiline: dedent("\\n  hello\\n  world\\n"), empty: dedent("")};`,
  },
  {
    name: "@thi.ng/math",
    version: "5.15.17",
    entry: "safe-div.js",
    binding: "safeDiv",
    format: "esm",
    named: true,
    specifier: "@thi.ng/math/safe-div",
    typed: (source) => source.replace("(a, b)", "(a: number, b: number)"),
    body: `return {fraction: safeDiv(7, 2), first: safeDiv(7, 0), negativeZero: safeDiv(7, -0), negative: safeDiv(-7, 2)};`,
  },
  {
    name: "@thi.ng/strings",
    version: "3.12.8",
    entry: "case.js",
    binding: "upper",
    format: "esm",
    named: true,
    specifier: "@thi.ng/strings/case",
    typed: (source) => source.replaceAll("= (x)", "= (x: string)").replaceAll("= (x, delim =", "= (x: string, delim ="),
    body: `return {ascii: upper("Hello World"), empty: upper(""), unicode: upper("école 你好"), expansion: upper("Straße")};`,
  },
  jose,
];

export const popularCombined = {
  name: "popular-combined",
  javascript: ["bare", "source"],
  libraries: ["clsx", "escape-html", "just-capitalize"],
  body: `return {title: escapeHtml(capitalize('<HELLO & "WORLD">')), className: clsx("card", {active: true, hidden: false}, ["compact"])};`,
};

export const combined = {
  name: "combined",
  libraries: ["@thi.ng/math", "@thi.ng/strings"],
  body: `return {label: upper("price"), ratio: safeDiv(7, 2), first: safeDiv(7, 0), unicode: upper("école Straße"), empty: upper("")};`,
};

export const applicationCombined = {
  name: "application-combined",
  javascript: ["bare", "source"],
  libraries: ["url-join", "just-template", "escape-html"],
  body: `const cards = [{slug: "tea", title: "Tea & <scones>"}, {slug: "café", title: "Café"}];
    return cards.map(card => {
      const slug = encodeURIComponent(String(card.slug));
      return {
        href: urlJoin("https://example.com/", "/notes/", slug),
        html: template('<a href="{{href}}">{{title}}</a>', {href: urlJoin("/notes", slug), title: escapeHtml(card.title)}),
      };
    });`,
};
