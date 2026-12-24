// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
//
// Lane K1 (runtime gaps): `legs` is a post-backed localized child of the localized `tours` (lane
// H), for `with` resolving each parent row's children in that row's locale through Polylang.
// `bulkTourPrice` writes a price to row `a`, then a second price to row `b` of the same translation
// group, as two trusted updates: each write syncs the whole group, and each row's hooks run once per
// write. (A one-call update of several rows of a group is the runtime's, tests/php/locales_test.php.)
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

// Reads a row, waits so that concurrent calls overlap, then writes it. `swallow` catches the refused
// write and goes on to write another row, which must not be saved either.
export const slowCount = mutation({ access: "editor", agents: false }, async ({ db }, { id, other, swallow }: { id: number; other: number; swallow: boolean }) => {
  if (!Number.isInteger(id)) throw new HttpError(422, "invalid_input", "id must be an integer", "/id");
  if (!Number.isInteger(other)) throw new HttpError(422, "invalid_input", "other must be an integer", "/other");
  const row = await db.system.bigCounts.get(id);
  if (!row) return null;
  await new Promise<void>((resolve) => setTimeout(() => resolve(), 700));
  try {
    await db.system.bigCounts.update(id, { n: row.n + 1 });
  } catch (error) {
    if (!swallow) throw error;
    await db.system.bigCounts.update(other, { n: 99 });
  }
  return row.n + 1;
});

export const bulkTourPrice = mutation({ access: "editor", agents: false }, async ({ db }, { a, b, price }: { a: number; b: number; price: number }) => {
  if (!Number.isInteger(a)) throw new HttpError(422, "invalid_input", "a must be an integer", "/a");
  if (!Number.isInteger(b)) throw new HttpError(422, "invalid_input", "b must be an integer", "/b");
  if (!Number.isInteger(price)) throw new HttpError(422, "invalid_input", "price must be an integer", "/price");
  const first = await db.system.tours.update(a, { price });
  const second = await db.system.tours.update(b, { price: price + 1 });
  return [first.price, second.price];
});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
