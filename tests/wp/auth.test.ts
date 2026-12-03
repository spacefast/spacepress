// Feature 4 on real WordPress (§6.2): a browser-less PKCE sign-in against spacepress-identity, its Bearer
// on /wp-json/spacepress/v1, refresh rotation and reuse, guests created on first write and upgraded in
// place, suspension on every channel, and the `members` auth collection living in wp_users with
// its hidden columns never leaving the runtime. Application passwords keep working.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
// The test app's own typed client (run.sh builds tests/wp/app before the suites).
import { createClient } from "./app/sp/_generated/client/index.ts";
import { request as rawRequest } from "node:http";
import { api, auth, harness, http, run, sql, wp, wpTry, first } from "./env.ts";
import { loginCookie } from "./login.ts";

const site = harness.url;
const app = { id: "app_zero_dev", redirect: `${site}/auth/callback` };
const b64 = (b: Buffer) => b.toString("base64url");
const HIDDEN = /"(passwordHash|suspendedAt|guest)":|\$P\$|\$wp\$|\$2y\$/;

async function call(method: string, path: string, opts: { token?: string; body?: unknown; query?: Record<string, string> } = {}) {
  const headers: Record<string, string> = opts.token ? { authorization: `Bearer ${opts.token}` } : {};
  if (opts.body !== undefined) headers["content-type"] = "application/json";
  const qs = opts.query ? `?${new URLSearchParams(opts.query)}` : "";
  const res = await fetch(api + path + qs, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) });
  const text = await res.text();
  return { status: res.status, text, json: text === "" ? undefined : JSON.parse(text) };
}

/** Trusted setup: self-read intentionally cannot inspect competing members through unique writes. */
async function member(tag: string) {
  const email = `${tag}-${run}@example.test`;
  const row = first("insert", "members", JSON.stringify({ email, name: tag, password: `pw-${tag}-correct-horse` }))[0];
  return { id: row.id, email, password: `pw-${tag}-correct-horse`, row: { data: row } };
}

/** The authorization-code flow with only fetch: password sign-in → consent (cookie + CSRF) → token. */
async function signIn(login: string, password: string) {
  const signin = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/password`, {
    method: "POST", headers: { "content-type": "application/json", origin: site }, body: JSON.stringify({ login, password }),
  });
  assert.equal(signin.status, 200, await signin.clone().text());
  const cookie = signin.headers.getSetCookie().find((c) => c.startsWith("zi_session="))!.split(";")[0];
  const verifier = b64(randomBytes(48));
  const query = new URLSearchParams({
    response_type: "code", client_id: app.id, redirect_uri: app.redirect, scope: "openid email profile",
    state: b64(randomBytes(24)), nonce: b64(randomBytes(24)), code_challenge_method: "S256",
    code_challenge: b64(createHash("sha256").update(verifier).digest()),
  });
  const page = await fetch(`${site}/identity/authorize?${query}`, { headers: { cookie }, redirect: "manual" });
  const csrf = /name="csrf" value="([0-9a-f]{64})"/.exec(await page.text())?.[1];
  assert.ok(csrf, "the consent page carries the session CSRF token");
  const consent = await fetch(`${site}/identity/authorize`, {
    method: "POST", redirect: "manual",
    headers: { cookie, origin: site, "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ ...Object.fromEntries(query), csrf }),
  });
  const back = new URL(consent.headers.get("location")!);
  assert.equal(back.searchParams.get("state"), query.get("state"));
  return token({ grant_type: "authorization_code", client_id: app.id, redirect_uri: app.redirect, code: back.searchParams.get("code")!, code_verifier: verifier });
}

async function token(body: Record<string, string>) {
  const res = await fetch(`${site}/identity/token`, { method: "POST", body: new URLSearchParams(body) });
  return { status: res.status, json: await res.json() };
}

test("PKCE sign-in yields a Bearer that works on /wp-json/spacepress/v1; refresh rotates and reuse fails", async () => {
  const ana = await member("ana");
  const tokens = await signIn(ana.email, ana.password);
  assert.equal(tokens.status, 200, JSON.stringify(tokens.json));

  const me = await call("GET", "/me", { token: tokens.json.access_token });
  assert.equal(me.status, 200);
  assert.equal(me.json.data.id, ana.id, "the Bearer resolves to the member's WordPress user");
  assert.equal(me.json.data.role, "subscriber");
  assert.equal(me.json.data.email, ana.email);
  assert.doesNotMatch(me.text, HIDDEN);

  const rotated = await token({ grant_type: "refresh_token", client_id: app.id, refresh_token: tokens.json.refresh_token });
  assert.equal(rotated.status, 200);
  assert.equal((await call("GET", "/me", { token: rotated.json.access_token })).json.data.id, ana.id, "the rotated access token works");
  const reuse = await token({ grant_type: "refresh_token", client_id: app.id, refresh_token: tokens.json.refresh_token });
  assert.deepEqual([reuse.status, reuse.json.error], [400, "invalid_grant"]);
  const after = await call("GET", "/me", { token: rotated.json.access_token });
  assert.deepEqual([after.status, after.json.code], [401, "unauthenticated"], "reuse revoked the family on /wp-json/spacepress/v1 too");
});

test("an opted-in host's identity cookie works on /wp-json/spacepress/v1 from its own pages only", async () => {
  const host = await member("host-cookie");
  const signin = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/password`, {
    method: "POST", headers: { "content-type": "application/json", origin: site }, body: JSON.stringify({ login: host.email, password: host.password }),
  });
  const cookie = signin.headers.getSetCookie().find((c) => c.startsWith("zi_session="))!.split(";")[0];
  const me = (headers: Record<string, string> = {}) => fetch(`${api}/me`, { headers: { cookie, ...headers } });
  assert.equal((await (await me()).json()).data, null, "cookies are off on /wp-json/spacepress/v1 unless the host opts in");
  wp("option", "update", "sp_test_rest_cookie_auth", "1");
  try {
    const own = await me({ origin: site });
    assert.equal((await own.json()).data.id, host.id, "a same-origin request is the signed-in member");
    assert.match(own.headers.get("cache-control") ?? "", /no-store|no-cache/, "a cookie-authenticated answer is never shared");
    assert.equal((await (await me()).json()).data.id, host.id, "a navigation or same-origin GET without Origin too");
    assert.equal((await (await me({ origin: "https://sibling.example.test" })).json()).data, null, "another origin borrows no identity");
    assert.equal((await (await me({ "sec-fetch-site": "cross-site" })).json()).data, null, "nor does a cross-site fetch");
    const write = (headers: Record<string, string>) =>
      fetch(`${api}/reviews`, { method: "POST", headers: { cookie, "content-type": "application/json", ...headers }, body: JSON.stringify({ body: `cookie ${run}` }) });
    assert.equal((await write({ origin: site })).status, 201, "the app's own pages write as the member");
    const forged = await write({});
    assert.deepEqual([forged.status, (await forged.json()).code], [403, "invalid_csrf"], "a write without Origin needs the session's CSRF token");
    // A cross-site GET navigation carries a Lax cookie; WordPress would dispatch it as the overridden method.
    for (const [path, headers] of [
      ["/reviews?_method=POST", {}],
      ["/reviews", { "x-http-method-override": "POST" }],
    ] as const) {
      const overridden = await fetch(`${api}${path}`, { headers: { cookie, ...headers } });
      assert.deepEqual([overridden.status, (await overridden.json()).code], [403, "invalid_csrf"], `a method override is judged as a write: ${path}`);
    }
    // Two overrides that disagree: the read one can't hide the write one, whichever the server applies.
    for (const [path, headers] of [
      ["/reviews?_method=PATCH", { "x-http-method-override": "GET" }],
      ["/reviews?_method=GET", { "x-http-method-override": "PATCH" }],
    ] as const) {
      const overridden = await fetch(`${api}${path}`, { method: "POST", headers: { cookie, "content-type": "application/json", ...headers }, body: "{}" });
      assert.deepEqual([overridden.status, (await overridden.json()).code], [403, "invalid_csrf"], `a method override is judged as a write: ${path}`);
    }
  } finally {
    wp("option", "delete", "sp_test_rest_cookie_auth");
  }
});

test("guests: created on first write, below subscriber, upgraded in place with the same id", async () => {
  const first = createClient({ url: api, auth: { guests: true } });
  const entry: any = await (first as any).guestbook.create({ message: `hello ${run}` });
  const guest = (first as any).auth.session();
  assert.ok(guest, "the first write signed in a guest");
  const me = await call("GET", "/me", { token: guest.accessToken });
  assert.equal(me.json.data.role, "guest");
  const id = me.json.data.id as number;
  assert.equal(sql(`SELECT meta_value FROM wp_usermeta WHERE user_id = ${id} AND meta_key = 'wp_capabilities'`)[0].meta_value, 'a:1:{s:8:"sp_guest";b:1;}');
  assert.ok(entry.id, "the write went through as the guest");
  assert.deepEqual([me.json.data.plan, me.json.data.points, me.json.data.tags], ["free", 0, []], "a guest member gets the collection's defaults");
  const review = await call("POST", "/reviews", { token: guest.accessToken, body: { body: "five stars" } });
  assert.deepEqual([review.status, review.json.code], [403, "forbidden"], "a subscriber rule excludes guests");

  // The guest hands its browser to the hosted screen and verifies an email there.
  const handoff = await fetch(`${site}/identity/handoff`, { method: "POST", headers: { authorization: `Bearer ${guest.accessToken}` } });
  const { handoff: code } = await handoff.json();
  const verifier = b64(randomBytes(48));
  const query = new URLSearchParams({
    response_type: "code", client_id: app.id, redirect_uri: app.redirect, scope: "openid email profile", state: b64(randomBytes(24)),
    nonce: b64(randomBytes(24)), code_challenge_method: "S256", code_challenge: b64(createHash("sha256").update(verifier).digest()), handoff: code,
  });
  const landing = await fetch(`${site}/identity/authorize?${query}`, { redirect: "manual" });
  assert.equal(landing.status, 302);
  assert.match(landing.headers.get("location")!, /\/identity\?upgrade=1&return_to=/);
  const cookie = landing.headers.getSetCookie().find((c) => c.startsWith("zi_session="))!.split(";")[0];
  const email = `guest-${run}@example.test`;
  const start = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/email`, {
    method: "POST", headers: { "content-type": "application/json", origin: site, cookie }, body: JSON.stringify({ email }),
  });
  const { data: { challenge_id } } = await start.json();
  // The harness keeps outgoing mail on disk (tests/wp/mu-plugins/capture-mail.php).
  const secret = /Your code is (\d{6})/.exec(wp("eval", `echo file_get_contents(WP_CONTENT_DIR . '/spacepress-test-mail/' . sanitize_file_name(${JSON.stringify(email)}) . '.txt');`))?.[1];
  assert.ok(secret, "the sign-in code was mailed");
  const verify = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/verify`, {
    method: "POST", headers: { "content-type": "application/json", origin: site, cookie }, body: JSON.stringify({ challenge_id, code: secret }),
  });
  assert.deepEqual(await verify.json(), { data: { kind: "signed_in" } });
  const upgraded = sql(`SELECT u.user_email, m.meta_value FROM wp_users u JOIN wp_usermeta m ON m.user_id = u.ID AND m.meta_key = 'wp_capabilities' WHERE u.ID = ${id}`)[0];
  assert.deepEqual(upgraded, { user_email: email, meta_value: 'a:1:{s:10:"subscriber";b:1;}' }, "same id, now a subscriber with the verified email");
  assert.equal((await call("GET", "/me", { token: guest.accessToken })).status, 401, "the guest's earlier tokens ended with the upgrade");
});

