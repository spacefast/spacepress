import { Notice, Spinner } from "@wordpress/ui";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { formatErrorMessage, type SpacepressAdminClient } from "../client.js";

export type LoadState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string; error: unknown }
  | { kind: "ready"; value: T };

export function useAsyncLoad<T>(load: () => Promise<T>, deps: readonly unknown[]): LoadState<T> {
  const [state, setState] = useState<LoadState<T>>({ kind: "loading" });
  useEffect(() => {
    let active = true;
    setState({ kind: "loading" });
    load().then(
      (value) => {
        if (active) setState({ kind: "ready", value });
      },
      (error: unknown) => {
        if (active) setState({ kind: "error", message: formatErrorMessage(error), error });
      },
    );
    return () => {
      active = false;
    };
  }, deps);
  return state;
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
