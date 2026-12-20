// The development toolbar opens a real TSX route in SpacePress Admin.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { chromiumPath } from "./chromium.mjs";

const [url] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: chromiumPath() });
try {
  const viewport = { width: 1360, height: 910 };
  const login = await browser.newPage();
  await login.goto(url + "/wp-login.php");
  await login.fill("#user_login", "admin");
  await login.fill("#user_pass", "spacepress-test-admin");
  await Promise.all([login.waitForURL(/wp-admin/, { waitUntil: "commit" }), login.click("#wp-submit")]);
  const storageState = await login.context().storageState();
  await login.close();
  const page = await browser.newPage({
    storageState,
    viewport,
    recordVideo: process.env.SP_TSX_VIDEO ? { dir: process.env.SP_TSX_VIDEO, size: viewport } : undefined,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url + "/");
  assert.equal(await page.locator("main h1").innerText(), "Open studio");
  await page.locator("sp-dev-bar [data-edit]").click();
  const editor = page.frameLocator('iframe[title="Edit page"]');
  const canvas = editor.frameLocator('iframe[name="editor-canvas"]');
  const heading = canvas.locator("main h1[data-sp-edit]");
  await heading.waitFor();
  assert.equal(await canvas.locator("header").innerText(), "Northbank Print Studio");
  const width = (field) => field.evaluate((element) => element.getBoundingClientRect().width);
  assert.equal(await width(heading), await width(canvas.locator("header")));
  assert.equal(await canvas.locator("body").getAttribute("data-sp-editor-mode"), "content");
  assert.equal(await editor.getByRole("button", { name: "Editing mode" }).count(), 0);
  assert.equal(await canvas.locator(".editor-visual-editor__post-title-wrapper").isVisible(), false);
  assert.equal(await editor.getByRole("button", { name: "Block Inserter" }).count(), 0);
  assert.equal(await heading.evaluate((el) => getComputedStyle(el).color), "rgb(34, 67, 180)");

  async function edit(field, value) {
    await field.click();
    if (!(await field.evaluate((n) => n.isContentEditable))) await field.click();
    await field.fill(value);
    await field.press("Enter");
  }
  await edit(heading, "Saturday print club");
  await edit(canvas.locator("li[data-sp-edit]").last(), "Bookbinding");
  await editor.getByLabel("Link URL", { exact: true }).fill("/hours");
  await canvas.locator('a[href="/hours"]').waitFor();
  if (process.env.SP_TSX_SHOT) {
    await heading.click();
    await page.screenshot({ path: process.env.SP_TSX_SHOT, animations: "disabled" });
    await heading.press("Enter");
  }
  const response = page.waitForResponse((res) => res.request().method() === "POST" && /\/sp-tsx-pages\/\d+$/.test(new URL(res.url()).pathname));
  await editor.getByRole("button", { name: "Save", exact: true }).first().click();
  assert.equal((await response).status(), 200);

  const visitor = await browser.newPage();
  await visitor.goto(url + "/");
  assert.equal(await visitor.locator("main h1").innerText(), "Saturday print club");
  assert.deepEqual(await visitor.locator("main li").allTextContents(), ["Screen printing", "Bookbinding"]);
  assert.equal(await visitor.locator("main a").getAttribute("href"), "/hours");
  assert.equal(await visitor.locator("[data-sp-edit]").count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
} finally {
  await browser.close();
}
