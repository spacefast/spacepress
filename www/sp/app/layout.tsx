import { GitHubLink } from "../components/GitHubLink";
import { SiteSearch } from "../components/SiteSearch";
import { MobileNav } from "../components/MobileNav";
import { Link, type LayoutProps } from "spacepress/app";
import "./site.css";
import "./home.css";

export const template = "blank";

export const metadata = {
  title: { default: "SpacePress — The easiest way to build on WordPress", template: "%s · SpacePress" },
  description: "Write TypeScript schemas, queries and mutations, background jobs, and React TSX pages. SpacePress compiles them with Rust into native PHP, SQL migrations, OpenAPI, and WordPress plugins — zero Node.js in production.",
  scripts: ["/site.js"],
  // Strichpunkt Sans and JetBrains Mono, the two faces site.css names (a stylesheet can't @import).
  links: [
    { rel: "preconnect", href: "https://fonts-api.wp.com" },
    { rel: "preconnect", href: "https://fonts.wp.com" },
    { rel: "stylesheet", href: "https://fonts-api.wp.com/css2?family=JetBrains+Mono:wght@400;500&family=Strichpunkt+Sans:wght@400..900&display=optional" },
    { rel: "ai-catalog", type: "application/ai-catalog+json", href: "/.well-known/ai-catalog.json" },
  ],
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <div className="sp-shell">
      <a href="#main-content" className="sp-skip-link">Skip to content</a>
      <header className="sp-header">
        <div className="sp-container sp-header-inner">
          <Link href="/" className="sp-brand">
            <svg className="space-mark" viewBox="0 0 15 13" width="32" height="28" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M3 0h1v1H3zm8 0h1v1h-1zM4 1h1v1H4zm6 0h1v1h-1zM5 2h5v1h2v1h1v2h2v4h-2V8h-1v3h-2V9H5v2H3V8H2v2H0V6h2V4h1V3h2zM4 5v2h2V5zm5 0v2h2V5zM1 11h2v1H1zm11 0h2v1h-2z" />
            </svg>
            SpacePress
          </Link>

          <nav className="sp-nav" aria-label="Primary">
            <a className="sp-feature-link" href="#features">Features</a>
            <a className="sp-feature-link" href="#checker">Checker</a>
            <Link href="/quick-start">Quick Start</Link>
            <Link href="/handbook">Handbook</Link>
            <Link href="/examples">Examples</Link>
            <Link href="/docs">Reference</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/play">Playground</Link>
          </nav>

          <div className="sp-nav-actions">
            <SiteSearch />
            <GitHubLink />
            <Link href="/quick-start" className="sp-btn sp-btn-primary sp-btn-sm sp-hide-sm">
              Quick Start
            </Link>
            <MobileNav>
              <a className="sp-feature-link" href="#features">Features</a>
              <a className="sp-feature-link" href="#checker">Checker</a>
              <Link href="/quick-start">Quick Start</Link>
              <Link href="/handbook">Handbook</Link>
              <Link href="/examples">Examples</Link>
              <Link href="/docs">Reference</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/changelog">Changelog</Link>
              <Link href="/play">Playground</Link>
              <a href="https://github.com/spacefast/spacepress/discussions" target="_blank" rel="noopener noreferrer">
                Discussions ↗
              </a>
              <a href="https://github.com/spacefast/spacepress" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </MobileNav>
          </div>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="sp-footer">
        <div className="sp-container">
          <div className="sp-footer-grid">
            <div>
              <Link href="/" className="sp-brand">SpacePress</Link>
              <p style={{ marginTop: "12px", maxWidth: "320px" }}>
                A WordPress toolkit for full-stack apps, content sites and online stores.
              </p>
            </div>

            <div>
              <h4>Learn</h4>
              <ul>
                <li><Link href="/quick-start">Quick Start</Link></li>
                <li><Link href="/handbook">Handbook</Link></li>
                <li><Link href="/docs">Reference</Link></li>
                <li><Link href="/examples">Examples</Link></li>
              </ul>
            </div>

            <div>
              <h4>Explore</h4>
              <ul>
                <li><Link href="/play">Browser Playground</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><a href="/start.md">start.md (Agent Playbook)</a></li>
                <li><a href="/rules.md">rules.md (Compiler Rules)</a></li>
                <li><a href="/llms.txt">llms.txt</a></li>
                <li><a href="/llms-full.txt">llms-full.txt</a></li>
                <li><a href="/api/examples.json">Examples JSON API</a></li>
                <li><a href="/third-party-licenses.txt">Third-Party Licenses</a></li>
              </ul>
            </div>

            <div>
              <h4>Project</h4>
              <ul>
                <li><Link href="/changelog">Changelog</Link></li>
                <li><a href="https://github.com/spacefast/spacepress" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
                <li><a href="https://github.com/spacefast/spacepress/discussions" target="_blank" rel="noopener noreferrer">GitHub Discussions</a></li>
                <li><a href="https://github.com/spacefast/spacepress/issues" target="_blank" rel="noopener noreferrer">Issues &amp; Roadmap</a></li>
              </ul>
            </div>
          </div>

          <div className="sp-footer-bottom">
            <span>
              Proudly powered by <Link href="/">SpacePress</Link> on{" "}
              <a href="https://wordpress.org" target="_blank" rel="noopener noreferrer">WordPress</a>.
            </span>
            <span>Compiler MIT · WordPress runtime GPL-2.0-or-later.</span>
          </div>
        </div>

        <div className="sp-poetry-banner" aria-label="Code is Poetry (Now Type-Checked)">
          <span className="sp-poetry-main">CODE IS POETRY</span>
          <span className="sp-poetry-sub">(NOW TYPE-CHECKED)</span>
        </div>
      </footer>
    </div>
  );
}
