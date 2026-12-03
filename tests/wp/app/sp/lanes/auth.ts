// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
// Lane E (§6.2): members are WordPress users, plus a collection any signed-in viewer (guests
// included) may write and one that subscribers and up may write, for the guest role ladder.
import { collection, extend, table, f } from "spacepress";
import { HttpError } from "spacepress/server";

export const members = extend("users", { fields: {
  name: f.text().max(80),
  plan: f.select(["free", "pro"]).default("free"),
  points: f.integer().default(0),
  tags: f.select(["early", "beta"]).many().default([]),
  handle: f.text().unique().max(40).optional(),
  joined: f.date().unique().optional(),
  // Shown only to pro members: a live rule on the plan field, settled on the saved row's name too.
  perk: f.text().showIf({ plan: "pro" }).optional(),
  badge: f.text().showIf({ name: "Cy Edited" }).optional(),
  // A reference isn't a profile field: a rule on it is settled against the saved member.
  sponsorId: f.ref(() => guestbook).optional().onDelete("restrict"),
  sponsored: f.text().showIf({ sponsorId: { isNotNull: true } }).optional(),
  // Structured fields on the profile form (lane K2), written through SpacePress: a sub-field only admins
  // may set, a validated sub-field, a showIf on a scalar sibling, a timestamp in a repeater row.
  address: f.group({
    city: f.text().max(40).optional(),
    source: f.text().default("signup").access({ update: "admin" }),
    defaults: f.group({ clock: f.group({ at: f.timestamp().optional() }).optional() }).default({ clock: { at: "2026-10-25T00:30:00.123Z" } }).access({ update: "admin" }).optional(),
    channel: f.text().default(() => "member").access({ update: "admin" }),
    since: f.timestamp().default("2026-10-25T00:30:00.123Z").access({ update: "admin" }),
    verified: f.boolean().default(false).access({ update: "admin" }),
    optional: f.boolean().default(true).access({ update: "admin" }).optional(),
    prefs: f.group({ bio: f.text().optional() }).access({ update: "admin" }).optional(),
    // Hidden (and so not posted by SCF) unless the city is Oslo.
    district: f.text().showIf({ city: "Oslo" }).optional(),
  }).optional(),
  links: f.repeater({ label: f.text(), at: f.timestamp().optional(), detail: f.text().showIf({ label: "visible" }), metadata: f.group({ bio: f.text().optional() }) }).max(3).optional(),
  sections: f.blocks({ bio: { body: f.text() }, quote: { text: f.text().optional(), cite: f.text().showIf({ text: "visible" }).optional() } }).showIf({ plan: "pro" }).optional(),
  notes: f.group({ private: f.text().access({ read: "admin", update: "admin" }).optional() }).optional(),
  addressBy: f.integer().optional(),
}, access: { read: "self", update: (ctx) => ctx.data?.address?.city === "Gated" ? { id: ctx.user?.id ?? -1, name: "Unlocked" } : { id: ctx.user?.id ?? -1 }, create: "admin", delete: "admin" } }).on({
  // Who last saved the address, as the hook saw ctx.user; a "Throw" city rolls the save back.
  beforeUpdate({ patch, user }) {
    if (patch.address !== undefined) {
      if (patch.address?.city === "Throw") throw new HttpError(409, "conflict", "address hook refused");
      patch.addressBy = user?.id ?? 0;
      if (patch.address?.city === "Hooked") patch.name = "Name from hook";
    }
  },
  async afterUpdate({ row, db }) {
    await db.memberUpdates.create({ memberId: row.id, name: row.name, city: row.address?.city ?? null });
  },
});

export const guestbook = table({
  message: f.text(),
  memberId: f.ref(members).optional().onDelete("restrict"),
}, { access: { read: "anyone", create: "authenticated" } });

export const reviews = table({
  body: f.text(),
}, { access: { read: "anyone", create: "subscriber" } });

export const memberUpdates = table({
  memberId: f.integer(), name: f.text(), city: f.text().optional(),
});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
