//! Named server agents bind to the same exported actions the app registers as WordPress Abilities.
#![cfg(feature = "cli")]

use serde_json::json;
use std::fs;
use std::process::{Command, Output};

const INSTRUCTIONS: &str = "# Support\nCheck the user's order first.\n";

fn project(agent: &str) -> tempfile::TempDir {
    let dir = tempfile::tempdir().unwrap();
    let sp = dir.path().join("sp");
    fs::create_dir(&sp).unwrap();
    fs::write(
        dir.path().join("spacepress.config.ts"),
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "shop" });"#,
    )
    .unwrap();
    fs::write(sp.join("instructions.md"), INSTRUCTIONS).unwrap();
    fs::write(
        sp.join("tools.ts"),
        r#"import { query, mutation, env } from "spacepress";
export const findOrder = query({ access: "authenticated" }, () => "ready");
export const flagOrder = mutation({ idempotent: true, destructive: true }, () => "flagged".toUpperCase());
export const hidden = query({ agents: false }, () => "hidden");
export const charge = mutation({}, () => "paid");
export const signed = mutation({
  signature: { secret: env("SHOP_WEBHOOK"), header: "X-Shop-Signature", scheme: "spacepress" }, idempotent: true
}, () => "received");"#,
    )
    .unwrap();
    fs::write(
        sp.join("support.ts"),
        format!(
            r#"import {{ agent }} from "spacepress/agents";
import {{ findOrder as lookup, flagOrder, hidden, charge, signed }} from "./tools";
import instructions from "./instructions.md?raw";
{agent}"#
        ),
    )
    .unwrap();
    dir
}

fn run(cmd: &str, dir: &tempfile::TempDir) -> Output {
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
        .env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"))
        .arg(cmd)
        .arg(dir.path())
        .output()
        .unwrap()
}

#[test]
fn registers_markdown_and_resolves_imported_tools_by_export_name() {
    let dir = project(
        r#"export const support = agent({ instructions, tools: [lookup, flagOrder], access: "authenticated" });
export const tracking = agent({ instructions: "Track", tools: [lookup], access: "authenticated", maxSteps: 20 });"#,
    );
    for command in ["check", "build"] {
        let out = run(command, &dir);
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    }
    let php = Command::new("php")
        .args(["-r", "echo json_encode((require $argv[1])['agents']);"])
        .arg(
            dir.path()
                .join("sp/dist/wp-content/plugins/spacepress-app-shop/sp/app/schema.php"),
        )
        .output()
        .unwrap();
    assert!(php.status.success(), "{}", String::from_utf8_lossy(&php.stderr));
    assert_eq!(
        serde_json::from_slice::<serde_json::Value>(&php.stdout).unwrap(),
        json!({
            "support": {"instructions": INSTRUCTIONS, "tools": ["findOrder", "flagOrder"], "access": "authenticated", "maxSteps": 6},
            "tracking": {"instructions": "Track", "tools": ["findOrder"], "access": "authenticated", "maxSteps": 20}
        })
    );
}

