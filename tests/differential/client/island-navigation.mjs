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
  // The server's HTML shows an island's text before React answers clicks in it.
  const starts = (selector) => page.waitForFunction((css) => document.querySelector(css)?.closest("[data-sp-react-island]")?.dataset.spHydrated === "1", selector);
  const descriptions = () => page.$$eval('head meta[name="description"]', (tags) => tags.map((tag) => tag.content));
  const out = {};
  await page.goto(`${url}/`);
  await page.evaluate(() => { window.mark = "first document"; });
  await shows("#add", "home 0");
  await starts("#add");
  await page.click("#add");
  await shows("#add", "home 1");

  out.descriptions = [await descriptions()];
  // A server page's link, to a page with plain elements where the island was, and Back.
  await page.click("#to-plain");
  await at("/plain");
  await shows("h1", "Plain page");
  out.descriptions.push(await descriptions());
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
  out.descriptions.push(await descriptions());
  out.pushed = await page.evaluate(() => location.hash);
  await page.goBack();
  await shows("#add", "home 2");
  out.descriptions.push(await descriptions());
  out.document = await page.evaluate(() => window.mark);

  // An address that isn't a page loads as the browser would load it.
  await page.click("#go-api");
  await at("/api/hello");
  out.api = JSON.parse(await page.evaluate(() => document.body.textContent));

  // An island whose own element the router matches: with server HTML, and drawn by React alone.
  const mark = () => page.evaluate(() => { window.mark = "kept"; });
  await page.goto(`${url}/words/`);
  await mark();
  await page.click("#to-alone");
  await shows("#count", "first 0");
  await page.goBack();
  await shows("h1", "Words");
  await page.goForward();
  await shows("#count", "first 0");
  await starts("#count");
  await page.click("#count");
  await shows("#count", "first 1");
  // The same island with other props starts again, and shows its own items.
  const color = () => page.$eval("#count", (button) => getComputedStyle(button).color);
  out.colors = [await color()];
  await page.click("#go-two");
  await shows("#count", "second 0");
  await starts("#count");
  out.items = await page.$$eval("#items li", (all) => all.map((item) => item.textContent));
  // A stylesheet a script added still applies on the next page.
  out.colors.push(await color());
  // Back between addresses the island itself added stays in the document.
  await page.click("#shallow");
  await at("/alone/two?tab=2");
  await page.goBack();
  await at("/alone/two?tab=1");
  await page.goBack();
  await at("/alone/two");
  await shows("#count", "second 0");
  await page.goBack();
  await shows("#count", "first 0");
  await starts("#count");
  await page.click("#go-words");
  await shows("h1", "Words");
  out.alone = await page.evaluate(() => window.mark);
  await page.goto(`${url}/browser-only/`);
  await starts("#drawn");
  await mark();
  await page.click("#go-words");
  await shows("h1", "Words");
  await page.goBack();
  await shows("#drawn", "/browser-only/ words");
  out.drawn = await page.evaluate(() => [window.mark, document.querySelectorAll("#drawn").length]);

  // Back wins over a page that is still loading.
  await page.goto(`${url}/words/`);
  await page.click("#to-alone");
  await shows("#count", "first 0");
  await starts("#count");
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  await page.route((address) => address.search === "?slow", async (route) => { await held; await route.continue(); });
  await page.evaluate(() => {
    const { text } = Response.prototype;
    Response.prototype.text = async function () { const body = await text.call(this); if (this.url.endsWith("?slow")) window.slowRead = true; return body; };
  });
  const asked = page.waitForRequest((request) => request.url().endsWith("?slow"));
  await page.click("#go-slow");
  await asked;
  await page.goBack();
  await shows("h1", "Words");
  const answered = page.waitForResponse((response) => response.url().endsWith("?slow"));
  release();
  await (await answered).finished();
  // The page reads the held answer through this wrapper, so its end is known: the island's own code runs in
  // the tasks after it, and WordPress's router would change the address within them.
  await page.waitForFunction(() => window.slowRead === true);
  out.slow = await page.evaluate(async () => {
    for (let frame = 0; frame < 30; frame++) await new Promise((resolve) => requestAnimationFrame(resolve));
    return location.pathname + location.search;
  });

  // Two pages with the same components at the same places, by link, Back and Forward. A layout's
  // components keep their state. A page's start again, and a click counts on from what shows.
  const errorsBefore = errors.length;
  const texts = () => page.$$eval("#shared, #bar, #kept, #own, #item, #same, #mine, #words, #inner", (all) => all.map((one) => one.textContent));
  const ids = ["shared", "bar", "kept", "own", "item", "same", "mine", "inner"];
  const clicked = async (heading) => {
    await shows("h1", heading);
    for (const id of ids) await starts(`#${id}`);
    // The router can draw once more in the frame after a page is in.
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const before = await texts();
    for (const id of ids) await page.click(`#${id}`);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    return [before.join(", "), (await texts()).join(", ")];
  };
  await page.goto(`${url}/start/3/`);
  await mark();
  out.start = [await clicked("Start 3")];
  await page.click("#to-10");
  out.start.push(await clicked("Start 10"));
  await page.goBack();
  out.start.push(await clicked("Start 3"));
  await page.goForward();
  out.start.push(await clicked("Start 10"));
  out.startKept = [await page.evaluate(() => window.mark), await page.$$eval("[data-sp-react-island]", (all) => all.length), errors.length - errorsBefore];

  // A closed part's server text, plain elements where an island was, and a query change. An older runtime
  // prints no key, so WordPress's router then keeps every element.
  const panel = async () => {
    const seen = [];
    const see = async (heading) => {
      await shows("h1", heading);
      await starts("#stays");
      await starts("#toggle");
      if (await page.$("#told")) await starts("#remark");
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      seen.push(await page.$eval("h1", (h1) => [...h1.parentElement.children].slice(1, -3).map((one) => one.textContent).join(", ")));
    };
    await page.goto(`${url}/panel/1/`);
    await mark();
    await starts("#built");
    await see("Panel 1");
    for (const id of ["drawn", "built", "stays", "toggle", "toggle"]) await page.click(`#${id}`);
    await see("Panel 1");
    await page.click("#to-2");
    await see("Panel 2");
    for (const id of ["stays", "toggle"]) await page.click(`#${id}`);
    await page.click("#to-note");
    await at("/panel/2?note=!");
    await shows("#stays", "stays 5!");
    await see("Panel 2");
    await page.click("#to-1");
    await see("Panel 1");
    seen.push(await page.evaluate(() => window.mark));
    // Closed before the first link.
    await page.goto(`${url}/panel/1/`);
    await see("Panel 1");
    await page.click("#toggle");
    await page.click("#to-2");
    await see("Panel 2");
    return seen;
  };
  out.panel = await panel();
  const isPage = (address) => address.pathname.startsWith("/panel/");
  await page.route(isPage, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace(/ data-wp-key="[^"]*"/g, "") });
  });
  out.panelWithoutKeys = await panel();
  await page.unroute(isPage);

  // An address with a handler is asked for once, by the browser.
  await page.goto(`${url}/`);
  const gets = [];
  page.on("response", (response) => { if (new URL(response.url()).pathname === "/api/hello") gets.push(response.status()); });
  await starts("#go-api");
  await page.click("#go-api");
  await at("/api/hello");
  out.gets = gets;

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
