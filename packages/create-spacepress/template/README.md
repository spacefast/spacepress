# __SP_APP_NAME__

A **SpacePress** (`spacepress.dev`) application compiled from TypeScript into native PHP and WordPress plugins.

## Getting Started

```bash
npm run dev
```

The first run needs network access to download WordPress Studio, WordPress, and PHP. Open the website URL printed in your terminal, and visit `/wp-admin/new/` for SpacePress Admin. Edit `sp/app/page.tsx` or `spacepress.config.ts` and save — the page reloads automatically when SpacePress finishes rebuilding.

## Work with a coding agent

After installing dependencies, run `npx spacepress init` if the agent files are missing or the schema has changed. It refreshes the managed section of `AGENTS.md`, installs task skills and adds the local MCP server to `.mcp.json`.

Try this prompt in your editor:

> Read AGENTS.md and inspect the notes collection with the schema tool. Add a title filter to `sp/app/notes/page.tsx` and show a useful message when nothing matches. Keep the filter in the URL and use the visitor's database permissions. Run the check tool and test the filter locally as a signed-out visitor. Leave publishing to me.

## Project Files

- `spacepress.config.ts` — the `notes` collection and public site title (`meta.title`)
- `sp/server.ts` — the `greet` mutation called by the home page form
- `sp/app/` — TSX pages and layouts read through the visitor-scoped `db` in their props. Edit `site.css` to change their styles.
- `content/notes/` — Markdown notes synchronized with WordPress via `npx spacepress sync`
- `sp/_generated/` — commit only migrations, plugin locks, and any pulled `abilities.json` or `runtime-schema.json`. Run `npm run generate` after cloning for the local files.

## Useful Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start local WordPress + SQLite and rebuild on change |
| `npm run stop` | Stop the local dev server while preserving data |
| `npm run status` | Check local dev server status |
| `npm run check` | Compile and type-check the app in memory with the SpacePress CLI |
| `npm run generate` | Recreate types, API references, the typed client, OpenAPI and theme CSS |
| `npm run typecheck` | Alias for `npm run check` |
| `npm run build` | Emit WordPress plugins to `sp/dist/wp-content/plugins/` |
| `npm run wp -- <args>` | Run any WP-CLI command against the local site |

## Next Steps

- Sync Markdown content: `npx spacepress sync`
- Add a WooCommerce storefront: `npx spacepress add shop`
- Add SQL tables: `npx spacepress add db`
- Add OpenAPI docs at `/api`: `npx spacepress add api-reference`
- Read the [SpacePress Interactive Guide](https://spacepress.dev/guide)
