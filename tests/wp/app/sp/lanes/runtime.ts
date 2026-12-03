// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
//
// Lane K1 (runtime gaps): `legs` is a post-backed localized child of the localized `tours` (lane
// H), for `with` resolving each parent row's children in that row's locale through Polylang.
// `bulkTourPrice` is one trusted update of a translation group's synced price, reaching rows `a` and `b`
// (and the rest of the group) with each row's hooks once.
// `guest_carts` (cascade) and `guest_notes` (set null) are rows a member owns, for guest pruning.
// `big_counts` holds integers past 2^53 (BIGINT): compiled arithmetic on them must match JS.
import { collection, table, mutation, f } from "spacepress";
import { HttpError } from "spacepress/server";
import { tours } from "./locales.ts";
import { members } from "./auth.ts";

export const legs = collection({
  title: f.text().localized(),
  tourId: f.ref(() => tours).optional().onDelete("cascade"),
}, { title: "title", access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const guestCarts = table({
  memberId: f.ref(() => members).onDelete("cascade"),
}, { access: { read: "anyone", create: "authenticated" } });

export const guestNotes = table({
  body: f.text(),
  memberId: f.ref(() => members).optional(),
}, { access: { read: "anyone", create: "authenticated" } });

export const bigCounts = table({ n: f.integer() }, { access: { read: "anyone", create: "editor" } });

export const nativeHandler = mutation({ access: "anyone", agents: false }, (_ctx, input: { title: string; count: number }) => {
  if (!Number.isInteger(input.count)) throw new HttpError(422, "invalid_input", "count must be an integer", "/count");
  input.title = input.title.trim();
  input.count += 1;
  return { title: input.title, count: input.count };
});

// Arithmetic in compiled code on a stored integer and on an input one, past 2^53. The stored row
// is still found by its exact value.
export const bigMath = mutation({ access: "editor", agents: false }, async ({ db }, { id, m }: { id: number; m: number }) => {
  if (!Number.isInteger(id)) throw new HttpError(422, "invalid_input", "id must be an integer", "/id");
  if (!Number.isInteger(m)) throw new HttpError(422, "invalid_input", "m must be an integer", "/m");
  const row = await db.system.bigCounts.get(id);
  if (!row) return null;
  const n = row.n;
  let k = n;
  const old = k++;
  const again = await db.system.bigCounts.get({ n });
  return [old - 1, n + 1, n - 1, n * 1, -n, k, m + 1, m - n, n + m, String(n + 0), again ? again.id : null];
});

export const bulkTourPrice = mutation({ access: "editor", agents: false }, async ({ db }, { a, b, price }: { a: number; b: number; price: number }) => {
  if (!Number.isInteger(a)) throw new HttpError(422, "invalid_input", "a must be an integer", "/a");
  if (!Number.isInteger(b)) throw new HttpError(422, "invalid_input", "b must be an integer", "/b");
  if (!Number.isInteger(price)) throw new HttpError(422, "invalid_input", "price must be an integer", "/price");
  // One update of `a`: the synced price reaches `b` and the rest of the group in the same write.
  await db.system.tours.update(a, { price });
  const rows = await db.system.tours.list({ locale: "*", where: { id: { in: [a, b] }, price } });
  return rows.length;
});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
