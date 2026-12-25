---
uid: zr_626d1bb925432e521de2
title: SpacePress Admin
description: Edit collections and pages, import HTML or React, manage users and try collaborative editing in Gutenberg.
order: 6
status: published
publishedAt: 2026-11-22T00:00:00.000Z
---

Open `/wp-admin/new/` after [starting local WordPress](/docs/getting-started/installation). In the starter, open **Notes** and edit a sample note. The public page at `/notes` shows the saved changes. Use [Markdown sync](/docs/integrations/markdown-sync) to bring edits back into Git.

## Content editing

SpacePress Admin uses the WordPress block editor, typed native REST fields, and SpacePress's existing authorization for native content collections. Taxonomy assignments use native REST taxonomy properties. Classic wp-admin continues to use Secure Custom Fields.

If a plugin hides a collection's taxonomy from core REST, SpacePress uses its own form and API to preserve the assignments.

## Create a page in WordPress

Open **Home** and choose **New Page**. If the site has several content types, open **Create** to find it. Add a title and blocks in Gutenberg. Your app layout surrounds the draft as you write. Publish to make the page available at its WordPress permalink.

On a new React app, **Pages** appears in the sidebar after you save your first page and reload Admin. It also appears for apps with `page.md` files. Home lists editable React pages under **Content**.

Pages created in Admin live in WordPress. `spacepress sync` writes edits back to an existing `page.md` or eligible `page.tsx` file. It does not generate a React component from a new WordPress page.

## Work with collection records

Open a collection in the sidebar. Use search and the status tabs when available. Choose a sortable column heading to change the order. Under **View options**, choose the number of items per page and the columns to show. **Reset view** restores the defaults where available.

Use **New** followed by the record type to create a record, or choose **Edit** from a row's actions. In the collection form:

- For an `f.slug()` field, enter lowercase letters and numbers separated by single hyphens. When the source is the title, choose **Use Title** to copy a suggestion. Changing the title leaves an existing slug alone.
- Check **Publishing** for status and publication date. For a saved WordPress post, **Author** shows the author's name when you can read it.
- Save, then choose **View** to open the public URL of a published record when one is available. Use this link to check the final slug, including any suffix WordPress added.

If you have delete permission, you can select several rows on the current page and choose **Delete** with the selection count. Check the selection before confirming. Each record is processed separately, so a failed deletion can leave other changes in place.

## Let contributors write for review

To let writers submit Guides without publishing them, enable contributions on the collection in `sp/schema.ts`.

```ts
import { collection, f } from "spacepress";

export const guides = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }).optional(),
  content: f.richText().optional(),
}, { contributors: true });
```

In Spacefast, open **Share**, enter the writer’s email and choose **Contributor**. The writer can view the live Space and submit changes to any collection with `contributors: true`. Manage or remove their role in Share.

On standalone WordPress, give a named Subscriber the `sp_contribute` capability to write for all collections that accept contributions. To limit a writer to Guides, give them only `sp_contribute_guides`. The suffix is the collection’s storage name. Use WordPress roles to group capabilities, including your own custom roles. For example, `wp cap add guide_writer sp_contribute_guides` grants access to an existing Guide Writer role. Other capabilities the account already holds still apply.

- **New guides.** Writers can save their own drafts and submit them for review. They can keep editing until an editor schedules or publishes the guide. API clients should send the reviewed `_rev` when publishing a draft.
- **Published guides.** Writers can suggest changes to the title and body of a readable, unprotected guide. With staged revisions enabled, each guide can have one open revision at a time. Other writers can’t open the suggestion. Its author can revise it until an editor edits or schedules it. The published guide stays unchanged during review.
- **Permissions.** This capability gives no access to other writers’ drafts, uploads, deletion, scheduling or publication. Editors can compare, accept or decline suggestions.

### Suggest a block edit from code

Use the writer’s identity for WordPress Abilities over REST or MCP. A trusted operator can test the same permissions with WP-CLI’s `--user` flag. Keep shell access and the privileged `wp spacepress staged` commands with administrators.

For an app named `handbook`, this example uses `jq` to read a published guide’s revision and suggest a replacement for its first block.

