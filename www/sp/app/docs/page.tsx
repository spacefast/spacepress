import { Link, type PageProps } from "spacepress/app";

export const metadata = {
  title: "Reference",
  description: "Find SpacePress APIs and working examples for WordPress pages, data, permissions, integrations and deployment.",
};

export default async function DocsIndexPage({ db }: PageProps) {
  const tree = await db.docs.nav();

  return (
    <div className="sp-container">
      <section className="sp-page-banner">
        <h1>SpacePress Reference</h1>
        <p>New to SpacePress? <Link href="/quick-start">Run a local site</Link> or <Link href="/handbook">try the examples in the handbook</Link>.</p>
      </section>
      <nav className="sp-doc-directory" aria-label="Reference">
        {tree.map((section) => (
          <section key={section.id}>
            <h2><Link href={section.href}>{section.title}</Link></h2>
            <ul>
              {section.children.map((child) => (
                <li key={child.id}><Link href={child.href}>{child.title}</Link></li>
              ))}
            </ul>
          </section>
        ))}
        {tree.length === 0 && <p>Browse the <a href="/docs-index.txt">Markdown index</a> while the reference is unavailable.</p>}
      </nav>
    </div>
  );
}
