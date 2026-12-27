// Keep loaders on the same WordPress page as direct visits, under its access rules.
// Never run an imported server function in the browser or publish a second data URL.
let initial = document.getElementById('spacepress-app')?.dataset.spLoader;
const first = location.pathname + location.search;

export async function pageLoader({ location, abortController }: { location: { href: string }; abortController: AbortController }) {
  const url = new URL(location.href, window.location.href);
  if (url.origin !== window.location.origin) throw new Error('Expected a local page');
  const saved = initial;
  initial = undefined;
  if (saved !== undefined && first === url.pathname + url.search) return JSON.parse(saved);

  const response = await fetch(url, { signal: abortController.signal, mode: 'same-origin', redirect: 'error' });
  if (!response.ok) throw new Error('Unable to load page data (' + response.status + ')');
  if (!response.headers.get('content-type')?.startsWith('text/html')) throw new Error('Expected a page with loader data');
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  const payload = page.getElementById('spacepress-app')?.dataset.spLoader;
  if (payload === undefined) throw new Error('Missing page data');
  return JSON.parse(payload);
}
