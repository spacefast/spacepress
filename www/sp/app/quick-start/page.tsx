import { Link } from "spacepress/app";
import { Cmd, Sandbox } from "../../components/Code";
import { PageActions } from "../../components/PageActions";
import { scaffoldCommand, starterMutation } from "../../data/scaffold";

export const metadata = {
  title: "Quick Start",
  description: "Start a local WordPress site, change a form handler in TypeScript and inspect the PHP that SpacePress generates.",
};

export default function QuickStartPage() {
  return (
    <>
      <section className="sp-page-banner">
        <div className="sp-container-narrow">
          <div className="sp-article-head">
            <h1>Quick Start</h1>
            <PageActions mdPath="/md/quick-start.md" title="SpacePress Quick Start" />
          </div>
          <p>Run a notes site locally and change how its form responds. You need <Link href="/docs/getting-started/installation">Node.js 22 or later and npm</Link>.</p>
        </div>
      </section>
      <div className="sp-container-narrow sp-steps">
        <section className="sp-step">
          <div className="sp-step-head">
            <span className="sp-step-num">1</span>
            <h2>Start WordPress</h2>
          </div>
          <Cmd command={scaffoldCommand + "\ncd my-app\nnpm run dev"} />
          <p>Stay online for the first run while WordPress Studio sets up PHP and WordPress. Open the <strong>Website</strong> URL in your terminal, enter your name and select <strong>Say hello</strong>.</p>
        </section>
        <section className="sp-step">
          <div className="sp-step-head">
            <span className="sp-step-num">2</span>
            <h2>Change the greeting</h2>
          </div>
          <p>The form in <code>sp/app/page.tsx</code> calls <code>greet</code> on the server. Replace <code>Hello</code> with <code>Welcome</code> below to see the generated PHP change.</p>
          <Sandbox eager title="Greeting" defaultTab="functions.php" presets={[
            { label: "Greeting", file: "sp/server.ts", code: starterMutation },
          ]} />
          <p>Make the same edit in your local <code>sp/server.ts</code>. Save, wait for the rebuild and submit the form again.</p>
        </section>
        <section className="sp-step">
          <div className="sp-step-head">
            <span className="sp-step-num">3</span>
            <h2>Check your changes</h2>
          </div>
          <p>In another terminal, run the checker and TypeScript from <code>my-app</code>. The second command also builds the WordPress plugins in <code>sp/dist/wp-content/plugins/</code>.</p>
          <Cmd command="npm run check && npm run typecheck" />
          <p>Next, <Link href="/handbook#data-modeling">add a table</Link> or <Link href="/docs/integrations/markdown-sync">sync your notes with WordPress</Link>. Run <code>npm run stop</code> when you finish.</p>
        </section>
      </div>
    </>
  );
}
