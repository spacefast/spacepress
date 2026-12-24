//! `adminWidget()`, `adminDashboard()`, and kind/global `ui` options compile cleanly into
//! `schema.php` and refuse mistakes with helpful diagnostics.

#![cfg(feature = "cli")]

use std::path::Path;
use std::process::{Command, Output};

fn sp() -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_spacepress"));
    command.env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"));
    command
}

fn check(dir: &Path) -> Output {
    sp().arg("check").arg(dir).output().expect("run spacepress check")
}

fn build(dir: &Path) -> Output {
    sp().arg("build").arg(dir).output().expect("run spacepress build")
}

#[test]
fn widgets_dashboards_and_kind_ui_compile_into_schema_php() {
    let tmp = tempfile::tempdir().unwrap();
    std::fs::write(
        tmp.path().join("spacepress.config.ts"),
        r#"import {
  collection,
  defineConfig,
  f,
  global,
  query,
} from "spacepress";
import { adminDashboard, adminWidget } from "spacepress/admin";

export const docs = collection(
  {
    title: f.text(),
    body: f.richText().optional(),
    summary: f.text().optional(),
  },
  {
    label: "Docs",
    ui: {
      icon: "book",
      singularLabel: "Doc",
      description: "Reference documentation",
      defaultColumns: ["summary"],
    },
  },
);

export const siteCopy = global(
  {
    tagline: f.text().default("Hello"),
  },
  {
    label: "Site Copy",
    ui: {
      icon: "globe",
      description: "Shared hero copy",
    },
  },
);

export const salesMetrics = query(
  { access: "editor" },
  () => ({ orders: 12, revenue: 450 }),
);

export const salesPulse = adminWidget({
  title: "Sales pulse",
  description: "Today's orders and revenue.",
  access: "editor",
  action: salesMetrics,
  metrics: [
    { label: "Orders", path: "orders", format: "number" },
    { label: "Revenue", path: "revenue", format: "currency" },
  ],
  width: 2,
  height: 2,
  link: { label: "View orders", to: "/collections/docs" },
});

export const opsDashboard = adminDashboard({
  title: "Operations",
  description: "Live editorial & sales overview",
  access: "editor",
  widgets: [
    "tp/content-overview",
    { widget: salesPulse, width: 2, height: 2 },
  ],
});

export default defineConfig({ name: "site" });
"#,
    )
    .unwrap();

    let out = build(tmp.path());
    assert!(
        out.status.success(),
        "build failed:\n{}\n{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let schema = std::fs::read_to_string(
        tmp.path()
            .join("sp/dist/wp-content/plugins/spacepress-app-site/sp/app/schema.php"),
    )
    .expect("schema.php");
    assert!(schema.contains("'singularLabel' => 'Doc'"), "{schema}");
    assert!(schema.contains("'defaultColumns' => ['summary']"), "{schema}");
    assert!(schema.contains("'widgets' => ["), "{schema}");
    assert!(schema.contains("'sales-pulse' =>"), "{schema}");
    assert!(schema.contains("'ability' => 'site/sales-metrics'"), "{schema}");
    assert!(schema.contains("'dashboards' => ["), "{schema}");
    assert!(schema.contains("'ops-dashboard' =>"), "{schema}");
    assert!(schema.contains("'type' => 'sp-widget/sales-pulse'"), "{schema}");
    assert!(schema.contains("'type' => 'sp/content-overview'"), "{schema}");
}

#[test]
fn rejects_non_readonly_widget_action_and_duplicate_home_dashboards() {
    let refuses = |config: &str, message: &str| {
        let tmp = tempfile::tempdir().unwrap();
        std::fs::write(tmp.path().join("spacepress.config.ts"), config).unwrap();
        let out = check(tmp.path());
        let err = String::from_utf8_lossy(&out.stderr);
        assert!(!out.status.success(), "should fail with {message:?}:\n{err}");
        assert!(err.contains(message), "{err}");
    };
    refuses(
        r#"import { mutation, defineConfig } from "spacepress";
import { adminWidget } from "spacepress/admin";

export const mutate = mutation(
  { access: "editor" },
  () => ({ ok: true }),
);

export const bad = adminWidget({
  title: "Bad",
  action: mutate,
});

export default defineConfig({ name: "site" });
"#,
        "isn't readonly",
    );
    refuses(
        r#"import { defineConfig } from "spacepress";
import { adminDashboard } from "spacepress/admin";

export const one = adminDashboard({
  title: "One",
  home: true,
  widgets: ["sp/content-overview"],
});

export const two = adminDashboard({
  title: "Two",
  home: true,
  widgets: ["sp/recent-activity"],
});

export default defineConfig({ name: "site" });
"#,
        "home: true",
    );
}
