import {
  Button,
  Checkbox,
  Combobox,
  Field,
  Fieldset,
  Input,
  InputControl,
  Link,
  SearchableChipSelectControl,
  Select,
  Textarea,
  TextareaControl,
} from "@wordpress/ui";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";
import { formatErrorMessage } from "../client.js";
import {
  EditingObjects,
  allowed,
  defaults,
  isRow,
  postStatusLabel,
  object,
  safeHref,
  text,
  visible,
  type Collection,
  type Column,
  type Columns,
  type Row,
} from "../model.js";
import { useAdminClient, useAsyncLoad } from "./context.js";
import { DateTimeField } from "./DateTimeField.js";
import { AlertNotice, useLatest } from "./ui.js";

function scalar(v: unknown): string {
  return typeof v === "string" || typeof v === "number" ? String(v) : "";
}

export type FieldDrafts = {
  drafts: ReadonlyMap<string, string>;
  change: (path: string, source?: string) => void;
  valid: boolean;
};

type FieldState = {
  objects: EditingObjects;
  operation: "create" | "update";
  validation: FieldDrafts;
  role: string;
  onUploadPendingChange?: (delta: 1 | -1) => void;
};

export type FieldTree = {
  fields: Columns;
  values: Row;
  objects: EditingObjects;
  editing?: boolean;
  omit?: string[];
  path?: string;
  role?: string;
};

/** Create forms check a column's create rule, edit forms its update rule. */
function canWrite(c: Column, operation: FieldState["operation"], role: string): boolean {
  return allowed(operation === "create" ? c.create : c.write, role);
}

function shownFields(
  fields: Columns,
  values: Row,
  editing: boolean,
  operation: FieldState["operation"],
  role: string,
  omit: string[] = [],
) {
  return Object.entries(fields).filter(
    ([key, c]) =>
      !omit.includes(key) &&
      !c.generated &&
      (editing ? key in values : allowed(operation === "create" ? c.create : c.read, role)) &&
      visible(c.showIf, values),
  );
}

function rowPath(path: string, row: Row, column: Column, objects: EditingObjects): string {
  const layoutPart =
    column.type === "blocks"
      ? `${encodeURIComponent(text(row.layout) ?? Object.keys(column.layouts)[0] ?? "")}/`
      : "";
  return `${path}/${objects.key(row)}/${layoutPart}`;
}

function draftPaths(
  tree: FieldTree,
  paths = new Set<string>(),
  operation: FieldState["operation"] = tree.editing === false ? "create" : "update",
): Set<string> {
  const { fields, values, objects, editing = true, omit, path = "", role = "subscriber" } = tree;
  for (const [key, c] of shownFields(fields, values, editing, operation, role, omit)) {
    const field = `${path}${key}`;
    const value = values[key];
    if (c.type === "json" || c.type === "slug") {
      paths.add(field);
    } else if (c.type === "group") {
      const row = isRow(value) ? value : {};
      draftPaths(
        {
          fields: c.fields,
          values: row,
          objects,
          editing: editing && value != null && !objects.isNew(row),
          path: `${field}/`,
          role,
        },
        paths,
        operation,
      );
    } else if ((c.type === "repeater" || c.type === "blocks") && Array.isArray(value)) {
      for (const item of value) {
        const row = object(item);
        const layout = text(row.layout) ?? Object.keys(c.layouts)[0] ?? "";
        draftPaths(
          {
            fields: c.type === "blocks" ? (c.layouts[layout] ?? {}) : c.fields,
            values: row,
            objects,
            editing: editing && !objects.isNew(row),
            path: rowPath(field, row, c, objects),
            role,
          },
          paths,
          operation,
        );
      }
    }
  }
  return paths;
}

