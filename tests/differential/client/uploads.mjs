// The generated client's uploads in Chromium, against a built app on WordPress: the connection drops in the
// middle, the last answer is lost, the page reloads halfway, and another login replaces the visitor's.
// Prints one JSON line. Usage: node uploads.mjs <site url>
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

  const files = (await stored()).map((f) => ({ name: f.filename, size: Number(f.size), intact: f.sha256 === digest(Number(f.size)) })).filter((f) => f.name !== "as-called.txt");
  process.stdout.write(JSON.stringify({ dropped, answerLost, lost, stopped, resumed, resumedFrom, small, island, member, switched, files }));
} finally {
  await browser.close();
}
