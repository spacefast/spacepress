import { collection, f, global, job, mutation, table } from "spacepress";
import { HttpError } from "spacepress/server";

export const site = global({
  brandName: f.text().default("Enterprise Atlas"),
  tagline: f.text().default("Declarative cloud platform for high-throughput teams."),
  supportEmail: f.email().default("support@atlas.example"),
  statusBanner: f.text().default("All 14 global regions operational"),
  footerNote: f.text().default("Compiled with SpacePress — zero-bloat PHP + Atomic Nginx static delivery."),
}, {
  label: "Site Settings",
  access: { read: "anyone", update: "admin" },
});

export const navigation = global({
  ctaLabel: f.text().default("Launch Workspace"),
  ctaHref: f.text().default("/portal"),
  announcementText: f.text().default("Atlas 4.2 introduces sub-millisecond edge caching and shadow index tables."),
  showAnnouncement: f.boolean().default(true),
}, {
  label: "Navigation",
  access: { read: "anyone", update: "editor" },
});

export const pricing = global({
  starterMonthly: f.integer().default(49),
  proMonthly: f.integer().default(199),
  enterpriseLabel: f.text().default("Custom SLA"),
  currency: f.text().default("USD"),
}, {
  label: "Pricing",
  access: { read: "anyone", update: "admin" },
});