test("suspension blocks every channel: Bearer, application password and cookie + nonce", async () => {
  const bo = await member("bo");
  const tokens = await signIn(bo.email, bo.password);
  const appPassword = wp("user", "application-password", "create", String(bo.id), `suspend-${run}`, "--porcelain");
  const login = wp("user", "get", String(bo.id), "--field=user_login");
  const basic = { Authorization: "Basic " + btoa(`${login}:${appPassword}`) };
  // A WordPress login cookie with its REST nonce, as wp-admin and themes send it.
  const loginRes = await fetch(`${site}/wp-login.php`, {
    method: "POST", redirect: "manual",
    headers: { "content-type": "application/x-www-form-urlencoded", cookie: "wordpress_test_cookie=WP%20Cookie%20check" },
    body: new URLSearchParams({ log: login, pwd: bo.password, testcookie: "1" }),
  });
  const cookie = loginRes.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  const nonce = await (await fetch(`${site}/wp-admin/admin-ajax.php?action=rest-nonce`, { headers: { cookie } })).text();
  const viaCookie = () => fetch(`${api}/me`, { headers: { cookie, "x-wp-nonce": nonce } });
  assert.equal((await viaCookie()).status, 200, "cookie + nonce works before");
  assert.equal((await fetch(`${api}/me`, { headers: basic })).status, 200);
  wp("spacepress", "identity", "suspend", String(bo.id));
  const bearer = await call("GET", "/me", { token: tokens.json.access_token });
  assert.deepEqual([bearer.status, bearer.json.code], [403, "suspended"]);
  // spacepress-identity refuses a suspended account's application password: the API says so (403
  // account_unavailable, as core's authentication error is), and never acts as the account.
  const viaApp = await fetch(`${api}/me`, { headers: basic });
  assert.deepEqual([viaApp.status, (await viaApp.json()).code], [403, "account_unavailable"]);
  const write = await fetch(`${api}/reviews`, { method: "POST", headers: { ...basic, "content-type": "application/json" }, body: JSON.stringify({ body: "as suspended" }) });
  assert.equal(write.status, 403, "a suspended account can't write");
  const viaAbility = await fetch(`${site}/wp-json/wp-abilities/v1/abilities/blog/guestbook-create/run`, { method: "POST", headers: { ...basic, "content-type": "application/json" }, body: JSON.stringify({ input: { message: "x" } }) });
  assert.deepEqual([viaAbility.status, (await viaAbility.json()).code], [403, "account_unavailable"]);
  // A session WordPress resolved some other way (a cookie issued before suspension, a plugin) still
  // meets WpAuth's own suspension check on every SpacePress channel.
  const viaRuntime = wp("eval", `wp_set_current_user(${bo.id}); try { \\SpacePress\\Wp\\WpAuth::current(); echo 'allowed'; } catch (\\SpacePress\\HttpError $e) { echo $e->errorCode; }`);
  assert.equal(viaRuntime, "suspended");
  // spacepress-identity also refuses native sign-in and destroys WordPress sessions on suspension.
  const cookieAfter = await viaCookie();
  assert.ok([401, 403].includes(cookieAfter.status), `the cookie no longer works (${cookieAfter.status})`);
  wp("spacepress", "identity", "restore", String(bo.id));
  assert.equal((await fetch(`${api}/me`, { headers: basic })).status, 200, "restored accounts work again");
});

test("a member row is a WordPress user: wp_users, usermeta in SCF's forms, WordPress's password", async () => {
  const cy = await member("cy");
  assert.deepEqual(sql(`SELECT user_email, display_name FROM wp_users WHERE ID = ${cy.id}`)[0], { user_email: cy.email, display_name: "cy" });
  assert.match(sql(`SELECT user_pass FROM wp_users WHERE ID = ${cy.id}`)[0].user_pass, /^\$wp\$|^\$P\$|^\$2y\$/, "WordPress's own hash");
  const self = await signIn(cy.email, cy.password);
  const patched = await call("PATCH", `/members/${cy.id}`, { token: self.json.access_token, body: { points: 7, tags: ["beta"] } });
  assert.equal(patched.status, 200, patched.text);
  const meta = Object.fromEntries(sql(`SELECT meta_key, meta_value FROM wp_usermeta WHERE user_id = ${cy.id} AND meta_key IN ('sp_points','sp_tags')`).map((r) => [r.meta_key, r.meta_value]));
  assert.deepEqual(meta, { sp_points: "7", sp_tags: 'a:1:{i:0;s:4:"beta";}' }, "multiple selects are SCF's serialized arrays");
  // An edit through SCF's own field API (what the profile screen saves) reads back through SpacePress.
  wp("eval", `update_field('field_sp_member_tags', ['early', 'beta'], 'user_${cy.id}');`);
  wp("user", "update", String(cy.id), "--display_name=Cy Edited");
  const row = await call("GET", `/members/${cy.id}`, { token: self.json.access_token });
  assert.deepEqual([row.json.data.name, row.json.data.tags, row.json.data.points], ["Cy Edited", ["early", "beta"], 7]);
  const filtered = await call("GET", "/members", { token: self.json.access_token, query: { where: JSON.stringify({ tags: { has: "early" } }) } });
  assert.deepEqual(filtered.json.data.map((r: any) => r.id), [cy.id], "filters compare SCF's stored form");
  const dupe = await member("dy");
  const dupeToken = (await signIn(dupe.email, dupe.password)).json.access_token;
  first("update", "members", JSON.stringify({ id: cy.id }), JSON.stringify({ handle: `cy-${run}`, joined: "2026-01-02" }));
  for (const handle of [`cy-${run}`, `free-${run}`]) {
    const refused = await call("PATCH", `/members/${dupe.id}`, { token: dupeToken, body: { handle } });
    assert.deepEqual([refused.status, refused.json.code, refused.json.pointer], [403, "forbidden", "/handle"], "self-read never reveals a competing handle");
  }
  // An administrator already sees every user in WordPress, so creating a member answers plainly:
  // a taken email is a conflict, a free one is created.
  const clash = await http("POST", `${api}/members`, { as: "admin", body: { email: cy.email, name: "Probe", password: "probe password 1" } });
  assert.deepEqual([clash.status, clash.json.code, clash.json.pointer], [409, "unique_violation", "/email"], "an administrator is told the email is taken");
  const made = await http("POST", `${api}/members`, { as: "admin", body: { email: `free-${run}@example.test`, name: "Probe", password: "probe password 1" } });
  // The read rule is "self", so the answer carries no row: the member is in wp_users.
  assert.deepEqual([made.status, made.json.data], [201, null], "an administrator creates a member with an email");
  assert.equal(sql(`SELECT COUNT(*) AS n FROM wp_users WHERE user_email = 'free-${run}@example.test'`)[0].n, "1");
  const taken = JSON.parse(wpTry("spacepress", "update", "members", JSON.stringify({ id: dupe.id }), JSON.stringify({ handle: `cy-${run}` })));
  assert.deepEqual([taken.error.status, taken.error.code, taken.error.pointer], [409, "unique_violation", "/handle"], "trusted writes still enforce unique usermeta");
  // Uniqueness compares the stored (SCF) form: a date is kept as Ymd.
  const sameDay = JSON.parse(wpTry("spacepress", "update", "members", JSON.stringify({ id: dupe.id }), JSON.stringify({ joined: "2026-01-02" })));
  assert.deepEqual([sameDay.error.status, sameDay.error.pointer], [409, "/joined"]);
  // A member's role is the one SpacePress authenticates them with: a contributor (edit_posts without publish_posts) stays below author.
  wp("user", "set-role", String(dupe.id), "contributor");
  const asContributor = await call("GET", "/me", { token: (await signIn(dupe.email, dupe.password)).json.access_token });
  assert.equal(asContributor.json.data.role, "subscriber", "a WordPress contributor without publish_posts maps below author (subscriber)");
  const byRole = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id, role: "subscriber" } })));
  assert.deepEqual(byRole.data.map((r: any) => r.id), [dupe.id], "filters on role decide it as authentication does");
  // Capabilities granted or denied to the user directly count the same way.
  wp("user", "set-role", String(dupe.id), "subscriber");
  wp("user", "add-cap", String(dupe.id), "manage_options");
  const granted = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id } })));
  assert.equal(granted.data[0].role, "admin", "a direct grant of manage_options makes an admin");
  wp("user", "remove-cap", String(dupe.id), "manage_options");
  wp("user", "set-role", String(dupe.id), "editor");
  wp("eval", `$u = new WP_User(${dupe.id}); $u->add_cap('edit_others_posts', false);`);
  const denied = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id, role: "author" } })));
  assert.deepEqual(denied.data.map((r: any) => r.role), ["author"], "an editor denied edit_others_posts is an author, in filters too");
  wp("eval", `$u = new WP_User(${dupe.id}); $u->remove_cap('edit_others_posts'); $u->set_role('author'); $u->add_cap('publish_posts', false);`);
  const authorDenied = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id, role: "subscriber" } })));
  assert.deepEqual(authorDenied.data.map((r: any) => r.role), ["subscriber"], "an author denied publish_posts holds no author capability: a subscriber");
  const authRole = wp("eval", `echo \\SpacePress\\Wp\\WpAuth::map(new WP_User(${dupe.id}))['role'];`);
  assert.equal(authRole, "subscriber", "the same answer authentication gives");
  // Several roles, one granting and a later one denying manage_options: rows follow WordPress's merge.
  wp("eval", `add_role('sp_test_deny', 'Deny', ['manage_options' => false]); $u = new WP_User(${dupe.id}); $u->set_role('administrator'); $u->add_role('sp_test_deny');`);
  const authenticated = wp("eval", `echo \\SpacePress\\Wp\\WpAuth::map(new WP_User(${dupe.id}))['role'];`);
  const merged = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id, role: authenticated } })));
  assert.equal(merged.data[0]?.role, authenticated, "rows and role filters follow WordPress's ordered merge");
  assert.notEqual(authenticated, "admin", "the later role's denial wins, as in WordPress");
  wp("eval", `$u = new WP_User(${dupe.id}); $u->remove_role('sp_test_deny'); $u->set_role('subscriber'); remove_role('sp_test_deny');`);
  // Capability changes that don't go through a role assignment still move the stored role.
  wp("eval", `$u = new WP_User(${dupe.id}); $u->set_role('administrator'); $u->remove_all_caps();`);
  assert.equal(JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id } }))).data[0].role, "subscriber", "remove_all_caps");
  wp("user", "set-role", String(dupe.id), "author");
  wp("cap", "remove", "author", "publish_posts");
  try {
    assert.equal(JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id, role: "subscriber" } }))).data.length, 1, "a role definition edit");
  } finally {
    wp("cap", "add", "author", "publish_posts");
  }
  assert.equal(JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: dupe.id } }))).data[0].role, "author", "and back");
  wp("user", "set-role", String(dupe.id), "subscriber");
});

