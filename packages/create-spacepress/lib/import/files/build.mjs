// Runs each page's getStaticProps and writes the page with its data, so the build can render it to HTML.
// "npm run build" and "npm run dev" start it. Its answers stay fixed until the next build.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// As in "next build". Set before any page loads, so a check for production runs here too.
process.env.NODE_ENV = "production";
const { default: pages } = await import("./pages.mjs");

const names = (route) => [...route.matchAll(/\[+(\.\.\.)?([^\]]+)\]+/g)].map(([, rest, name]) => ({ rest: Boolean(rest), name }));

/** "/posts/a" → { slug: "a" }, for paths given as text. */
function read(route, path) {
  if (typeof path !== "string") return path.params;
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
  const params = {};
  route.split("/").filter(Boolean).forEach((part, i) => {
    const [found] = names(part);
    if (found) params[found.name] = found.rest ? parts.slice(i) : parts[i];
  });
  return params;
}

/** Above this many addresses, a page's data goes in a table and its HTML waits for JavaScript. */
const MANY = 300;

const literal = (value) => JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) => `\\u${char.charCodeAt(0).toString(16)}`);

async function answer(page, params) {
  const found = await page.load.getStaticProps({ params, preview: false, draftMode: false });
  if (found.notFound) return "notFound()";
  if (found.redirect) return `redirect(${literal(found.redirect.destination)}, ${found.redirect.statusCode ?? (found.redirect.permanent ? 308 : 307)})`;
  const json = JSON.stringify({ pageProps: await found.props, route: page.route, params });
  return `return <${page.component} json={${literal(json)}} />`;
}

async function write(page) {
  const all = names(page.route);
  let body;
  let table = "";
  if (!all.length) body = `  ${await answer(page, {})};`;
  else {
    const { paths } = await page.load.getStaticPaths({ locales: [] });
    const key = all.map(({ rest, name }) => (rest ? `(params[${literal(name)}] ?? []).join("/")` : `params[${literal(name)}]`)).join(' + "\\n" + ');
    const found = [];
    for (let i = 0; i < paths.length; i += 20) found.push(...await Promise.all(paths.slice(i, i + 20).map(async (path) => { const params = read(page.route, path); return [all.map(({ name }) => [params[name] || []].flat().join("/")).join("\n"), await answer(page, params)]; })));
    // A build renders each page it can see. Past a few hundred that costs more than it saves, so those become a table.
    const props = found.map(([id, code]) => [id, /^return <\w+ json=\{("(?:\\.|[^"\\])*")\} \/>$/.exec(code)?.[1]]);
    if (found.length > MANY && props.every(([, json]) => json)) {
      table = `const pages: Record<string, string> = {\n${props.map(([id, json]) => `  ${literal(id)}: ${json},`).join("\n")}\n};\n`;
      body = `  const json = pages[${key}];\n  if (!json) notFound();\n  return <${page.component} json={json} />;`;
    } else body = [...found.map(([id, code]) => `  if (${key} === ${literal(id)}) ${code};`), "  notFound();"].join("\n");
  }
  // JSON in a literal can hold these words, so look only outside it.
  const code = body.replace(/"(?:\\.|[^"\\])*"/g, '""');
  const used = ["notFound", "redirect"].filter((name) => code.includes(`${name}(`));
  const params = all.length ? `{ params }: { params: { ${all.map(({ rest, name }) => `${literal(name)}: string${rest ? "[]" : ""}`).join("; ")} } }` : "";
  const text = [
    "// Written by data/build.mjs. Change this page's getStaticProps instead.",
    ...(used.length ? [`import { ${used.join(", ")} } from "spacepress/app";`] : []),
    ...(code.includes(`<${page.component}`) ? [`import { ${page.component} } from ${literal(page.from)};`] : []),
    page.metadata,
    ...(table ? [table] : []),
    `export default function Page(${params}) {`, body, "}", "",
  ].join("\n");
  await mkdir(dirname(page.out), { recursive: true });
  await writeFile(page.out, text);
}

for (const [i, result] of (await Promise.allSettled(pages.map(write))).entries()) {
  if (result.status === "fulfilled") continue;
  console.error(`${pages[i].route}: getStaticProps failed. ${result.reason?.stack ?? result.reason}`);
  process.exitCode = 1;
}
