// What a converted getStaticProps does: values made once per request, and an answer as JSON.
let state;
export function start() {
  if (state) return state;
  state = {};
  state.token = process.env.CMS_TOKEN;
  return state;
}
/** Another module's value, which page code sets. */
let seen = "nobody";
export function note(who) {
  seen = who;
}
export async function load(path) {
  start();
  const res = await fetch(path === "/posts/unset" ? process.env.CMS_UNSET : `https://cms.test:${process.env.CMS_PORT}${path}`, { headers: { authorization: `Bearer ${state.token}` } });
  if (!res.ok) throw new Error(`The CMS answered ${res.status}`);
  const { kind, text, revalidate } = await res.json();
  return JSON.stringify({ kind, text, revalidate, seen });
}
