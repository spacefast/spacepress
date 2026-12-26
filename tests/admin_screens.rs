//! `adminScreen()` (docs/admin-screens.md): a screen declared in TypeScript compiles to the
//! declaration `sp_admin_register_screen()` takes, in schema.php, with action references as
//! the Abilities the runtime registers for them. Each mistake is refused at its source location
//! with a fix.

#![cfg(feature = "cli")]

use std::path::Path;
use std::process::{Command, Output};

fn first() -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_spacepress"));
    command.env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"));
    command
}

/// Two actions every case uses: a readonly list and a write that takes an id.
const ACTIONS: &str = r#"import { defineConfig, query, mutation } from "spacepress";
import { adminScreen, item } from "spacepress/admin";

export const listPending = query({ access: "editor" }, (_ctx, _input: { limit?: number }) => ({ rows: [{ id: 1, total: 3, shipped: false }] }));

export const markShipped = mutation({ access: "editor" }, (_ctx, { id }: { id: number; note?: string }) => ({ id }));

export const purge = mutation({ destructive: true, idempotent: true }, (_ctx, { id }: { id: number }) => id);
"#;

/// The built schema of the `shop` app every case declares.
const SCHEMA_PHP: &str = "sp/dist/wp-content/plugins/spacepress-app-shop/sp/app/schema.php";

fn project(screens: &str) -> tempfile::TempDir {
    let tmp = tempfile::tempdir().unwrap();
    std::fs::write(
        tmp.path().join("spacepress.config.ts"),
        format!("{ACTIONS}\n{screens}\nexport default defineConfig({{ name: \"shop\" }});\n"),
    )
    .unwrap();
    tmp
}

fn check(dir: &Path) -> Output {
    first().arg("check").arg(dir).output().expect("run first")
}

/// The screens text starts after ACTIONS and one blank line.
fn line(offset: usize) -> usize {
    ACTIONS.lines().count() + 2 + offset
}

/// `check` refused with `message` at the screens line `offset`; returns stderr for further checks.
fn assert_refused(out: &Output, message: &str, offset: usize) -> String {
    let stderr = String::from_utf8_lossy(&out.stderr).into_owned();
    assert_eq!(
        out.status.code(),
        Some(1),
        "should fail with {message:?}, got:\n{stderr}"
    );
    assert!(stderr.contains(message), "expected {message:?} in:\n{stderr}");
    let at = format!("--> spacepress.config.ts:{}:", line(offset));
    assert!(stderr.contains(&at), "expected location {at} in:\n{stderr}");
    stderr
}

fn built_schema(dir: &Path) -> serde_json::Value {
    let out = first().arg("build").arg(dir).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let schema = Command::new("php")
        .args(["-r", "echo json_encode(require $argv[1]);"])
        .arg(dir.join(SCHEMA_PHP))
        .output()
        .unwrap();
    assert!(schema.status.success(), "{}", String::from_utf8_lossy(&schema.stderr));
    serde_json::from_slice(&schema.stdout).unwrap()
}

const VIEW: &str = r#"view: {
    action: listPending,
    items: "rows",
    fields: { id: { label: "Order" }, total: { label: "Total", type: "number" }, shipped: { label: "Shipped", type: "boolean" } },
    layout: { type: "table", titleField: "id", fields: ["total", "shipped"] },
  },"#;

#[test]
fn a_screen_compiles_into_schema_php_with_abilities_for_its_actions() {
    let tmp = project(&format!(
        r#"export const pendingOrders = adminScreen({{
  title: "Pending orders",
  description: "Orders waiting to ship.",
  access: "editor",
  {VIEW}
  actions: [
    {{ id: "ship", label: "Mark shipped", action: markShipped, input: {{ id: item("id") }} }},
    {{ id: "purge", label: "Purge", action: purge, input: {{ id: item("id") }}, confirm: "Purge it?" }},
  ],
  menu: {{ icon: "dashicons-cart" }},
  classic: {{ parent: "tools.php" }},
  data: ["Shipping runs at 4pm."],
}});

