// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
//
// Lane R (core `/wp/v2` under SpacePress's rules): an admin-only collection, one whose read rule is a
// per-owner filter, and one with an admin-only field.
import { collection, table, taxonomy, query, mutation, f } from "spacepress";
import { db, HttpError } from "spacepress/server";

export const vault = collection({ title: f.text(), code: f.text().optional() },
  { access: { read: "admin", create: "admin", update: "admin", delete: "admin" } });

export const ledger = collection({
  title: f.text(),
  ownerId: f.integer().optional(),
  // Owners and editors see the bonus: a per-row rule, so a revision is judged by its own snapshot.
  bonus: f.text().access({ read: (ctx) => ctx.user !== null && (ctx.user.role === "editor" || ctx.user.role === "admin" || ctx.data.ownerId === ctx.user.id) }).optional(),
}, {
  revisions: true,
  access: {
    read: (ctx) => ctx.user?.role === "admin" || ctx.user?.role === "editor" ? true : { ownerId: ctx.user?.id ?? -1 },
    create: "author",
    update: (ctx) => ctx.user?.role === "admin" || ctx.user?.role === "editor" ? true : { ownerId: ctx.user?.id ?? -1 },
    delete: "editor",
  },
});

export const payroll = collection({
  title: f.text(),
  salary: f.text().access({ read: "admin", update: "admin" }).optional(),
  notes: f.group({ open: f.text().optional(), sealed: f.text().access({ read: "admin" }).optional() }).optional(),
  entries: f.repeater({ open: f.text().optional(), sealed: f.text().access({ read: "admin" }).optional() }).optional(),
  sections: f.blocks({ private: { sealed: f.text().access({ read: "admin" }).optional() }, public: { open: f.text().optional() } }).optional(),
  policy: f.group({ gate: f.text().optional(), value: f.text().access({ update: (ctx) => ctx.data.gate !== "locked" }).optional() }).optional(),
  badge: f.integer().unique().access({ read: "admin", update: "editor" }).optional(),
  writeOnly: f.text().access({ read: "admin", update: "editor" }).optional(),
  // An admin-only reference: SCF links (and can embed) the post it names.
  managerId: f.ref(ledger).access({ read: "admin" }).optional().onDelete("restrict"),
}, { revisions: true, access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

// Designated content and slug hidden below admin: core's own columns, not SCF fields. Editors may
// still create and edit the rest of the row.
export const dossier = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }).access({ read: "admin" }).optional(),
  body: f.richText().access({ read: "admin", update: "admin" }).optional(),
  payload: f.json().optional(), // native JSON drafts participate in save/leave validation
  entries: f.repeater({ metadata: f.json().optional() }).optional(),
  sections: f.blocks({ first: { configuration: f.json().optional() }, second: { configuration: f.json().optional() } }).optional(),
}, { title: "title", content: "body", access: { read: "anyone", create: "editor", update: "editor", delete: "admin" } });

// An update rule that needs the data: without it nothing; with it, only rows the viewer owns.
export const claims = collection({ title: f.text(), ownerId: f.integer().optional(), meta: f.json().optional() }, {
  access: {
    read: "anyone",
    create: "authenticated",
    update: (ctx) => ctx.user?.role === "admin" ? { meta: { eq: ctx.data?.title === "restricted" ? [] : {} } } : ctx.data == null ? false : { ownerId: ctx.user?.id ?? -1 },
    delete: "admin",
  },
});

// Rules that depend on the incoming data: anyone signed in may create or edit, but only an admin may
// mark a row "locked"; the create rule refuses a call with no data at all.
export const gated = collection({
  title: f.text(),
  level: f.text().optional(),
  notes: f.group({ open: f.text().optional(), sealed: f.text().access({ read: "admin", update: "admin" }).optional() }).optional(),
  ownerId: f.integer().optional(),
}, {
  revisions: true,
  access: {
    read: "anyone",
    create: (ctx) => ctx.user !== null && ctx.data != null && (ctx.data.level !== "locked" || ctx.user.role === "admin"),
    update: (ctx) => ctx.user !== null && (ctx.data == null || ctx.data.level !== "locked" || ctx.user.role === "admin"),
    delete: "admin",
  },
});

// The query API (spec §3): `db.jottings.list/paginate/get/count/create/update/delete` on the handler's `db` run as
// the visitor; `db.system.jottings.*` is trusted. Editors read every memo, others only published ones and
// their own drafts.
export const jottings = collection({ title: f.text(), note: f.text().optional(), ownerId: f.integer().optional() }, {
  drafts: true,
  access: {
    read: (ctx) => ctx.user?.role === "editor" || ctx.user?.role === "admin" ? true : { OR: [{ status: "published" }, { ownerId: ctx.user?.id ?? -1 }] },
    create: "authenticated",
    update: (ctx) => ctx.user?.role === "editor" || ctx.user?.role === "admin" ? true : { ownerId: ctx.user?.id ?? -1 },
    delete: "editor",
  },
});

