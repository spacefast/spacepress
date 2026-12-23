// Page content as sections: an outline first, then one section's fields. The host owns the
// document, so every edit goes out as a path (`tiers.0.name`) and a value.
import { Button, IconButton, InputControl, InputLayout, SearchInput, SelectControl, SwitchControl, TextareaControl } from "@wordpress/ui";
import { arrowDown, arrowUp, chevronLeft, copy, plus, trash } from "@wordpress/icons";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";

export type ContentField = {
  kind: "text" | "url" | "media" | "number" | "boolean" | "choice" | "list" | "object";
  label?: string;
  options?: string[];
  item?: ContentField;
  fields?: Record<string, ContentField>;
  required?: string[];
  minItems?: number;
  /** Paths of the other pages that show this text. A change here changes them too. */
  sharedWith?: string[];
};

type Values = Record<string, unknown>;
type Change = (path: string, value: unknown) => void;

export type SectionFieldsProps = {
  fields: Record<string, ContentField>;
  /** Keys by section, then by line: the keys on one line are pieces of the same sentence, link or image. */
  sections?: string[][][];
  required?: string[];
  values: Values;
  /** The path last chosen on the page, or null for content that isn't a field. A new object marks it again. */
  active?: { path: string | null } | null;
  onChange: Change;
  /** Shows a section on the page. */
  onReveal?: (keys: string[]) => void;
  /** What a new list item starts as. */
  createItem: (item: ContentField) => unknown;
  /** The host's media picker around `value`. */
  renderMedia: (props: { value: string; label: string; onSelect: (url: string) => void }) => ReactNode;
};

type Shared = Pick<SectionFieldsProps, "createItem" | "renderMedia" | "onChange"> & { activePath?: string };

const top = (path: string) => path.split(".")[0]!;
const string = (value: unknown) => (typeof value === "string" || typeof value === "number" ? String(value) : "");

/** Every text a value holds, in order. */
function texts(value: unknown, field: ContentField | undefined): string[] {
  if (!field) return [];
  if (field.kind === "text") return string(value).trim() ? [string(value).trim()] : [];
  if (field.kind === "list" && Array.isArray(value)) return value.flatMap((item) => texts(item, field.item));
  if (field.kind === "object" && value && typeof value === "object") {
    return Object.entries(field.fields ?? {}).flatMap(([key, inner]) => texts((value as Values)[key], inner));
  }
  return [];
}

export function describeSection(lines: string[][], fields: Record<string, ContentField>, values: Values, index: number) {
  const content = lines.map((line) => ({
    title: line.some((key) => /^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(fields[key]?.label ?? "")),
    text: line.flatMap((key) => texts(values[key], fields[key])).join(" "),
  })).filter(({ text }) => text);
  const title = content.find((line) => line.title) ?? content[0];
  return {
    title: title?.text ?? `Section ${index + 1}`,
    summary: content.find((line) => line !== title)?.text ?? "",
    search: content.map(({ text }) => text).join(" ").toLowerCase(),
  };
}

function ListField({ path, field, value, ...shared }: { path: string; field: ContentField; value: unknown } & Shared) {
  const { onChange, createItem, activePath } = shared;
  const items = Array.isArray(value) ? (value as unknown[]) : [];
  const item = field.item ?? { kind: "text" };
  const change = (edit: (next: unknown[]) => void) => {
    const next = items.slice();
    edit(next);
    onChange(path, next);
  };
  const move = (from: number, to: number) => change((next) => next.splice(to, 0, ...next.splice(from, 1)));
  return (
    <fieldset className="sp-ui-content-list">
      <legend>{field.label}</legend>
      {items.map((entry, i) => {
        const itemPath = `${path}.${i}`;
        const name = `${field.label ?? "Item"} ${i + 1}`;
        const chosen = activePath === itemPath || activePath?.startsWith(itemPath + ".");
        return (
          <div key={i} className="sp-ui-content-item" data-active={chosen || undefined}>
            <div className="sp-ui-content-item-head">
              <span>{i + 1}</span>
              <IconButton {...buttonProps("ghost", "compact")} icon={arrowUp} label={`Move ${name} up`} disabled={i === 0} onClick={() => move(i, i - 1)} />
              <IconButton {...buttonProps("ghost", "compact")} icon={arrowDown} label={`Move ${name} down`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)} />
              <IconButton {...buttonProps("ghost", "compact")} icon={copy} label={`Duplicate ${name}`} onClick={() => change((next) => next.splice(i + 1, 0, structuredClone(entry)))} />
              <IconButton {...buttonProps("ghost", "compact")} icon={trash} label={`Remove ${name}`} disabled={items.length <= (field.minItems ?? 0)} onClick={() => change((next) => next.splice(i, 1))} />
            </div>
            <Control {...shared} path={itemPath} field={{ ...item, label: item.label || name }} value={entry} hideLabel={item.kind !== "object"} required />
          </div>
        );
      })}
      <Button {...buttonProps("secondary", "compact")} onClick={() => change((next) => next.push(createItem(item)))}>
        <Button.Icon icon={plus} /> Add
      </Button>
    </fieldset>
  );
}

