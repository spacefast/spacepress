---
uid: zr_4adbd715279f7cefffe5
title: MCP & AI Agents
description: Set up a coding agent, run compiler checks, and connect to a WordPress site with the Model Context Protocol.
order: 2
status: published
publishedAt: 2026-11-21T09:15:00.000Z
---
Give your coding agent the [starter prompt](/#prompt). It asks the agent to inspect your project, build an app, run the checker, and verify a local WordPress site.

## Machine-readable entry points

| Resource | What the agent can read |
|---|---|
| [Build instructions](/start.md) | How to start a new project or work in an existing one |
| [Compiler rules](/rules.md) | Supported TypeScript, import restrictions, access rules, and migrations |
| [Documentation index](/docs-index.txt) and [full documentation](/llms-full.txt) | Page links and the full text of the guides |
| [AI catalog](/.well-known/ai-catalog.json) and [skills index](/.well-known/agent-skills/index.json) | Machine-readable resources and checksums for the skills |

## Project setup (`spacepress init`)

The [starter](/docs/getting-started/installation) runs `spacepress init` for you. Run it again after changing the schema, server functions, or routes. Use `--check` in CI to detect stale files.

```bash
npx spacepress init
npx spacepress init --check
```

| File | What `init` manages |
|---|---|
| `AGENTS.md` | The schema, access rules, routes, commands, and compiler rules between the `spacepress:begin` and `spacepress:end` comments. Keep your own instructions outside those markers. |
| `.mcp.json` | A local `spacepress` server. The command preserves an existing entry with that name. |
| `.agents/skills/` and `.claude/skills/` | The skills bundled with your compiler. If you remove one of these directories, a later run leaves it out. |

## Editor setup

For a tool that supports project-level `.mcp.json`, enable the `spacepress` server in that project. In other tools, copy the command and arguments into the editor's MCP settings. The npm starter uses this standard input and output (stdio) command.

```bash
npx --no-install spacepress mcp
```

In Claude Code, add `@AGENTS.md` to `CLAUDE.md` to include the project's instructions. Cursor stores project servers in `.cursor/mcp.json`. In Codex, configure the same command in the project's MCP settings.

## Check the agent's work

Run `npx spacepress check --json` after an edit. Check `ok`, then use the file and line in each diagnostic to correct the source. If a lint warning suggests an automatic fix, run `npx spacepress check --fix` and review the diff. For example, the `capital_P_dangit` rule changes "Wordpress" to "WordPress" in a heading.

Run `npx spacepress dev --detach` to start WordPress in the background. Ask the agent to test a real page and report its URL. Use `npx spacepress dev status --json` for the latest build result and `npx spacepress dev stop` to stop the site.

## Built-in agent skills

| Skill                       | When an agent uses it                                                                                                      |
|-----------------------------|----------------------------------------------------------------------------------------------------------------------------|
| `spacepress-add-kind`       | Adding or updating `collection()` / `table()` kinds, fields, `f.ref()`, access rules, or physical storage names                  |
| `spacepress-add-page`       | Writing `sp/app/**/page.tsx`, `layout.tsx`, dynamic segments, or custom `route.ts` endpoints                      |
| `spacepress-write-action`   | Adding typed `query()` and `mutation()` server functions and retryable Action Scheduler `job()` queues                     |
| `spacepress-dev-site`       | Starting, inspecting, querying, or stopping the local WordPress + SQLite dev site                                         |
| `spacepress-fix-diagnostic` | Reading `spacepress check --json` diagnostics and fixing TS-to-PHP compiler errors or lint warnings                        |
| `spacepress-woocommerce`    | Scaffolding and configuring `store()`, `product()`, shipping zones, orders, and optimistic cart hooks                      |
| `spacepress-markdown-sync`  | Configuring `sync: "content/**/*.md"`, UIDs, `spacepress sync`, conflict resolution, and GitHub sync                       |
| `spacepress-security-audit` | Auditing `.access()` rules, field-level leaks, visitor-scoped and system database reads, route `access` rules, and Abilities flags |
| `spacepress-deploy`         | Publishing a Spacefast preview or checking a WordPress plugin deployment with `push --dry-run`, verifying the result and asking before production changes |
| `spacepress-connect-mcp`    | Connecting an agent to a running site's authenticated WordPress MCP endpoint                                               |

## Local MCP server

The local server uses the project files. You can inspect the schema, check your code, and read the bundled documentation before starting WordPress.

| Tool | What it returns |
|---|---|
| `schema` | Collections, tables, relations, access rules, functions, routes, and Abilities |
| `check` | The compiler diagnostics from `spacepress check --json` |
| `docs_search`, `docs_read` | Sections of the docs bundled with your compiler version |
| `commands` | CLI commands and arguments |
| `dev_status` | The local site's URL, watcher state, and last build error |
| `query` | Records on the running development site, including drafts |

<Warning title="Use the local server with trusted agents">
The `query` tool uses CLI access, which bypasses visitor access rules. The `--allow-remote-read` option lets it read another project, deployment workspace, or WP-CLI alias. The separate `--allow-writes` option enables `run_action`, `insert`, and `update` on the local site only.
</Warning>

## WordPress MCP server

On a running site with the MCP Adapter active, connect to `/wp-json/mcp/spacepress-<app>`. Each WordPress Ability exposed to agents becomes a tool. Sign in as a WordPress user with an application password or scoped agent credentials. The [CLI](/docs/operations/cli-and-deploy) provides `spacepress identity agent add <user> --name=<name>` for this purpose.

## WordPress Abilities API

Every collection, table, query and mutation is registered as a WordPress Ability, `<app>/<kebab-name>`. `agents: false` keeps it registered (for PHP, `wp spacepress run` and the app's own typed client) but hides it from REST discovery and MCP. Taxonomies and jobs are off unless you set `agents: true`. Queries carry a read-only annotation. Set `destructive: true` on mutations that delete or overwrite data. This signals that an agent should ask for confirmation. Enforce [access rules](/docs/core/queries-and-access) in the app regardless of the annotation.

The typed client runs its calls through these Abilities too, at `/wp-json/wp-abilities/v1/abilities/<app>/<name>/run`. See [typed clients](/docs/integrations/astro-and-clients#how-calls-reach-wordpress).

To invoke abilities provided by WordPress core or installed plugins with full TypeScript types:

```bash
npx spacepress abilities pull --site https://example.com
```

This locks their names and schemas into `sp/_generated/abilities.json`. Then call `abilities.call("ability/name", input)` from `"spacepress/server/wp"` in a query, mutation, job, hook or route, typed by that file.
