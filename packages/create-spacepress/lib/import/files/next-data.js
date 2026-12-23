// Runs a page's data loader and says what to do with its answer.
export async function pageData(load, context, route, loadFiles) {
  if (loadFiles) loadFiles();
  const found = await load(context);
  if (found.notFound) return { kind: "notFound", json: "", to: "", status: 404 };
  if (found.redirect) return { kind: "redirect", json: "", to: String(found.redirect.destination), status: found.redirect.statusCode ?? (found.redirect.permanent ? 308 : 307) };
  return { kind: "props", json: JSON.stringify({ pageProps: await found.props, route, params: context.params }), to: "", status: 200 };
}
