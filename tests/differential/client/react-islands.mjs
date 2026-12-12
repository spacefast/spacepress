// Usage: node react-islands.mjs <url>
// A React island over a page PHP rendered (tests/app_router.rs `react_islands_hydrate_server_rendered_views`):
// reads the server's markup of the view, React's static markup of the same view and props (the
// /oracle page renders it in the browser), hydrates the island, clicks it, and reports what React
// said about hydration. Prints JSON.
import { createRequire } from "node:module";
import { chromiumPath } from "./chromium.mjs";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const [url] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: chromiumPath() });
try {
  const page = await browser.newPage();
  const console = [];
  page.on("console", (m) => { if (m.type() === "warning" || m.type() === "error") console.push(m.text()); });
  page.on("pageerror", (e) => console.push(String(e)));
  page.on("response", (r) => { if (r.status() >= 400) console.push(`${r.status()} ${r.url()}`); });

  await page.goto(`${url}/oracle/`);
  await page.waitForFunction(() => document.getElementById("oracle")?.dataset.markup);
  const oracle = await page.evaluate(() => document.getElementById("oracle").dataset.markup);

  // The server's markup, before any script runs.
  const response = await page.request.get(`${url}/`);
  const html = await response.text();
  const start = html.indexOf('<section class="counter"');
  const server = html.slice(start, html.indexOf("</section>", start) + "</section>".length);

  // The button the server sent, taken before any module script runs: hydration must keep it.
  await page.addInitScript(() => {
    document.addEventListener("readystatechange", () => {
      if (document.readyState === "interactive") window.__serverButton = document.querySelector(".counter-button");
    });
  });
  await page.goto(`${url}/`);
  // Hydration is done once the effect listens: a click then counts. A client render after a
  // mismatch would replace the server's nodes, which `kept` reports.
  const button = page.locator(".counter-button");
  await page.waitForFunction(() => Array.isArray(window.__recoverable));
  const before = await page.locator(".counter-value").textContent();
  let after = before;
  for (let i = 0; i < 50 && after === before; i++) {
    await button.click();
    after = await page.locator(".counter-value").textContent();
  }
  await page.locator(".added").waitFor();
  const result = {
    server,
    oracle,
    same: server === oracle,
    before,
    after: await page.locator(".counter-title").textContent(),
    added: await page.locator(".added").textContent(),
    // Hydration kept the server's node: the button is the element the page loaded with.
    kept: await page.evaluate(() => window.__serverButton !== null && window.__serverButton === document.querySelector(".counter-button")),
    recoverable: await page.evaluate(() => window.__recoverable),
    console,
    scripts: await page.evaluate(() => [...document.querySelectorAll('script[type="module"]')].map((s) => s.src).filter((s) => s.includes("spacepress-assets"))),
  };
  // The actual SpacePress editor loads Gutenberg assets through REST. Registration alone
  // is not enough: the React adapter has to mount and survive a saved post round trip.
  const editor = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  editor.on("pageerror", (e) => console.push(String(e)));
  await editor.request.post(`${url}/wp-login.php`, {
    form: { log: "admin", pwd: "spacepress-test-admin" },
    maxRedirects: 0,
  });
  await editor.goto(`${url}/wp-admin/new/types/post/edit/1`);
  await editor.waitForFunction(() => window.wp?.data?.select("core/editor")?.getCurrentPostId?.() && wp.blocks.getBlockType("islands/guest-counter"));
  await editor.evaluate(() => {
    // Synced Markdown and older builds store a self-closing block without a rendered body.
    const [block] = wp.blocks.parse('<!-- wp:islands/guest-counter {"label":"Guests"} /-->');
    if (!block.isValid) throw new Error("Cannot insert a synced React block");
    wp.data.dispatch("core/block-editor").insertBlocks(block);
  });
  const canvas = editor.frameLocator('iframe[name="editor-canvas"]');
  const counter = (name) => canvas.getByRole("button", { name, exact: true });
  await counter("Guests: 0").click();
  await counter("Guests: 1").waitFor();
  await editor.getByRole("textbox", { name: "Label", exact: true }).fill("Visitors");
  await counter("Visitors: 1").waitFor();
  const saved = editor.waitForResponse((response) =>
    new URL(response.url()).pathname.endsWith("/wp/v2/posts/1") && ["POST", "PUT"].includes(response.request().method())
  );
  await editor.getByRole("button", { name: "Save", exact: true }).click();
  const savedPost = await saved;
  result.saveStatus = savedPost.status();
  if (!(await savedPost.json()).content.raw.includes('data-sp-ssr="1"')) {
    throw new Error("Missing rendered React block body");
  }
  // An unavailable adapter must never let Gutenberg offer to recover the
  // stored markup as invalid. Retry without reloading the document.
  const adapter = (requestUrl) => requestUrl.pathname.includes("/entrypoints/block-");
  await editor.route(adapter, (route) => route.abort());
  await editor.reload();
  const retry = editor.getByRole("button", { name: "Try Again", exact: true });
  await retry.waitFor();
  if (await editor.locator('iframe[name="editor-canvas"]').count()) {
    throw new Error("Opened editor without its React adapter");
  }
  await editor.unroute(adapter);
  await retry.click();
  await counter("Visitors: 0").click();
  await counter("Visitors: 1").waitFor();
  result.savedBlock = await editor.evaluate(() => {
    const block = wp.data.select("core/block-editor").getBlocks().find((item) => item.name === "islands/guest-counter");
    return { label: block.attributes.label, valid: block.isValid };
  });
  process.stdout.write(JSON.stringify(result));
} finally {
  await browser.close();
}
