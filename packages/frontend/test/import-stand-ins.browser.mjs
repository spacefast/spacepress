// The files the Next.js import adds to a project (packages/create-spacepress/lib/import/files), in Chromium.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromiumPath } from '../../../tests/differential/client/chromium.mjs';
import { buildReactIslands } from '../src/index.mjs';
import { playwright, writeFiles } from './helpers.mjs';

test('links, the router and images behave as Next.js\'s do', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.stand-ins-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFiles(root, {
    'package.json': '{"name":"stand-ins","private":true,"type":"module"}',
    'sp/components/View.tsx': `"use client";
      import { useState } from "react";
      import NextImage, { getImageProps } from "../../src/spacepress/image";
      import NextLink from "../../src/spacepress/link";
      import { useRouter } from "../../src/spacepress/browser";
      import { PageRoot, usePagesRouter } from "../../src/spacepress/pages";
      const links: Record<string, any> = {
        as: { href: "/post/[id]", as: "/post/7" }, both: { href: "/?postId=7", as: "/post/7" },
        filled: { href: { pathname: "/users/[id]", query: { id: "a b", tab: "x" }, hash: "#top" } },
        rest: { href: { pathname: "/docs/[...path]", query: { path: ["a", "b"] } } },
        empty: { href: { pathname: "/[...path]", query: { path: ["", "evil.test"] } } }, hole: { href: { pathname: "/docs/[...path]", query: { path: ["a", "", "b"] } } },
        optional: { href: { pathname: "/docs/[[...path]]", query: {} } }, root: { href: { pathname: "/[[...path]]" } },
        missing: { href: { pathname: "/users/[id]" } }, list: { href: { pathname: "/s", query: { q: ["1", "2"] } } },
        plain: { href: "/next", replace: true, scroll: false }, hash: { href: "#here" }, away: { href: "https://other.test/x" }, tab: { href: "/next", target: "_blank" },
      };
      function Modal() {
        const { query, pathname, asPath, push } = usePagesRouter();
        return <><NextLink id="modal" href="/?postId=7" as="/post/7">modal</NextLink><NextLink id="part" href="#part">part</NextLink><button id="push-part" onClick={() => push("#pushed")}>push</button><i id="query">{[query.postId ?? "none", pathname, asPath].join(" ")}</i></>;
      }
      export function Masked({ data }: any) { return <PageRoot json={JSON.stringify({ pageProps: data ? { a: 1 } : {}, route: "/", params: {} })} page={Modal} />; }
      export function Photo() {
        const [loads, add] = useState(0);
        const [later, show] = useState(-1);
        return <><NextImage ref={() => {}} id="photo" src="/photo.svg" width={9} height={9} alt="" data-loads={loads} onLoad={() => add((n) => n + 1)} />
          <NextImage id="sized" src="/photo.svg" width={100} height={50} alt="" quality={60} loader={({ src, width, quality }) => src + "?w=" + width + "&q=" + quality} />
          <div style={{ position: "relative", width: 40, height: 40 }}><NextImage id="wide" src="/photo.svg" fill sizes="50vw" alt="" loader={({ src, width }) => src + "?w=" + width} /></div>
          <NextImage id="blur" src="/photo.svg" width={10} height={10} alt="" placeholder="blur" blurDataURL="data:image/png;base64,AAAA" loading="eager" />
          <img id="own-props" {...getImageProps({ src: "/photo.svg", width: 9, height: 9, alt: "mine", priority: true }).props} />
          <button id="more" onClick={() => show(0)}>more</button>
          {later < 0 ? null : <NextImage ref={() => {}} id="later" src="/photo.svg" width={9} height={9} alt="" data-loads={later} onLoad={() => show((n) => n + 1)} />}</>;
      }
      export function View() {
        const router = useRouter(); const pages = usePagesRouter();
        return <>{Object.entries(links).map(([id, props]) => <NextLink key={id} id={id} {...props as any}>{id}</NextLink>)}
          <NextLink id="stopped" href="/next" onClick={(event) => event.preventDefault()}>stopped</NextLink>
          <button id="push" onClick={() => router.push("/pushed")}>push</button>
          <button id="listen" onClick={() => { for (const name of ["routeChangeStart", "routeChangeComplete"]) pages.events.on(name, (url: string, { shallow }: any) => (window as any).heard.push([name, url, shallow])); pages.events.on("routeChangeError", (error: any, url: string) => (window as any).heard.push(["routeChangeError", url, error.cancelled])); }}>listen</button>
          <NextLink id="top" href="#">top</NextLink>
          <button id="shallow" onClick={() => pages.push("/?tab=1", undefined, { shallow: true })}>shallow</button>
          <button id="dynamic" onClick={() => pages.push({ pathname: "/users/[id]", query: { id: 7 } })}>dynamic</button>
          <div style={{ width: 300 }}><NextImage id="responsive" layout="responsive" src="/a.png" width={700} height={350} alt="" /></div>
          <div style={{ position: "relative", width: 40, height: 30 }}>{Object.entries({ own: {}, narrow: { width: 20 }, covers: { fill: true } }).map(([id, props]) => <NextImage key={id} id={id} src={{ src: "/a.png", width: 40, height: 30 }} {...props} alt="" />)}</div></>;
      }`,
  });
  await cp(fileURLToPath(new URL('../../create-spacepress/lib/import/files', import.meta.url)), path.join(root, 'src/spacepress'), { recursive: true });
  const manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: ['View', 'Masked', 'Photo'].map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: 'sp/components/View.tsx', exportName: name, ssrCases: name === 'Photo' ? [{ key: 'k', props: {}, hasChildren: false }] : [] })) });
  let masks = false;
  const browser = await playwright().chromium.launch({ executablePath: chromiumPath() });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.route('**/*', async (route) => {
    const { pathname, hostname, search } = new URL(route.request().url());
    if (pathname.startsWith('/spacepress-islands/')) return route.fulfill({ contentType: 'text/javascript', body: await readFile(path.join(root, 'public', pathname)) });
    if (pathname === '/masked' || pathname === '/post/7' && masks) return route.fulfill({ contentType: 'text/html', body: `<!doctype html><body><div data-sp-react-island="demo/Masked" data-sp-props='{"data":${search === '?data'}}'></div><script type="module" src="${manifest['demo/Masked'].scripts[0]}"></script>` });
    if (pathname === '/photo.svg') return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>' });
    if (pathname === '/photo') return route.fulfill({ contentType: 'text/html', body: `<!doctype html><body><div data-sp-react-island="demo/Photo" data-sp-props="{}" data-sp-ssr="1">${manifest['demo/Photo'].ssr.k}</div>` });
    if (pathname === '/a.png') return route.fulfill({ status: 404 });
    return route.fulfill({ contentType: 'text/html', body: pathname === '/' && hostname === 'site.test' ? `<!doctype html><body><div data-sp-react-island="demo/View" data-sp-props="{}"></div><script type="module" src="${manifest['demo/View'].scripts[0]}"></script>` : '<!doctype html><p>loaded</p>' });
  });
  await page.goto('http://site.test/');
  await page.waitForSelector('#as');
  assert.deepEqual(await page.$$eval('a', (all) => Object.fromEntries(all.map((a) => [a.id, a.getAttribute('href')]))), {
    as: '/post/7', both: '/post/7', filled: '/users/a%20b?tab=x#top', rest: '/docs/a/b', empty: '/[...path]?path=&path=evil.test', hole: '/docs/[...path]?path=a&path=&path=b', optional: '/docs', root: '/', missing: '/users/[id]',
    list: '/s?q=1&q=2', plain: '/next', hash: '#here', away: 'https://other.test/x', tab: '/next', stopped: '/next', top: '#',
  });
  // An imported image brings its size, and one side given alone keeps its shape.
  assert.deepEqual(await page.$$eval('#own, #narrow, #covers', (images) => images.map((image) => [image.getAttribute('width'), image.getAttribute('height')])), [['40', '30'], ['20', '15'], [null, null]]);
  assert.deepEqual(await page.$eval('#responsive', (image) => { const box = image.getBoundingClientRect(); return [box.width, box.height]; }), [300, 150]);

  // SpacePress's router takes the event. Every click that isn't a plain one on this site stays the browser's.
  await page.evaluate(() => { window.asked = []; document.addEventListener('sp:navigate', (event) => { event.preventDefault(); window.asked.push(event.detail); }); addEventListener('click', (event) => { window.left = !event.defaultPrevented; event.preventDefault(); }); });
  const click = async (id, options) => { await page.evaluate(() => { window.asked = []; }); await page.click(`#${id}`, options); return page.evaluate(() => [window.asked, window.left]); };
  const to = (at, more) => [{ href: `http://site.test${at}`, replace: false, scroll: true, ...more }];
  assert.deepEqual(await click('as'), [to('/post/7'), false]);
  assert.deepEqual(await click('plain'), [to('/next', { replace: true, scroll: false }), false]);
  assert.deepEqual(await click('push'), [to('/pushed'), true]);
  assert.deepEqual(await click('dynamic'), [to('/users/7'), true]);
  for (const id of ['hash', 'top', 'away', 'tab']) assert.deepEqual(await click(id), [[], true], id);
  assert.deepEqual(await click('stopped'), [[], false]);
  assert.deepEqual(await click('as', { modifiers: ['ControlOrMeta'] }), [[], true]);

  // Router events: a move that another one replaced never completes.
  await page.evaluate(() => { window.heard = []; });
  await click('listen');
  await click('as');
  // The move asked for earlier in this test ends here.
  await page.evaluate(() => { window.heard = window.heard.filter(([, url]) => url !== '/users/7'); });
  await click('push');
  await page.evaluate(() => { for (const asked of ['/post/7', '/pushed']) document.dispatchEvent(new CustomEvent('sp:navigated', { detail: { asked: `http://site.test${asked}` } })); });
  // A new fragment isn't Back: the move goes on.
  await click('as');
  await page.evaluate(async () => { const changed = new Promise((resolve) => addEventListener('hashchange', resolve, { once: true })); location.hash = 'part'; await changed; document.dispatchEvent(new CustomEvent('sp:navigated', { detail: { asked: 'http://site.test/post/7' } })); });
  // SpacePress's router took Back, so there is no popstate.
  await click('as');
  await page.evaluate(() => { document.dispatchEvent(new CustomEvent('sp:navigated', { detail: { href: 'http://site.test/', back: true } })); });
  await click('shallow');
  assert.deepEqual(await page.evaluate(() => window.heard), [
    ['routeChangeStart', '/post/7', false], ['routeChangeError', '/post/7', true], ['routeChangeStart', '/pushed', false], ['routeChangeComplete', '/pushed', false],
    ['routeChangeStart', '/post/7', false], ['routeChangeComplete', '/post/7', false],
    ['routeChangeStart', '/post/7', false], ['routeChangeError', '/post/7', true],
    ['routeChangeStart', '/?tab=1', true], ['routeChangeComplete', '/?tab=1', true],
  ]);

  // `href` names the page that is open: it stays, with the query of `href` at the address of `as`.
  const shows = (want) => page.waitForFunction((text) => document.querySelector('#query')?.textContent === text, want);
  const masked = async (path) => {
    await page.goto(`http://site.test${path}`);
    await page.evaluate(() => { window.asked = []; history.replaceState(null, '', '/'); document.addEventListener('sp:navigate', (event) => { event.preventDefault(); window.asked.push(event.detail.href); }); dispatchEvent(new PopStateEvent('popstate')); });
    await shows('none / /');
    await page.click('#modal');
    return page.evaluate(() => window.asked);
  };
  masks = true;
  assert.deepEqual(await masked('/masked'), []);
  await shows('7 / /post/7');
  // A new fragment keeps that query.
  await page.click('#push-part');
  await shows('7 / /post/7#pushed');
  await page.click('#part');
  await shows('7 / /post/7#part');
  await page.goBack();
  await shows('7 / /post/7#pushed');
  await page.goBack();
  await shows('7 / /post/7');
  // Reloading opens the page of that address, and nothing of the other one is left.
  await page.reload();
  await shows('none / /post/7');
  await page.goBack();
  await shows('none / /');
  // A page with data needs the server's answer for the new address.
  assert.deepEqual(await masked('/masked?data'), ['http://site.test/post/7']);

  masks = false;

  // An image that loaded before React started still tells the app, once. So does one from the browser's cache.
  await page.goto('http://site.test/photo');
  await page.waitForFunction(() => document.querySelector('#photo').complete);
  // A loader gives an address for each size a screen may want. The blurred picture goes once the real one is there.
  const set = (id) => page.$eval(id, (image) => [image.getAttribute('srcset'), image.getAttribute('sizes'), image.getAttribute('src')]);
  assert.deepEqual(await set('#sized'), ['/photo.svg?w=128&q=60 1x, /photo.svg?w=256&q=60 2x', null, '/photo.svg?w=256&q=60']);
  assert.deepEqual(await set('#wide'), [[384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840].map((width) => `/photo.svg?w=${width} ${width}w`).join(', '), '50vw', '/photo.svg?w=3840']);
  assert.match(await page.$eval('#blur', (image) => image.style.backgroundImage), /data:image\/svg\+xml.*AAAA/);
  assert.deepEqual(await page.$eval('#own-props', (image) => [image.alt, image.width, image.loading, image.style.color]), ['mine', 9, 'auto', 'transparent']);
  await page.addScriptTag({ type: 'module', url: manifest['demo/Photo'].scripts[0] });
  await page.waitForFunction(() => document.querySelector('#photo').dataset.loads !== '0');
  await page.waitForFunction(() => document.querySelector('#blur').style.backgroundImage === '');
  await page.click('#more');
  await page.waitForFunction(() => document.querySelector('#later')?.dataset.loads > 0);
  await page.evaluate(async () => { for (let frame = 0; frame < 30; frame++) await new Promise((resolve) => requestAnimationFrame(resolve)); });
  assert.deepEqual(await page.$$eval('#photo, #later', (all) => all.map((image) => image.dataset.loads)), ['1', '1']);

  // With no router on the page, the browser loads the address.
  await page.goto('http://site.test/');
  await page.click('#as');
  await page.waitForURL('http://site.test/post/7');
  assert.equal(await page.textContent('p'), 'loaded');
});
