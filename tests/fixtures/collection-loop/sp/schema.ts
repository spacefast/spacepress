import { collection, extend, taxonomy, f } from "spacepress";

export const tags = taxonomy({});
// Editors only: a team shows on no visitor's page, in no feed, and has no feed of its own.
export const teams = taxonomy({}, { access: { read: "editor" } });
// Nested, at its terms' whole path: a term named `feed` is a page like any other.
export const areas = taxonomy({}, { hierarchical: true });

export const changes = collection(
  {
    title: f.text(),
    slug: f.slug({ source: "title" }).optional(),
    // The day it shipped: the feed's date, and the page's first sort key.
    date: f.date(),
    position: f.integer().default(0),
    description: f.text({ multiline: true }).optional(),
    // Editors only: never in a visitor's loop, nor in the feed.
    internal: f.text().optional().access({ read: "editor" }),
    body: f.richText().optional().access({ read: "editor" }),
    embargoed: f.boolean().default(false),
    tags: f.terms(tags),
    teams: f.terms(teams),
    areas: f.terms(areas),
  },
  {
    title: "title",
    content: "body",
    feed: { date: "date", description: "description", size: 3 },
    // A rule of the app's own decides everything a visitor reads, drafts included.
    access: { read: (ctx) => (ctx.user ? true : { embargoed: false, status: "published" }), create: "editor", update: "editor", delete: "editor" },
  },
);

// A role for a read rule: WordPress's own draft visibility applies.
export const notes = collection(
  { title: f.text(), slug: f.slug({ source: "title" }).optional(), change: f.ref(changes), gallery: f.media().many().optional() },
  { title: "title", feed: false, access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } },
);

// A public item whose permalink includes a field only editors can read.
export const reports = collection(
  { title: f.text(), slug: f.slug({ source: "title" }).optional().access({ read: "editor" }) },
  { title: "title", access: { read: "anyone", create: "editor" } },
);

// WordPress's own posts: their feed moves below their permalink, `/blog/feed/`.
export const posts = extend("posts", { feed: { size: 2 } });
