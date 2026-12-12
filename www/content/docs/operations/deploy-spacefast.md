---
uid: zr_41c9d0b1a28e7f34c001
title: Deploy on Spacefast
description: Check a SpacePress project, publish a preview to a Space, and promote the reviewed version.
order: 3
status: published
publishedAt: 2026-11-21T10:00:00.000Z
---
[Spacefast](https://spacefast.com/docs/build) compiles your project and runs it on managed WordPress. Use the Spacefast CLI (`sf`) to publish source files. For WordPress sites where you install the SpacePress plugin yourself, follow the [WordPress deployment guide](/docs/operations/cli-and-deploy#preview-a-deployment).

## Check the project

Start in the directory that contains `spacepress.config.ts`. Install the Spacefast CLI and sign in to a team that can publish SpacePress apps.

```bash
npm install --save-dev spacefast
npx sf login
npx sf whoami
npx sf check
```

Check the account and team in the output. Resolve any compiler diagnostics before uploading. Keep the project's [migration history and lockfiles](/docs/getting-started/project-structure#what-to-commit) in Git.

## Publish a preview

For an existing Space, replace `my-space` with its ID or URL. The preview target leaves the live version in place.

```bash
npx sf publish --space my-space --target preview --wait
```

Open the returned preview URL. Check the home page and a route that reads data. If the app has a form, submit it and check the result in the preview. Record the version ID that you tested.

## Promote the reviewed version

Promotion changes the live site. After approval, replace `v12` with the reviewed version ID and use the same Space as the preview.

```bash
npx sf promote v12 --space my-space
```

Open the live URL and verify the same routes. Run `npx sf docs runtimes/spacepress` for the Spacefast runtime guide.
