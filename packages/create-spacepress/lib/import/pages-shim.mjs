// Names of the Pages Router stand-ins in files/, and what each replaces.
import { readFileSync } from 'node:fs';

/** A file the import adds to the project, kept as real source in files/. */
export const template = (name) => readFileSync(new URL(`./files/${name}`, import.meta.url), 'utf8');
export const PAGES_SHIM = 'src/spacepress/pages.tsx';
export const PAGES = {
  'next/router': { default: 'Router', useRouter: 'usePagesRouter', withRouter: 'withRouter' },
  'next/head': { default: 'Head' },
  'next/script': { default: 'Script' },
  'next/error': { default: 'ErrorPage' },
  'next/app': { default: 'App' },
  'next/form': { default: 'Form' },
};
/** Names of `@next/third-parties/google`, and the file that stands in for it. */
export const GOOGLE_SHIM = 'src/spacepress/google.tsx';
export const GOOGLE = { __proto__: null, '@next/third-parties/google': Object.fromEntries(['GoogleAnalytics', 'sendGAEvent', 'GoogleTagManager', 'sendGTMEvent', 'GoogleMapsEmbed', 'YouTubeEmbed'].map((name) => [name, name])) };
export const googleShimSource = template('google.tsx');
export const pagesShimSource = template('pages.tsx');
/** Runs a request-time loader. */
export const DATA = 'sp/components/data/next-data.js';
export const dataSource = template('next-data.js');
/** Runs a Node-style API handler. */
export const API = 'sp/components/data/next-api.js';
export const apiSource = template('next-api.js');
/** Runs every getStaticProps before a build. */
export const STATIC = 'data/build.mjs';
export const staticSource = template('build.mjs');
export const staticList = (pages) => `// The pages whose data is loaded before each build. data/build.mjs reads this list.
${pages.map((page, i) => `import * as page${i} from ${JSON.stringify(`./${page.script.slice('data/'.length)}`)};`).join('\n')}

export default [
${pages.map(({ out, route, component, from, metadata, live }, i) => `  { load: page${i}, out: ${JSON.stringify(out)}, route: ${JSON.stringify(route)}, component: ${JSON.stringify(component)}, from: ${JSON.stringify(from)}, metadata: ${JSON.stringify(metadata)}${live ? `, live: ${JSON.stringify(live)}` : ''} },`).join('\n')}
];
`;