// `api` flags switch operations off on the API (a 405) while core's routes keep serving wp-admin.
export const notices = collection({ title: f.text() },
  { revisions: true, api: { create: false, update: false, delete: false }, access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

// Editor saves roll back when a hook throws (§1.7): each hook writes a log row first, then refuses.
export const fuses = collection({ title: f.text(), note: f.text().optional() },
  { revisions: true, softDelete: false, access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } }).on({
  async afterCreate({ row, db }) {
    await db.fuseLog.create({ msg: `created ${row.title}` });
    if (row.title.startsWith("Explode")) throw new HttpError(422, "boom", "afterCreate refused this");
  },
  async afterUpdate({ row, db }) {
    await db.fuseLog.create({ msg: `updated ${row.title}` });
    if (row.title.startsWith("Explode")) throw new HttpError(422, "boom", "afterUpdate refused this");
  },
  async beforeDelete({ row, db }) {
    await db.fuseLog.create({ msg: `deleting ${row.title}` });
  },
  async afterDelete({ row }) {
    if (row.title.startsWith("Keep")) throw new HttpError(409, "kept", "afterDelete refused this");
  },
});

export const fuseLog = table({ msg: f.text() }, { access: { read: "anyone" } });

// Filtered reads and unreadable restrictive children exercise write-error confidentiality.
export const oracleRows = collection({
  title: f.text(), ownerId: f.integer().optional(), code: f.text().unique().max(191).optional(), badge: f.integer().unique().access({ read: "admin" }).optional(), publicBadge: f.integer().unique().optional(),
}, { uid: true, access: {
  read: (ctx) => ctx.user?.role === "admin" ? true : { ownerId: ctx.user?.id ?? -1 },
  create: "editor", update: "editor", delete: "editor", purge: "editor",
} });

export const oracleRefs = collection({
  title: f.text(),
  rowId: f.ref(oracleRows).optional().onDelete("restrict"),
  alias: f.integer().optional(),
}, { access: { read: "admin", create: "editor", update: "editor", delete: "admin" } });

export const oracleSync = collection({
  title: f.text(), rowId: f.ref(oracleRows).optional().onDelete("restrict"), badgeId: f.integer().min(889002).optional(), publicBadgeId: f.integer().optional(),
}, { sync: "content/oracle-sync/*.json", access: { read: "admin", create: "editor", update: "editor", delete: "admin" } }).on({
  async beforeCreate({ data, db }) {
    if (data.title === "Swap reference") {
      const other = await db.oracleRows.get({ title: "Other private" });
      if (other !== undefined && other !== null) data.rowId = other.id;
    }
    return data;
  },
});

export const oraclePeers = collection({
  title: f.text().localized(), ownerId: f.integer().optional(),
}, { sync: "content/oracle-peers/*.json", access: {
  read: (ctx) => ctx.user?.role === "admin" ? true : { ownerId: ctx.user?.id ?? -1 },
  create: "editor", update: "editor", delete: "admin",
} });

export const oracleParents = collection({ title: f.text() },
  { access: { read: "anyone", create: "editor", update: "editor", delete: "editor", purge: "editor" } });

export const oracleKids = collection({
  title: f.text(), parentId: f.ref(oracleParents).optional().onDelete("cascade"),
  // A many-ref between two post-backed kinds: links in SpacePress's join table, a post_object (multiple) in the editor.
  mentors: f.ref(oracleParents).many().optional().reverse("mentees"),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });
// A taxonomy (docs/decisions/2026-11-11-authoring-surface.md, rulings 25-34): terms in core's term
// tables, a `oracleTopics` field on oracleKids, a term URL and its terms in core's sitemap; the app
// has `locales`, so it is one vocabulary for every locale and stays out of Polylang.
export const oracleTopics = taxonomy({ color: f.text().optional() },
  { hierarchical: true, on: [oracleKids], translations: false });

export const oracleGrand = collection({
  title: f.text(), childId: f.ref(oracleKids).optional().onDelete("restrict"),
}, { access: { read: "admin", create: "admin", update: "admin", delete: "admin" } });

export const oracleDefault = collection({
  title: f.text(),
  code: f.text().max(191).unique().default("reserved").access({ read: "admin" }).optional(),
  touched: f.text().max(191).unique().onUpdate(() => "reserved-update").access({ read: "admin" }).optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "admin" } });

export const nullParents = collection({ title: f.text() },
  { access: { read: "anyone", create: "editor", update: "editor", delete: "editor", purge: "editor" } });

