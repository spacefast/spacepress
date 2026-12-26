import { createClient, type BoundClient, type ClientCache } from "spacepress/client";
import { createHooks, useLive, useMutation, useQuery, type ActionRef, type LiveActionQueryRef, type LiveQueryRef, type ReactLike } from "spacepress/react";
import { expectType, type Equal } from "./inference";

type Task = { id: number; title: string; done: boolean };

declare const api: {
  readonly tasks: {
    readonly list: (query?: { where?: { done?: boolean }; search?: string; limit?: number }) => LiveQueryRef<Task[]>;
    readonly get: (id: number) => LiveQueryRef<Task>;
    readonly count: (query?: { where?: { done?: boolean }; search?: string }) => LiveQueryRef<number>;
  };
  readonly outstanding: (input: Record<string, never>) => LiveActionQueryRef<{ rows: Task[] }>;
  readonly addTask: ActionRef<{ title: string }, Task, "mutation">;
};

// Convex-style 2-arg reactive useQuery and compatible useLive alias.
const byRef = useQuery(api.tasks.list, { search: "milk", where: { done: false }, limit: 20 });
expectType<Equal<typeof byRef.data, Task[] | undefined>>();

const skipped = useQuery(api.tasks.list, "skip");
expectType<Equal<typeof skipped.data, Task[] | undefined>>();

const byCall = useLive(api.tasks.list({ search: "milk", limit: 10 }));
expectType<Equal<typeof byCall.data, Task[] | undefined>>();

const byLiveRef = useLive(api.tasks.list, { where: { done: true } });
expectType<Equal<typeof byLiveRef.data, Task[] | undefined>>();

const countState = useQuery(api.tasks.count, { where: { done: false } });
expectType<Equal<typeof countState.data, number | undefined>>();

// Optimistic useMutation with Convex-style store helpers.
const addTask = useMutation(api.addTask, {
  optimistic(store, input) {
    const prev = store.getQuery(api.tasks.list({ where: { done: false } }));
    store.setQuery(api.tasks.list({ where: { done: false } }), [
      ...(prev ?? []),
      { id: -1, title: input.title, done: false },
    ]);
    store.updateKind("tasks", (rows) => rows);
    store.invalidate(["tasks"]);
  },
});
expectType<Equal<typeof addTask.pending, boolean>>();

// ClientCache and progressive transport options type-check cleanly.
const client: BoundClient = createClient(
  {
    name: "demo",
    app: "demo",
    abilities: { actions: {}, globals: {} },
    collections: { tasks: { path: "tasks", ability: "tasks" } },
    globals: [],
    actions: [],
    buckets: [],
  },
  { realtime: { sync: true, sse: true } },
);
const cache: ClientCache = client.cache;
declare const React: ReactLike;
const hooks = createHooks(React, client);
const outstanding = hooks.useQuery(api.outstanding({}));
expectType<Equal<typeof outstanding.data, { rows: Task[] } | undefined>>();
const save = hooks.useAction(api.addTask);
const result = save.run({ title: "Test" });
expectType<Equal<typeof result, Promise<Task>>>();
// @ts-expect-error a title is required
save.run({});
// @ts-expect-error a read is not a write
hooks.useAction(api.outstanding({}));
void [cache, addTask, countState];
