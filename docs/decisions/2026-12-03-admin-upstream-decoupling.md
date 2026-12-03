# ADR: Decoupling SpacePress Admin from Untracked Upstream Snapshots and Remaining WordPress 7.1+ API Gaps

- **Date:** 2026-12-03
- **Status:** Accepted (Phase 6B)

## Context

`runtime/admin/` originated from a GPL-2.0-or-later snapshot of Automattic's CIAB Admin / `next-admin` workspace that had no tracked Git revision (`"upstreamCommit": null`). That origin left four ongoing maintenance and operational liabilities:

1. **Untracked pre-release canary pins:** `runtime/admin/apps/pnpm-workspace.yaml` pinned every `@wordpress/*` dependency to `-next.v.202608281122.0` pre-release builds alongside 42 unused catalog entries.
2. **Dead snapshot bloat:** `runtime/admin/upstream-metadata/` retained 297 unused files (1.8 MB of `adapter-originals/` and snapshot config/test files) solely to satisfy a 9,865-line (648 KB) `runtime/admin/upstream-inventory.json` hash manifest, which `build.rs` also embedded into the compiler binary and shipped inside `spacepress-admin.zip`.
3. **Live-request `.htaccess` mutation:** `runtime/admin/spacepress-admin.php` registered a `non_wp_rules` `.htaccess` entry, regex-patched `mod_rewrite_rules` to strip `[QSA,L]`, and called `flush_rewrite_rules( true )` on `wp_loaded` during ordinary web requests — incompatible with nginx hosts (Pressable/Spacefast), read-only containers, and concurrent traffic.
4. **Private WordPress API coupling:** The admin workspace unlocks private symbols across six `@wordpress/*` packages via `@spacepress-admin/private-apis`.

## Decisions Implemented Now

