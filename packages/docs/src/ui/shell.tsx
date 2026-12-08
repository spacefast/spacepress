import { Link, type ReactNode } from "spacepress/app";
import { Icon } from "./Icon";
import { DocsEnhancements } from "./Enhance";
import { DocsSearch } from "./Search";
import { ThemeToggle } from "./theme";

export interface HeaderLink {
  label: string;
  href: string;
}

export function DocsShell({
  title,
  mark,
  links = [],
  github,
  search,
  footer,
  children,
}: {
  title: string;
  mark?: string;
  links?: HeaderLink[];
  github?: string;
  search?: unknown;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="sd-shell">
      <header className="sd-header">
        <div className="sd-header-inner">
          <Link href="/" className="sd-brand">
            <span className="sd-brand-mark" aria-hidden="true">{mark ?? title.slice(0, 1)}</span>
            <span className="sd-brand-text">{title}</span>
          </Link>
          {links.length > 0 && (
            <nav className="sd-header-nav" aria-label="Main">
              {links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          <div className="sd-header-actions">
            {Array.isArray(search) && <DocsSearch entries={search} />}
            {github && (
              <a className="sd-icon-button" href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Icon name="github" size={16} />
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main-content">{children}</main>
      {footer && (
        <footer className="sd-footer">
          <div className="sd-footer-inner">{footer}</div>
        </footer>
      )}
      <DocsEnhancements />
    </div>
  );
}
