import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applySearchMiddleware, makeUrls, defaultParseSearch, defaultStringifySearch, stripSearchParams } from '../lib/import/files/urls.js';

const route = (path, ...children) => ({ options: { path }, children });
function site(basepath) {
  const overview = route('/reports/$kind/');
  overview.options.search = { middlewares: [stripSearchParams({ range: 'week', filters: ['public'] })] };
  const search = route('/search');
  search.options.search = { middlewares: [({ search, next }) => next({ ...search, origin: 'list' }), stripSearchParams(['skip'])] };
  const group = {
    options: { id: '/_members' },
    children: [route('/$org', route('/'), route('/$project', overview, route('/reports/$kind/$'), route('/files/$')))],
  };
  return makeUrls({ isRoot: true, options: {}, children: [group, route('/'), search, route('/new')] }, basepath);
}

test('link targets keep the layouts and distinguish a nested index from its wildcard sibling', () => {
  const urls = site();
  const address = '/$org/$project/reports/$kind';
  const page = urls.routesByPath[address];
  assert.equal(page.id, '/_members' + address + '/');
  assert.equal(page.fullPath, address + '/');
  assert.equal(page.to, address);
  assert.equal(page.parentRoute, urls.routesById['/_members/$org/$project']);
  const [routes, params, found] = urls.getMatchedRoutes('/one/two/reports/pages/');
  assert.equal(found, page);
  assert.deepEqual(routes.map((r) => r.id), ['__root__', '/_members', '/_members/$org', '/_members/$org/$project', page.id]);
  assert.deepEqual({ ...params }, { org: 'one', project: 'two', kind: 'pages' });
  assert.equal(urls.getMatchedRoutes('/').foundRoute.id, '/');
  assert.equal(urls.getMatchedRoutes('/NEW').foundRoute.id, '/new');
  assert.equal(urls.getMatchedRoutes('/new/list').foundRoute.id, '/_members/$org/$project');
});

test('paths encode parameters once and leave splat separators usable', () => {
  const urls = site();
  const current = urls.parseLocation('/team/demo');
  const to = '/$org/$project/files/$';
  const next = urls.buildLocation({ to, params: { project: 'a/b', _splat: 'Notes + %/☀#?.txt' } }, current);
  assert.equal(next.href, '/team/a%2Fb/files/Notes%20%2B%20%25/%E2%98%80%23%3F.txt');
  assert.equal(next.params.project, 'a/b');
  assert.equal(next.params._splat, 'Notes + %/☀#?.txt');
  assert.equal(urls.parseLocation('/team/demo/files').params._splat, '');
  assert.equal(urls.getMatchedRoutes('/team/demo/no/such/page').routeParams['**'], 'no/such/page');
  assert.equal(urls.getMatchedRoutes('/team/%xy').foundRoute, undefined);
});

test('navigate relative to a layout or update the current path without editing the current location', () => {
  const urls = site();
  const here = urls.parseLocation('/team/demo?x=3#heading', { previous: 2 });
  const next = urls.buildLocation({
    params: (before) => ({ project: before.project + '2' }), search: true, hash: true,
    state: (before) => ({ previous: before.previous + 1 }),
  }, here);
  assert.equal(next.href, '/team/demo2?x=3#heading');
  assert.deepEqual(next.state, { previous: 3 });
  assert.equal(urls.buildLocation({ from: '/_members/$org', to: './admin' }, here).href, '/team/admin');
  assert.equal(urls.buildLocation({ to: '..' }, here).href, '/team');
  assert.equal(here.href, '/team/demo?x=3#heading');
});

test('typed query values round trip and repeated keys stay distinct', () => {
  const query = { n: 1, code: '1', word: 'true', signed: 'a+b /x', more: { list: [false, null] } };
  const text = defaultStringifySearch({ ...query, omitted: undefined });
  assert.deepEqual({ ...defaultParseSearch(text) }, query);
  assert.deepEqual({ ...defaultParseSearch('?a=2&a=3.0&b=x+y&x=false&simple') }, { a: [2, '3.0'], b: 'x y', x: false, simple: '' });
  assert.equal(defaultStringifySearch({ missing: undefined }), '');
});

test('destination middleware wraps search updates and strips structured defaults', () => {
  const urls = site();
  const current = urls.parseLocation('/a/b?skip=1&draft=x');
  const to = '/$org/$project/reports/$kind';
  const next = urls.buildLocation({ to, params: { kind: 'sales' }, search: { range: 'week', filters: ['public'], page: 2 } }, current);
  assert.equal(next.href, '/a/b/reports/sales?page=2');
  const validated = { range: 'week', filters: ['public'], page: 2 };
  assert.deepEqual(applySearchMiddleware(urls.getMatchedRoutes(next.pathname).matchedRoutes, validated), { page: 2 });
  assert.deepEqual(validated, { range: 'week', filters: ['public'], page: 2 });
  const search = urls.buildLocation({ to: '/search', search: (prev) => ({ ...prev, n: 4 }) }, current);
  assert.deepEqual(search.search, { draft: 'x', origin: 'list', n: 4 });
  assert.equal(search.href, '/search?draft=x&origin=list&n=4');
});

test('embedded routes use their local pathname and write their host address only once', () => {
  const urls = site('/frame/');
  const current = urls.parseLocation('/frame/search?q=a%20b#item');
  assert.equal(current.pathname, '/search');
  assert.equal(current.href, '/search?q=a%20b#item');
  assert.equal(current.publicHref, '/frame/search?q=a%20b#item');
  assert.equal(urls.buildLocation({ to: '/new' }, current).href, '/frame/new');
  assert.equal(urls.buildLocation({ href: '/frame/new' }, current).href, '/frame/new');
  assert.equal(urls.parseLocation('/frame-two').pathname, '/frame-two');
});

test('external links retain their origin and unsupported protocols never yield an href', () => {
  const urls = site();
  const current = urls.parseLocation('/');
  assert.equal(urls.buildLocation({ href: 'https://example.org/a?q=true' }, current).href, 'https://example.org/a?q=true');
  assert.equal(urls.buildLocation({ to: 'mailto:info@example.org' }, current).external, true);
  assert.equal(urls.buildLocation({ href: 'javascript:void(0)' }, current).href, '');
});