/** Retain invalid input only while its field is part of the active document. */
export function useFieldDrafts(tree?: FieldTree): FieldDrafts {
  const [drafts, setDrafts] = useState(() => new Map<string, string>());
  // Walking the field tree is only needed when there is a draft to prune.
  let current = drafts;
  if (tree && drafts.size > 0) {
    const paths = draftPaths(tree);
    current = new Map([...drafts].filter(([p]) => paths.has(p)));
  }
  if (current.size !== drafts.size) setDrafts(current);
  const change = useCallback((path: string, source?: string) => {
    setDrafts((previous) => {
      const next = new Map(previous);
      if (source === undefined) next.delete(path);
      else next.set(path, source);
      return next;
    });
  }, []);
  return { drafts: current, change, valid: current.size === 0 };
}

const EditingState = createContext<FieldState | null>(null);

function ReferenceField({
  column,
  value,
  onChange,
  disabled,
}: {
  column: Column;
  value: unknown;
  onChange: (v: unknown) => void;
  disabled: boolean;
}) {
  const client = useAdminClient();
  const [query, setQuery] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [opened, setOpened] = useState(0);
  const [picked, setPicked] = useState<{
    client: typeof client;
    reference: Column["reference"];
    option: { value: string; label: string };
  }>();
  useEffect(() => {
    if (!query) {
      setSearch("");
      return;
    }
    const timer = setTimeout(() => setSearch(query), 250);
    return () => clearTimeout(timer);
  }, [query]);
  const options = useAsyncLoad(
    async (signal) => {
      if (column.reference) {
        const ref = column.reference;
        const target = await client.collectionSpec(ref.collection);
        const result = await client.list(target, { page: 1, perPage: 30, search }, signal);
        return result.rows.flatMap((r) => {
          const key = r[ref.column];
          if (typeof key !== "string" && typeof key !== "number") return [];
          return [
            {
              value: String(key),
              label:
                target.title && r[target.title] != null
                  ? scalar(r[target.title])
                  : `#${scalar(r[target.primaryKey])}`,
            },
          ];
        });
      }
      return client.searchMedia(search, signal);
    },
    [client, column.reference?.collection, column.reference?.column, search, opened],
  );

  const selected = scalar(value);
  const choices = options.kind === "ready" && search === (query ?? "") ? options.value : [];
  // Closing a search or reopening reloads page one, which may never include the picked row.
  // Only keep the label for this value and source, and prefer fresher results.
  const retained =
    picked?.client === client &&
    picked.reference?.collection === column.reference?.collection &&
    picked.reference?.column === column.reference?.column &&
    picked.option.value === selected
      ? picked.option
      : undefined;
  const match = choices.find((o) => o.value === selected);
  if (picked && !retained) setPicked(undefined);
  else if (match && match.label !== retained?.label) {
    setPicked({ client, reference: column.reference, option: match });
  }
  const selectedOption = match ?? retained ??
    (value != null ? { value: selected, label: `#${selected} (current)` } : null);
  const all = selectedOption && !match ? [selectedOption, ...choices] : choices;
  const parseValue = (raw: string): unknown => {
    if (raw === "") return null;
    if (column.type === "integer" || column.type === "media" || column.type === "mediaList") {
      return Number(raw);
    }
    return raw;
  };

  return (
    <Field.Root className="sp-ui-field" disabled={disabled}>
      <Field.Label className="sp-ui-label">{column.label}</Field.Label>
      <Combobox.Root
        items={all}
        filter={null}
        value={selectedOption}
        inputValue={query ?? selectedOption?.label ?? ""}
        isItemEqualToValue={(a, b) => a.value === b.value}
        onInputValueChange={(next, { reason }) => {
          if (reason === "input-change") setQuery(next);
          else if (reason === "clear-press") setQuery(null);
        }}
        onOpenChange={(open) => {
          if (!open) setQuery(null);
          // Records and media can be added after the form loads, so ask again.
          else setOpened((count) => count + 1);
        }}
        onValueChange={(next, details) => {
          if (details.reason === "escape-key") return details.cancel();
          setPicked(next ? { client, reference: column.reference, option: next } : undefined);
          onChange(next ? parseValue(next.value) : null);
        }}
      >
        <Combobox.InputGroup className="sp-ui-combobox">
          <Combobox.Input
            className="sp-ui-input"
            placeholder={`Search ${column.label.toLowerCase()}…`}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                event.currentTarget.getAttribute("aria-expanded") === "true"
              ) {
                event.preventDefault();
              }
            }}
          />
          <Combobox.Clear className="sp-ui-combobox-clear" aria-label={`Clear ${column.label}`} />
        </Combobox.InputGroup>
        <Combobox.Popup className="sp-ui-root sp-ui-menu">
          <Combobox.Empty>
            {options.kind === "loading" || search !== (query ?? "")
              ? "Searching…"
              : "No matching records"}
          </Combobox.Empty>
          <Combobox.List aria-label={column.label}>
            <Combobox.ListBody>
              <Combobox.Collection>
                {(option: { value: string; label: string }) => (
                  <Combobox.Item key={option.value} value={option}>
                    <Combobox.ItemLabel>{option.label}</Combobox.ItemLabel>
                  </Combobox.Item>
                )}
              </Combobox.Collection>
            </Combobox.ListBody>
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
      <Field.Description className="sp-ui-help">
        {column.help || "Search readable records. Clear to remove the reference."}
      </Field.Description>
      {options.kind === "error" ? (
        <AlertNotice intent="warning">
          <span>{options.message}</span>
        </AlertNotice>
      ) : null}
    </Field.Root>
  );
}

