import { decodeHTML as decode } from "entities";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { build, type Plugin } from "esbuild";
import ts from "typescript";
import { tag, uniqueKey, type Page } from "./import-page.ts";

// The entry directory is the import boundary, including through CSS and
// symlinks. Never let esbuild's JSON/text loaders publish arbitrary files.
function browserModules(root: string): Plugin {
  function check(file: string) {
    const relative = path.relative(root, file);
    const privatePath = relative.split(path.sep).some((part) =>
      part.startsWith(".") || /(?:^|[.-])(?:node_modules|env|private|secrets?|credentials|server)(?:[.-]|$)/i.test(part));
    if (path.isAbsolute(relative) || privatePath || !/\.(?:[cm]?[jt]s|[jt]sx|css)$/i.test(file))
      throw new Error("Import only browser modules inside the entry directory.");
  }
  return {
    name: "browser-modules",
    setup(builder) {
      builder.onLoad({ filter: /.*/, namespace: "file" }, async ({ path: file }) => {
        check(file);
        const resolved = await realpath(file);
        check(resolved);
        const contents = await readFile(resolved, "utf8");
        if (contents.includes("use server") && !file.endsWith(".css"))
          checkBrowser(ts.createSourceFile(file, contents, ts.ScriptTarget.Latest));
        return { contents, loader: "default" };
      });
    },
  };
}

function checkBrowser(tree: ts.SourceFile) {
  for (const statement of tree.statements) {
    if (!ts.isExpressionStatement(statement) || !ts.isStringLiteral(statement.expression)) break;
    if (statement.expression.text === "use server")
      throw new Error("Choose a browser component. Server code cannot become an island.");
  }
}

const attributeKey = /^(?:title|headline|heading|subtitle|label|description|body|text|src|href|alt|image|caption|url)$/i;

// Only a homogeneous list of literal copy can move to page content. An ID,
// computed field, spread or mixed record makes the whole list code-owned.
function literalList(array: ts.ArrayLiteralExpression) {
  const values: (string | Record<string, string>)[] = [];
  let type: string | undefined;
  for (const item of array.elements) {
    let shape: string;
    if (ts.isStringLiteralLike(item)) {
      shape = "string";
      values.push(item.text);
    } else if (ts.isObjectLiteralExpression(item) && item.properties.length) {
      const row: Record<string, string> = {};
      for (const prop of item.properties) {
        if (!ts.isPropertyAssignment(prop) || !(ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) ||
            !(attributeKey.test(prop.name.text) || /^(?:name|price|quote|author)$/i.test(prop.name.text)) || !ts.isStringLiteralLike(prop.initializer)) return;
        row[prop.name.text] = prop.initializer.text;
      }
      shape = "{ " + Object.keys(row).sort().map((key) => key + ": string").join("; ") + " }";
      values.push(row);
    } else return;
    if (type && type !== shape) return;
    type = shape;
  }
  if (type) return { values, type: type + "[]" };
}

// Only follow the item into rendered JSX. A handler, conditional or computed
// attribute may treat those same strings as identifiers or application state.
function rendersCopy(callback: ts.ArrowFunction | ts.FunctionExpression) {
  const item = callback.parameters[0]?.name;
  if (!item || callback.parameters.length > 2) return false;
  const names = new Set<string>();
  if (ts.isIdentifier(item)) names.add(item.text);
  else if (ts.isObjectBindingPattern(item)) {
    for (const field of item.elements) {
      if (!ts.isIdentifier(field.name) || field.dotDotDotToken || field.initializer) return false;
      names.add(field.name.text);
    }
  } else return false;
  let visible = false;
  let safe = true;
  function check(node: ts.Node) {
    if (ts.isIdentifier(node) && names.has(node.text)) {
      const parent = node.parent;
      if (ts.isPropertyAccessExpression(parent) && parent.name === node || ts.isJsxAttribute(parent) && parent.name === node) return;
      const expr = ts.isPropertyAccessExpression(parent) ? parent.parent : parent;
      if (!ts.isJsxExpression(expr)) safe = false;
      else if (!ts.isJsxAttribute(expr.parent)) visible = true;
      else if (attributeKey.test(expr.parent.name.getText())) visible = true;
      else if (expr.parent.name.getText() !== "key") safe = false;
    }
    ts.forEachChild(node, check);
  }
  check(callback.body);
  return safe && visible;
}

