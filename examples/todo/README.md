# SpacePress Todo Example

A full-stack personal & team task workspace built as a thin SpacePress shell importing the reusable [`@spacepress/todo`](../../packages/todo) package.

## What it demonstrates

- **Reusable module architecture:** [`packages/todo`](../../packages/todo) owns the `collection()`, hierarchical `taxonomy()`, and GTD/PARA/Kanban domain logic. The host app sets its public identity in `meta` and chooses its own default view.
- **WordPress-native storage:**
  - `tasks` as a WordPress `collection()` with `revisions`, `softDelete`, a [task detail page](sp/app/tasks/%5Bslug%5D/page.tsx), private-by-default or team-shared `access`, optional `assigneeId`, `repeater()` subtask `checklist`, self-referencing `blockedBy`, scheduling (`scheduledAt` + `pendingBucket`), and recurrence (`recurringDays`).
  - `buckets` as a hierarchical WordPress `taxonomy()` combining workflow statuses (`inbox`, `now`, `follow-up`, `later`) and PARA organization (`project`, `area`, `resource`) — any taxonomy group can also drive the Kanban board's columns.
  - Native WordPress comments (`<Comments for={task} />`) for task discussion and history, with live comment count badges.
- **List + Taxonomy-Driven Kanban Board:** switch seamlessly between **List** and **Board** views (`?layout=board`), group Kanban columns by **any taxonomy kind** (`Status`, `Project`, `Area`, `Resource`) or `Priority`, toggle an optional `Completed` column, drag-and-drop cards between columns, or add cards directly into any column.
- **Server logic & automation:** `mutation()` actions (automatically exposed via REST & WordPress Abilities), delayed Action Scheduler `job()` (`promoteScheduledTask`), and a 15-minute `cron()` safety sweep.
- **SpacePress Admin:** custom `adminScreen()` DataViews table, `adminWidget()` metrics card, and `adminDashboard()` at `/wp-admin/new/`.
- **Guest access for demos:** [The example schema](sp/schema.ts) opts into `anonymousRead: true`. Signed-out visitors can read team tasks. Private tasks stay hidden and writes require sign-in. Use sample data here. Remove the option to restore the package's signed-in default.
- **Calm, keyboard-first UX:** progressive zero-JS `<form action={...}>` with `useFormState()`, `<Live>` regions, `"use client"` Interactivity API islands (`TaskCheckButton`, `LiveWorkspacePulse`, `ParaBucketPicker`, `ChecklistEditor`, `KanbanDragTarget`, `TodoShortcuts`), URL-addressable slide-over inspector (`/?task=<id>`), priority/flag filter pills, keyboard shortcuts (`N`, `/`, `J`/`K`, `X`, `Enter`, `Esc`, `?`), light & dark mode, and starter Markdown seed data (`seed: true`).

## Running locally

Clone the full SpacePress repository. The example installs `@spacepress/todo` from `../../packages/todo`, so copying this directory alone leaves the dependency missing. From the repository root with Node.js 22.23.4 or newer:

```sh
npm install --prefix examples/todo
npx spacepress@1.0.1 dev examples/todo
```

Open the printed URL to explore shared tasks. Sign in locally to try adding a task, moving it between board columns and opening its detail page. Visit `/wp-admin/new/` for the SpacePress Admin dashboard.

## Screenshots

| List Workspace (Light) | Kanban Board by Status (Light) |
| --- | --- |
| ![List workspace light](screenshots/01-workspace-light.png) | ![Kanban board by status](screenshots/02-kanban-status-light.png) |

| Kanban Board by Project (Dark) | Slide-over Inspector & Checklists |
| --- | --- |
| ![Kanban board by project dark](screenshots/03-kanban-project-dark.png) | ![Inspector and checklist](screenshots/04-inspector-light.png) |

| Full Task Page & Native Comments | SpacePress Admin Overview | Mobile (390px) |
| --- | --- | --- |
| ![Task detail](screenshots/05-task-detail.png) | ![Admin dashboard](screenshots/06-admin-dashboard.png) | ![Mobile view](screenshots/07-mobile.png) |
