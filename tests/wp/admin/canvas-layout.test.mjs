// The editor canvas against the browser's own layout of the same page, in Chromium: the title, the
// blocks and the site's header and footer must land where the public page puts them.
// Run after installing the admin's packages and Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const apps = fileURLToPath(new URL('../../../runtime/admin/apps/', import.meta.url));
const { chromium } = createRequire(join(apps, 'package.json'))('@playwright/test');
const { buildSync } = createRequire(join(apps, 'packages/wp-build/package.json'))('esbuild');

const blocks = '<p id="first">First paragraph</p><p id="second">Second</p>';
// Each layout is a function of its title and content, so both pages share one definition.
const cases = {
  'a rule for the article leaves the header alone': [
    '.shell{display:flex;flex-direction:column;gap:7px}.column{max-width:640px;padding:33px;margin:auto}.prose img{width:100%}.prose p{color:rgb(1,2,3)}',
    (title, content) => `<div class="shell"><header><img src="/icon.gif" width="16" height="16">Header</header><main class="column"><div class="prose">${title}${content}</div></main><footer>Footer</footer></div>`],
  'rules from the root element reach the layout': [
    ':root{--h:5px}:root:has(.banner){--h:40px}.banner{height:var(--h)}',
    (title, content) => `<header class="banner">Banner</header>${title}${content}`],
  'a dark theme keeps its text and background together': [
    ':root,:host{--bg:#fff;--fg:#111}:root{--bg:#000;--fg:#eee}body{background:var(--bg);color:var(--fg)}',
    (title, content) => `<main>${title}${content}</main>`],
  'child selectors apply to the wrapper’s own children': [
    '.grid{display:grid;grid-template-columns:200px 1fr}.grid>*{grid-column:2}.stack>*+*{margin-top:96px}',
    (title, content) => `<div class="grid"><header>Aside</header><div class="stack"><p>Lead</p><div>${title}${content}</div></div></div>`],
  'body rules and pseudo-elements apply once': [
    'body{font-size:125%;margin:0 auto;max-width:700px;padding:20px}.wrap::before{content:"x";display:block;height:30px}',
    (title, content) => `<div class="wrap">${title}${content}</div><footer>Footer</footer>`],
  'a reduced-motion reset does not animate the placement': [
    '*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}.wrap{padding:50px}',
    (title, content) => `<div class="wrap">${title}${content}</div>`],
  'a title inside a fixed-height header': [
    'header{display:flex;flex-direction:column;justify-content:center;height:400px}',
    (title, content) => `<header>${title}<p>Byline</p></header><div>${content}</div>`],
  'inherited type keeps its units': [
    'body{line-height:1.5}h1{font-size:48px}.tight{white-space:nowrap;text-shadow:1px 1px red;word-break:break-all}',
    (title, content) => `<div class="tight">${title}${content}</div>`],
  'a flex or grid wrapper still styles its headings and spacing': [
    '.page{display:flex;flex-direction:column;gap:30px}.page h1{color:red}',
    (title, content) => `<div class="page"><p>Lead</p><section>${title}${content}</section></div>`],
  'an entrance animation leaves the text in place': [
    '@keyframes rise{from{opacity:0;translate:0 60px}}.wrap{animation:rise .05s backwards}',
    (title, content) => `<div class="wrap">${title}${content}</div>`],
  'container queries see the wrapper': [
    '.box{container-type:inline-size;max-width:500px}@container (max-width:600px){#first{font-size:30px}}',
    (title, content) => `<div class="box">${title}${content}</div>`],
  'a page placed straight into a content grid': [
    '.content{display:grid;grid-template-columns:1fr min(600px,100%) 1fr}.content>*{grid-column:2}',
    (title, content) => `<header>${title}</header><div class="content"><div>${content}</div></div>`,
    (title, slot) => `<header>${title}</header><div class="content">${slot}</div>`],
  'a raised wrapper does not cover its article': [
    '.raised{position:relative;z-index:10;background:rgb(9,9,9)}',
    (title, content) => `<div class="raised">${title}${content}</div>`],
};

function measure() {
  const box = (selector) => {
    const rect = document.querySelector(selector)?.getBoundingClientRect();
    return rect ? [rect.x, rect.y, rect.width, rect.height].map(Math.round) : null;
  };
  const type = (selector) => {
    const style = getComputedStyle(document.querySelector(selector));
    return [style.color, style.fontSize, style.lineHeight, style.whiteSpace, style.textShadow, style.wordBreak];
  };
  return {
    title: box('h1'), first: box('#first'), second: box('#second'), header: box('header'), footer: box('footer'), image: box('img'),
    text: type('#first'), heading: type('h1'), background: getComputedStyle(document.body).backgroundColor,
    hit: (([x, y]) => document.elementFromPoint(x + 4, y + 4)?.id)(box('#first')),
  };
}