test("a hosted sign-up (no SpacePress create) is a member with the collection's defaults", async () => {
  const email = `hosted-${run}@example.test`;
  const start = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/email`, {
    method: "POST", headers: { "content-type": "application/json", origin: site }, body: JSON.stringify({ email }),
  });
  const { data: { challenge_id } } = await start.json();
  const code = /Your code is (\d{6})/.exec(wp("eval", `echo file_get_contents(WP_CONTENT_DIR . '/spacepress-test-mail/' . sanitize_file_name(${JSON.stringify(email)}) . '.txt');`))?.[1];
  const verify = await fetch(`${site}/wp-json/spacepress-identity/v1/sign-in/verify`, {
    method: "POST", headers: { "content-type": "application/json", origin: site }, body: JSON.stringify({ challenge_id, code }),
  });
  assert.deepEqual(await verify.json(), { data: { kind: "signed_in" } });
  const id = Number(sql(`SELECT ID FROM wp_users WHERE user_email = '${email}'`)[0].ID);
  const row = JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id } })));
  assert.deepEqual([row.data[0].plan, row.data[0].points, row.data[0].tags], ["free", 0, []]);
});

test("existing WordPress users become members with defaults when the app (re)activates", () => {
  const id = wp("user", "create", `before-${run}`, `before-${run}@example.test`, "--porcelain");
  wp("user", "meta", "delete", id, "sp_plan");
  wp("plugin", "deactivate", "spacepress-app-blog");
  wp("plugin", "activate", "spacepress-app-blog");
  assert.equal(wp("user", "meta", "get", id, "sp_plan"), "free");
});

test("a rolled-back member update leaves no usermeta in WordPress's cache", () => {
  const out = wp("eval", `
    $plugin = \\SpacePress\\Wp\\Runtime::plugin(); $db = $plugin->app()->db;
    $id = $db->insert('members', ['email' => 'rb-${run}@example.test', 'name' => 'rb'], true)[0]['id'];
    try { $db->transaction(function () use ($db, $id) {
      $db->update('members', ['points' => 99], ['id' => $id]);
      get_user_meta($id, 'sp_points', true); // a hook reads the new value
      throw new RuntimeException('rollback');
    }); } catch (RuntimeException $e) {}
    echo get_user_meta($id, 'sp_points', true);`);
  assert.equal(out, "0");
});

test("member showIf on profile forms: live rules on member fields, core-column rules settled on the saved member", () => {
  const id = wp("user", "create", `form-${run}`, `form-${run}@example.test`, "--porcelain", "--display_name=Plain");
  // What SCF's profile form renders: each member field after acf/prepare_field, for that user.
  const rendered = (user: string) => JSON.parse(wp("eval", [
    `wp_set_current_user(${user});`,
    `acf_set_form_data(['post_id' => 'user_${user}']);`,
    "$out = [];",
    "foreach (acf_get_fields('group_sp_members') as $f) {",
    "  $p = apply_filters('acf/prepare_field', $f);",
    "  $out[$f['name']] = $p === false ? 'hidden' : ($p['conditional_logic'] ?: 0);",
    "}",
    "echo wp_json_encode(['perk' => $out['sp_perk'], 'badge' => $out['sp_badge'], 'sponsored' => $out['sp_sponsored'], 'sections' => $out['sp_sections'], 'fields' => array_keys($out)]);",
  ].join("\n")));
  const plain = rendered(id);
  assert.deepEqual(plain.perk, [[{ field: "field_sp_member_plan", operator: "==", value: "pro" }]], "a rule on a member field stays live for SCF");
  assert.deepEqual(plain.sections, [[{ field: "field_sp_member_plan", operator: "==", value: "pro" }]], "a structured member field's showIf is live too");
  assert.equal(plain.badge, "hidden", "a rule on the core name column is settled against the saved member: not shown");
  assert.equal(plain.fields.includes("sp_sponsorId"), false, "references aren't profile fields");
  assert.equal(plain.sponsored, "hidden", "a rule on a non-profile column is settled against the saved member, never watching a missing field");
  wp("user", "update", id, "--display_name=Cy Edited");
  assert.equal(rendered(id).badge, 0, "once the saved name matches, the field shows unconditionally");
});

/** A wp-admin session for a WordPress login: cookies, as the browser holds them after signing in. */
async function adminCookie(login: string, password: string): Promise<string> {
  // Polylang sends the first wp-admin request within 30s of activation to its setup wizard.
  wp("transient", "delete", "pll_activation_redirect");
  const res = await fetch(`${site}/wp-login.php`, {
    method: "POST", redirect: "manual",
    headers: { "content-type": "application/x-www-form-urlencoded", cookie: "wordpress_test_cookie=WP%20Cookie%20check" },
    body: new URLSearchParams({ log: login, pwd: password, testcookie: "1" }),
  });
  return res.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
}

const decode = (v: string) => v.replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/**
 * Every control of the profile form as a browser submits it: text-like inputs and hidden inputs with
 * their values, checked boxes, the selected options, textareas. SCF's repeater/blocks templates
 * (`acfcloneindex`) are skipped, as SCF's script disables them before submitting.
 */
function successfulControls(html: string): [string, string][] {
  const form = html.slice(html.indexOf('<form id="your-profile"'), html.indexOf("</form>", html.indexOf('<form id="your-profile"')));
  const out: [string, string][] = [];
  const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`, "s"))?.[2];
  for (const [tag] of form.matchAll(/<input\b[^>]*>/gs)) {
    const name = attr(tag, "name");
    const type = (attr(tag, "type") ?? "text").toLowerCase();
    if (!name || /\bdisabled\b/.test(tag) || name.includes("acfcloneindex") || ["submit", "button", "file", "image", "reset"].includes(type)) continue;
    if ((type === "checkbox" || type === "radio") && !/\bchecked\b/.test(tag)) continue;
    if (type === "password") continue; // left blank: no password change
    out.push([decode(name), decode(attr(tag, "value") ?? (type === "checkbox" ? "on" : ""))]);
  }
  for (const [, open, body] of form.matchAll(/<select\b([^>]*)>(.*?)<\/select>/gs)) {
    const name = attr(open, "name");
    if (!name || /\bdisabled\b/.test(open) || name.includes("acfcloneindex")) continue;
    const options = [...body.matchAll(/<option\b([^>]*)>(.*?)<\/option>/gs)];
    const chosen = options.filter(([, a]) => /\bselected\b/.test(a));
    for (const [, a, label] of chosen.length > 0 || /\bmultiple\b/.test(open) ? chosen : options.slice(0, 1)) out.push([decode(name), decode(attr(a, "value") ?? label)]);
  }
  for (const [, open, body] of form.matchAll(/<textarea\b([^>]*)>(.*?)<\/textarea>/gs)) {
    const name = attr(open, "name");
    if (name && !name.includes("acfcloneindex")) out.push([decode(name), decode(body)]);
  }
  return out;
}

/**
 * Load a profile screen and submit it as the browser does: every control as rendered, with `set`
 * replacing (or adding) the named controls and `drop` removing them (a repeater row deleted).
 */
