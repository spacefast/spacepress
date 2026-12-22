// Runs each page's getStaticProps and writes the page with its data, so the build can render it to HTML.
// "npm run build" and "npm run dev" start it. Its answers stay fixed until the next build.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import pages from "./pages.mjs";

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

const literal = (value) => JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) => `\\u${char.charCodeAt(0).toString(16)}`);

async function answer(page, params) {
  const found = await page.load.getStaticProps({ params, preview: false, draftMode: false });
  if (found.notFound) return "notFound()";
  if (found.redirect) return `redirect(${literal(found.redirect.destination)})`;
  const json = JSON.stringify({ pageProps: await found.props, route: page.route, params });
  return `return <${page.component} json={${literal(json)}} />`;
}

async function write(page) {
  const all = names(page.route);
  let body;
  if (!all.length) body = `  ${await answer(page, {})};`;
  else {
    const { paths } = await page.load.getStaticPaths({ locales: [] });
    const cases = await Promise.all(paths.map(async (path) => {
      const params = read(page.route, path);
      const same = all.map(({ rest, name }) => `${rest ? `(params[${literal(name)}] ?? []).join("/")` : `params[${literal(name)}]`} === ${literal([params[name] ?? []].flat().join("/"))}`);
      return `  if (${same.join(" && ")}) ${await answer(page, params)};`;
    }));
    body = [...cases, "  notFound();"].join("\n");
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