#[test]
fn a_chunked_handler_change_invalidates_the_approval_revision() {
    let dir =
        project(r#"export const support = agent({ instructions, tools: [flagOrder], access: "authenticated" });"#);
    let build = || {
        let out = Command::new(env!("CARGO_BIN_EXE_spacepress"))
            .env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"))
            .env("SP_FORCE_CHUNK_SPLIT", "1")
            .arg("build")
            .arg(dir.path())
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let app = dir.path().join("sp/dist/wp-content/plugins/spacepress-app-shop/sp/app");
        assert!(app.join("chunks/index.php").is_file());
        (
            fs::read(app.join("schema.php")).unwrap(),
            fs::read(app.join("functions.php")).unwrap(),
        )
    };
    let (schema, loader) = build();
    let tools = dir.path().join("sp/tools.ts");
    let changed = fs::read_to_string(&tools).unwrap().replace("flagged", "updated");
    fs::write(tools, changed).unwrap();
    let (next_schema, next_loader) = build();
    assert_eq!(schema, next_schema);
    assert_ne!(loader, next_loader);
}

#[test]
fn agents_keep_reference_identity() {
    let dir = project(
        r#"export const support = agent({ instructions, tools: [lookup], access: "authenticated" });
export const other = agent({ instructions, tools: [lookup], access: "authenticated" });
const alias = support;
export const checkIdentity = agent({
    instructions: alias === support && [support].includes(alias) && other !== support ? "ok" : "",
    tools: [lookup], access: "authenticated"
});"#,
    );
    let out = run("check", &dir);
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

#[test]
fn an_existing_kind_keeps_its_item_route() {
    let dir = project(
        r#"import { table, f } from "spacepress";
export const agents = table({ name: f.text() }, { storageName: "staff" });"#,
    );
    let out = run("check", &dir);
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    fs::write(
        dir.path().join("sp/chat.ts"),
        r#"import { agent } from "spacepress/agents";
import { findOrder } from "./tools";
export const support = agent({ instructions: "Help", tools: [findOrder], access: "authenticated" });"#,
    )
    .unwrap();
    let out = run("check", &dir);
    assert_eq!(out.status.code(), Some(1));
    let err = String::from_utf8_lossy(&out.stderr);
    assert!(err.contains("already owns the /agents/{id} route"), "{err}");
}

#[test]
fn rejects_invalid_policies_and_ambiguous_routes_at_the_declaration() {
    for (options, expected) in [
        ("instructions, tools: [lookup]", "requires `access"),
        (
            "instructions: '  ', tools: [lookup], access: 'authenticated'",
            "must not be blank",
        ),
        (
            "instructions, tools: [lookup], access: 'authenticated', maxSteps: 21",
            "maxSteps must be an integer",
        ),
        (
            "instructions, tools: ['findOrder'], access: 'authenticated'",
            "must reference exported",
        ),
        (
            "instructions, tools: [hidden], access: 'authenticated'",
            "hidden from agents",
        ),
        (
            "instructions, tools: [signed], access: 'authenticated'",
            "requires a webhook signature",
        ),
        (
            "instructions, tools: [charge], access: 'authenticated'",
            "requires `idempotent: true`",
        ),
        (
            "instructions, tools: [lookup, lookup], access: 'authenticated'",
            "listed twice",
        ),
    ] {
        let dir = project(&format!("export const support = agent({{ {options} }});"));
        let out = run("check", &dir);
        let err = String::from_utf8_lossy(&out.stderr);
        assert_eq!(out.status.code(), Some(1), "{options}: {err}");
        assert!(
            err.contains(expected) && err.contains("sp/support.ts:4:"),
            "{options}: {err}"
        );
    }
    let dir = project(
        r#"export const support = agent({ instructions, tools: [lookup], access: "authenticated" });
export const Support = agent({ instructions, tools: [flagOrder], access: "authenticated" });"#,
    );
    let out = run("check", &dir);
    assert_eq!(out.status.code(), Some(1));
    let err = String::from_utf8_lossy(&out.stderr);
    assert!(err.contains("share a REST route"), "{err}");
}

#[test]
fn an_agent_needs_a_named_server_export() {
    let dir = project(r#"export default agent({ instructions, tools: [lookup], access: "authenticated" });"#);
    let out = run("check", &dir);
    assert_eq!(out.status.code(), Some(1));
    let err = String::from_utf8_lossy(&out.stderr);
    assert!(err.contains("an agent needs a named export"), "{err}");

    let dir = project("");
    fs::create_dir(dir.path().join("sp/components")).unwrap();
    fs::write(
        dir.path().join("sp/components/Chat.tsx"),
        r#""use client";
import { agent } from "spacepress/agents";
export function Chat() { return <div>{typeof agent}</div>; }"#,
    )
    .unwrap();
    let out = run("check", &dir);
    assert_eq!(out.status.code(), Some(1));
    let err = String::from_utf8_lossy(&out.stderr);
    assert!(
        err.contains(r#"can't import runtime values from "spacepress/agents""#),
        "{err}"
    );
}

#[test]
fn openapi_describes_the_signed_in_users_turns_and_approvals() {
    let dir = project(
        r#"export const orderHelp = agent({ instructions, tools: [lookup, flagOrder], access: "authenticated" });"#,
    );
    let out = run("build", &dir);
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let doc: serde_json::Value =
        serde_json::from_slice(&fs::read(dir.path().join("sp/_generated/openapi.json")).unwrap()).unwrap();
    let path = &doc["paths"]["/agents/orderHelp"];
    for (method, operation) in [("get", "read"), ("post", "turn")] {
        let op = &path[method];
        assert_eq!(op["operationId"], format!("agents.orderHelp.{operation}"));
        assert_eq!(op["x-spacepress-access"], "authenticated");
        let security = op.get("security").unwrap_or(&doc["security"]).as_array().unwrap();
        assert!(!security.is_empty() && !security.contains(&json!({})));
        for status in ["401", "403", "503"] {
            assert_eq!(op["responses"][status]["$ref"], "#/components/responses/Problem");
        }
    }
    let post = &path["post"];
    for status in ["409", "422", "502"] {
        assert_eq!(post["responses"][status]["$ref"], "#/components/responses/Problem");
    }
    assert_eq!(path["get"]["responses"]["200"], post["responses"]["200"]);

    const DOC: &str = "https://sp.test/openapi.json";
    let mut schemas = boon::Schemas::new();
    let mut compiler = boon::Compiler::new();
    compiler.set_default_draft(boon::Draft::V2020_12);
    compiler.add_resource(DOC, doc).unwrap();
    let mut schema = |part: &str| {
        compiler
            .compile(
                &format!("{DOC}#/paths/~1agents~1orderHelp/post/{part}/content/application~1json/schema"),
                &mut schemas,
            )
            .unwrap()
    };
    let request = schema("requestBody");
    let response = schema("responses/200");
    for turn in [
        json!({"message": "a".repeat(4000)}),
        json!({"approvalId": "pending", "decision": "approve"}),
        json!({"approvalId": "pending", "decision": "deny"}),
    ] {
        schemas.validate(&turn, request).unwrap();
    }
    for turn in [
        json!({"message": "a".repeat(4001)}),
        json!({"message": " "}),
        json!({"message": "hello", "approvalId": "pending", "decision": "approve"}),
        json!({"approvalId": "pending", "decision": "approve", "input": {}}),
    ] {
        assert!(schemas.validate(&turn, request).is_err(), "{turn}");
    }
    for pending in [
        json!(null),
        json!({"id": "pending", "tool": "flagOrder", "input": {"orderId": 7}}),
    ] {
        let reply = json!({"data": {
            "messages": [{"role":"user", "content":"Flag order 7."}, {"role":"assistant", "content":"Please review."}],
            "pending": pending, "running": false
        }});
        schemas.validate(&reply, response).unwrap();
    }
    let missing_state = json!({"data": {"messages": [], "pending": null}});
    assert!(schemas.validate(&missing_state, response).is_err());
}
