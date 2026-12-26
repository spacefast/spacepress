# Import EmDash posts and pages

Use the content importer for a version `"1"` seed like the EmDash blog or starter. For a schema without records, use the [config importer](config-migration.md).

## Export and convert

In your EmDash project, export the two collections. This command uses EmDash 1.8. Keep the export private because it can contain drafts.

```sh
emdash export-seed --with-content posts,pages > seed.json
```

From the SpacePress repository root, build the tools and check the export. Replace the input paths with your own.

```sh
cargo build --locked -p spacepress-migrate
cargo build --locked --bin spacepress

target/debug/spacepress-migrate --from emdash content ../emdash/seed.json \
  --out ../journal --media-dir ../emdash/uploads --dry-run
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
| Portable Text | Editable paragraphs, headings, quotes and single-level bullet lists. Spans support strong, emphasis, code, underline, strike-through and links. |
| Post category, tag and ordered bylines | SpacePress taxonomies. Guest flags and per-post roles are available to the EmDash Astro adapter. |
| Post featured image | The `featured_image` field includes source metadata. With `--media-dir`, public local images also become static assets under `public/emdash-media/`. |

Omit `--media-dir` to keep only metadata for local images. To copy files, supply the directory containing the relative `$media.file` paths or the storage keys after `/_emdash/api/media/file/`. The importer copies referenced PNG, JPEG, GIF and WebP files from published posts. A file used only by drafts stays private. Add that image before publishing its draft. External HTTP(S) URLs keep pointing at the source. Static copies do not create WordPress Media Library attachments.

If Astro and WordPress use different hosts, set `SP_URL` to the public WordPress address when rendering the EmDash template. The Astro adapter resolves copied images there. Local files that were left behind stay out of the rendered template.

Check the imported addresses and links before switching traffic. For example, the blog uses `/pages/about` and the starter uses `/about`. The importer refuses known WordPress slug conflicts. Existing destination records may still force WordPress to rename a slug. EmDash exports omit publication dates, so list order may change.

## What needs a manual port

Review collection access, comments, menus, theme, widgets and settings separately. The importer provides a fixed posts and pages schema. It refuses custom content fields, translations, unsupported blocks and other collections with records, including the marketing and portfolio examples. Keep those exports until you have ported their content and verified it on the destination.
