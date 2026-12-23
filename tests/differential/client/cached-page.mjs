// Usage: node cached-page.mjs <url> [an earlier build's spacepress-client.js]
// A page render that names no account (WordPress signed nobody in), on a host where SpacePress
// Identity's cookie signs in on the REST API. The page keeps to the login it was opened with: when
// another account signs in from another tab, its next write is refused, not run as that account.
// With an earlier client in place of the page's own, it reports what that one does. Prints JSON.
import { readFileSync } from "node:fs";
import { launch } from "./chromium.mjs";
import { uploadHalfway } from "./upload-halfway.mjs";

const [url, earlier] = process.argv.slice(2);
const browser = await launch();
try {
  /** One visitor's browser: `asked` and `writes` are what its pages sent. */
  const visitor = async () => {
    const context = await browser.newContext();
    const asked = [];
    const writes = [];
    if (earlier) await context.route(/\/spacepress-client\.js/, (route) => route.fulfill({ contentType: "text/javascript", body: readFileSync(earlier, "utf8") }));
    context.on("response", (response) => {
      const address = decodeURIComponent(response.url());
      if (address.includes("action=spacepress_client")) asked.push(response.status());
      if (address.includes("/clients/like/run")) writes.push({ status: response.status(), user: response.request().headers()["x-spacepress-user"] ?? null });
    });
    const signIn = async (name) => {
      const tab = await context.newPage();
      await tab.goto(url);
      const status = await tab.evaluate(async (login) => (await fetch("/wp-json/spacepress-identity/v1/sign-in/password", {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ login, password: `spacepress-test-${login}` }),
      })).status, name);
      if (status !== 200) throw new Error(`${name} could not sign in: HTTP ${status}`);
      const id = await tab.evaluate(async () => (await (await fetch("/wp-json/spacepress/v1/me")).json()).data?.id ?? null);
      await tab.close();
      return String(id);
    };
    const open = async () => {
      const page = await context.newPage();
      await page.goto(new URL("action/", url).href, { waitUntil: "networkidle" });
      return page;
    };
    /** Clicks the component's button and returns its label once the action has answered or was refused. */
    const like = async (page) => {
      const refused = page.waitForEvent("pageerror", { timeout: 15000 }).catch(() => null);
      const label = page.getByRole("button", { name: /1\d\d likes/, disabled: false }).waitFor({ timeout: 15000 }).catch(() => null);
      const before = await page.getByRole("button").textContent();
      await page.getByRole("button").click();
      await (before === "♥ 1 like" ? Promise.race([refused, label]) : refused);
      return page.getByRole("button").textContent();
    };
    return { context, asked, writes, signIn, open, like };
  };

  const v = await visitor();
  const reader = await v.open();
  const printed = await reader.evaluate(() => Object.keys(JSON.parse(document.querySelector('[id="wp-script-module-data-@spacepress/client"]').textContent)).sort());
  const reading = v.asked.length;
  await v.like(reader);
  const signedOut = { reading, asked: v.asked, writes: v.writes };
  await v.context.close();

  const w = await visitor();
  const editor = await w.signIn("editor");
  const page = await w.open();
  // Kept open and unused while someone else signs in, and one that has written already.
  const used = await w.open();
  const label = await w.like(used);
  const author = await w.signIn("author");
  const before = w.writes.length;
  await w.like(page);
  await w.like(used);
  const after = w.writes.slice(before);
  const again = await w.open();
  await w.like(again);
  // An upload in parts keeps to its account too: whole, and with another account after the first part.
  const x = await visitor();
  await x.signIn("editor");
  const uploading = await x.open();
  const parts = await uploadHalfway(uploading, {}, "parts.txt");
  const halfway = await uploadHalfway(uploading, {}, "halfway.txt", () => x.signIn("author"));
  process.stdout.write(JSON.stringify({
    parts, halfway, printed, signedOut, accounts: editor !== author,
    first: { label, writes: w.writes.slice(0, before).map((x) => ({ ...x, user: x.user === editor ? "editor" : x.user })) },
    after: { writes: after.map((x) => ({ ...x, user: x.user === editor ? "editor" : x.user })) },
    again: w.writes.slice(before + after.length).map((x) => ({ ...x, user: x.user === author ? "author" : x.user })),
    asked: w.asked,
  }));
} finally {
  await browser.close();
}
