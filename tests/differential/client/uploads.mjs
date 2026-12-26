// The generated client's uploads in Chromium, against a built app on WordPress: the connection drops in the
// middle, the last answer is lost, the page reloads halfway, and another login replaces the visitor's.
// Also the files of an action: from its form, from an island, and with `useUpload`. Prints one JSON line. Usage: node uploads.mjs <site url>
import { createHash } from "node:crypto";
import { launch, signIn } from "./chromium.mjs";

const url = process.argv[2];
const MIB = 1024 * 1024;
const browser = await launch();
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  const open = () => page.goto(new URL("upload.html", url).href);
  await open();
  const parts = [];
  page.on("request", (r) => {
    const offset = r.headers()["upload-offset"];
    if (offset !== undefined) parts.push(Number(offset));
  });
  /** Uploads `size` bytes in the page. `stopAt`: gives up once the site has that many. */
  const upload = (name, size, options = {}) => page.evaluate(async ({ name, size, options }) => {
    const { createClient } = await import("/wp-content/plugins/spacepress-app-uploads/sp/app/client/spacepress-client.js");
    const bytes = new Uint8Array(size).map((_, i) => 97 + ((i + (i >> 12) + (i >> 20)) % 26));
    const stop = new AbortController();
    const progress = [];
    window.client = options.keepClient && window.client ? window.client : createClient();
    const result = await window.client.files.clips.upload(new File([bytes], name), {
      uploadId: options.uploadId,
      signal: stop.signal,
      onProgress: ({ loaded }) => {
        progress.push(loaded);
        window.loaded = loaded;
        if (loaded === options.stopAt) stop.abort(new Error("stopped"));
      },
    }).then((file) => ({ filename: file.filename, size: file.size, owner: file.ownerId }), (e) => ({ status: e.status, code: e.code, message: e.message }));
    return { result, rising: progress.every((n, i) => i === 0 || n >= progress[i - 1]), last: progress.at(-1) };
  }, { name, size, options });
  const stored = () => page.evaluate(async () => (await fetch("/wp-json/test/v1/stored", { cache: "no-store" })).json());
  const digest = (size) => createHash("sha256").update(new Uint8Array(size).map((_, i) => 97 + ((i + (i >> 12) + (i >> 20)) % 26))).digest("hex");

  const seen = {};

  /** Files an action takes, from a form, an island and `useUpload`, on the page `sp/app/report` in a signed-out browser. */
  const actions = async () => {
    const out = {};
    const visitor = await browser.newContext();
    const page = await visitor.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    const sent = { uploads: 0, bytes: 0, runs: [] };
    page.on("request", (r) => {
      if (r.method() === "PATCH") sent.bytes += Number(r.headers()["content-length"] ?? r.postDataBuffer()?.length ?? 0);
      if (r.method() === "POST" && /\/files\/clips\/attachment$/.test(r.url())) sent.uploads++;
      if (/actions\/submitReport$|submit-report\/run$/.test(r.url())) sent.runs.push(r.postData());
    });
    const text = (name, size) => ({ name, mimeType: "text/plain", buffer: Buffer.from(new Uint8Array(size).map((_, i) => 97 + ((i + (i >> 12) + (i >> 20)) % 26))) });
    const count = async () => (await stored()).length;
    await page.goto(new URL("report/", url).href, { waitUntil: "networkidle" });

    // The form of an action: the first post is refused, and the next one sends the stored file again, not its bytes.
    const form = page.locator("form.posted");
    const idle = (where = page) => where.waitForFunction(() => !document.querySelector("form.posted").hasAttribute("aria-busy"));
    /** Sends the form and waits until it is over: what an earlier send said is still on the page meanwhile. */
    const send = async () => {
      await form.getByRole("button", { name: "Send" }).click();
      await idle();
    };
    const before = await count();
    await form.locator('[name="title"]').fill("refused");
    await form.locator('[name="attachment"]').setInputFiles(text("posted.txt", 2 * MIB));
    await send();
    await form.getByRole("alert").waitFor();
    const uploaded = sent.bytes;
    const refused = { said: await form.getByRole("alert").textContent(), stored: (await count()) - before, kept: await form.locator('[name="attachment"]').evaluate((i) => i.files[0]?.name) };
    await form.locator('[name="title"]').fill("A form");
    await send();
    await form.getByRole("status").waitFor();
    out.form = {
      refused,
      said: /^Report \d+ has file \d+$/.test(await form.getByRole("status").textContent()),
      stored: (await count()) - before,
      sentAgain: sent.bytes - uploaded,
      reference: sent.runs.every((body) => /^\d+\.0\.[a-f0-9]{64}$/.test(new URLSearchParams(body).get("attachment"))),
      cleared: await form.locator('[name="attachment"]').evaluate((i) => i.files.length === 0),
      progress: await form.locator("progress").count(),
    };

    // A file the bucket refuses: the action does not run, and the form says why.
    const runs = sent.runs.length;
    await form.locator('[name="title"]').fill("A picture");
    await form.locator('[name="attachment"]').setInputFiles({ name: "a.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64") });
    await send();
    await form.locator("[data-sp-form-error]").waitFor();
    out.formRefused = { said: await form.locator("[data-sp-form-error]").textContent(), runs: sent.runs.length - runs, busy: await form.getAttribute("aria-busy") };

    // Accepted now: the mark this page put on the field goes before the form is sent.
    const marked = await form.locator('[name="attachment"]').getAttribute("aria-invalid");
    await page.evaluate(() => {
      const send = window.fetch;
      window.fetch = (url, init) => {
        if (/actions\/submitReport$/.test(String(url))) window.markAtPost = document.querySelector('form.posted [name="attachment"]').getAttribute("aria-invalid");
        return send(url, init);
      };
    });
    await form.locator('[name="attachment"]').setInputFiles(text("accepted.txt", 10));
    await send();
    await form.getByRole("status").waitFor();
    out.mark = [marked, await page.evaluate(() => window.markAtPost)];

    // Reset while the answer of a stored file is on its way: the form is not sent.
    const answer = Promise.withResolvers();
    const arrived = Promise.withResolvers();
    const released = Promise.withResolvers();
    const small = /\/files\/clips\/attachment$/;
    await page.route(small, async (route) => {
      const response = await route.fetch();
      arrived.resolve();
      await answer.promise;
      await route.fulfill({ response }).catch(() => {});
      released.resolve();
    });
    const sentBefore = sent.runs.length;
    await form.locator('[name="title"]').fill("Never sent");
    await form.locator('[name="attachment"]').setInputFiles(text("reset.txt", 10));
    await form.getByRole("button", { name: "Send" }).click();
    await arrived.promise;
    await form.evaluate((f) => f.reset());
    answer.resolve();
    await released.promise;
    await idle();
    out.reset = { runs: sent.runs.length - sentBefore, error: await form.locator("[data-sp-form-error]").count() };
    await page.unroute(small);

    // The file is already stored. Reset or leave the page before the router loads. Even a failed
    // import (normally a native browser submit) must respect that choice.
    out.beforePost = [];
    for (const step of ["reset", "reset-fallback", "navigate"]) {
      const delayed = await visitor.newPage();
      const resume = Promise.withResolvers();
      const requests = [];
      delayed.on("request", (r) => { if (r.method() === "POST") requests.push(r.url().split("/").at(-1)); });
      await delayed.route("**/interactivity-router/**", async (route) => {
        await resume.promise;
        if (step === "reset-fallback") await route.abort("failed");
        else await route.continue();
      });
      await delayed.goto(new URL("report/", url).href);
      const posted = delayed.locator("form.posted");
      await posted.locator('[name="title"]').fill("Never sent");
      await posted.locator('[name="attachment"]').setInputFiles(text("delayed.txt", 10));
      const importing = delayed.waitForRequest("**/interactivity-router/**");
      await posted.getByRole("button", { name: "Send" }).click();
      await importing;
      if (step === "navigate") await delayed.evaluate(() => history.pushState({}, "", "/elsewhere/"));
      else await posted.evaluate((f) => f.reset());
      resume.resolve();
      await idle(delayed);
      out.beforePost.push(requests);
      await delayed.close();
    }

    // Simulate an intermediary returning an ordinary, unsigned
    // receipt. Neither form path may send it as a reference, even on a second click.
    out.unsigned = [];
    for (const fallback of [false, true]) {
      const mixed = await visitor.newPage();
      if (fallback) await mixed.route("**/interactivity-router/**", (route) => route.abort("failed"));
      await mixed.goto(new URL("report/", url).href, { waitUntil: "networkidle" });
      const posted = mixed.locator("form.posted");
      const title = posted.locator('[name="title"]');
      const attachment = posted.locator('[name="attachment"]');
      const send = posted.getByRole("button", { name: "Send" });
      const posts = [];
      mixed.on("request", (r) => {
        if (r.method() === "POST" && !small.test(r.url())) posts.push([r.isNavigationRequest(), new URLSearchParams(r.postData()).get("attachment")]);
      });
      await mixed.route(small, async (route) => {
        const response = await route.fetch({
          url: route.request().url().slice(0, -"/attachment".length),
          postData: route.request().postData().replace('name="for"', 'name="old"'),
        });
        await route.fulfill({ response });
      });
      await title.fill("Keep this title");
      await attachment.setInputFiles(text("unsigned.txt", 10));
      const before = await count();
      const storedFile = mixed.waitForResponse(small);
      await send.click();
      const receipt = await storedFile;
      const file = (await receipt.json()).data;
      const alert = posted.locator("[data-sp-form-error]");
      await alert.waitFor();
      await idle(mixed);
      await send.click();
      await idle(mixed);
      const rejected = {
        stored: receipt.status() === 201 && file.id > 0 && !("ref" in file) && (await count()) === before + 1,
        kept: [await title.inputValue(), await attachment.evaluate((i) => i.files[0]?.name)],
        error: [await attachment.getAttribute("aria-invalid"), (await alert.textContent()).includes("contact the site owner")],
        sent: posts.length,
      };
      // A replacement file with a reference can still be submitted normally.
      await mixed.unroute(small);
      await attachment.setInputFiles(text("replacement.txt", 10));
      await send.click();
      await posted.getByRole("status").waitFor();
      const valid = posts.length === 1 && posts[0][0] === fallback && /^\d+\.0\.[a-f0-9]{64}$/.test(posts[0][1]);
      out.unsigned.push({ ...rejected, valid });
      await mixed.close();
    }

    // Only the first legend of a disabled fieldset takes part in a submit. A refusal stops
    // the other transfer while its first part is waiting for the server.
    const group = await visitor.newPage();
    await group.goto(new URL("report/", url).href, { waitUntil: "networkidle" });
    const batch = group.locator("form.posted");
    await batch.evaluate((f) => {
      const input = f.querySelector('[name="attachment"]');
      const fieldset = document.createElement("fieldset");
      fieldset.disabled = true;
      const legend = document.createElement("legend");
      const omitted = input.cloneNode();
      omitted.name = "omitted";
      const sibling = input.cloneNode();
      sibling.name = "sibling";
      legend.append(input);
      fieldset.append(legend, omitted);
      f.append(fieldset, sibling);
      window.phases = {};
      f.addEventListener("sp:upload", (e) => {
        for (const file of e.detail.files) window.phases[file.name] = file.phase;
      });
    });
    const firstPart = Promise.withResolvers();
    const continuePart = Promise.withResolvers();
    await group.route("**/clips/attachment/tus/*", async (route) => {
      if (route.request().method() === "PATCH") {
        firstPart.resolve();
        await continuePart.promise;
      }
      await route.continue().catch(() => {});
    });
    await group.route(small, async (route) => {
      await firstPart.promise;
      await route.fulfill({ status: 422, contentType: "application/json", body: '{"code":"refused","message":"Choose another file."}' });
    });
    await batch.locator('[name="attachment"]').setInputFiles(text("legend.txt", 10));
    await batch.locator('[name="omitted"]').setInputFiles(text("disabled.txt", 10));
    await batch.locator('[name="sibling"]').setInputFiles(text("sibling.txt", 2 * MIB));
    await batch.getByRole("button", { name: "Send" }).click();
    await batch.locator("[data-sp-form-error]").waitFor();
    continuePart.resolve();
    out.siblings = await group.evaluate(() => window.phases);
    await group.close();

    // Reset while the client still loads, then by a listener as the first of two files starts.
    const early = [];
    const loading = Promise.withResolvers();
    const asked = Promise.withResolvers();
    const other = await visitor.newPage();
    const posts = [];
    other.on("request", (r) => { if (r.method() !== "GET" && /submitReport$|\/files\/clips/.test(r.url())) posts.push(r.url().split("/").at(-1)); });
    await other.route("**/spacepress-client.js*", async (route) => { asked.resolve(); await loading.promise; await route.continue(); });
    await other.goto(new URL("report/", url).href);
    const second = other.locator("form.posted");
    await second.locator('[name="title"]').fill("Never sent");
    await second.locator('[name="attachment"]').setInputFiles(text("early.txt", 10));
    await second.getByRole("button", { name: "Send" }).click();
    await asked.promise;
    await second.evaluate((f) => f.reset());
    loading.resolve();
    await idle(other);
    early.push(posts.length);
    await second.evaluate((f) => {
      const twin = f.querySelector('[name="attachment"]').cloneNode();
      twin.name = "again";
      f.append(twin);
      f.addEventListener("sp:upload", () => f.reset(), { once: true });
    });
    await second.locator('[name="attachment"]').setInputFiles(text("a.txt", 2 * MIB));
    await second.locator('[name="again"]').setInputFiles(text("b.txt", 2 * MIB));
    await other.evaluate(() => {
      window.names = [];
      document.addEventListener("sp:upload", (e) => window.names.push(...e.detail.files.map((f) => f.name)));
    });
    await second.getByRole("button", { name: "Send" }).click();
    await idle(other);
    early.push(await other.evaluate(() => [...new Set(window.names)]), posts.filter((name) => name === "submitReport").length);
    out.early = early;
    await other.close();

    // A site without the parts route, and a lost answer: only another choice of the file can send it again.
    await page.route(/\/clips\/attachment\/tus$/, (route) => route.fulfill({ status: 404, contentType: "application/json", body: '{"code":"not_found","detail":"No such route"}' }));
    await page.route(small, async (route) => { await route.fetch(); await route.abort(); });
    await form.locator('[name="title"]').fill("Lost");
    await form.locator('[name="attachment"]').setInputFiles(text("unknown.txt", 10));
    await send();
    await form.locator("[data-sp-form-error]").waitFor();
    out.unknown = await form.locator("[data-sp-form-error]").textContent();
    await page.unroute(small);
    await page.unroute(/\/clips\/attachment\/tus$/);

    // The page's client is from before the bucket was added.
    await page.evaluate(() => { globalThis[Symbol.for("sp/pageClient")] = { files: {} }; });
    await form.locator('[name="attachment"]').setInputFiles(text("older.txt", 10));
    await send();
    await form.getByRole("status").waitFor();
    out.olderClient = await form.locator("[data-sp-form-error]").count();
    await page.evaluate(() => { delete globalThis[Symbol.for("sp/pageClient")]; });

    // A form that answers in another tab can be sent again.
    await form.evaluate((f) => f.setAttribute("target", "_blank"));
    out.tabs = [];
    for (let i = 0; i < 2; i++) {
      await form.locator('[name="title"]').fill(`Tab ${i}`);
      await form.locator('[name="attachment"]').setInputFiles(text("tab.txt", 10));
      const opened = visitor.waitForEvent("page");
      await form.getByRole("button", { name: "Send" }).click();
      const tab = await opened;
      await tab.locator('form.posted [role="status"]').waitFor();
      out.tabs.push([/has file \d+$/.test(await tab.locator('form.posted [role="status"]').textContent()), await form.getAttribute("aria-busy")]);
      await tab.close();
    }
    // A required field is emptied while the file goes: the browser refuses the form, and it can be sent once it is filled.
    await form.locator('[name="title"]').evaluate((i) => { i.required = true; });
    const arriving = Promise.withResolvers();
    const go = Promise.withResolvers();
    await page.route(small, async (route) => { arriving.resolve(); await go.promise; await route.continue(); });
    await form.locator('[name="title"]').fill("Emptied");
    await form.locator('[name="attachment"]').setInputFiles(text("emptied.txt", 10));
    await form.getByRole("button", { name: "Send" }).click();
    await arriving.promise;
    await form.locator('[name="title"]').fill("");
    go.resolve();
    await idle();
    await page.unroute(small);
    const invalid = await form.locator('[name="title"]').evaluate((i) => !i.checkValidity());
    await form.locator('[name="title"]').fill("Filled again");
    const reopened = visitor.waitForEvent("page");
    await form.getByRole("button", { name: "Send" }).click();
    const last = await reopened;
    await last.locator('form.posted [role="status"], form.posted [role="alert"]').waitFor();
    out.emptied = [invalid, await last.locator('form.posted [role="status"]').count()];
    await last.close();
    await form.evaluate((f) => f.removeAttribute("target"));
    await form.locator('[name="title"]').evaluate((i) => { i.required = false; });

    // Taking the file away takes this page's mark away.
    await form.locator('[name="title"]').fill("A picture");
    await form.locator('[name="attachment"]').setInputFiles({ name: "b.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64") });
    await send();
    const again = await form.locator('[name="attachment"]').getAttribute("aria-invalid");
    await form.locator('[name="attachment"]').setInputFiles([]);
    out.removed = [again, await form.locator('[name="attachment"]').getAttribute("aria-invalid")];

    // An island's action with the files themselves. It fails once after they are stored.
    const report = page.locator("form.report");
    const had = await count();
    await report.locator('[name="title"]').fill("refused");
    await report.getByLabel("Attachment").setInputFiles(text("island.txt", 1000));
    await report.getByLabel("Scans").setInputFiles([text("one.txt", 10), text("two.txt", 20)]);
    const smalls = sent.uploads;
    await report.getByRole("button", { name: "Send" }).click();
    await report.getByRole("alert").waitFor();
    const shown = await report.locator("li").allTextContents();
    await report.locator('[name="title"]').fill("Again");
    await report.getByRole("button", { name: "Send" }).click();
    await report.locator("output:not(:empty)").waitFor();
    out.island = { shown, stored: (await count()) - had, uploads: sent.uploads - smalls, ids: /^\d+:\d+,\d+$/.test(await report.locator("output").textContent()), alert: await report.getByRole("alert").isVisible().catch(() => false) };

    // `useUpload`: paused in the middle, continued, and another one cancelled.
    const clips = page.locator(".clips");
    const row = (name) => clips.locator("li", { hasText: name });
    let hold = Promise.withResolvers();
    let parts = 0;
    await page.route("**/clips/tus/*", async (route) => {
      if (route.request().method() === "PATCH" && ++parts > 1) await hold.promise;
      await route.continue().catch(() => {});
    });
    const start = sent.bytes;
    await clips.getByLabel("Clips").setInputFiles(text("steered.txt", 4 * MIB));
    await row(`steered.txt uploading ${MIB} of`).waitFor();
    await row("steered.txt").getByRole("button", { name: "Pause" }).click();
    await row("steered.txt paused").waitFor();
    const paused = await clips.locator("b").textContent();
    hold.resolve();
    await row("steered.txt").getByRole("button", { name: "Resume" }).click();
    await row("steered.txt stored").waitFor();
    hold = Promise.withResolvers();
    parts = 0;
    const kept = await count();
    await clips.getByLabel("Clips").setInputFiles(text("dropped.txt", 4 * MIB));
    await row(`dropped.txt uploading ${MIB} of`).waitFor();
    await row("dropped.txt").getByRole("button", { name: "Cancel" }).click();
    await row("dropped.txt cancelled").waitFor();
    hold.resolve();
    await page.unroute("**/clips/tus/*");
    out.steered = { paused, sentOnce: sent.bytes - start < 12 * MIB, stored: (await count()) - kept, last: await clips.locator("b").textContent() };
    await clips.getByRole("button", { name: "Clear" }).click();
    await clips.getByText("0 clips, idle").waitFor();
    out.pageErrors = errors.filter((e) => !/invalid|refused|title/i.test(e));
    await visitor.close();
    return out;
  };

  // The network goes away for real once the first part arrived, and comes back.
  const tunnel = upload("tunnel.txt", 6 * MIB + 5);
  await page.waitForFunction(() => window.loaded >= 1024 * 1024);
  await context.setOffline(true);
  await page.waitForTimeout(700);
  await context.setOffline(false);
  const dropped = await tunnel;

  // The site stores the file, and its answer never arrives.
  let lost = 0;
  await page.route("**/clips/tus/*", async (route) => {
    const answer = await route.fetch();
    if (lost === 0 && answer.status() === 200) {
      lost++;
      return route.abort("connectionreset");
    }
    return route.fulfill({ response: answer });
  });
  const answerLost = await upload("lost.txt", 2 * MIB);
  await page.unroute("**/clips/tus/*");

  // The page goes away and the visitor comes back with the same file.
  const uploadId = "a-stable-id-kept-with-the-file";
  const stopped = await upload("reload.txt", 5 * MIB, { uploadId, stopAt: MIB });
  await open();
  parts.length = 0;
  const resumed = await upload("reload.txt", 5 * MIB, { uploadId });
  const resumedFrom = parts[0];
  const small = await upload("small.txt", 1000);

  // An island's upload, whose click loads the client first.
  await page.goto(url);
  await page.getByRole("button", { name: "Attach" }).click();
  await page.getByRole("button", { name: /Attach .+/ }).waitFor();
  const island = (await page.getByRole("button").textContent()).trim();
  await open();

  // Another login replaces the one the page started with.
  const login = async () => {
    const other = await context.newPage();
    await other.goto(new URL("wp-login.php", url).href);
    await signIn(other);
    await other.close();
  };
  await login();
  await open();
  const member = await upload("member.txt", 2 * MIB);
  const held = Promise.withResolvers();
  let first = true;
  await page.route("**/clips/tus/*", async (route) => {
    if (first) first = false;
    else await held.promise;
    return route.continue();
  });
  const switching = upload("switched.txt", 5 * MIB, { keepClient: true });
  await page.waitForFunction(() => window.loaded === 1024 * 1024);
  await login();
  held.resolve();
  const switched = await switching;
  await page.unroute("**/clips/tus/*");

  Object.assign(seen, await actions());

  const files = (await stored()).map((f) => ({ name: f.filename, size: Number(f.size), intact: f.sha256 === digest(Number(f.size)) })).filter((f) => /^(tunnel|lost|reload|small|member|switched)\.txt$/.test(f.name));
  process.stdout.write(JSON.stringify({ dropped, answerLost, lost, stopped, resumed, resumedFrom, small, attached: island, member, switched, files, ...seen }));
} finally {
  await browser.close();
}