export const orderForm = adminScreen({{
  title: "Order",
  capability: "edit_others_posts",
  form: {{
    action: listPending,
    input: {{ limit: 1 }},
    item: "rows.0",
    fields: {{ id: {{}}, note: {{ label: "Note" }} }},
    layout: {{ fields: ["note"] }},
    submit: {{ id: "save", label: "Save", action: markShipped, input: {{ id: item("id"), note: item("note") }} }},
  }},
  menu: false,
  classic: false,
}});
"#
    ));
    let schema = built_schema(tmp.path());
    assert_eq!(
        schema["screens"]["pending-orders"],
        serde_json::json!({
            "title": "Pending orders",
            "description": "Orders waiting to ship.",
            "capability": "edit_others_posts",
            "classic": { "parent": "tools.php" },
            "menu": { "icon": "dashicons-cart" },
            "view": {
                "ability": "shop/list-pending",
                "items": "rows",
                "fields": [
                    { "id": "id", "label": "Order" },
                    { "id": "total", "label": "Total", "type": "number" },
                    { "id": "shipped", "label": "Shipped", "type": "boolean" },
                ],
                "layout": { "type": "table", "titleField": "id", "fields": ["total", "shipped"] },
            },
            "actions": [
                { "id": "ship", "label": "Mark shipped", "ability": "shop/mark-shipped", "input": { "id": "{item.id}" } },
                // `destructive` comes from the action when the screen doesn't say.
                { "id": "purge", "label": "Purge", "ability": "shop/purge", "input": { "id": "{item.id}" }, "destructive": true, "confirm": "Purge it?" },
            ],
            "data": ["Shipping runs at 4pm."],
        })
    );
    let form = &schema["screens"]["order-form"];
    assert_eq!(form["capability"], "edit_others_posts");
    assert_eq!(
        (form["menu"].clone(), form["classic"].clone()),
        (false.into(), false.into())
    );
    assert_eq!(form["form"]["ability"], "shop/list-pending");
    assert_eq!(form["form"]["item"], "rows.0");
    assert_eq!(
        form["form"]["submit"],
        serde_json::json!({ "id": "save", "label": "Save", "ability": "shop/mark-shipped", "input": { "id": "{item.id}", "note": "{item.note}" } })
    );
}