function Control({ path, field, value, required, hideLabel = false, ...shared }: {
  path: string; field: ContentField; value: unknown; required?: boolean; hideLabel?: boolean;
} & Shared) {
  const { onChange, renderMedia, activePath } = shared;
  const label = field.label || path;
  const base = { label, hideLabelFromVision: hideLabel, className: "sp-ui-field", "data-active": activePath === path || undefined };
  switch (field.kind) {
    case "list":
      return <ListField {...shared} path={path} field={field} value={value} />;
    case "object":
      return (
        <div className="sp-ui-content-fields" role="group" aria-label={label}>
          {Object.entries(field.fields ?? {}).map(([key, inner]) => (
            <Control key={key} {...shared} path={`${path}.${key}`} field={{ ...inner, label: inner.label || key }}
              value={(value as Values | undefined)?.[key]} required={field.required?.includes(key)} />
          ))}
        </div>
      );
    case "boolean":
      return <SwitchControl label={label} checked={!!value} onCheckedChange={(next) => onChange(path, next)} />;
    case "choice": {
      const options = (field.options ?? []).map((option) => ({ label: option, value: option as string | null }));
      const items = required ? options : [{ label: "Not set", value: null }, ...options];
      const chosen = string(value) || (required ? field.options?.[0] : null) || null;
      return <SelectControl {...base} items={items} value={items.find((entry) => entry.value === chosen) ?? null}
        onValueChange={(next) => onChange(path, next?.value ?? undefined)} />;
    }
    case "media":
      return (
        <div className="sp-ui-content-media">
          {renderMedia({ value: string(value), label, onSelect: (url) => onChange(path, url) })}
          <InputControl {...base} label={`${label} address`} value={string(value)} onValueChange={(next) => onChange(path, next)} />
        </div>
      );
    case "number":
      return <InputControl {...base} type="number" value={string(value)} onValueChange={(next) => onChange(path, next === "" ? undefined : Number(next))} />;
    case "url":
      return <InputControl {...base} type="text" inputMode="url" spellCheck={false} autoCapitalize="none" value={string(value)} onValueChange={(next) => onChange(path, next)} />;
    default:
      return <TextareaControl {...base} rows={1} value={string(value)} onValueChange={(next) => onChange(path, next)}
        onKeyDown={(event) => { if (event.key === "Enter" && !event.nativeEvent.isComposing) event.preventDefault(); }} />;
  }
}

