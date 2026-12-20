// Internals shared by the loaders (index.js) and the `emdash` module (emdash/client.js).
// Not part of the package's public surface.

export const API = "/wp-json/spacepress/v1";
/** The API's largest page (Facade::MAX_LIMIT, Live\Module::MAX_LIST_LIMIT). */
export const PAGE = 100;

export const env = (name) => {
  const value = globalThis.process?.env?.[name];
  return typeof value === "string" && value !== "" ? value : undefined;
};

export const nonEmpty = (o) => o && Object.keys(o).length > 0;

/** Every filter given, ANDed: `{}` when none remains. */
export function and(...filters) {
  const parts = filters.filter(nonEmpty);
  return parts.length === 0 ? {} : parts.length === 1 ? parts[0] : { AND: parts };
}

/** `ids` in runs of at most `size`, the API's page limit by default. */
export function* chunks(ids, size = PAGE) {
  for (let i = 0; i < ids.length; i += size) yield ids.slice(i, i + size);
}

/**
 * Core's rendered HTML of a post kind's content (blocks, shortcodes and embeds run by WordPress),
 * by id, read through `rest_route` one page of ids at a time. With `tolerant`, a page that fails
 * reads as empty instead of failing the whole read.
 */
export async function fetchRenderedContent(connection, route, keyField, ids, { tolerant = false } = {}) {
  const out = new Map();
  for (const chunk of chunks(ids)) {
    const q = new URLSearchParams({
      rest_route: route,
      where: JSON.stringify({ [keyField]: { in: chunk } }),
      _fields: "id,content",
      per_page: String(PAGE),
    });
    const read = connection.request("GET", `/?${q}`);
    const items = await (tolerant ? read.catch(() => []) : read);
    for (const item of Array.isArray(items) ? items : []) {
      if (typeof item?.content?.rendered === "string") out.set(item.id, item.content.rendered);
    }
  }
  return out;
}
