// Usage: node live-rows.mjs <site url> </plain, /panels, /turns, /sent or /react>   (served with SP_SERVE_MU=live-regions-mu.php)
// Rows of records inside `<Live>` in Chromium (tests/app_router.rs `live_rows_*` and `live_forms_*`), each with a
// `<Link>`, a form that edits the record and one that removes it. Another visitor renames, removes and adds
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
  return [link.textContent, link.pathname.split("/")[2], edit.elements.id.value, edit.elements.name.value, edit.querySelector("button").textContent, gone.elements.id.value, gone.querySelector("button").textContent].join("|");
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

// /panels: the region is in a layout.
const panels = async () => {
  const reads = (page) => page.$$eval("li.row b", (all) => all.map((b) => b.textContent).join());
  const settled = async (page, names) => {
    await ask(page);
    await page.waitForFunction((n) => [...document.querySelectorAll("li.row b")].map((b) => b.textContent).join() === n, names, { timeout: 10000 });
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
  };
  // Clicks a link whose page is held until the returned function is called.
  const hold = async (page, path) => {
    let load;
    const held = new Promise((resolve) => { load = resolve; });
    await page.route(`**${path}/`, async (r) => { await held; await r.continue(); });
    await page.locator(`a[href$="${path}/"]`).click();
    return load;
  };
  const asked = async (page) => {
    const answer = page.waitForResponse((r) => r.url().endsWith("/_live"));
    await ask(page);
    await answer;
  };

  await scenario("typing in a row's form", async (page, [a]) => {
    await row(page, 1).locator("summary").click();
    await row(page, 1).locator("[name=name]").pressSequentially("mine");
    await remove(a);
    await settled(page, "B,C");
    await page.keyboard.type(", still");
    const open = await page.$$eval("li.row", (all) => all.map((li) => li.querySelector("details").open));
    const answered = page.waitForResponse((r) => r.url().includes("/actions/rename"));
    await page.keyboard.press("Enter");
    await answered;
    return [open, (await write({ op: "list" })).join()];
  });
  await scenario("a form whose hidden field follows the list", async (page) => {
    await page.fill(".say [name=note]", "half a message");
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    return [await page.inputValue(".say [name=note]"), await page.evaluate(() => document.activeElement.name ?? null)];
  });
  await scenario("two links clicked in turn", async (page) => {
    const first = await hold(page, "/panels/1");
    await write({ op: "add", name: "D" }); // a new form, which the router draws
    await asked(page);
    const second = await hold(page, "/panels/2");
    first();
    await page.waitForTimeout(300);
    second();
    await page.waitForSelector(".entry", { timeout: 10000 });
    await page.waitForFunction(() => document.querySelectorAll("li.row").length === 4, null, { timeout: 10000 });
    return [new URL(page.url()).pathname, await reads(page)];
  });
  await scenario("a record that goes while a link loads", async (page, [a, b]) => {
    await rename(b, "B2");
    await settled(page, "A,B2,C");
    let load;
    const held = new Promise((resolve) => { load = resolve; });
    let asked;
    const old = new Promise((resolve) => { asked = resolve; });
    await page.route("**/panels/2/", async (r) => { const response = await r.fetch(); asked(); await held; await r.fulfill({ response }); });
    await page.locator('a[href$="/panels/2/"]').click();
    await old;
    await remove(a);
    await settled(page, "B2,C");
    load();
    await page.waitForSelector(".entry", { timeout: 10000 });
    await page.waitForTimeout(400);
    return reads(page);
  });
  await scenario("focus moved on during an update", async (page, [a]) => {
    await row(page, 1).locator("summary").click();
    await row(page, 1).locator("[name=name]").fill("mine");
    const load = await hold(page, "/panels/1");
    await remove(a);
    await write({ op: "add", name: "D" });
    await asked(page);
    await page.locator(".outside").focus();
    await page.keyboard.type("he");
    load();
    await page.waitForFunction(() => [...document.querySelectorAll("li.row b")].map((b) => b.textContent).join() === "B,C,D", null, { timeout: 10000 });
    await page.keyboard.type("llo");
    return page.inputValue(".outside");
  });
};

