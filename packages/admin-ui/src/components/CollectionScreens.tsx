import { arrowLeft } from "@wordpress/icons";
import { Button, Icon, Link, LinkButton, Notice } from "@wordpress/ui";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { AdminApiError } from "../client.js";
import { allowed, defaults, singularLabel, type Collection, type Row } from "../model.js";
import { DocumentForm, DocumentHeader, type DocumentChangeHandle } from "./DocumentForm.js";
import { LoadingState, useAdminClient, useAsyncLoad, type LoadState } from "./context.js";

function documentHeader(
  c: Collection,
  editing: boolean,
  {
    onBack,
    backHref,
    headerActions,
  }: Pick<EditDocumentProps, "onBack" | "backHref" | "headerActions">,
) {
  const title = `${editing ? "Edit" : "New"} ${singularLabel(c)}`;
  const label = `Back to ${c.label}`;
  const icon = (
    <>
      <Icon icon={arrowLeft} size={20} aria-hidden />
      <span className="sp-ui-sr-only">{label}</span>
    </>
  );
  const props = {
    title: label,
    className: "sp-ui-document-back",
    variant: "minimal",
    tone: "neutral",
  } as const;
  const back =
    onBack &&
    (backHref ? (
      <LinkButton
        {...props}
        href={backHref}
        onClick={(event) => {
          if (
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey &&
            event.button === 0
          ) {
            event.preventDefault();
            onBack();
          }
        }}
      >
        {icon}
      </LinkButton>
    ) : (
      <Button {...props} type="button" onClick={onBack}>
        {icon}
      </Button>
    ));
  return { title, back, actions: headerActions };
}

function publishingGroup(c: Collection) {
  const keys = ["status", "publishedAt"].filter((key) => c.columns[key]?.system);
  return keys.length ? { legend: "Publishing", keys } : undefined;
}

