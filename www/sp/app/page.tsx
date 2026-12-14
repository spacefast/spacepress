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

export const prerender = true;

export const metadata = {
  title: "Build WordPress apps in TypeScript",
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
        <h1 id="launch-title">Build on WordPress<br />with TypeScript.</h1>
        <p className="launch-intro">
          SpacePress turns TypeScript and React into WordPress plugins for full-stack apps, content sites and online stores.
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
        <p>SpacePress packages your PHP plugins, minifies browser scripts and creates smaller WebP variants of eligible images. <Link href="/docs/operations/deploy-self-hosted">Deploy to your own WordPress host →</Link></p>
      </section>

      <section className="reactions story-inner" aria-labelledby="reactions-title">
        <h2 id="reactions-title">Early reactions</h2>
        <div className="reactions-grid">
          <figure>
            <blockquote>“This is wildddddd”</blockquote>
            <figcaption>
              <img src="https://1.gravatar.com/avatar/1dbea249f39ebe090ce44bf103c993dd29d56dda5b94f70525222d7a728cc7bb?s=160" alt="" width={44} height={44} loading="lazy" decoding="async" />
              <div>
                <a href="https://gravatar.com/srubenstein">Seth Rubenstein</a>
                <a href="https://x.com/SethRubenstein">@SethRubenstein</a>
                <span>Head of Engineering, Pew Research Center</span>
              </div>
            </figcaption>
          </figure>
          <figure>
            <blockquote>“duuuude no f**king way [..] This is so exciting.”</blockquote>
            <figcaption>
              <img src="https://1.gravatar.com/avatar/629816b02cf290becaead8afbfb01622c182c0059ce2497ffe33685757d715f6?s=160" alt="" width={44} height={44} loading="lazy" decoding="async" />
              <div>
                <a href="https://gravatar.com/jameswlepage576d19b1f7">James LePage</a>
                <a href="https://x.com/jameswlepage">@jameswlepage</a>
                <span>Co-founder, Parisi Labs · ex-Head of AI, Automattic</span>
              </div>
            </figcaption>
          </figure>
        </div>
        <a className="prompt-return" href="#prompt">Back to your prompt ↑</a>
      </section>
    </div>
  );
}
