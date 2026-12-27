// Runs each page's getStaticProps and writes the page with its data, so the build can render it to HTML.
// "npm run build" and "npm run dev" start it. A page with `live` in data/pages.mjs can load its data again on the
// site, as `revalidate` and `fallback` ask. The answers of any other page stay fixed until the next build.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// As in "next build". Set before any page loads, so a check for production runs here too.
process.env.NODE_ENV = "production";
const { default: pages } = await import("./pages.mjs");
const built = Date.now();
const started = Math.floor(built / 1000);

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

/** The params as the site gives them: in the route's order, as text, without an empty `[[...rest]]`. */
const tidy = (all, params) => Object.fromEntries(all.flatMap(({ rest, name }) => {
  const parts = [params[name] || []].flat().map(String);
  return parts.length ? [[name, rest ? parts : parts[0]]] : [];
}));

/** An address as an object's key. `"__proto__": x` would set the prototype instead. */
const named = (id) => (id === "__proto__" ? '["__proto__"]' : literal(id));

/** Above this many addresses, a page's data goes in a table and its HTML waits for JavaScript. */
const MANY = 300;

const literal = (value) => JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) => `\\u${char.charCodeAt(0).toString(16)}`);

async function answer(page, params) {
  const found = await page.load.getStaticProps({ params, preview: false, draftMode: false });
  // When the site loads it again, in Unix seconds. -1 is never.
  const seconds = Math.ceil(Number(found.revalidate) || 0);
  const until = seconds > 0 ? started + seconds : -1;
  if (found.notFound) return { until, code: "notFound()" };
  if (found.redirect) return { until, code: `redirect(${literal(found.redirect.destination)}, ${found.redirect.statusCode ?? (found.redirect.permanent ? 308 : 307)})` };
  const json = JSON.stringify({ pageProps: await found.props, route: page.route, params });
  return { until, code: `return <${page.component} json={${literal(json)}} />` };
}

async function write(page) {
  const all = names(page.route);
  let body;
  let table = "";
  let wanted;
  // When the build's answer for an address is out of date.
  let until;
  if (!all.length) {
    const own = await answer(page, {});
    until = own.until;
    wanted = until > 0;
    body = `  ${own.code};`;
  } else {
    const { paths, fallback } = await page.load.getStaticPaths({ locales: [] });
    const key = all.map(({ rest, name }) => (rest ? `(params[${literal(name)}] ?? []).join("/")` : `params[${literal(name)}]`)).join(' + "\\n" + ');
    const found = [];
    for (let i = 0; i < paths.length; i += 20) found.push(...await Promise.all(paths.slice(i, i + 20).map(async (path) => { const params = tidy(all, read(page.route, path)); return [all.map(({ name }) => [params[name] ?? []].flat().join("/")).join("\n"), await answer(page, params)]; })));
    // A build renders each page it can see. Past a few hundred that costs more than it saves, so those become a table.
    const props = found.map(([id, { code }]) => [id, /^return <\w+ json=\{("(?:\\.|[^"\\])*")\} \/>$/.exec(code)?.[1]]);
    if (found.length > MANY && props.every(([, json]) => json)) {
      table = `const pages: Record<string, string> = {\n${props.map(([id, json]) => `  ${named(id)}: ${json},`).join("\n")}\n};\n`;
      body = `  const json = Object.hasOwn(pages, ${key}) ? pages[${key}] : undefined;\n  if (!json) notFound();\n  return <${page.component} json={json} />;`;
    } else body = [...found.map(([id, { code }]) => `  if (${key} === ${literal(id)}) ${code};`), "  notFound();"].join("\n");
    wanted = Boolean(fallback) || found.some(([, own]) => own.until > 0);
    if (wanted && page.live) {
      table += `/** When the build's answer for each address is out of date, in Unix seconds. -1 is never. */\nconst fresh: Record<string, number> = {\n${found.map(([id, own]) => `  ${named(id)}: ${own.until},`).join("\n")}\n};\n`;
      // 0 has the site load an address the build didn't. Without fallback, that one is not found.
      until = `Object.hasOwn(fresh, ${key}) ? fresh[${key}] ?? 0 : ${fallback ? 0 : -1}`;
    }
  }
  const live = wanted && page.live;
  if (live) body = `${page.live.code}${body}`;
  if (wanted && !live) console.warn(`${page.route}: its getStaticProps only runs before the build, so its data stays as in this build${all.length ? ", and other addresses answer 404" : ""}.`);
  // JSON in a literal can hold these words, so look only outside it.
  const code = body.replace(/"(?:\\.|[^"\\])*"/g, '""');
  const used = ["notFound", "redirect"].filter((name) => code.includes(`${name}(`));
  const passed = [...(all.length ? [["params", `{ ${all.map(({ rest, name }) => `${literal(name)}: string${rest ? "[]" : ""}`).join("; ")} }`]] : []), ...(live ? [["kept", "string | null"]] : [])];
  const given = passed.length ? `{ ${passed.map(([name]) => name).join(", ")} }: { ${passed.map((item) => item.join(": ")).join("; ")} }` : "";
  const text = [
    "// Written by data/build.mjs. Change this page's getStaticProps instead.",
    ...(table ? ['/// <reference lib="es2022.object" />'] : []),
    ...(used.length ? [`import { ${used.join(", ")} } from "spacepress/app";`] : []),
    ...(code.includes(`<${page.component}`) ? [`import { ${page.component} } from ${literal(page.from)};`] : []),
    ...(live ? [live.imports] : []),
    page.metadata,
    ...(table ? [table] : []),
    ...(live ? [page.live.kept.replace("BUILT", () => built).replace("UNTIL", () => until), ""] : []),
    `export default function Page(${given}) {`, body, "}", "",
  ].join("\n");
  await mkdir(dirname(page.out), { recursive: true });
  await writeFile(page.out, text);
}

for (const [i, result] of (await Promise.allSettled(pages.map(write))).entries()) {
  if (result.status === "fulfilled") continue;
  console.error(`${pages[i].route}: getStaticProps failed. ${result.reason?.stack ?? result.reason}`);
  process.exitCode = 1;
}
