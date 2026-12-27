// `public/_headers` and `public/_redirects`: a static host's rules, as `headers` and `redirects` in the SpacePress config.
// Where the two servers would answer differently, the rule is refused or the difference is noted.

const HEADERS = 'public/_headers';
const REDIRECTS = 'public/_redirects';
const MOVES = new Set([301, 302, 303, 307, 308]);
/** First parts of addresses that WordPress keeps: no rule runs there (RequestRules::OWN). */
const OWN = ['wp-admin', 'wp-json', 'wp-content', 'wp-includes', 'wp-login.php', 'wp-signup.php', 'wp-activate.php', 'wp-cron.php', 'wp-trackback.php', 'wp-comments-post.php', 'wp-mail.php', 'wp-config.php', 'xmlrpc.php', '__sp', '__spacefast', 'identity'];
/** Headers about the bytes, the connection or the old host's own cache. The server that answers has to write them. */
const SERVER = /^(accept-ranges|age|allow|alt-svc|connection|content-encoding|content-length|content-range|date|host|keep-alive|location|proxy-.*|server|set-cookie|te|trailer|transfer-encoding|upgrade|vary|x-accel-.*|x-lighttpd-.*|x-reproxy-url|x-sendfile|(.*-)?cdn-cache-control|surrogate-control|x-spacefast-.*|x-stattic-.*)$/i;
/** The page a static build serves for every route. */
const SHELL = /^\/((index|_shell|200)(\.html)?)?$/;
const NAME = /:([A-Za-z]\w*)/g;

const escaped = (text) => text.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');
const withoutSlash = (path) => path.replace(/(?!^)\/+$/, '');
const names = (text) => [...text.matchAll(NAME)].map(([, name]) => name);
const fill = (text, values) => text.replace(NAME, (_, name) => values[name] ?? '');

