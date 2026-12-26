import { buttonProps } from "./components/buttonProps.js";
import { isPlainClick } from "./components/ui.js";
import { brush, chevronRight, grid, pages, pencil, plus, postList, settings } from "@wordpress/icons";
import { Button, Icon, Link, ButtonLink, Popover, Stack } from "@wordpress/ui";
import type { MouseEvent, ReactNode } from "react";

export const adminSections = {
  pages: "Space Pages",
  data: "Data",
  content: "Content",
  recent: "Recently Edited",
  design: "Design",
  manage: "Manage",
  collections: "Collections",
};

const sectionIcons: Record<string, typeof postList> = { pages, data: grid, content: postList, recent: pencil, design: brush, manage: settings, collections: grid };

export type AdminAction = { label: string; path: string };
export type AdminHomeLabels = Partial<typeof adminSections> & { create: string; empty: string };
export type AdminDestination = {
  section: keyof typeof adminSections;
  icon?: string;
  label: string;
  path: string;
};

type Navigation = {
  href: (path: string) => string;
  onNavigate?: (path: string) => void;
};

export type SpacePressAdminProps = Navigation & {
  items: readonly AdminDestination[];
  actions?: readonly AdminAction[];
  labels?: AdminHomeLabels;
  className?: string;
  nested?: boolean;
  title?: string;
};

function linkProps(path: string, { href, onNavigate }: Navigation) {
  return {
    href: href(path),
    onClick(event: MouseEvent<HTMLAnchorElement>) {
      if (!onNavigate || event.defaultPrevented || !isPlainClick(event)) return;
      event.preventDefault();
      onNavigate(path);
    },
  };
}

export function AdminItem({ item, ...navigation }: Navigation & { item: AdminAction }) {
  return (
    <li>
      <Link variant="unstyled" className="sp-home-link" {...linkProps(item.path, navigation)}>
        <span>{item.label}</span>
        <Icon icon={chevronRight} size={20} aria-hidden />
      </Link>
    </li>
  );
}

export function AdminSection({ section, title, children, nested }: { section: string; title: string; children: ReactNode; nested?: boolean }) {
  const Heading = nested ? "h3" : "h2";
  const icon = sectionIcons[section];
  return (
    <section className="sp-home-section" aria-label={title}>
      <Heading>{icon && <Icon icon={icon} size={22} aria-hidden />}{title}</Heading>
      <ul>{children}</ul>
    </section>
  );
}

export function AdminEmpty({ label = "There are no tools available for your account." }: { label?: string }) {
  return <p>{label}</p>;
}

export function AdminActions({ actions, label, ...navigation }: Navigation & { actions: readonly AdminAction[]; label: string }) {
  const first = actions[0];
  if (!first) return null;
  if (actions.length === 1) {
    return (
      <ButtonLink {...buttonProps("primary", "default", "sp-home-new")} {...linkProps(first.path, navigation)}>
        <Icon icon={plus} size={20} aria-hidden />
        {first.label}
      </ButtonLink>
    );
  }
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button {...buttonProps("primary", "default", "sp-home-new")} />}>
        <Icon icon={plus} size={20} aria-hidden />
        {label}
      </Popover.Trigger>
      <Popover.Popup className="sp-ui-root sp-home-actions" positioner={<Popover.Positioner align="end" />}>
        <Popover.Title className="sp-ui-sr-only">{label}</Popover.Title>
        <ul>{actions.map(item => <AdminItem key={item.path} item={item} {...navigation} />)}</ul>
      </Popover.Popup>
    </Popover.Root>
  );
}

export function AdminHomeLayout({
  className, children, nested, title = "SpacePress", actionSlot
}: Pick<SpacePressAdminProps, "className" | "nested" | "title"> & { children: ReactNode; actionSlot: ReactNode }) {
  const Heading = nested ? "h2" : "h1";
  return (
    <div className={["sp-ui-root", "sp-home", className].filter(Boolean).join(" ")}>
      <Stack direction="row" justify="space-between" align="center" className="sp-home-header">
        <Heading>{title}</Heading>
        {actionSlot}
      </Stack>
      <nav className="sp-home-sections" aria-label={title}>{children}</nav>
    </div>
  );
}

/** Host adapters supply authorized destinations and own history, including modified clicks. */
export function SpacePressAdmin({ items, ...props }: SpacePressAdminProps) {
  return (
    <AdminHomeLayout {...props} actionSlot={
      <AdminActions actions={props.actions ?? []} label={props.labels?.create ?? "Create"} href={props.href} onNavigate={props.onNavigate} />
    }>
      {Object.entries(adminSections).map(([section, fallback]) => {
        const links = items.filter((item) => item.section === section);
        const first = links[0];
        if (!first) return null;
        return (
          <AdminSection key={section} section={section} title={props.labels?.[first.section] ?? fallback} nested={props.nested}>
            {links.map((item) => (
              <AdminItem key={item.path} item={item} href={props.href} onNavigate={props.onNavigate} />
            ))}
          </AdminSection>
        );
      })}
      {!items.length && <AdminEmpty label={props.labels?.empty} />}
    </AdminHomeLayout>
  );
}
