// Usage: node live-rows.mjs <site url>
// A list of records inside `<Live>` in Chromium (tests/app_router.rs `live_rows_follow_their_records`):
// each row has a `<Link>`, a form that edits it, a component around its text and a form that removes
// it. Another visitor renames, removes and adds records; every row must still be about one record,
// what this visitor typed must stay with the record they typed it for, and a component stays open.
// Prints JSON.
import { launch } from "./chromium.mjs";

const [url] = process.argv.slice(2);
const api = `${url}/wp-json/spacepress/v1`;
const post = async (path, body) => {
  const r = await fetch(`${api}${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`);
  return (await r.json()).data;
};
const add = async (name) => (await post("/signatures", { name })).id;
// Each row as what it says and what pressing it would act on.
const rows = (page) => page.$$eval("li.row", (list) => list.map((row) => {
  const [edit, remove] = row.querySelectorAll("form");
  const link = row.querySelector("a");
  return [link.textContent, link.pathname.split("/")[2], edit.elements.id.value, edit.elements.name.value, edit.elements.note.value, row.querySelector(".more button").textContent, remove.elements.id.value, remove.querySelector("button").textContent].join("|");
}));
const browser = await launch();
const out = { errors: [] };
try {
  const alpha = await add("Alpha");
  const beta = await add("Beta");
  const gamma = await add("Gamma");
  const page = await browser.newPage();
  page.on("pageerror", (e) => out.errors.push(String(e)));
  await page.goto(`${url}/queue`, { waitUntil: "networkidle" });
  out.start = await rows(page);

  // Asks the server now, as a page restored from the back/forward cache does, and waits for the rows
  // to match what a fresh load of the page shows, ignoring the typed note. Reports the rows if not.
  const refresh = async () => {
    const fresh = await browser.newPage();
    await fresh.goto(`${url}/queue`, { waitUntil: "domcontentloaded" });
    const want = (await rows(fresh)).map((row) => row.split("|").toSpliced(4, 1).join("|"));
    await fresh.close();
    await page.evaluate(() => window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true })));
    for (let i = 0; i < 60; i++) {
      const now = (await rows(page)).map((row) => row.split("|").toSpliced(4, 1).join("|"));
      if (JSON.stringify(now) === JSON.stringify(want)) return true;
      await page.waitForTimeout(100);
    }
    return false;
  };
  const focus = () => page.evaluate(() => {
    const el = document.activeElement;
    return el?.form ? `${el.form.elements.id.value}:${el.name}` : null;
  });

  // Renamed elsewhere: the row says so, and its open component stays open.
  await page.locator("li.row").nth(1).locator(".more button").click();
  await post("/actions/rename", { id: beta, name: "Beta2" });
  out.renamed = { same: await refresh(), rows: await rows(page), open: await page.locator("li.row").nth(1).locator(".more button").getAttribute("aria-expanded") };

  // Removed elsewhere while this visitor writes in the next two rows: both notes and the caret follow
  // their records up.
  await page.locator("li.row").nth(2).locator("[name=note]").fill("for gamma");
  await page.locator("li.row").nth(1).locator("[name=note]").fill("for beta");
  await post("/actions/remove", { id: alpha });
  out.removed = { same: await refresh(), rows: await rows(page), focus: await focus() };

  // The record being written about goes: its note goes with it, not to the row that takes its place.
  await post("/actions/remove", { id: beta });
  out.removedWhileTyping = { same: await refresh(), rows: await rows(page), focus: await focus() };

  // Added elsewhere, then this visitor removes the first row: the record it shows is the one that goes.
  const delta = await add("Delta");
  out.added = { same: await refresh(), rows: await rows(page) };
  const answered = page.waitForResponse((r) => r.url().includes("/actions/remove"));
  await page.locator("li.row").first().locator("form").nth(1).locator("button").click();
  await answered;
  out.pressed = (await (await fetch(`${api}/signatures?limit=50`)).json()).data.map((s) => s.name);
  out.ids = [alpha, beta, gamma, delta];
  process.stdout.write(JSON.stringify(out));
} finally {
  await browser.close();
}
