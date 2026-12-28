import { Button, Notice, Stack, Text } from "@wordpress/ui";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";
import { formatErrorMessage } from "../client.js";
import { EditingObjects, type Collection, type Columns, type Row } from "../model.js";
import { instant } from "./DateTimeField.js";
import { Fields, fieldProblems, useFieldDrafts, type FieldGroup } from "./Fields.js";
import { useAdminClient } from "./context.js";
import { AlertNotice, useLatest } from "./ui.js";

// Block navigation before the browser paints an edited value.
const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export type DocumentChangeHandle = {
  dirty: boolean;
  valid: boolean;
  saving: boolean;
  save: () => Promise<Row | void>;
};

type DocumentHeaderProps = {
  title: string;
  back?: ReactNode;
  actions?: ReactNode;
};

export function DocumentHeader({ title, back, actions }: DocumentHeaderProps) {
  return (
    <Stack
      render={<header />}
      direction="row"
      align="center"
      justify="space-between"
      className="sp-ui-document-header"
    >
      <Stack direction="row" align="center" className="sp-ui-document-title">
        {back}
        <Text render={<h1 />} variant="heading-xl">
          {title}
        </Text>
      </Stack>
      {actions && (
        <Stack
          direction="row"
          align="center"
          role="group"
          aria-label="Document actions"
          className="sp-ui-header-actions"
        >
          {actions}
        </Stack>
      )}
    </Stack>
  );
}

export type DocumentFormProps = {
  fields: Columns;
  collection?: Pick<Collection, "title" | "slug">;
  kindType?: Collection["kindType"];
  header?: DocumentHeaderProps;
  group?: FieldGroup;
  notice?: ReactNode;
  initial: Row;
  editing: boolean;
  omit?: string[];
  disabled: boolean;
  submit: (changes: Row) => Promise<Row | void>;
  label?: string;
  onSaved?: (result: Row) => Promise<void> | void;
  /** Optional hook into a host router's unsaved-changes guard (e.g. `UnsavedChangesGuard` or `useDocumentChanges`). */
  onChangeState?: (state: DocumentChangeHandle) => void;
};

