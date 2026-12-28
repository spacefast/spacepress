// Fields that point at something else: records, media and files. Internal to Fields.
import { arrowDown, arrowUp, closeSmall } from "@wordpress/icons";
import { Button, Combobox, Field, Fieldset, IconButton } from "@wordpress/ui";
import { useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";
import { formatErrorMessage, type Choice, type SpacepressAdminClient } from "../client.js";
import { allowed, type Column } from "../model.js";
import { useAdminClient, useAsyncLoad, type LoadState } from "./context.js";
import { EditingState } from "./editingState.js";
import { AlertNotice, useLatest } from "./ui.js";

const isNumeric = (column: Column) =>
  ["integer", "media", "mediaList", "refList"].includes(column.type);

function search(client: SpacepressAdminClient, column: Column, query: string, signal: AbortSignal) {
  return column.reference
    ? client.searchRecords(column.reference, query, signal)
    : client.searchMedia(query, signal, column.accept);
}

type OptionSearch = {
  query: string | null;
  setQuery: (query: string | null) => void;
  /** Results for what is typed now, never for an earlier search. */
  choices: Choice[];
  pending: boolean;
  /** Records and media can be added after the form loads, so opening asks again. */
  reload: () => void;
  state: LoadState<Choice[]>;
};

function useOptionSearch(column: Column): OptionSearch {
  const client = useAdminClient();
  const [query, setQuery] = useState<string | null>(null);
  const [settled, setSettled] = useState("");
  const [opened, setOpened] = useState(0);
  useEffect(() => {
    if (!query) {
      setSettled("");
      return;
    }
    const timer = setTimeout(() => setSettled(query), 250);
    return () => clearTimeout(timer);
  }, [query]);
  const state = useAsyncLoad(
    (signal) => search(client, column, settled, signal),
    [client, column.reference?.collection, column.reference?.column, column.accept, settled, opened],
  );
  const current = settled === (query ?? "");
  return {
    query,
    setQuery,
    choices: state.kind === "ready" && current ? state.value : [],
    pending: state.kind === "loading" || !current,
    reload: () => setOpened((count) => count + 1),
    state,
  };
}

/** Names of the values a field already holds, which a first page of results may not include. */
function useChosen(column: Column, ids: string[]) {
  const client = useAdminClient();
  const [known, setKnown] = useState(() => ({ client, byId: new Map<string, Choice | null>() }));
  const byId = known.client === client ? known.byId : new Map<string, Choice | null>();
  const missing = ids.filter((id) => !byId.has(id));
  const add = (choices: Choice[], asked: string[] = []) =>
    setKnown((previous) => {
      const next = new Map(previous.client === client ? previous.byId : []);
      // One that can't be read is remembered too, so it isn't asked for again.
      for (const id of asked) next.set(id, null);
      for (const choice of choices) next.set(choice.value, choice);
      return { client, byId: next };
    });
  const loaded = useAsyncLoad(
    async (signal) => ({
      asked: missing,
      choices: column.reference
        ? await client.recordsById(column.reference, missing, isNumeric(column), signal)
        : await client.mediaById(missing, signal),
    }),
    [client, column.reference?.collection, column.reference?.column, missing.join()],
    missing.length > 0,
  );
  useEffect(() => {
    if (loaded.kind === "ready") add(loaded.value.choices, loaded.value.asked);
  }, [loaded]);
  return {
    add,
    choice: (id: string): Choice => byId.get(id) ?? { value: id, label: `#${id}` },
  };
}

function OptionCombobox({
  label,
  hideLabel,
  help,
  disabled,
  items,
  value,
  search,
  clearable = false,
  onChange,
}: {
  label: string;
  hideLabel?: boolean;
  help?: string;
  disabled: boolean;
  items: Choice[];
  value: Choice | null;
  search: OptionSearch;
  clearable?: boolean;
  onChange: (choice: Choice | null) => void;
}) {
  const { query, setQuery, pending, reload, state } = search;
  return (
    <Field.Root className="sp-ui-field" disabled={disabled}>
      <Field.Label className={hideLabel ? "sp-ui-sr-only" : "sp-ui-label"}>{label}</Field.Label>
      <Combobox.Root
        items={items}
        filter={null}
        value={value}
        inputValue={query ?? value?.label ?? ""}
        isItemEqualToValue={(a, b) => a.value === b.value}
        onInputValueChange={(next, { reason }) => {
          if (reason === "input-change") setQuery(next);
          else if (reason === "clear-press") setQuery(null);
        }}
        onOpenChange={(open) => {
          if (open) reload();
          else setQuery(null);
        }}
        onValueChange={(next, details) => {
          if (details.reason === "escape-key") return details.cancel();
          onChange(next);
        }}
      >
        <Combobox.InputGroup className="sp-ui-combobox">
          <Combobox.Input
            className="sp-ui-input"
            placeholder={hideLabel ? `${label}…` : `Search ${label.toLowerCase()}…`}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                event.currentTarget.getAttribute("aria-expanded") === "true"
              ) {
                event.preventDefault();
              }
            }}
          />
          {clearable && (
            <Combobox.Clear className="sp-ui-combobox-clear" aria-label={`Clear ${label}`} />
          )}
        </Combobox.InputGroup>
        <Combobox.Popup className="sp-ui-root sp-ui-menu">
          <Combobox.Empty>{pending ? "Searching…" : "No matches"}</Combobox.Empty>
          <Combobox.List aria-label={label}>
            <Combobox.ListBody>
              <Combobox.Collection>
                {(option: Choice) => (
                  <Combobox.Item key={option.value} value={option}>
                    <Combobox.ItemLabel>{option.label}</Combobox.ItemLabel>
                  </Combobox.Item>
                )}
              </Combobox.Collection>
            </Combobox.ListBody>
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
      {help && <Field.Description className="sp-ui-help">{help}</Field.Description>}
      {state.kind === "error" && (
        <AlertNotice intent="warning">
          <span>{state.message}</span>
        </AlertNotice>
      )}
    </Field.Root>
  );
}

