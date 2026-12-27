# `@spacepress/client`

Typed browser, Node, Bun, and Deno client SDK and React hooks for [SpacePress](https://spacepress.dev) apps.

The `spacepress` npm package re-exports this internal workspace package as `spacepress/client` and `spacepress/react`, and `spacepress build` / `spacepress generate` emit the zero-dependency client runtime directly into `sp/_generated/client/`.

- **`spacepress/client` / `@spacepress/client`** — `bind(SCHEMA)`, `createClient(SCHEMA, options?)`, `SpacePressError`, `watch`, `pageRead`, `registerRealtimeTransport`, and WordPress Abilities execution.
- **`spacepress/react` / `@spacepress/client/react`** — `useLive`, `useMutation`, `createHooks(React)`, `useMount`, `useEvent`, `sharedState`, `uploadFile`, and `useUpload`.

Use `createHooks(React, client)` to scope generated references to one Space in an external
React frontend. Its `useQuery(api.outstanding({}))` and `useAction(api.checkProof)` hooks
share the bound client's session and cache. The existing `createHooks(React)` form uses
the default client set with `setClient`. See the generated client reference for an example.

## Documentation

- [Astro & Typed Clients](https://spacepress.dev/docs/integrations/astro-and-clients) ([`www/content/docs/integrations/astro-and-clients.md`](../../www/content/docs/integrations/astro-and-clients.md))
- Generated client reference: [`runtime/client/README.md`](../../runtime/client/README.md)
