# Order support

Sign in and ask “Where’s order 7?” Then ask the assistant to flag that order for
follow-up. Reload the page before deciding. Choose **Keep unchanged** or
**Flag order** and ask for the status again. The shipment is fictional. Each
shopper has a separate flag and conversation.

## Run locally

From the repository root, use the compiler on this branch.

```sh
cargo build --locked
npm ci --prefix examples/agent-support
target/debug/spacepress dev examples/agent-support
```

Configure a WordPress AI Client provider with a model that supports function
calls and chat history. The provider receives the conversation and tool results.
Use sample data. The example pins Automattic Agents API 0.64.0 in
[spacepress.config.ts](spacepress.config.ts). It needs the default conversation
table store and Action Scheduler. SpacePress currently warns that this plugin is
outside its supported plugin list.

## How it works

[The named export](sp/server.ts) registers `support`. It imports
[Markdown instructions](sp/instructions.md) as text. The model can request
`findOrder` and `flagOrder`. The app checks each action as the signed-in user.
Every agent mutation requires approval and `idempotent: true`. Direct callers
of the same actions still follow the actions’ own access rules.

[The TanStack AI chat](components/Chat.tsx) reads the current conversation with
`GET /wp-json/spacepress/v1/agents/support`. POST a message to the same route
with `{"message":"Where is order 7?"}`. A pending change includes the exact
input for review. Send only `approvalId` and `decision` (`approve` or `deny`) to
resolve it. Reload with GET if a response is lost.

The request runs inline. One scheduled recovery can resume a stopped process.
The approval ID keys the mutation receipt in the same transaction as the flag.
This protects database writes during recovery. External services still need
their own idempotency guarantees.

## Test without a model

The WordPress integration suite substitutes only the provider transport.

```sh
build=$(mktemp -d)
target/debug/spacepress build examples/agent-support --out "$build" --frozen
SP_AGENT_BUILD="$build" tests/php/run.sh agents
```
