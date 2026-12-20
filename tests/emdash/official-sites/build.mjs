import { astro } from './astro.mjs';
await import('./verify-upstream.mjs');
astro('build', process.argv.slice(2));
