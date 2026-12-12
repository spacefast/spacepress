import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { formatErrorMessage } from "../client.js";
import {
  allowed,
  defaultListColumns,
  label as humanLabel,
  safeHref,
  singularLabel,
  stripHtml,
  type Collection,
  type Column,
  type Row,
} from "../model.js";
import { LoadingState, useAdminClient, useAsyncLoad } from "./context.js";

export type CollectionListQuery = {
  page?: number;
  perPage?: number;
  search?: string;
  status?: string;
  orderBy?: string;
  direction?: "asc" | "desc";
};

export type CollectionListProps = {
  collection: Collection;
  query: CollectionListQuery;
  onQueryChange: (next: CollectionListQuery) => void;
  onCreate: () => void;
  onEdit: (row: Row) => void;
  /** Optional href builder for row title links (enables native link navigation & open-in-new-tab). */
  getRowHref?: (row: Row) => string | undefined;
  /** Optional controlled visible secondary columns (for persisted table view preferences). */
  visibleColumns?: string[];
  onVisibleColumnsChange?: (columns: string[]) => void;
  onResetView?: () => void;
  isViewModified?: boolean;
  /** Optional extra header actions (e.g. "Open full admin"). */
  headerActions?: ReactNode;
};

function formatDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";
  const normalized =
    value.includes("T") && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? `${value}Z` : value;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

function statusTone(status: string): string {
  switch (status.toLowerCase()) {
    case "published":
    case "publish":
    case "active":
    case "completed":
    case "paid":
      return "is-success";
    case "scheduled":
    case "future":
    case "processing":
      return "is-info";
    case "pending":
    case "review":
    case "private":
      return "is-warning";
    case "failed":
    case "cancelled":
    case "canceled":
    case "trash":
    case "archived":
      return "is-error";
    default:
      return "";
  }
}

const NON_SORTABLE_COLUMN_TYPES = new Set([
  "json",
  "group",
  "repeater",
  "blocks",
  "mediaList",
  "select",
  "refList",
]);

const COMMERCE_PRODUCT_SORTABLE = new Set([
  "id",
  "uid",
  "name",
  "slug",
  "description",
  "shortDescription",
  "status",
  "sku",
  "price",
  "availability",
  "virtual",
  "downloadable",
  "stockQuantity",
]);

const COMMERCE_ORDER_SORTABLE = new Set([
  "id",
  "status",
  "createdAt",
  "updatedAt",
  "customer",
  "total",
  "currency",
]);

function isSortableColumn(c: Collection, colId: string, isNative: boolean): boolean {
  if (colId === "_modified" || colId === c.primaryKey) return true;
  if (isNative) return colId === c.title;
  const col = c.columns[colId];
  if (!col) return false;
  if (col.multiple || NON_SORTABLE_COLUMN_TYPES.has(col.type)) return false;
  if (c.kindType === "post" && c.content === colId) return false;
  if (c.commerce === "order") {
    return COMMERCE_ORDER_SORTABLE.has(colId);
  }
  if (c.commerce === "product") {
    return COMMERCE_PRODUCT_SORTABLE.has(colId) || col.commerceMeta === true;
  }
  return true;
}