/** One linked record. */
export function ReferenceField({
  column,
  value,
  onChange,
  disabled,
}: {
  column: Column;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled: boolean;
}) {
  const search = useOptionSearch(column);
  const id = typeof value === "string" || typeof value === "number" ? String(value) : "";
  const listed = search.choices.find((option) => option.value === id);
  // Closing a search or reopening reloads page one, which may never include the picked record.
  const chosen = useChosen(column, id && !listed && search.state.kind !== "loading" ? [id] : []);
  // Keep the name for the next reload.
  useEffect(() => {
    if (listed) chosen.add([listed]);
  }, [listed]);
  const selected = id ? (listed ?? chosen.choice(id)) : null;
  return (
    <OptionCombobox
      label={column.label}
      help={column.help || "Search readable records. Clear to remove the reference."}
      disabled={disabled}
      search={search}
      items={selected && !listed ? [selected, ...search.choices] : search.choices}
      value={selected}
      clearable
      onChange={(next) => {
        if (next) chosen.add([next]);
        onChange(next ? (isNumeric(column) ? Number(next.value) : next.value) : null);
      }}
    />
  );
}

/** Applies a change to the latest value, so two that finish together never undo each other. */
export type ChangeIds = (change: (ids: number[]) => number[]) => void;

const idsOf = (value: unknown) =>
  Array.isArray(value) ? value.filter((id): id is number => typeof id === "number") : [];

const without = (id: number) => (ids: number[]) => ids.filter((each) => each !== id);
const withId = (id: number) => (ids: number[]) => (ids.includes(id) ? ids : [...ids, id]);

function RemoveButton({ label, disabled, onClick }: {
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <IconButton
      {...buttonProps("ghost", "compact", "sp-ui-icon-btn")}
      icon={closeSmall}
      label={`Remove ${label}`}
      disabled={disabled}
      onClick={onClick}
    />
  );
}

export function MoveButtons({ label, index, count, disabled, onMove }: {
  label: string;
  index: number;
  count: number;
  disabled: boolean;
  onMove: (by: 1 | -1) => void;
}) {
  if (count < 2) return null;
  return (
    <>
      <IconButton
        {...buttonProps("ghost", "compact", "sp-ui-icon-btn")}
        icon={arrowUp}
        label={`Move ${label} up`}
        disabled={disabled || index === 0}
        onClick={() => onMove(-1)}
      />
      <IconButton
        {...buttonProps("ghost", "compact", "sp-ui-icon-btn")}
        icon={arrowDown}
        label={`Move ${label} down`}
        disabled={disabled || index === count - 1}
        onClick={() => onMove(1)}
      />
    </>
  );
}

/** Swap an item with its neighbour. */
export function moved<T>(items: T[], index: number, by: 1 | -1): T[] {
  const to = index + by;
  if (index < 0 || to < 0 || to >= items.length) return items;
  const next = items.slice();
  [next[index], next[to]] = [next[to]!, next[index]!];
  return next;
}

/** Several linked records, such as tags. */
export function LinksField({ column, value, onChange, disabled }: {
  column: Column;
  value: unknown;
  onChange: ChangeIds;
  disabled: boolean;
}) {
  const ids = idsOf(value);
  const search = useOptionSearch(column);
  const chosen = useChosen(column, ids.map(String));
  return (
    <Fieldset.Root className="sp-ui-links" disabled={disabled}>
      <Fieldset.Legend className="sp-ui-label">{column.label}</Fieldset.Legend>
      {ids.length > 0 && (
        <ul className="sp-ui-chosen" aria-label={column.label}>
          {ids.map((id) => {
            const { label } = chosen.choice(String(id));
            return (
              <li key={id}>
                <span>{label}</span>
                <RemoveButton label={label} disabled={disabled} onClick={() => onChange(without(id))} />
              </li>
            );
          })}
        </ul>
      )}
      <OptionCombobox
        label={`Add ${column.label.toLowerCase()}`}
        hideLabel
        help={column.help}
        disabled={disabled}
        search={search}
        items={search.choices.filter((option) => !ids.includes(Number(option.value)))}
        value={null}
        onChange={(next) => {
          if (!next) return;
          chosen.add([next]);
          search.setQuery(null);
          onChange(withId(Number(next.value)));
        }}
      />
    </Fieldset.Root>
  );
}

