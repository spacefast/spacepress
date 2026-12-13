---
uid: zr_b8218b94d9e38e5891cc
title: React Email Templates
description: Render emails/*.tsx templates with mail.render() and deliver transactional email with mail.send().
order: 3
status: published
publishedAt: 2026-11-21T09:11:00.000Z
---
## Authoring templates in `emails/`

Save this template as `emails/invitation.tsx` at the project root. SpacePress compiles the `Html`, `Body`, `Text`, and `Button` components. The built-in checker supplies their types.

Run `npm run check` in the starter to check templates. For editor autocomplete, add the `react-email` entry next to `react` in `compilerOptions.paths` in `tsconfig.json`.

```json
{
  "react": ["./node_modules/spacepress/types/react-shim.d.ts"],
  "react-email": ["./node_modules/spacepress/types/react-email.d.ts"]
}
```

```tsx
import { Body, Button, Html, Text } from "react-email";

export default function Invitation({ name, url }: { name: string; url: string }) {
  return (
    <Html lang="en">
      <Body>
        <Text>Hello, {name}!</Text>
        <Button href={url}>Accept invitation</Button>
      </Body>
    </Html>
  );
}
```

## Transactional sending

Import the template in a [mutation](/docs/core/actions-jobs-routes#server-functions). The handler gets `mail` from its context. Use `mail.render` for the HTML and plain text versions, then queue them with `mail.send`.

```ts
// sp/server.ts
import { mutation } from "spacepress";
import Invitation from "../emails/invitation";

export const invite = mutation(
  { access: "editor" },
  async ({ mail }, { name, email, url }: { name: string; email: string; url: string }) => {
    const rendered = mail.render(Invitation, { name, url });
    const queued = await mail.send({ to: email, subject: "You're invited", html: rendered.html, text: rendered.text });
    return { id: queued.id };
  },
);
```

`mail.send()` queues the message in the current database transaction and hands it to the site's mail transport after commit, retrying a refusal. The returned ID identifies a queued message. If the transaction rolls back, SpacePress discards the message. Without a host transport, messages go through WordPress's `wp_mail()`.
