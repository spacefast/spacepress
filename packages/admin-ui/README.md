# SpacePress Admin

Import the home from `@spacepress/admin-ui` in a React host. Pass only the destinations available to the viewer. WordPress checks permission again when opening and saving a record.

```tsx
import { SpacePressAdmin } from "@spacepress/admin-ui";
import "@spacepress/admin-ui/styles.css";
import "@spacepress/admin-ui/home.css";

<SpacePressAdmin
  items={homeItems}
  actions={createActions}
  href={(to) => router.history.createHref(router.buildLocation({ to }).href)}
  onNavigate={(to) => router.navigate({ to })}
/>
```

Each item has a `label`, a mount-relative `path`, and a `section` of `content`, `recent`, `design`, `manage`, or `collections`. Pass authorized `actions` as label and path pairs, for example `[{ label: "New Event", path: "/collections/events/-/new" }]`. One action opens directly, several appear under Create, and an empty array hides the control. Use `labels` to localize the section headings, create control and empty state. The host resolves links for keyboard navigation, new tabs and server rendering. Omit `onNavigate` for regular links.

The WordPress build compiles the home layout, sections, and links to a PHP template. WordPress supplies authorized items and escapes titles and site URLs at request time. The interactive router takes over on boot. Collection lists, document forms and globals use `AdminClientProvider` with a host transport. Gutenberg and plugin screens run in WordPress.

The WordPress Design System controls inherit Spacefast colors and typography. On a host wrapper, set `--sp-admin-primary`, `--sp-admin-primary-foreground`, `--sp-admin-font`, `--sp-admin-radius`, `--sp-admin-width` and `--sp-admin-padding`. Put overrides on the document root when they should apply to portaled popups too. Use `data-theme="light"` or `data-theme="dark"` to override the system color scheme.
