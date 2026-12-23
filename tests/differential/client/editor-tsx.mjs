// The development toolbar opens a real TSX route in SpacePress Admin.
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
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
  assert.equal(await canvas.locator("body.editor-styles-wrapper").getAttribute("data-sp-editor-mode"), "content");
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
  await page.close();

  // An editor can create the first native Page even when the sidebar has no Pages list.
  const admin = await browser.newPage({ storageState, viewport });
  admin.on("pageerror", (e) => errors.push(e.message));
  await admin.goto(url + "/wp-admin/new/");
  const create = admin.getByRole("link", { name: "New Page", exact: true });
  await create.waitFor();
  await admin.getByRole("link", { name: "Home", exact: true }).first().waitFor();
  const sidebar = admin.locator(".spacepress-admin-sidebar__content");
  assert.doesNotMatch(await sidebar.innerText(), /Pages|Posts|Comments|Design|Themes/);
  assert.doesNotMatch(await admin.locator("body").innerText(), /Hello world!|Content Overview/);
  if (process.env.SP_TSX_SHOT) {
    await admin.screenshot({ path: join(dirname(process.env.SP_TSX_SHOT), "home.png"), animations: "disabled" });
  }
  await admin.getByRole("link", { name: "Edit homepage", exact: true }).click();
  const reopened = admin.frameLocator('iframe[name="editor-canvas"]');
  await reopened.locator("main h1[data-sp-edit]").waitFor();
  assert.equal(await reopened.locator("main h1[data-sp-edit]").innerText(), "Saturday print club");
  await admin.goto(url + "/wp-admin/new/");
  await admin.getByRole("link", { name: "Edit /studio/hours", exact: true }).click();
  await reopened.locator("main h1[data-sp-edit]").waitFor();
  assert.equal(await reopened.locator("main h1[data-sp-edit]").innerText(), "Studio hours");
  await admin.goto(url + "/wp-admin/new/");
  await create.click();
  const draft = admin.frameLocator('iframe[name="editor-canvas"]');
  await draft.locator(".workshop header").waitFor();
  assert.equal(await draft.locator(".workshop header").innerText(), "Northbank Print Studio");
  const title = draft.getByRole("textbox", { name: "Add title", exact: true });
  await title.fill("Studio visits");
  await draft.locator("p[contenteditable=true]").first().fill("Visit our print room on Saturday from 10 to 4.");
  assert.equal(await title.evaluate((el) => getComputedStyle(el).color), "rgb(34, 67, 180)");
  if (process.env.SP_TSX_SHOT) {
    await admin.screenshot({ path: join(dirname(process.env.SP_TSX_SHOT), "native.png"), animations: "disabled" });
  }
  const published = admin.waitForResponse((res) => res.request().method() === "POST" && /\/wp\/v2\/pages\/\d+$/.test(new URL(res.url()).pathname));
  await admin.getByRole("button", { name: "Publish", exact: true }).click();
  const result = await published;
  assert.equal(result.status(), 200);
  const record = await result.json();
  assert.equal(record.status, "publish");
  await visitor.goto(record.link);
  assert.equal(await visitor.locator(".workshop header").innerText(), "Northbank Print Studio");
  assert.equal(await visitor.locator(".workshop h1").innerText(), "Studio visits");
  assert.equal(await visitor.locator(".entry-content p").innerText(), "Visit our print room on Saturday from 10 to 4.");
  await admin.goto(url + "/wp-admin/new/");
  await sidebar.getByRole("link", { name: "Pages", exact: true }).waitFor();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