export const authors = collection({
  name: f.text().min(1).max(120),
  slug: f.slug({ source: "name" }).unique(),
  role: f.text().max(120).default("Staff Engineer"),
  team: f.text().max(80).default("Platform"),
  bio: f.text({ multiline: true }).max(600).optional(),
  verified: f.boolean().default(true),
}, {
  label: "Authors",
  title: "name",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const topics = collection({
  name: f.text().min(1).max(80),
  slug: f.slug({ source: "name" }).unique(),
  description: f.text({ multiline: true }).max(320).optional(),
  accent: f.text().default("#2563eb"),
  sortOrder: f.integer().default(0),
}, {
  label: "Topics",
  title: "name",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const articles = collection({
  title: f.text().min(1).max(160),
  slug: f.slug({ source: "title" }).unique(),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
  author: f.ref(authors).optional(),
  topic: f.ref(topics).optional(),
  readingMinutes: f.integer().default(5),
  featured: f.boolean().default(false),
  internalNotes: f.text({ multiline: true }).max(400).access({ read: "editor", create: "editor", update: "editor" }).optional(),
  updatedAt: f.timestamp().defaultNow().onUpdate(() => new Date()),
}, {
  label: "Articles",
  title: "title",
  content: "body",
  access: { read: "anyone", create: "author", update: "editor", delete: "admin" },
});

export const docs = collection({
  title: f.text().min(1).max(160),
  slug: f.slug({ source: "title" }).unique(),
  section: f.select(["getting-started", "compiler", "runtime", "caching", "nginx", "security"]).default("getting-started"),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
  sortOrder: f.integer().default(0),
  apiVersion: f.text().default("v4"),
}, {
  label: "Docs",
  title: "title",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const changelogs = collection({
  version: f.text().min(1).max(40),
  title: f.text().min(1).max(160),
  slug: f.slug({ source: "version" }).unique(),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
  releaseDate: f.text().default("2026-12-01"),
  breaking: f.boolean().default(false),
}, {
  label: "Changelogs",
  title: "title",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const vendors = collection({
  name: f.text().min(1).max(120),
  slug: f.slug({ source: "name" }).unique(),
  tier: f.select(["verified", "premier", "community"]).default("verified"),
  website: f.url().optional(),
  bio: f.text({ multiline: true }).max(500).optional(),
}, {
  label: "Vendors",
  title: "name",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const products = collection({
  name: f.text().min(1).max(140),
  slug: f.slug({ source: "name" }).unique(),
  tagline: f.text().max(240).optional(),
  body: f.richText().optional(),
  vendor: f.ref(vendors).optional(),
  topic: f.ref(topics).optional(),
  priceCents: f.integer().default(0),
  downloads: f.integer().default(0),
  ratingTenths: f.integer().default(48),
  featured: f.boolean().default(false),
}, {
  label: "Marketplace Products",
  title: "name",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const caseStudies = collection({
  company: f.text().min(1).max(120),
  slug: f.slug({ source: "company" }).unique(),
  industry: f.text().max(80).default("SaaS"),
  headlineMetric: f.text().max(120).default("94% lower PHP CPU"),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
  featured: f.boolean().default(false),
}, {
  label: "Case Studies",
  title: "company",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const events = collection({
  title: f.text().min(1).max(140),
  slug: f.slug({ source: "title" }).unique(),
  location: f.text().max(120).default("Global Livestream"),
  startsOn: f.text().default("2027-01-15"),
  capacity: f.integer().default(500),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
}, {
  label: "Events",
  title: "title",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const guides = collection({
  title: f.text().min(1).max(160),
  slug: f.slug({ source: "title" }).unique(),
  difficulty: f.select(["beginner", "intermediate", "advanced"]).default("intermediate"),
  durationMinutes: f.integer().default(15),
  summary: f.text({ multiline: true }).max(320).optional(),
  body: f.richText().optional(),
}, {
  label: "Guides",
  title: "title",
  content: "body",
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const announcements = table({
  title: f.text().min(1).max(160),
  severity: f.select(["info", "maintenance", "resolved"]).default("info"),
  active: f.boolean().default(true),
  linkUrl: f.text().max(240).optional(),
  sortOrder: f.integer().default(0),
}, {
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
});

export const metrics = table({
  metricKey: f.text().min(1).max(80).unique(),
  label: f.text().min(1).max(120),
  valueText: f.text().min(1).max(60),
  delta: f.text().max(40).default("+0%"),
  groupName: f.text().max(60).default("platform"),
  sortOrder: f.integer().default(0),
}, {
  access: { read: "anyone", create: "admin", update: "admin", delete: "admin" },
});

export const tickets = table({
  subject: f.text().min(3).max(160),
  status: f.select(["open", "pending", "resolved"]).default("open"),
  priority: f.select(["low", "normal", "high", "urgent"]).default("normal"),
  ownerId: f.integer(),
  notes: f.text({ multiline: true }).max(2000).optional(),
}, {
  access: {
    read: (ctx) => ctx.user ? (ctx.user.role === "admin" || ctx.user.role === "editor" ? true : { ownerId: ctx.user.id }) : false,
    create: "authenticated",
    update: "editor",
    delete: "admin",
  },
});

export const subscribers = table({
  email: f.email().max(191).unique(),
  planInterest: f.select(["starter", "pro", "enterprise"]).default("pro"),
}, {
  access: { read: "admin", create: "anyone", update: "admin", delete: "admin" },
});

export const digestJob = job({ retries: 2 }, async ({ db }, { groupName }: { groupName: string }) => {
  await db.metrics.count({ where: { groupName } });
});

export const subscribe = mutation({
  access: "anyone",
  rateLimit: "20/min",
}, async ({ db }, input: { email: string; planInterest: "starter" | "pro" | "enterprise" }) => {
  const existing = await db.system.subscribers.get({ email: input.email });
  if (existing) return { subscribed: true, already: true };
  await db.system.subscribers.create({ email: input.email, planInterest: input.planInterest });
  return { subscribed: true, already: false };
});

export const submitTicket = mutation({
  access: "authenticated",
}, async ({ db, user }, input: { subject: string; priority: "low" | "normal" | "high" | "urgent"; notes?: string }) => {
  if (!user) throw new HttpError(401, "unauthenticated", "Sign in to open a ticket.");
  const row = await db.tickets.create({
    subject: input.subject,
    priority: input.priority,
    notes: input.notes,
    ownerId: user.id,
  });
  return { id: row.id, status: row.status };
});
