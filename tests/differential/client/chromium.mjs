// Shared setup for the browser tests in this folder.
import { createRequire } from "node:module";

// The Chromium the browser tests launch: SP_CHROMIUM when set, else undefined, which lets
// playwright-core launch the chromium-headless-shell revision it was built for. That is the one
// `npx --prefix tests/differential/client playwright-core install chromium-headless-shell` installs,
// on any platform, wherever Playwright keeps its browsers.
export function chromiumPath() {
  return process.env.SP_CHROMIUM || undefined;
}

/** Launches that Chromium through playwright-core (pinned by package.json beside this file). */
export function launch() {
  const { chromium } = createRequire(import.meta.url)("playwright-core");
  return chromium.launch({ executablePath: chromiumPath() });
}

/** Signs in as the test harness's admin on the wp-login.php form the page shows, and waits for
 * the navigation the submit starts. */
export async function signIn(page) {
  // wp-login.php focuses one of its fields 200 ms after it loads, and first empties the password when somebody is
  // logged in already. A fill or a click before that moment is lost, so wait for it.
  await page.waitForFunction(() => document.activeElement?.matches("#user_login, #user_pass"));
  // The fill can still meet a script of the page. Fill until both fields hold their text.
  for (let attempt = 0; ; attempt++) {
    await page.fill("#user_login", "admin");
    await page.fill("#user_pass", "spacepress-test-admin");
    if ((await page.inputValue("#user_login")) === "admin" && (await page.inputValue("#user_pass")) === "spacepress-test-admin") break;
    if (attempt === 20) throw new Error("the WordPress sign-in form would not keep its values");
  }
  await Promise.all([page.waitForNavigation(), page.click("#wp-submit")]);
}
