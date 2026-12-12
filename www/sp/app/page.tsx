import { Link } from "spacepress/app";
import { Sandbox } from "../components/Code";
import { AgentPrompt } from "../components/AgentPrompt";
import { scaffoldCommand } from "../data/scaffold";
import { Journey } from "../components/Journey";
import peaks from "../art/peaks.png";
import smallPeaks from "../art/peaks-small.png";
import valley from "../art/valley.png";
import smallValley from "../art/valley-small.png";
import stars from "../art/stars.png";
import saturn from "../art/saturn.png";
import moon from "../art/moon.png";

export const metadata = {
  title: "The easiest way to build on WordPress",
  description: "Build full-stack apps, content sites and online stores on WordPress with the SpacePress toolkit. Start with one prompt and preview locally in WordPress Studio.",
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
      <section id="prompt" className="launchpad" aria-labelledby="launch-title">
        <h1 id="launch-title">The easiest way to<br />build on WordPress.</h1>
        <p className="launch-intro">
          SpacePress is one toolkit for full-stack apps, content sites and online stores. Start with one prompt for your AI agent.
        </p>
        <AgentPrompt command={scaffoldCommand} ideas={ideas} />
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
      </section>

      <Journey />

      <section className="try-check story-inner" id="checker">
        <h2>Catch mistakes as your agent writes.</h2>
        <p>Run <code>spacepress check</code> to find the file and line behind a broken query. Try “Missing field” to see the error, then “Lint warning” to let the linter fix the code.</p>
        <Sandbox defaultTab="migration.sql" presets={[
          { label: "Event query", code: eventQuery },
          { label: "No filter", code: eventQuery.replace("      where: { seats: 5 },\n", "") },
          { label: "Missing field", code: eventQuery.replace("seats: 5", "capacity: 5") },
          { label: "Lint warning", code: lintExample },
        ]} />
        <h3>See what the compiler builds</h3>
        <p>Filtering by <code>seats</code> adds a <code>seats_queried</code> index to the SQL migration. Switch to “No filter” and watch the index disappear.</p>
        <p>The build also packages your PHP plugins, minifies browser scripts and creates smaller WebP variants of eligible images.</p>
      </section>

      <section className="journey-end">
        <div className="story-inner">
          <h2>From blogs to full-stack apps.</h2>
          <p>WordPress started as a blogging tool in 2003. Pages turned it into a content management system, and WooCommerce brought online stores. SpacePress adds app development in TypeScript to the same open-source platform.</p>
          <p>Run it on a <Link href="/docs/operations/deploy-self-hosted">standard WordPress host</Link>. You keep the PHP, the database and the freedom to move.</p>
          <a href="#prompt">Back to your prompt ↑</a>
        </div>
        <img src={peaks} alt="" />
        <img src={valley} alt="" />
      </section>
    </div>
  );
}