async function saveProfile(cookie: string, screen: string, set: Record<string, string> = {}, drop: (name: string) => boolean = () => false, renderedHtml?: string) {
  let html = renderedHtml;
  if (html === undefined) {
    const page = await fetch(`${site}/wp-admin/${screen}`, { headers: { cookie }, redirect: "manual" });
    assert.equal(page.status, 200, `${screen} didn't render: ${page.status} ${page.headers.get("location") ?? ""}`);
    html = await page.text();
  }
  const controls = successfulControls(html).filter(([name]) => !(name in set) && !drop(name));
  // Each set control goes where the browser would put it: right after the controls of the field it
  // belongs to (SCF's empty placeholder for a list comes first, its rows after it, so PHP keeps the rows).
  const body = [...controls];
  for (const [name, value] of Object.entries(set)) {
    let at = body.length;
    for (let prefix = name; prefix.includes("["); prefix = prefix.slice(0, prefix.lastIndexOf("["))) {
      const last = body.findLastIndex(([n]) => n === prefix || n.startsWith(prefix + "["));
      if (last >= 0) {
        at = last + 1;
        break;
      }
    }
    body.splice(at, 0, [name, value]);
  }
  const nonce = html.match(/acf\.data = .*?"nonce":"([^"]+)"/)?.[1];
  if (!nonce) throw new Error("SCF validation nonce is missing from the profile screen");
  const validationBody = new URLSearchParams(body);
  validationBody.set("action", "acf/validate_save_post");
  validationBody.set("nonce", nonce);
  const validationRes = await fetch(`${site}/wp-admin/admin-ajax.php`, {
    method: "POST", headers: { cookie, "content-type": "application/x-www-form-urlencoded" }, body: validationBody,
  });
  const validation = await validationRes.json();
  assert.equal(validation.success, true, JSON.stringify(validation));
  if (validation.data.valid !== 1) return { status: validationRes.status, html, text: JSON.stringify(validation.data.errors) };
  const res = await fetch(`${site}/wp-admin/${screen.split("?")[0]}`, {
    method: "POST", redirect: "manual",
    headers: { cookie, "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(body),
  });
  const responseHtml = res.status === 302 ? html : await res.text();
  const text = res.status === 302 ? "" : responseHtml.replace(/<style[\s\S]*?<\/style>/, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  return { status: res.status, html: responseHtml, text };
}

/** `acf[...]` control name: field names are prefixed with the member field key; row ids and SCF's own keys aren't. */
const acf = (...keys: string[]) => `acf${keys.map((k) => `[${k.startsWith("row-") || k === "acf_fc_layout" ? k : `field_sp_member_${k}`}]`).join("")}`;
const memberRow = (id: number) => JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id } }))).data[0];

/** A member signed into wp-admin with their own password. */
async function profileMember(tag: string) {
  const m = await member(tag);
  return { ...m, cookie: await adminCookie(wp("user", "get", String(m.id), "--field=user_login"), m.password) };
}

