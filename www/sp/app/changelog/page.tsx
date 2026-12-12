import { Link } from "spacepress/app";
import { PageActions } from "../../components/PageActions";

export const metadata = {
  title: "Changelog",
  description: "Changes to the SpacePress compiler, CLI and WordPress runtime.",
};

export default function ChangelogPage() {
  return (
    <div className="sp-container-narrow">
      <section className="sp-page-banner">
        <div className="sp-article-head">
          <h1>Changelog</h1>
          <PageActions mdPath="/md/changelog.md" title="SpacePress Changelog" />
        </div>
      </section>
      <div className="sp-changelog">
        <article className="sp-release-entry" id="v1-0-1">
          <header className="sp-release-head"><h2>1.0.1</h2></header>
          <ul className="sp-release-list">
            <li><code>spacepress check</code> now type-checks apps without a <code>tsconfig.json</code>.</li>
            <li>Set <code>dir: "."</code> in <code>defineConfig</code> to put application files in the <Link href="/docs/getting-started/project-structure">project root</Link>.</li>
            <li>Render public downloads with the <Link href="/docs/core/pages-and-islands"><code>FileList</code> component</Link>.</li>
          </ul>
          <a href="https://github.com/spacefast/spacepress/compare/v1.0.0...v1.0.1">All changes since 1.0.0 ↗</a>
        </article>
        <article className="sp-release-entry" id="v1-0-0">
          <header className="sp-release-head">
            <h2>1.0.0</h2>
            <p>Use <Link href="/docs/core/schema-and-storage"><code>f</code> for field builders</Link>. In <Link href="/docs/core/actions-jobs-routes">queries and mutations</Link>, the handler receives context first and input second.</p>
          </header>
          <a href="https://github.com/spacefast/spacepress/releases">Release history on GitHub ↗</a>
        </article>
      </div>
    </div>
  );
}
