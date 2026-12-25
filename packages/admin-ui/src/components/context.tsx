import { Spinner } from "@wordpress/ui";
import { createContext, useContext, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";

import { formatErrorMessage, type SpacepressAdminClient } from "../client.js";
import type { Column } from "../model.js";
import { AlertNotice } from "./ui.js";

export type LoadState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string; error: unknown }
  | { kind: "ready"; value: T };

export function useAsyncLoad<T>(
  load: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[],
  enabled = true,
): LoadState<T> {
  const request = useMemo(
    () => enabled ? (signal: AbortSignal) => load(signal) : null,
    [enabled, ...deps],
  );
  const [result, setResult] = useState<{ request: typeof request; state: LoadState<T> }>();
  useEffect(() => {
    if (!request) return;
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

export type RichTextFieldProps = {
  column: Column;
  value: string;
  disabled: boolean;
  invalid: boolean;
  onChange: (value: string) => void;
};

const RichTextContext = createContext<ComponentType<RichTextFieldProps> | null>(null);

/** The host's rich text control, or null to edit HTML. */
export const useRichTextField = () => useContext(RichTextContext);

export function AdminClientProvider({
  client,
  richText = null,
  children,
}: {
  client: SpacepressAdminClient;
  /**
   * Edits rich text visually: `lazy(() => import("@spacepress/admin-ui/rich-text"))`. The
   * editor is large, so it is the host that loads it, and only a form with rich text does.
   */
  richText?: ComponentType<RichTextFieldProps> | null;
  children: ReactNode;
}) {
  return (
    <AdminClientContext.Provider value={client}>
      <RichTextContext.Provider value={richText}>{children}</RichTextContext.Provider>
    </AdminClientContext.Provider>
  );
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
      <AlertNotice intent="error">
        <span>{state.message}</span>
      </AlertNotice>
    );
  }
  return (
    <div role="status" className="sp-ui-loading">
      <Spinner aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}