test("structured member fields render on the member's own profile, but not on the add-user form", async () => {
  const gu = await profileMember("gu");
  const page = await (await fetch(`${site}/wp-admin/profile.php`, { headers: { cookie: gu.cookie } })).text();
  for (const name of ["sp_address", "sp_links", "sp_sections"]) assert.match(page, new RegExp(`data-name="${name}"`), name);
  assert.deepEqual(successfulControls(page).find(([name]) => name === acf("address", "address_source")), [acf("address", "address_source"), "signup"], "new groups render their non-boolean defaults");
  assert.doesNotMatch(page, /data-name="sp_notes"/, "a group holding a sub-field the member can't read isn't rendered");
  // The collection's read rule ("self") decides the form too: an admin editing this member sees none of its fields.
  wp("eval", `\\SpacePress\\Wp\\Runtime::plugin()->db()->update('members', ['address' => ['city' => 'Oslo']], ['id' => ${gu.id}]);`);
  const asAdmin = await (await fetch(`${site}/wp-admin/user-edit.php?user_id=${gu.id}`, { headers: { cookie: await adminCookie("admin", "spacepress-test-admin") } })).text();
  assert.match(asAdmin, /name="nickname"/, "the screen itself renders");
  assert.doesNotMatch(asAdmin, /data-name="sp_/, "no member field, so no member value");
  assert.doesNotMatch(asAdmin, /Oslo/);
  const addForm = await (await fetch(`${site}/wp-admin/user-new.php`, { headers: { cookie: await adminCookie("admin", "spacepress-test-admin") } })).text();
  assert.match(addForm, /data-name="sp_plan"/);
  assert.doesNotMatch(addForm, /data-name="sp_(address|links|sections)"/, "no checked path creates users with structured values");
});

test("a profile save writes structured fields through SpacePress, in SpacePress's storage form and UTC", async () => {
  const hu = await profileMember("hu");
  // An untouched save of the whole form changes nothing and runs no member hook.
  const untouched = await saveProfile(hu.cookie, "profile.php");
  assert.equal(untouched.status, 302, untouched.text.slice(0, 400));
  assert.deepEqual([memberRow(hu.id).address, memberRow(hu.id).links, memberRow(hu.id).addressBy], [null, null, null], "never set, still unset");
  // The date picker posts site time; SpacePress keeps UTC (Berlin is UTC+2 in July).
  wp("option", "update", "timezone_string", "Europe/Berlin");
  try {
    const saved = await saveProfile(hu.cookie, "profile.php", {
      display_name: "Profile name",
      [acf("address", "address_city")]: "Oslo",
      [acf("links", "row-0", "links_label")]: "visible",
      [acf("links", "row-0", "links_detail")]: "Site detail",
      [acf("links", "row-0", "links_metadata", "links_metadata_bio")]: "",
      [acf("plan")]: "pro",
      [acf("links", "row-0", "links_at")]: "2026-07-01 14:30:00",
      [acf("sections", "row-0", "acf_fc_layout")]: "bio",
      [acf("sections", "row-0", "sections_bio_body")]: "Hello",
    });
    assert.equal(saved.status, 302, saved.text.slice(0, 400));
    const row = memberRow(hu.id);
    assert.deepEqual([row.address, row.links, row.sections], [
      { city: "Oslo", source: "signup", defaults: { clock: { at: "2026-10-25T00:30:00.123Z" } }, channel: "member", since: "2026-10-25T00:30:00.123Z", verified: false, optional: true, prefs: null, district: null },
      [{ label: "visible", at: "2026-07-01T12:30:00.000Z", detail: "Site detail", metadata: { bio: null } }],
      [{ layout: "bio", body: "Hello" }],
    ]);
    assert.deepEqual(JSON.parse(wp("spacepress", "find", "member_updates", JSON.stringify({ where: { memberId: hu.id } }))).data.map(({ name, city }: { name: string; city: string | null }) => ({ name, city })),
      [{ name: "Profile name", city: "Oslo" }], "afterUpdate sees the new core and structured fields together");
    assert.equal(row.addressBy, hu.id, "the member hook saw the signed-in member as ctx.user");
    assert.deepEqual(JSON.parse(sql(`SELECT meta_value FROM wp_usermeta WHERE user_id = ${hu.id} AND meta_key = 'sp_address'`)[0].meta_value),
      { city: "Oslo", source: "signup", defaults: { clock: { at: "2026-10-25T00:30:00.123Z" } }, channel: "member", since: "2026-10-25T00:30:00.123Z", verified: false, optional: true, prefs: null, district: null }, "one usermeta row in SpacePress's storage form, as the API writes it");
    // The form shows the saved values back in site time, so saving it again unchanged is a no-op.
    const again = await saveProfile(hu.cookie, "profile.php");
    assert.match(again.html, /value="2026-07-01 14:30:00"/);
    assert.equal(again.status, 302, again.text.slice(0, 400));
    assert.deepEqual(memberRow(hu.id).links, row.links);
    const changedTime = await saveProfile(hu.cookie, "profile.php", { [acf("links", "row-0", "links_at")]: "2026-07-01 12:30:00" });
    assert.equal(changedTime.status, 302, changedTime.text.slice(0, 400));
    assert.equal(memberRow(hu.id).links[0].at, "2026-07-01T10:30:00.000Z", "editing the wall clock to the saved UTC hour is still an edit");
  } finally {
    wp("option", "update", "timezone_string", "");
  }
  // Saved instants the picker can't show exactly survive an untouched save: milliseconds, and the
  // hour the end of summer time repeats (00:30 and 01:30 UTC both show as 02:30 in Berlin).
  // A sub-field SCF doesn't post (its showIf hides it) keeps its value.
  wp("eval", `\\SpacePress\\Wp\\Runtime::plugin()->db()->update('members', ['address' => ['city' => 'Bergen', 'district' => 'Sentrum', 'optional' => null], 'links' => [['label' => 'ms', 'at' => '2026-07-01T12:30:00.123Z', 'detail' => 'MS detail', 'metadata' => ['bio' => null]], ['label' => 'dst', 'at' => '2026-10-25T01:30:00.000Z', 'detail' => 'DST detail', 'metadata' => ['bio' => null]]], 'sections' => [['layout' => 'quote', 'text' => 'A', 'cite' => 'A cite'], ['layout' => 'quote', 'text' => 'B', 'cite' => 'B cite']]], ['id' => ${hu.id}]);`);
  wp("option", "update", "timezone_string", "Europe/Berlin");
  try {
    const hidden = (name: string) => name === acf("address", "address_district") || name.endsWith("[field_sp_member_links_detail]") || name.endsWith("[field_sp_member_sections_quote_cite]");
    const kept = await saveProfile(hu.cookie, "profile.php", {}, hidden);
    assert.equal(kept.status, 302, kept.text.slice(0, 400));
    assert.deepEqual(memberRow(hu.id).links, [
      { label: "ms", at: "2026-07-01T12:30:00.123Z", detail: "MS detail", metadata: { bio: null } },
      { label: "dst", at: "2026-10-25T01:30:00.000Z", detail: "DST detail", metadata: { bio: null } },
    ]);
    // Deleting the first row keeps the surviving row's own hidden values, not its predecessor's.
    const deleted = await saveProfile(hu.cookie, "profile.php", {}, (name) => hidden(name) || name.startsWith(acf("links", "row-0")) || name.startsWith(acf("sections", "row-0")));
    assert.equal(deleted.status, 302, deleted.text.slice(0, 400));
    assert.deepEqual(memberRow(hu.id).sections, [{ layout: "quote", text: "B", cite: "B cite" }]);
  } finally {
    wp("option", "update", "timezone_string", "");
  }
  assert.deepEqual([memberRow(hu.id).address, memberRow(hu.id).links], [
    { city: "Bergen", source: "signup", defaults: { clock: { at: "2026-10-25T00:30:00.123Z" } }, channel: "member", since: "2026-10-25T00:30:00.123Z", verified: false, optional: null, prefs: null, district: "Sentrum" },
    [{ label: "dst", at: "2026-10-25T01:30:00.000Z", detail: "DST detail", metadata: { bio: null } }],
  ]);
  // Removing the last repeater row empties the list.
  const emptied = await saveProfile(hu.cookie, "profile.php", { [acf("links")]: "" }, (name) => name.startsWith(acf("links") + "["));
  assert.equal(emptied.status, 302, emptied.text.slice(0, 400));
  assert.deepEqual(memberRow(hu.id).links, []);
  const hooked = await saveProfile(hu.cookie, "profile.php", { display_name: "Name from form", [acf("address", "address_city")]: "Hooked" });
  assert.equal(hooked.status, 302, hooked.text.slice(0, 400));
  assert.equal(memberRow(hu.id).name, "Name from hook", "beforeUpdate core-field mutations apply after core's form write");
  const updates = JSON.parse(wp("spacepress", "find", "member_updates", JSON.stringify({ where: { memberId: hu.id }, orderBy: { id: "asc" } }))).data;
  assert.deepEqual([updates.at(-1).name, updates.at(-1).city], ["Name from hook", "Hooked"], "afterUpdate observes the hook's final core value too");
});

test("a refused profile save keeps nothing, core's user fields included, and answers with SpacePress's reason", async () => {
  const iu = await profileMember("iu");
  await saveProfile(iu.cookie, "profile.php", { [acf("address", "address_city")]: "Oslo" });
  const name = () => sql(`SELECT display_name FROM wp_users WHERE ID = ${iu.id}`)[0].display_name;
  const before = name();
  const nickname = wp("user", "meta", "get", String(iu.id), "nickname");
  // Field access: an admin-only sub-field, set from the member's own form.
  const forged = await saveProfile(iu.cookie, "profile.php", { [acf("address", "address_verified")]: "1", nickname: "Forged" });
  assert.equal(forged.status, 403);
  assert.match(forged.text, /verified/);
  // A field the form never rendered is refused whatever is posted, so a guess can't probe its value.
  wp("eval", `\\SpacePress\\Wp\\Runtime::plugin()->db()->update('members', ['notes' => ['private' => 'secret']], ['id' => ${iu.id}]);`);
  for (const guess of ["secret", "wrong", ""]) {
    const probe = await saveProfile(iu.cookie, "profile.php", { [acf("notes", "notes_private")]: guess });
    assert.equal(probe.status, 403, `guess ${JSON.stringify(guess)}`);
  }
  // A surrounding Db cannot replace the plugin's profile field policy.
  const profileHtml = await (await fetch(`${site}/wp-admin/profile.php`, { headers: { cookie: iu.cookie } })).text();
  const scopedBody = new URLSearchParams(successfulControls(profileHtml));
  scopedBody.set(acf("notes", "notes_private"), "replacement");
  const encoded = Buffer.from(scopedBody.toString()).toString("base64");
  const scoped = JSON.parse(wp("eval", `
    parse_str(str_replace('; ', '&', base64_decode('${Buffer.from(iu.cookie).toString("base64")}')), $_COOKIE);
    wp_set_current_user(${iu.id});
    parse_str(base64_decode('${encoded}'), $_POST);
    $app = \\SpacePress\\Wp\\Plugin::instance()->db();
    $spec = $app->schema()->collection('members');
    unset($spec['columns']['notes']['fields']['private']['access']);
    $schema = new \\SpacePress\\Schema(['collections' => ['members' => $spec]]);
    $other = new \\SpacePress\\Db($app->store(), $schema, $app->media(), 'wp');
    add_filter('wp_die_handler', static fn () => static function ($message, $title, $args): never {
      throw new \\SpacePress\\HttpError((int) ($args['response'] ?? 500), (string) ($args['code'] ?? 'error'), strip_tags($message));
    });
    $status = 200;
    try { $other->current(static fn () => \\SpacePress\\Wp\\ProfileForm::begin(${iu.id})); \\SpacePress\\Wp\\ProfileForm::end(${iu.id}); }
    catch (\\SpacePress\\HttpError $error) { $status = $error->status; }
    echo wp_json_encode([$status, \\SpacePress\\db() === $app]);
  `));
  assert.deepEqual(scoped, [403, true]);
  assert.deepEqual(memberRow(iu.id).notes, { private: "secret" });
  // The same answer when nothing is stored there.
  const empty = await profileMember("iv");
  assert.equal((await saveProfile(empty.cookie, "profile.php", { [acf("notes", "notes_private")]: "" })).status, 403);
  assert.equal(memberRow(empty.id).notes, null);
  // A hook's unique value keeps the profile viewer, although the original-row authorization is done.
  const prefix = `oracle-${run}-`;
  wp("eval", `\\SpacePress\\Wp\\Plugin::instance()->db()->update('members', ['handle' => '${prefix}taken'], ['id' => ${empty.id}]);`);
  const hook = `<?php add_action('sp_runtime_loaded', static function (): void {
    \\SpacePress\\Extensions::onWrite(static function (string $op, string $collection, array &$data): void {
      $city = $data['address']['city'] ?? null;
      if ($op === 'update' && $collection === 'members' && is_string($city) && str_starts_with($city, '${prefix}')) $data['handle'] = $city;
    });
  });`;
  wp("eval", `file_put_contents(WPMU_PLUGIN_DIR . '/r-profile-oracle.php', base64_decode('${Buffer.from(hook).toString("base64")}'));`);
  try {
    for (const suffix of ["taken", "free"]) {
      const generated = await saveProfile(iu.cookie, "profile.php", { [acf("address", "address_city")]: prefix + suffix, nickname: "Oracle probe" });
      assert.equal(generated.status, 403, generated.text);
      assert.match(generated.text, /handle/);
      assert.deepEqual([memberRow(iu.id).handle, wp("user", "meta", "get", String(iu.id), "nickname")], [null, nickname]);
    }
  } finally {
    wp("eval", "unlink(WPMU_PLUGIN_DIR . '/r-profile-oracle.php');");
  }
  // SpacePress still enforces required children after reconciling the effective group values.
  const missing = await saveProfile(iu.cookie, "profile.php", {
    [acf("links", "row-0", "links_label")]: "visible",
    [acf("links", "row-0", "links_metadata", "links_metadata_bio")]: "",
  });
  assert.equal(missing.status, 200);
  assert.match(missing.text, /detail is required/);
  // Validation: the repeater's max(3).
  const tooMany = await saveProfile(iu.cookie, "profile.php", Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[acf("links", `row-${i}`, "links_label"), `L${i}`], [acf("links", `row-${i}`, "links_detail"), `D${i}`], [acf("links", `row-${i}`, "links_metadata", "links_metadata_bio"), ""]])));
  assert.notEqual(tooMany.status, 302);
  assert.match(tooMany.text, /links must have at most 3 items/);
  // A member hook that throws.
  const thrown = await saveProfile(iu.cookie, "profile.php", { [acf("address", "address_city")]: "Throw", nickname: "Thrown" });
  assert.deepEqual([thrown.status, /address hook refused/.test(thrown.text)], [409, true]);
  assert.deepEqual([name(), wp("user", "meta", "get", String(iu.id), "nickname")], [before, nickname], "core's user update rolled back with it");
  assert.deepEqual([memberRow(iu.id).address, memberRow(iu.id).links, memberRow(iu.id).notes], [{ city: "Oslo", source: "signup", defaults: { clock: { at: "2026-10-25T00:30:00.123Z" } }, channel: "member", since: "2026-10-25T00:30:00.123Z", verified: false, optional: true, prefs: null, district: null }, null, { private: "secret" }]);
  // A real failed upgrade must refuse the form, never fall through to the trusted-code write path.
  const rendered = await (await fetch(`${site}/wp-admin/profile.php`, { headers: { cookie: iu.cookie } })).text();
  const appDir = fileURLToPath(new URL(`.wp-content/plugins/${harness.plugin}/sp/app/`, import.meta.url));
  const schema = readFileSync(appDir + "schema.php");
  const migrationDir = appDir + "migrations/20990101000000_probe1_profile";
  mkdirSync(migrationDir);
  writeFileSync(migrationDir + "/migration.sql", "INSERT INTO `{prefix}missing_profile_table` (`n`) VALUES (1);\n");
  appendFileSync(appDir + "schema.php", "\n// profile upgrade probe\n");
  const waitForStatus = async (status: number) => {
    const deadline = Date.now() + 30_000;
    while ((await fetch(`${api}/posts?limit=1`)).status !== status) {
      assert.ok(Date.now() < deadline, `upgrade did not reach HTTP ${status}`);
      await new Promise((resolve) => setImmediate(resolve));
    }
  };
  try {
    await waitForStatus(503);
    const unavailable = await saveProfile(iu.cookie, "profile.php", { [acf("address", "address_verified")]: "1", nickname: "Unavailable" }, () => false, rendered);
    assert.equal(unavailable.status, 503);
    assert.match(unavailable.text, /Storage is being upgraded/);
  } finally {
    rmSync(migrationDir, { recursive: true });
    writeFileSync(appDir + "schema.php", schema);
    await waitForStatus(200);
  }
  assert.deepEqual([memberRow(iu.id).address.verified, wp("user", "meta", "get", String(iu.id), "nickname")], [false, nickname]);

});

test("a profile save core rejects (mismatched passwords) keeps nothing, member fields included", async () => {
  const ku = await profileMember("ku");
  wp("eval", `\\SpacePress\\Wp\\Runtime::plugin()->db()->update('members', ['links' => [['label' => 'hidden', 'detail' => 'Saved detail', 'metadata' => ['bio' => null]]]], ['id' => ${ku.id}]);`);
  const hidden = (name: string) => name.endsWith("[field_sp_member_links_detail]");
  const rejected = await saveProfile(ku.cookie, "profile.php", { [acf("address", "address_city")]: "Paris", pass1: "new-password-one", pass2: "new-password-two" }, hidden);
  assert.equal(rejected.status, 200, "core shows the form again with its error");
  assert.match(rejected.text, /passwords do not match/i);
  assert.equal(memberRow(ku.id).address, null, "the member field staged before core refused is gone");
  // Submit the redisplayed error form itself: SCF has prefixed its submitted row keys again.
  const next = await saveProfile(ku.cookie, "profile.php", { [acf("address", "address_city")]: "Lyon" }, hidden, rejected.html);
  assert.equal(next.status, 302, next.text.slice(0, 400));
  assert.equal(memberRow(ku.id).address.city, "Lyon");
  assert.deepEqual(memberRow(ku.id).links, [{ label: "hidden", at: null, detail: "Saved detail", metadata: { bio: null } }]);
});