export function CollectionOverview({
  onSelectCollection,
  getCollectionHref,
  readable,
  refreshSchema = false,
}: {
  onSelectCollection: (collection: string) => void;
  getCollectionHref?: (collection: string) => string | undefined;
  readable?: string[];
  /** When true, bypasses the client's cached schema on mount so schema edits appear immediately. */
  refreshSchema?: boolean;
}) {
  const client = useAdminClient();
  const state = useAsyncLoad(
    () => client.schema({ force: refreshSchema }),
    [client, refreshSchema],
  );
  const allowedList = readable ?? client.readable;

  return (
    <div className="sp-ui-root sp-ui-page">
      <header className="sp-ui-header">
        <div className="sp-ui-header-text">
          <h1 className="sp-ui-title">Collections</h1>
          <p className="sp-ui-subtitle">Your app’s content and data.</p>
        </div>
      </header>
      <div className="sp-ui-body">
        {state.kind !== "ready" ? (
          <LoadingState state={state} />
        ) : (
          <div className="sp-ui-cards">
            {Object.values(state.value.collections)
              .filter((c) => !allowedList || allowedList.includes(c.name))
              .map((c) => {
                const href = getCollectionHref?.(c.name);
                const content = (
                  <>
                    <h2>{c.label}</h2>
                    {c.ui?.description ? <p>{c.ui.description}</p> : null}
                    <span className="sp-ui-card-meta">{Object.keys(c.columns).length} fields</span>
                  </>
                );
                return href ? (
                  <Link
                    variant="unstyled"
                    key={c.name}
                    href={href}
                    className="sp-ui-card"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onSelectCollection(c.name);
                      }
                    }}
                  >
                    {content}
                  </Link>
                ) : (
                  <Button
                    variant="unstyled"
                    key={c.name}
                    type="button"
                    className="sp-ui-card"
                    onClick={() => onSelectCollection(c.name)}
                  >
                    {content}
                  </Button>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

export function NewDocumentView({
  collection: c,
  onBack,
  backHref,
  onCreated,
  onChangeState,
  headerActions,
}: {
  collection: Collection;
  /** Omit when the host already supplies a link back to the collection. */
  onBack?: () => void;
  backHref?: string;
  onCreated: (row: Row) => Promise<void> | void;
  onChangeState?: (state: DocumentChangeHandle) => void;
  headerActions?: ReactNode;
}) {
  const client = useAdminClient();
  const singular = singularLabel(c);
  const canCreate = allowed(c.access.create, client.role);
  const [createdRow, setCreatedRow] = useState<Row | null>(null);
  const createdRowRef = useRef<Row | null>(null);
  useEffect(() => {
    createdRowRef.current = null;
    setCreatedRow(null);
  }, [c.name]);
  const submit = useCallback(
    async (values: Row) => {
      if (createdRowRef.current) {
        return createdRowRef.current;
      }
      const result = await client.save(c, values);
      createdRowRef.current = result;
      setCreatedRow(result);
      return result;
    },
    [client, c],
  );
  const initial = defaults(c.columns, (column) => allowed(column.create, client.role));
  if (
    c.columns.status?.system &&
    !c.columns.status.generated &&
    c.columns.status.options.includes("draft") &&
    allowed(c.columns.status.create, client.role)
  ) {
    initial.status = "draft";
  }

  return (
    <div className="sp-ui-root sp-ui-page">
      <DocumentForm
        key={c.name}
        header={documentHeader(c, false, { onBack, backHref, headerActions })}
        group={publishingGroup(c)}
        kindType={c.kindType}
        notice={
          !canCreate ? (
            <Notice.Root
              intent="warning"
              spokenMessage={null}
              icon={null}
              role="alert"
              className="sp-ui-notice sp-ui-notice-warning"
            >
              <span>You cannot create records in this collection.</span>
            </Notice.Root>
          ) : null
        }
        fields={c.columns}
        initial={initial}
        editing={false}
        omit={[c.primaryKey]}
        disabled={!canCreate || createdRow !== null}
        label={`Create ${singular}`}
        submit={submit}
        onSaved={onCreated}
        onChangeState={onChangeState}
      />
    </div>
  );
}

export type EditDocumentProps = {
  collection: Collection;
  id: string;
  /** Omit when the host already supplies a link back to the collection. */
  onBack?: () => void;
  backHref?: string;
  /** Called when the record requires Gutenberg instead of the schema form. */
  onNativeEditorRequired?: (row: Row) => ReactNode;
  onChangeState?: (state: DocumentChangeHandle) => void;
  headerActions?: ReactNode;
};

export function EditDocumentView(props: EditDocumentProps) {
  const client = useAdminClient();
  const { collection, id } = props;
  const state = useAsyncLoad(
    (signal) => client.read(collection, id, signal),
    [client, collection, id],
  );
  return <EditDocumentContent {...props} state={state} />;
}

/** Hosts with a query cache can supply the record used to choose the editor. */
export function EditDocumentContent({
  collection: c,
  id,
  onBack,
  backHref,
  onNativeEditorRequired,
  onChangeState,
  headerActions,
  state,
}: EditDocumentProps & { state: LoadState<{ row: Row; editable: boolean }> }) {
  const client = useAdminClient();
  const submit = useCallback((changes: Row) => client.save(c, changes, id), [client, c, id]);

  const header = documentHeader(c, true, { onBack, backHref, headerActions });
  if (state.kind !== "ready") {
    return (
      <div className="sp-ui-root sp-ui-page">
        <DocumentHeader
          {...header}
          actions={
            state.kind === "loading" && (
              <span className="sp-ui-placeholder sp-ui-placeholder-action" />
            )
          }
        />
        <LoadingState state={state} />
      </div>
    );
  }

  const { row, editable } = state.value;
  if (onNativeEditorRequired && client.usesNativeEditor(c, row, editable)) {
    return <>{onNativeEditorRequired(row)}</>;
  }

  return (
    <div className="sp-ui-root sp-ui-page">
      <DocumentForm
        header={header}
        group={publishingGroup(c)}
        kindType={c.kindType}
        key={`${c.name}/${id}`}
        fields={c.columns}
        initial={row}
        editing
        omit={[c.primaryKey]}
        disabled={!editable}
        submit={submit}
        onChangeState={onChangeState}
      />
    </div>
  );
}

export function GlobalsOverview({
  onSelectGlobal,
  getGlobalHref,
  refreshSchema = false,
}: {
  onSelectGlobal: (name: string) => void;
  getGlobalHref?: (name: string) => string | undefined;
  /** When true, bypasses the client's cached schema on mount so schema edits appear immediately. */
  refreshSchema?: boolean;
}) {
  const client = useAdminClient();
  const state = useAsyncLoad(async () => {
    const s = await client.schema({ force: refreshSchema });
    return (
      await Promise.all(
        Object.entries(s.globals).map(async ([name, g]) => {
          try {
            await client.readGlobal(name);
            return { name, label: g.label, description: g.ui?.description };
          } catch (error: unknown) {
            if (error instanceof AdminApiError && (error.status === 401 || error.status === 403)) {
              return null;
            }
            throw error;
          }
        }),
      )
    ).filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [client, refreshSchema]);

  return (
    <div className="sp-ui-root sp-ui-page">
      <header className="sp-ui-header">
        <div className="sp-ui-header-text">
          <h1 className="sp-ui-title">Globals</h1>
          <p className="sp-ui-subtitle">Shared settings and content.</p>
        </div>
      </header>
      <div className="sp-ui-body">
        {state.kind !== "ready" ? (
          <LoadingState state={state} />
        ) : (
          <div className="sp-ui-cards">
            {state.value.map((g) => {
              const href = getGlobalHref?.(g.name);
              const content = (
                <>
                  <h2>{g.label}</h2>
                  {g.description ? <p>{g.description}</p> : null}
                </>
              );
              return href ? (
                <Link
                  variant="unstyled"
                  key={g.name}
                  href={href}
                  className="sp-ui-card"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onSelectGlobal(g.name);
                    }
                  }}
                >
                  {content}
                </Link>
              ) : (
                <Button
                  variant="unstyled"
                  key={g.name}
                  type="button"
                  className="sp-ui-card"
                  onClick={() => onSelectGlobal(g.name)}
                >
                  {content}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function GlobalDocumentView({
  name,
  onChangeState,
  refreshSchema = false,
}: {
  name: string;
  onChangeState?: (state: DocumentChangeHandle) => void;
  /** When true, bypasses the client's cached schema on mount so schema edits appear immediately. */
  refreshSchema?: boolean;
}) {
  const client = useAdminClient();
  const state = useAsyncLoad(async () => {
    const g = (await client.schema({ force: refreshSchema })).globals[name];
    if (!g) throw new Error("Global not found.");
    return { g, row: await client.readGlobal(name) };
  }, [client, name, refreshSchema]);
  const submit = useCallback((changes: Row) => client.saveGlobal(name, changes), [client, name]);

  if (state.kind !== "ready") {
    return (
      <div className="sp-ui-root sp-ui-page">
        <header className="sp-ui-header">
          <div className="sp-ui-header-text">
            <h1 className="sp-ui-title">Global</h1>
          </div>
        </header>
        <LoadingState state={state} />
      </div>
    );
  }

  const { g, row } = state.value;
  return (
    <div className="sp-ui-root sp-ui-page">
      <header className="sp-ui-header">
        <div className="sp-ui-header-text">
          <h1 className="sp-ui-title">{g.label}</h1>
          {g.ui?.description ? <p className="sp-ui-subtitle">{g.ui.description}</p> : null}
        </div>
      </header>
      <div className="sp-ui-body is-constrained">
        <DocumentForm
          key={name}
          fields={g.fields}
          initial={row}
          editing
          disabled={!allowed(g.access.update, client.role)}
          submit={submit}
          onChangeState={onChangeState}
        />
      </div>
    </div>
  );
}
