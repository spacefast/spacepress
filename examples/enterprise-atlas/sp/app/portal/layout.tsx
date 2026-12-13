import { Link, type LayoutProps } from "spacepress/app";
import "./portal.css";

export const access = "authenticated";

export default function PortalLayout({ children, user }: LayoutProps) {
  return (
    <section>
      <div className="atlas-card">
        <strong>Customer Workspace</strong> · Signed in as {user?.name ?? "member"}
        <div className="atlas-nav">
          <Link href="/portal">Overview</Link>
          <Link href="/portal/tickets">Tickets</Link>
          <Link href="/portal/settings">Settings</Link>
        </div>
      </div>
      {children}
    </section>
  );
}