1. **Pinned published stable `@wordpress/*` releases (zero prerelease pins):** Replaced all `-next.v.202608281122.0` pins in `runtime/admin/apps/pnpm-workspace.yaml` and `pnpm-lock.yaml` with the published stable Gutenberg `v23.9.0` (`2026-08-26` npm publish) packages (`@wordpress/core-data@7.54.0`, `@wordpress/components@40.0.0`, `@wordpress/dataviews@18.1.0`, `@wordpress/route@0.20.0`, `@wordpress/theme@2.0.0`, `@wordpress/ui@0.21.0`, `@wordpress/admin-ui@2.9.0`, `@wordpress/fields@0.46.0`) and pruned unused catalog entries.
2. **Eliminated dead snapshot bloat and `"upstreamCommit": null`:** Deleted `runtime/admin/upstream-metadata/` (297 files / 1.8 MB), excluded `upstream-inventory.json` from `build.rs` so metadata is never bundled into the compiler binary or `spacepress-admin.zip`, and replaced `runtime/admin/upstream-inventory.json` with a compact `format: 2` dependency provenance manifest verified by `tests/wp/admin/upstream-drift.test.mjs` (enforcing exact workspace/lockfile SHA-256 digests, `keyPins` parity with `pnpm-workspace.yaml`, zero prerelease `@wordpress/*` versions, and absence of `upstream-metadata/`).
3. **Removed live-request `.htaccess` flushing and `mod_rewrite_rules` regex-patching:** `runtime/admin/spacepress-admin.php` now registers `/wp-admin/new/*` as a standard WordPress rewrite rule (`index.php?sp_admin_route=$matches[1]`), flushes rewrite rules in the database only (`flush_rewrite_rules( false )`) on activation/deactivation/deploy initialization, and handles `/wp-admin/new/*` identically across nginx (Pressable/Spacefast) and Apache via `do_parse_request` (redirecting anonymous requests to `wp_login_url()` and signed-in requests to `admin.php?page=spacepress-admin&p=<route>` so route query parameters such as `?page=2` never collide with `admin.php`'s `page` query parameter). Removed `Runtime::write_htaccess()`.
4. **Trimmed low-risk `@wordpress/private-apis` usage:** Replaced `unlock( componentsPrivateApis ).kebabCase` in `font-library-modal` with the public `@wordpress/kebab-case` package and removed unused `@wordpress/private-apis` direct dependencies from `admin-toolkit` and `core-data-next`.

## Remaining WordPress 7.1+ Core API Gaps (Blocking Full Shell / `private-apis` Removal)

WordPress 7.1.4 ships script modules including `@wordpress/boot` and `@wordpress/route` (bundled from Gutenberg `8daba429` / `*.51.0` packages), and exposes public packages `@wordpress/dataviews`, `@wordpress/components`, `@wordpress/element`, `@wordpress/api-fetch`, `@wordpress/i18n`, and `@wordpress/icons`. However, removing `@spacepress-admin/boot` and `@spacepress-admin/private-apis` entirely still requires public replacements for **60 non-test source files** spanning six `@wordpress/*` packages:

| Package | Non-test files | Private symbols still unlocked | Gap in WordPress 7.1+ public APIs |
| --- | ---: | --- | --- |
| `@wordpress/route` | 16 | `Outlet`, `RouterProvider`, `createBrowserHistory`, `createLazyRoute`, `createLink`, `createRootRoute`, `createRoute`, `createRouter`, `parseHref`, `useCanGoBack`, `useLoaderData`, `useMatches`, `useRouter`, `useRouterState` | `@wordpress/route` exposes only minimal public hooks (`Link`, `useNavigate`, `useParams`, `useSearch`); router construction, loaders, and route-tree primitives remain behind `privateApis`. |
| `@wordpress/components` | 14 | `Badge`, `Menu`, `Tabs` | `@wordpress/ui@0.21.0` already exports `Badge`, `Menu`, and `Tabs` publicly, but they are not drop-in replacements: migrating the 14 call sites requires adapting from `@wordpress/components`'s Ariakit-based props (`Badge` `intent` `'default'\|'info'\|'success'\|'warning'\|'error'` + `icon`; `<Menu>` / `<Menu.Popover>` / `<Menu.Item render=...>`; `<Tabs>` / `<Tabs.TabList>` / `tabId`) to `@wordpress/ui`'s Base UI compound APIs (`Badge` `intent` `'high'\|'medium'\|'low'\|'stable'\|'informational'\|'draft'\|'none'`; `Menu.Root`/`Trigger`/`Portal`/`Positioner`/`Popup`/`Item`/`LinkItem`; `Tabs.Root`/`List`/`Tab`/`Panel` with `value`). |
| `@wordpress/block-editor` | 14 | `ExperimentalBlockEditorProvider`, `PrivateListView`, `getGlobalStylesChanges`, `useSettingsForBlockElement`, and Global Styles panels (`AdvancedPanel`, `BackgroundPanel`, `BorderPanel`, `ColorPanel`, `DimensionsPanel`, `FiltersPanel`, `ImageSettingsPanel`, `TypographyPanel` and their `useHas*` hooks) | Global Styles editing panels, `PrivateListView`, and `ExperimentalBlockEditorProvider` have no public equivalents in WP 7.1. |
| `@wordpress/editor` | 8 | `BackButton`, `ComplementaryArea`, `Editor`, `FullscreenMode`, `InterfaceSkeleton`, `PinnedItems`, `PostCardPanel`, `PreferencesModal`, `interfaceStore`, `usePostActions`, `usePostFields` | Standalone lazy editor embedding and post DataViews fields/actions remain private in `@wordpress/editor`. |
| `@wordpress/core-data` (and store) | 7 (+5 store unlocks) | `useEntityRecordsWithPermissions`, `getTemplateId`, `getHomePage`, `editMediaEntity`, `registerPostTypeSchema` | Permission-aware DataViews queries and media/template helpers are private actions/selectors on `core` store. |
| `@wordpress/theme` | 2 | `useThemeProviderStyles` | Runtime CSS custom property extraction for iframe/agent surfaces is private in `@wordpress/theme`. |

## Path to Complete Removal

Full retirement of the forked shell and `@spacepress-admin/private-apis` should proceed in three incremental phases as WordPress core stabilizes its admin script-module contract (WP 7.2+):

1. **Shell & routing (`@wordpress/boot` + `@wordpress/route`):** Adopt core's `@wordpress/boot` script module directly once core exposes public route registration, embed-mode chrome control, and sub-path mount configuration without unlocking `@wordpress/route`.
2. **Design primitives (`@wordpress/ui`):** Migrate the 14 call sites off unlocked `@wordpress/components` `Badge`, `Menu`, and `Tabs` onto the public `@wordpress/ui` `Badge`, `Menu`, and `Tabs` compound APIs (already exported by `@wordpress/ui@0.21.0`).
3. **Global Styles & embedded editor:** Delegate `/design/styles`, `/design/navigation`, and `/attachment` routes either to core's own admin routes or to public editor/media-editor entry points once `@wordpress/editor` and `@wordpress/block-editor` expose them publicly, dropping the custom routes from `runtime/admin/apps/routes/`.