export const nullChildren = collection({
  title: f.text(), parentId: f.ref(nullParents).optional(),
  code: f.text().max(191).unique().onUpdate(() => "null-reserved").access({ read: "admin" }).optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const hookParents = collection({ title: f.text() },
  { access: { read: "anyone", create: "editor", update: "editor", delete: "editor", purge: "editor" } });

export const hookChildren = collection({
  title: f.text(), parentId: f.ref(hookParents).optional(),
  code: f.text().max(191).unique().access({ read: "admin" }).optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } }).on({
  async beforeUpdate({ patch }) { patch.code = "hook-reserved"; return patch; },
});

export const secretParents = collection({
  title: f.text(), secret: f.integer().unique().access({ read: "admin" }).optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const secretLinks = collection({
  title: f.text(), secret: f.integer().optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const refDefaults = collection({
  title: f.text(), targetId: f.ref(oracleRows).default(444444444).optional().onDelete("restrict"),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "admin" } });

export const defaultOnly = collection({
  title: f.text(), code: f.text().max(191).unique().default("hidden-default").access({ read: "admin" }).optional(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "admin" } });

export const derivedRefs = collection({
  title: f.text(),
  badgeId: f.integer().min(100).default(async () => {
    const row = await db.system.oracleRows.get({ title: "Generated source" });
    return row?.badge ?? null;
  }).optional(),
}, { sync: "content/derived-refs/*.json", access: {
  read: "anyone", update: "editor", delete: "admin",
  create: (ctx) => ctx.user?.role === "editor" && (ctx.data?.badgeId ?? 100) >= 100,
} }).on({
  async beforeCreate({ data, db }) {
    if (data.title === "Hook reference") {
      const row = await db.oracleRows.get({ title: "Generated source" });
      data.badgeId = row?.badge ?? null;
    }
    return data;
  },
});

export const deepRoots = collection({ title: f.text() },
  { access: { read: "anyone", create: "editor", update: "editor", delete: "editor", purge: "editor" } });

export const deepNodes = collection({
  title: f.text(), rootId: f.ref(deepRoots).optional().onDelete("cascade"),
  parentId: f.ref(() => deepNodes).optional().onDelete("cascade"),
}, { access: { read: "admin", create: "admin", update: "admin", delete: "admin" } });

export const roundTrips = collection({
  title: f.text(), ownerId: f.integer().optional(), slug: f.slug({ source: "title" }).optional(),
  secretCode: f.text().max(191).unique().access({ read: "admin", update: "editor" }).optional(),
}, { sync: "content/round-trips/*.json", access: {
  read: (ctx) => ctx.user?.role === "admin" ? true : { ownerId: ctx.user?.id ?? -1 },
  create: "admin", update: "editor", delete: "admin",
} });

export const jotQuery = query({ access: "anyone" }, async ({ db }, { tag }: { tag: string }) => {
  const where = { title: { like: `${tag}%` } };
  const rows = await db.jottings.list({ where, orderBy: { title: "asc" }, columns: { title: true, status: true } });
  const page1 = await db.jottings.paginate({ where, orderBy: { title: "asc" }, limit: 2 });
  const page2 = page1.cursor === null ? null : await db.jottings.paginate({ where, orderBy: { title: "asc" }, limit: 2, cursor: page1.cursor });
  const head = rows[0];
  const first = head === undefined ? null : await db.jottings.get({ title: head.title });
  const byId = first === null ? null : await db.jottings.get(first.id);
  return {
    titles: rows.map((r) => r.title),
    statuses: rows.map((r) => r.status),
    pages: [page1.rows.map((r) => r.title), page2 === null ? null : page2.rows.map((r) => r.title), page2 === null ? null : page2.cursor],
    total: await db.jottings.count({ where }),
    searched: await db.jottings.count({ where, search: "needle" }),
    get: byId === null ? null : byId.title,
    trusted: (await db.system.jottings.list({ where, columns: { title: true } })).length,
    trustedCount: await db.system.jottings.count({ where }),
  };
});

export const jotWrite = mutation({ access: "anyone" }, async ({ db }, { tag, step }: { tag: string; step: string }) => {
  if (step === "create") return (await db.jottings.create({ title: `${tag} written`, note: "first" })).title;
  const row = await db.system.jottings.get({ title: `${tag} written` });
  if (row === null) return "missing";
  if (step === "update") return (await db.jottings.update(row.id, { note: "second" })).note ?? "none";
  if (step === "delete") return (await db.jottings.delete(row.id)).title;
  return "unknown step";
});

export const vaultPeek = query({ access: "anyone" }, async ({ db }, { title, system }: { title: string; system?: number }) => {
  if (system !== undefined && !Number.isInteger(system)) throw new HttpError(422, "invalid_input", "system must be an integer", "/system");
  if (system !== 1) return (await db.vault.get({ title }))?.title ?? null;
  const trusted = await db.system.vault.get({ title });
  return { system: trusted === null ? null : trusted.title, count: await db.system.vault.count({ where: { title } }) };
});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
