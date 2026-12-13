import type { PageProps } from "spacepress/app";

export const metadata = { title: "Workspace Settings" };

export default async function PortalSettings({ db, user }: PageProps) {
  const s = await db.site.get();
  return (
    <div className="atlas-card">
      <h2>Workspace Settings</h2>
      <p>Account: {user?.name ?? "unknown"}</p>
      <p>Support: {s.supportEmail}</p>
    </div>
  );
}
