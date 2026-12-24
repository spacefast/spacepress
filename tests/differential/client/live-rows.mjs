// Usage: node live-rows.mjs <site url> </queue or /plain>   (served with SP_SERVE_MU=live-regions-mu.php)
// Rows of records inside `<Live>` in Chromium (tests/app_router.rs `live_rows_*`), each with a `<Link>`,
// a form that edits the record and one that removes it. /queue also has a component in each row, whose
// text WordPress's router may have to draw; /plain has none. Another visitor renames, removes and adds
// records while this one clicks, types and tabs. Prints JSON: what each case left on the page.
import { launch } from "./chromium.mjs";

const [url, path] = process.argv.slice(2);
// Another visitor's write, straight to the store.
const write = async (query) => {
  const r = await fetch(`${url}/__sp_test/signatures?${new URLSearchParams(query)}`, { method: "POST" });
  if (!r.ok) throw new Error(`${JSON.stringify(query)}: ${r.status}`);
  return r.json();
};
const rename = (id, name) => write({ op: "rename", id, name });
const remove = (id) => write({ op: "remove", id });
const browser = await launch();
const out = { errors: [] };

// Each case starts from the records A, B and C on a page of its own.
const scenario = async (name, run, hash = "") => {
  const ids = await write({ op: "reset" });
  const page = await browser.newPage();
  page.on("pageerror", (e) => out.errors.push(`${name}: ${e}`));
  await page.goto(`${url}${path}${hash}`, { waitUntil: "networkidle" });
  out[name] = await run(page, ids);
  await page.close();
};
const row = (page, n) => page.locator("li.row").nth(n);
const form = (page, n, which) => row(page, n).locator("form").nth(which === "rename" ? 0 : 1);
const note = (page, n) => form(page, n, "rename").locator("[name=note]");
// Asks the server now, as a page restored from the back/forward cache does.
const ask = (page) => page.evaluate(() => window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true })));
// Asks, waits until the links read `names`, and lets the rest of that update finish.
const shows = async (page, names) => {
  await ask(page);
  await page.waitForFunction((n) => [...document.querySelectorAll("li.row a")].map((a) => a.textContent).join() === n, names, { timeout: 10000 });
  await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
};
// Each row: its link's text, then every record its link, fields and buttons are about.
const rows = (page) => page.$$eval("li.row", (all) => all.map((li) => {
  const [edit, gone] = li.querySelectorAll("form");
  const link = li.querySelector("a");
  return [link.textContent, link.pathname.split("/")[2], edit.elements.id.value, edit.elements.name.value, edit.querySelector("button").textContent, gone.elements.id.value, gone.querySelector("button").textContent, li.querySelector(".more")?.textContent ?? ""].join("|");
}));
// Whether the page shows what a fresh load of it does.
const fresh = async (page) => {
  const other = await browser.newPage();
  await other.goto(`${url}${path}`, { waitUntil: "domcontentloaded" });
  const want = await rows(other);
  await other.close();
  return JSON.stringify(await rows(page)) === JSON.stringify(want);
};
const focus = (page) => page.evaluate(() => {
  const el = document.activeElement;
  return el.closest("li.row") ? `${el.closest("li.row").querySelector("a").textContent} ${el.textContent || el.name}` : el.tagName;
});

