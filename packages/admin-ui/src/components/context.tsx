import { Notice, Spinner } from "@wordpress/ui";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { formatErrorMessage, type SpacepressAdminClient } from "../client.js";

export type LoadState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string; error: unknown }
  | { kind: "ready"; value: T };

export function useAsyncLoad<T>(
  load: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[],
): LoadState<T> {
  const request = useMemo(() => (signal: AbortSignal) => load(signal), deps);
  const [result, setResult] = useState<{ request: typeof request; state: LoadState<T> }>();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    request(signal).then(
      (value) => {
        if (!signal.aborted) setResult({ request, state: { kind: "ready", value } });
      },
      (error: unknown) => {
        if (!signal.aborted) {
          setResult({
            request,
            state: { kind: "error", message: formatErrorMessage(error), error },
          });
        }
      },
    );
    return () => controller.abort();
  }, [request]);
  // Never paint the previous collection's rows before the effect runs.
  return result?.request === request ? result.state : { kind: "loading" };
}

const AdminClientContext = createContext<SpacepressAdminClient | null>(null);

export function AdminClientProvider({
  client,
  children,
}: {
  client: SpacepressAdminClient;
  children: ReactNode;
}) {
  return <AdminClientContext.Provider value={client}>{children}</AdminClientContext.Provider>;
}

export function useAdminClient(): SpacepressAdminClient {
  const client = useContext(AdminClientContext);
  if (!client) {
    throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");
  }
  return client;
}

export function LoadingState({ state }: { state: LoadState<unknown> }) {
  if (state.kind === "error") {
    return (
      <Notice.Root
        intent="error"
        spokenMessage={null}
        icon={null}
        role="alert"
        className="sp-ui-notice sp-ui-notice-error"
      >
        <span>{state.message}</span>
      </Notice.Root>
    );
  }
  return (
    <div role="status" className="sp-ui-loading">
      <Spinner aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}