#[test]
fn renamed_view_imports_point_to_their_replacements() {
    let tmp = project(r#"import { adminView as makeView } from "spacepress/admin";"#);
    assert_refused(&check(tmp.path()), "Replace `adminView` with `defineView`", 0);

    let tmp = project(r#"import type { AdminView, AdminViewDefinition } from "spacepress/admin";"#);
    let out = first().arg("check").arg(tmp.path()).arg("--json").output().unwrap();
    assert_eq!(out.status.code(), Some(1));
    let report: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let diagnostics = report["typeDiagnostics"].as_array().unwrap();
    for (old, new) in [("AdminView", "View"), ("AdminViewDefinition", "ViewDefinition")] {
        let help = format!("Replace `{old}` with `{new}`");
        assert!(
            diagnostics
                .iter()
                .any(|d| d["line"] == line(0) && d["message"].as_str().unwrap().contains(&help)),
            "{report}"
        );
    }
}

#[test]
fn a_view_shares_its_read_and_access_but_keeps_writes_on_the_page() {
    let tmp = project(
        r#"import { adminDashboard, defineView } from "spacepress/admin";

export const pendingOrders = defineView({
  title: "Pending orders",
  access: "editor",
  view: {
    action: listPending, input: { limit: 3 }, items: "rows",
    fields: { id: { label: "Order" }, total: { label: "Total", type: "number" } },
  },
  actions: [{ id: "ship", label: "Ship", action: markShipped, input: { id: item("id") } }],
  widget: { display: "table", fields: ["total"], linkLabel: "Review orders", width: 2 },
});
export const allOrders = defineView({
  title: "Orders", view: { action: listPending, fields: { id: {}, total: {} } },
});
export const sales = adminDashboard({ title: "Sales", widgets: [pendingOrders, { widget: allOrders, height: 3 }] });
"#,
    );
    let schema = built_schema(tmp.path());
    let screen = &schema["screens"]["pending-orders"];
    assert_eq!(screen["actions"][0]["ability"], "shop/mark-shipped");
    assert_eq!(screen["view"]["fields"][0]["id"], "id");
    assert_eq!(screen["capability"], "edit_others_posts");
    assert_eq!(
        schema["widgets"]["pending-orders"],
        serde_json::json!({
            "id": "pending-orders", "type": "sp-widget/pending-orders", "title": "Pending orders",
            "ability": "shop/list-pending", "input": { "limit": 3 }, "items": "rows",
            "capability": "edit_others_posts", "display": "table", "width": 2,
            "fields": [{ "id": "total", "label": "Total", "type": "number" }],
            "link": { "label": "Review orders", "to": "/screens/pending-orders" },
        })
    );
    let default = &schema["widgets"]["all-orders"];
    assert_eq!(default["fields"], schema["screens"]["all-orders"]["view"]["fields"]);
    assert_eq!(default["display"], "list");
    assert_eq!(default["link"]["label"], "Orders");
    assert_eq!(default["capability"], "manage_options");
    let placements = &schema["dashboards"]["sales"]["widgets"];
    assert_eq!(placements[0]["type"], "sp-widget/pending-orders");
    assert_eq!(placements[1]["type"], "sp-widget/all-orders");
    assert_eq!(placements[1]["height"], 3);
}

#[test]
fn compact_views_cannot_change_the_query_or_grant_extra_access() {
    for (widget, problem) in [
        ("access: 'subscriber'", "has no option `access`"),
        ("action: markShipped", "has no option `action`"),
        ("fields: ['private']", "the view has no field `private`"),
        ("fields: []", "needs at least one field"),
        ("fields: ['id', 'id']", "widget field `id` is repeated"),
        ("width: 5", "must be an integer from 1 to 4"),
    ] {
        let tmp = project(&format!(
            r#"import {{ defineView }} from "spacepress/admin";
export const orders = defineView({{ title: "Orders", view: {{ action: listPending, fields: {{ id: {{}} }} }}, widget: {{ {widget} }} }});"#
        ));
        assert_refused(&check(tmp.path()), problem, 1);
    }
}

#[test]
fn an_app_without_screens_has_no_screens_key() {
    let tmp = project("");
    let out = first().arg("build").arg(tmp.path()).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let php = std::fs::read_to_string(tmp.path().join(SCHEMA_PHP)).unwrap();
    assert!(!php.contains("'screens'"), "{php}");
}

/// Each refusal: the screens source, the message, the 1-based line offset inside it, and the fix.
#[test]
fn screen_mistakes_are_refused_where_they_are_written_with_a_fix() {
    let cases: &[(&str, &str, usize, &str)] = &[
        (
            "export const s = adminScreen({ title: \"S\", view: { action: markShipped, fields: { id: {} } } });",
            "`view.action` runs `markShipped`, which isn't a query",
            0,
            "make it `export const markShipped = query({ ... }, ...)`",
        ),
        (
            "export const s = adminScreen({ title: \"S\", view: { action: \"listPending\", fields: { id: {} } } });",
            "`view.action` names an action, but it is \"listPending\"",
            0,
            "pass the action itself, not its name: `action: listPending`",
        ),
        (
            "const local = (x: number) => x;\nexport const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} } },\n  actions: [{ id: \"x\", label: \"X\", action: local }],\n});",
            "the screen action `x` names an action, but it is a function",
            4,
            "pass an exported action",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {}, total: {} }, layout: { fields: [\"totl\"] } },\n});",
            "`view.layout.fields` names `totl`, which isn't in `view.fields`",
            2,
            "did you mean `\"total\"`?",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} }, layout: { titleField: \"name\" } },\n});",
            "`view.layout.titleField` names `name`, which isn't in `view.fields`",
            2,
            "declare `name` in `fields`",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} } },\n  actions: [{ id: \"ship\", label: \"Ship\", action: markShipped, input: { id: item(\"id\"), nte: \"x\" } }],\n});",
            "the action `markShipped` has no input `nte`",
            3,
            "did you mean `note`?",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} } },\n  actions: [{ id: \"ship\", label: \"Ship\", action: markShipped, input: { note: \"x\" } }],\n});",
            "the action `markShipped` needs the input `id`",
            3,
            "add it: `input: { id: item(\"id\") }`",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} } },\n  actions: [{ id: \"ship\", label: \"Ship\", action: markShipped, input: { id: item(\"orderId\") } }],\n});",
            "`item(\"orderId\")` names `orderId`, which isn't a field of this screen",
            3,
            "declare `orderId` in the screen's `fields`",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, input: { limit: item(\"id\") }, fields: { id: {} } },\n});",
            "`item(\"id\")` has no item here",
            2,
            "give a fixed value",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { total: { type: \"numbr\" } } },\n});",
            "field `total` has the type `numbr`, which DataViews doesn't show",
            2,
            "did you mean `\"number\"`?",
        ),
        (
            "export const s = adminScreen({ title: \"S\" });",
            "adminScreen() needs a `view` (a list) or a `form`",
            0,
            "add `view: { action: listOrders",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  view: { action: listPending, fields: { id: {} } },\n  form: { action: listPending, fields: { id: {} } },\n});",
            "a screen has a `view` or a `form`, not both",
            3,
            "make two screens",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  acess: \"editor\",\n  view: { action: listPending, fields: { id: {} } },\n});",
            "adminScreen() has no option `acess`",
            2,
            "did you mean `access`?",
        ),
        (
            "export const s = adminScreen({\n  title: \"S\",\n  access: \"editr\",\n  view: { action: listPending, fields: { id: {} } },\n});",
            "`access: \"editr\"` isn't a role an admin screen takes",
            2,
            "did you mean `\"editor\"`?",
        ),
        (
            "export const tableComments = adminScreen({ title: \"S\", view: { action: listPending, fields: { id: {} } } });",
            "the screen id `table-comments` is one SpacePress registers itself",
            0,
            "export the screen under another name",
        ),
        (
            "const s = adminScreen({ title: \"S\", view: { action: listPending, fields: { id: {} } } });",
            "`s` is an admin screen but isn't exported, so it has no name",
            0,
            "export const s = adminScreen({ ... })",
        ),
    ];
    // Each case is its own project, so the checks run at once.
    let outs: Vec<Output> = std::thread::scope(|s| {
        let runs: Vec<_> = cases
            .iter()
            .map(|(source, ..)| s.spawn(move || check(project(source).path())))
            .collect();
        runs.into_iter().map(|run| run.join().unwrap()).collect()
    });
    for ((source, message, offset, help), out) in cases.iter().zip(&outs) {
        let stderr = assert_refused(out, message, *offset);
        assert!(
            stderr.contains(help),
            "{source}\nexpected the fix {help:?} in:\n{stderr}"
        );
    }
}

#[test]
fn define_config_takes_no_screens_option() {
    let tmp = tempfile::tempdir().unwrap();
    std::fs::write(
        tmp.path().join("spacepress.config.ts"),
        format!(
            "{ACTIONS}\nexport const s = adminScreen({{ title: \"S\", view: {{ action: listPending, fields: {{ id: {{}} }} }} }});\nexport default defineConfig({{ name: \"shop\", screens: {{ s }} }});\n"
        ),
    )
    .unwrap();
    assert_refused(&check(tmp.path()), "defineConfig() has no option `screens`", 1);
}

#[test]
fn an_agents_false_action_has_no_ability_for_a_screen() {
    let tmp = project(
        "export const hidden = query({ agents: false }, () => []);\nexport const s = adminScreen({ title: \"S\", view: { action: hidden, fields: { id: {} } } });",
    );
    assert_refused(&check(tmp.path()), "the action `hidden` is `agents: false`", 1);
}
