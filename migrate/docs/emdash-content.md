# Import EmDash posts and pages

Use the content importer for a version `"1"` seed like the EmDash blog, starter, marketing or portfolio templates. For a schema without records, use the [config importer](config-migration.md).

## Export and convert

In your EmDash project, export your collections. For the portfolio template, use `projects,pages` instead of `posts,pages`. This command uses EmDash 1.8. Keep the export private because it can contain drafts.

```sh
emdash export-seed --with-content posts,pages > seed.json
```

From the SpacePress repository root, build the tools and check the export. Replace the input paths with your own.

```sh
cargo build --locked -p spacepress-migrate
cargo build --locked --bin spacepress

target/debug/spacepress-migrate --from emdash content ../emdash/seed.json \
  --out ../journal --media-dir ../emdash/uploads --frontend https://journal.example --dry-run
```

The importer reads the JSON file and optional image directory locally. It checks the generated project and content references in memory. Look for `review` entries in the JSON report. Resolve any errors at the reported paths, then run the same command without `--dry-run` and build the project.

```sh
target/debug/spacepress-migrate --from emdash content ../emdash/seed.json \
  --out ../journal --media-dir ../emdash/uploads
target/debug/spacepress build ../journal
```

Choose a new output directory each time. The converter leaves the source untouched. It never connects to the source database, loads project code or downloads images.

## What to check in WordPress

The generated `spacepress.config.ts` extends WordPress posts and pages. For example, a post with slug `canal-at-noon` becomes `content/posts/canal-at-noon.json`. WordPress seeds the records on installation. Edit them in WordPress afterward. Keep the source as a backup and test subsequent builds against a copy of the destination before replacing an existing project.

| Source | Destination |
| --- | --- |
| Title, slug, post excerpt and status | Native WordPress fields. Drafts remain drafts. EmDash treats omitted status as published. |
| Portable Text | Editable paragraphs, headings, quotes, code blocks, images and nested ordered or bulleted lists. Spans support strong, emphasis, code, underline, strike-through and links. |
| Post category, tag and ordered bylines | SpacePress taxonomies. Guest flags and per-post roles are available to the EmDash Astro adapter. |
| Post featured image | The `featured_image` field includes source metadata. With `--media-dir`, public local images also become static assets under `public/emdash-media/`. |

Omit `--media-dir` to keep only metadata for local images. To copy files, supply the directory containing the relative `$media.file` paths or the storage keys after `/_emdash/api/media/file/`. The importer copies referenced PNG, JPEG, GIF and WebP files from published records. A file used only by drafts stays private. Add that image before publishing its draft. External HTTP(S) URLs keep pointing at the source. Static copies do not create WordPress Media Library attachments.

If Astro and WordPress use different hosts, set `SP_URL` to the public WordPress address when rendering the EmDash template. The Astro adapter resolves copied images there. Local files that were left behind stay out of the rendered template.

Check the imported addresses and links before switching traffic. For example, the blog uses `/pages/about` and the starter uses `/about`. The importer refuses known WordPress slug conflicts. Existing destination records may still force WordPress to rename a slug. EmDash exports omit publication dates, so list order may change.

## Import sections and custom collections

The content importer maps version 1 section layouts to editable block fields.
It keeps repeaters, galleries, tags and supported text, number, boolean,
link, select and image fields. WordPress reserves `content`, so a section
list named `content` becomes `emdashContent`. The Astro adapter exposes it
as `data.content`. Inline photos need an external URL or a copied file.

Custom collections require a text title and a supported slug pattern.
Published records are public. Editors can write them, and editors and
administrators can read drafts. Check the generated access rules and
validation before publishing. Native posts and pages use WordPress permissions.

The public title and tagline become project metadata. The editable
`emdash_theme` record with slug `main` holds the SEO title separator,
custom-link menus, supported core widgets and plain text areas.
WordPress menus take precedence for the same location. Review excluded menus,
widgets and settings in the conversion report.

## Keep the Astro theme

Build a separate frontend with the matching SpacePress Astro adapter. Use
a project you trust. Inspect the copied `src/` and `public/` files before
installing or building. From the repository root, run the following
commands for the official blog template.

```sh
(cd packages/astro && npm pack --pack-destination ../../)
target/debug/spacepress-migrate --from emdash theme ../emdash \
  --template blog --adapter ./spacepress-astro-0.1.0.tgz --out ../journal-web --dry-run
```

Choose `blog`, `starter`, `marketing`, `portfolio` or `blank`. Remove
`--dry-run` to write a new directory. The command keeps template source
and public assets, supplies a Node server configuration and bundles the
adapter archive. It excludes the original package scripts, environment
files and Astro configuration. Check custom code and reapply any required
plugins, route protections, dependencies or hosting rules.

```sh
cd ../journal-web
npm install
npm run build
SP_URL=https://example.space.fast npm start
```

Replace the example address with the WordPress backend you built. Check
the home page, navigation, a published item, images and a draft as a
signed-out visitor. A draft should return 404. The frontend remains an
Astro application. It needs its own host and a reachable WordPress API.

## Edit on the page

Use `--frontend` with the trusted Astro origin when converting the content.
The example uses `https://journal.example`. Omit this option if you only
want to edit records in WordPress. Point `SP_URL` on the Astro host back
to WordPress and allow the WordPress admin to embed this frontend.

Open `/_emdash/admin/edit` on the Astro host, or add
`?path=/posts/building-for-the-long-term` to open a specific page.
Sign in to WordPress with permission to edit the record. Select marked
text to type on the page. Escape cancels the current inline edit.
Enter or leaving the text ends typing. Use **Save draft** to persist
the change. Choose **Undo** to discard unsaved changes.

Select a marked body to edit its WordPress blocks. Select an image,
gallery or section to change its fields, replace media or reorder items
in the inspector. Use **Preview draft** to reopen a saved draft, then
**Review** to see all changes to that record. **Publish** applies the
reviewed revision. Shared signed previews are read-only.

Custom templates must keep the adapter's field references and the
`BodyEnd` hook. Content with no field reference is still editable in
WordPress. A blank template has no records to select.

## What needs a manual port

Keep source exports until you verify the destination. Port custom access
rules, translations, newer block versions, custom widgets, comments,
publication ordering and unsupported validation patterns separately.
Check code blocks with filenames and lists with missing levels or conflicting
start values. The importer reports these at the source field.
Review all entries marked `review` even after a successful conversion.
