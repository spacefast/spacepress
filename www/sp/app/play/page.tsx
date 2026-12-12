import { f } from "spacepress";
import type { PageProps } from "./$types";

export const metadata = {
  title: "Playground",
  description: "Edit TypeScript, inspect PHP and SQL, and run a SpacePress app in WordPress Playground.",
};

export const search = {
  s: f.text().max(12).optional(),
  example: f.text().max(40).optional(),
  file: f.text().max(200).optional(),
};

export default async function PlayPage({ search, db }: PageProps<{ s?: string | null; example?: string | null; file?: string | null }>) {
  const saved = search.s ? await db.system.shares.get({ key: search.s }) : null;
  const example = saved?.example ?? search.example ?? "tasks";
  const sharedJson = saved ? JSON.stringify(saved.files) : undefined;

  return (
    <>
      <section className="sp-page-banner" style={{ padding: "36px 0 24px" }}>
        <div className="sp-container-wide">
          <h1>SpacePress Playground</h1>
          <p>
            Edit a file to see the generated PHP and SQL. Select <strong>Run in WordPress</strong> to try the app. Anyone with a shared link can read your edits.
          </p>
          {search.s && !saved && (
            <div className="sp-callout" style={{ marginTop: "16px", marginBottom: 0 }}>
              We could not find that shared edit. Showing the <code>{example}</code> example.
            </div>
          )}
        </div>
      </section>

      <div className="sp-container-wide" style={{ paddingTop: "16px", paddingBottom: "64px" }}>
        <sp-play
          data-picker="1"
          data-share="1"
          data-open="1"
          example={example}
          file={search.file ?? undefined}
          shared={sharedJson}
        />
      </div>
    </>
  );
}
