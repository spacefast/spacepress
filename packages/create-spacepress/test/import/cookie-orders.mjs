// Orders of calls on a proxy's response, with everything it says read back after each call. import-same.test.mjs has what
// next/server 16.4.5 gives for them, and tests/compiler_contracts.rs runs them in PHP.

const steps = {
  set: (r) => { r.cookies.set('a', '1'); }, setB: (r) => { r.cookies.set('b', 'x y;,é', { path: '/b', httpOnly: true, sameSite: 'lax' }); },
  setObject: (r) => { r.cookies.set({ name: 'a', value: 'two', domain: 'a.test', secure: true, priority: 'high', partitioned: true }); }, setNull: (r) => { r.cookies.set('n', 'v', { path: null, maxAge: 0 }); },
  setTrue: (r) => { r.cookies.set('t', '', { sameSite: true, path: '' }); }, setDate: (r) => { r.cookies.set('d', '1', { expires: 86400000 }); }, setDate2: (r) => { r.cookies.set('d', '2', { expires: new Date(0) }); },
  del: (r) => { r.cookies.delete('a'); }, delObject: (r) => { r.cookies.delete({ name: 'b', path: '/b', domain: 'b.test' }); }, delNone: (r) => { r.cookies.delete('zz'); },
  hSet: (r) => { r.headers.set('Set-Cookie', 'h=1; Path=/; Max-Age=5; SameSite=Strict'); }, hAppend: (r) => { r.headers.append('set-cookie', 'a=h%20h; Expires=Wed, 21 Oct 2099 07:28:00 GMT; HttpOnly'); }, hAppend2: (r) => { r.headers.append('set-cookie', 'odd; Secure; Priority=Low; Path=/x'); },
  hDelete: (r) => { r.headers.delete('set-cookie'); }, other: (r) => { r.headers.append('x-a', '1'); }, late: (r) => { r.headers.append('z', '1'); },
  copy: (r, N) => new N(null, r), headers: (r, N) => new N('no', { status: 403, headers: r.headers }), redirect: (r, N) => N.redirect('https://a.test/', { headers: r.headers }), redirectR: (r, N) => N.redirect('https://a.test/', r.status > 300 && r.status < 309 && r.status !== 304 ? r : { headers: r.headers, status: 303 }),
  next: (r, N) => N.next({ headers: r.headers }), nextR: (r, N) => N.next(r), rewrite: (r, N) => N.rewrite('https://a.test/r', { headers: r.headers, request: { headers: new Headers({ b: '2', a: '1' }) } }), json: (r, N) => N.json({ a: [1] }, r), jsonH: (r, N) => N.json(null, { status: 201, headers: r.headers }), spread: (r, N) => new N('x', { ...r }),
  pairs: (r, N) => new N(null, { headers: [...r.headers] }), object: (r, N) => new N(null, { headers: Object.fromEntries(r.headers) }), made: (r, N) => new N(null, { headers: new Headers(r.headers) }),
};
const seen = (r) => { const each = []; r.headers.forEach((v, k) => each.push([k, v])); return { status: r.status, ok: r.ok, each, list: [...r.headers.entries()], names: [...r.headers.keys()], lines: r.headers.getSetCookie(), one: r.headers.get('set-cookie'), all: r.cookies.getAll(), a: r.cookies.get('a') ?? null, b: r.cookies.get({ name: 'b' }) ?? null, some: r.cookies.getAll('a'), has: ['a', 'b', 'h', 'odd'].map((n) => r.cookies.has(n)), text: `${r.cookies}` }; };
/** What `N`, a NextResponse, says after each call. */
export function run(N, ops) { let r = N.next(); const out = [seen(r)]; for (const op of ops) { try { r = steps[op](r, N) ?? r; out.push(seen(r)); } catch (e) { out.push(e.name); } } return JSON.parse(JSON.stringify(out)); }
/** Each call alone, each pair, and longer orders up to `count`. */
export function orders(count, seed = 7) { const names = Object.keys(steps); let s = seed; const next = () => (s = (s * 48271) % 2147483647); const list = names.map((n) => [n]); for (const a of names) for (const b of names) list.push([a, b]); while (list.length < count) list.push(Array.from({ length: 3 + next() % 6 }, () => names[next() % names.length])); return list; }
