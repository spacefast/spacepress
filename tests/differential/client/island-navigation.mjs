// Usage: node island-navigation.mjs <url>
// React islands while the WordPress router moves between pages (tests/app_router.rs
// `react_islands_survive_navigation`). Prints what each page showed as JSON.
import { launch } from "./chromium.mjs";

const [url] = process.argv.slice(2);
const browser = await launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  const at = (path) => page.waitForFunction((want) => location.pathname.replace(/(.)\/$/, "$1") + location.search === want, path);
  const shows = (selector, text) => page.waitForFunction(([css, want]) => document.querySelector(css)?.textContent === want, [selector, text], { timeout: 10000 });
  const out = {};
  await page.goto(`${url}/`);
  await page.evaluate(() => { window.mark = "first document"; });
  await shows("#add", "home 0");
  await page.click("#add");
  await shows("#add", "home 1");

  // A server page's link, to a page with plain elements where the island was, and Back.
  await page.click("#to-plain");
  await at("/plain");
  await shows("h1", "Plain page");
  out.kept = await page.textContent("#total");
  await page.click("#to-bare");
  await at("/bare");
  await shows("#later", "later 1");
  await page.goBack();
  await shows("h1", "Plain page");
  await page.click("#to-about");
  await at("/about");
  await shows("#add", "about 1");
  await page.click("#add");
  await shows("#add", "about 2");
  await shows("#later", "later 2");
  await page.goBack();
  await shows("h1", "Plain page");
  await page.goBack();
  await shows("h1", "Home page");
  await shows("#add", "home 2");
  await page.goForward();
  await shows("h1", "Plain page");
  await page.goBack();
  await shows("#add", "home 2");

  // The island's own navigation, with a search and a fragment, and Back.
  await page.click("#go-about");
  await at("/about?from=push");
  await shows("#add", "about 2");
  out.pushed = await page.evaluate(() => location.hash);
  await page.goBack();
  await shows("#add", "home 2");
  out.document = await page.evaluate(() => window.mark);

  // An address that isn't a page loads as the browser would load it.
  await page.click("#go-api");
  await at("/api/hello");
  out.api = JSON.parse(await page.evaluate(() => document.body.textContent));

  // Two pages whose last part is the same keep their own address.
  for (const path of ["/about/", "/home/about/"]) {
    const response = await fetch(url + path, { redirect: "manual" });
    out[path] = [response.status, /<h1>Nested about<\/h1>/.test(await response.text())];
  }
  out.errors = errors;
  process.stdout.write(JSON.stringify(out));
} finally {
  await browser.close();
}
