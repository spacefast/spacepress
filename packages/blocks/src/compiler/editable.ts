import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parse, type DefaultTreeAdapterTypes as Html } from "parse5";
import { safeUrl, tag, uniqueKey, type Page } from "./import-page.ts";

type Files = Map<string, string | Uint8Array>;
const webFile = /\.(?:html?|css|js|mjs|json|woff2?|ttf|otf|svg|jpe?g|png|gif|webp|avif|ico|mp[34]|webm|ogg|wav|pdf)$/i;
const assetName = (file: string) => file.replace(/^wp-content\//, "imported-content/");
const rewrite = (source: string) => source.replace(/(^|[\s'"`(=])\/wp-content\//g, "$1/imported-content/");

// Only an explicitly supplied public directory can contribute public files.
async function assets(root: string, entry: string, files: Files) {
  // Walk first, in order, so a collision is found before anything is read; then read them all at once.
  const found: { key: string; filename: string; text: boolean }[] = [];
  const keys = new Set(files.keys());
  async function walk(prefix: string) {
    for (const dirent of await readdir(path.join(root, prefix), { withFileTypes: true })) {
      const name = dirent.name;
      if (name.startsWith(".") || name === "node_modules" || name.includes("\\")) continue;
      const relative = prefix + name;
      const filename = path.join(root, relative);
      if (dirent.isDirectory()) await walk(relative + "/");
      if (!dirent.isFile() || filename === entry || !webFile.test(name) ||
        /^(?:index\.html?|package(?:-lock)?\.json|tsconfig\.json)$/i.test(relative)) continue;
      const key = "public/" + assetName(relative);
      if (keys.has(key)) throw new Error("Asset name collision at " + relative);
      keys.add(key);
      found.push({ key, filename, text: /\.(?:html?|css|m?js)$/i.test(name) });
    }
  }
  await walk("");
  const data = await Promise.all(found.map(({ filename }) => readFile(filename)));
  for (const [index, { key, text }] of found.entries()) files.set(key, text ? rewrite(data[index]!.toString("utf8")) : data[index]!);
}

const attr = (node: Html.Element, key: string) => node.attrs.find((item) => item.name === key)?.value;
const element = (node: Html.ChildNode): node is Html.Element => "tagName" in node;
const elementChildren = (node: Html.ParentNode) => node.childNodes.filter(element);
const voidTags = new Set("area br col embed hr img input source track wbr".split(" "));
const aliases: Record<string, string> = { class: "className", for: "htmlFor", tabindex: "tabIndex", novalidate: "noValidate", maxlength: "maxLength", readonly: "readOnly", autocomplete: "autoComplete" };
const labels: Record<string, string> = { h1: "headline", h2: "heading", p: "body", a: "linkLabel", button: "label", li: "item" };

// Restore direct-child selectors before deferred scripts start. Duplicating
// a section must not give the new instance the first instance's IDs or URL.
function layoutScript(body: Html.Element) {
  const attrs = Object.fromEntries(body.attrs.filter(({ name }) => name === "class" || name.startsWith("data-")).map(({ name, value }) => [name, value]));
  return `(() => {
  const shell = document.querySelector('div.sp-import');
  const content = shell?.querySelector('.wp-block-post-content');
  if (!content) return;
  const ids = new Set();
  const slugs = new Set();
  function unique(used, name) {
    let candidate = name;
    for (let i = 2; used.has(candidate); i++) candidate = (name || 'section') + '-' + i;
    used.add(candidate);
    return candidate;
  }
  for (const section of content.children) {
    if (section.hasAttribute('data-slug')) section.dataset.slug = unique(slugs, section.dataset.slug);
    const changed = new Map();
    for (const node of [section, ...section.querySelectorAll('[id]')]) {
      if (!node.id) continue;
      const id = unique(ids, node.id);
      if (id !== node.id) changed.set(node.id, id);
      node.id = id;
    }
    if (!changed.size) continue;
    for (const node of [section, ...section.querySelectorAll('[for],[href],[aria-labelledby],[aria-describedby],[aria-controls]')]) {
      for (const key of ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls']) {
        const value = node.getAttribute(key);
        if (value) node.setAttribute(key, value.split(' ').map(id => changed.get(id) || id).join(' '));
      }
      const href = node.getAttribute('href');
      if (href?.startsWith('#') && changed.has(href.slice(1))) node.setAttribute('href', '#' + changed.get(href.slice(1)));
    }
  }
  content.parentElement.querySelector(':scope > .wp-block-post-title')?.remove();
  content.replaceWith(...content.childNodes);
  shell.replaceWith(...shell.childNodes);
  for (const [key, value] of Object.entries(${JSON.stringify(attrs)})) {
    if (key === 'class') document.body.classList.add(...value.split(/\\s+/).filter(Boolean));
    else document.body.setAttribute(key, value);
  }
})();
`;
}

function htmlPage(source: string, files: Files): Page {
  const document = parse(rewrite(source));
  const html = elementChildren(document).find((node) => node.tagName === "html")!;
  const head = elementChildren(html).find((node) => node.tagName === "head")!;
  const body = elementChildren(html).find((node) => node.tagName === "body")!;
  const mains = elementChildren(body).filter((node) => node.tagName === "main");
  const content = mains.length === 1 ? mains[0]! : body;
  const warnings = new Set<string>();
  const components: string[] = [];
  const tags: string[] = [];
  const names = new Set<string>();
  const scripts: { src: string; strategy: string }[] = [];
  const css: string[] = [];
  let fields = 0;
  let title = "Home";

  function resource(node: Html.Element) {
    const local = (url: string) => {
      const resolved = URL.parse(url, "https://local.invalid/");
      return resolved?.origin === "https://local.invalid" && files.has("public" + resolved.pathname) ? resolved.pathname : null;
    };
    const text = node.childNodes.map((child) => "value" in child ? child.value : "").join("");
    if (node.tagName === "title" && text.trim()) title = text.trim();
    if (node.tagName === "style") css.push(text);
    if (node.tagName === "link" && attr(node, "rel") === "stylesheet") {
      const url = local(attr(node, "href") ?? "");
      if (!url) warnings.add("Skipped a stylesheet outside the supplied assets.");
      else {
        const base = path.posix.dirname(url);
        css.push(String(files.get("public" + url)).replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, quote, file) =>
          /^(?:[a-z]+:|\/|#)/i.test(file) ? match : "url(" + quote + path.posix.resolve(base, file) + quote + ")"));
      }
    }
    if (node.tagName === "script") {
      const url = local(attr(node, "src") ?? "");
      if (url && node.attrs.every(({ name }) => ["src", "defer"].includes(name))) scripts.push({ src: url, strategy: "defer" });
      else warnings.add("Skipped inline, module or external scripts. Review interactions before publishing.");
    }
  }
  for (const node of elementChildren(head)) resource(node);

  function render(node: Html.ChildNode, values?: Map<string, string>, parent = ""): string {
    function prop(key: string, value: string) {
      if (!values) return JSON.stringify(value);
      const id = uniqueKey(values, key);
      values.set(id, value);
      return "copy." + id;
    }
    if ("value" in node) {
      const text = /^(pre|code|textarea)$/.test(parent) ? node.value : node.value.replace(/[ \t\n\r\f]+/g, " ");
      if (!text.trim()) return text && parent ? " " : "";
      return "{" + prop(Object.hasOwn(labels, parent) ? labels[parent]! : "text", text) + "}";
    }
    if (!element(node)) return "";
    const name = node.tagName;
    if (/^(script|style|link)$/.test(name)) {
      resource(node);
      return "";
    }
    if (/^(title|meta|base|noscript|template|embed|object|plaintext|xmp|noembed|noframes)$/.test(name) || !/^[a-z][a-zA-Z0-9-]*$/.test(name)) {
      warnings.add("Omitted unsupported <" + name + ">.");
      return "";
    }
    let open = "<" + name;
    for (const { name: key, value } of node.attrs) {
      if (!/^[a-zA-Z][\w-]*$/.test(key) || /^(on|dangerouslysetinnerhtml$|srcdoc$|ref$|key$|children$)/i.test(key)) {
        warnings.add("Omitted unsupported attributes or inline event handlers.");
        continue;
      }
      if (/^(href|src|action|formaction|poster|data-src|data-defer-src)$/i.test(key) && !safeUrl(value, true)) {
        warnings.add("Omitted a URL with an unsupported scheme.");
        continue;
      }
      let attribute = Object.hasOwn(aliases, key) ? aliases[key]! : key;
      let expression = JSON.stringify(value);
      if (key === "style") {
        const declarations = value.split(";").map((pair) => pair.trim()).filter(Boolean);
        expression = JSON.stringify(Object.fromEntries(declarations.filter((pair) => pair.includes(":")).map((pair) => {
          const index = pair.indexOf(":");
          return [pair.slice(0, index).trim(), pair.slice(index + 1).trim()];
        })));
      } else if (name === "img" && ["src", "data-src", "data-defer-src"].includes(key)) {
        if (key !== "src" && attr(node, "src") !== undefined) continue;
        attribute = "src";
        expression = prop("image", value);
      } else if (key === "alt" && name === "img") expression = prop("imageAlt", value);
      else if (key === "href" && name === "a") expression = prop("linkUrl", value);
      else if (key === "data-synopsis") expression = prop("slideName", value);
      else if (["disabled", "hidden", "novalidate", "required", "readonly", "multiple"].includes(key)) expression = "true";
      open += " " + attribute + "={" + expression + "}";
    }
    if (voidTags.has(name)) return open + " />";
    const children = node === content ? "{children}" : node.childNodes.map((child) => render(child, values, name)).join("");
    return open + ">" + children + "</" + name + ">";
  }

  for (const node of content.childNodes) {
    const values = new Map<string, string>();
    const jsx = render(node, values);
    if (!jsx) continue;
    const slug = element(node) && (attr(node, "id") || attr(node, "data-slug"));
    const stem = (slug || "").split(/[^a-zA-Z0-9]+/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
    let name = stem.startsWith("Section") ? stem : "Section" + (stem || (tags.length + 1));
    while (names.has(name)) name += "Copy";
    names.add(name);
    const props = [...values.keys()].map((key) => key + ": string").join("; ");
    fields += values.size;
    components.push("export function " + name + "(" + (props ? "copy: { " + props + " }" : "") + ") { return (" +
      (element(node) ? jsx : "<span>" + jsx + "</span>") + "); }");
    tags.push(tag(name, values));
  }
  const shell = content === body ? "{children}" : body.childNodes.map((node) => render(node)).join("");
  if (files.has("public/spacepress-layout.js")) throw new Error("The assets already contain spacepress-layout.js");
  files.set("public/spacepress-layout.js", layoutScript(body));
  scripts.unshift({ src: "/spacepress-layout.js", strategy: "defer" });
  files.set("sp/app/imported.css", css.join("\n") + "\n.sp-import > .wp-block-post-title, .sp-import > main > .wp-block-post-title {display:none}\ndiv.sp-import, div.sp-import .wp-block-post-content {display:contents}\n");
  const imports = 'import "./imported.css";\nexport const metadata = ' + JSON.stringify({ scripts }) + ";\n";
  return { components: components.join("\n\n"), tags, imports, layout: shell, title, fields, warnings: [...warnings] };
}

export async function editableProject(entry: string, options: { out?: string; title?: string; assets?: string; dryRun?: boolean }) {
  const files: Files = new Map();
  const file = path.resolve(entry);
  if (!options.dryRun && !options.out) throw new Error("Choose a new project directory with --out or use --dry-run.");
  if (!/\.(?:html?|jsx|tsx)$/i.test(file)) throw new Error("Expected an HTML, JSX or TSX entry file.");
  if (options.assets) await assets(path.resolve(options.assets), file, files);
  const source = await readFile(file, "utf8");
  const react = /\.[jt]sx$/i.test(file);
  // The React importer loads the TypeScript compiler, which an HTML entry never needs.
  const page = react ? await (await import("./react-page.ts")).reactPage(file, source, files) : htmlPage(source, files);
  if (!page.fields) throw new Error("No editable content found. Use a page with text, links or images.");
  const title = options.title ?? page.title;
  if (react) {
    files.set("sp/app/imported.css", ".sp-import > .wp-block-post-title {display:none}\ndiv.sp-import, div.sp-import > .wp-block-post-content {display:contents}\n");
    page.imports = 'import "./imported.css";\n' + page.imports;
  }
  files.set("spacepress.config.ts", 'export default { name: "editable-site" };\n');
  files.set("sp/schema.ts", "export {};\n");
  files.set("sp/components/Imported.tsx", page.components + "\n");
  files.set("sp/app/page.md", "---\ntitle: " + JSON.stringify(title) + "\n---\n\n" + page.tags.join("\n\n") + "\n");
  files.set("sp/app/layout.tsx", 'import type { LayoutProps } from "spacepress/app";\n' + page.imports +
    'export const template = "blank";\nexport default function Layout({ children }: LayoutProps) { return <div className="sp-import">' +
    page.layout + "</div>; }\n");
  if (!options.dryRun && options.out) {
    const out = path.resolve(options.out);
    await mkdir(out);
    for (const [relative, data] of files) {
      const target = path.resolve(out, relative);
      if (!target.startsWith(out + path.sep)) throw new Error("Invalid output path.");
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, data, { flag: "wx" });
    }
  }
  return { title, blocks: page.tags.length, fields: page.fields, warnings: page.warnings, dryRun: Boolean(options.dryRun) };
}