export function DocumentForm({
  fields,
  collection,
  kindType,
  header,
  group,
  notice,
  initial,
  editing,
  omit = [],
  disabled,
  submit,
  label = "Save changes",
  onSaved,
  onChangeState,
}: DocumentFormProps) {
  const client = useAdminClient();
  const [values, setValues] = useState(initial);
  const [changes, setChanges] = useState<Row>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pendingUploads, setPendingUploads] = useState(0);
  const [saved, setSaved] = useState(false);
  const [pendingSaved, setPendingSaved] = useState<Row | null>(null);
  const [objects] = useState(() => new EditingObjects());
  // Say what is still empty once someone tries to save, not while they start.
  const [attempted, setAttempted] = useState(false);
  const drafts = useFieldDrafts({
    fields,
    values,
    objects,
    editing,
    omit,
    role: client.role,
  });
  const dirty = Object.keys(changes).length > 0;
  const useRecordRevision = Boolean(collection) && !("_rev" in fields);
  const canSchedule = fields.status?.system && fields.publishedAt?.system;
  const scheduleError = useCallback(
    (row: Row, patch: Row) => {
      if (!canSchedule || row.status !== "scheduled") return "";
      // An unrelated edit leaves the existing schedule untouched, even if it has elapsed.
      if (editing && !("publishedAt" in patch) && !("status" in patch)) return "";
      const date = instant(row.publishedAt);
      if (kindType === "table") {
        return date && date.getTime() > Date.now()
          ? ""
          : "Choose a future date and time to schedule publication.";
      }
      // Core publishes immediately if the post date is less than one minute away.
      return date && date.getTime() >= Date.now() + 60_000
        ? ""
        : "Choose a date and time at least one minute in the future to schedule publication.";
    },
    [canSchedule, editing, kindType],
  );
  const scheduleMessage = scheduleError(values, changes);
  const problemsIn = (row: Row, patch: Row, complete: boolean) =>
    fieldProblems(
      { fields, values: row, objects, editing, omit, role: client.role },
      { changed: editing ? Object.keys(patch) : undefined, complete },
    );
  const problems = problemsIn(values, changes, attempted);

  const valid = drafts.valid && problems.size === 0 && !scheduleMessage;
  const showSaved = saved && valid;
  const hasPendingUploads = pendingUploads > 0;
  const saving = useRef(false);
  const pendingUploadsRef = useRef(0);

  const handleUploadPendingChange = useCallback((delta: 1 | -1) => {
    const next = Math.max(0, pendingUploadsRef.current + delta);
    pendingUploadsRef.current = next;
    setPendingUploads(next);
  }, []);

  const submitRef = useLatest(submit);
  const disabledRef = useLatest(disabled);
  const validRef = useLatest(drafts.valid);
  const problemsInRef = useLatest(problemsIn);
  const editingRef = useLatest(editing);
  // Also written by onChange and saveChanges, ahead of the render that catches up.
  const changesRef = useLatest(changes);
  const valuesRef = useLatest(values);
  const onChangeStateRef = useLatest(onChangeState);
  const onSavedRef = useLatest(onSaved);
  const handledSavedRef = useRef<Row | null>(null);

  const saveChanges = useCallback(async (): Promise<Row | void> => {
    if (pendingUploadsRef.current > 0) {
      const message = "Wait for file uploads to finish before saving.";
      setError(message);
      throw new Error(message);
    }
    if (disabledRef.current || !validRef.current) throw new Error("Fix errors before saving.");
    if (problemsInRef.current(valuesRef.current, changesRef.current, true).size > 0) {
      setAttempted(true);
      throw new Error("Fix errors before saving.");
    }
    if (saving.current) throw new Error("A save is already in progress.");
    // The clock may have advanced since the last render, including in a host's navigation guard.
    const message = scheduleError(valuesRef.current, changesRef.current);
    if (message) {
      setError(message);
      throw new Error(message);
    }
    saving.current = true;
    setBusy(true);
    setError("");
    setSaved(false);
    const submitted = { ...changesRef.current };
    // A background read can replace initial while this draft is open. Only a
    // successful save advances the revision that these changes are based on.
    const revision = valuesRef.current._rev;
    if (editingRef.current && useRecordRevision && typeof revision === "string") {
      submitted._rev = revision;
    }
    const payload = editingRef.current ? submitted : { ...valuesRef.current };
    try {
      const result = await submitRef.current(payload);
      const remaining: Row = {};
      for (const [key, value] of Object.entries(changesRef.current)) {
        if (!(key in submitted) || !Object.is(value, submitted[key])) {
          remaining[key] = value;
        }
      }
      const hasRemaining = Object.keys(remaining).length > 0;
      changesRef.current = remaining;
      setChanges(remaining);
      if (result) {
        const merged = hasRemaining ? { ...result, ...remaining } : result;
        valuesRef.current = merged;
        setValues(merged);
      }
      setSaved(!hasRemaining);
      setAttempted(false);
      return result;
    } catch (e: unknown) {
      setError(formatErrorMessage(e));
      throw e;
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }, [scheduleError, useRecordRevision]);

  useClientLayoutEffect(() => {
    onChangeStateRef.current?.({
      dirty: dirty || hasPendingUploads || !drafts.valid,
      valid,
      saving: busy || hasPendingUploads,
      save: saveChanges,
    });
  }, [dirty, drafts.valid, valid, busy, hasPendingUploads, saveChanges]);

  useEffect(() => {
    if (
      !pendingSaved ||
      !onSavedRef.current ||
      dirty ||
      busy ||
      hasPendingUploads ||
      !drafts.valid
    ) {
      return;
    }
    if (handledSavedRef.current === pendingSaved) return;
    handledSavedRef.current = pendingSaved;
    setPendingSaved(null);
    void Promise.resolve()
      .then(() => onSavedRef.current?.(pendingSaved))
      .catch((err: unknown) => setError(formatErrorMessage(err)));
  }, [pendingSaved, dirty, busy, hasPendingUploads, drafts.valid]);

  const action = (
    <Button
      focusableWhenDisabled={false}
      type="submit"
      {...buttonProps("primary")}
      loading={busy}
      loadingAnnouncement="Saving…"
      disabled={disabled || busy || hasPendingUploads || !valid || (editing && !dirty)}
    >
      {label}
    </Button>
  );
  return (
    <form
      className={header ? "sp-ui-form sp-ui-document" : "sp-ui-form"}
      onSubmit={(e) => {
        e.preventDefault();
        if (disabled || busy || pendingUploadsRef.current > 0 || !valid) return;
        void saveChanges()
          .then((result) => {
            if (result && onSaved) setPendingSaved(result);
          })
          .catch(() => undefined);
      }}
    >
      {header && (
        <DocumentHeader
          {...header}
          actions={
            <>
              {showSaved && (
                <Notice.Root
                  intent="success"
                  icon={null}
                  role="status"
                  className="sp-ui-notice sp-ui-saved"
                >
                  <span>Saved.</span>
                </Notice.Root>
              )}
              {header.actions}
              {action}
            </>
          }
        />
      )}
      <div className={header ? "sp-ui-document-content" : "sp-ui-form-content"}>
        {notice}
        {scheduleMessage || error || (attempted && problems.size > 0) ? (
          <AlertNotice intent="error">
            <span>{scheduleMessage || error || "Fix the marked fields before saving."}</span>
          </AlertNotice>
        ) : null}
        {showSaved && !header ? (
          <Notice.Root
            intent="success"
            icon={null}
            role="status"
            className="sp-ui-notice sp-ui-notice-success"
          >
            <span>Saved.</span>
          </Notice.Root>
        ) : null}
        <Fields
          fields={fields}
          collection={collection}
          group={group}
          values={values}
          objects={objects}
          jsonDrafts={drafts}
          problems={problems}
          editing={editing}
          omit={omit}
          disabled={disabled || busy}
          onUploadPendingChange={handleUploadPendingChange}
          onChange={(key, v) => {
            const nextValues = { ...valuesRef.current, [key]: v };
            valuesRef.current = nextValues;
            const nextChanges = { ...changesRef.current, [key]: v };
            changesRef.current = nextChanges;
            setValues(nextValues);
            setChanges(nextChanges);
            if (scheduleMessage) setError("");
            setSaved(false);
          }}
        />
      </div>
      {!header && <div className="sp-ui-form-actions">{action}</div>}
    </form>
  );
}
