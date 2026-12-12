import { brush, chevronRight, grid, pencil, plus, postList, settings } from "@wordpress/icons";
import { Icon, Link, LinkButton, Stack } from "@wordpress/ui";
import type { MouseEvent, ReactNode } from "react";

export const adminSections = {
  content: "Content",
  recent: "Recently Edited",
  design: "Design",
  manage: "Manage",
  collections: "Collections",
};

const sectionIcons = { Content: postList, "Recently Edited": pencil, Design: brush, Manage: settings, Collections: grid };
export type AdminDestination = {
  section: keyof typeof adminSections;
  label: string;
  path: string;
};

type Navigation = {
  href: (path: string) => string;
  onNavigate?: (path: string) => void;
};

export type SpacePressAdminProps = Navigation & {
  items: readonly AdminDestination[];
  canCreatePost?: boolean;
  newPostPath?: string;
  className?: string;
  nested?: boolean;
  title?: string;
};

function linkProps(path: string, { href, onNavigate }: Navigation) {
  return {
    href: href(path),
    onClick(event: MouseEvent<HTMLAnchorElement>) {
      if (!onNavigate || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate(path);
    },
  };
}

export function AdminItem({ item, ...navigation }: Navigation & { item: AdminDestination }) {
  return (
    <li>
      <Link variant="unstyled" className="sp-home-link" {...linkProps(item.path, navigation)}>
        <span>{item.label}</span>
        <Icon icon={chevronRight} size={20} aria-hidden />
      </Link>
    </li>
  );
}

export function AdminSection({ title, children, nested }: { title: string; children: ReactNode; nested?: boolean }) {
  const Heading = nested ? "h3" : "h2";
  const icon = Object.entries(sectionIcons).find(([label]) => label === title)?.[1];
  return (
    <section className="sp-home-section" aria-label={title}>
      <Heading>{icon && <Icon icon={icon} size={22} aria-hidden />}{title}</Heading>
      <ul>{children}</ul>
    </section>
  );
}

export function AdminEmpty() {
  return <p>There are no tools available for your account.</p>;
}

export function AdminHomeLayout({
  canCreatePost, newPostPath = "/types/post/new", className, children, nested, title = "SpacePress", ...navigation
}: Omit<SpacePressAdminProps, "items"> & { children: ReactNode }) {
  const Heading = nested ? "h2" : "h1";
  return (
    <div className={["sp-ui-root", "sp-home", className].filter(Boolean).join(" ")}>
      <Stack direction="row" justify="space-between" align="center" className="sp-home-header">
        <Heading>{title}</Heading>
        {canCreatePost && (
          <LinkButton variant="unstyled" className="sp-home-new" {...linkProps(newPostPath, navigation)}>
            <Icon icon={plus} size={20} aria-hidden />
            New Post
          </LinkButton>
        )}
      </Stack>
      <nav className="sp-home-sections" aria-label={title}>{children}</nav>
    </div>
  );
}

/** Host adapters supply authorized destinations and own history, including modified clicks. */
export function SpacePressAdmin({ items, ...props }: SpacePressAdminProps) {
  return (
    <AdminHomeLayout {...props}>
      {Object.entries(adminSections).map(([section, title]) => {
        const links = items.filter((item) => item.section === section);
        if (!links.length) return null;
        return (
          <AdminSection key={section} title={title} nested={props.nested}>
            {links.map((item) => (
              <AdminItem key={item.path} item={item} href={props.href} onNavigate={props.onNavigate} />
            ))}
          </AdminSection>
        );
      })}
      {!items.length && <AdminEmpty />}
    </AdminHomeLayout>
  );
}
