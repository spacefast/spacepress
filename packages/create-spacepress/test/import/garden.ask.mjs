// Asks a server for each address in the table. garden.next.json holds what Next.js answered for the app in garden/:
//
//   cd garden && npm install && npx next build && npx next start -p 4320
//   node garden.ask.mjs localhost:4320 > garden.next.json
import { request } from 'node:http';
import { fileURLToPath } from 'node:url';

const pass = { cookie: 'pass=yes; seed=%7B%22id%22%3A%227%22%7D' };
const table = [['/'], ['/open'], ['/open/'], ['/open?x=1'], ['/OPEN'], ['//open'], ['/open//'],
  ['/members'], ['/members/'], ['/MEMBERS'], ['/%6Dembers'], ['/members', pass], ['/members?a=1'], ['/members', { cookie: 'pass=no' }],
  ['/closed'], ['/alias'], ['/alias?z=1'], ['/seen'], ['/seen', pass], ['/seen', { 'x-visitor': 'ada', ...pass }], ['/seen', { cookie: 'seed=broken' }],
  ['/open.md'], ['/open', { accept: 'text/markdown' }], ['/open', { accept: 'text/html, text/markdown;q=0.9' }], ['/blog/beans.md'], ['/blog/beans'], ['/blog/a.b'], ['/blog/x.md.md'],
  ['/why'], ['/WHY'], ['/Why?q=1'], ['/blog/old-roses'], ['/away'], ['/away?r=1'],
  ['/plots/50%25'], ['/plots/a%2Fb'], ['/plots/caf%C3%A9'], ['/plots/x:y@z'], ['/plots/a%20b'], ['/plots/%61dmin'], ['/plots/old'], ['/plots/a+b'], ["/plots/it's"],
  ['/docs'], ['/docs/a/b'], ['/docs/a%2Fb/c'], ['/docs/a/'],
  ['/beds/north'], ['/beds/north/'], ['/beds/x%3Ay'], ['/beds/closed-bed'], ['/beds/closed-bed/'], ['/beds/members-bed'], ['/beds/members-bed', pass], ['/beds/members-bed', { accept: 'text/markdown' }], ['/beds/%FF'],
  ['/manifest.webmanifest'], ['/robots.txt'], ['/sitemap.xml'], ['/llms.txt'], ['/favicon.ico'], ['/site.webmanifest'],
  ['/api/open'], ['/api/open', { 'x-theme': 'mine' }], ['/api/markdown/a/b%20c'], ['/api/nothing'], ['/nothing'], ['/nothing/else'],
  // WordPress's own addresses.
  ['/feed'], ['/comments/feed'], ['/author/admin'], ['/category/x'], ['/wp-sitemap.xml'], ['/index.md'], ['/open/feed'], ['/open/embed'], ['/?p=1'], ['/?s=beans'], ['/?feed=rss2'], ['/?author=1'], ['/open?p=1']];

const ask = (host, [path, headers = {}]) => new Promise((done, fail) => {
  const [hostname, port] = host.split(':');
  request({ hostname, port, path, headers: { accept: 'text/html', ...headers } }, (res) => {
    const parts = [];
    res.on('data', (part) => parts.push(part));
    res.on('end', () => {
      const bytes = Buffer.concat(parts);
      const body = bytes.toString().replaceAll(host, 'garden.test');
      const type = (res.headers['content-type'] ?? '').toLowerCase().replace(/\s/g, '');
      const found = (pattern) => pattern.exec(body)?.[1].replace(/&quot;/g, '"').replace(/&#(x27|039);/g, "'");
      const page = type.startsWith('text/html');
      done({
        status: res.statusCode, type, location: res.headers.location?.replace(`http://${host}`, ''), refresh: res.headers.refresh, frame: res.headers['x-frame-options'], cookies: res.headers['set-cookie'],
        ...(!page ? { body: type.startsWith('image/') ? bytes.length : body } : {
          text: found(/<p>(.*?)<\/p>/s), title: found(/<title>(.*?)<\/title>/), mode: found(/<html[^>]*class="[^"]*\b(light-mode)\b/), canonical: found(/rel="canonical" href="([^"]*)"/), og: found(/property="og:url" content="([^"]*)"/),
          theme: found(/name="theme-color" content="([^"]*)"/), manifest: found(/rel="manifest" href="([^"]*)"/), links: [...body.matchAll(/<a [^>]*href="([^"]*)"/g)].map(([, href]) => href),
        }),
      });
    });
  }).on('error', fail).end();
});
export async function answers(host) {
  const out = {};
  for (const item of table) out[`${item[0]}${item[1] ? ` ${JSON.stringify(item[1])}` : ''}`] = JSON.parse(JSON.stringify(await ask(host, item)));
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await answers(process.argv[2]), null, 1));