test("the update rule decides profile saves: an admin is refused another member under \"self\", and sets admin-only fields on their own", async () => {
  const ju = await profileMember("ju");
  const admin = await adminCookie("admin", "spacepress-test-admin");
  const other = await saveProfile(admin, `user-edit.php?user_id=${ju.id}`, { [acf("address", "address_city")]: "Bergen" });
  assert.equal(other.status, 403);
  assert.match(other.text, /update members rows/);
  assert.equal((await http("PATCH", `${api}/members/${ju.id}`, { as: "admin", body: { address: { city: "Bergen" } } })).status, 404, "the API's answer to the same write");
  assert.equal(memberRow(ju.id).address, null);
  // The same request cannot change a core column to make the original row pass its update rule.
  const denied = await saveProfile(ju.cookie, "profile.php", { display_name: "Unlocked", [acf("address", "address_city")]: "Gated" });
  assert.equal(denied.status, 403);
  assert.deepEqual([memberRow(ju.id).name, memberRow(ju.id).address], ["ju", null]);
  wp("user", "update", String(ju.id), "--display_name=Unlocked");
  const allowed = await saveProfile(ju.cookie, "profile.php", { display_name: "Locked again", [acf("address", "address_city")]: "Gated" });
  assert.equal(allowed.status, 302, allowed.text.slice(0, 400));
  assert.deepEqual([memberRow(ju.id).name, memberRow(ju.id).address.city], ["Locked again", "Gated"], "authorization uses the original row even when the saved row no longer matches");
  const own = await saveProfile(admin, "profile.php", { [acf("address", "address_city")]: "Rome", [acf("address", "address_verified")]: "1" });
  assert.equal(own.status, 302, own.text.slice(0, 400));
  assert.deepEqual(memberRow(harness.users.admin.id).address, { city: "Rome", source: "signup", defaults: { clock: { at: "2026-10-25T00:30:00.123Z" } }, channel: "member", since: "2026-10-25T00:30:00.123Z", verified: true, optional: true, prefs: null, district: null });
});

test("update_field on a structured member field is a trusted SpacePress write; get_field reads it back by name", () => {
  const id = wp("user", "create", `code-${run}`, `code-${run}@example.test`, "--porcelain");
  wp("option", "update", "timezone_string", "Europe/Berlin");
  try {
    const out = JSON.parse(wp("eval", [
      `$before = get_field('sp_links', 'user_${id}');`,
      `update_field('field_sp_member_links', [['field_sp_member_links_label' => 'Code', 'field_sp_member_links_detail' => 'Code detail', 'field_sp_member_links_metadata' => ['field_sp_member_links_metadata_bio' => ''], 'field_sp_member_links_at' => '2026-07-01 14:30:00']], 'user_${id}');`,
      `echo wp_json_encode(['before' => $before, 'after' => get_field('sp_links', 'user_${id}', false)]);`,
    ].join("\n")));
    assert.deepEqual(out, { before: false, after: [{ field_sp_member_links_label: "Code", field_sp_member_links_detail: "Code detail", field_sp_member_links_metadata: { field_sp_member_links_metadata_bio: "" }, field_sp_member_links_at: "2026-07-01 14:30:00" }] },
      "same request: no stale SCF cache (an empty repeater formats as false), and the name resolves without SCF's reference meta");
    // An impossible date isn't laundered into a valid one by the timezone conversion.
    const bad = wp("eval", `try { update_field('field_sp_member_links', [['field_sp_member_links_label' => 'X', 'field_sp_member_links_at' => '2026-02-30 10:00:00']], 'user_${id}'); echo 'saved'; } catch (\\SpacePress\\HttpError $e) { echo $e->status; }`);
    assert.equal(bad, "422");
  } finally {
    wp("option", "update", "timezone_string", "");
  }
  assert.deepEqual(memberRow(Number(id)).links, [{ label: "Code", at: "2026-07-01T12:30:00.000Z", detail: "Code detail", metadata: { bio: null } }]);
});

test("hidden columns never leave the runtime: list, get, with, write results, abilities", async () => {
  const ed = await member("ed");
  assert.doesNotMatch(JSON.stringify(ed.row), HIDDEN, "create result");
  const self = await signIn(ed.email, ed.password);
  const asSelf = { token: self.json.access_token };
  const list = await call("GET", "/members", asSelf);
  assert.deepEqual(list.json.data.map((r: any) => r.id), [ed.id], "\"self\": only the member's own row");
  const get = await call("GET", `/members/${ed.id}`, asSelf);
  const update = await call("PATCH", `/members/${ed.id}`, { ...asSelf, body: { points: 1 } });
  await call("POST", "/guestbook", { ...asSelf, body: { message: "mine", memberId: ed.id } });
  const withMember = await call("GET", "/guestbook", { ...asSelf, query: { with: "memberId" } });
  assert.ok(withMember.json.data.some((e: any) => e.memberId?.id === ed.id));
  const ability = await fetch(`${site}/wp-json/wp-abilities/v1/abilities/blog/members-get/run?input[id]=${ed.id}`, { headers: { authorization: `Bearer ${self.json.access_token}` } });
  const abilityText = await ability.text();
  assert.equal(ability.status, 200, abilityText);
  for (const [what, text] of [["list", list.text], ["get", get.text], ["update", update.text], ["with", withMember.text], ["abilities", abilityText]]) {
    assert.doesNotMatch(text, HIDDEN, what);
  }
});

test("hidden columns can't be filtered or ordered on, also through relations; role is admin-only", async () => {
  const fy = await member("fy");
  const asSelf = { token: (await signIn(fy.email, fy.password)).json.access_token };
  const hiddenFilter = await call("GET", "/members", { ...asSelf, query: { where: JSON.stringify({ passwordHash: { isNotNull: true } }) } });
  assert.deepEqual([hiddenFilter.status, hiddenFilter.json.code, hiddenFilter.json.pointer], [403, "forbidden", "/where/passwordHash"]);
  const throughRelation = await call("GET", "/guestbook", { query: { where: JSON.stringify({ memberId: { suspendedAt: null } }) } });
  assert.deepEqual([throughRelation.status, throughRelation.json.pointer], [403, "/where/memberId/suspendedAt"]);
  const promote = await call("PATCH", `/members/${fy.id}`, { ...asSelf, body: { role: "admin" } });
  assert.equal(promote.status, 403, "role is admin-only");
  const cleared = await http("PATCH", `${api}/members/1`, { as: "admin", body: { role: null } });
  assert.deepEqual([cleared.status, cleared.json?.pointer], [422, "/role"], "even an admin can't clear a role");
  assert.equal((await call("GET", "/members/1", asSelf)).status, 404, "another user's row is not this member's");
});

test("identity work joins the SpacePress transaction: a rollback leaves no guest, tokens or cached user", () => {
  // Inside one SpacePress transaction: create a guest (WordPress user + spacepress-identity session and tokens),
  // read it, then fail. Nothing may survive, and the object cache must not remember the user.
  const out = wp("eval", `
    $plugin = \\SpacePress\\Wp\\Runtime::plugin(); $app = $plugin->app(); $db = $plugin->connection();
    global $wpdb; $before = (int) $wpdb->get_var("SELECT MAX(ID) FROM {$wpdb->users}");
    try { $db->transaction(function () use ($app, &$id) {
        $id = $app->invoke('POST', '/auth/guest', [], '{}', new \\SpacePress\\Viewer(null, 'wp'))['user']['id'];
        get_userdata($id);
        throw new RuntimeException('rollback');
    }); } catch (RuntimeException $e) {}
    echo json_encode([
      'users' => (int) $wpdb->get_var("SELECT COUNT(*) FROM {$wpdb->users} WHERE ID > $before"),
      'tokens' => (int) $wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM {$wpdb->prefix}sp_identity_tokens WHERE wp_user_id=%d", $id)),
      'cached' => get_userdata($id) !== false,
    ]);`);
  assert.deepEqual(JSON.parse(out), { users: 0, tokens: 0, cached: false });
});

test("activation refuses user tables that can't roll back with SpacePress (auth rows live there)", () => {
  // MyISAM wp_usermeta would keep member or guest writes through a rollback: the storage gate
  // reports it whether or not the app has an auth collection (guests are users either way).
  sql("ALTER TABLE wp_usermeta ENGINE=MyISAM");
  try {
    const bad = JSON.parse(wp("eval", `echo wp_json_encode(\\SpacePress\\Wp\\Runtime::plugin()->storageProblems());`));
    assert.ok(bad.includes("wp_usermeta"), JSON.stringify(bad));
  } finally {
    sql("ALTER TABLE wp_usermeta ENGINE=InnoDB");
  }
  const ok = JSON.parse(wp("eval", `echo wp_json_encode(\\SpacePress\\Wp\\Runtime::plugin()->storageProblems());`));
  assert.deepEqual(ok, []);
});

test("without spacepress-identity, a member's password still goes through wp_set_password", () => {
  const out = wp("eval", `
    $db = \\SpacePress\\Wp\\Runtime::plugin()->app()->db;
    \\SpacePress\\Auth\\Module::use(null); // as when spacepress-identity is inactive
    $id = $db->insert('members', ['email' => 'noid-${run}@example.test', 'name' => 'noid', 'password' => 'a long password 1'], true)[0]['id'];
    echo wp_check_password('a long password 1', get_userdata($id)->user_pass, $id) ? 'set' : 'unset';`);
  assert.equal(out, "set");
});