function formatCellText(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") {
    const cleaned = value.includes("<") ? stripHtml(value) : value;
    return cleaned || "—";
  }
  if (Array.isArray(value)) {
    return value.length === 0 ? "—" : value.length === 1 ? "1 item" : `${value.length} items`;
  }
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function renderCellValue(id: string, col: Column | undefined, value: unknown): ReactNode {
  if (id === "_modified") {
    return <span className="sp-ui-cell-muted">{formatDate(value)}</span>;
  }
  if (value === null || value === undefined || value === "") {
    return <span className="sp-ui-cell-muted">—</span>;
  }
  if (!col) return <span className="sp-ui-cell-truncate">{formatCellText(value)}</span>;
  if (id === "status" || ((col.type === "enum" || col.options.length > 0) && typeof value === "string")) {
    if (typeof value !== "string" || !value) return <span className="sp-ui-cell-muted">—</span>;
    return (
      <span className={`sp-ui-badge ${statusTone(value)}`.trim()}>{humanLabel(value)}</span>
    );
  }
  if (col.type === "boolean") {
    const truthy = value === true || value === 1;
    return (
      <span className={`sp-ui-badge ${truthy ? "is-success" : ""}`.trim()}>
        {truthy ? "Yes" : "No"}
      </span>
    );
  }
  if (col.type === "date" || col.type === "timestamp" || col.type === "datetime") {
    return <span className="sp-ui-cell-muted">{formatDate(value)}</span>;
  }
  if (id === "slug" || col.type === "url" || col.type === "email") {
    const textVal = formatCellText(value);
    return textVal === "—" ? (
      <span className="sp-ui-cell-muted">—</span>
    ) : (
      <code className="sp-ui-cell-code">{textVal}</code>
    );
  }
  const formatted = formatCellText(value);
  return formatted === "—" ? (
    <span className="sp-ui-cell-muted">—</span>
  ) : (
    <span className="sp-ui-cell-truncate">{formatted}</span>
  );
}

