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
  // Preview navigation loads the destination script inside the embedded document.
  const hostUrl = page.url();
  await page.setContent('<iframe src="/"></iframe>');
  const preview = page.frameLocator("iframe");
  await preview.getByRole("link", { name: "See reference" }).click();
  const destination = preview.locator("#oracle[data-markup]");
  await destination.waitFor({ state: "attached" });
  result.embeddedUrl = await destination.evaluate((element) => element.ownerDocument.location.href);
  result.keptParent = page.url() === hostUrl;
  process.stdout.write(JSON.stringify(result));
} finally {
  await browser.close();
}
