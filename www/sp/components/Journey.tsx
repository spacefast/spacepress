import { Link } from "spacepress/app";
import { CopyButton } from "./CopyButton";
import { EventCard } from "./EventCard";
import { eventCardSource, rsvpButtonSource, mutationSource } from "../data/sources";
import { scaffoldCommand } from "../data/scaffold";
import { ApiDemo, PublishingDemo, ScheduleDemo, StoreDemo } from "./FeatureDemos";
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
    read: (ctx) =>
      staff.includes(ctx.user?.role ?? "")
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

const schedule = `import { job, mutation, table, f }
  from "spacepress";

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
  label: "Posts",
  sync: "content/posts/*.md",
  comments: { moderation: "first-time", threaded: 2 },
});`;

const request = `const response = await fetch(
  "/wp-json/spacepress/v1/posts?limit=3",
  { credentials: "omit" }
);
const { data } = await response.json();
const posts = data.map(({ title, slug }) =>
  ({ title, slug })
);`;

const commands = scaffoldCommand + "\ncd my-app\nnpx spacepress check\nnpm run dev";

const features = [
  {
    id: "publishing", label: "CMS", art: dome,
    title: "Choose who sees each field.",
    copy: "Sync Markdown with WordPress. Switch roles, then change the read rule for deskNotes to “anyone”.",
    file: "sp/guides.ts", code: publishing, href: "/play?example=full-site", link: "Explore the editorial site",
  },
  {
    id: "commerce", label: "Store", art: shop,
    title: "Run a store with WooCommerce.",
    copy: "Define products and orders in TypeScript. WooCommerce handles inventory and checkout. Try changing the currency to EUR.",
    file: "sp/shop.ts", code: store, href: "/play?example=drive-store", link: "Explore the store",
  },
  {
    id: "jobs", label: "Jobs", art: pad,
    title: "Schedule work for later.",
    copy: "Set a delay and a retry limit in TypeScript. Edit the delay or retry count to see what WordPress queues.",
    file: "sp/server.ts", code: schedule, href: "/play?example=todo&file=sp%2Fserver.ts", link: "Explore background jobs",
  },
  {
    id: "api", label: "API", art: satellite,
    title: "One schema. A typed client and a REST API.",
    copy: "SpacePress generates an OpenAPI spec from your schema. Edit the request limit to fetch more posts from this site.",
    file: "sp/schema.ts", code: posts, href: "/play?example=website&file=sp%2Fschema.ts", link: "Explore this site’s schema",
  },
] as const;

const componentFiles = [
  { id: "form", label: "Form", folder: "components/", path: "EventCard.tsx", code: eventCardSource },
  { id: "client", label: "Client action", folder: "components/", path: "RsvpButton.tsx", code: rsvpButtonSource },
  { id: "mutation", label: "Mutation", folder: "", path: "rsvp.ts", code: mutationSource },
] as const;

function LiveFile({ file, code }: { file: string; code: string }) {
  return (
    <div className="sp-code-copy">
      <div className="live-toolbar">
        <span>{file}</span>
        <button type="button" className="live-edit">Edit</button>
        <button type="button" className="live-reset" hidden>Reset</button>
        <button type="button" className="live-copy" aria-label={`Copy ${file}`}>Copy</button>
      </div>
      <sp-code file={file}>{code}</sp-code>
    </div>
  );
}

function ComponentExample() {
  return (
    <fieldset className="component-example">
      <legend className="sp-sr-only">RSVP source files</legend>
      <div className="component-switch">
        {componentFiles.map((file) => (
          <label key={file.id}>
            <input type="radio" name="component" value={file.id} checked={file.id === "form"} />
            {file.label}
          </label>
        ))}
      </div>
      <sp-live className="feature-panel">
        <div className="feature-source">
          {componentFiles.map((file) => (
            <div key={file.id} data-source={file.id}>
              <LiveFile file={file.path} code={file.code} />
            </div>
          ))}
        </div>
        <div className="demo-surface event-demo">
          <EventCard />
        </div>
      </sp-live>
      <div className="journey-links">
        {componentFiles.map((file) => (
          <span key={file.id} data-source={file.id}>
            <Link href={`/play?example=website&file=sp/${file.folder}${file.path}`}>Open {file.label.toLowerCase()} in Playground →</Link>
          </span>
        ))}
      </div>
    </fieldset>
  );
}

function Terminal() {
  return (
    <figure className="cli-terminal">
      <figcaption>Terminal <span>Local setup example</span></figcaption>
      <CopyButton text={commands} label="Copy" description="Copy Terminal" variant="code" />
      <pre>{commands.split("\n").map((command) => (
        <span key={command}><b>$ </b>{command}{"\n"}</span>
      ))}</pre>
      <pre className="cli-output">Website:   <span>http://localhost:8787/</span>{"\n"}WordPress: <span>http://localhost:8787/wp-admin/</span>{"\n\n"}Sources changed; rebuilding…{"\n"}<b>Updated.</b></pre>
    </figure>
  );
}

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
        <a href="#react">React</a>
        {features.map((feature) => (
          <a key={feature.id} href={"#" + feature.id}>{feature.label}</a>
        ))}
        <a href="#wapuu">Studio</a>
      </nav>
      <article className="journey-chapter" id="react">
        <div className="journey-intro">
          <div className="journey-copy">
            <h3>Write React.<br />Zero client JS by default.</h3>
            <p>The form posts to a SpacePress mutation without JavaScript. Add <code>"use client"</code> to the button to update the seat count without reloading.</p>
          </div>
          <div className="journey-scene"><img src={camp} alt="" /></div>
        </div>
        <ComponentExample />
      </article>
      {features.map((feature) => (
        <article className="journey-chapter" id={feature.id} key={feature.id}>
          <div className="journey-intro">
            <div className="journey-copy">
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </div>
            <div className="journey-scene">
              <img src={feature.art} alt="" />
              {feature.id === "jobs" ? <img className="journey-rocket" src={rocket} alt="" /> : null}
            </div>
          </div>
          <sp-live className="feature-panel">
            <div className="feature-source">
              <LiveFile file={feature.file} code={feature.code} />
              {feature.id === "api" ? <LiveFile file="client.js" code={request} /> : null}
            </div>
            {feature.id === "publishing" ? <PublishingDemo /> : null}
            {feature.id === "commerce" ? <StoreDemo planet={saturn} /> : null}
            {feature.id === "jobs" ? <ScheduleDemo /> : null}
            {feature.id === "api" ? <ApiDemo /> : null}
          </sp-live>
          <div className="journey-links"><Link href={feature.href}>{feature.link} in Playground →</Link></div>
        </article>
      ))}
      <article className="journey-chapter" id="wapuu">
        <div className="journey-copy" id="cli">
          <h3>Run WordPress locally with Studio.</h3>
          <p>Start with Node.js 22 or later. The CLI sets up <code>AGENTS.md</code>, skills and a local MCP configuration for your coding agent.</p>
          <Terminal />
          <p><code>npm run dev</code> starts <a href="https://wordpress.studio/">WordPress Studio</a>, installs plugins and applies migrations. Save an edit to rebuild.</p>
        </div>
        <div className="journey-scene">
          <img src={wapuu} alt="Wapuu in a SpacePress astronaut suit hugging the WordPress globe" />
        </div>
      </article>
    </sp-journey>
  );
}
