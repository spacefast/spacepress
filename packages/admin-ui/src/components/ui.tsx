// Small pieces shared by the admin screens. Internal: not re-exported from the package index.
import { Button, Link, Notice } from "@wordpress/ui";
import { useRef, type ReactNode } from "react";

/** A left click with no modifier key: the click a host router handles instead of the browser. */
export function isPlainClick(event: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/** A ref that always holds the latest value, for callbacks that must not go stale. */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}

/** An inline error or warning; extra children (a Dismiss button) follow the message. */
export function AlertNotice({
  intent,
  children,
}: {
  intent: "error" | "warning";
  children: ReactNode;
}) {
  return (
    <Notice.Root
      intent={intent}
      icon={null}
      role="alert"
      className={`sp-ui-notice sp-ui-notice-${intent}`}
    >
      {children}
    </Notice.Root>
  );
}

/** A screen's title and optional subtitle; children render as the header's trailing content. */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="sp-ui-header">
      <div className="sp-ui-header-text">
        <h1 className="sp-ui-title">{title}</h1>
        {description ? <p className="sp-ui-subtitle">{description}</p> : null}
      </div>
      {children}
    </header>
  );
}

/** An overview card: a link when the host gives an address, otherwise a button. */
export function OverviewCard({
  href,
  onSelect,
  children,
}: {
  href?: string;
  onSelect: () => void;
  children: ReactNode;
}) {
  return href ? (
    <Link
      variant="unstyled"
      href={href}
      className="sp-ui-card"
      onClick={(e) => {
        if (isPlainClick(e)) {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      {children}
    </Link>
  ) : (
    <Button variant="unstyled" type="button" className="sp-ui-card" onClick={onSelect}>
      {children}
    </Button>
  );
}
