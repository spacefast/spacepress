use std::path::Path;
use std::process::Command;

fn run(command: &mut Command) {
    let output = command.output().unwrap();
    assert!(
        output.status.success(),
        "{command:?}: {}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
}

fn frontend(project: &Path) -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_spacepress"));
    command.arg("frontend").arg(project).env(
        "SP_FRONTEND_CACHE",
        Path::new(env!("CARGO_MANIFEST_DIR")).join("target/sp-frontend"),
    );
    command
}

// Execute the emitted launcher, so missing imports, bad relative paths or leaking
// TypeScript into the browser fail even when the entry itself exists.
fn run_modules(project: &Path, assertions: &str) {
    let script = format!(
        r#"
        import assert from "node:assert/strict";
        import {{ frontend }} from "./cms/_generated/frontend.ts";
        import {{ access }} from "node:fs/promises";
        for (const entry of Object.values(frontend)) {{
          for (const link of entry.links) await access("public" + link.href);
          for (const script of entry.scripts) await import("./public" + script);
        }}
        {assertions}
        "#
    );
    run(Command::new("node")
        .current_dir(project)
        .args(["--input-type=module", "--eval", &script]));
}

#[test]
fn page_imports_build_without_config_and_follow_route_edits() {
    let fixture = tempfile::tempdir().unwrap();
    let root = fixture.path();
    let write = |path: &str, body: &str| std::fs::write(root.join(path), body).unwrap();
    std::fs::create_dir_all(root.join("cms/app")).unwrap();
    let config = r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "imports", dir: "cms" });"#;
    write("spacepress.config.ts", config);
    write("package.json", r#"{"type":"module"}"#);
    write(
        "cms/app/page.tsx",
        r#"import "./head.client.ts";
export default function Page() { return <h1>Page</h1>; }"#,
    );
    write("cms/app/theme.css", "h1 { color: teal; }");
    write(
        "cms/app/head.client.ts",
        r#"import "./theme.css";
const label: string = "hello";
Object.assign(globalThis, {name: label});"#,
    );
    run(&mut frontend(root));
    run_modules(
        root,
        r#"
        const entries = Object.values(frontend);
        assert.equal(entries.length, 1);
        assert.deepEqual(entries[0].links.map(link => link.rel), ["stylesheet", "modulepreload"]);
        assert.equal(globalThis.name, "hello");
        "#,
    );

    // A configured alias for the same file reuses that entry. A new entry
    // added while dev is watching has to ship alongside it.
    write(
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "imports", dir: "cms", browser: { main: "cms/app/head.client.ts" } });"#,
    );
    write(
        "cms/app/page.tsx",
        r#"import "./head.client.ts";
import "./other.client.tsx";
export default function Page() { return <h1>Both</h1>; }"#,
    );
    write(
        "cms/app/other.client.tsx",
        r#"Object.assign(globalThis, {status: "ready"});"#,
    );
    // A check between editing the page and rebuilding must ignore the old entry list.
    run(Command::new(env!("CARGO_BIN_EXE_spacepress")).arg("check").arg(root));
    run(frontend(root).env("SP_DEV_SERVES_FRONTEND", "1"));
    run_modules(
        root,
        r#"
        assert.equal(Object.keys(frontend).length, 2);
        assert.equal(frontend.main.scripts.length, 1);
        assert.equal(globalThis.name, "hello");
        assert.equal(globalThis.status, "ready");
        "#,
    );

    // Removing every import must also stop the legacy rebuild path from
    // bringing either file back while their sources remain on disk.
    write("spacepress.config.ts", config);
    write(
        "cms/app/page.tsx",
        "export default function Page() { return <h1>Plain</h1>; }",
    );
    run(frontend(root).env("SP_DEV_SERVES_FRONTEND", "1"));
    run_modules(root, "assert.deepEqual(frontend, {});");
    assert!(!root.join("public/spacepress-assets/entrypoints").exists());

    // A project whose Node build declared the entries before page imports
    // existed keeps them when an import is added and then removed.
    write(
        "package.json",
        r#"{"type":"module","devDependencies":{"@spacepress/frontend":"0.1.0"}}"#,
    );
    write("legacy.ts", "Object.assign(globalThis, {legacy: 42});");
    write(
        ".sp/frontend-dev.json",
        r#"{"entries":{"legacy":{"source":"legacy.ts"}},"frameworks":{}}"#,
    );
    let page = r#"import { frontend } from "../_generated/frontend";
export const metadata = frontend.legacy;
export default function Page() { return <h1>Page</h1>; }"#;
    write("cms/app/page.tsx", &format!("import \"./other.client.tsx\";\n{page}"));
    run(&mut frontend(root));
    run_modules(
        root,
        r#"
        assert.equal(globalThis.legacy, 42);
        assert.equal(globalThis.status, "ready");
    "#,
    );
    write("cms/app/page.tsx", page);
    run(&mut frontend(root));
    run_modules(
        root,
        r#"
        assert.deepEqual(Object.keys(frontend), ["legacy"]);
        assert.equal(globalThis.legacy, 42);
    "#,
    );
}

#[test]
fn discovery_excludes_only_imported_browser_entries_from_server_registration() {
    for dir in ["sp", "."] {
        let project = tempfile::tempdir().unwrap();
        let config = project.path().join("spacepress.config.ts");
        std::fs::write(
            &config,
            format!(r#"export default {{ name: "imports", dir: "{dir}" }};"#),
        )
        .unwrap();
        let app = project.path().join(dir);
        for (path, source) in [
            (
                "app/page.tsx",
                r#"import "../src/head.client.ts";
import "../components/boot.client.tsx";
export default function Page() { return <h1>Hi</h1>; }"#,
            ),
            ("src/head.client.ts", "import 'browser-only';"),
            ("components/boot.client.tsx", "import 'browser-only';"),
            ("src/a.ts", "export const a = 1;"),
            ("src/b.client.ts", "export const b = 2;"),
            ("src/c.ts", "export const c = 3;"),
            (
                "components/Card.client.tsx",
                "export function Card(){ return <h2>Card</h2>; }",
            ),
        ] {
            let path = app.join(path);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(path, source).unwrap();
        }
        let program = spacepress::loader::load(&config).unwrap();
        let files = program
            .app_modules
            .iter()
            .map(|&id| program.modules[id].path.file_name().unwrap().to_str().unwrap())
            .collect::<Vec<_>>();
        assert_eq!(files, ["a.ts", "b.client.ts", "c.ts"]);
        let components = program
            .components
            .iter()
            .map(|(name, _)| name.as_str())
            .collect::<Vec<_>>();
        assert_eq!(components, ["components/Card.client.tsx"]);
    }
}
