import { Link } from "spacepress/app";
import { Code, Sandbox } from "../components/Code";
import { AgentPrompt } from "../components/AgentPrompt";
import { PlatformTour } from "../components/PlatformTour";
import { scaffoldCommand } from "../data/scaffold";
import wapuu from "../art/spacepress-wapuu.webp";
import peaks from "../art/peaks.png";
import smallPeaks from "../art/peaks-small.png";
import valley from "../art/valley.png";
import smallValley from "../art/valley-small.png";
import stars from "../art/stars.png";
import saturn from "../art/saturn.png";
import moon from "../art/moon.png";

export const metadata = {
  title: "Build WordPress apps with one prompt",
  description: "SpacePress is an app platform for WordPress. Give your coding agent a prompt, build with TypeScript and React, and preview locally with WordPress Studio.",
};

const eventQuery = `import { defineConfig, f, table, query } from "spacepress";

export const events = table({
  title: f.text(),
  seats: f.integer().min(1),
}, { access: { read: "anyone" } });

export const smallEvents = query(
  { access: "anyone" },
  async ({ db }) => {
    return await db.events.list({
      where: { seats: 5 },
    });
  },
);

export default defineConfig({ name: "stargazing" });`;

// Construct the deliberate typo at runtime so check --fix won't rewrite the lint exercise.
const lintExample = eventQuery.replace("f.text()", 'f.text().default("Word' + 'press meetup")');

const ideas = [
  "Build a stargazing app where people can find local events, reserve a spot and get a reminder before sunset.",
  "Build a recipe box where my family can save recipes, plan meals and share a shopping list.",
  "Build a client portal where photographers can share private galleries and clients can pick their favorites.",
  "Build a bookstore with staff picks, WooCommerce checkout and a calendar of author readings.",
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="launchpad" aria-labelledby="launch-title">
        <div className="launch-sky" aria-hidden="true">
          <img className="sky-stars" src={stars} alt="" />
          <img className="sky-saturn" src={saturn} alt="" />
          <img className="sky-moon" src={moon} alt="" />
          <picture>
            <source media="(max-width: 700px)" srcSet={smallPeaks} />
            <img className="sky-peaks" src={peaks} alt="" />
          </picture>
          <picture>
            <source media="(max-width: 700px)" srcSet={smallValley} />
            <img className="sky-valley" src={valley} alt="" />
          </picture>
        </div>
        <h1 id="launch-title">Build WordPress apps<br />with one prompt.</h1>
        <p className="launch-intro">
          SpacePress is an app platform that turns your AI agent’s TypeScript and React into native WordPress plugins.
        </p>
        <AgentPrompt command={scaffoldCommand} ideas={ideas} />
      </section>

      <section className="cli-start" id="cli">
        <div className="story-inner">
          <div>
            <h2>Start with the CLI</h2>
            <p>With Node.js 22 or later, run the same commands as your agent. Create a project, check it and start a local site with <a href="https://wordpress.studio/">WordPress Studio</a>.</p>
          </div>
          <Code file="Terminal" lang="sh" code={scaffoldCommand + "\ncd my-app\nnpx spacepress check\nnpm run dev"} />
        </div>
      </section>

      <section className="build-story">
        <div className="story-inner">
          <PlatformTour />
          <div className="try-check">
            <h2>Try the checker</h2>
            <p><code>spacepress check</code> points your agent to the file and line behind a type error or invalid query. Switch to “Missing field” to see a diagnostic, or “Lint warning” to try an automatic fix.</p>
            <Sandbox defaultTab="migration.sql" presets={[
              { label: "Event query", code: eventQuery },
              { label: "Missing field", code: eventQuery.replace("seats: 5", "capacity: 5") },
              { label: "Lint warning", code: lintExample },
            ]} />
            <p>After the checks pass, SpacePress builds WordPress plugins and SQL migrations, minifies browser scripts and creates smaller WebP images when they save bytes. Run <code>npm run dev</code> to preview the result in <a href="https://wordpress.studio/">WordPress Studio</a>.</p>
          </div>
        </div>
      </section>

      <section className="lineage" id="wapuu">
        <div className="story-inner">
          <div className="lineage-intro">
            <div>
              <h2>From blogs to apps</h2>
              <p>WordPress is open-source software for publishing on the web. A SpacePress app can use the same editor, accounts and plugins as the rest of your site.</p>
            </div>
            <div className="wapuu">
              <img src={stars} alt="" />
              <img src={wapuu} width="768" height="768" loading="lazy"
                alt="Wapuu in a SpacePress astronaut suit hugging the WordPress globe" />
            </div>
          </div>
          <ol>
            <li>
              <h3>Blogs</h3>
              <p>WordPress began in 2003 as a way to publish posts and talk to readers in the comments.</p>
            </li>
            <li>
              <h3>Content management</h3>
              <p>Pages, media and editorial roles made it a full content management system (CMS) for teams.</p>
            </li>
            <li>
              <h3>Ecommerce</h3>
              <p>WooCommerce brought products, checkout and orders into the same WordPress dashboard.</p>
            </li>
            <li>
              <h3>Apps</h3>
              <p>SpacePress adds an app platform. Your agent can build custom data models, permissions and interactive screens alongside your content and store.</p>
            </li>
          </ol>
          <p className="lineage-end">The result runs on a <Link href="/docs/operations/deploy-self-hosted">standard WordPress host</Link>. You keep the PHP, the database and the freedom to move.</p>
        </div>
      </section>
    </div>
  );
}
