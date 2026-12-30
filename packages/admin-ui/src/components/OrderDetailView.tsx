import { Badge, Button, Notice, Text } from "@wordpress/ui";
import { useState, type ReactNode } from "react";

import { formatErrorMessage } from "../client.js";
import { isRow, label as humanLabel, text, type Collection, type Row } from "../model.js";
import { DocumentHeader } from "./DocumentForm.js";
import { buttonProps } from "./buttonProps.js";
import {
  formatOrderCustomer,
  formatOrderDate,
  formatOrderMoney,
  formatOrderQuantity,
  isNonZeroMoney,
  orderDisplayStatus,
  statusIntent,
} from "./commerce.js";
import { useAdminClient, useAsyncLoad } from "./context.js";
import { AlertNotice } from "./ui.js";

type OrderDetailViewProps = {
  collection: Collection;
  id: string;
  row: Row;
  back?: ReactNode;
  headerActions?: ReactNode;
  onRecordSaved?: (row: Row) => void;
};

type AddressFields = {
  name?: string;
  company?: string;
  lines: string[];
  email?: string;
  phone?: string;
};

function parseAddress(value: unknown): AddressFields | null {
  if (!isRow(value)) return null;
  const first = text(value.first_name)?.trim();
  const last = text(value.last_name)?.trim();
  const name = [first, last].filter(Boolean).join(" ") || undefined;
  const company = text(value.company)?.trim() || undefined;
  const address1 = text(value.address_1)?.trim();
  const address2 = text(value.address_2)?.trim();
  const city = text(value.city)?.trim();
  const state = text(value.state)?.trim();
  const postcode = text(value.postcode)?.trim();
  const country = text(value.country)?.trim();
  const email = text(value.email)?.trim() || undefined;
  const phone = text(value.phone)?.trim() || undefined;

  const locality = [city, state, postcode].filter(Boolean).join(", ");
  const lines = [address1, address2, locality, country].filter((line): line is string =>
    Boolean(line),
  );
  if (!name && !company && lines.length === 0 && !email && !phone) {
    return null;
  }
  return { name, company, lines, email, phone };
}