export function CollectionList({
  collection: c,
  query,
  onQueryChange,
  onCreate,
  onEdit,
  getRowHref,
  visibleColumns,
  onVisibleColumnsChange,
  onResetView,
  isViewModified,
  headerActions,
}: CollectionListProps) {
  const client = useAdminClient();
  const [revision, setRevision] = useState(0);
  const [actionError, setActionError] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<Row[] | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  const viewMenuRef = useRef<HTMLDivElement | null>(null);
  const confirmTitleId = useId();
  const deleteTriggerRef = useRef<HTMLElement | null>(null);
  const confirmDialogRef = useRef<HTMLDivElement | null>(null);
  const confirmCancelRef = useRef<HTMLButtonElement | null>(null);
  const deletingRef = useRef(deleting);
  deletingRef.current = deleting;
  const wasConfirmOpenRef = useRef(false);

  const isConfirmOpen = confirmDelete !== null;
  useEffect(() => {
    if (isConfirmOpen) {
      wasConfirmOpenRef.current = true;
      confirmCancelRef.current?.focus();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          if (!deletingRef.current) {
            e.preventDefault();
            setConfirmDelete(null);
          }
          return;
        }
        if (e.key === "Tab") {
          const dialog = confirmDialogRef.current;
          if (!dialog) return;
          const focusables = Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
            ),
          );
          if (focusables.length === 0) {
            e.preventDefault();
            dialog.focus();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;
          if (e.shiftKey) {
            if (!active || active === first || !dialog.contains(active)) {
              e.preventDefault();
              last.focus();
            }
          } else if (!active || active === last || !dialog.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
      };
    }
    if (wasConfirmOpenRef.current) {
      wasConfirmOpenRef.current = false;
      const trigger = deleteTriggerRef.current;
      deleteTriggerRef.current = null;
      if (trigger?.isConnected) {
        trigger.focus();
      }
    }
  }, [isConfirmOpen]);

  useEffect(() => {
    if (isConfirmOpen && deleting) {
      confirmDialogRef.current?.focus();
    }
  }, [isConfirmOpen, deleting]);

  useEffect(() => {
    if (!viewMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewMenuOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (viewMenuRef.current && !viewMenuRef.current.contains(e.target as Node)) {
        setViewMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [viewMenuOpen]);

  const page = Math.max(1, query.page ?? 1);
  const perPage = Math.min(100, Math.max(1, query.perPage ?? 20));
  const search = query.search ?? "";
  const statusFilter = query.status ?? "all";
  const orderBy = query.orderBy ?? c.primaryKey;
  const direction = query.direction ?? "desc";

  const singular = singularLabel(c);
  const isNative = Boolean(client.nativeConfig(c.name));
  const canCreate = allowed(c.access.create, client.role);
  const canDelete = allowed(c.access.delete, client.role);
  const canFilterStatus = Boolean(
    c.columns.status?.options?.length &&
      c.columns.status.options.length > 1 &&
      (!isNative ||
        (allowed(c.access.update, client.role) &&
          ["author", "editor", "admin"].includes(client.role))),
  );

  const state = useAsyncLoad(
    async () => ({
      ...(await client.list(c, {
        page,
        perPage,
        search,
        status: canFilterStatus ? statusFilter : undefined,
        orderBy,
        direction,
      })),
      page,
    }),
    [client, c, page, perPage, search, statusFilter, canFilterStatus, orderBy, direction, revision],
  );

  const titleField = c.title && c.title in c.columns ? c.title : c.primaryKey;
  const defaultSecondaryColumns = useMemo(() => {
    const cols = defaultListColumns(c, titleField);
    if (isNative && !c.ui?.defaultColumns?.length && cols.length < 4) {
      cols.push("_modified");
    }
    return cols;
  }, [c, titleField, isNative]);

  const availableSecondaryColumns = useMemo(() => {
    const cols = Object.keys(c.columns).filter((id) => id !== titleField);
    if (isNative) cols.push("_modified");
    return cols;
  }, [c, titleField, isNative]);

  const secondaryColumns = useMemo(() => {
    if (visibleColumns) {
      return visibleColumns.filter(
        (id) => id !== titleField && availableSecondaryColumns.includes(id),
      );
    }
    return defaultSecondaryColumns;
  }, [visibleColumns, titleField, availableSecondaryColumns, defaultSecondaryColumns]);

  const toggleColumn = (colId: string) => {
    if (!onVisibleColumnsChange) return;
    const next = secondaryColumns.includes(colId)
      ? secondaryColumns.filter((id) => id !== colId)
      : [...secondaryColumns, colId];
    onVisibleColumnsChange(next);
  };

  const queryRef = useRef(query);
  queryRef.current = query;
  const onQueryChangeRef = useRef(onQueryChange);
  onQueryChangeRef.current = onQueryChange;
  const steppedBackValueRef = useRef<object | null>(null);

  useEffect(() => {
    if (state.kind !== "ready" || state.value.page !== page) return;
    if (state.value.rows.length > 0 || page <= 1) {
      steppedBackValueRef.current = null;
      return;
    }
    if (steppedBackValueRef.current === state.value) return;
    steppedBackValueRef.current = state.value;
    onQueryChangeRef.current({ ...queryRef.current, page: page - 1 });
  }, [state, page]);

  const isCurrentReady = state.kind === "ready" && state.value.page === page;
  const rows = isCurrentReady ? state.value.rows : [];
  const rowId = (row: Row) => String(row[c.primaryKey]);
  const visibleSelected = selectedIds.filter((id) => rows.some((r) => rowId(r) === id));
  const allSelected = rows.length > 0 && visibleSelected.length === rows.length;

  const toggleSort = (field: string) => {
    const nextDir: "asc" | "desc" =
      orderBy === field && direction === "desc" ? "asc" : "desc";
    onQueryChange({ ...query, page: 1, orderBy: field, direction: nextDir });
  };

  const openConfirmDelete = (items: Row[], trigger: HTMLElement | null) => {
    deleteTriggerRef.current = trigger;
    setConfirmDelete(items);
  };

  const runDelete = async (items: Row[]) => {
    setDeleting(true);
    setActionError("");
    try {
      const results = await Promise.allSettled(
        items.map(async (item) => {
          const id = rowId(item);
          await client.remove(c, id);
          return id;
        }),
      );
      const succeededIds = new Set<string>();
      let firstError: unknown = null;
      for (const result of results) {
        if (result.status === "fulfilled") {
          succeededIds.add(result.value);
        } else if (firstError === null) {
          firstError = result.reason;
        }
      }
      if (succeededIds.size > 0) {
        setSelectedIds((prev) => prev.filter((id) => !succeededIds.has(id)));
        const clearedPage =
          page > 1 && rows.length > 0 && rows.every((r) => succeededIds.has(rowId(r)));
        if (clearedPage) {
          onQueryChangeRef.current({ ...queryRef.current, page: page - 1 });
        }
        setRevision((r) => r + 1);
      }
      if (firstError !== null) {
        setActionError(formatErrorMessage(firstError));
      }
      setConfirmDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const perPageOptions = useMemo(() => {
    const base = [10, 20, 50, 100];
    return base.includes(perPage) ? base : [...base, perPage].sort((a, b) => a - b);
  }, [perPage]);

  const totalItems = isCurrentReady
    ? (state.value.total ?? (page - 1) * perPage + rows.length + (state.value.hasMore ? 1 : 0))
    : 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const hasNext = isCurrentReady && (state.value.hasMore || page < totalPages);

  return (
    <div className="sp-ui-root sp-ui-page">
      <header className="sp-ui-header">
        <div className="sp-ui-header-text">
          <h1 className="sp-ui-title">{c.label}</h1>
          {c.ui?.description ? <p className="sp-ui-subtitle">{c.ui.description}</p> : null}
        </div>
        <div className="sp-ui-header-actions">
          {headerActions}
          {state.kind === "ready" ? (
            <button
              type="button"
              className="sp-ui-btn sp-ui-btn-primary"
              disabled={!canCreate}
              onClick={onCreate}
            >
              New {singular}
            </button>
          ) : null}
        </div>
      </header>

      {canFilterStatus ? (
        <div className="sp-ui-tabs" role="tablist" aria-label="Filter by status">
          {["all", ...(c.columns.status?.options ?? [])].map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                className={`sp-ui-tab${active ? " is-active" : ""}`}
                onClick={() =>
                  onQueryChange({
                    ...query,
                    page: 1,
                    status: status === "all" ? undefined : status,
                  })
                }
              >
                {status === "all" ? "All" : humanLabel(status)}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="sp-ui-toolbar">
        {c.title ? (
          <input
            type="search"
            className="sp-ui-search"
            placeholder={`Search ${c.label.toLowerCase()}…`}
            aria-label={`Search ${c.label}`}
            value={search}
            onChange={(e) =>
              onQueryChange({ ...query, page: 1, search: e.target.value || undefined })
            }
          />
        ) : (
          <div />
        )}
        <div className="sp-ui-toolbar-right">
          {canDelete && visibleSelected.length > 0 ? (
            <button
              type="button"
              className="sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm"
              onClick={(e) =>
                openConfirmDelete(
                  rows.filter((r) => visibleSelected.includes(rowId(r))),
                  e.currentTarget,
                )
              }
            >
              Delete {visibleSelected.length} selected
            </button>
          ) : null}
          <div className="sp-ui-view-options" ref={viewMenuRef}>
            <button
              type="button"
              className="sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm"
              aria-expanded={viewMenuOpen}
              aria-haspopup="dialog"
              onClick={() => setViewMenuOpen((open) => !open)}
            >
              View options
            </button>
            {viewMenuOpen ? (
              <div className="sp-ui-view-config" role="dialog" aria-label="View options">
                <div className="sp-ui-view-config-title">Items per page</div>
                <div
                  className="sp-ui-view-config-perpage"
                  role="radiogroup"
                  aria-label="Items per page"
                >
                  {perPageOptions.map((size) => {
                    const active = perPage === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`sp-ui-view-config-pill${active ? " is-active" : ""}`}
                        onClick={() => onQueryChange({ ...query, page: 1, perPage: size })}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {onVisibleColumnsChange ? (
                  <>
                    <div className="sp-ui-view-config-title">Columns</div>
                    <div className="sp-ui-view-config-list">
                      {availableSecondaryColumns.map((colId) => {
                        const col = c.columns[colId];
                        const heading =
                          colId === "_modified" ? "Updated" : (col?.label ?? humanLabel(colId));
                        const active = secondaryColumns.includes(colId);
                        return (
                          <button
                            key={colId}
                            type="button"
                            aria-label={heading}
                            aria-pressed={active}
                            className={`sp-ui-view-config-item${active ? " is-active" : ""}`}
                            onClick={() => toggleColumn(colId)}
                          >
                            {heading}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : null}
                {onResetView ? (
                  <div className="sp-ui-view-config-footer">
                    <button
                      type="button"
                      className="sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm"
                      disabled={!isViewModified}
                      onClick={() => {
                        onResetView();
                      }}
                    >
                      Reset view
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {actionError ? (
        <div className="sp-ui-body" style={{ paddingBottom: 0 }}>
          <div role="alert" className="sp-ui-notice sp-ui-notice-error">
            <span>{actionError}</span>
            <button
              type="button"
              className="sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm"
              onClick={() => setActionError("")}
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      {!isCurrentReady ? (
        <LoadingState state={state.kind === "error" ? state : { kind: "loading" }} />
      ) : rows.length === 0 ? (
        <div className="sp-ui-empty">
          <p>
            {page > 1
              ? `No ${c.label.toLowerCase()} on page ${page}.`
              : search || statusFilter !== "all"
                ? `No matching ${c.label.toLowerCase()} found.`
                : `No ${c.label.toLowerCase()} yet.`}
          </p>
          {page > 1 ? (
            <button
              type="button"
              className="sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm"
              onClick={() => onQueryChange({ ...query, page: Math.max(1, page - 1) })}
            >
              Previous page
            </button>
          ) : null}
        </div>
      ) : (
        <>
              <div className="sp-ui-table-wrap">
                <table className="sp-ui-table">
                  <thead>
                    <tr>
                      {canDelete ? (
                        <th style={{ width: 36 }}>
                          <input
                            type="checkbox"
                            className="sp-ui-checkbox"
                            aria-label={`Select all ${c.label}`}
                            checked={allSelected}
                            onChange={(e) =>
                              setSelectedIds(e.target.checked ? rows.map(rowId) : [])
                            }
                          />
                        </th>
                      ) : null}
                      {(() => {
                        const titleSortable = isSortableColumn(c, titleField, isNative);
                        const titleHeading =
                          c.columns[titleField]?.label ?? humanLabel(titleField);
                        return (
                          <th
                            aria-sort={
                              titleSortable && orderBy === titleField
                                ? direction === "asc"
                                  ? "ascending"
                                  : "descending"
                                : undefined
                            }
                          >
                            {titleSortable ? (
                              <button
                                type="button"
                                className="sp-ui-sort-btn"
                                onClick={() => toggleSort(titleField)}
                              >
                                {titleHeading}
                                {orderBy === titleField ? (
                                  <span aria-hidden="true">
                                    {direction === "asc" ? " ↑" : " ↓"}
                                  </span>
                                ) : null}
                              </button>
                            ) : (
                              titleHeading
                            )}
                          </th>
                        );
                      })()}
                      {secondaryColumns.map((colId) => {
                        const col = c.columns[colId];
                        const sortable = isSortableColumn(c, colId, isNative);
                        const heading =
                          colId === "_modified" ? "Updated" : (col?.label ?? humanLabel(colId));
                        return (
                          <th
                            key={colId}
                            aria-sort={
                              sortable && orderBy === colId
                                ? direction === "asc"
                                  ? "ascending"
                                  : "descending"
                                : undefined
                            }
                          >
                            {sortable ? (
                              <button
                                type="button"
                                className="sp-ui-sort-btn"
                                onClick={() => toggleSort(colId)}
                              >
                                {heading}
                                {orderBy === colId ? (
                                  <span aria-hidden="true">
                                    {direction === "asc" ? " ↑" : " ↓"}
                                  </span>
                                ) : null}
                              </button>
                            ) : (
                              heading
                            )}
                          </th>
                        );
                      })}
                      <th style={{ textAlign: "right" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const id = rowId(row);
                      const checked = visibleSelected.includes(id);
                      const titleText = formatCellText(row[titleField]);
                      const href = safeHref(getRowHref?.(row));
                      const link = safeHref(row._link);
                      return (
                        <tr key={id}>
                          {canDelete ? (
                            <td>
                              <input
                                type="checkbox"
                                className="sp-ui-checkbox"
                                aria-label={`Select ${titleText}`}
                                checked={checked}
                                onChange={(e) =>
                                  setSelectedIds((prev) =>
                                    e.target.checked
                                      ? [...new Set([...prev, id])]
                                      : prev.filter((item) => item !== id),
                                  )
                                }
                              />
                            </td>
                          ) : null}
                          <td>
                            {href ? (
                              <a
                                href={href}
                                className="sp-ui-row-title"
                                onClick={(e) => {
                                  if (
                                    !e.metaKey &&
                                    !e.ctrlKey &&
                                    !e.shiftKey &&
                                    !e.altKey &&
                                    e.button === 0
                                  ) {
                                    e.preventDefault();
                                    onEdit(row);
                                  }
                                }}
                              >
                                {titleText}
                              </a>
                            ) : (
                              <button
                                type="button"
                                className="sp-ui-row-title"
                                onClick={() => onEdit(row)}
                              >
                                {titleText}
                              </button>
                            )}
                          </td>
                          {secondaryColumns.map((colId) => (
                            <td key={colId}>
                              {renderCellValue(colId, c.columns[colId], row[colId])}
                            </td>
                          ))}
                          <td>
                            <div className="sp-ui-row-actions">
                              <button
                                type="button"
                                className="sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm"
                                onClick={() => onEdit(row)}
                              >
                                Edit
                              </button>
                              {link ? (
                                <a
                                  href={link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm"
                                >
                                  View
                                </a>
                              ) : null}
                              {canDelete ? (
                                <button
                                  type="button"
                                  className="sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm"
                                  onClick={(e) => openConfirmDelete([row], e.currentTarget)}
                                >
                                  Delete
                                </button>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="sp-ui-pagination">
                <span>
                  {state.value.total !== undefined
                    ? `${state.value.total} item${state.value.total === 1 ? "" : "s"} · Page ${page} of ${totalPages}`
                    : `Page ${page}`}
                </span>
                <div className="sp-ui-pagination-controls">
                  <button
                    type="button"
                    className="sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm"
                    disabled={page <= 1}
                    onClick={() => onQueryChange({ ...query, page: Math.max(1, page - 1) })}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm"
                    disabled={!hasNext}
                    onClick={() => onQueryChange({ ...query, page: page + 1 })}
                  >
                    Next
                  </button>
                </div>
              </div>
        </>
      )}

      {confirmDelete ? (
        <div
          className="sp-ui-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={confirmTitleId}
        >
          <div className="sp-ui-dialog" ref={confirmDialogRef} tabIndex={-1}>
            <h2 id={confirmTitleId}>
              {confirmDelete.length === 1
                ? `Delete ${singular}`
                : `Delete ${confirmDelete.length} ${c.label}`}
            </h2>
            <p>
              {confirmDelete.length === 1
                ? `Delete "${formatCellText(confirmDelete[0]?.[c.title ?? c.primaryKey])}"?`
                : `Delete ${confirmDelete.length} selected items?`}
            </p>
            <div className="sp-ui-dialog-actions">
              <button
                ref={confirmCancelRef}
                type="button"
                className="sp-ui-btn sp-ui-btn-secondary"
                disabled={deleting}
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sp-ui-btn sp-ui-btn-danger"
                disabled={deleting}
                onClick={() => void runDelete(confirmDelete)}
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
