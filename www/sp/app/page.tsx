import { Link } from "spacepress/app";
import { Code, Sandbox } from "../components/Code";
import { AgentPrompt } from "../components/AgentPrompt";
import { EventDemo } from "../components/EventDemo";
import { scaffoldCommand } from "../data/scaffold";
import wapuu from "../art/wapuu.svg";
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
          <div className="story-copy">
            <h2>After you paste the prompt</h2>
            <p>Give your idea to Codex, Claude Code or Cursor. The SpacePress starter gives your agent a project guide, skills and access to the compiler. Here’s what it can build for a stargazing club.</p>
            <details open>
              <summary>Fast React components</summary>
              <p>Try the RSVP button. SpacePress renders the event in PHP and compiles the button’s React state to the WordPress Interactivity API. The page can respond without loading React in the browser.</p>
            </details>
            <details>
              <summary>Lint and type checks</summary>
              <p><code>spacepress check</code> catches type errors and queries that use missing fields. Your agent gets the file and line to fix. The linter can correct WordPress capitalization with <code>--fix</code>.</p>
            </details>
            <details>
              <summary>Build and post-processing</summary>
              <p>SpacePress compiles the event data and sign-up logic into WordPress plugins and SQL migrations. It minifies browser scripts and makes smaller WebP versions of large imported photos when they save bytes.</p>
            </details>
            <details>
              <summary>Preview in WordPress Studio</summary>
              <p>Your agent runs <code>npm run dev</code>. <a href="https://wordpress.studio/">WordPress Studio</a> starts a local WordPress site with SQLite. Open the local URL, try booking a spot and ask your agent to change what you see.</p>
            </details>
          </div>
          <div className="react-example">
            <Code file="sp/components/RSVP.tsx" lang="tsx" code={rsvp} />
            <EventDemo sky={valley} mountains={peaks} />
          </div>
          <div className="try-check">
            <h2>Try the checker</h2>
            <p>This query finds events with five seats. Switch to “Missing field” to see what your agent gets back when it invents a column. Try “Lint warning” to apply an automatic fix.</p>
            <Sandbox defaultTab="migration.sql" presets={[
              { label: "Event query", code: eventQuery },
              { label: "Missing field", code: eventQuery.replace("seats: 5", "capacity: 5") },
              { label: "Lint warning", code: lintExample },
            ]} />
          </div>
        </div>
      </section>

      <section className="lineage">
        <div className="story-inner">
          <img className="wapuu" src={wapuu} alt="Wapuu hugging the WordPress logo" />
          <h2>From blogs to apps</h2>
          <p>WordPress is open-source software for publishing on the web. A SpacePress app can use the same editor, accounts and plugins as the rest of your site.</p>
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
