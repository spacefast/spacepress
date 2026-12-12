import { Link } from "spacepress/app";
import { Code } from "./Code";
import { CodeDialog } from "./CodeDialog";
import { scaffoldCommand } from "../data/scaffold";
import { EventDemo } from "./EventDemo";
import { ApiDemo, PublishingDemo, ScheduleDemo, StoreDemo } from "./FeatureDemos";
import peaks from "../art/peaks.png";
import valley from "../art/valley.png";
import saturn from "../art/saturn.png";
import stars from "../art/night-stars.png";
import mountains from "../art/night-range.png";
import trees from "../art/night-pines.png";
import camp from "../art/night-camp.png";
import dome from "../art/night-dome.png";
import shop from "../art/night-store.png";
import pad from "../art/night-pad.png";
import rocket from "../art/night-rocket.png";
import satellite from "../art/night-orbiter.png";
import earth from "../art/night-earth.png";
import moon from "../art/moon.png";
import wapuu from "../art/spacepress-wapuu.webp";

const rsvp = `"use client";

import { useState } from "react";

export function RSVP() {
  const [going, setGoing] = useState(false);

  return (
    <button onClick={() => setGoing(!going)}>
      {going ? "Cancel RSVP" : "RSVP"}
    </button>
  );
}`;

const publishing = `import { collection, f } from "spacepress";

const staff = ["editor", "admin"];

export const guides = collection({
  title: f.text(),
  content: f.richText(),
  deskNotes: f.text()
    .access({ read: "editor" }).optional(),
}, {
  sync: "content/guides/*.md",
  access: {
    read: (ctx) => staff.includes(ctx.user?.role ?? "")
      ? true : { status: "published" },
    create: "editor",
    update: "editor",
  },
});`;

const store = `import { store, product, order }
  from "spacepress/commerce";

export const shop = store({
  country: "US",
  currency: "USD",
  payments: ["cod"],
});

export const prints = product({
  sync: "content/prints/*.md",
  inventory: true,
  reviews: true,
});

export const orders = order();`;

const schedule = `import { job, mutation, table, f } from "spacepress";

export const events = table({
  open: f.boolean().default(false),
}, { access: { update: "admin" } });

type Event = { id: number };
type Schedule = { id: number; minutes: number };

export const open = job({ retries: 3 },
  async ({ db }, { id }: Event) => {
    await db.events.update(id, { open: true });
  }
);

export const schedule = mutation({ access: "admin" },
  async (_, { id, minutes }: Schedule) => {
    await open.enqueue({ id }, { delay: minutes * 60 });
    return { queued: true };
  }
);`;

const posts = `import { extend } from "spacepress";

export const posts = extend("posts", {
  sync: "content/posts/*.md",
  comments: {
    moderation: "first-time",
    threaded: 2,
  },
});

// Fetch from a browser on the same site
// GET /wp-json/spacepress/v1/posts?limit=3`;

