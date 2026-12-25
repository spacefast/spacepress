// Usage: node island-moves.mjs <url> [case,...]
// Moves between pages that something else crosses: Back, a new fragment, a form, a theme switch, a plugin
// (tests/app_router.rs `react_islands_survive_navigation`, with island-moves-mu.php). Every case has a browser
// context of its own. Prints what each one saw as JSON.
import { launch } from "./chromium.mjs";

const [url, only] = process.argv.slice(2);
const browser = await launch();
const cases = {};

const open = async (page, path) => {
  await page.goto(url + path);
  await page.waitForFunction(() => document.documentElement.dataset.spRouter === "ready" && [...document.querySelectorAll("[data-sp-react-island]")].every((el) => el.dataset.spHydrated === "1"));
  await page.evaluate(() => {
    window.mark = true;
    window.moved = 0;
    window.backs = 0;
    document.addEventListener("sp:navigated", ({ detail }) => { window.moved++; if (detail.back) window.backs++; });
  });
};
const go = (page, href) => page.evaluate((to) => !document.dispatchEvent(new CustomEvent("sp:navigate", { cancelable: true, detail: { href: to } })), href);
const heading = (page, text) => page.waitForFunction((want) => document.querySelector("h1")?.textContent === want, text);
const moved = (page, times) => page.waitForFunction((want) => window.moved >= want, times);
const at = (page) => page.evaluate(() => `${location.pathname.replace(/(.)\/$/, "$1")}${location.search}${location.hash} ${document.querySelector("h1")?.textContent}`);
const shallow = (page, to) => page.evaluate((address) => history.pushState({ ...history.state, spShown: history.state?.spShown ?? location.pathname + location.search }, "", address), to);
/** Holds the requests `test` picks: `asked` once one is on its way, and `release()` lets them go and waits for the answer. */
const hold = async (page, test) => {
  let free;
  const held = new Promise((resolve) => { free = resolve; });
  await page.route(test, async (route) => { await held; await route.continue().catch(() => {}); });
  const asked = page.waitForRequest((request) => test(new URL(request.url())));
  return { asked, release: async () => { const answer = page.waitForEvent("requestfinished", (request) => test(new URL(request.url()))).catch(() => {}); free(); await answer; } };
};
/** What was still to happen has happened: nothing loads, and the page has drawn many times since. */
const settled = async (page) => {
  await page.waitForLoadState("networkidle");
  await settledFrames(page);
};
const settledFrames = (page) => page.evaluate(async () => { for (let frame = 0; frame < 40; frame++) await new Promise((resolve) => requestAnimationFrame(resolve)); });
const color = (page) => page.$eval("#styled", (el) => getComputedStyle(el).color);
const words = (address) => address.pathname.startsWith("/words");

