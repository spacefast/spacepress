// Send only cookies whose server-declared scope matches the requested URL.
// Chromium acceptance owns the complete browser contract; this HTTP seam must not bypass it.
import assert from 'node:assert/strict';
const signIn = (site: string, log: string, pwd: string, extra: Record<string, string> = {}) => fetch(`${site}/wp-login.php`, {
 method: 'POST', redirect: 'manual',
 headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: 'wordpress_test_cookie=WP%20Cookie%20check' },
 body: new URLSearchParams({ log, pwd, testcookie: '1', ...extra }),
});

/** Every cookie wp-login.php sets for $log, joined as one Cookie header, whatever its scope. */
export async function wpLoginCookies(site: string, log: string, pwd: string): Promise<string> {
 return (await signIn(site, log, pwd)).headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
}

type Role = 'admin' | 'editor' | 'subscriber';
/** The login form's POST as the harness user `role`, with `extra` fields (such as redirect_to); not followed. */
export function loginRequest(site: string, role: Role, extra: Record<string, string> = {}): Promise<Response> {
 return signIn(site, role, `spacepress-test-${role}`, extra);
}
/** The JSON SpacePress Admin's page hands `init()`: routes, menu items, meta menu items, init modules, context. */
export function bootPayload(html: string): { menuItems: any[]; context: Record<string, unknown> } {
 const m = html.match(/mod\.init\( (\[.*?\]), (\[.*?\]), (\[.*?\]), (\[.*?\]), (\{.*?\}) \)/s);
 assert.ok(m, 'the page boots the app with its payload');
 return { menuItems: JSON.parse(m[2]), context: JSON.parse(m[5]) };
}
export async function loginCookie(site: string, role: Role, target = `${site}/wp-admin/new/`): Promise<string> {
 const response = await loginRequest(site, role);
 const url = new URL(target);
 const cookies = response.headers.getSetCookie().filter((header) => {
  const parts = header.split(';').map((p) => p.trim());
  const attributes = new Map(parts.slice(1).map((p) => { const i = p.indexOf('='); return [i < 0 ? p.toLowerCase() : p.slice(0, i).toLowerCase(), i < 0 ? '' : p.slice(i + 1)]; }));
  const path = attributes.get('path') ?? '/';
  const domain = attributes.get('domain')?.replace(/^\./, '') ?? new URL(site).hostname;
  return (url.hostname === domain || url.hostname.endsWith(`.${domain}`)) &&
   (url.pathname === path || url.pathname.startsWith(path.endsWith('/') ? path : `${path}/`)) &&
   (!attributes.has('secure') || url.protocol === 'https:') && attributes.get('max-age') !== '0';
 }).map((header) => header.split(';')[0]);
 assert.equal(cookies.some((c) => c.startsWith('wordpress_logged_in_')), true, `${role} signed in (${response.status})`);
 return cookies.join('; ');
}