/** A rule's address: its parts, what it matches on the static host, and its spelling for SpacePress. Or why it has none. */
function pattern(text) {
  if (/^https?:\/\//i.test(text)) return { why: 'is for one host name. Write the address without it if the site has one name' };
  if (!text.startsWith('/')) return { why: 'needs an address that starts with /' };
  if (/\/\/|\/\.{1,2}(\/|$)/.test(text) || !/^[\w.~/@!$&,;=+:*-]+$/.test(text)) return { why: 'has characters in its address that the two servers read differently' };
  const parts = text.split('/');
  if (/:(?![A-Za-z])/.test(text)) return { why: 'has a : with no name after it' };
  if (parts.some((part) => /\*./.test(part) || (part.includes('*') && part.includes(':')))) return { why: 'has a * that isn\'t at the end of a part of the address' };
  const given = [...names(text), ...text.match(/\*/g)?.map(() => 'splat') ?? []];
  if (new Set(given).size < given.length) return { why: 'uses one name, or *, more than once' };
  const pieces = text.split(/(\*|:[A-Za-z]\w*)/);
  const expression = pieces.map((piece, i) => i % 2 === 0 ? escaped(piece) : piece === '*' ? '(?<splat>.*)' : `(?<${piece.slice(1)}>[^/]+)`).join('');
  // Beside other text, SpacePress's own pattern for a name would stop earlier.
  const source = parts.map((part) => /^:\w+$/.test(part) ? part : part.split(/(\*|:[A-Za-z]\w*)/).map((piece, i) => i % 2 === 0 ? piece.replace(/\+/g, '\\+') : piece === '*' ? ':splat(.*)' : `${piece}([^/]+)`).join('')).join('/');
  return { text, parts, given, source, exact: new RegExp(`^${expression}$`), loose: new RegExp(`^${expression}$`, 'i'), sample: fill(text.replace('*', ':splat'), Object.fromEntries(given.map((name, i) => [name, `value${i}`]))) };
}

/** Whether one address may fit both patterns. Says yes when it can't tell. */
function overlap(a, b) {
  for (let i = 0; i < Math.max(a.parts.length, b.parts.length); i++) {
    const [one, two] = [a.parts[i], b.parts[i]];
    // `/docs/*` fits `/docs/`, which is the page `/docs`.
    if (one === undefined || two === undefined) return (one ?? two) === '*';
    // What each part starts with, up to its first value. A fixed part has to be that and nothing more.
    const [[left, ...values], [right, ...others]] = [one, two].map((part) => part.toLowerCase().split(/[:*]/));
    if (!(values.length ? right.startsWith(left) : left === right) && !(others.length && left.startsWith(right))) return false;
    if (one.includes('*') || two.includes('*')) return true;
  }
  return true;
}

/** Whether a pattern names addresses WordPress keeps. One that starts with a value is about the app's own. */
const reserved = ({ parts: [, first] }) => !/^(\*|:\w+)$/.test(first) && OWN.some((name) => new RegExp(`^${first.split(/\*|:\w+/).map(escaped).join('.*')}$`, 'i').test(name));

const weigh = (part) => part.startsWith('[[') ? 3 : part.startsWith('[...') ? 2 : part.startsWith('[') ? 1 : 0;
const weight = (path) => path.split('/').map(weigh).join('');
/** Sorts route paths, most exact first. */
export const byExactness = (a, b) => weight(a).localeCompare(weight(b));
/** What a route path such as `/posts/[slug]` matches. */
export const pathPattern = (path) => new RegExp(`^${path.split('/').slice(1).map((part) => ['/' + escaped(part), '/[^/]+', '/.+', '(/.*)?'][weigh(part)]).join('')}$`);
/** The route that answers a path, as SpacePress picks it: fixed parts before values, and one value before many. */
function routeAt(routes, path) {
  return routes.filter((route) => pathPattern(route.path).test(path)).sort((a, b) => byExactness(a.path, b.path))[0];
}

/** The lines of a file that say something, with their numbers. */
const lines = (project, file) => project.read(file).replace(/^\uFEFF/, '').split(/\r?\n/).map((text, i) => ({ text, at: `${file}:${i + 1}` })).filter(({ text }) => text.trim() && !text.trim().startsWith('#'));
const some = (list) => `${list.slice(0, 4).join(', ')}${list.length > 4 ? ` and ${list.length - 4} more` : ''}`;
const capitals = (plan, file, rules) => { if (rules.some(({ from }) => /[a-z]/i.test(from.text.replace(NAME, '')))) plan.note(file, 'these rules now fit an address in small or capital letters alike. The static host told them apart'); };

/** Reads `_headers`. Messages never repeat a value, which can be a password. */
function headerRules(plan, block) {
  const rules = [];
  let rule;
  for (const { text, at } of lines(plan.project, HEADERS)) {
    if (!/^[ \t]/.test(text)) {
      const from = pattern(text.trim());
      rule = { from, at, set: new Map() };
      if (from.why) block(at, `this rule ${from.why}`); else rules.push(rule);
      continue;
    }
    const line = text.trim();
    const [, name, value] = /^([^:]*?)\s*:\s*(.*)$/.exec(line) ?? [];
    if (!rule) block(at, 'this header has no address above it');
    else if (line.startsWith('!')) block(at, 'a SpacePress rule can\'t take a header away. Set it only for the addresses that need it');
    else if (/^basic-auth$/i.test(name)) block(at, 'the old host asked for a password here, and SpacePress has no such rule. Use `export const access` in the pages it protects, then remove it');
    else if (!name || !/^[\w!#$%&'*+.^`|~-]+$/.test(name) || !value || !/^[\t\x20-\x7e]+$/.test(value)) block(at, 'this isn\'t a header written as `Name: value`');
    else if (SERVER.test(name)) block(at, `${name} belongs to the server that answers or to the old host, so no rule should set it. Remove it`);
    else if (rule.from.why) continue;
    else if (names(value).some((one) => one === 'splat' || !rule.from.given.includes(one)) || /:[A-Za-z]\w*[*+?]/.test(value)) block(at, `${name} has a value made from the address in a way SpacePress would fill in differently. Write the value itself`);
    else {
      const key = name.toLowerCase();
      // A host sends a header that is written twice as one, with a comma.
      const before = rule.set.get(key);
      rule.set.set(key, { key: before?.key ?? name, value: before ? `${before.value},${value}` : value, at });
    }
  }
  const kept = rules.filter(({ from, at, set }) => {
    if (!set.size) return false;
    if (!reserved(from)) return true;
    if ([...set.keys()].every((name) => name === 'cache-control')) plan.note(at, `the Cache-Control for ${from.text} was left out. WordPress keeps these addresses, and its web server decides how long browsers store the files there`);
    else block(at, `WordPress keeps the addresses at ${from.text}, and no SpacePress rule runs there. Set these headers in the web server, then remove them`);
    return false;
  });
  kept.forEach((rule, i) => {
    for (const other of kept.slice(0, i)) if (overlap(rule.from, other.from)) for (const [key, { key: name, value, at }] of rule.set) {
      if (!other.set.has(key)) continue;
      if (other.set.get(key).value === value) plan.note(at, `${name} is also set for ${other.from.text}, and is now sent once where both rules fit. The static host sent it twice`);
      else block(at, `${name} is also set for ${other.from.text}. The static host sent both values where both rules fit, and SpacePress sends the last. Write one value, or addresses that don't overlap`);
    }
    const base = rule.from.text.endsWith('/*') && rule.from.text.slice(0, -2);
    if (/^(\*|:\w+)$/.test(rule.from.parts[1])) plan.note(rule.at, 'files that the web server sends from /wp-content/ and WordPress\'s own pages don\'t get these headers. Set them in the web server if they need them');
    if (base && plan.trailingSlash !== false && plan.routes.some((route) => route.path === base)) plan.note(rule.at, `the page ${base} gets these headers too, because its address now ends in a slash`);
  });
  capitals(plan, HEADERS, kept);
  return kept.map(({ from, set }) => ({ source: from.source, headers: [...set.values()].map(({ key, value }) => ({ key, value })) }));
}

/** Why SpacePress can't send visitors to an address, if so. */
function unreachable(plan, from, to) {
  const [, site, path] = /^(https?:\/\/[A-Za-z0-9.-]+(?::\d+)?(?=[/#?]|$))?(.*)$/i.exec(to);
  if (site ? path && !/^[/#?]/.test(path) : !/^\/(?!\/)/.test(path)) return 'leads to something other than a path or an http(s) address with a fixed host name';
  if (path.includes('?')) return 'leads to an address with a query. The static host replaced the visitor\'s query with it, and SpacePress keeps both';
  if (names(path).some((name) => !from.given.includes(name))) return 'leads to an address with a name that its own address doesn\'t have';
  if (!/^([\w.~/@!$&,;=#-]|%[0-9A-Fa-f]{2}|:[A-Za-z])*$/.test(path) || /\/\/|\/\.{1,2}(\/|#|$)|#.*#|:\w+:/.test(path)) return 'leads to an address with characters that the two servers read differently';
  const file = path.split('#')[0];
  if (!site && file.endsWith('.html') && !plan.project.has(`public${file}`)) return `leads to ${file}, a file of the old build. Write the page's own address`;
  return undefined;
}

/**
 * A 200 rule shows one page's file at other addresses, for the app's router to draw the right page there. SpacePress has
 * the route itself, with the visitor's own address and values, so the rule goes. Returns why it can't.
 */
function shown(plan, { from, to, force, at }) {
  if (/^https?:/i.test(to)) return 'shows another site. Redirect there, or fetch it in a route.ts';
  if (force) return 'hides files and pages with 200!. Remove the ! if the page only has to show where nothing else does';
  if (!/^\/[\w./-]*$/.test(to)) return 'shows an address that isn\'t one fixed page';
  const page = withoutSlash(to.replace(/\.html$/, '').replace(/\/index$/, '/'));
  if (['', '.html', '/index.html'].some((end) => plan.project.has(`public${withoutSlash(to)}${end}`))) return `shows the file public${to} at other addresses. Write a page there`;
  const here = routeAt(plan.routes, from.sample);
  const there = routeAt(plan.routes, page);
  if (!SHELL.test(to) && !there) return `shows ${to}, and no route makes that page`;
  const answers = SHELL.test(to) ? plan.routes.filter((route) => overlap(from, { parts: route.path.split('/').map((part) => /^\[\[?\.\.\./.test(part) ? '*' : part.replace(/^\[.*\]$/, ':value')) })) : here === there ? [here] : [];
  if (!answers.length) return `shows ${to} at an address that ${here ? `${here.path} answers` : 'no route answers'}. Write a page there`;
  plan.note(at, `not needed any more: ${some([...new Set(answers.map((route) => route.path))])} answer${answers.length === 1 ? 's' : ''} at the visitor's own address.${from.text.includes('*') ? ` An address below ${from.text} that no route has is now a 404. The static host sent ${to} with status 200` : ''}`);
  return undefined;
}

/** Follows redirects from an address on both servers. Returns a rule that only one of them would use, or that never ends. */
function follow(plan, rules, start) {
  const first = (paths, key) => rules.find(({ from }) => paths.some((path) => from[key].test(path)));
  const seen = new Set();
  for (let path = start; ;) {
    const plain = withoutSlash(path);
    const before = first([path, plain], 'exact');
    // WordPress shows a page at its address with a slash, and rules run there again.
    const now = plan.trailingSlash === false ? first([plain], 'loose') : first([path, plain], 'loose') ?? (routeAt(plan.routes, plain) && first([`${plain}/`], 'loose'));
    if (now !== before) return { rule: now ?? before, why: `would run at ${path} on one of the two servers only, because of a capital letter or a slash at the end. Write addresses that differ in more than that` };
    if (!now) return undefined;
    if (seen.has(path) || seen.size > 20) return { rule: now, why: 'leads back to itself' };
    seen.add(path);
    if (!now.to.startsWith('/')) return undefined;
    path = fill(now.to.split('#')[0], (now.from.loose.exec(path) ?? now.from.loose.exec(plain)).groups ?? {});
  }
}

/** Reads `_redirects`. */
function redirectRules(plan, block) {
  const rules = [];
  const pages = [];
  for (const { text, at } of lines(plan.project, REDIRECTS)) {
    const [address, ...rest] = text.trim().split(/\s+/);
    const from = pattern(withoutSlash(address));
    const refuse = (why) => block(at, `this rule ${why}`);
    if (from.why) { refuse(from.why); continue; }
    if (/^[\w-]+=:\w+$/.test(rest[0] ?? '')) { refuse('depends on the query. Read it in a page or a proxy.ts'); continue; }
    const [to, code, ...more] = rest;
    if (!to) { refuse('has no address to lead to'); continue; }
    const [, digits, force] = /^(\d{3})(!)?$/.exec(code ?? '302') ?? [];
    const extra = digits ? more : [code, ...more];
    if (extra.length) { refuse(`has something after its status (${extra[0].split('=')[0]}) that SpacePress can't check. Move a condition into a proxy.ts, and a comment to its own line`); continue; }
    const status = Number(digits);
    const rule = { from, to, status, force: Boolean(force), at };
    if (status !== 200 && !MOVES.has(status)) { refuse(`answers with status ${status}, and a SpacePress rule only redirects. Write sp/app/not-found.tsx for a 404 page, or a route.ts`); continue; }
    if (reserved(from)) { refuse('is for an address WordPress keeps, where no SpacePress rule runs'); continue; }
    if (status === 200) { const why = shown(plan, rule); if (why) refuse(why); else pages.push(rule); continue; }
    const why = unreachable(plan, from, to);
    if (why) { refuse(why); continue; }
    // The first rule that fits answers, on both servers.
    const page = pages.find((other) => overlap(other.from, from));
    if (page) { refuse(`comes after the 200 rule for ${page.from.text}, which answered first. Move it above that rule if it should run, or remove it`); continue; }
    const same = rules.find((other) => other.from.text === from.text);
    if (same) { if (same.to !== to || same.status !== status) plan.note(at, `left out: an earlier rule for ${from.text} always answered first`); continue; }
    rules.push(rule);
  }
  const wrong = new Map();
  for (const start of [...rules.map(({ from }) => from.sample), ...plan.routes.map(({ path }) => path.replace(/\[+(?:\.\.\.)?([^\]]+)\]+/g, 'value-$1'))]) {
    const found = follow(plan, rules, start);
    if (found && !wrong.has(found.rule)) wrong.set(found.rule, found.why);
  }
  for (const [{ at }, why] of wrong) block(at, `this rule ${why}`);
  const fixed = [...new Set([...plan.routes.map(({ path }) => path).filter((path) => !path.includes('[')), ...plan.project.files.filter((file) => file.startsWith('public/') && ![HEADERS, REDIRECTS].includes(file)).map((file) => file.slice(6))])];
  for (const { from, force, at } of rules) {
    const hidden = force ? [] : fixed.filter((path) => from.loose.test(path));
    if (hidden.length) plan.note(at, `this redirect answers before ${some(hidden)}. Some hosts, such as Netlify, show the page or file instead unless the status ends in !`);
  }
  // SpacePress first sends `/old/` to `/old`, which `/old/*` doesn't fit.
  if (plan.trailingSlash === false) for (const { from, at } of rules) if (from.text.endsWith('/*') && from.text !== '/*') plan.note(at, `${from.text.slice(0, -1)} itself no longer redirects, because addresses lose the slash at their end first. Add a rule for ${from.text.slice(0, -2)} if visitors use it`);
  capitals(plan, REDIRECTS, rules);
  return rules.map(({ from, to, status }) => ({ source: from.source, destination: to, statusCode: status }));
}

/**
 * Reads the static host's rules into `plan.requests`. `plan.routes` has to be complete. Returns the files it read, for
 * `hostRules` to leave alone: each is in `plan.moved`, or has a block that says which line can't move.
 */
export function staticHost(plan) {
  const read = new Set();
  for (const [file, key, rulesOf] of [[HEADERS, 'headers', headerRules], [REDIRECTS, 'redirects', redirectRules]]) {
    if (!plan.project.has(file)) continue;
    read.add(file);
    let blocked = false;
    const block = (at, why) => { blocked = true; plan.block(at, why); };
    // Then a rule only fits an address written with the slash, and these files leave it out.
    if (plan.trailingSlash) block(file, 'these rules are for addresses without a slash at the end, and this site adds one. Write them in spacepress.config.ts');
    const rules = blocked ? [] : rulesOf(plan, block);
    if (blocked) continue;
    if (rules.length) (plan.requests ??= {})[key] = [...plan.requests[key] ?? [], ...rules];
    plan.moved.add(file);
  }
  return read;
}