export async function reactPage(file: string, source: string, files: Map<string, string | Uint8Array>): Promise<Page> {
  const root = await realpath(path.dirname(file));
  // Resolve local imports without executing any modules. The generated island
  // owns the entry, and the original hook/component tree stays mounted.
  const bundle = await build({
    stdin: { contents: source, resolveDir: root, loader: "tsx", sourcefile: path.basename(file) },
    absWorkingDir: root, tsconfigRaw: {}, preserveSymlinks: true, plugins: [browserModules(root)],
    bundle: true, write: false, format: "esm", jsx: "preserve", packages: "external",
    outdir: "imported", logLevel: "silent", metafile: true, platform: "browser",
  });
  const js = bundle.outputFiles.find((item) => item.path.endsWith(".js"))!;
  source = js.text;
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  checkBrowser(tree);
  type Fn = ts.FunctionDeclaration | ts.ArrowFunction | ts.FunctionExpression;
  const functions = new Map<string, Fn>();
  const aliases = new Map<string, string>();
  let entry: string | undefined;
  const edits: { start: number; end: number; value: string }[] = [];
  for (const statement of tree.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name && statement.body)
      functions.set(statement.name.text, statement);
    if (ts.isVariableStatement(statement)) for (const decl of statement.declarationList.declarations) {
      const init = decl.initializer;
      if (!init || !ts.isIdentifier(decl.name)) continue;
      if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) functions.set(decl.name.text, init);
      if (ts.isIdentifier(init)) aliases.set(decl.name.text, init.text);
    }
    if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
      const match = statement.exportClause.elements.find((item) => item.name.text === "default");
      if (match) entry = match.propertyName?.text;
      replace(statement, "");
    }
  }
  if (entry) entry = aliases.get(entry) ?? entry;
  const component = entry && functions.get(entry);
  if (!entry || !component || !component.body || component.parameters.length || component.asteriskToken ||
      component.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.AsyncKeyword))
    throw new Error("Choose a default React page function without parameters. Keep loaders and server data outside the page.");
  const declared = ts.isFunctionDeclaration(component) ? component : component.parent.parent.parent;
  if (!ts.isFunctionDeclaration(declared) && (!ts.isVariableStatement(declared) || declared.declarationList.declarations.length !== 1))
    throw new Error("Use a standalone default page component.");
  let name = entry;
  if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
    name = "ImportedPage";
    while (source.includes(name)) name += "View";
  }
  let props = "pageCopy";
  while (source.includes(props)) props += "_";
  const values = new Map<string, unknown>();
  const types = new Map<string, string>();
  function replace(node: ts.Node, value: string) {
    edits.push({ start: node.getStart(tree), end: node.end, value });
  }
  function lift(label: string, value: unknown, type = "string") {
    const key = uniqueKey(values, label);
    values.set(key, value);
    types.set(key, type);
    return props + "." + key;
  }

  // A named list must have exactly one declaration and one use. If the
  // binding is shadowed or shared with logic, leave its source untouched.
  const body = component.body;
  const arrays = new Map<string, ts.ArrayLiteralExpression>();
  const uses = new Map<string, number>();
  function collect(node: ts.Node) {
    if (ts.isExportDeclaration(node)) return;
    if (ts.isIdentifier(node)) uses.set(node.text, (uses.get(node.text) ?? 0) + 1);
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer &&
        ts.isArrayLiteralExpression(node.initializer) && ts.isVariableDeclarationList(node.parent) && ts.isVariableStatement(node.parent.parent) &&
        node.parent.declarations.length === 1 && (node.parent.parent.parent === tree || node.parent.parent.parent === body))
      arrays.set(node.name.text, node.initializer);
    ts.forEachChild(node, collect);
  }
  collect(tree);
  function visit(node: ts.Node) {
    // A nested handler or helper does not necessarily render on the page.
    if (ts.isFunctionLike(node)) return;
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const element = ts.isJsxElement(node) ? node.openingElement : node;
      if (/^(script|style|link|iframe|textarea|code|pre)$/.test(element.tagName.getText(tree))) return;
    }
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === "map") {
      const list = node.expression.expression;
      const callback = node.arguments[0];
      const key = ts.isIdentifier(list) ? list.text : "items";
      const array = ts.isArrayLiteralExpression(list) ? list : ts.isIdentifier(list) && uses.get(key) === 2 ? arrays.get(key) : undefined;
      if (array && callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) && rendersCopy(callback)) {
        const data = literalList(array);
        if (data) {
          if (array !== list) replace(array.parent.parent.parent, "");
          const label = /^[a-z][A-Za-z0-9]*$/.test(key) && !/^(?:key|ref|children)$/.test(key) ? key : "items";
          replace(list, lift(label, data.values, data.type));
        }
      }
      if (callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback))) visit(callback.body);
      return;
    }
    if (ts.isJsxText(node)) {
      // Preserve JSX's line folding and HTML entity decoding.
      const text = node.text.split(/\r?\n/).map((line, i, lines) => {
        if (i) line = line.trimStart();
        if (i + 1 < lines.length) line = line.trimEnd();
        return line;
      }).filter(Boolean).join(" ");
      if (!text.trim()) return;
      const parent = ts.isJsxElement(node.parent) ? node.parent.openingElement.tagName.getText(tree) : "";
      const label = /^h[1-6]$/.test(parent) ? "heading" : parent === "a" ? "linkLabel" : "text";
      edits.push({ start: node.pos, end: node.end, value: "{" + lift(label, decode(text)) + "}" });
      return;
    }
    if (ts.isJsxAttribute(node)) {
      const key = node.name.getText(tree);
      const init = node.initializer;
      if (init && attributeKey.test(key)) {
        if (ts.isStringLiteral(init)) replace(init, "{" + lift(key, decode(init.text)) + "}");
        if (ts.isJsxExpression(init) && init.expression && ts.isStringLiteralLike(init.expression))
          replace(init.expression, lift(key, init.expression.text));
      }
      return;
    }
    if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteralLike(node.expression)) {
      replace(node.expression, lift("text", node.expression.text));
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(component.body);
  const signature = [...types].map(([key, type]) => key + ": " + type).join("; ");
  const parameter = props + ": { " + signature + " }";
  // Keep the JSX in the exported block so the editor transform sees the
  // original field paths, including inside list render callbacks.
  const alias = name !== entry && (uses.get(entry) ?? 0) > 1 ? "const " + entry + " = " + name + ";\n" : "";
  const header = alias + "export function " + name + "(" + parameter + ") ";
  edits.push({ start: declared.getStart(tree), end: body.getStart(tree), value: header + (ts.isBlock(body) ? "" : "{ return (") });
  edits.push({ start: body.end, end: declared.end, value: ts.isBlock(body) ? "" : "); }" });
  // The edits never overlap, so one pass in source order writes them all. Edits that start at one
  // place go in the reverse of the order they were made, as applying them back to front did.
  const parts: string[] = [];
  let cursor = 0;
  for (const edit of edits.sort((a, b) => b.start - a.start).reverse()) {
    parts.push(source.slice(cursor, edit.start), edit.value);
    cursor = edit.end;
  }
  source = parts.join("") + source.slice(cursor);
  const imports = new Set<string>();
  for (const output of Object.values(bundle.metafile.outputs)) for (const item of output.imports) {
    if (item.external && !/^react(?:-dom)?(\/|$)/.test(item.path)) imports.add(item.path);
  }
  const css = bundle.outputFiles.find((item) => item.path.endsWith(".css"));
  if (css) files.set("sp/app/page.css", css.text);
  files.set("package.json", JSON.stringify({ private: true, dependencies: { react: "^19.0.0", "react-dom": "^19.0.0" } }, null, 2) + "\n");
  const warnings = ["Install React dependencies in the new project before building."];
  if (imports.size) warnings.push("Also install the original packages for " + [...imports].join(", "));
  const components = '"use client";\nexport const islandRuntime = "react";\n' + source;
  return { components, tags: [tag(name, values)], imports: css ? 'import "./page.css";\n' : "", layout: "{children}",
    title: name === entry ? name : "Home", fields: values.size, warnings };
}
