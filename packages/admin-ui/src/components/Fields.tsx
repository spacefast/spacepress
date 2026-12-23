import {
  Button,
  Checkbox,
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
import { Component, Fragment, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";
import {
  EditingObjects,
  allowed,
  choiceLabel,
  defaults,
  isRow,
  label as humanLabel,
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
import { useAdminClient, useAsyncLoad, useRichTextField } from "./context.js";
import { DateTimeField } from "./DateTimeField.js";
import { EditingState, type FieldDrafts, type FieldState } from "./editingState.js";
import {
  LinksField,
  MediaField,
  MoveButtons,
  ReferenceField,
  UploadButton,
  moved,
  useUpload,
  type ChangeIds,
} from "./LinkedFields.js";
import { AlertNotice, useLatest } from "./ui.js";

export type { FieldDrafts };

function scalar(v: unknown): string {
  return typeof v === "string" || typeof v === "number" ? String(v) : "";
}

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

type ActiveField = { path: string; column: Column; value: unknown; writable: boolean };

/** Every field on screen, including those inside groups, lists and sections. */
function* activeFields(
  tree: FieldTree,
  operation: FieldState["operation"] = tree.editing === false ? "create" : "update",
  parentWritable = true,
): Generator<ActiveField> {
  const { fields, values, objects, editing = true, omit, path = "", role = "subscriber" } = tree;
  for (const [key, column] of shownFields(fields, values, editing, operation, role, omit)) {
    const field = `${path}${key}`;
    const value = values[key];
    // What is inside a read-only field can't be changed either.
    const writable = parentWritable && canWrite(column, operation, role);
    yield { path: field, column, value, writable };
    if (column.type === "group") {
      const row = isRow(value) ? value : {};
      yield* activeFields(
        {
          fields: column.fields,
          values: row,
          objects,
          editing: editing && value != null && !objects.isNew(row),
          path: `${field}/`,
          role,
        },
        operation,
        writable,
      );
    } else if ((column.type === "repeater" || column.type === "blocks") && Array.isArray(value)) {
      for (const item of value) {
        const row = object(item);
        const layout = text(row.layout) ?? Object.keys(column.layouts)[0] ?? "";
        yield* activeFields(
          {
            fields: column.type === "blocks" ? (column.layouts[layout] ?? {}) : column.fields,
            values: row,
            objects,
            editing: editing && !objects.isNew(row),
            path: rowPath(field, row, column, objects),
            role,
          },
          operation,
          writable,
        );
      }
    }
  }
}

function draftPaths(tree: FieldTree): Set<string> {
  const paths = new Set<string>();
  for (const { path, column } of activeFields(tree)) {
    if (column.type === "json" || column.type === "slug") paths.add(path);
  }
  return paths;
}

const isTime = (c: Column) => c.type === "timestamp" || c.type === "datetime";
const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

const UNCHECKED = ["timestamp", "datetime", "richText", "media", "mediaList", "file", "refList", "repeater", "blocks"];
/** Whether the browser itself asks for a missing value. It can't where the control is not an input. */
const browserChecks = (c: Column) => !UNCHECKED.includes(c.type) && !c.reference && !c.multiple;

/** What the schema's rules find wrong with a value, as the server would. */
function problemWith(c: Column, value: unknown, complete: boolean): string | undefined {
  if (value === null || value === undefined || value === "") {
    return complete && c.required && !browserChecks(c) ? "Required." : undefined;
  }
  const { min, max } = c;
  if (typeof value === "number" && (c.type === "integer" || c.type === "real")) {
    if (c.reference) return;
    if (c.type === "integer" && !Number.isInteger(value)) return "Enter a whole number.";
    if (min !== undefined && value < min) return `Enter ${min} or more.`;
    if (max !== undefined && value > max) return `Enter ${max} or less.`;
  } else if (typeof value === "string" && ["text", "url", "email", "slug", "richText"].includes(c.type)) {
    // By character, as the server counts: an emoji is one.
    const { length } = [...value];
    if (min !== undefined && length < min) return `Use at least ${count(min, "character")}.`;
    if (max !== undefined && length > max) return `Use at most ${count(max, "character")}. This has ${length}.`;
  } else if (Array.isArray(value)) {
    if (min !== undefined && value.length < min) return `Add at least ${count(min, "item")}.`;
    if (max !== undefined && value.length > max) return `Keep at most ${count(max, "item")}.`;
  }
}

/**
 * Problems by field path. `changed` limits them to top-level fields being saved: a value
 * from before a rule existed must not stop someone from saving another field. `complete`
 * also reports what is still empty.
 */
export function fieldProblems(
  tree: FieldTree,
  { changed, complete = false }: { changed?: readonly string[]; complete?: boolean } = {},
): ReadonlyMap<string, string> {
  const problems = new Map<string, string>();
  const fields = changed
    ? Object.fromEntries(Object.entries(tree.fields).filter(([key]) => changed.includes(key)))
    : tree.fields;
  for (const { path, column, value, writable } of activeFields({ ...tree, fields })) {
    if (!writable) continue;
    const problem = problemWith(column, value, complete);
    if (problem) problems.set(path, problem);
  }
  return problems;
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

/** Shows `content` when a control fails, such as an editor that didn't load after a release. */
class Fallback extends Component<{ content: ReactNode; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.content : this.props.children;
  }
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
  const onChangeRef = useLatest(onChange);
  const { busy, error, start } = useUpload();
  const bucket = column.bucket ?? "";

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
        <UploadButton
          disabled={disabled || busy}
          onFiles={([file]) =>
            void start(async (keep) => {
              const { id } = await client.uploadFile(bucket, file!);
              if (typeof id !== "number") throw new Error("The upload returned no file identity.");
              keep(() => onChangeRef.current(id));
            })
          }
        >
          {busy ? "Uploading…" : value == null ? "Upload file" : "Replace file"}
        </UploadButton>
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
      <Field.Description className="sp-ui-help">{column.help || "JSON value"}</Field.Description>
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
  const optionLabel = (option: string) => (status ? postStatusLabel(option) : choiceLabel(option));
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
        <span role="alert" className="sp-ui-field-error">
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
  invalid,
}: {
  invalid: boolean;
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
  const RichTextField = useRichTextField();
  const writable = (col: Column) => canWrite(col, operation, role);
  // Row edits read the latest value, not this render's, so quick edits never drop each other.
  const commit = (next: unknown) => {
    valueRef.current = next;
    onChangeRef.current(next);
  };

  // Lists of ids and single media share one control, which works with a list of ids.
  const changeIds: ChangeIds = (change) => {
    const { current } = valueRef;
    if (c.type === "media") commit(change(typeof current === "number" ? [current] : [])[0] ?? null);
    else commit(change(Array.isArray(current) ? current : []));
  };
  if (c.type === "refList" && c.reference) {
    return <LinksField column={c} value={value} onChange={changeIds} disabled={disabled} />;
  }
  if (c.type === "media" || c.type === "mediaList") {
    return <MediaField column={c} value={value} onChange={changeIds} disabled={disabled} />;
  }
  if (c.reference) {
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
  if (c.type === "repeater" || c.type === "blocks") {
    const rows: unknown[] = Array.isArray(value) ? value : [];
    const layouts = Object.keys(c.layouts);
    const latestRows = (): unknown[] => (Array.isArray(valueRef.current) ? valueRef.current : []);
    const isObject = (item: unknown): item is object => item !== null && typeof item === "object";
    return (
      <Fieldset.Root className="sp-ui-fieldset">
        <Fieldset.Legend className="sp-ui-fieldset-title">{c.label}</Fieldset.Legend>
        {c.help ? <p className="sp-ui-help">{c.help}</p> : null}
        {rows.map((item, index) => {
          const row = object(item);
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
              <div className="sp-ui-item-actions">
                <MoveButtons
                  label={`${c.label} ${index + 1}`}
                  index={index}
                  count={rows.length}
                  disabled={disabled}
                  onMove={(by) => {
                    const current = latestRows();
                    commit(moved(current, resolveCurrentIndex(current), by));
                  }}
                />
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
        <div className="sp-ui-item-adders">
          {(c.type === "blocks" ? layouts : [undefined]).map((layout) => (
            <Button
              key={layout ?? ""}
              focusableWhenDisabled={false}
              type="button"
              {...buttonProps("secondary")}
              disabled={disabled}
              onClick={() => {
                const item =
                  layout === undefined
                    ? defaults(c.fields, writable)
                    : { layout, ...defaults(c.layouts[layout] ?? {}, writable) };
                objects.mark(item);
                commit([...latestRows(), item]);
              }}
            >
              Add {layout !== undefined && layouts.length > 1 ? humanLabel(layout) : c.label}
            </Button>
          ))}
        </div>
      </Fieldset.Root>
    );
  }
  if (c.options.length) {
    if (c.multiple) {
      const item = (name: string) => ({ label: choiceLabel(name), value: name });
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
  // An optional value with a format or a limit is cleared as null: "" would break the rule.
  const changeText = (next: string) => {
    const clears =
      next === "" && !c.required && (["email", "url", "date"].includes(c.type) || c.min !== undefined);
    onChange(clears ? null : next);
  };
  if (c.multiline || c.type === "richText") {
    const plain = (
      <TextareaControl
        label={c.label}
        description={c.help}
        className="sp-ui-field"
        value={scalar(value)}
        disabled={disabled}
        required={c.required}
        placeholder={c.placeholder}
        aria-invalid={invalid || undefined}
        onValueChange={changeText}
      />
    );
    if (c.type !== "richText" || !RichTextField) return plain;
    return (
      <Fallback content={plain}>
        <Suspense fallback={<p role="status" className="sp-ui-help">Loading {c.label.toLowerCase()}…</p>}>
          <RichTextField
            column={c}
            value={scalar(value)}
            disabled={disabled}
            invalid={invalid}
            onChange={changeText}
          />
        </Suspense>
      </Fallback>
    );
  }
  if (isTime(c)) {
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
            : "text";
  return (
    <InputControl
      label={c.label}
      description={c.help}
      type={inputType}
      className={title && inputType === "text" ? "sp-ui-field sp-ui-title-field" : "sp-ui-field"}
      autoCapitalize={inputType === "email" || inputType === "url" ? "none" : undefined}
      spellCheck={inputType === "email" || inputType === "url" ? false : undefined}
      value={scalar(value)}
      step={c.type === "real" ? "any" : c.type === "integer" ? "1" : undefined}
      required={c.required}
      placeholder={c.placeholder}
      aria-invalid={invalid || undefined}
      disabled={disabled}
      onValueChange={(v) => {
        if (inputType === "number") {
          onChange(v === "" ? null : Number(v));
        } else {
          changeText(v);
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
  problems,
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
  /** From `fieldProblems`, shown under each field. */
  problems?: ReadonlyMap<string, string>;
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
    problems,
    onUploadPendingChange,
  };
  const entries = shownFields(fields, values, editing, state.operation, state.role, omit);
  const sourceFor = (c: Column) => {
    if (!c.source || !entries.some(([key]) => key === c.source)) return;
    return { label: fields[c.source].label, value: scalar(values[c.source]) };
  };
  const controls = (items: typeof entries, footer?: ReactNode) => (
    <div className="sp-ui-fields">
      {items.map(([key, c]) => {
        const problem = state.problems?.get(`${path}${key}`);
        return (
          <Fragment key={key}>
            <FieldInput
              path={`${path}${key}`}
              title={key === collection?.title}
              slug={key === collection?.slug}
              source={sourceFor(c)}
              column={c}
              value={values[key]}
              invalid={problem !== undefined}
              onChange={(v) => onChangeRef.current(key, v)}
              disabled={disabled || !canWrite(c, state.operation, state.role)}
              editing={editing}
              objects={state.objects}
              operation={state.operation}
              role={state.role}
            />
            {problem && (
              <span role="alert" className="sp-ui-field-error sp-ui-field-problem">
                {problem}
              </span>
            )}
          </Fragment>
        );
      })}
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
