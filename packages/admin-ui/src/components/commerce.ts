import { isRow, label as humanLabel, text, type Row } from "../model.js";

export type BadgeIntent = "stable" | "informational" | "medium" | "high" | "draft";

// Keep the stored status for filters and fulfillment actions.
export function orderDisplayStatus(row: Row, status: string): string {
  const paidAt = text(row.paidAt);
  return status === "processing" && row.paymentMethod !== "cod" && paidAt && Number.isFinite(Date.parse(paidAt))
    ? "paid"
    : status;
}

export function statusIntent(status: string): BadgeIntent {
  switch (status.toLowerCase()) {
    case "published":
    case "publish":
    case "active":
    case "completed":
    case "paid":
      return "stable";
    case "scheduled":
    case "future":
    case "processing":
      return "informational";
    case "pending":
    case "review":
    case "private":
    case "on-hold":
      return "medium";
    case "failed":
    case "cancelled":
    case "canceled":
    case "trash":
    case "archived":
      return "high";
    default:
      return "draft";
  }
}

export function formatAvailability(value: string): { label: string; intent: BadgeIntent } {
  switch (value.toLowerCase()) {
    case "instock":
      return { label: "In stock", intent: "stable" };
    case "outofstock":
      return { label: "Out of stock", intent: "high" };
    default:
      return { label: humanLabel(value), intent: "draft" };
  }
}

export function formatOrderMoney(amount: unknown, currency?: unknown): string {
  const raw =
    typeof amount === "number"
      ? String(amount)
      : typeof amount === "string"
        ? amount.trim()
        : "";
  if (!raw) return "—";
  const code = typeof currency === "string" ? currency.trim() : "";
  return code ? `${raw} ${code}` : raw;
}

export function isNonZeroMoney(amount: unknown): boolean {
  if (typeof amount === "number") return Number.isFinite(amount) && amount !== 0;
  if (typeof amount !== "string") return false;
  const parsed = Number(amount.trim());
  return Number.isFinite(parsed) && parsed !== 0;
}

export function formatOrderCustomer(row: Row): string {
  const billing = isRow(row.billing) ? row.billing : undefined;
  const first = text(billing?.first_name)?.trim();
  const last = text(billing?.last_name)?.trim();
  const fullName = [first, last].filter(Boolean).join(" ");
  if (fullName) return fullName;
  const company = text(billing?.company)?.trim();
  if (company) return company;
  const email = text(billing?.email)?.trim();
  if (email) return email;
  if (typeof row.customer === "number" && Number.isSafeInteger(row.customer) && row.customer > 0) {
    return `Customer #${row.customer}`;
  }
  return "Guest";
}

function orderQuantity(value: unknown): number | undefined {
  const quantity = typeof value === "string" && value.trim() ? Number(value) : value;
  return typeof quantity === "number" && Number.isFinite(quantity) ? quantity : undefined;
}

/** A line's quantity, or a dash when the order doesn't say. */
export function formatOrderQuantity(value: unknown): string {
  const quantity = orderQuantity(value);
  return quantity === undefined ? "—" : `×${quantity}`;
}

export function formatOrderLinesSummary(lines: unknown): { short: string; full: string } | null {
  if (!Array.isArray(lines) || lines.length === 0) return null;
  const parts: string[] = [];
  for (const entry of lines) {
    if (!isRow(entry)) continue;
    const name = text(entry.name)?.trim() || "Item";
    const quantity = orderQuantity(entry.quantity);
    parts.push(quantity === undefined ? name : `${quantity}× ${name}`);
  }
  if (parts.length === 0) return null;
  const full = parts.join(", ");
  const short =
    parts.length <= 2 ? full : `${parts.slice(0, 2).join(", ")} +${parts.length - 2} more`;
  return { short, full };
}

export function formatOrderDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";
  const normalized =
    value.includes("T") && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? `${value}Z` : value;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
}