test("deleting a member through SpacePress deletes its identity: tokens dead, the email signs up afresh", async () => {
  const gy = await member("gy");
  const tokens = await signIn(gy.email, gy.password);
  const del = await http("DELETE", `${api}/members/${gy.id}`, { as: "admin" });
  assert.equal(del.status, 200, JSON.stringify(del.json));
  assert.equal((await call("GET", "/me", { token: tokens.json.access_token })).status, 401, "its Bearer is dead");
  const reuse = await token({ grant_type: "refresh_token", client_id: app.id, refresh_token: tokens.json.refresh_token });
  assert.equal(reuse.status, 400, "its refresh token is dead");
  assert.deepEqual(sql(`SELECT COUNT(*) AS n FROM wp_sp_identity_emails WHERE normalized = '${gy.email}'`), [{ n: "0" }], "its verified email is released");
});

test("a member can't set their own email where identity verifies emails; trusted writes can", async () => {
  const hy = await member("hy");
  const asSelf = { token: (await signIn(hy.email, hy.password)).json.access_token };
  const claim = await call("PATCH", `/members/${hy.id}`, { ...asSelf, body: { email: `victim-${run}@example.test` } });
  assert.deepEqual([claim.status, claim.json.code, claim.json.pointer], [403, "forbidden", "/email"]);
  // Nor can anyone (even with a public create rule) plant a member on an unverified address.
  const planted = wp("eval", `
    \\SpacePress\\Wp\\Runtime::plugin()->app();
    try {
      \\SpacePress\\db()->insert('members', ['email' => 'planted-${run}@example.test', 'name' => 'x', 'password' => 'a long password 1'], true, new \\SpacePress\\Viewer(null, 'wp'));
      echo 'created';
    } catch (\\SpacePress\\HttpError $e) { echo $e->status, ' ', $e->errorCode, ' ', $e->pointer, ' ', $e->getMessage(); }`);
  // The verified-email guard runs before the collection's create rule, so a public rule changes nothing.
  assert.equal(planted, "403 forbidden /email Members sign up on the account screen, where emails are verified");
  // Trusted writes (admin tooling, imports: `wp spacepress update`) still set it directly.
  const updated = JSON.parse(wp("spacepress", "update", "members", JSON.stringify({ id: hy.id }), JSON.stringify({ email: `hy-new-${run}@example.test` })));
  assert.equal(updated.data[0].email, `hy-new-${run}@example.test`);
});

test("deleting a member keeps the posts they authored", async () => {
  const iy = await member("iy");
  const post = wp("post", "create", "--post_type=sp_posts", "--post_title=Authored", "--post_status=publish", `--post_author=${iy.id}`, "--porcelain");
  await http("DELETE", `${api}/members/${iy.id}`, { as: "admin" });
  assert.deepEqual(sql(`SELECT post_status, post_author FROM wp_posts WHERE ID = ${post}`), [{ post_status: "publish", post_author: "0" }]);
});

test("application passwords still authenticate /wp-json/spacepress/v1 as before", async () => {
  const me = await fetch(`${api}/me`, { headers: auth("editor") });
  assert.equal((await me.json()).data.role, "editor");
});

/** One request with its path sent exactly as written: fetch() resolves `..` and refuses a body on GET. */
function raw(method: string, path: string, headers: Record<string, string> = {}, body?: string): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const target = new URL(site);
    const req = rawRequest({ host: target.hostname, port: target.port, method, path, headers: { ...headers, ...(body === undefined ? {} : { "content-length": String(Buffer.byteLength(body)) }) } }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") }));
    });
    req.on("error", reject);
    req.end(body);
  });
}
/** A scoped application password for the editor (`spacepress identity agent add`), as a Basic header. */
function agent(...flags: string[]): Record<string, string> {
  const out = JSON.parse(wp("spacepress", "identity", "agent", "add", "editor", `--name=auth-${run}-${Math.random().toString(36).slice(2)}`, ...flags)).data;
  return { Authorization: "Basic " + btoa(`editor:${out.password}`) };
}
const apiPath = "/wp-json/spacepress/v1";
const form = { "content-type": "application/x-www-form-urlencoded" };

// Core's rule, with nothing added: an application password signs in on a request WordPress itself
// serves from the REST API (REST_REQUEST), never on one whose URL only starts like the API's.
test("an application password signs nobody in on a page, whatever the URL starts with", async () => {
  // A search page repeats the term searched for, so the private post is recognized by another word of its own.
  const [secret, hidden] = [`needle${run}`, `hidden${run}`];
  wp("post", "create", "--post_status=private", `--post_title=${secret} ${hidden}`, `--post_content=${secret} ${hidden}`, "--porcelain");
  const signedIn = (page: string) => page.includes(hidden) || page.includes("wpadminbar") || /<body[^>]*\blogged-in\b/.test(page);
  // The probe sees a signed-in page when there is one: the editor's cookie reads the private post.
  const cookie = await loginCookie(site, "editor", `${site}/`);
  const asEditor = await raw("GET", `/?s=${secret}`, { cookie });
  assert.deepEqual([asEditor.status, asEditor.body.includes(hidden), /<body[^>]*\blogged-in\b/.test(asEditor.body)], [200, true, true], "the cookie's page shows the private post");
  const abilitiesOnly = agent("--abilities=blog/guestbook-create");
  for (const [who, header] of [["unscoped", auth("editor")], ["read-only", agent()], ["ability-limited", abilitiesOnly]] as const) {
    // WordPress lets `rest_route` in the query or the body replace the route in the path: an empty one makes this a page.
    const pages = [
      await raw("GET", `/?s=${secret}`, header),
      await raw("GET", `${apiPath}/x/?rest_route=&s=${secret}`, header),
      await raw("POST", `${apiPath}/x?s=${secret}`, { ...header, ...form }, "rest_route="),
      await raw("POST", `${apiPath}/me?s=${secret}`, { ...header, ...form }, "rest_route="),
      await raw("POST", `//x${apiPath}/me?s=${secret}`, { ...header, ...form }, "a=1"),
      await raw("GET", `/index.php${apiPath}/x/?rest_route=&s=${secret}`, header),
    ];
    pages.forEach((page, i) => assert.equal(signedIn(page.body), false, `${who} credential, page ${i}: rendered signed out (${page.status})`));
  }
});

test("an application password signs nobody in on admin-ajax.php, reached by dot segments or directly", async () => {
  const nonce = "/wp-admin/admin-ajax.php?action=rest-nonce";
  // With a cookie the same URL answers a nonce, so a refusal below is the credential's, not the URL's.
  const cookie = await loginCookie(site, "editor", `${site}/wp-admin/`);
  const asEditor = await raw("GET", `${apiPath}/../../..${nonce}`, { cookie });
  assert.deepEqual([asEditor.status, /^[0-9a-f]{10}$/.test(asEditor.body)], [200, true], "the dot-segment path reaches admin-ajax.php");
  for (const [who, header] of [["unscoped", auth("editor")], ["admin", auth("admin")], ["read-only", agent()], ["read-write", agent("--write", "--personal")]] as const) {
    for (const path of [`${apiPath}/../../..${nonce}`, `${apiPath}/%2e%2e/%2e%2e/%2e%2e${nonce}`, `/wp-json/wp/v2/../../..${nonce}`, nonce, `${nonce}&rest_route=/spacepress/v1/me`]) {
      const res = await raw("GET", path, header);
      assert.deepEqual([res.status, res.body], [400, "0"], `${who} credential on ${path}: no nonce`);
    }
    const heartbeat = await raw("POST", `${apiPath}/../../../wp-admin/admin-ajax.php`, { ...header, ...form }, "action=heartbeat");
    assert.match(heartbeat.body, /"wp-auth-check":false/, `${who} credential: heartbeat sees a visitor`);
  }
});

test("on the API a wrong application password is 401, and a scoped one works with Polylang active", async () => {
  assert.ok(wp("plugin", "list", "--status=active", "--field=name").split("\n").includes("polylang"), "Polylang is active: it resolves the user while plugins load");
  const wrong = { Authorization: "Basic " + btoa("editor:abcd efgh ijkl mnop qrst uvwx") };
  for (const url of [`${api}/me`, `${site}/?rest_route=/spacepress/v1/me`, `${api}/posts`]) {
    const res = await fetch(url, { headers: wrong });
    assert.deepEqual([res.status, (await res.json()).code], [401, "incorrect_password"], url);
  }
  // Read-only: reads answer, writes are refused for the scope, on the API and on core's own routes.
  const readOnly = agent();
  // As when other code has WordPress check application passwords while plugins load, before the app
  // has booted to enforce a scope (mu-plugins/early-application-password.php): what was decided then is decided again.
  for (const extra of [{}, { "x-test-early-application-password": "1" }]) {
    const headers = { ...readOnly, ...extra };
    for (const url of [`${api}/posts?limit=1`, `${site}/?rest_route=/spacepress/v1/posts&limit=1`, `${site}/wp-json/wp/v2/posts?per_page=1`, `${api}`]) {
      const res = await fetch(url, { headers });
      assert.equal(res.status, 200, `${url}: ${(await res.text()).slice(0, 200)}`);
    }
    const me = await fetch(`${api}/me`, { headers });
    assert.equal((await me.json()).data.id, harness.users.editor.id, "the scoped credential is its user");
    const write = await fetch(`${api}/posts`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ title: "refused" }) });
    assert.deepEqual([write.status, (await write.json()).code], [403, "scope"]);
    const coreWrite = await fetch(`${site}/wp-json/wp/v2/posts`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ title: "refused" }) });
    assert.equal(coreWrite.status, 403);
    const unscoped = await fetch(`${api}/me`, { headers: { ...auth("editor"), ...extra } });
    assert.equal((await unscoped.json()).data.id, harness.users.editor.id);
    assert.equal((await fetch(`${api}/me`, { headers: { ...wrong, ...extra } })).status, 401);
  }
  const limited = await fetch(`${api}/posts?limit=1`, { headers: agent("--abilities=blog/guestbook-create") });
  assert.deepEqual([limited.status, (await limited.json()).code], [403, "scope"], "an ability-limited credential reads no kind");
});

