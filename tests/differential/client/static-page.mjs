// A page WordPress doesn't render (`public/offline.html`, as a PWA's shell) uses the typed client as the
// signed-in visitor, behind a service worker that caches every GET. A client keeps the login it
// started with: once another login replaces it, its requests are refused instead of running as that one.
import { signIn } from "./chromium.mjs";

export async function checkStaticPage(browser, url) {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto(new URL("offline.html", url).href);
    const printed = await page.locator('[id^="wp-script-module-data"]').count();
    await page.evaluate(async () => {
      await navigator.serviceWorker.register("/offline-worker.js");
      if (!navigator.serviceWorker.controller) await new Promise((done) => navigator.serviceWorker.addEventListener("controllerchange", done, { once: true }));
    });
    const start = () => page.evaluate(async () => {
      const { createClient } = await import("/wp-content/plugins/spacepress-app-clients/sp/app/client/spacepress-client.js");
      window.client = createClient();
      return (await window.client.auth.me())?.name ?? null;
    });
    const like = () => page.evaluate(() => window.client.actions.like({ postId: 1 }).then((likes) => ({ likes }), (e) => ({ status: e.status, code: e.code })));
    const signInElsewhere = async () => {
      const other = await context.newPage();
      await other.goto(new URL("wp-login.php", url).href);
      await signIn(other);
      await other.close();
    };
    const visitor = await start();
    await page.evaluate(() => caches.delete("all"));
    await signInElsewhere();
    const member = await start();
    const before = await like();
    // Another login in the same browser, while this page stays open.
    await signInElsewhere();
    const after = await like();
    await start();
    const again = await like();
    return { printed, visitor, member, before, after, again };
  } finally {
    await context.close();
  }
}
