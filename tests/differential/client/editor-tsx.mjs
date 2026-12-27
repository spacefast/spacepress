// The development toolbar opens a real TSX route in SpacePress Admin.
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { chromium } from "playwright-core";
import { chromiumPath, signIn } from "./chromium.mjs";

/** Opens Gutenberg's own toolbars and sidebar, from the menu under the site's name. */
async function editingTools(editor) {
  await editor.getByRole("group", { name: "Space", exact: true }).locator("[aria-haspopup]").click();
  await editor.getByRole("menuitem", { name: "Editing tools", exact: true }).click();
  await editor.getByRole("navigation", { name: "Page editing" }).waitFor();
}

const [url] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: chromiumPath() });
try {
  const viewport = { width: 1360, height: 910 };
  const login = await browser.newPage();
  await login.goto(url + "/wp-login.php");
  await signIn(login);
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
  await editingTools(editor);
  assert.equal(await canvas.locator("header").innerText(), "Northbank Print Studio");
  const width = (field) => field.evaluate((element) => element.getBoundingClientRect().width);
  assert.equal(await width(heading), await width(canvas.locator("header")));
  assert.equal(await canvas.locator("body").getAttribute("data-sp-editor-mode"), "content");
  assert.equal(await editor.getByRole("button", { name: "Editing mode" }).count(), 0);
  assert.equal(await canvas.locator(".editor-visual-editor__post-title-wrapper").isVisible(), false);
  assert.equal(await editor.getByRole("button", { name: "Block Inserter" }).count(), 0);
  assert.equal(await heading.evaluate((el) => getComputedStyle(el).color), "rgb(34, 67, 180)");
  assert.deepEqual(await editor.getByRole("tab").allTextContents(), ["Page", "Content"]);
  assert.equal(await editor.getByRole("button", { name: "Document Overview" }).count(), 0);

  // Editable text is marked until the editor turns that off in Options.
  const marks = (field) => field.evaluate((element) => getComputedStyle(element).outlineStyle);
  const toggle = async (name) => {
    await editor.getByRole("button", { name: "Options", exact: true }).click();
    await editor.getByRole("menuitem", { name: "Appearance", exact: true }).click();
    await editor.getByRole("menuitemcheckbox", { name, exact: true }).click();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await editor.getByRole("menu").first().waitFor({ state: "detached" });
  };
  assert.equal(await marks(canvas.locator("li[data-sp-edit]").last()), "dashed");
  await toggle("Mark editable text");
  assert.equal(await marks(canvas.locator("li[data-sp-edit]").last()), "none");
  await toggle("Mark editable text");
  assert.equal(await marks(canvas.locator("li[data-sp-edit]").last()), "dashed");
  // They don't depend on the page's own styles, and step aside for the section chosen in the sidebar.
  await toggle("Use page styles");
  assert.notEqual(await heading.evaluate((el) => getComputedStyle(el).color), "rgb(34, 67, 180)");
  assert.equal(await marks(canvas.locator("li[data-sp-edit]").last()), "dashed");
  await toggle("Use page styles");
  assert.equal(await canvas.locator("li[data-sp-edit]").last().evaluate((el) => {
    el.setAttribute("data-sp-revealed", "");
    const style = getComputedStyle(el).outlineStyle;
    el.removeAttribute("data-sp-revealed");
    return style;
  }), "solid");

  // Text a component computes says so where it was clicked.
  await canvas.locator("main small").click();
  const note = editor.locator(".sp-inline-note");
  assert.equal(await note.innerText(), "This text is set in the page’s code.");
  await heading.click();
  await note.waitFor({ state: "detached" });

  async function edit(field, value) {
    await field.click();
    if (!(await field.evaluate((n) => n.isContentEditable))) await field.click();
    await field.fill(value);
    await field.press("Enter");
  }
  async function save(tab, frame, status = 200) {
    const response = tab.waitForResponse((res) => res.request().method() === "POST" && /\/sp-tsx-pages\/\d+$/.test(new URL(res.url()).pathname));
    await frame.getByRole("button", { name: "Save", exact: true }).first().click();
    const result = await response;
    assert.equal(result.status(), status);
  }
  // Undo works while the caret is still in the text.
  await heading.click();
  if (!(await heading.evaluate((n) => n.isContentEditable))) await heading.click();
  await heading.press(process.platform === "darwin" ? "Meta+ArrowRight" : "End");
  await heading.pressSequentially("s");
  assert.equal(await heading.innerText(), "Open studios");
  await heading.press("ControlOrMeta+z");
  await canvas.locator("main h1", { hasText: /^Open studio$/ }).waitFor();
  assert.equal(await heading.evaluate((el) => el === el.ownerDocument.activeElement), true);

  await edit(heading, "Saturday print club");
  await save(page, editor);
  const stale = await browser.newPage({ storageState, viewport });
  await stale.goto(url + "/");
  await stale.locator("sp-dev-bar [data-edit]").click();
  const oldEditor = stale.frameLocator('iframe[title="Edit page"]');
  const oldCanvas = oldEditor.frameLocator('iframe[name="editor-canvas"]');
  assert.equal(await oldCanvas.locator("main h1[data-sp-edit]").innerText(), "Saturday print club");
  await editingTools(oldEditor);

  await editor.getByRole("button", { name: "Undo", exact: true }).click();
  await heading.filter({ hasText: "Open studio" }).waitFor();
  await save(page, editor);
  await edit(oldCanvas.locator("main p[data-sp-edit]"), "Visit on Sunday");
  await save(stale, oldEditor, 409);
  await oldEditor.getByText(/reload the page/i).first().waitFor();
  assert.equal(await oldCanvas.locator("main p[data-sp-edit]").innerText(), "Visit on Sunday");
  const visitor = await browser.newPage();
  await visitor.goto(url + "/");
  assert.equal(await visitor.locator("main h1").innerText(), "Open studio");
  assert.equal(await visitor.locator("main p").innerText(), "Drop in on Saturdays to print a poster or bind a book.");
  await stale.close();

  await edit(heading, "Saturday print club");
  await edit(canvas.locator("li[data-sp-edit]").last(), "Bookbinding");
  // A link's label and address are edited beside it, and other pages are found by name.
  await canvas.locator("main a").click();
  const link = editor.locator(".sp-inline-link");
  await link.getByLabel("Text", { exact: true }).fill("Plan a visit");
  await link.getByRole("button", { name: "Edit link", exact: true }).click();
  await link.getByRole("combobox").fill("hours");
  await link.getByRole("option", { name: /studio\/hours/ }).click();
  await canvas.locator('a[href^="/studio/hours"]', { hasText: "Plan a visit" }).waitFor();
  await link.getByRole("button", { name: "Edit link", exact: true }).click();
  await link.getByRole("combobox").fill("/hours");
  await link.getByRole("button", { name: "Apply", exact: true }).click();
  await canvas.locator('a[href="/hours"]', { hasText: "Plan a visit" }).waitFor();
  await heading.click();
  await link.waitFor({ state: "detached" });
  await heading.press("Enter");
  // Enter on a link moves into its popover, and Escape comes back.
  const visit = canvas.locator("main a");
  await visit.press("Enter");
  await link.locator("input:focus").waitFor();
  assert.equal(await link.getByLabel("Text", { exact: true }).evaluate((el) => el === el.ownerDocument.activeElement), true);
  await page.keyboard.press("Escape");
  await link.waitFor({ state: "detached" });
  assert.equal(await visit.evaluate((el) => el === el.ownerDocument.activeElement), true);
  // A component can leave out a link without a label. Escape comes back to it once it is shown again.
  let hidden = true;
  await page.route(/block-renderer/, async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    if (hidden) json.rendered = json.rendered.replace(/<a[\s\S]*?<\/a>/, "");
    await route.fulfill({ response, json });
  });
  await visit.press("Enter");
  await link.locator("input:focus").waitFor();
  await link.getByLabel("Text", { exact: true }).fill("");
  await visit.waitFor({ state: "detached" });
  hidden = false;
  await link.getByLabel("Text", { exact: true }).fill("Plan a visit");
  await page.keyboard.press("Escape");
  await link.waitFor({ state: "detached" });
  await canvas.locator("main a:focus").waitFor();
  await page.unroute(/block-renderer/);
  if (process.env.SP_TSX_SHOT) {
    await heading.click();
    await page.screenshot({ path: process.env.SP_TSX_SHOT, animations: "disabled" });
    await heading.press("Enter");
  }
  await save(page, editor);
  await visitor.goto(url + "/");
  assert.equal(await visitor.locator("main h1").innerText(), "Saturday print club");
  assert.deepEqual(await visitor.locator("main li").allTextContents(), ["Screen printing", "Bookbinding"]);
  assert.equal(await visitor.locator("main a").getAttribute("href"), "/hours");
  assert.equal(await visitor.locator("main a").innerText(), "Plan a visit");
  assert.equal(await visitor.locator("[data-sp-edit]").count(), 0);
  await page.close();

  // A phone's toolbar is one row that keeps Undo and Redo, and a link's popover stays on screen.
  const phone = await browser.newPage({ storageState, viewport: { width: 390, height: 844 } });
  await phone.goto(url + "/");
  await phone.locator("sp-dev-bar [data-edit]").click();
  const small = phone.frameLocator('iframe[title="Edit page"]');
  const narrow = small.frameLocator('iframe[name="editor-canvas"]');
  await narrow.locator("main h1[data-sp-edit]").waitFor();
  await editingTools(small);
  const header = await small.locator(".editor-header").evaluate((element) => [element.offsetHeight, element.scrollWidth - element.clientWidth]);
  assert.deepEqual(header, [56, 0]);
  // Undo and Redo start disabled, so look at what a tap in their middle would reach.
  const reachable = (name) => small.locator(".editor-header").getByRole("button", { name, exact: true }).evaluate((el) => {
    const { left, right, top, bottom } = el.getBoundingClientRect();
    return left >= 0 && right <= innerWidth && el.contains(document.elementFromPoint((left + right) / 2, (top + bottom) / 2));
  });
  for (const name of ["Undo", "Redo", "Save", "Options"]) assert.equal(await reachable(name), true, name);
  await narrow.locator("main a").click();
  const popover = small.locator(".sp-inline-link");
  await popover.getByRole("button", { name: "Edit link", exact: true }).waitFor();
  const [left, right] = await popover.evaluate((element) => [element.getBoundingClientRect().left, element.getBoundingClientRect().right]);
  assert.ok(left >= 0 && right <= 390, `${left} to ${right}`);
  // Search results fill the space that is left, and the buttons after them can still be reached.
  await popover.getByRole("button", { name: "Edit link", exact: true }).click();
  await popover.getByRole("combobox").fill("hours");
  await popover.getByRole("option", { name: /studio\/hours/ }).waitFor();
  await popover.getByRole("button", { name: "Apply", exact: true }).click({ trial: true });
  await popover.getByRole("button", { name: "Cancel", exact: true }).click();
  // A revision is read-only: Undo would change the page behind it. Its styles can still be turned off.
  await phone.keyboard.press("Escape");
  await small.locator(".editor-header").getByRole("button", { name: "Settings", exact: true }).click();
  await small.getByRole("tab", { name: "Page", exact: true }).click();
  await small.getByRole("button", { name: /^Open revisions screen/ }).click();
  await small.getByRole("button", { name: "Exit", exact: true }).waitFor();
  assert.equal(await small.getByRole("button", { name: "Undo", exact: true }).count(), 0);
  assert.equal(await small.getByRole("button", { name: "Use page styles", exact: true }).getAttribute("aria-pressed"), "true");
  await phone.close();

  // Without SpacePress Admin's own sidebar, WordPress's says too which saved edits wait for a sync.
  const plain = await browser.newPage({ storageState, viewport });
  await plain.addInitScript(() => {
    let hooks;
    const wp = (window.wp ??= {});
    Object.defineProperty(wp, "hooks", { configurable: true, get: () => hooks, set: (value) => {
      const { addFilter } = value;
      hooks = { ...value, addFilter: (hook, ...rest) => { if (hook !== "spacepress.blockFields") addFilter(hook, ...rest); } };
    } });
  });
  await plain.route(/\/sp-tsx-pages\/\d+/, async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    await route.fulfill({ response, json: json.tsxHeld ? { ...json, tsxHeld: ["Closing banner"] } : json });
  });
  await plain.goto(url + "/");
  await plain.locator("sp-dev-bar [data-edit]").click();
  const core = plain.frameLocator('iframe[title="Edit page"]');
  await core.frameLocator('iframe[name="editor-canvas"]').locator("main h1[data-sp-edit]").click();
  await core.getByText("Saved edits to Closing banner aren't shown", { exact: false }).waitFor();
  assert.equal(await core.getByLabel("Heading", { exact: true }).first().inputValue(), "Saturday print club");
  await plain.close();

  // A page whose text is all in code says so instead of offering nothing.
  const fixed = await browser.newPage({ storageState, viewport });
  await fixed.goto(url + "/code/");
  // It names the line that allows editing.
  await fixed.getByText("add “export const editable = true” to its page.tsx", { exact: false }).waitFor();
  assert.equal(await fixed.locator("sp-dev-bar [data-edit]").count(), 0);
  await fixed.close();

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
  await admin.getByRole("region", { name: "Space Pages", exact: true }).getByRole("link", { name: "Open Space Canvas", exact: true }).click();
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
