import { Link, type ReactNode } from "spacepress/app";
import { Code } from "./Code";
import { EventDemo } from "./EventDemo";
import { ApiDemo, PublishingDemo, ScheduleDemo, StoreDemo } from "./FeatureDemos";
import peaks from "../art/peaks.png";
import valley from "../art/valley.png";
import saturn from "../art/saturn.png";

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

function Feature({ name, title, description, file, code, href, link, children, initial = false }: {
  name: string;
  title: string;
  description: string;
  file: string;
  code: string;
  href: `/play?${string}`;
  link: string;
  children: ReactNode;
  initial?: boolean;
}) {
  return (
    <>
      <label className="feature-option">
        <input type="radio" name="platform-feature" value={name} checked={initial} />
        {name}
      </label>
      <article className="feature-panel">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
          <>{children}</>
        </div>
        <div>
          <Code file={file} lang={file.endsWith(".tsx") ? "tsx" : "ts"} code={code} />
          <Link href={href}>{link}</Link>
        </div>
      </article>
    </>
  );
}

export function PlatformTour() {
  return (
    <section className="platform-tour" id="features">
      <h2>Inside a SpacePress app</h2>
      <p>The starter gives Codex, Claude Code or Cursor a project guide, skills and access to the compiler. Try the features your agent can build for a stargazing club.</p>
      <fieldset className="feature-picker">
        <legend className="sp-sr-only">Choose a platform feature</legend>
        <Feature initial name="React components" title="Reserve a spot under the stars"
          description="Try the RSVP button. SpacePress renders the page in PHP and compiles React state to the WordPress Interactivity API, so this component works without loading React in the browser."
          code={rsvp} file="sp/components/RSVP.tsx" href="/play?example=website&file=sp%2Fcomponents%2FEventDemo.tsx" link="Open this component in Playground">
          <EventDemo sky={valley} mountains={peaks} />
        </Feature>
        <Feature name="Publishing &amp; access" title="Give editors a private workspace"
          description="Publish a guide in WordPress or sync it from Markdown. Switch roles in this preview to see how access rules filter entire drafts and individual fields."
          code={publishing} file="sp/guides.ts" href="/play?example=full-site" link="Explore the editorial site in Playground">
          <PublishingDemo />
        </Feature>
        <Feature name="WooCommerce" title="Sell prints from the club shop"
          description="Define products in TypeScript and let WooCommerce handle inventory, orders and checkout. Adjust the quantity in this sample cart to see the subtotal."
          code={store} file="sp/shop.ts" href="/play?example=drive-store" link="Explore the store in Playground">
          <StoreDemo planet={saturn} />
        </Feature>
        <Feature name="Background jobs" title="Open registration at sunset"
          description="Queue a change for later with WordPress Action Scheduler. Pick a delay to preview when the job is due. Failed jobs can retry automatically."
          code={schedule} file="sp/server.ts" href="/play?example=todo&file=sp%2Fserver.ts" link="Explore scheduled tasks in Playground">
          <ScheduleDemo />
        </Feature>
        <Feature name="REST APIs" title="Read blog posts from any app"
          description="Expose WordPress posts through a REST API. SpacePress generates an OpenAPI specification and a typed client. Try a real request to this site."
          code={posts} file="sp/schema.ts" href="/play?example=website&file=sp%2Fschema.ts" link="Explore this site’s schema in Playground">
          <ApiDemo />
        </Feature>
      </fieldset>
    </section>
  );
}
