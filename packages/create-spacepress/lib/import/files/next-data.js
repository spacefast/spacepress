// Runs a page's data loader and says what to do with its answer. `revalidate` is for getStaticProps: the
// seconds its answer stays fresh, or 0 for ever.
/** Next.js leaves an empty `[[...rest]]` out. */
const given = (values) => { const out = {}; for (const name of Object.keys(values)) if (!Array.isArray(values[name]) || values[name].length) out[name] = values[name]; return out; };
export async function pageData(load, context, route, loadFiles) {
  if (loadFiles) loadFiles();
  const params = given(context.params);
  const found = await load(context.query ? { ...context, params, query: given(context.query) } : { ...context, params });
  const revalidate = Math.max(0, Math.ceil(Number(found.revalidate) || 0));
  if (found.notFound) return { kind: "notFound", json: "", to: "", status: 404, revalidate };
  if (found.redirect) return { kind: "redirect", json: "", to: String(found.redirect.destination), status: found.redirect.statusCode ?? (found.redirect.permanent ? 308 : 307), revalidate };
  return { kind: "props", json: JSON.stringify({ pageProps: await found.props, route, params }), to: "", status: 200, revalidate };
}
