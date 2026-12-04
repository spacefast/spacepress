import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { formatErrorMessage } from "../client";
import { EditingObjects, type Columns, type Row } from "../model";
import { Fields, useFieldDrafts } from "./Fields";
import { useAdminClient } from "./context";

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
  const [saved, setSaved] = useState(false);
  const [pendingSaved, setPendingSaved] = useState<Row | null>(null);
  const [objects] = useState(() => new EditingObjects());
  const drafts = useFieldDrafts({ fields, values, objects, editing, omit, role: client.role });
  const dirty = Object.keys(changes).length > 0;
  const saving = useRef(false);

  const saveChanges = useCallback(async (): Promise<Row | void> => {
    if (disabled || !drafts.valid) throw new Error("Fix errors before saving.");
    if (saving.current) throw new Error("A save is already in progress.");
    saving.current = true;
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const result = await submit(editing ? changes : values);
      if (result) setValues(result);
      setChanges({});
      setSaved(true);
      return result;
    } catch (e: unknown) {
      setError(formatErrorMessage(e));
      throw e;
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }, [disabled, drafts.valid, submit, editing, changes, values]);

  useLayoutEffect(() => {
    onChangeState?.({ dirty, valid: drafts.valid, saving: busy, save: saveChanges });
  }, [onChangeState, dirty, drafts.valid, busy, saveChanges]);

  useEffect(() => {
    if (!pendingSaved || !onSaved || dirty || busy || !drafts.valid) return;
    setPendingSaved(null);
    void Promise.resolve(onSaved(pendingSaved)).catch((err: unknown) =>
      setError(formatErrorMessage(err)),
    );
  }, [pendingSaved, onSaved, dirty, busy, drafts.valid]);

  return (
    <form
      className="sp-ui-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (disabled || busy || !drafts.valid) return;
        void saveChanges()
          .then((result) => {
            if (result && onSaved) setPendingSaved(result);
          })
          .catch(() => undefined);
      }}
    >
      {error ? (
        <div role="alert" className="sp-ui-notice sp-ui-notice-error">
          <span>{error}</span>
        </div>
      ) : null}
      {saved ? (
        <div role="status" className="sp-ui-notice sp-ui-notice-success">
          <span>Saved.</span>
        </div>
      ) : null}
      <Fields
        fields={fields}
        values={values}
        objects={objects}
        jsonDrafts={drafts}
        editing={editing}
        omit={omit}
        disabled={disabled || busy}
        onChange={(key, v) => {
          setValues((prev) => ({ ...prev, [key]: v }));
          setChanges((prev) => ({ ...prev, [key]: v }));
          setSaved(false);
        }}
      />
      <div className="sp-ui-form-actions">
        <button
          type="submit"
          className="sp-ui-btn sp-ui-btn-primary"
          disabled={disabled || busy || !drafts.valid || (editing && !dirty)}
        >
          {busy ? "Saving…" : label}
        </button>
      </div>
    </form>
  );
}