cases.sameByIsland = async (page) => {
  await open(page, "/styled/");
  await go(page, "/styled/");
  await moved(page, 1);
  return [await color(page), await page.evaluate(() => window.mark)];
};
cases.sameByLink = async (page) => {
  // Reached by a link, so WordPress's router knows the page by its HTML, which has no such stylesheet.
  await open(page, "/words/");
  await page.click("#to-styled");
  await moved(page, 1);
  await page.waitForSelector("#made-styled", { state: "attached" });
  await page.click("#to-styled");
  await moved(page, 2);
  return [await color(page), await page.evaluate(() => window.mark)];
};
cases.form = async (page) => {
  await open(page, "/styled/");
  for (const times of [1, 2]) {
    await page.click("#vote");
    await page.waitForSelector("#voted");
    await moved(page, times);
  }
  return [await color(page), await page.evaluate(() => window.mark)];
};
const addThemes = (page) => page.evaluate(() => {
  for (const id of ["dark", "light"]) document.head.append(Object.assign(document.createElement("style"), { id, textContent: `:root { --${id}: 1; }` }));
  document.getElementById("dark").sheet.disabled = true;
});
const themesOff = (page) => page.evaluate(() => ["dark", "light"].filter((id) => document.getElementById(id).sheet.disabled).join());
cases.theme = async (page) => {
  await open(page, "/styled/");
  await addThemes(page);
  const off = () => themesOff(page);
  const seen = [];
  await page.click("#to-words");
  await heading(page, "Words");
  seen.push(await off());
  await page.goBack();
  await heading(page, "Styled");
  seen.push(await off());
  await go(page, "/words/");
  await heading(page, "Words");
  seen.push(await off());
  return seen;
};
// A slow page that another one overtook answers after the visitor has switched the theme.
cases.themeAfterSlow = async (page) => {
  await open(page, "/words/");
  await addThemes(page);
  const slow = await hold(page, (address) => address.pathname.startsWith("/alone"));
  await page.click("#to-alone");
  await slow.asked;
  await page.click("#to-styled");
  await heading(page, "Styled");
  await page.waitForSelector("#made-styled", { state: "attached" });
  await settledFrames(page);
  await page.evaluate(() => { document.getElementById("dark").sheet.disabled = false; document.getElementById("light").sheet.disabled = true; });
  await slow.release();
  await settled(page);
  return [await themesOff(page), await at(page)];
};
// The overtaken page answers first, and the page that is shown keeps its stylesheets.
cases.themeBeforeSlow = async (page) => {
  await open(page, "/words/");
  await addThemes(page);
  const first = await hold(page, (address) => address.pathname.startsWith("/alone"));
  const second = await hold(page, (address) => address.pathname.startsWith("/styled"));
  await page.click("#to-alone");
  await first.asked;
  await page.click("#to-styled");
  await second.asked;
  await first.release();
  await settledFrames(page);
  await second.release();
  await heading(page, "Styled");
  await settled(page);
  return [await themesOff(page), await at(page)];
};
// A click on the page that has just been drawn, before WordPress's router says that its navigation ended.
cases.themeAtOnce = async (page) => {
  await open(page, "/styled/");
  await addThemes(page);
  await page.evaluate(() => {
    new MutationObserver((_, observer) => {
      if (document.querySelector("h1")?.textContent !== "Words") return;
      observer.disconnect();
      document.getElementById("to-styled").click();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    document.getElementById("to-words").click();
  });
  await moved(page, 2);
  await settled(page);
  return [await themesOff(page), await color(page), await at(page)];
};
// Back on the page that has just been drawn, before WordPress's router says that its navigation ended.
cases.themeBackAtOnce = async (page) => {
  await open(page, "/styled/");
  await addThemes(page);
  await page.evaluate(() => {
    new MutationObserver((_, observer) => {
      if (document.querySelector("h1")?.textContent !== "Words") return;
      observer.disconnect();
      history.back();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    document.getElementById("to-words").click();
  });
  await moved(page, 1);
  await heading(page, "Styled");
  await settled(page);
  return [await themesOff(page), await at(page)];
};
// A stylesheet a script took out of the page isn't held for the life of the document.
cases.released = async (page) => {
  await open(page, "/styled/");
  await page.evaluate(async () => {
    const style = document.createElement("style");
    document.head.append(style);
    window.gone = new WeakRef(style);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    style.remove();
  });
  await go(page, "/words/");
  await moved(page, 1);
  await settled(page);
  const session = await page.context().newCDPSession(page);
  await session.send("HeapProfiler.collectGarbage");
  return page.evaluate(() => window.gone.deref() === undefined);
};
// Without the Navigation API, Back onto an entry `location.hash` made is still Back.
cases.fragmentBack = async (page) => {
  await page.addInitScript(() => Object.defineProperty(window, "navigation", { value: undefined }));
  await open(page, "/styled/");
  await page.evaluate(() => { location.hash = "a"; });
  await page.evaluate(() => new Promise((resolve) => { addEventListener("hashchange", resolve, { once: true }); location.hash = "b"; }));
  const next = await hold(page, words);
  await go(page, "/words/");
  await next.asked;
  await page.goBack({ waitUntil: "commit" }).catch(() => {});
  await next.release();
  await settled(page);
  return at(page);
};
cases.fragment = async (page) => {
  await open(page, "/styled/");
  const page2 = await hold(page, words);
  await go(page, "/words/");
  await page2.asked;
  await page.evaluate(() => { location.hash = "part"; });
  await page2.release();
  await heading(page, "Words");
  return at(page);
};
cases.address = async (page) => {
  await open(page, "/styled/");
  const byIsland = await hold(page, words);
  await go(page, "/words/");
  await byIsland.asked;
  await page.evaluate(() => history.replaceState(history.state, "", "?q=1"));
  await byIsland.release();
  await heading(page, "Words");
  return at(page);
};
cases.addressByLink = async (page) => {
  await open(page, "/styled/");
  const byLink = await hold(page, words);
  await page.click("#to-words");
  await byLink.asked;
  await shallow(page, "?q=1");
  await byLink.release();
  await heading(page, "Words");
  return at(page);
};
/** `reloads`: WordPress's router gives up the page it is loading on Back, and loads this address again, as it has no page for it. */
const back = (start, test, reloads = false) => async (page) => {
  await open(page, "/styled/");
  await shallow(page, "?t=1");
  await shallow(page, "?t=2");
  const next = await hold(page, test);
  await start(page);
  await next.asked;
  const document = reloads ? page.waitForEvent("domcontentloaded") : null;
  await page.goBack({ waitUntil: "commit" }).catch(() => {});
  await next.release();
  await document;
  await settled(page);
  return at(page);
};
cases.backByLink = back((page) => page.click("#to-words"), words, true);
cases.backByIsland = async (page) => [await back((page) => go(page, "/words/"), words)(page), await page.evaluate(() => window.backs)];
// The page's HTML is in, and its stylesheet isn't.
cases.backAtStyles = back((page) => go(page, "/late/"), (address) => address.pathname.endsWith("/late.css"), true);
// The page's HTML is in, and WordPress's router isn't.
cases.backAtRouter = async (page) => {
  const router = await hold(page, (address) => address.pathname.includes("/interactivity-router/index"));
  await open(page, "/styled/");
  await shallow(page, "?t=1");
  await shallow(page, "?t=2");
  await go(page, "/words/");
  await router.asked;
  await page.goBack({ waitUntil: "commit" }).catch(() => {});
  await router.release();
  await settled(page);
  return at(page);
};
/** Goes to a page and does `act` in it at the moment the island with `selector` is started, before React has taken over its HTML. */
const atStart = async (page, href, selector, act) => {
  await open(page, "/words/");
  await page.evaluate(([to, css, code]) => new Promise((resolve) => {
    new MutationObserver((_, observer) => {
      window.button = document.querySelector(css);
      window.island = window.button?.closest("[data-sp-react-island]");
      if (window.island?.dataset.spHydrated !== "1") return;
      observer.disconnect();
      queueMicrotask(() => { new Function(code)(); resolve(); });
    }).observe(document, { childList: true, subtree: true, attributes: true });
    document.dispatchEvent(new CustomEvent("sp:navigate", { cancelable: true, detail: { href: to } }));
  }), [href, selector, act]);
};
// Its page is left again while it waits for its data: it doesn't move the visitor later, and works when they return.
cases.backAtStart = async (page) => {
  await atStart(page, "/waits", "#waits", "history.back()");
  await heading(page, "Words");
  await page.waitForTimeout(400);
  await settled(page);
  const stayed = await at(page);
  await go(page, "/waits?stay=1");
  await page.waitForFunction(() => { document.querySelector("#waits")?.click(); return /waits [1-9]/.test(document.querySelector("#waits")?.textContent); });
  return [stayed, await page.evaluate(() => [location.pathname, window.mark, document.querySelectorAll("#waits").length])];
};
// It gets new props: they are shown in the server's own elements, which can hold what a visitor typed.
cases.propsAtStart = async (page) => {
  await atStart(page, "/alone", "#count", 'island.dataset.spProps = JSON.stringify({ ...JSON.parse(island.dataset.spProps), name: "new" })');
  await page.waitForFunction(() => document.querySelector("#count").textContent === "new 0");
  return page.evaluate(() => window.button.isConnected);
};
// It is taken out of the page and put back.
cases.movedAtStart = async (page) => {
  await atStart(page, "/alone", "#count", "const { parentNode, nextSibling } = island; island.remove(); queueMicrotask(() => parentNode.insertBefore(island, nextSibling))");
  await settledFrames(page);
  await page.click("#count");
  await page.waitForFunction(() => document.querySelector("#count").textContent === "first 1");
  return page.evaluate(() => window.button.isConnected);
};
// It throws, and gets another try with new props.
cases.throwsAtStart = async (page) => {
  await open(page, "/alone/");
  await page.evaluate(async () => {
    window.addEventListener("error", (event) => { window.thrown = event.message; event.preventDefault(); });
    const html = new DOMParser().parseFromString(await (await fetch("/alone/")).text(), "text/html");
    window.island = document.importNode(html.querySelector("#count").closest("[data-sp-react-island]"), true);
    window.props = island.dataset.spProps;
    island.dataset.spProps = JSON.stringify({ name: "third" });
    document.body.append(island);
  });
  await page.waitForFunction(() => window.thrown && !island.querySelector("#count"));
  await page.evaluate(() => { island.dataset.spProps = window.props; });
  await page.waitForFunction(() => island.querySelector("#count")?.textContent === "first 0", null, { timeout: 2000 });
  return page.evaluate(() => /undefined/.test(window.thrown));
};
cases.acts = async (page) => {
  const seen = {};
  const count = async (name) => (await fetch(`${url}/?acts=${name}`)).json();
  // `/item/[id]` declares `tab`. A plugin answers `act=taken` with a page of its own.
  for (const [name, path] of [["nothing", "/no-such-page/?tab="], ["handler", "/api/hello?tab="], ["archive", "/?tag=x&tab="], ["missing", "/item/9/?tab="], ["page", "/item/1/?tab="], ["unknown", "/item/1/?act="], ["taken", "/item/1/?act="]]) {
    await open(page, "/styled/");
    await go(page, path + name);
    await page.waitForFunction((want) => location.search.endsWith(want), `=${name}`);
    await settled(page);
    seen[name] = [...await count(name), await page.evaluate(() => window.mark === true)];
  }
  return seen;
};
cases.oneReact = async (page) => {
  const files = new Map();
  page.on("request", (request) => {
    const { pathname, href } = new URL(request.url());
    if (/spacepress-islands\/entrypoints\//.test(pathname)) files.set(pathname, (files.get(pathname) ?? new Set()).add(href));
  });
  await open(page, "/words/");
  await page.click("#to-alone");
  await page.waitForSelector("#count");
  await settled(page);
  await page.goBack();
  await heading(page, "Words");
  await open(page, "/alone/");
  return [files.size > 0, [...files.values()].every((addresses) => addresses.size === 1 && [...addresses][0].includes("cdn=1"))];
};

const out = {};
const errors = [];
const queue = Object.entries(cases).filter(([name]) => !only || only.split(",").includes(name));
await Promise.all([1, 2, 3, 4].map(async () => {
  for (let next; (next = queue.shift());) {
    const [name, run] = next;
    const context = await browser.newContext();
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.on("pageerror", (error) => errors.push(`${name}: ${error}`));
    out[name] = await run(page).catch((error) => `failed: ${String(error.message).split("\n")[0]}`);
    await context.close();
  }
}));
await browser.close();
process.stdout.write(JSON.stringify({ ...out, errors }));
