import { chunks } from "../shared.js";

// WordPress normalizes special characters on a native title save. Astro escapes the text again.
const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">" };
export function postText(spec, value, field = "title") {
  if (typeof value !== "string") return value ?? "";
  const native = spec?.route === "/wp/v2/posts" || spec?.route === "/wp/v2/pages";
  return native || (spec?.type === "post" && field === "title" && spec.title === field)
    ? value.replace(/&(?:amp|lt|gt);/g, match => entities[match]) : value;
}

// Only copied images live with WordPress. Keep uncopied file metadata for editors only.
export function featuredImage(image, backend) {
  if (typeof image?.src === "string" && image.src.startsWith("/emdash-media/")) {
    return { ...image, id: image.src, alt: image.alt ?? "", src: backend + image.src };
  }
  if (!image?.src && (image?.file || (typeof image?.url === "string" && image.url.startsWith("/_emdash/api/media/file/")))) return null;
  return image;
}

// Read the column descriptions rather than guessing from names in JSON fields. Media in a nested
// block/repeater can't be expanded by a top-level "with"; batch those attachment IDs across rows.
export async function shapeContentRows(rows, columns, fetchMedia, mediaValue, backend) {
  const missing = new Map();
  function mapMedia(value, assign) {
    if (value == null || typeof value === "object") {
      assign(value ? mediaValue(value) : null);
      return;
    }
    const id = Number(value);
    if (!Number.isSafeInteger(id) || id <= 0) { assign(null); return; }
    if (!missing.has(id)) missing.set(id, []);
    missing.get(id).push(assign);
  }

  function object(source, fields, path) {
    const out = { ...source };
    for (const [key, col] of Object.entries(fields ?? {})) {
      const val = source[key];
      if (val == null) continue;
      switch (col.type) {
        case "json":
          // The seed importer preserves local and external photos in tagged JSON.
          // Leave application JSON (including objects with a plain src) untouched.
          if (val.$media && typeof val.$media === "object" && Object.keys(val).length === 1) {
            out[key] = featuredImage(val.$media, backend);
          }
          break;
        case "media":
          mapMedia(val, media => { out[key] = media; });
          break;
        case "mediaList":
          if (Array.isArray(val)) {
            out[key] = [];
            val.forEach((v, i) => mapMedia(v, media => { out[key][i] = media; }));
          }
          break;
        case "group":
          out[key] = object(val, col.fields, `${path}.${key}`);
          break;
        case "repeater":
          out[key] = val.map((v, i) => object(v, col.fields, `${path}.${key}.${i}`));
          break;
        case "blocks":
          out[key] = val.map((v, i) => {
            const blockPath = `${path}.${key}.${i}`;
            const layout = v.layout ?? v._type;
            return Object.assign(object(v, col.layouts?.[layout], blockPath), { _type: layout,
              _key: v._key ?? blockPath, _version: v._version ?? 1 });
          });
          break;
      }
    }
    return out;
  }

  const result = rows.map(row => object(row, columns, String(row.id)));
  const ids = [...missing.keys()];
  for (const chunk of chunks(ids)) {
    const found = new Map((await fetchMedia(chunk)).map(attachment => [attachment.id, mediaValue(attachment)]));
    for (const id of chunk) for (const assign of missing.get(id)) assign(found.get(id) ?? null);
  }
  return result;
}
