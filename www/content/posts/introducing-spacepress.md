---
uid: zr_3cf401278d74432f5345
title: "How we built spacepress.dev with SpacePress"
slug: introducing-spacepress
excerpt: "This post lives in WordPress. A shared Playground edit lives in a SQL table. Here’s how we chose where to store each one."
status: published
publishedAt: 2026-11-21T10:00:00.000Z
---
Open [this site's schema in Playground](/play?example=website&file=sp%2Fschema.ts). It describes the content you can edit in WordPress and the data the app writes while you use it.

## Posts and documentation

We wanted editors to keep using the WordPress editor and readers to leave comments. We used `extend("posts", ...)` to add [Markdown sync](/docs/integrations/markdown-sync) to the built-in post type. You can read [this post's source on GitHub](https://github.com/spacefast/spacepress/blob/main/www/content/posts/introducing-spacepress.md).

The [reference](/docs) needs a hierarchy. Its collection maps the folders under `content/docs/` to parent pages. Each page calls `nav()` for the sidebar and `pager()` for the previous and next links.

## Shared edits

Change a file in [Playground](/play) and select **Share**. The browser sends the example name and your changed files to a [mutation](/play?example=website&file=sp%2Fserver.ts). It checks the size, stores a row in the `shares` table and returns a key.

Anyone with the link can open that edit. Visitors cannot list other people's edits. The table restricts reads to administrators, and the page uses the key to load one saved edit on the server.

You can try the same split in your own app. The [handbook](/handbook/#data-modeling) pairs articles in WordPress with a counter in SQL.