// /turns: text typed for one record is saved to it, whatever tells the rows apart.
const turns = async () => {
  const count = (page, n) => ask(page).then(() => page.waitForFunction((n) => document.querySelectorAll(".shown li").length === n, n, { timeout: 10000 })).then(() => page.evaluate(() => globalThis[Symbol.for("sp/forms")].live));
  const saved = async (page, form) => {
    const answered = page.waitForResponse((r) => r.url().includes("/actions/"));
    await form.locator("[type=submit]").click();
    await answered;
    await page.waitForFunction(() => !document.querySelector("[data-sp-pending]"));
    return (await write({ op: "list" })).join();
  };
  for (const list of [".placed", ".shown"]) {
    await scenario(`typed for B in ${list}, A removed`, async (page, [a]) => {
      await page.locator(`${list} li`).nth(1).locator("[name=name]").fill("mine");
      await remove(a);
      await count(page, 2);
      const forms = page.locator(`${list} form`);
      const at = await forms.evaluateAll((all) => all.findIndex((f) => f.elements.name.value === "mine"));
      return saved(page, forms.nth(at));
    });
  }
  await scenario("a reply to the newest, and a newer one arrives", async (page) => {
    await page.fill(".newest textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    const first = await saved(page, page.locator(".newest"));
    // Sent, the form is about the newest record again.
    await page.waitForFunction(() => !document.querySelector(".newest [name=name]").value && !document.querySelector("[data-sp-pending]"));
    await page.fill(".newest textarea", "next");
    return [first, await saved(page, page.locator(".newest"))];
  });
  await scenario("a form nobody filled in follows the newest", async (page) => {
    await write({ op: "add", name: "D" });
    await count(page, 4);
    await page.fill(".newest textarea", "for D");
    return saved(page, page.locator(".newest"));
  });
  await scenario("a reply whose button names the record", async (page) => {
    await page.fill(".button textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    return saved(page, page.locator(".button"));
  });
  await scenario("a reply to a chosen record that goes", async (page, [, , c]) => {
    await page.selectOption(".picked select", String(c));
    await page.fill(".picked textarea", "for C");
    await remove(c);
    await count(page, 2);
    return saved(page, page.locator(".picked"));
  });
  await scenario("a refused reply, corrected after a newer record", async (page) => {
    await page.fill(".refused textarea", "much too long");
    const refused = await saved(page, page.locator(".refused"));
    await write({ op: "add", name: "D" });
    await count(page, 4);
    await page.fill(".refused textarea", "mine");
    return [refused, await saved(page, page.locator(".refused"))];
  });
  await scenario("refused text after another record's change, then cleared", async (page, [a]) => {
    const text = () => page.inputValue(".refused textarea");
    await page.fill(".refused textarea", "much too long");
    await saved(page, page.locator(".refused"));
    await rename(a, "A2");
    await page.waitForTimeout(100);
    await ask(page);
    await page.waitForFunction(() => document.querySelector(".ticks").textContent.startsWith("A2"));
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    const kept = await text();
    await page.fill(".refused textarea", "");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    await page.fill(".refused textarea", "for D");
    return [kept, await saved(page, page.locator(".refused"))];
  });
  await scenario("records ticked in a list", async (page, [a, b]) => {
    await page.check(`.ticks [value="${b}"]`);
    await remove(a);
    await write({ op: "add", name: "D" });
    await count(page, 3);
    return (await saved(page, page.locator(".ticks"))).endsWith(`ticked ${b}`);
  });
  await scenario("a field outside its form", async (page) => {
    await page.fill(".outside", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    return saved(page, page.locator(".tied"));
  });
  await scenario("typed in a region of its own, two records arrive", async (page) => {
    await page.fill(".apart textarea", "mine");
    for (const [name, rows] of [["D", 4], ["E", 5]]) {
      await write({ op: "add", name });
      await count(page, rows);
    }
    return saved(page, page.locator(".apart"));
  });
  await scenario("a kept form and a click on a fragment", async (page) => {
    await page.fill(".newest textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    await page.click(".hash");
    await page.waitForFunction(() => location.hash === "#there");
    await page.waitForTimeout(200);
    return saved(page, page.locator(".newest"));
  });
  // To a fragment, an update, and Back to the same page.
  const back = async (page, change, shown) => {
    await page.click(".hash");
    await page.waitForFunction(() => location.hash === "#there");
    await change();
    await ask(page);
    await page.waitForFunction(shown);
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    const answered = page.waitForResponse((r) => r.url().endsWith("/_live"));
    await page.goBack();
    await answered;
    await page.waitForTimeout(300);
  };
  await scenario("a reply, a newer record and Back from a fragment", async (page) => {
    await page.fill(".newest textarea", "mine");
    await back(page, () => write({ op: "add", name: "D" }), () => document.querySelectorAll(".shown li").length === 4);
    return saved(page, page.locator(".newest"));
  });
  await scenario("a name typed over another, a rename and Back from a fragment", async (page, [a]) => {
    await page.locator(".names [name=name]").first().fill("mine");
    await back(page, () => rename(a, "A2"), () => document.querySelector(".ticks").textContent.startsWith("A2"));
    return saved(page, page.locator(".names form").first());
  });
  await scenario("a refused reply after a link and Back", async (page) => {
    await write({ op: "add", name: "D" });
    await count(page, 4);
    await page.fill(".refused textarea", "much too long");
    await saved(page, page.locator(".refused"));
    await page.click(".away");
    await page.waitForFunction(() => location.pathname === "/panels/" && !document.querySelector(".newest"));
    const answered = page.waitForResponse((r) => r.url().endsWith("/_live"));
    await page.goBack();
    await answered;
    await page.waitForSelector(".refused");
    await page.waitForTimeout(300);
    return [await page.inputValue(".refused textarea"), await page.getAttribute(".refused", "data-sp-form-state")];
  });
  await scenario("a kept form after a link and Back", async (page) => {
    await page.fill(".newest textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    // Back as soon as the other page is in.
    await page.evaluate(() => {
      const { pushState } = history;
      history.pushState = function (...args) {
        history.pushState = pushState;
        pushState.apply(this, args);
        history.back();
      };
      addEventListener("popstate", () => { window.wentBack = true; }, { once: true });
      document.querySelector(".away").click();
    });
    await page.waitForFunction(() => window.wentBack && location.pathname === "/turns/");
    await page.waitForTimeout(300);
    await page.waitForSelector(".newest");
    await page.fill(".newest textarea", "for D");
    return saved(page, page.locator(".newest"));
  });
  await scenario("a kept form after two quick clicks and Back", async (page) => {
    await page.fill(".newest textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    let load;
    const held = new Promise((resolve) => { load = resolve; });
    await page.route("**/panels/", async (r) => { await held; await r.continue(); });
    await page.click(".away");
    await page.click(".further");
    load();
    await page.waitForFunction(() => location.pathname === "/panels/1/" && !document.querySelector(".newest"));
    await page.waitForTimeout(300);
    await page.goBack();
    await page.waitForSelector(".newest");
    await page.waitForTimeout(300);
    await page.fill(".newest textarea", "for D");
    return saved(page, page.locator(".newest"));
  });
  for (const [how, empty] of [["emptied", (page) => page.fill(".newest textarea", "")], ["cleared", (page) => page.click(".apart [type=reset]")]]) {
    await scenario(`a kept form that is ${how}`, async (page) => {
      const form = how === "emptied" ? ".newest" : ".apart";
      await page.fill(`${form} textarea`, "mine");
      await write({ op: "add", name: "D" });
      await count(page, 4);
      const last = await page.locator(`${form} [name=id]`).inputValue();
      await empty(page);
      await page.waitForFunction(([form, last]) => document.querySelector(`${form} [name=id]`).value !== last, [form, last], { timeout: 10000 });
      await page.fill(`${form} textarea`, "for D");
      return saved(page, page.locator(form));
    });
  }
  await scenario("three messages in turn", async (page) => {
    const left = [];
    for (const text of ["one", "two", "three"]) {
      await page.fill(".chat [name=name]", text);
      await saved(page, page.locator(".chat"));
      await page.waitForFunction((text) => document.querySelector(".last").textContent === text, text);
      await page.waitForTimeout(100);
      left.push(await page.inputValue(".chat [name=name]"));
    }
    return left;
  });
  await scenario("a sent form that changes nothing", async (page) => {
    await page.fill(".report textarea", "mine");
    await write({ op: "add", name: "D" });
    await count(page, 4);
    const label = () => page.textContent(".report button");
    const kept = await label();
    await saved(page, page.locator(".report"));
    await page.waitForFunction(() => document.querySelector(".report button").textContent === "Report D");
    return [kept, await label()];
  });
  await scenario("the cursor in a name, and the row above goes", async (page, [a]) => {
    await page.locator(".names [name=name]").nth(1).focus();
    await remove(a);
    await count(page, 2);
    // The update left the cursor in B's name. Its place there is set by hand: on macOS the End key only scrolls.
    const cursor = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el.matches(".names [name=name]")) return `the focus is in ${el.tagName}`;
      el.setSelectionRange(el.value.length, el.value.length);
      return `${el.value} ${el.selectionStart}-${el.selectionEnd}`;
    });
    if (cursor !== "B 1-1") throw new Error(`the cursor should be at the end of B: ${cursor}`);
    await page.keyboard.type("x");
    const at = await page.locator(".names form").evaluateAll((all) => all.findIndex((f) => f.elements.name.value.endsWith("x")));
    return saved(page, page.locator(".names form").nth(at));
  });
  await scenario("a switch another visitor turned on, turned off", async (page, [a]) => {
    const says = () => page.evaluate(() => { const f = document.querySelector(".flip"); return `${f.querySelector("button").textContent}, ${f.elements.name.value}`; });
    await rename(a, "on");
    await ask(page);
    await page.waitForFunction(() => document.querySelector(".flip button").textContent === "Turn off");
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    return [await says(), await saved(page, page.locator(".flip")), await says()];
  });
  await scenario("a field beside its form, and the row above goes", async (page, [a]) => {
    await page.locator(".split [name=name]").nth(1).fill("mine");
    await remove(a);
    await count(page, 2);
    const at = await page.locator(".split [name=name]").evaluateAll((all) => all.findIndex((el) => el.value === "mine"));
    return saved(page, page.locator(".split li").nth(at));
  });
  await scenario("rows told apart by their id", async (page, [a]) => {
    await page.locator(".marked [name=name]").nth(1).fill("for B");
    await page.locator(".marked [name=name]").nth(2).fill("for C");
    await remove(a);
    await count(page, 2);
    return page.locator(".marked form").evaluateAll((all) => all.map((f) => `${f.querySelector("button").textContent}: ${f.elements.name.value}`));
  });
  await scenario("a form with a field named elements", async (page) => {
    for (const [name, rows] of [["D", 4], ["E", 5]]) {
      await write({ op: "add", name });
      await count(page, rows);
    }
    return page.locator(".odd [name=id]").inputValue().then(async (id) => id === await page.locator(".newest [name=id]").inputValue());
  });
};

// /sent: what a submit draws, once an update has patched the region.
const submits = async () => {
  const settled = async (page, names) => {
    await ask(page);
    await page.waitForFunction((n) => document.querySelector(".names").textContent === n
      && (document.querySelector(".pick")?.textContent.startsWith(`${n.split(",").at(-1)} `) ?? true), names, { timeout: 10000 });
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
  };
  const send = async (page, form, name) => {
    await page.fill(`${form} [name=name]`, name);
    await page.click(`${form} [type=submit]`);
    await page.waitForFunction(() => !document.querySelector("[data-sp-pending]"));
    await page.waitForTimeout(100);
  };
  await scenario("a component whose record a form renames", async (page) => {
    const press = async () => {
      await page.click(".pick");
      await page.waitForTimeout(50);
      return page.textContent(".pick");
    };
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    const said = [await press()];
    await send(page, ".newest", "D2");
    said.push(await press());
    await write({ op: "add", name: "E" });
    await settled(page, "A,B,C,D2,E");
    return [...said, await press()];
  });
  await scenario("the same, when the update before only changed a name", async (page, [a]) => {
    await rename(a, "A2");
    await settled(page, "A2,B,C");
    await send(page, ".newest", "C2");
    await rename(a, "A3");
    await settled(page, "A3,B,C2");
    await page.click(".pick");
    await page.waitForTimeout(50);
    return page.textContent(".pick");
  });
  for (const how of ["show", "showModal"]) await scenario(`a dialog opened with ${how}, whose form is refused, then sent`, async (page) => {
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.waitForFunction(() => [...document.querySelectorAll(".last")].every((el) => el.textContent === "D"));
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    await page.evaluate((how) => document.querySelector("dialog")[how](), how);
    const seen = [];
    for (const name of ["much too long", "D2"]) {
      await send(page, ".asked", name);
      seen.push(await page.isVisible(".asked"));
    }
    return [...seen, await page.textContent(".names")];
  });
  await scenario("a text typed over another, when a form beside it is sent", async (page) => {
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.fill(".filled textarea", "mine");
    await write({ op: "add", name: "E" });
    await send(page, ".other", "A2");
    return [await page.textContent(".names"), await page.inputValue(".filled textarea")];
  });
  await scenario("what is beside a region whose rows come and go", async (page, [a]) => {
    await page.goto(`${url}/beside`, { waitUntil: "networkidle" });
    const add = page.locator(".basket button");
    await add.click();
    await add.click();
    await page.evaluate(() => document.querySelector(".map").append("tiles"));
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await remove(a);
    await settled(page, "B,C,D");
    await add.click();
    return page.evaluate(() => [document.querySelectorAll(".basket li").length, document.querySelector(".map").textContent]);
  });
  await scenario("what is beside rows with a component the server numbers", async (page, [a, b, c]) => {
    await page.goto(`${url}/unfold`, { waitUntil: "networkidle" });
    const add = page.locator(".basket button");
    await add.click();
    await page.evaluate(() => document.querySelector(".map").append("tiles"));
    for (const [change, names] of [[() => remove(a), "B,C"], [() => rename(b, "B2"), "B2,C"], [() => rename(c, "C2"), "B2,C2"]]) {
      await change();
      await settled(page, names);
      await add.click();
    }
    const opened = page.locator("main li button").nth(1);
    await opened.click();
    return page.evaluate(() => [
      document.querySelectorAll(".basket li").length,
      document.querySelector(".map").textContent,
      [...document.querySelectorAll("main li button")].map((el) => `${el.getAttribute("aria-expanded")} ${el.closest("li").contains(document.getElementById(el.getAttribute("aria-controls")))}`).join(),
    ]);
  });
  await scenario("rows that get a component and lose it", async (page, [a, b]) => {
    await page.goto(`${url}/asked`, { waitUntil: "networkidle" });
    const seen = [];
    const rows = async (all) => {
      await settled(page, all);
      seen.push(await page.$$eval(".once", (all) => all.map((el) => el.querySelector("b").textContent + (el.querySelector(".sp-disclosure-trigger") ? "+" : "")).join()));
    };
    await write({ op: "add", name: "D" });
    await rows("A,B,C,D");
    await rename(b, "xB");
    await rows("A,xB,C,D");
    await page.click(".once .sp-disclosure-trigger");
    const open = await page.locator(".once .sp-disclosure-panel").isVisible();
    await rename(b, "B");
    await rows("A,B,C,D");
    await remove(a);
    await rows("B,C,D");
    return [seen, open];
  });
  // The form of the row that shows `name`.
  const formOf = (page, list, name) => page.locator(list).filter({ has: page.locator("b", { hasText: new RegExp(`^${name}$`) }) }).locator("form");
  const sendRow = async (page, list, name, text) => {
    await formOf(page, list, name).locator("[name=name]").fill(text);
    const answered = page.waitForResponse((r) => r.url().includes("/actions/rename"));
    await formOf(page, list, name).locator("[type=submit]").click();
    await answered;
    await page.waitForFunction(() => !document.querySelector("[data-sp-pending]"));
    await page.waitForTimeout(200);
  };
  for (const [what, from, to] of [["brings the first component", "A", "xA"], ["takes the last component", "xA", "A"]]) {
    await scenario(`a text in another row, when a submit ${what}`, async (page, [a]) => {
      await rename(a, from);
      await page.goto(`${url}/asked`, { waitUntil: "networkidle" });
      await formOf(page, ".once", "C").locator("[name=name]").fill("mine");
      await sendRow(page, ".once", from, to);
      const kept = await formOf(page, ".once", "C").locator("[name=name]").inputValue();
      await sendRow(page, ".once", "C", kept || "lost");
      return [kept, (await write({ op: "list" })).join()];
    });
  }
  await scenario("the rows after a component went and two submits", async (page, [a, b]) => {
    await rename(b, "xB");
    await page.goto(`${url}/asked`, { waitUntil: "networkidle" });
    await rename(b, "B");
    await settled(page, "A,B,C");
    await sendRow(page, ".once", "C", "C2");
    await remove(a);
    await sendRow(page, ".once", "C2", "C3");
    return [await page.$$eval(".once", (all) => all.map((el) => `${el.querySelector("b").textContent}|${el.querySelector("[type=submit]").textContent}`).join()), (await write({ op: "list" })).join()];
  });
  await scenario("a text in a row with a key of the page's own, and a record above", async (page) => {
    await page.goto(`${url}/own`, { waitUntil: "networkidle" });
    await formOf(page, ".own", "B").locator("[name=name]").fill("mine");
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.waitForFunction(() => document.querySelectorAll(".own").length === 4);
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    const at = await page.locator(".own form").evaluateAll((all) => all.findIndex((f) => f.elements.name.value === "mine"));
    const answered = page.waitForResponse((r) => r.url().includes("/actions/rename"));
    await page.locator(".own form").nth(at).locator("[type=submit]").click();
    await answered;
    return (await write({ op: "list" })).join();
  });
  await scenario("a text in a region inside one with a component", async (page, [a]) => {
    await page.goto(`${url}/inner`, { waitUntil: "networkidle" });
    await formOf(page, ".inner", "B").locator("[name=name]").fill("mine");
    await rename(a, "A2");
    await settled(page, "A2,B,C");
    await page.waitForFunction(() => document.querySelector(".inner b").textContent === "A2");
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    return page.$$eval(".inner", (all) => all.map((el) => `${el.querySelector("b").textContent}:${el.querySelector("[name=name]").value}`).join());
  });
  await scenario("the forms after a kept one, a first component and a submit", async (page, [a, b]) => {
    await page.goto(`${url}/asked`, { waitUntil: "networkidle" });
    await formOf(page, ".once", "C").locator("[name=name]").fill("mine");
    await remove(a);
    await settled(page, "B,C");
    await rename(b, "xB");
    await settled(page, "xB,C");
    await sendRow(page, ".once", "xB", "xB2");
    return page.$$eval(".once", (all) => all.map((el) => `${el.querySelector("b").textContent}|${el.querySelector("[type=submit]")?.textContent}`).join());
  });
  await scenario("a text whose record goes to another list", async (page, [, b]) => {
    await page.goto(`${url}/busy`, { waitUntil: "networkidle" });
    await page.locator(".card [name=name]").nth(1).fill("for B");
    await rename(b, "xB");
    await settled(page, "A,xB,C");
    await page.waitForFunction(() => document.querySelectorAll("section")[1].querySelector(".card"));
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
    return page.$$eval(".card", (all) => all.map((form) => form.querySelector("[name=name]").value));
  });
  await scenario("another page's content after Back, Forward and a failed poll", async (page) => {
    await page.goto(`${url}/room/1`, { waitUntil: "networkidle" });
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.click(".second");
    await page.waitForFunction(() => document.querySelector("h1").textContent === "Room 2");
    for (const go of ["goBack", "goForward"]) {
      const answered = page.waitForResponse((r) => r.url().endsWith("/_live"));
      await page[go]();
      await answered;
      await page.waitForTimeout(300);
    }
    await page.route("**/_live", (r) => r.abort());
    await ask(page);
    await page.waitForTimeout(300);
    await page.unroute("**/_live");
    await ask(page);
    await page.waitForTimeout(500);
    return [await page.textContent("h1"), await page.inputValue(".say [name=id]")];
  });
  // Every region of /busy has its own request, so this waits for all of them.
  const busy = async (page, run) => {
    await page.goto(`${url}/busy`, { waitUntil: "networkidle" });
    return run(async (names) => {
      await settled(page, names);
      await page.waitForFunction((n) => {
        const [all, first] = [n.split(","), (selector) => document.querySelectorAll(selector)];
        return [...first(".votes")].map((el) => el.firstChild.textContent).join() === n
          && [...first(".sorted button")].map((el) => el.textContent.slice(5)).join() === [...all].sort().join();
      }, names, { timeout: 10000 });
      await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
      await page.waitForTimeout(100);
    });
  };
  await scenario("typing in a row whose place changes", (page, [a, b]) => busy(page, async (now) => {
    await page.locator(".sorted [name=name]").nth(1).click();
    await page.keyboard.type("hello");
    await rename(a, "Z");
    await now("Z,B,C");
    await page.keyboard.type(" you");
    return page.$$eval(".sorted", (all, b) => all.filter((form) => form.elements.name.value).map((form) => [form.elements.name.value, Number(form.elements.id.value) === b]), b);
  }));
  await scenario("a text whose form goes while a record with the same forms comes", (page, [a]) => busy(page, async (now) => {
    await page.locator(".votes [name=name]").first().fill("for A");
    await rename(a, "xA");
    await write({ op: "add", name: "D" });
    await now("xA,B,C,D");
    return page.$$eval(".votes [name=name]", (all) => all.map((el) => el.value).join(""));
  }));
  await scenario("fields named like something of their form", async (page, [a]) => {
    const last = () => page.$$eval(".last", (all) => all.map((el) => el.textContent).join());
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.waitForFunction(() => [...document.querySelectorAll(".last")].every((el) => el.textContent === "D"), null, { timeout: 5000 }).catch(() => {});
    const first = await last();
    await remove(a);
    await write({ op: "add", name: "E" });
    await settled(page, "B,C,D,E");
    await page.waitForFunction(() => [...document.querySelectorAll(".last")].every((el) => el.textContent === "E"), null, { timeout: 5000 }).catch(() => {});
    return [first, await last()];
  });
};

// /react: a region inside a React component, and components beside a region.
const react = async () => {
  const settled = async (page, names) => {
    await ask(page);
    await page.waitForFunction((n) => [...document.querySelectorAll("main li")].map((li) => li.textContent).join() === n, names, { timeout: 10000 });
    await page.evaluate(() => globalThis[Symbol.for("sp/forms")].live);
  };
  const sent = async (page, form) => {
    const answered = page.waitForResponse((r) => r.url().includes("/actions/rename"));
    await page.click(`${form} [type=submit]`);
    await answered;
    return (await write({ op: "list" })).join();
  };
  await scenario("a region in a component", async (page) => {
    await page.waitForFunction(() => document.querySelector(".box[data-ready]"));
    await page.locator(".inside textarea").pressSequentially("mine");
    await write({ op: "add", name: "D" });
    await settled(page, "A,B,C,D");
    await page.waitForTimeout(300);
    await page.keyboard.type(", still");
    return [await page.inputValue(".inside textarea"), await sent(page, ".inside")];
  });
  await scenario("components outside the region", async (page) => {
    await page.goto(`${url}/still`, { waitUntil: "networkidle" });
    await page.waitForSelector("body > [role=dialog] textarea");
    await page.fill(".dialog textarea", "mine");
    for (const [name, names] of [["D", "A,B,C,D"], ["E", "A,B,C,D,E"]]) {
      await write({ op: "add", name });
      await settled(page, names);
      await page.waitForTimeout(200);
    }
    return page.evaluate(() => [document.querySelector(".dialog textarea")?.value, document.querySelectorAll(".still [name=id]").length]);
  });
  await scenario("a component's text, when a form in its region is sent", async (page) => {
    await page.goto(`${url}/two`, { waitUntil: "networkidle" });
    await page.waitForSelector(".own textarea");
    await write({ op: "add", name: "D" }); // a new link, which the router draws
    await settled(page, "A,B,C,D");
    await page.locator(".own textarea").pressSequentially("mine");
    await page.fill(".two [name=name]", "C2");
    await page.click(".two [type=submit]");
    await page.waitForFunction(() => document.querySelector(".two button").textContent === "Save C2" && !document.querySelector("[data-sp-pending]"));
    await page.waitForTimeout(100);
    return page.inputValue(".own textarea");
  });
};

const only = { "/panels": panels, "/turns": turns, "/sent": submits, "/react": react }[path];
if (only) {
  try {
    await only();
    process.stdout.write(JSON.stringify(out));
  } finally {
    await browser.close();
  }
  process.exit(0);
}

try {
  await scenario("rows", async (page, [a, b]) => {
    // The author's key names each row, without showing what it is.
    const keys = await page.$$eval("li.row", (all) => all.map((li) => li.getAttribute("data-wp-key")));
    const named = new Set(keys).size === 3 && keys.every((key) => /^[0-9a-f]{16}$/.test(key));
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
    return { named, renamed, removed, added, left: (await write({ op: "list" })).join() };
  });
  await scenario("a form sent after rows came and went", async (page, [a]) => {
    await remove(a);
    await write({ op: "add", name: "D" });
    await shows(page, "B,C,D");
    await form(page, 0, "rename").locator("[name=name]").fill("B2");
    await form(page, 0, "rename").locator("button").click();
    await page.waitForFunction(() => document.querySelector("li.row a").textContent === "B2" && !document.querySelector("[data-sp-pending]"));
    return fresh(page);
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
  await scenario("a field left after typing, and one nobody edited", async (page, [a, b]) => {
    const name = (n) => form(page, n, "rename").locator("[name=name]");
    await name(1).fill("mine");
    await name(2).focus();
    await rename(a, "A2");
    await rename(b, "B2");
    await shows(page, "A2,B2,C");
    return [await name(0).inputValue(), await name(1).inputValue()];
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
  await scenario("a record whose text looks like a component", async (page) => {
    await note(page, 1).fill("for B");
    await write({ op: "add", name: "D data-wp-interactive" });
    await shows(page, "A,B,C,D data-wp-interactive");
    return note(page, 1).inputValue();
  });
  await scenario("a record named by the button", async (page, [, b]) => {
    await form(page, 1, "remove").locator("[name=note]").fill("for B");
    await form(page, 2, "remove").locator("[name=note]").fill("for C");
    await remove(b);
    await shows(page, "A,C");
    return form(page, 1, "remove").locator("[name=note]").inputValue();
  });
  process.stdout.write(JSON.stringify(out));
} finally {
  await browser.close();
}