function FileField({
  column,
  value,
  onChange,
  disabled,
}: {
  column: Column;
  value: unknown;
  onChange: (v: unknown) => void;
  disabled: boolean;
}) {
  const client = useAdminClient();
  const notifyUploadPendingRef = useLatest(useContext(EditingState)?.onUploadPendingChange);
  const onChangeRef = useLatest(onChange);
  const inFlightRef = useRef(0);
  const mountedRef = useRef(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bucket = column.bucket ?? "";
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const remaining = inFlightRef.current;
      if (remaining > 0) {
        inFlightRef.current = 0;
        for (let i = 0; i < remaining; i++) {
          notifyUploadPendingRef.current?.(-1);
        }
      }
    };
  }, []);

  const state = useAsyncLoad(
    async () => (value == null ? null : client.getFile(bucket, String(value))),
    [client, bucket, value],
  );

  const fileUrl = state.kind === "ready" && state.value ? safeHref(state.value.url) : undefined;
  const fileLabel =
    state.kind === "ready" && state.value
      ? (text(state.value.filename) ?? `File #${String(value)}`)
      : undefined;

  return (
    <Fieldset.Root className="sp-ui-fieldset" disabled={disabled || busy}>
      <Fieldset.Legend className="sp-ui-fieldset-title">{column.label}</Fieldset.Legend>
      {column.help ? <p className="sp-ui-help">{column.help}</p> : null}
      {fileLabel ? (
        <p className="sp-ui-help">
          {fileUrl ? (
            <Link variant="unstyled" href={fileUrl} openInNewTab rel="noopener noreferrer">
              {fileLabel}
            </Link>
          ) : (
            <span>{fileLabel}</span>
          )}
        </p>
      ) : null}
      {state.kind === "error" ? (
        <AlertNotice intent="warning">
          <span>{state.message}</span>
        </AlertNotice>
      ) : null}
      {error ? (
        <AlertNotice intent="error">
          <span>{error}</span>
        </AlertNotice>
      ) : null}
      <div className="sp-ui-form-actions">
        <Button
          focusableWhenDisabled={false}
          type="button"
          {...buttonProps("secondary")}
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "Uploading…" : value == null ? "Upload file" : "Replace file"}
        </Button>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          tabIndex={-1}
          aria-hidden="true"
          className="sp-ui-sr-only"
          disabled={disabled || busy}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            event.target.value = "";
            setBusy(true);
            setError("");
            inFlightRef.current += 1;
            notifyUploadPendingRef.current?.(1);
            void (async () => {
              try {
                const row = await client.uploadFile(bucket, file);
                if (typeof row.id !== "number") {
                  throw new Error("The upload returned no file identity.");
                }
                if (mountedRef.current) {
                  onChangeRef.current(row.id);
                }
              } catch (e: unknown) {
                if (mountedRef.current) {
                  setError(formatErrorMessage(e));
                }
              } finally {
                if (inFlightRef.current > 0) {
                  inFlightRef.current -= 1;
                  notifyUploadPendingRef.current?.(-1);
                }
                if (mountedRef.current) {
                  setBusy(false);
                }
              }
            })();
          }}
        />
        {value != null ? (
          <Button
            focusableWhenDisabled={false}
            type="button"
            {...buttonProps("ghost")}
            disabled={disabled || busy}
            onClick={() => onChange(null)}
          >
            Clear reference
          </Button>
        ) : null}
      </div>
    </Fieldset.Root>
  );
}