test('the canvas draws a page where its public layout does', async (t) => {
  const module = buildSync({
    entryPoints: [join(apps, 'packages/boot/src/components/editor/site-layout.ts')],
    bundle: true, format: 'iife', globalName: 'layout', write: false,
  }).outputFiles[0].text;
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [name, [css, page, layout = page]] of Object.entries(cases)) {
    for (const width of [1100, 390]) {
      await t.test(`${name} at ${width}px`, async () => {
        const tab = await browser.newPage({ viewport: { width, height: 800 } });
        await tab.route('**/*', (route) => route.request().url().endsWith('.gif')
          ? route.fulfill({ contentType: 'image/gif', body: Buffer.from('R0lGODlhAQABAAAAACw=', 'base64') })
          : route.fulfill({ contentType: 'text/html', body: '<!doctype html>' }));
        await tab.goto('http://site.test/');
        const shell = (body, classes) => tab.setContent(`<!doctype html><html><head><style>h1,p{margin:0}${css}</style></head><body class="${classes}">${body}</body></html>`);
        await shell(page('<h1 class="headline">Title</h1>', blocks), 'spacepress-app');
        await tab.waitForFunction(() => document.getAnimations().every((animation) => animation.playState === 'finished'));
        const expected = await tab.evaluate(measure);
        await shell(`<div class="editor-visual-editor__post-title-wrapper"><h1>Title</h1></div><div class="is-root-container">${blocks}</div>`, 'editor-styles-wrapper spacepress-app');
        await tab.evaluate(([source, html]) => {
          // The module never styles the document it runs in. In the editor this document is the iframe's.
          const layout = new Function('document', source + ';return layout;')({});
          layout.mountCanvasStyles(document.body, html, []);
        }, [module, layout('<h1 data-sp-title class="headline">Title</h1>', '<div data-sp-page-slot></div>')]);
        await tab.waitForFunction(() => document.getAnimations().every((animation) => animation.playState === 'finished'));
        assert.deepEqual(await tab.evaluate(measure), expected);
        // Focus section keeps the blocks at their width without the chrome. A slide takes the full width.
        for (const mode of ['section', 'deck']) {
          const focused = await tab.evaluate(async (value) => {
            document.body.dataset.spFocus = value;
            await new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(done)); });
            const shown = (selector) => Array.from(document.querySelectorAll(selector)).some((node) => node.getClientRects().length > 0);
            return { width: Math.round(document.querySelector('.is-root-container').getBoundingClientRect().width), chrome: shown('[data-sp-layout] :is(header, footer)') };
          }, mode);
          assert.ok(focused.width >= (mode === 'deck' ? expected.first[2] : 1), `${mode} width ${focused.width}`);
          // A header that holds only the title is a part, and one around the page is a wrapper.
          assert.equal(focused.chrome, false, mode);
        }
        await tab.close();
      });
    }
  }
  await t.test('blank space, reveal effects and a node React removes', async () => {
    const tab = await browser.newPage({ viewport: { width: 1100, height: 800 } });
    await tab.setContent(`<!doctype html><style>[data-reveal]{opacity:0}main{padding:50px}</style><body class="editor-styles-wrapper"><div class="is-root-container">${blocks}</div></body>`);
    const seen = await tab.evaluate(([source]) => {
      const layout = new Function('document', source + ';return layout;')({});
      layout.mountCanvasStyles(document.body, '<main data-reveal><div data-sp-page-slot></div></main>', []);
      const list = document.querySelector('.is-root-container');
      const main = document.querySelector('main').getBoundingClientRect();
      const text = document.querySelector('#first').getBoundingClientRect();
      // React removes a node that something already put back under the body.
      document.body.append(list);
      document.body.removeChild(list);
      return {
        blank: document.elementFromPoint(main.left + 5, main.top + 5).localName,
        opacity: getComputedStyle(document.querySelector('main')).opacity,
        text: text.width > 0, removed: !list.isConnected,
      };
    }, [module]);
    assert.deepEqual(seen, { blank: 'body', opacity: '1', text: true, removed: true });
    await tab.close();
  });
});
