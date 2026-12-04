import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { formatErrorMessage } from "../client.js";
import {
  EditingObjects,
  allowed,
  defaults,
  object,
  safeHref,
  text,
  visible,
  type Column,
  type Columns,
  type Row,
} from "../model.js";
import { useAdminClient, useAsyncLoad } from "./context.js";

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

function jsonPaths(
  tree: FieldTree,
  paths = new Set<string>(),
  operation: FieldState["operation"] = tree.editing === false ? "create" : "update",
): Set<string> {
  const { fields, values, objects, editing = true, omit, path = "", role = "subscriber" } = tree;
  for (const [key, c] of shownFields(fields, values, editing, operation, role, omit)) {
    const field = `${path}${key}`;
    const value = values[key];
    if (c.type === "json") {
      paths.add(field);
    } else if (c.type === "group") {
      const row =
        value != null && typeof value === "object" && !Array.isArray(value) ? object(value) : {};
      jsonPaths(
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
        jsonPaths(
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

/** The document owns JSON drafts, including while a nested field panel is collapsed. */
export function useFieldDrafts(tree?: FieldTree): FieldDrafts {
  const [drafts, setDrafts] = useState(() => new Map<string, string>());
  const paths = tree ? jsonPaths(tree) : undefined;
  const current = paths ? new Map([...drafts].filter(([p]) => paths.has(p))) : drafts;
  useLayoutEffect(() => {
    if (current.size !== drafts.size) setDrafts(current);
  }, [current, drafts]);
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
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputId = useId();
  const listboxId = useId();
  const options = useAsyncLoad(async () => {
    if (column.reference) {
      const ref = column.reference;
      const target = await client.collectionSpec(ref.collection);
      const result = await client.list(target, { page: 1, perPage: 30, search });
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
    return client.searchMedia(search);
  }, [client, column.reference?.collection, column.reference?.column, search]);

  const selected = scalar(value);
  const choices = options.kind === "ready" ? options.value : [];
  const all =
    value != null && !choices.some((o) => o.value === selected)
      ? [{ value: selected, label: `#${selected} (current)` }, ...choices]
      : choices;
  const selectedOption = all.find((o) => o.value === selected);
  const inputValue = typing
    ? search
    : value == null
      ? ""
      : (selectedOption?.label ?? `#${selected} (current)`);

  const parseValue = (raw: string): unknown => {
    if (raw === "") return null;
    if (column.type === "integer" || column.type === "media" || column.type === "mediaList") {
      return Number(raw);
    }
    return raw;
  };

  const selectOption = (opt: { value: string; label: string }) => {
    onChange(parseValue(opt.value));
    setTyping(false);
    setSearch("");
    setOpen(false);
    setActiveIndex(-1);
  };

  return (
    <div className="sp-ui-field sp-ui-combobox-field">
      <label className="sp-ui-label" htmlFor={inputId}>
        {column.label}
      </label>
      <div className="sp-ui-combobox">
        <input
          id={inputId}
          type="text"
          role="combobox"
          className="sp-ui-input"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={
            open && activeIndex >= 0 && activeIndex < all.length
              ? `${listboxId}-opt-${activeIndex}`
              : undefined
          }
          placeholder={`Search ${column.label.toLowerCase()}…`}
          disabled={disabled}
          value={inputValue}
          onFocus={() => {
            if (!disabled) setOpen(true);
          }}
          onBlur={() => {
            setOpen(false);
            setTyping(false);
            setSearch("");
            setActiveIndex(-1);
          }}
          onChange={(e) => {
            const next = e.target.value;
            setTyping(true);
            setSearch(next);
            setOpen(true);
            setActiveIndex(0);
            if (next === "") onChange(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActiveIndex((prev) => (all.length ? (prev + 1) % all.length : -1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              setActiveIndex((prev) =>
                all.length ? (prev <= 0 ? all.length - 1 : prev - 1) : -1,
              );
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              if (activeIndex >= 0 && activeIndex < all.length) {
                const chosen = all[activeIndex];
                if (chosen) selectOption(chosen);
              }
            } else if (e.key === "Escape") {
              setOpen(false);
              setTyping(false);
              setSearch("");
              setActiveIndex(-1);
            }
          }}
        />
        {value != null && !disabled ? (
          <button
            type="button"
            className="sp-ui-combobox-clear"
            aria-label={`Clear ${column.label}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onChange(null);
              setTyping(false);
              setSearch("");
              setOpen(false);
            }}
          >
            ×
          </button>
        ) : null}
        {open ? (
          <ul
            id={listboxId}
            role="listbox"
            aria-label={column.label}
            className="sp-ui-combobox-list"
          >
            {all.length === 0 ? (
              <li className="sp-ui-combobox-empty">
                {options.kind === "loading" ? "Searching…" : "No matching records"}
              </li>
            ) : (
              all.map((opt, idx) => (
                <li
                  key={opt.value}
                  id={`${listboxId}-opt-${idx}`}
                  role="option"
                  aria-selected={opt.value === selected}
                  className={`sp-ui-combobox-option${opt.value === selected ? " is-selected" : ""}${idx === activeIndex ? " is-active" : ""}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => selectOption(opt)}
                >
                  {opt.label}
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>
      <p className="sp-ui-help">
        {column.help || "Search readable records. Clear to remove the reference."}
      </p>
      {options.kind === "error" ? (
        <div role="alert" className="sp-ui-notice sp-ui-notice-warning">
          <span>{options.message}</span>
        </div>
      ) : null}
    </div>
  );
}

function FileField({
  column,
  value,
  onChange,
  disabled,
  onUploadPendingChange,
}: {
  column: Column;
  value: unknown;
  onChange: (v: unknown) => void;
  disabled: boolean;
  onUploadPendingChange?: (delta: 1 | -1) => void;
}) {
  const client = useAdminClient();
  const inheritedUploadPending = useContext(EditingState)?.onUploadPendingChange;
  const notifyUploadPending = onUploadPendingChange ?? inheritedUploadPending;
  const notifyUploadPendingRef = useRef(notifyUploadPending);
  notifyUploadPendingRef.current = notifyUploadPending;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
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
    <fieldset className="sp-ui-fieldset" disabled={disabled || busy}>
      <legend>{column.label}</legend>
      {column.help ? <p className="sp-ui-help">{column.help}</p> : null}
      {fileLabel ? (
        <p className="sp-ui-help">
          {fileUrl ? (
            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
              {fileLabel}
            </a>
          ) : (
            <span>{fileLabel}</span>
          )}
        </p>
      ) : null}
      {state.kind === "error" ? (
        <div role="alert" className="sp-ui-notice sp-ui-notice-warning">
          <span>{state.message}</span>
        </div>
      ) : null}
      {error ? (
        <div role="alert" className="sp-ui-notice sp-ui-notice-error">
          <span>{error}</span>
        </div>
      ) : null}
      <div className="sp-ui-form-actions">
        <button
          type="button"
          className="sp-ui-btn sp-ui-btn-secondary"
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "Uploading…" : value == null ? "Upload file" : "Replace file"}
        </button>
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
          <button
            type="button"
            className="sp-ui-btn sp-ui-btn-ghost"
            disabled={disabled || busy}
            onClick={() => onChange(null)}
          >
            Clear reference
          </button>
        ) : null}
      </div>
    </fieldset>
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
  const validation = useContext(EditingState)?.validation;
  const serialized = JSON.stringify(value ?? null);
  const [accepted, setAccepted] = useState(() => ({
    value: serialized,
    source: JSON.stringify(value ?? null, null, 2),
  }));
  if (accepted.value !== serialized) {
    setAccepted({ value: serialized, source: JSON.stringify(value ?? null, null, 2) });
  }
  const source =
    validation?.drafts.get(path) ??
    (accepted.value === serialized ? accepted.source : JSON.stringify(value ?? null, null, 2));
  const invalid = validation?.drafts.has(path) ?? false;
  const id = useId();
  return (
    <div className="sp-ui-field sp-ui-json">
      <label className="sp-ui-label" htmlFor={id}>
        {column.label}
      </label>
      <textarea
        id={id}
        className="sp-ui-textarea is-mono"
        value={source}
        disabled={disabled}
        aria-invalid={invalid}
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
        <span role="alert" className="sp-ui-field-error">
          Enter valid JSON before saving.
        </span>
      ) : null}
      <p className="sp-ui-help">{column.help || "JSON value"}</p>
    </div>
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
}: {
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
  const id = useId();
  const valueRef = useRef(value);
  valueRef.current = value;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const writable = (col: Column) =>
    allowed(operation === "create" ? col.create : col.write, role);

  if (c.reference || c.type === "media") {
    return <ReferenceField column={c} value={value} onChange={onChange} disabled={disabled} />;
  }
  if (c.type === "group") {
    const row = value && typeof value === "object" && !Array.isArray(value) ? object(value) : {};
    const persisted =
      editing && value != null && !(typeof value === "object" && objects.isNew(value));
    return (
      <fieldset className="sp-ui-fieldset">
        <legend>{c.label}</legend>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
        <Fields
          path={`${path}/`}
          fields={c.fields}
          values={row}
          onChange={(key, v) => {
            const latestRow =
              valueRef.current &&
              typeof valueRef.current === "object" &&
              !Array.isArray(valueRef.current)
                ? object(valueRef.current)
                : {};
            const next = { ...latestRow, [key]: v };
            objects.replace(latestRow, next);
            if (!persisted) objects.mark(next);
            valueRef.current = next;
            onChangeRef.current(next);
          }}
          editing={persisted}
          disabled={disabled}
        />
      </fieldset>
    );
  }
  if (c.type === "repeater" || c.type === "blocks" || c.type === "mediaList") {
    const rows: unknown[] = Array.isArray(value) ? value : [];
    const layouts = Object.keys(c.layouts);
    return (
      <fieldset className="sp-ui-fieldset">
        <legend>{c.label}</legend>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
        {rows.map((item, index) => {
          const row = c.type === "mediaList" ? {} : object(item);
          const layout = text(row.layout) ?? layouts[0] ?? "";
          const nestedFields = c.type === "blocks" ? (c.layouts[layout] ?? {}) : c.fields;
          const persisted =
            editing && !(item !== null && typeof item === "object" && objects.isNew(item));
          const itemObjectKey =
            item !== null && typeof item === "object" ? objects.key(item) : undefined;
          const resolveCurrentIndex = (latestRows: unknown[]) => {
            if (itemObjectKey !== undefined) {
              return latestRows.findIndex(
                (r) => r !== null && typeof r === "object" && objects.key(r) === itemObjectKey,
              );
            }
            return index < latestRows.length ? index : -1;
          };
          const update = (v: unknown, fresh = false) => {
            const latestRows: unknown[] = Array.isArray(valueRef.current) ? valueRef.current : [];
            const currentIndex = resolveCurrentIndex(latestRows);
            if (currentIndex < 0) return;
            const currentItem = latestRows[currentIndex];
            if (v !== null && typeof v === "object") {
              if (currentItem !== null && typeof currentItem === "object") {
                objects.replace(currentItem, v);
              }
              if (!persisted || fresh) objects.mark(v);
            }
            const nextRows = latestRows.map((r, i) => (i === currentIndex ? v : r));
            valueRef.current = nextRows;
            onChangeRef.current(nextRows);
          };
          const updateField = (key: string, v: unknown) => {
            const latestRows: unknown[] = Array.isArray(valueRef.current) ? valueRef.current : [];
            const currentIndex = resolveCurrentIndex(latestRows);
            if (currentIndex < 0) return;
            const currentItem = latestRows[currentIndex];
            const latestRow =
              currentItem !== null && typeof currentItem === "object" ? object(currentItem) : {};
            const nextRow = { ...latestRow, [key]: v };
            if (currentItem !== null && typeof currentItem === "object") {
              objects.replace(currentItem, nextRow);
            }
            if (!persisted) objects.mark(nextRow);
            const nextRows = latestRows.map((r, i) => (i === currentIndex ? nextRow : r));
            valueRef.current = nextRows;
            onChangeRef.current(nextRows);
          };
          const itemKey =
            item !== null && typeof item === "object"
              ? `${objects.key(item)}:${c.type === "blocks" ? layout : ""}`
              : String(index);
          return (
            <div className="sp-ui-repeat-item" key={itemKey}>
              {c.type === "mediaList" ? (
                <ReferenceField
                  column={{ ...c, type: "media", label: `${c.label} ${index + 1}` }}
                  value={item}
                  onChange={update}
                  disabled={disabled}
                />
              ) : (
                <>
                  {c.type === "blocks" ? (
                    <div className="sp-ui-field">
                      <label className="sp-ui-label" htmlFor={`${id}-layout-${itemKey}`}>
                        Layout
                      </label>
                      <select
                        id={`${id}-layout-${itemKey}`}
                        className="sp-ui-select"
                        value={layout}
                        disabled={disabled}
                        onChange={(e) => {
                          const chosen = e.target.value;
                          update(
                            { layout: chosen, ...defaults(c.layouts[chosen] ?? {}, writable) },
                            true,
                          );
                        }}
                      >
                        {layouts.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>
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
                <button
                  type="button"
                  className="sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm"
                  disabled={disabled}
                  onClick={() => {
                    const latestRows: unknown[] = Array.isArray(valueRef.current)
                      ? valueRef.current
                      : [];
                    const currentIndex = resolveCurrentIndex(latestRows);
                    if (currentIndex < 0) return;
                    const nextRows = latestRows.filter((_, i) => i !== currentIndex);
                    valueRef.current = nextRows;
                    onChangeRef.current(nextRows);
                  }}
                >
                  Remove {index + 1}
                </button>
              </div>
            </div>
          );
        })}
        <div>
          <button
            type="button"
            className="sp-ui-btn sp-ui-btn-secondary"
            disabled={disabled}
            onClick={() => {
              const latestRows: unknown[] = Array.isArray(valueRef.current) ? valueRef.current : [];
              const firstLayout = layouts[0] ?? "";
              const item =
                c.type === "mediaList"
                  ? null
                  : c.type === "blocks"
                    ? { layout: firstLayout, ...defaults(c.layouts[firstLayout] ?? {}, writable) }
                    : defaults(c.fields, writable);
              if (item) objects.mark(item);
              const nextRows = [...latestRows, item];
              valueRef.current = nextRows;
              onChangeRef.current(nextRows);
            }}
          >
            Add {c.label}
          </button>
        </div>
      </fieldset>
    );
  }
  if (c.options.length) {
    return (
      <div className="sp-ui-field">
        <label className="sp-ui-label" htmlFor={id}>
          {c.label}
        </label>
        <select
          id={id}
          className="sp-ui-select"
          multiple={c.multiple}
          required={!c.multiple && c.required}
          value={
            c.multiple ? (Array.isArray(value) ? value.map(scalar) : []) : scalar(value)
          }
          disabled={disabled}
          onChange={(e) => {
            if (c.multiple) {
              onChange([...e.target.selectedOptions].map((o) => o.value));
            } else {
              onChange(e.target.value);
            }
          }}
        >
          {!c.multiple ? <option value="">—</option> : null}
          {c.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
      </div>
    );
  }
  if (c.type === "boolean") {
    return (
      <div className="sp-ui-field">
        <label className="sp-ui-toggle-row" htmlFor={id}>
          <input
            id={id}
            type="checkbox"
            className="sp-ui-toggle"
            checked={value === true || value === 1}
            disabled={disabled}
            onChange={(e) => onChange(e.target.checked)}
          />
          <span className="sp-ui-label">{c.label}</span>
        </label>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
      </div>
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
  if (c.multiline || c.type === "richText") {
    return (
      <div className="sp-ui-field">
        <label className="sp-ui-label" htmlFor={id}>
          {c.label}
        </label>
        <textarea
          id={id}
          className="sp-ui-textarea"
          value={scalar(value)}
          disabled={disabled}
          required={c.required}
          onChange={(e) => onChange(e.target.value)}
        />
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
      </div>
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
    inputType === "datetime-local"
      ? scalar(value).replace(/Z$/, "").slice(0, 19)
      : scalar(value);
  return (
    <div className="sp-ui-field">
      <label className="sp-ui-label" htmlFor={id}>
        {c.label}
      </label>
      <input
        id={id}
        type={inputType}
        className="sp-ui-input"
        value={displayed}
        step={c.type === "real" ? "any" : c.type === "integer" ? "1" : undefined}
        required={c.required}
        disabled={disabled}
        onChange={(e) => {
          const v = e.target.value;
          if (inputType === "number") {
            onChange(v === "" ? null : Number(v));
          } else if (inputType === "datetime-local") {
            onChange(v ? `${v}Z` : null);
          } else {
            onChange(v);
          }
        }}
      />
      {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
    </div>
  );
}

export function Fields({
  fields,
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
}: {
  fields: Columns;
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
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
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
  return (
    <EditingState.Provider value={state}>
      <div className="sp-ui-fields">
        {shownFields(fields, values, editing, state.operation, state.role, omit).map(([key, c]) => (
          <FieldInput
            key={key}
            path={`${path}${key}`}
            column={c}
            value={values[key]}
            onChange={(v) => onChangeRef.current(key, v)}
            disabled={
              disabled ||
              !allowed(state.operation === "create" ? c.create : c.write, state.role)
            }
            editing={editing}
            objects={state.objects}
            operation={state.operation}
            role={state.role}
          />
        ))}
      </div>
    </EditingState.Provider>
  );
}