/** Tracks an upload, so the document waits for it, even when its field goes away. */
export function useUpload() {
  const notifyRef = useLatest(useContext(EditingState)?.onUploadPendingChange);
  const inFlight = useRef(0);
  const mounted = useRef(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      for (; inFlight.current > 0; inFlight.current--) notifyRef.current?.(-1);
    };
  }, []);
  /** `task` gets a function that keeps a result, unless the field is gone by then. */
  const start = async (task: (keep: (apply: () => void) => void) => Promise<void>) => {
    setBusy(true);
    setError("");
    inFlight.current++;
    notifyRef.current?.(1);
    try {
      await task((apply) => {
        if (mounted.current) apply();
      });
    } catch (e: unknown) {
      if (mounted.current) setError(formatErrorMessage(e));
    } finally {
      if (inFlight.current > 0) {
        inFlight.current--;
        notifyRef.current?.(-1);
      }
      if (mounted.current) setBusy(false);
    }
  };
  return { busy, error, start };
}

/** A button that opens the browser's file dialog. */
export function UploadButton({ children, accept, multiple, disabled, onFiles }: {
  children: ReactNode;
  accept?: string;
  multiple?: boolean;
  disabled: boolean;
  onFiles: (files: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button
        focusableWhenDisabled={false}
        type="button"
        {...buttonProps("secondary")}
        disabled={disabled}
        onClick={() => input.current?.click()}
      >
        {children}
      </Button>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        tabIndex={-1}
        aria-hidden="true"
        className="sp-ui-sr-only"
        disabled={disabled}
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          if (files.length) onFiles(files);
        }}
      />
    </>
  );
}

/** A preview, or nothing when the browser can't load it, as on a private site. */
function Preview({ url }: { url: string }) {
  const [failed, setFailed] = useState("");
  return failed === url ? null : (
    <img className="sp-ui-media-thumb" src={url} alt="" loading="lazy" onError={() => setFailed(url)} />
  );
}

/** One media file, or several: previews, an upload and a search of what is there. */
export function MediaField({ column, value, onChange, disabled }: {
  column: Column;
  value: unknown;
  onChange: ChangeIds;
  disabled: boolean;
}) {
  const client = useAdminClient();
  const many = column.type === "mediaList";
  const ids = many ? idsOf(value) : idsOf([value]);
  const noun = column.accept === "image" ? "image" : "file";
  const search = useOptionSearch(column);
  const chosen = useChosen(column, ids.map(String));
  const { busy, error, start } = useUpload();
  // A finished upload takes the one place, so nothing else may be chosen meanwhile.
  const locked = disabled || (busy && !many);
  const put = (id: number) => onChange(many ? withId(id) : () => [id]);
  return (
    <Fieldset.Root className="sp-ui-fieldset" disabled={disabled}>
      <Fieldset.Legend className="sp-ui-fieldset-title">{column.label}</Fieldset.Legend>
      {column.help && <p className="sp-ui-help">{column.help}</p>}
      {ids.length > 0 && (
        <ul className="sp-ui-media" aria-label={column.label}>
          {ids.map((id, index) => {
            const { label, image } = chosen.choice(String(id));
            return (
              <li key={id}>
                {image && <Preview url={image} />}
                <span className="sp-ui-media-name">{label}</span>
                <MoveButtons
                  label={label}
                  index={index}
                  count={ids.length}
                  disabled={disabled}
                  onMove={(by) => onChange((latest) => moved(latest, latest.indexOf(id), by))}
                />
                <RemoveButton label={label} disabled={locked} onClick={() => onChange(without(id))} />
              </li>
            );
          })}
        </ul>
      )}
      {error && (
        <AlertNotice intent="error">
          <span>{error}</span>
        </AlertNotice>
      )}
      {!disabled && (
        <div className="sp-ui-media-add">
          {allowed("author", client.role) && (
            <UploadButton
              accept={column.accept === "image" ? "image/*" : undefined}
              multiple={many}
              disabled={busy}
              onFiles={(files) =>
                void start(async (keep) => {
                  for (const file of files) {
                    const sent = await client.uploadMedia(file);
                    keep(() => {
                      chosen.add([sent]);
                      put(Number(sent.value));
                    });
                  }
                })
              }
            >
              {busy ? "Uploading…" : !many && ids.length ? `Upload another ${noun}` : `Upload ${noun}${many ? "s" : ""}`}
            </UploadButton>
          )}
          <OptionCombobox
            label={`Choose an existing ${noun}`}
            hideLabel
            disabled={locked}
            search={search}
            items={search.choices.filter((option) => !ids.includes(Number(option.value)))}
            value={null}
            onChange={(next) => {
              if (!next) return;
              chosen.add([next]);
              search.setQuery(null);
              put(Number(next.value));
            }}
          />
        </div>
      )}
    </Fieldset.Root>
  );
}