function JsonField({
  column,
  value,
  onChange,
  disabled,
  path,
}: {
  column: Column;
  value: unknown;
  onChange: (v: unknown) => void;
  disabled: boolean;
  path: string;
}) {
  const id = useId();
  const validation = useContext(EditingState)?.validation;
  const serialized = useMemo(() => JSON.stringify(value ?? null), [value]);
  const [accepted, setAccepted] = useState(() => ({
    value: serialized,
    source: JSON.stringify(value ?? null, null, 2),
  }));
  // Keep the user's own formatting until the value changes from outside.
  const formatted =
    accepted.value === serialized ? accepted.source : JSON.stringify(value ?? null, null, 2);
  if (accepted.value !== serialized) setAccepted({ value: serialized, source: formatted });
  const source = validation?.drafts.get(path) ?? formatted;
  const invalid = validation?.drafts.has(path) ?? false;
  return (
    <Field.Root className="sp-ui-field sp-ui-json">
      <Field.Label className="sp-ui-label">{column.label}</Field.Label>
      <Textarea
        className="sp-ui-textarea is-mono"
        value={source}
        disabled={disabled}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-help ${id}-error` : `${id}-help`}
        ref={(element) =>
          element?.setCustomValidity(invalid ? "Enter valid JSON before saving." : "")
        }
        rows={8}
        onChange={(e) => {
          const v = e.target.value;
          try {
            const parsed: unknown = JSON.parse(v);
            setAccepted({ value: JSON.stringify(parsed), source: v });
            onChange(parsed);
            validation?.change(path);
            e.target.setCustomValidity("");
          } catch {
            validation?.change(path, v);
            e.target.setCustomValidity("Enter valid JSON before saving.");
          }
        }}
      />
      {invalid ? (
        <span id={`${id}-error`} role="alert" className="sp-ui-field-error">
          Enter valid JSON before saving.
        </span>
      ) : null}
      <Field.Description id={`${id}-help`} className="sp-ui-help">{column.help || "JSON value"}</Field.Description>
    </Field.Root>
  );
}

function SelectField({
  label,
  description,
  options,
  value,
  disabled,
  required,
  status = false,
  onChange,
}: {
  label: string;
  description?: string;
  options: string[];
  value: string;
  disabled: boolean;
  required: boolean;
  status?: boolean;
  onChange: (value: string) => void;
}) {
  const optionLabel = (option: string) => (status ? postStatusLabel(option) : option);
  return (
    <Field.Root className={status ? "sp-ui-field sp-ui-status" : "sp-ui-field"} disabled={disabled}>
      <Field.Label className="sp-ui-label">{label}</Field.Label>
      <Select.Root
        required={required}
        value={value || null}
        onValueChange={(next) => onChange(next ?? "")}
      >
        <Select.Trigger className="sp-ui-input" placeholder="—">
          {value ? optionLabel(value) : "—"}
        </Select.Trigger>
        <Select.Popup className="sp-ui-root sp-ui-menu">
          {!required ? (
            <Select.Item value={null}>
              <Select.ItemLabel>—</Select.ItemLabel>
            </Select.Item>
          ) : null}
          {options.map((option) => (
            <Select.Item key={option} value={option}>
              <Select.ItemLabel>{optionLabel(option)}</Select.ItemLabel>
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
      {description ? (
        <Field.Description className="sp-ui-help">{description}</Field.Description>
      ) : null}
    </Field.Root>
  );
}

function SlugField({
  column,
  path,
  value,
  source,
  disabled,
  onChange,
}: {
  column: Column;
  path: string;
  value: string;
  source?: { label: string; value: string };
  disabled: boolean;
  onChange: (value: string | null) => void;
}) {
  const errorId = useId();
  const validation = useContext(EditingState)?.validation;
  const draft = validation?.drafts.get(path);
  const strict = column.type === "slug";
  // A suggestion is an explicit edit. Never rewrite a saved slug when the
  // title changes, or predict the final permalink and its uniqueness suffix.
  const suggestion = source?.value.normalize("NFKD").replace(/\p{Mark}/gu, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-/, "")
    .slice(0, 190).replace(/-$/, "");
  const change = (next: string) => {
    if (strict && (next ? !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(next) : column.required)) {
      validation?.change(path, next);
      return;
    }
    if (draft !== undefined) validation?.change(path);
    onChange(next === "" && strict && !column.source ? null : next);
  };
  return (
    <Field.Root className="sp-ui-field sp-ui-slug" disabled={disabled}>
      <Field.Label className="sp-ui-label">{column.label}</Field.Label>
      <Input
        className="sp-ui-input"
        value={draft ?? value}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        autoComplete="off"
        required={column.required}
        maxLength={strict ? 200 : undefined}
        aria-invalid={draft !== undefined}
        aria-describedby={draft !== undefined ? errorId : undefined}
        placeholder={source ? `Generated from ${source.label} on save` : undefined}
        onValueChange={change}
        suffix={
          !disabled && suggestion && source && suggestion !== (draft ?? value) ? (
            <Button
              type="button"
              {...buttonProps("ghost", "compact")}
              onClick={() => change(suggestion)}
            >
              Use {source.label}
            </Button>
          ) : undefined
        }
      />
      {draft !== undefined && (
        <span id={errorId} role="alert" className="sp-ui-field-error">
          {draft === "" ? "Enter a slug." : "Use lowercase letters, numbers and single hyphens."}
        </span>
      )}
      {column.help && <Field.Description className="sp-ui-help">{column.help}</Field.Description>}
    </Field.Root>
  );
}

function FieldInput({
  column: c,
  value,
  onChange,
  disabled,
  editing,
  objects,
  operation,
  role,
  path,
  title,
  slug,
  source,
}: {
  title: boolean;
  slug: boolean;
  source?: { label: string; value: string };
  column: Column;
  value: unknown;
  onChange: (v: unknown) => void;
  disabled: boolean;
  editing: boolean;
  objects: EditingObjects;
  operation: FieldState["operation"];
  role: string;
  path: string;
}) {
  const valueRef = useLatest<unknown>(value);
  const onChangeRef = useLatest(onChange);
  const writable = (col: Column) => canWrite(col, operation, role);
  // Row edits read the latest value, not this render's, so quick edits never drop each other.
  const commit = (next: unknown) => {
    valueRef.current = next;
    onChangeRef.current(next);
  };

  if (c.reference || c.type === "media") {
    return <ReferenceField column={c} value={value} onChange={onChange} disabled={disabled} />;
  }
  if (c.type === "group") {
    const row = isRow(value) ? value : {};
    const persisted =
      editing && value != null && !(typeof value === "object" && objects.isNew(value));
    return (
      <Fieldset.Root className="sp-ui-fieldset">
        <Fieldset.Legend className="sp-ui-fieldset-title">{c.label}</Fieldset.Legend>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
        <Fields
          path={`${path}/`}
          fields={c.fields}
          values={row}
          onChange={(key, v) => {
            const latestRow = isRow(valueRef.current) ? valueRef.current : {};
            const next = { ...latestRow, [key]: v };
            objects.replace(latestRow, next);
            if (!persisted) objects.mark(next);
            commit(next);
          }}
          editing={persisted}
          disabled={disabled}
        />
      </Fieldset.Root>
    );
  }
  if (c.type === "repeater" || c.type === "blocks" || c.type === "mediaList") {
    const rows: unknown[] = Array.isArray(value) ? value : [];
    const layouts = Object.keys(c.layouts);
    const latestRows = (): unknown[] => (Array.isArray(valueRef.current) ? valueRef.current : []);
    const isObject = (item: unknown): item is object => item !== null && typeof item === "object";
    return (
      <Fieldset.Root className="sp-ui-fieldset">
        <Fieldset.Legend className="sp-ui-fieldset-title">{c.label}</Fieldset.Legend>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
        {rows.map((item, index) => {
          const row = c.type === "mediaList" ? {} : object(item);
          const layout = text(row.layout) ?? layouts[0] ?? "";
          const nestedFields = c.type === "blocks" ? (c.layouts[layout] ?? {}) : c.fields;
          const persisted = editing && !(isObject(item) && objects.isNew(item));
          const itemObjectKey = isObject(item) ? objects.key(item) : undefined;
          // This item's place in the latest rows (rows above it may have been removed), or -1.
          const resolveCurrentIndex = (current: unknown[]) => {
            if (itemObjectKey !== undefined) {
              return current.findIndex((r) => isObject(r) && objects.key(r) === itemObjectKey);
            }
            return index < current.length ? index : -1;
          };
          /** Replace this item with what `next` makes of it in the latest rows. */
          const replaceItem = (next: (currentItem: unknown) => unknown) => {
            const current = latestRows();
            const currentIndex = resolveCurrentIndex(current);
            if (currentIndex < 0) return;
            const replacement = next(current[currentIndex]);
            commit(current.map((r, i) => (i === currentIndex ? replacement : r)));
          };
          const update = (v: unknown, fresh = false) =>
            replaceItem((currentItem) => {
              if (isObject(v)) {
                if (isObject(currentItem)) objects.replace(currentItem, v);
                if (!persisted || fresh) objects.mark(v);
              }
              return v;
            });
          const updateField = (key: string, v: unknown) =>
            replaceItem((currentItem) => {
              const nextRow = { ...(isObject(currentItem) ? object(currentItem) : {}), [key]: v };
              if (isObject(currentItem)) objects.replace(currentItem, nextRow);
              if (!persisted) objects.mark(nextRow);
              return nextRow;
            });
          const itemKey = isObject(item)
            ? `${objects.key(item)}:${c.type === "blocks" ? layout : ""}`
            : String(index);
          return (
            <div className="sp-ui-repeat-item" key={itemKey}>
              {c.type === "mediaList" ? (
                <ReferenceField
                  column={{
                    ...c,
                    type: "media",
                    label: `${c.label} ${index + 1}`,
                  }}
                  value={item}
                  onChange={update}
                  disabled={disabled}
                />
              ) : (
                <>
                  {c.type === "blocks" ? (
                    <SelectField
                      label="Layout"
                      value={layout}
                      options={layouts}
                      disabled={disabled}
                      required
                      onChange={(chosen) => {
                        update(
                          {
                            layout: chosen,
                            ...defaults(c.layouts[chosen] ?? {}, writable),
                          },
                          true,
                        );
                      }}
                    />
                  ) : null}
                  <Fields
                    path={rowPath(path, row, c, objects)}
                    fields={nestedFields}
                    values={row}
                    onChange={updateField}
                    editing={persisted}
                    disabled={disabled}
                  />
                </>
              )}
              <div>
                <Button
                  focusableWhenDisabled={false}
                  type="button"
                  {...buttonProps("danger", "compact")}
                  disabled={disabled}
                  onClick={() => {
                    const current = latestRows();
                    const currentIndex = resolveCurrentIndex(current);
                    if (currentIndex >= 0) commit(current.filter((_, i) => i !== currentIndex));
                  }}
                >
                  Remove {index + 1}
                </Button>
              </div>
            </div>
          );
        })}
        <div>
          <Button
            focusableWhenDisabled={false}
            type="button"
            {...buttonProps("secondary")}
            disabled={disabled}
            onClick={() => {
              const firstLayout = layouts[0] ?? "";
              const item =
                c.type === "mediaList"
                  ? null
                  : c.type === "blocks"
                    ? {
                        layout: firstLayout,
                        ...defaults(c.layouts[firstLayout] ?? {}, writable),
                      }
                    : defaults(c.fields, writable);
              if (item) objects.mark(item);
              commit([...latestRows(), item]);
            }}
          >
            Add {c.label}
          </Button>
        </div>
      </Fieldset.Root>
    );
  }
  if (c.options.length) {
    if (c.multiple) {
      const item = (name: string) => ({ label: name, value: name });
      return (
        <SearchableChipSelectControl
          className="sp-ui-field sp-ui-chip-select"
          label={c.label}
          description={c.help}
          disabled={disabled}
          items={c.options.map(item)}
          value={Array.isArray(value) ? value.map((v) => item(scalar(v))) : []}
          isItemEqualToValue={(a, b) => a.value === b.value}
          onValueChange={(next, details) => {
            // Esc closes a picker. Never clear a saved selection implicitly.
            if (details.reason === "escape-key") return details.cancel();
            onChange(next.map((v) => v.value));
          }}
        />
      );
    }
    const status = c.system === true && path === "status";
    return (
      <SelectField
        label={c.label}
        description={c.help}
        value={scalar(value)}
        options={c.options}
        status={status}
        disabled={disabled}
        required={c.required || (status && typeof c.initial === "string")}
        onChange={onChange}
      />
    );
  }
  if (c.type === "boolean") {
    return (
      <Field.Root className="sp-ui-field" disabled={disabled}>
        <Field.Label className="sp-ui-toggle-row" variant="plain">
          <Checkbox
            className="sp-ui-checkbox"
            checked={value === true || value === 1}
            onCheckedChange={(checked) => onChange(checked)}
          />
          <span className="sp-ui-label">{c.label}</span>
        </Field.Label>
        {c.help ? <Field.Description className="sp-ui-help">{c.help}</Field.Description> : null}
      </Field.Root>
    );
  }
  if (c.type === "file") {
    return <FileField column={c} value={value} onChange={onChange} disabled={disabled} />;
  }
  if (c.type === "json") {
    return (
      <JsonField path={path} column={c} value={value} onChange={onChange} disabled={disabled} />
    );
  }
  if (c.type === "slug" || (slug && c.type === "text")) {
    return (
      <SlugField
        column={c}
        path={path}
        value={scalar(value)}
        source={source}
        disabled={disabled}
        onChange={onChange}
      />
    );
  }
  if (c.multiline || c.type === "richText") {
    return (
      <TextareaControl
        label={c.label}
        description={c.help}
        className="sp-ui-field"
        value={scalar(value)}
        disabled={disabled}
        required={c.required}
        onValueChange={(next) => onChange(next)}
      />
    );
  }
  if ((c.type === "timestamp" || c.type === "datetime") && !c.required) {
    return (
      <DateTimeField column={c} value={scalar(value)} disabled={disabled} onChange={onChange} />
    );
  }
  const inputType =
    c.type === "integer" || c.type === "real"
      ? "number"
      : c.type === "email"
        ? "email"
        : c.type === "url"
          ? "url"
          : c.type === "date"
            ? "date"
            : c.type === "timestamp"
              ? "datetime-local"
              : "text";
  const displayed =
    inputType === "datetime-local" ? scalar(value).replace(/Z$/, "").slice(0, 19) : scalar(value);
  return (
    <InputControl
      label={c.label}
      description={c.help}
      type={inputType}
      className={title && inputType === "text" ? "sp-ui-field sp-ui-title-field" : "sp-ui-field"}
      autoCapitalize={inputType === "email" || inputType === "url" ? "none" : undefined}
      spellCheck={inputType === "email" || inputType === "url" ? false : undefined}
      value={displayed}
      step={c.type === "real" ? "any" : c.type === "integer" ? "1" : undefined}
      required={c.required}
      disabled={disabled}
      onValueChange={(v) => {
        if (inputType === "number") {
          onChange(v === "" ? null : Number(v));
        } else if (inputType === "datetime-local") {
          onChange(v ? `${v}Z` : null);
        } else {
          onChange(v);
        }
      }}
    />
  );
}

export type FieldGroup = { legend: string; keys: readonly string[]; footer?: ReactNode };

export function Fields({
  fields,
  collection,
  values,
  onChange,
  editing = true,
  disabled = false,
  omit = [],
  objects,
  jsonDrafts,
  path = "",
  role: roleProp,
  onUploadPendingChange,
  group,
}: {
  fields: Columns;
  collection?: Pick<Collection, "title" | "slug">;
  group?: FieldGroup;
  values: Row;
  onChange: (key: string, value: unknown) => void;
  editing?: boolean;
  disabled?: boolean;
  omit?: string[];
  objects?: EditingObjects;
  jsonDrafts?: FieldDrafts;
  path?: string;
  role?: string;
  onUploadPendingChange?: (delta: 1 | -1) => void;
}) {
  const client = useAdminClient();
  const onChangeRef = useLatest(onChange);
  const inherited = useContext(EditingState);
  const role = roleProp ?? inherited?.role ?? client.role;
  const [local] = useState(() => new EditingObjects());
  const editingObjects = objects ?? local;
  const localDrafts = useFieldDrafts(
    inherited || jsonDrafts
      ? undefined
      : { fields, values, objects: editingObjects, editing, omit, path, role },
  );
  const validation = jsonDrafts ?? localDrafts;
  const state: FieldState = inherited ?? {
    objects: editingObjects,
    operation: editing ? "update" : "create",
    validation,
    role,
    onUploadPendingChange,
  };
  const entries = shownFields(fields, values, editing, state.operation, state.role, omit);
  const sourceFor = (c: Column) => {
    if (!c.source || !entries.some(([key]) => key === c.source)) return;
    return { label: fields[c.source].label, value: scalar(values[c.source]) };
  };
  const controls = (items: typeof entries, footer?: ReactNode) => (
    <div className="sp-ui-fields">
      {items.map(([key, c]) => (
        <FieldInput
          key={key}
          path={`${path}${key}`}
          title={key === collection?.title}
          slug={key === collection?.slug}
          source={sourceFor(c)}
          column={c}
          value={values[key]}
          onChange={(v) => onChangeRef.current(key, v)}
          disabled={disabled || !canWrite(c, state.operation, state.role)}
          editing={editing}
          objects={state.objects}
          operation={state.operation}
          role={state.role}
        />
      ))}
      {footer}
    </div>
  );
  // Group only fields visible on this record. Both sides share the same drafts
  // and validation, including conditional fields that depend on the other side.
  const grouped = group && entries.filter(([key]) => group.keys.includes(key));
  const split = group && grouped && grouped.length > 0 && grouped.length < entries.length;
  return (
    <EditingState.Provider value={state}>
      {group ? (
        <div className={split ? "sp-ui-field-columns" : "sp-ui-field-single"}>
          {controls(split ? entries.filter(([key]) => !group.keys.includes(key)) : entries, split ? undefined : group.footer)}
          {split && (
            <Fieldset.Root className="sp-ui-field-group">
              <Fieldset.Legend className="sp-ui-group-title">{group.legend}</Fieldset.Legend>
              {controls(grouped, group.footer)}
            </Fieldset.Root>
          )}
        </div>
      ) : (
        controls(entries)
      )}
    </EditingState.Provider>
  );
}