```bash
rev=$(wp --user=writer spacepress run handbook/guides-get --input='{"id":42}' | jq -er '.data._rev')
wp --user=writer spacepress run handbook/guides-stage-block \
  --input="$(jq -nc --arg rev "$rev" '{id:42,_rev:$rev,path:[0],block:"<!-- wp:paragraph --><p>Open Space settings.</p><!-- /wp:paragraph -->"}')"
```

For operators with Space write access, `sf run handbook/guides-stage-block --space example --input @edit.json` takes the same JSON object. The zero-based path counts named blocks, so `[1, 0]` selects the first child of the second block. For a follow-up edit, read `handbook/guides-staged-get` and use its `_rev`.

An editor reviews `handbook/guides-staged-compare` and sends its exact `_rev` with the guide ID to `handbook/guides-staged-promote`. Include `at` to schedule publication. If the guide changes after scheduling, publication stops for a fresh review. On `409 stale_revision`, read and compare again before retrying.

After a rollback, older versions cannot edit, schedule or publish a suggestion. An editor can still stage a separate change on the same guide. When you return to a compatible version, finish or discard that newer change first. The suggestion then reappears. If the older version missed a scheduled publication, review the suggestion again before rescheduling.

## Import an editable page

Already have a SpacePress `page.tsx`? [Edit its copy directly](#edit-a-react-page) without an import. Use the importer to turn an existing site into rearrangeable blocks.

Use Node.js 22 or later. Run the importer on trusted source. Choose a new directory for a complete site, or an unused route for an article in an existing project.

Download the blocks archive from the [GitHub release](https://github.com/spacefast/spacepress/releases) that matches your CLI. Use the archive from that release even if an older release has the same filename. Save it in the directory where you will run the importer, then install it locally.

```bash
npm install --save-dev ./spacepress-blocks-0.1.0.tgz
```

If the archive has a different version, substitute its filename. The commands below use the installed `spacepress-blocks` executable.

### Start a new project from HTML or React

Preview the blocks, editable fields and warnings for a static site, then create the project.

```bash
npx spacepress-blocks editable public/index.html --assets public --dry-run
npx spacepress-blocks editable public/index.html --assets public --out site
cd site
npm init -y
npm install --save-dev spacepress@latest
npx spacepress dev
```

Pass only a directory of public files to `--assets`. The importer turns each direct child of the single top-level `<main>` into a block. It uses the body when there is no such container. Navigation outside that main stays in the layout. Check styles and external scripts after import. Inline scripts and event handlers are omitted.

For React, start with a JSX or TSX file that exports a synchronous default page function with no parameters. Run these commands from the original project instead.

```bash
npx spacepress-blocks editable src/Report.tsx --dry-run
npx spacepress-blocks editable src/Report.tsx --out report
cd report
npm install --save-dev spacepress@latest
```

Install any additional packages named in the warnings, then run `npx spacepress dev`. Relative imports must be browser modules under the entry file's directory. The page stays together as a [React island](/docs/core/pages-and-islands#react-islands-with-npm-packages). Literal text, common image and link attributes and simple mapped lists can become editable props. Computed values, shared lists, hooks and handlers stay in code.

In either project, open the page, sign in and choose **Edit**. Save a change, then run [Markdown sync](/docs/integrations/markdown-sync#pull-page-edits) from the generated project to bring it back to `sp/app/page.md`. The original HTML or React source stays unchanged.

### Add an HTML article to an existing project

Preview the Markdown on standard output, then create a draft at a new route.

```bash
npx spacepress-blocks import article.html
mkdir -p sp/app/news
npx spacepress-blocks import article.html --out sp/app/news/page.md
npx spacepress dev
```

Open **Pages** in Admin and edit the draft. The document title or a leading plain heading supplies the title. Pass `--title "News"` to set it explicitly and keep the original headings. Check relative asset URLs at the new route. Move unsupported scripts and styles into the layout before retrying an import. The command refuses to overwrite an existing file.

## Edit the page you are viewing

In local development, sign in from the bar on the public page and choose **Edit**. On a Space, use **Edit** in the Space Bar. For supported records, Gutenberg opens at the visible top-level block. Choose **Back to page** after saving. **Revisions** lets you compare saved versions when the content type keeps them.

The canvas shows the compiled site layout and page styles where available. Navigation, footers and other layout elements provide context and stay outside the saved blocks. Layout scripts and navigation stay inactive. Turn off **Use page styles** in **Options → Appearance** to work without the surrounding design.

### Edit a React page

A React page stays in code until its file says `export const editable = true`. Add the line to each `page.tsx` and each component file whose text people may change.

Choose **Edit homepage** or the page path under **Content** on Home. In `spacepress dev`, you can also visit a fixed path such as `/studio/`, sign in as an editor and choose **Edit**. Text you can change has a dashed outline. Click it to edit it in place, or turn the outlines off with **Mark editable text** in **Options → Appearance**. Click a link to change its text and address in one place, or to search for the page it should open. The sidebar lists the page's sections. Open one to change its text, links, images and lists. Text that the page's code sets says so when you click it. Choose **Save** to show the changes to visitors immediately. [Sync them back into the original TSX](/docs/integrations/markdown-sync#pull-page-edits) before changing that file in code.

```tsx
// sp/app/studio/page.tsx
export const editable = true;

const workshops = [{ title: "Screen printing" }, { title: "Bookbinding" }];

export default function Studio() {
  return <main>
    <h1>Open studio</h1>
    <ul>{workshops.map((item) => <li>{item.title}</li>)}</ul>
    <a href="/hours">See studio hours</a>
  </main>;
}
```

SpacePress finds literal JSX text, link destinations, image sources and alt text, and common string props such as `heading`, `description`, `ctaHref` and `ctaLabel`. Text can also sit in markup or data that you pass to a component, such as `title={<>Open <em>daily</em></>}` or `steps={[{ title: "Book", body: "Pick a time." }]}`. A simple `.map()` over a dedicated literal array can expose a list. Keep at least one item so the compiler can infer its shape. Computed values, handlers, classes and the surrounding layout stay in code. The canvas locks the page structure in Content mode. If you click text that you can't edit, the sidebar says whether the code works it out or writes it in a way the editor doesn't support yet.

Text in the component files that an editable page imports can be edited too, if the component file has the same line. This includes text in a lib file such as `const COPY = { en: { title: "Hours" }, es: { title: "Horario" } }`. You can change the text the page shows you. A text in a component file stays in code if a type in your app names it, such as `"New" | "Sale"`, and so does a list with one or a list that could be a tuple. Run `spacepress sync` before you add such a type, because a saved edit of that text no longer shows. `spacepress sync` also type-checks each edit. If an edit doesn't fit the project's types, sync leaves the file as it is, says why and keeps the edit in `.sp/conflicts` for review. If the project doesn't compile or already has type errors, for example because a package isn't installed, sync can't check everything. It then writes the edits and says so. The check takes at most two minutes. Edits that sync can't check in that time are kept for review too. Text in a branch that you don't see, such as another language or a note for staff, is left out until you open a page that shows it. Files that start with `"use client"` stay in code.

If only one page uses a component file, its text is saved with that page. If several pages use it, the file is **Shared content**: a change shows on all of them. **Save** then lists it by name, such as *Closing banner*, beside the page. Clear its checkbox to save the page and keep the shared change for later. Shared content has its own revision history. Select one of its texts, then choose **History of** beside its name to bring back earlier text. On a hosted site, each entry names the Spacefast build that was live. Nothing changes for visitors until you save. If the text would break a page with a fixed path that shows it, the save is refused. A page with a dynamic path can't be checked before the save. If an edited text breaks one, visitors get that page with the text from its code, and the error is logged. That copy is never cached, and the page's code runs twice for it, including anything it writes or requests while rendering. A `<Live>` region that shows edited text also runs its whole page at each check, so the region and the page always show the same version.

If someone else saves the page while you have it open, your save is refused and your changes stay in the tab. Copy them, reload the page and apply them again.

Each file opts in for itself: an editable page doesn't open the components it imports. A page without the line still shows edits to the text it takes from a file that has it. If its code does more with the text than show it, such as use it in `metadata` or put it in a variable, the editor names the page but the page keeps the text from the code until the next sync and build. Without the line, or with `export const editable = false`, a file stays in code. Edits that were saved while a page was editable by default still show and still sync, but nobody can change them on the site. Run `spacepress sync` before you add the line to such a page, because any change to the file holds its saved edits for review. Editing requires a server-rendered page with a fixed, unguarded path. Dynamic routes, browser-only pages, explicit `prerender = true` and static exports stay outside this flow. Eligible pages render on request so a save can take effect without rebuilding.

### Edit a block document

Use **Editing mode** to choose how the canvas responds.

| Mode | What you can do |
| --- | --- |
| Content | Edit text, images, links and props while keeping the block layout locked. |
| Design | Insert, duplicate and move blocks subject to the document's locks. |
| Interact | Try React controls with the current draft props. Press Escape or choose **Back to editing** to return. Native form navigation and link navigation are suppressed. App handlers run and can write real data. |

In Design, open **Component library** to preview a registered component in the site's styles. The library uses the first reusable example of each type on the page, or the component's initial field values when no example is available. Inserting a copy gives it independent fields. The library respects the target container's allowed blocks and single-use rules.

Select a block and open **Block placement** to select its parent or a child, insert a block or move it relative to a destination. Pick the destination on the canvas or in List View. Block locks and container rules still apply. For control over rows and columns, select a Grid and switch item position to **Manual**. This uses Gutenberg's experimental grid controls.

Choose **Focus section** to edit one top-level block at a time. The arrows step through sections. Select the position counter to open List View and jump to a section by name. Turn focus off to see the entire page again. A selection that spans blocks also reveals the full page.

For a deck with one block per slide, **Focus slide** starts automatically when the current component renders a slide with `.slide[data-slug]` or `aria-roledescription="slide"` at its root. Choose **Duplicate slide** beside the arrows to add a copy after the current slide, then edit its fields. Each top-level block occupies one position, including blocks inserted with Gutenberg’s **Block Inserter**.

To reuse an entire page, save first and choose **Create page from this**. Give the copy a title and an optional slug. Open the new draft to edit or publish it separately. The draft keeps the saved blocks and available layout. It lives in WordPress and has its own revision history. Creating a copy leaves your project files unchanged.

Use a `page.md` document with core blocks or registered components when editors need to rearrange sections.

### Collection fields and history

In a block that supports bindings, choose **Collection fields** and select a text field from the current post-backed record. The binding stores its field key. Editing the value updates the record's draft and uses its normal save, permissions and revision checks. Query loops, custom tables and fields with conditional read rules are excluded. Review a revision to see the values saved at that time.

On a hosted site that supplies a Spacefast version ID, **Spacefast version history** shows the current build and the five most recent saved revisions, excluding autosaves. Select a dated entry to open Gutenberg's comparison when visual revisions are available. Earlier saves without an ID show **Build unknown**. Saving or restoring content leaves the running build in place.

Sync editable pages before publishing code that changes their source. A sync writes the saved content back to the project. It leaves React state, handlers and the surrounding layout in code. Review conflicts before pushing. The next publish creates a Spacefast version.

## Edit a title and cover in a post layout

Open a draft from **Posts** in SpacePress Admin. You can edit the title, cover and body together before the post has a slug. Choose **Save draft** to keep it unpublished.

Keep the navigation, byline and footer in the route's layout. Put the post body in the page. In `sp/app/blog/[slug]/page.tsx`, export `const canonical = "posts"`. In the layout, use `db.posts.get({ slug: params.slug })` to load the post. In the editor, this lookup uses the draft's ID even if a published post shares its slug.

Use an image field such as `cover: f.media({ accept: "image" }).optional()` on the posts collection. Load the post with `{ with: { cover: true } }` so the layout has the image URL. Mark the title and image inside the layout.

```tsx
<article>
  <h1 data-sp-title="">{post.title}</h1>
  {post.cover ? (
    <img data-sp-image-field="cover" src={post.cover.url} alt={post.cover.alt ?? ""} />
  ) : (
    <div hidden data-sp-image-field="cover" />
  )}
  {children}
</article>
```

The title marker places Gutenberg's title control before the cover. Click the cover or choose **Add image** to open the Media Library. **Save** updates the post, including its attachment ID. Other layout elements stay locked. To edit selected text and links inside the body, use [component blocks](/docs/core/pages-and-islands#components-as-blocks).

Existing sites that store an image as a group can keep their fields. The group must contain exactly `src` and `alt` as text and `width` and `height` as integers. The picker updates the whole group. It requires media access and permission to edit every member. The editor loads images from the site's own origin. Public pages keep their original image URLs.

## Sidebar icons

Set `ui: { icon: "calendar" }` in the options for a collection or table to add an icon beside its label. For example, use `calendar` for events, `people` for authors, `location` for venues and `postList` for articles. SpacePress Admin also accepts WordPress names such as `dashicons-admin-media`.

Custom collections and tables use text labels when you omit the icon. Built-in destinations and commerce items have their own icons.

## Gutenberg experiment defaults

SpacePress Admin enables the DataViews media modal inside its own editor. You can leave Gutenberg’s site-wide experiments at their defaults. The **New Dashboard experience** adds a separate WordPress widget screen. Spacefast supplies its own dashboard and navigation.

Keep **Real-time collaboration** opt-in. Before enabling it, check which collections support it and tell editors what other participants can see.

## Enable experimental collaborative editing

SpacePress Admin supports Gutenberg 24.6.0's experimental collaborative editing. The local collaboration test uses WordPress 7.2 by default. Eligible editors can work on a document's title, blocks, and typed fields in the **Fields** panel together. Gutenberg supplies Yjs, cursors, presence, and HTTP sync. SpacePress handles saves, access checks, hooks, staged versions, and revisions.

<Steps>
<Step title="Pin Gutenberg">
Add `gutenberg: "24.6.0"` to `plugins` in `spacepress.config.ts`.
</Step>

<Step title="Build and install">
Build and install the artifact. Activate Gutenberg alongside the other plugins in the manifest.
</Step>

<Step title="Turn on the experiment">
In Gutenberg's **Experiments** settings, enable **Real-time collaboration**.
</Step>

<Step title="Try it">
Save a document, then open its SpacePress Admin editor in two separate WordPress user sessions.
</Step>
</Steps>

## Eligibility and save behavior

Each participant needs an ordinary WordPress session, the `unfiltered_html` capability, and permission to read and update the document. Scoped agent credentials cannot join sessions or read stored sync documents. Only the author can join an auto-draft before its first save. Users with create permission only use ordinary editing.

Collections need static read and update rules, a content column, and the default `wp/v2` REST namespace. WordPress posts and pages extended with `extend("posts", ...)` or `extend("pages", ...)` use ordinary editing because publishing permissions can differ between participants. Password-protected posts use ordinary editing. Field access rules at any depth and reference, media, file, or reference-list fields also disable collaboration.

The server enforces these restrictions on sync endpoints and stored documents. The relay carries opaque Yjs updates, which SpacePress cannot redact or authorize field by field. Hooks run as the user who saves. Participants see each other's WordPress profile name, avatar, and presence. Use ordinary editing if each participant's changes need separate save attribution.

A schema change starts a new sync history and hides the previous documents, which remain stored. Reload open editors after changing the schema. The classic editor retains ordinary edit locks for its Secure Custom Fields meta boxes, so a classic editing session can block a collaborative save. External API and MCP writes do not automatically appear in open collaborative editors.

To test collaboration on a disposable local WordPress site, run `tests/wp/coediting/run.sh`. Run `tests/php/run.sh coediting` to test the server access checks.

## Users

With the WordPress `list_users` capability, open **Users** at `/wp-admin/new/users`. When the host has added a Space member, two tabs separate the accounts.

- **App users** (`/wp-admin/new/users/list/app`): the app's own accounts, whatever way they signed in (password, email code, passkey, an OpenID provider, Sign in with Spacefast). Administrators edit them, change their role, send a password reset, and with SpacePress Identity suspend, unsuspend and sign them out everywhere.
- **Space members** (`/wp-admin/new/users/list/members`): the rows a host keeps for the people of its Space, marked with the `_spacefast_principal_kind` user meta. They show their name and avatar, a `Managed by <host>` badge (the `SP_HOST_LABEL` constant or the `sp_host_label` filter; "Managed by the host" without one), their Space role, and a link to where the host manages them. Their email, password, role and existence are the host's: the admin refuses to change or delete them locally.

A member and an app user with the same email address keep separate accounts.

## Manage identity and access

With SpacePress Identity active and both `list_users` and `manage_options`, open **Users → Identity & Auth** at `/wp-admin/new/identity`.

- **People** opens first. Use **Search people**, **Previous** and **Next** to find an account and check its access and status. App user email is visible only with `edit_users` and permission to edit that user. Space members and invitations have no email in this directory.
- For another active app account you can edit, **Suspend** signs the user out. **Reactivate** restores access to a suspended account. Follow the host's management link for a Space member when available. Pending invitations have no account actions.
- **Organizations** and **Security Events** show the corresponding records. Under **Sessions**, use **Revoke session** to end a specific session.
- In **Applications**, enter a client name, a redirect URI such as `https://app.example.com/callback` and the allowed origin `https://app.example.com`. Choose **Add Application**. Use the row actions to disable or enable the application later.
- **Authentication** lists sign-in providers and their redirect URIs. It also shows active signing keys and the **Rotate Keys** action.

Sign-in providers come from the app's variables: `SP_IDENTITY_GOOGLE_CLIENT_ID` and `SP_IDENTITY_GOOGLE_CLIENT_SECRET` for Google, and `SP_IDENTITY_OIDC_ISSUER`, `SP_IDENTITY_OIDC_CLIENT_ID`, `SP_IDENTITY_OIDC_CLIENT_SECRET` and `SP_IDENTITY_OIDC_NAME` for another OpenID Connect provider with discovery and a UserInfo endpoint. Register the redirect URI shown under **Authentication** with the provider.

## Embedding the admin

Any admin route renders without its sidebar for a page that frames it:

```
https://<site>/wp-admin/new/users?embed=1&theme=dark
```

`theme` is `light` or `dark`. The admin keeps both parameters on every URL it navigates to. The framing page changes the theme by posting to the frame:

```js
frame.contentWindow.postMessage({ type: "spacepress:theme", theme: "light" }, "https://<site>");
```

The admin reads messages only from the window that frames it. It posts `{ type: "spacepress:ready", route }` to its parent once it listens, `{ type: "spacepress:route", route }` after each navigation, `{ type: "spacepress:title", title }` when the screen title changes, and `{ type: "spacepress:dirty", dirty }` as unsaved editor state changes.

The admin page sends `Content-Security-Policy: frame-ancestors 'self'` and never `X-Frame-Options`. Add the framing page's origin with the `sp_admin_frame_ancestors` filter. On a build a host mounts, the default list is empty and the host's own policy applies.

Embed from a page on the same site as the admin (for example `my.example.com` framing `space.example.com`). WordPress's sign-in cookies are `SameSite=Lax`, so a frame from another site is never signed in, and its sign-in screen sends `X-Frame-Options: SAMEORIGIN`.

## Find the editor for a page

A signed-in viewer can call the read-only WordPress ability `<app>/editing-describe`. Omit the input path to list destinations, or pass a local path such as `{"path":"/notes/first"}` to resolve the current record too.

The compiler binds a Markdown page to its stored Page, including a stable front matter ID. A canonical collection route uses the same lookup as the public page. A component that reads an article on the homepage does not give the article ownership of that page.

For a React page with `editableTsx: true`, show **Edit** even when `current` is null. When the viewer chooses it, send an authenticated `POST /wp-json/spacepress-admin/v1/edit-page` with the same path and a WordPress REST nonce. Open the returned `edit` URL. The first launch creates a private revision history. Discovery alone creates nothing. A `409 source_conflict` means the previous version has pending edits to sync.

For other pages a host can use the returned record ID and collection or post type to open its editor. When `current` is null, omit the contextual edit action. A viewer can have an empty destination list. Ask again when the viewer or build changes, and use the normal access checks for each read and save.

Existing actions named `editing-describe` keep their behavior. Check for the ability metadata `spacepress.editing` equal to `describe` before using it as a discovery operation.