function AddressBlock({ address, emptyText }: { address: AddressFields | null; emptyText: string }) {
  if (!address) {
    return <p className="sp-ui-order-muted">{emptyText}</p>;
  }
  return (
    <address className="sp-ui-order-address">
      {address.name ? <div className="sp-ui-order-address-name">{address.name}</div> : null}
      {address.company ? <div>{address.company}</div> : null}
      {address.lines.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
      {address.email ? (
        <div className="sp-ui-order-contact">
          <a href={`mailto:${address.email}`}>{address.email}</a>
        </div>
      ) : null}
      {address.phone ? (
        <div className="sp-ui-order-contact">
          <a href={`tel:${address.phone}`}>{address.phone}</a>
        </div>
      ) : null}
    </address>
  );
}

export function OrderDetailView({
  collection: c,
  id,
  row: initialRow,
  back,
  headerActions,
  onRecordSaved,
}: OrderDetailViewProps) {
  const client = useAdminClient();
  const [saved, setSaved] = useState<{ initial: Row; row: Row }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const current = saved?.initial === initialRow ? saved.row : initialRow;
  const orderId = Number(current[c.primaryKey] ?? id);
  const status = text(current.status) ?? "";
  const displayStatus = orderDisplayStatus(current, status);
  const transactionUrl = text(current.transactionUrl);
  const stripeUrl = transactionUrl && /^https:\/\/dashboard\.stripe\.com\/(?:test\/)?payments\/(?:pi|ch)_[a-zA-Z0-9]+$/.test(transactionUrl)
    ? transactionUrl
    : undefined;
  const currency = text(current.currency);
  const shippable = useAsyncLoad(() => client.canCompleteOrders(), [client]);
  const canMarkShipped =
    shippable.kind === "ready" &&
    shippable.value &&
    status === "processing" &&
    client.role === "admin" &&
    Number.isSafeInteger(orderId) &&
    orderId > 0;

  const handleMarkShipped = async () => {
    if (busy || !canMarkShipped) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await client.completeOrder(orderId);
      const refreshed = await client.read(c, id).catch(() => null);
      const nextRow = refreshed?.row ?? { ...current, status: "completed" };
      setSaved({ initial: initialRow, row: nextRow });
      onRecordSaved?.(nextRow);
      setNotice("Order marked as shipped.");
    } catch (reason: unknown) {
      setError(formatErrorMessage(reason));
      // The order may have changed elsewhere, or shipped before the answer was lost.
      const refreshed = await client.read(c, id).catch(() => null);
      if (refreshed) {
        setSaved({ initial: initialRow, row: refreshed.row });
        onRecordSaved?.(refreshed.row);
      }
    } finally {
      setBusy(false);
    }
  };

  const lines = Array.isArray(current.lines) ? current.lines.filter(isRow) : [];
  const shippingLines = Array.isArray(current.shippingLines)
    ? current.shippingLines.filter(isRow)
    : [];
  const couponLines = Array.isArray(current.couponLines) ? current.couponLines.filter(isRow) : [];
  const feeLines = Array.isArray(current.feeLines) ? current.feeLines.filter(isRow) : [];
  const taxLines = Array.isArray(current.taxLines) ? current.taxLines.filter(isRow) : [];
  const refunds = Array.isArray(current.refunds) ? current.refunds.filter(isRow) : [];

  const billing = parseAddress(current.billing);
  const shipping = parseAddress(current.shipping);
  const customerName = formatOrderCustomer(current);
  const paymentTitle = text(current.paymentTitle)?.trim() || text(current.paymentMethod)?.trim();
  const shippingSummary = shippingLines
    .map((line) => text(line.name)?.trim())
    .filter(Boolean)
    .join(", ");
  const couponSummary = couponLines
    .map((line) => text(line.code)?.trim() || text(line.name)?.trim())
    .filter(Boolean)
    .join(", ");

  return (
    <div className="sp-ui-root sp-ui-page">
      <div className="sp-ui-document">
        <DocumentHeader
          title={`Order #${String(current[c.primaryKey] ?? id)}`}
          back={back}
          actions={
            <>
              {headerActions}
              {canMarkShipped ? (
                <Button
                  type="button"
                  {...buttonProps("primary")}
                  loading={busy}
                  loadingAnnouncement="Marking shipped…"
                  disabled={busy}
                  onClick={() => void handleMarkShipped()}
                >
                  Mark as shipped
                </Button>
              ) : null}
            </>
          }
        />

        <div className="sp-ui-document-content sp-ui-order-detail">
          {notice ? (
            <Notice.Root
              intent="success"
              icon={null}
              role="status"
              className="sp-ui-notice sp-ui-notice-success"
            >
              <span>{notice}</span>
            </Notice.Root>
          ) : null}
          {error ? (
            <AlertNotice intent="error">
              <span>{error}</span>
            </AlertNotice>
          ) : null}

          <section className="sp-ui-order-summary" aria-label="Order summary">
            <div className="sp-ui-order-meta">
              <span className="sp-ui-order-meta-label">Status</span>
              {status ? (
                <Badge className="sp-ui-badge" intent={statusIntent(displayStatus)}>
                  {humanLabel(displayStatus)}
                </Badge>
              ) : (
                <span className="sp-ui-order-muted">—</span>
              )}
            </div>
            <div className="sp-ui-order-meta">
              <span className="sp-ui-order-meta-label">Customer</span>
              <bdi>{customerName}</bdi>
            </div>
            <div className="sp-ui-order-meta">
              <span className="sp-ui-order-meta-label">Placed</span>
              <span>{formatOrderDate(current.createdAt)}</span>
            </div>
            {current.paidAt ? (
              <div className="sp-ui-order-meta">
                <span className="sp-ui-order-meta-label">Paid</span>
                <span>{formatOrderDate(current.paidAt)}</span>
              </div>
            ) : null}
            {current.completedAt ? (
              <div className="sp-ui-order-meta">
                <span className="sp-ui-order-meta-label">Completed</span>
                <span>{formatOrderDate(current.completedAt)}</span>
              </div>
            ) : null}
            {paymentTitle || stripeUrl ? (
              <div className="sp-ui-order-meta">
                <span className="sp-ui-order-meta-label">Payment</span>
                {paymentTitle ? <span>{paymentTitle}</span> : null}
                {stripeUrl ? (
                  <a href={stripeUrl} target="_blank" rel="noopener noreferrer">View payment in Stripe</a>
                ) : null}
              </div>
            ) : null}
          </section>

          <section className="sp-ui-order-section" aria-label="Items">
            <Text render={<h2 />} className="sp-ui-order-section-title">
              Items
            </Text>
            {lines.length === 0 ? (
              <p className="sp-ui-order-muted">No line items recorded.</p>
            ) : (
              <div className="sp-ui-order-table-wrap">
                <table className="sp-ui-order-items-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th className="sp-ui-order-num">Qty</th>
                      <th className="sp-ui-order-num">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line, index) => {
                      const lineName = text(line.name)?.trim() || "Item";
                      const variation =
                        typeof line.variation === "number" && line.variation > 0
                          ? line.variation
                          : null;
                      return (
                        <tr key={String(line.id ?? index)}>
                          <td>
                            <div className="sp-ui-order-item-name">{lineName}</div>
                            {variation ? (
                              <div className="sp-ui-order-muted">Variation #{variation}</div>
                            ) : null}
                          </td>
                          <td className="sp-ui-order-num">{formatOrderQuantity(line.quantity)}</td>
                          <td className="sp-ui-order-num">
                            {formatOrderMoney(line.total ?? line.subtotal, currency)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <dl className="sp-ui-order-totals">
              <div className="sp-ui-order-total-row">
                <dt>Subtotal</dt>
                <dd>{formatOrderMoney(current.subtotal, currency)}</dd>
              </div>
              {isNonZeroMoney(current.shippingTotal) || shippingLines.length > 0 ? (
                <div className="sp-ui-order-total-row">
                  <dt>{shippingSummary ? `Shipping (${shippingSummary})` : "Shipping"}</dt>
                  <dd>{formatOrderMoney(current.shippingTotal, currency)}</dd>
                </div>
              ) : null}
              {isNonZeroMoney(current.discountTotal) || couponLines.length > 0 ? (
                <div className="sp-ui-order-total-row">
                  <dt>{couponSummary ? `Discount (${couponSummary})` : "Discount"}</dt>
                  <dd>-{formatOrderMoney(current.discountTotal, currency)}</dd>
                </div>
              ) : null}
              {feeLines.map((fee, index) => (
                <div key={String(fee.id ?? index)} className="sp-ui-order-total-row">
                  <dt>{text(fee.name)?.trim() || "Fee"}</dt>
                  <dd>{formatOrderMoney(fee.total, currency)}</dd>
                </div>
              ))}
              {isNonZeroMoney(current.taxTotal) || taxLines.length > 0 ? (
                <div className="sp-ui-order-total-row">
                  <dt>Tax</dt>
                  <dd>{formatOrderMoney(current.taxTotal, currency)}</dd>
                </div>
              ) : null}
              <div className="sp-ui-order-total-row sp-ui-order-total-grand">
                <dt>Total</dt>
                <dd>{formatOrderMoney(current.total, currency)}</dd>
              </div>
            </dl>
          </section>

          {refunds.length > 0 ? (
            <section className="sp-ui-order-section" aria-label="Refunds">
              <Text render={<h2 />} className="sp-ui-order-section-title">
                Refunds
              </Text>
              <ul className="sp-ui-order-refunds">
                {refunds.map((refund, index) => (
                  <li key={String(refund.id ?? index)} className="sp-ui-order-refund-row">
                    <div>
                      <strong>{formatOrderMoney(refund.amount, currency)}</strong>
                      {text(refund.reason)?.trim() ? (
                        <span className="sp-ui-order-muted"> · {text(refund.reason)?.trim()}</span>
                      ) : null}
                    </div>
                    <span className="sp-ui-order-muted">{formatOrderDate(refund.createdAt)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="sp-ui-order-addresses">
            <section className="sp-ui-order-section" aria-label="Billing address">
              <Text render={<h2 />} className="sp-ui-order-section-title">
                Billing & Contact
              </Text>
              <AddressBlock address={billing} emptyText="No billing address recorded." />
            </section>
            <section className="sp-ui-order-section" aria-label="Shipping address">
              <Text render={<h2 />} className="sp-ui-order-section-title">
                Shipping Address
              </Text>
              <AddressBlock address={shipping} emptyText="No shipping address recorded." />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