try {
  await scenario("rows", async (page, [a, b]) => {
    await rename(b, "B2");
    await shows(page, "A,B2,C");
    const renamed = await fresh(page);
    await remove(a);
    await shows(page, "B2,C");
    const removed = await fresh(page);
    await write({ op: "add", name: "D" });
    await shows(page, "B2,C,D");
    const added = await fresh(page);
    const answered = page.waitForResponse((r) => r.url().includes("/actions/remove"));
    await form(page, 0, "remove").locator("button").click();
    await answered;
    return { renamed, removed, added, left: (await write({ op: "list" })).join() };
  });
  await scenario("typed text and caret follow the record", async (page, [a, b]) => {
    await note(page, 2).fill("for C");
    await note(page, 1).fill("for B");
    await rename(b, "B2"); // a hidden field of the form changes with its record
    await shows(page, "A,B2,C");
    await remove(a);
    await shows(page, "B2,C");
    return [await note(page, 0).inputValue(), await note(page, 1).inputValue(), await focus(page)];
  });
  await scenario("a record added above", async (page) => {
    await note(page, 2).fill("for C");
    await note(page, 0).fill("for A");
    await write({ op: "add", name: "0" });
    await shows(page, "0,A,B,C");
    return [await fresh(page), await note(page, 0).inputValue(), await note(page, 1).inputValue(), await note(page, 3).inputValue(), await focus(page)];
  });
  await scenario("a focused link", async (page, [a]) => {
    await row(page, 1).locator("a").focus();
    await remove(a);
    await shows(page, "B,C");
    return focus(page);
  });
  await scenario("typed text goes with its record", async (page, [, b]) => {
    await note(page, 1).fill("for B");
    await remove(b);
    await shows(page, "A,C");
    return [await note(page, 1).inputValue(), await focus(page)];
  });
  await scenario("a field outside the forms", async (page, [a]) => {
    await page.fill(".loose", "typed");
    await rename(a, "A2");
    await shows(page, "A2,B,C");
    return page.inputValue(".loose");
  });
  await scenario("a focused button", async (page, [a, b]) => {
    await form(page, 1, "remove").locator("button").focus();
    await remove(a);
    await shows(page, "B,C");
    const moved = await focus(page);
    await remove(b);
    await shows(page, "C");
    return [moved, await focus(page)];
  });
  await scenario("a form that failed to send", async (page, [a, , c]) => {
    await page.route("**/actions/rename", (r) => r.abort());
    await form(page, 1, "rename").locator("button").click();
    await page.waitForSelector("[data-sp-form-error]");
    const where = () => page.$$eval("[data-sp-form-error]", (all) => all.map((box) => box.closest("li").querySelector("a").textContent).join());
    await remove(a);
    await shows(page, "B,C");
    const first = await where();
    await rename(c, "C2");
    await shows(page, "B,C2");
    return [first, await where()];
  });
  await scenario("a link clicked during an update", async (page, [a, , c]) => {
    let load;
    const held = new Promise((resolve) => { load = resolve; });
    await page.route(`**/queue/${a}/`, async (r) => { await held; await r.continue(); });
    await row(page, 0).locator("a").click();
    await rename(c, "C2");
    const answer = page.waitForResponse((r) => r.url().endsWith("/_live"));
    await ask(page);
    await answer;
    load();
    await page.waitForSelector(".entry", { timeout: 10000 });
    return new URL(page.url()).pathname === `/queue/${a}/`;
  });
  await scenario("the scroll position at a fragment", async (page) => {
    await page.evaluate(() => {
      const end = Object.assign(document.createElement("div"), { id: "end" });
      const space = document.createElement("div");
      space.style.height = "3000px";
      document.body.append(space, end, space.cloneNode());
      window.scrollTo(0, 0);
    });
    await write({ op: "add", name: "D" });
    await shows(page, "A,B,C,D");
    return page.evaluate(() => window.scrollY);
  }, "#end");
  if (path === "/plain") {
    await scenario("a record named by the button", async (page, [, b]) => {
      await form(page, 1, "remove").locator("[name=note]").fill("for B");
      await form(page, 2, "remove").locator("[name=note]").fill("for C");
      await remove(b);
      await shows(page, "A,C");
      return form(page, 1, "remove").locator("[name=note]").inputValue();
    });
  } else {
    await scenario("an open component", async (page, [, b]) => {
      const more = row(page, 1).locator(".more button");
      await more.click();
      await rename(b, "B2");
      await shows(page, "A,B2,C");
      const open = await more.getAttribute("aria-expanded");
      await more.click();
      return [open, await more.getAttribute("aria-expanded")];
    });
  }
  process.stdout.write(JSON.stringify(out));
} finally {
  await browser.close();
}
