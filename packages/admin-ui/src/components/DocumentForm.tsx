import { Button, Notice } from "@wordpress/ui";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { formatErrorMessage } from "../client.js";
import { EditingObjects, type Columns, type Row } from "../model.js";
import { Fields, useFieldDrafts } from "./Fields.js";
import { useAdminClient } from "./context.js";

// Block navigation before the browser paints an edited value.
const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export type DocumentChangeHandle = {
  dirty: boolean;
  valid: boolean;
  saving: boolean;
  save: () => Promise<Row | void>;
};

export type DocumentFormProps = {
  fields: Columns;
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
  const drafts = useFieldDrafts({ fields, values, objects, editing, omit, role: client.role });
  const dirty = Object.keys(changes).length > 0;
  const hasPendingUploads = pendingUploads > 0;
  const saving = useRef(false);
  const pendingUploadsRef = useRef(0);

  const handleUploadPendingChange = useCallback((delta: 1 | -1) => {
    const next = Math.max(0, pendingUploadsRef.current + delta);
    pendingUploadsRef.current = next;
    setPendingUploads(next);
  }, []);

  const submitRef = useRef(submit);
  submitRef.current = submit;
  const disabledRef = useRef(disabled);
  disabledRef.current = disabled;
  const validRef = useRef(drafts.valid);
  validRef.current = drafts.valid;
  const editingRef = useRef(editing);
  editingRef.current = editing;
  const changesRef = useRef(changes);
  changesRef.current = changes;
  const valuesRef = useRef(values);
  valuesRef.current = values;
  const onChangeStateRef = useRef(onChangeState);
  onChangeStateRef.current = onChangeState;
  const onSavedRef = useRef(onSaved);
  onSavedRef.current = onSaved;
  const handledSavedRef = useRef<Row | null>(null);

  const saveChanges = useCallback(async (): Promise<Row | void> => {
    if (pendingUploadsRef.current > 0) {
      const message = "Wait for file uploads to finish before saving.";
      setError(message);
      throw new Error(message);
    }
    if (disabledRef.current || !validRef.current) throw new Error("Fix errors before saving.");
    if (saving.current) throw new Error("A save is already in progress.");
    saving.current = true;
    setBusy(true);
    setError("");
    setSaved(false);
    const submitted = { ...changesRef.current };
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
      return result;
    } catch (e: unknown) {
      setError(formatErrorMessage(e));
      throw e;
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }, []);

  useClientLayoutEffect(() => {
    onChangeStateRef.current?.({
      dirty: dirty || hasPendingUploads || !drafts.valid,
      valid: drafts.valid,
      saving: busy || hasPendingUploads,
      save: saveChanges,
    });
  }, [dirty, drafts.valid, busy, hasPendingUploads, saveChanges]);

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

  return (
    <form
      className="sp-ui-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (disabled || busy || pendingUploadsRef.current > 0 || !drafts.valid) return;
        void saveChanges()
          .then((result) => {
            if (result && onSaved) setPendingSaved(result);
          })
          .catch(() => undefined);
      }}
    >
      {error ? (
        <Notice.Root
          intent="error"
          spokenMessage={null}
          icon={null}
          role="alert"
          className="sp-ui-notice sp-ui-notice-error"
        >
          <span>{error}</span>
        </Notice.Root>
      ) : null}
      {saved ? (
        <Notice.Root
          intent="success"
          spokenMessage={null}
          icon={null}
          role="status"
          className="sp-ui-notice sp-ui-notice-success"
        >
          <span>Saved.</span>
        </Notice.Root>
      ) : null}
      <Fields
        fields={fields}
        values={values}
        objects={objects}
        jsonDrafts={drafts}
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
          setSaved(false);
        }}
      />
      <div className="sp-ui-form-actions">
        <Button
          focusableWhenDisabled={false}
          type="submit"
          className="sp-ui-btn sp-ui-btn-primary"
          disabled={disabled || busy || hasPendingUploads || !drafts.valid || (editing && !dirty)}
        >
          {busy ? "Saving…" : label}
        </Button>
      </div>
    </form>
  );
}