test("the cookie and its nonce work as on every REST route", async () => {
  const cookie = await loginCookie(site, "editor", `${site}/wp-admin/`);
  const nonce = (await raw("GET", "/wp-admin/admin-ajax.php?action=rest-nonce", { cookie })).body;
  assert.match(nonce, /^[0-9a-f]{10}$/);
  const withNonce = await fetch(`${api}/me`, { headers: { cookie, "x-wp-nonce": nonce } });
  assert.deepEqual([withNonce.status, (await withNonce.json()).data.id], [200, harness.users.editor.id]);
  assert.ok(withNonce.headers.get("x-wp-nonce"), "core sends a refreshed nonce");
  const without = await fetch(`${api}/me`, { headers: { cookie } });
  assert.deepEqual([without.status, await without.json()], [200, { data: null }], "a cookie without a nonce is a visitor");
  // A valid cookie with a wrong nonce is core's 403 (rest_cookie_invalid_nonce); with no valid cookie the caller is signed out, 401.
  const badNonce = await fetch(`${api}/me`, { headers: { cookie, "x-wp-nonce": "nope" } });
  assert.deepEqual([badNonce.status, (await badNonce.json()).code], [403, "forbidden"]);
  const noCookie = await fetch(`${api}/events`, { headers: { cookie: "wordpress_logged_in_x=y", "x-wp-nonce": "nope" } });
  assert.deepEqual([noCookie.status, (await noCookie.json()).code], [401, "unauthenticated"]);
  // The cookie's write needs the nonce; an application password sent beside the cookie doesn't replace it.
  const write = (headers: Record<string, string>) => fetch(`${api}/events`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ title: `Cookie ${run}`, seats: 1 }) });
  assert.equal((await write({ cookie })).status, 401, "no nonce: signed out");
  assert.equal((await write({ cookie, ...auth("editor") })).status, 401, "the cookie's user needs its nonce, whatever else is sent");
  assert.equal((await write({ cookie, "x-wp-nonce": nonce })).status, 201);
});

test("identity storage failures refuse every authentication path in the runtime", () => {
  const probe = readFileSync(new URL("../identity/native-auth-storage.php", import.meta.url), "utf8").replace(/^<\?php\s*/, "");
  assert.match(wp("eval", probe), /PASS identity storage failures refuse cookie, native password, application password, Bearer\/OAuth and runtime authentication/);
});

// Core /wp/v2/users for the users kind (spec §2.2, §3a): member fields under `meta`, read and
// written through SpacePress as the viewer, and SpacePress's `where`/`orderBy` on the list.
const coreUsers = `${harness.url}/wp-json/wp/v2/users`;

test("core users meta holds member fields as SpacePress reads them, for whoever may read the member", async () => {
  const sub = harness.users.subscriber.id;
  first("update", "members", JSON.stringify({ id: sub }), JSON.stringify({ points: 3, tags: ["early"], notes: { private: "admin only" } }));
  const self = await http("GET", `${coreUsers}/me?context=edit`, { as: "subscriber" });
  assert.equal(self.status, 200, JSON.stringify(self.json));
  assert.deepEqual([self.json.meta.plan, self.json.meta.points, self.json.meta.tags, self.json.meta.notes], ["free", 3, ["early"], {}]);
  assert.doesNotMatch(JSON.stringify(self.json.meta), HIDDEN);
  // `self` read rule: another member's fields are not in core's answer either.
  const other = await http("GET", `${coreUsers}/${sub}?context=edit`, { as: "admin" });
  assert.equal(other.status, 200);
  assert.equal("points" in other.json.meta, false);
  const schema = (await http("OPTIONS", coreUsers, { as: "admin" })).json.schema.properties.meta.properties;
  assert.deepEqual([schema.points.type, schema.tags.items.enum, "passwordHash" in schema], ["integer", ["early", "beta"], false]);
});

test("core users meta writes run SpacePress's update: rules, validation, one transaction with core's save", async () => {
  const sub = harness.users.subscriber.id;
  const ok = await http("POST", `${coreUsers}/me`, { as: "subscriber", body: { meta: { points: 11, tags: ["beta"] } } });
  assert.deepEqual([ok.status, ok.json.meta?.points, ok.json.meta?.tags], [200, 11, ["beta"]], JSON.stringify(ok.json));
  assert.deepEqual(sql(`SELECT meta_value FROM wp_usermeta WHERE user_id = ${sub} AND meta_key = 'sp_tags'`)[0], { meta_value: 'a:1:{i:0;s:4:"beta";}' });
  const name = sql(`SELECT display_name FROM wp_users WHERE ID = ${sub}`)[0].display_name;
  const bad = await http("POST", `${coreUsers}/me`, { as: "subscriber", body: { name: `Renamed ${run}`, meta: { plan: "gold" } } });
  assert.deepEqual([bad.status, bad.json.code, bad.json.data?.pointer], [422, "invalid_input", "/plan"]);
  assert.equal(sql(`SELECT display_name FROM wp_users WHERE ID = ${sub}`)[0].display_name, name, "core's own change rolled back too");
  // A field only admins may set, and a member the update rule doesn't cover: the facade's answers.
  const sealed = await http("POST", `${coreUsers}/me`, { as: "subscriber", body: { meta: { address: { source: "forged" } } } });
  assert.deepEqual([sealed.status, sealed.json.data?.pointer], [403, "/address/source"]);
  const another = await http("POST", `${coreUsers}/${sub}`, { as: "admin", body: { meta: { points: 99 } } });
  assert.equal(another.status, 404, JSON.stringify(another.json));
  assert.equal(JSON.parse(wp("spacepress", "find", "members", JSON.stringify({ where: { id: sub } }))).data[0].points, 11);
});

test("core users list takes SpacePress's where and orderBy as the viewer", async () => {
  const admin = harness.users.admin.id;
  const listed = await http("GET", `${coreUsers}?` + new URLSearchParams({ where: JSON.stringify({ plan: "free" }), context: "edit" }), { as: "admin" });
  assert.deepEqual(listed.json.map((u: any) => u.id), [admin], "the read rule (`self`) still decides");
  const hidden = await http("GET", `${coreUsers}?` + new URLSearchParams({ where: JSON.stringify({ suspendedAt: null }) }), { as: "admin" });
  assert.deepEqual([hidden.status, hidden.json.code], [403, "forbidden"]);
});

test("core users meta writes never leave a transaction behind: late errors and throws roll back", () => {
  const sub = harness.users.subscriber.id;
  first("update", "members", JSON.stringify({ id: sub }), JSON.stringify({ points: 5 }));
  const out = JSON.parse(wp("eval", `
    $db = \\SpacePress\\Wp\\Plugin::instance()->db();
    $points = static fn () => (int) $db->findFirst('members', ['where' => ['id' => ${sub}]])['points'];
    $name = static fn () => (clean_user_cache(${sub}) || true) ? get_userdata(${sub})->display_name : '';
    $before = $name();
    wp_set_current_user(${sub});
    // A REST field that refuses after core and the member fields were written, inside an open transaction.
    add_action('rest_api_init', static fn () => register_rest_field('user', 'zfail', ['update_callback' => static fn () => new WP_Error('nope', 'refused late', ['status' => 400]), 'schema' => ['type' => 'string']]));
    $late = new WP_REST_Request('POST', '/wp/v2/users/me');
    $late->set_body_params(['name' => 'Half done', 'zfail' => 'x', 'meta' => ['points' => 6]]);
    try { $db->transaction(static fn () => rest_do_request($late)); $caught = null; } catch (Throwable $e) { $caught = $e->getMessage(); }
    $afterLate = [$caught, $points(), $name() === $before];
    // A hook that throws during core's save: the caller catches it; nothing commits, nothing stays open.
    $throw = static function () { throw new RuntimeException('hook threw'); };
    add_action('profile_update', $throw);
    $thrown = new WP_REST_Request('POST', '/wp/v2/users/me');
    $thrown->set_body_params(['name' => 'Thrown', 'meta' => ['points' => 7]]);
    try { rest_do_request($thrown); $caught = null; } catch (Throwable $e) { $caught = $e->getMessage(); }
    remove_action('profile_update', $throw);
    $afterThrow = [$caught, $points(), $name() === $before, \\SpacePress\\Wp\\Plugin::instance()->connection()->inTransaction()];
    // The next member write opens and commits normally.
    $next = new WP_REST_Request('POST', '/wp/v2/users/me');
    $next->set_body_params(['meta' => ['points' => 8]]);
    $status = rest_do_request($next)->get_status();
    echo wp_json_encode([$afterLate, $afterThrow, [$status, $points()]]);
  `));
  assert.deepEqual(out, [["refused late", 5, true], ["hook threw", 5, true, false], [200, 8]]);
});

test("core users updates through SpacePress keep core's role check and password path", () => {
  const sub = harness.users.subscriber.id;
  const out = JSON.parse(wp("eval", `
    wp_set_current_user(1);
    // An admin can't demote themselves out of edit_users: core's own check runs before SpacePress's update.
    $demote = new WP_REST_Request('POST', '/wp/v2/users/me');
    $demote->set_body_params(['roles' => ['subscriber']]);
    $demoted = rest_do_request($demote);
    // A password change stays core's (cookie re-issue, notice): the hash changes; member fields go to SpacePress.
    $before = get_userdata(${sub})->user_pass;
    $pass = new WP_REST_Request('POST', '/wp/v2/users/${sub}');
    $pass->set_body_params(['password' => 'another long password 2', 'meta' => ['points' => 4]]);
    $changed = rest_do_request($pass);
    clean_user_cache(${sub});
    $refused = get_userdata(${sub})->user_pass !== $before;
    // The member themself: the update rule covers their row, so both the password and the field save.
    wp_set_current_user(${sub});
    $own = new WP_REST_Request('POST', '/wp/v2/users/me');
    $own->set_body_params(['password' => 'another long password 2', 'meta' => ['points' => 4]]);
    $saved = rest_do_request($own);
    clean_user_cache(${sub});
    $ok = wp_check_password('another long password 2', get_userdata(${sub})->user_pass, ${sub});
    wp_set_password('spacepress-test-subscriber', ${sub});
    wp_set_current_user(1);
    echo wp_json_encode([$demoted->get_status(), $demoted->get_data()['code'] ?? null, array_values(wp_get_current_user()->roles), $changed->get_status(), $refused, $saved->get_status(), $ok, $saved->get_data()['meta']['points'] ?? null]);
  `));
  assert.deepEqual(out, [403, "rest_user_invalid_role", ["administrator"], 404, false, 200, true, 4]);
});
