// What a converted getStaticProps does: values made once per request, and an answer as JSON.
let state;
export function start() {
  if (state) return state;
  state = {};
  state.token = process.env.CMS_TOKEN;
  return state;
}
export async function load(path) {
  start();
  const res = await fetch(path === "/posts/unset" ? process.env.CMS_UNSET : `https://cms.test:${process.env.CMS_PORT}${path}`, { headers: { authorization: `Bearer ${state.token}` } });
  if (!res.ok) throw new Error(`The CMS answered ${res.status}`);
  const { kind, text, revalidate } = await res.json();
  return JSON.stringify({ kind, text, revalidate });
}
