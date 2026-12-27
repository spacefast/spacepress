# Import an existing project into SpacePress

Build the importer from the repository root.

```sh
cargo build --locked -p spacepress-migrate
target/debug/spacepress-migrate --help
```

Use the same command to choose a source and generate a candidate. Add `--dry-run` to check the conversion without creating output.

For a Next.js or TanStack Start app, use `npx create-spacepress@latest --import`, available from 1.1.0. It lives in [`packages/create-spacepress/lib/import`](../packages/create-spacepress/lib/import).

| Source | Command | What it creates |
| --- | --- | --- |
| Astro | `spacepress-migrate --from astro app <project> --out <new-dir>` | A SpacePress project with static content, PHP-compiled Astro pages and components, Markdown pages, collections and assets. The report lists files to port by hand. |
| Published Astro site | `spacepress-migrate --from astro dist <dist-dir> --out <new-dir>` | WordPress serves the built HTML and bundled assets at their original URLs. [Static build import and hosting requirements](docs/astro-dist.md) |
| Zero | `spacepress-migrate --from zero app <capsule> --out <new-dir> --fresh` | A SpacePress project with supported schema, handlers, pages and browser code. |
| EmDash seed with content | `spacepress-migrate --from emdash content <seed.json> --out <new-dir> [--frontend <origin>]` | [Editable WordPress content](docs/emdash-content.md) including custom collections, terms, sections and public images. |
| EmDash theme | `spacepress-migrate --from emdash theme <project> --template blog --adapter <archive.tgz> --out <new-dir>` | A separate [Astro frontend](docs/emdash-content.md#keep-the-astro-theme) for the converted WordPress data. |
| EmDash, Payload, Sanity or Zero | `spacepress-migrate --from <source> config <input> --out <new-dir>/spacepress.config.ts` | A SpacePress config from declarative source. |

The SpacePress compiler checks backend candidates. Build Astro frontends separately. Review the JSON report and the generated sources before building or publishing the project. Keep the source project until the destination is verified.

- [Astro conversion and worked example](astro/example/README.md)
- [Zero application and WordPress data import](docs/migrating-from-zero.md)
- [Schema import options](docs/config-migration.md)
