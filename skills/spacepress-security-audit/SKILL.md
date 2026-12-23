---
name: spacepress-security-audit
description: "Use when auditing or hardening a SpacePress project's authorization and safety: checking collection/table access rules, field-level .access(), viewer-scoped db.<kind> vs db.system.<kind>, HTTP route access rules, and WordPress Abilities readonly/destructive annotations."
compatibility: "Targets SpacePress 1.1 (WordPress 7.2+, PHP 8.5+). Requires the `spacepress` CLI and Node.js 22+."
---

# Audit authorization and security

## When to use

- Before deploying a new app or after adding kinds, actions, or HTTP routes.
- When checking for data leaks, missing ownership filters, or unsafe write permissions.

## Inputs required

- The project's full surface from the `schema` tool of the `spacepress` MCP server (or `AGENTS.md`).
- Who should be allowed to read and mutate each kind, field, action, and route.

## Procedure

1. Inspect every kind's `access` matrix in `schema` (`read`, `create`, `update`, `delete`):
   - Flag unintended `"anyone"` write rules (`create`, `update`, `delete`).
   - Verify multi-tenant or per-user kinds return a row-level filter (for example `{ ownerId: user.id }`) rather than only checking `Boolean(user)`.
   - Verify private fields (emails, tokens, internal notes) declare field-level `.access()` so REST, pages, and clients strip them automatically.

2. Audit every `sp/app/**/page.tsx` and `sp/app/**/route.ts`:
   - Confirm visitor-facing reads use viewer-scoped `db.<kind>` (which enforces `.access()` rules) instead of bypassing them with `db.system.<kind>`.
   - Confirm custom `route.ts` handlers export an explicit `access` rule (or verify webhook signatures before mutating data).

3. Audit every `query()`, `mutation()`, and `job()`:
   - Compare each query and mutation’s `access` rule with who should be able to call it. Test a direct call from a role that should be denied.
   - Authorize the caller before enqueueing work. Jobs run as the system. Derive ownership from the signed-in user and block direct writes to the owner field.
   - Check field reads, creates and updates separately. A read restriction alone leaves writes subject to the kind's rules.
   - Use `query()` for read-only operations. Set `destructive: true` on mutations that delete or overwrite data. Set `agents: false` to keep internal operations off the MCP endpoint.

   ```ts
   // sp/security-example.ts
   import { table, f, mutation } from "spacepress";
   import { HttpError } from "spacepress/server";

   export const privateNotes = table({
     ownerId: f.integer().access({ create: false, update: false }),
     body: f.text().min(1).max(2000),
     secretNote: f.text().optional().access({ read: "admin", create: "admin", update: "admin" }),
   }, {
     access: {
       read: ({ user }) => (user ? { ownerId: user.id } : false),
       create: "authenticated",
       update: ({ user }) => (user ? { ownerId: user.id } : false),
       delete: ({ user }) => (user ? { ownerId: user.id } : false),
     },
   }).on({
     beforeCreate({ user, data }) {
       if (!user) throw new HttpError(401, "unauthorized", "Sign in required");
       data.ownerId = user.id;
     },
   });

   export const deletePrivateNote = mutation(
     { access: "authenticated", destructive: true, input: { id: privateNotes.id } },
     async ({ db, user }, { id }) => {
       if (!user) throw new HttpError(401, "unauthorized", "Sign in required");
       const existing = await db.privateNotes.get({ id, ownerId: user.id });
       if (!existing) throw new HttpError(404, "not_found", "Note not found");
       const row = await db.privateNotes.delete(existing.id);
       return { deleted: row.id };
     },
   );
   ```

4. Check `defineConfig({ sealed: true })` and `sp/_generated/wp-plugins.lock.json` for production deployments that require locked third-party plugins.

## Verification

Run `spacepress check`. On the local site, create a note as a regular user. Verify the owner can edit the body but cannot set the owner or admin field on create or update. Check that a different regular user and a signed-out visitor cannot read or change the note. Use visitor requests for these checks. CLI reads and local MCP `query` bypass visitor rules.

## Failure modes / debugging

- **Empty query results for signed-out visitors:** Confirm the kind's `access.read` permits `"anyone"` when public pages read from `db.<kind>`.
- **Field missing in API response:** Check whether a field-level `.access()` rule restricts it for the caller's role.

## Escalation

Read [Queries & Access Control](https://spacepress.dev/md/docs/core/queries-and-access.md) and [MCP & AI Agents](https://spacepress.dev/md/docs/operations/mcp-and-agents.md). With the local SpacePress MCP server, use `docs_search` and pass a result’s path to `docs_read`. If ownership rules or public visibility are ambiguous, ask the user before relaxing any permission.