const features = [
  {
    id: "react", label: "React", art: camp,
    name: "React components",
    title: "Write React. Send less JavaScript.",
    copy: "This RSVP button uses React state. SpacePress renders the seat count in PHP and handles clicks with the WordPress Interactivity API. Your browser skips the React runtime.",
    file: "sp/components/RSVP.tsx", code: rsvp,
    href: "/play?example=website&file=sp%2Fcomponents%2FEventDemo.tsx",
  },
  {
    id: "publishing", label: "CMS", art: dome,
    name: "Content and permissions",
    title: "Keep drafts and editor notes private.",
    copy: "Write guides in WordPress or sync Markdown from Git. Set access rules on a whole collection or a single field. Switch to Editor to see what visitors can’t read.",
    file: "sp/guides.ts", code: publishing, href: "/play?example=full-site",
  },
  {
    id: "commerce", label: "Store", art: shop,
    name: "WooCommerce",
    title: "Give your site a checkout.",
    copy: "Define products in TypeScript and sync the catalog from Markdown. WooCommerce handles stock, checkout and orders in the same WordPress dashboard. Try the sample cart.",
    file: "sp/shop.ts", code: store, href: "/play?example=drive-store",
  },
  {
    id: "jobs", label: "Jobs", art: pad,
    name: "Background jobs",
    title: "Open bookings while you’re away.",
    copy: "Queue a TypeScript function to run later. WordPress Action Scheduler keeps the job after the request ends. Set a retry limit and preview when registration opens.",
    file: "sp/server.ts", code: schedule, href: "/play?example=todo&file=sp%2Fserver.ts",
  },
  {
    id: "api", label: "API", art: satellite,
    name: "Typed APIs",
    title: "Use the same data in another app.",
    copy: "SpacePress generates REST endpoints, a typed client and an OpenAPI spec from your schema. Fetch this site’s public posts to see the titles and slugs your app could use.",
    file: "sp/schema.ts", code: posts, href: "/play?example=website&file=sp%2Fschema.ts",
  },
] as const;

export function Journey() {
  return (
    <sp-journey id="story" role="region" aria-labelledby="journey-title">
      <h2 className="sp-sr-only" id="journey-title">SpacePress features</h2>
      <div className="journey-backdrop" aria-hidden="true">
        <div className="journey-sky">
          <img className="journey-stars" src={stars} alt="" />
          <img className="journey-moon" src={moon} alt="" />
          <img className="journey-earth" src={earth} alt="" />
          <img className="journey-range" src={mountains} alt="" />
          <img className="journey-trees" src={trees} alt="" />
        </div>
      </div>
      <nav className="journey-route" id="features" aria-label="Feature chapters">
        {features.map((feature) => (
          <a key={feature.id} href={"#" + feature.id}>{feature.label}</a>
        ))}
        <a href="#wapuu">Studio</a>
      </nav>
      {features.map((feature) => (
        <article className="journey-chapter" id={feature.id} key={feature.id}>
          <div className="journey-copy">
            <span>{feature.name}</span>
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
            {feature.id === "react" ? <EventDemo sky={valley} mountains={peaks} /> : null}
            {feature.id === "publishing" ? <PublishingDemo /> : null}
            {feature.id === "commerce" ? <StoreDemo planet={saturn} /> : null}
            {feature.id === "jobs" ? <ScheduleDemo /> : null}
            {feature.id === "api" ? <ApiDemo /> : null}
            <div className="journey-links">
              <CodeDialog name={feature.name}>
                <Code file={feature.file} lang={feature.file.endsWith(".tsx") ? "tsx" : "ts"} code={feature.code} />
              </CodeDialog>
              <Link href={feature.href}>Open in Playground →</Link>
            </div>
          </div>
          <div className="journey-scene">
            <img src={feature.art} alt="" />
            {feature.id === "jobs" ? <img className="journey-rocket" src={rocket} alt="" /> : null}
          </div>
        </article>
      ))}
      <article className="journey-chapter" id="wapuu">
        <div className="journey-copy" id="cli">
          <span>SpacePress CLI + WordPress Studio</span>
          <h3>Run the whole app on your laptop.</h3>
          <p>With Node.js 22 or later, create a project with one command. The starter includes <code>AGENTS.md</code>, skills and a local MCP configuration so your agent can check its work with the SpacePress compiler.</p>
          <Code file="Terminal" lang="sh" code={scaffoldCommand + "\ncd my-app\nnpx spacepress check\nnpm run dev"} />
          <p><code>npm run dev</code> starts WordPress in <a href="https://wordpress.studio/">Studio</a>, installs the plugins, applies SQL migrations and prints your local URL.</p>
        </div>
        <div className="journey-scene">
          <img src={wapuu} alt="Wapuu in a SpacePress astronaut suit hugging the WordPress globe" />
        </div>
      </article>
    </sp-journey>
  );
}
