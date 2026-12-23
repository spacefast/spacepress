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

The WordPress build compiles the home layout, sections, and links to a PHP template. WordPress supplies authorized items and escapes titles and site URLs at request time. The interactive router takes over on boot. Collection lists and document forms use `AdminClientProvider` with a host transport. Gutenberg and plugin screens run in WordPress.

Use `buttonProps` for shared actions. Place the `wp-ui` cascade layer after the host reset and before component and utility layers. The shared stylesheet maps Spacefast roles to WordPress Design System controls on `.sp-ui-root`, including popup roots and nested theme providers. WordPress also applies the mapping to the standalone admin document. The Gutenberg canvas keeps its own styles.

Set overrides on the document root so menus and dialogs rendered in portals also inherit them. A local wrapper limits the change to its descendants. Each color reads the `--sp-admin-` override first, then the matching host role (for example `--primary`), then its standalone light or dark default. Use `data-theme="light"` or `data-theme="dark"` on the host to override the system color scheme.

```css
:root {
  --sp-admin-primary: #124578;
  --sp-admin-primary-foreground: white;
  --sp-admin-button-radius: 8px;
  --sp-admin-button-height: 40px;
}
```

The `--sp-admin-` prefix accepts these roles.

| Purpose | Suffixes |
| --- | --- |
| Surfaces and text | `background`, `foreground`, `muted`, `muted-hover`, `muted-foreground`, `card`, `popover` |
| Fields and focus | `field`, `border`, `input`, `ring` |
| Actions | `primary`, `primary-foreground`, `destructive`, `destructive-foreground`, `destructive-text`, `destructive-soft` |
| Typography and sizing | `font`, `radius`, `control-height`, `button-height`, `button-compact-height`, `button-radius` |
| Home layout | `width`, `padding` |
| Page layout | `page-gutter` |

Set `--sp-admin-page-gutter` to the inset of the host's own pages, so headers, toolbars, tables and forms start on the same edge. It applies at every width. Without it the gutter is 24px, or 16px in a container up to 480px wide.

Set the client's `publicUrl` to the published origin to request a local `viewPath` with individual post reads and saves. The runtime verifies the viewer and the page that owns the saved record. The editor omits View for drafts and older responses without a path. A host can provide `renderViewLink` to open that destination with its own account context. WordPress's native transport already supplies the published permalink.