/** One sentence whose pieces have their own formatting on the page: a single box with a part per piece. */
function Sentence({ keys, label, values, onChange, activePath }: { keys: string[]; label: string; values: Values } & Shared) {
  const id = useId();
  return (
    <div className="sp-ui-content-sentence">
      <span id={id} className="sp-ui-content-label">{label}</span>
      <InputLayout role="group" aria-labelledby={id}>
        <span className="sp-ui-content-parts">
          {keys.map((key, i) => (
            <textarea key={key} rows={1} value={string(values[key])} data-active={activePath === key || undefined}
              aria-label={`${label}, part ${i + 1} of ${keys.length}`}
              onChange={(event) => onChange(key, event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter" && !event.nativeEvent.isComposing) event.preventDefault(); }} />
          ))}
        </span>
      </InputLayout>
    </div>
  );
}

/** `/es/ and 2 more pages` */
function otherPages(paths: string[]) {
  const more = paths.length - 2;
  return more > 0 ? `${paths.slice(0, 2).join(", ")} and ${more} more page${more === 1 ? "" : "s"}` : paths.join(", ");
}

function Line({ keys, fields, values, required, ...shared }: { keys: string[]; fields: Record<string, ContentField>; values: Values; required?: string[] } & Shared) {
  const parts = keys.filter((key) => fields[key]?.kind === "text" && !/ alt$/i.test(fields[key]?.label ?? ""));
  const sentence = parts.length > 1;
  const elsewhere = [...new Set(keys.flatMap((key) => fields[key]?.sharedWith ?? []))];
  return (
    <div className="sp-ui-content-line">
      {sentence && <Sentence {...shared} keys={parts} values={values} label={fields[parts[0]!]?.label ?? "Text"} />}
      {keys.filter((key) => fields[key] && !(sentence && parts.includes(key))).map((key) => (
        <Control key={key} {...shared} path={key} field={fields[key]!} value={values[key]} required={required?.includes(key)} />
      ))}
      {elsewhere.length > 0 && <p className="sp-ui-content-shared">Also shown on {otherPages(elsewhere)}</p>}
    </div>
  );
}

export function SectionFields({ fields, sections, required, values, active, onChange, onReveal, createItem, renderMedia }: SectionFieldsProps) {
  const groups = useMemo(() => {
    const listed = (sections ?? []).map((lines) => lines.map((line) => line.filter((key) => fields[key])).filter((line) => line.length))
      .filter((lines) => lines.length);
    const known = new Set(listed.flat(2));
    const rest = Object.keys(fields).filter((key) => !known.has(key)).map((key) => [key]);
    return rest.length ? [...listed, rest] : listed;
  }, [fields, sections]);
  const [open, setOpen] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  // The button that opened or closed a section is gone afterwards. A section opened from the page keeps focus there.
  const focusNext = useRef<string | null>(null);
  const single = groups.length < 2;
  const current = single ? 0 : open;

  useEffect(() => {
    // The section still open would look like the one that was clicked.
    if (active?.path === null) setOpen(null);
    const path = active?.path;
    if (!path) return;
    const index = groups.findIndex((lines) => lines.flat().includes(top(path)));
    if (index >= 0) setOpen(index);
  }, [active, groups]);
  useEffect(() => {
    if (active) root.current?.querySelector("[data-active]")?.scrollIntoView?.({ block: "nearest" });
  }, [active, current]);

  useEffect(() => {
    if (!focusNext.current) return;
    root.current?.querySelector<HTMLElement>(focusNext.current)?.focus();
    focusNext.current = null;
  }, [current]);

  if (!groups.length) return null;
  const shared = { onChange, createItem, renderMedia, activePath: active?.path ?? undefined };
  const locked = <p role="status" className="sp-ui-content-locked">{active?.path === null && "The text you selected is set in the page's code."}</p>;
  function show(index: number) {
    setOpen(index);
    onReveal?.(groups[index]!.flat());
  }

  if (current === null || !groups[current]) {
    const needle = query.trim().toLowerCase();
    const rows = groups.map((lines, index) => ({ index, ...describeSection(lines, fields, values, index) }))
      .filter((row) => row.search.includes(needle));
    return (
      <div ref={root} className="sp-ui-content">
        {locked}
        {groups.length > 8 && (
          <SearchInput aria-label="Search page content" placeholder="Search" value={query} onValueChange={setQuery} />
        )}
        <ul className="sp-ui-content-outline" aria-label="Page sections">
          {rows.map((row) => (
            <li key={row.index}>
              <button type="button" data-section={row.index} onClick={() => { focusNext.current = "h2"; show(row.index); }}>
                <span>{row.title}</span>
                {row.summary && <small>{row.summary}</small>}
              </button>
            </li>
          ))}
        </ul>
        {!rows.length && <p role="status" className="sp-ui-empty">No matching content.</p>}
      </div>
    );
  }
  const lines = groups[current]!;
  return (
    <div ref={root} className="sp-ui-content">
      {locked}
      {!single && (
        <div className="sp-ui-content-head">
          <IconButton {...buttonProps("ghost", "compact")} icon={chevronLeft} label="All sections" onClick={() => { focusNext.current = `[data-section="${current}"]`; setOpen(null); }} />
          <h2 tabIndex={-1}>{describeSection(lines, fields, values, current).title}</h2>
          <IconButton {...buttonProps("ghost", "compact")} icon={arrowUp} label="Previous section" disabled={current === 0} onClick={() => show(current - 1)} />
          <IconButton {...buttonProps("ghost", "compact")} icon={arrowDown} label="Next section" disabled={current === groups.length - 1} onClick={() => show(current + 1)} />
        </div>
      )}
      <div className="sp-ui-content-fields" key={current}>
        {lines.map((line) => <Line key={line[0]} {...shared} keys={line} fields={fields} values={values} required={required} />)}
      </div>
    </div>
  );
}
