use spacepress::{loader, pipeline};
use std::fs;
use std::path::Path;
use std::process::{Command, Output};

mod common;

fn write(dir: &Path, rel: &str, content: &str) {
    let path = dir.join(rel);
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).unwrap();
    }
    fs::write(path, content).unwrap();
}

fn compile_err(dir: &Path) -> String {
    let diags = match loader::load_all(&dir.join("spacepress.config.ts")) {
        Err(diags) => diags,
        Ok(program) => pipeline::build(dir, &program, || Ok(pipeline::Previous::none()))
            .err()
            .expect("expected compilation to fail"),
    };
    diags
        .iter()
        .map(|d| format!("{} {}", d.message, d.help.as_deref().unwrap_or("")))
        .collect::<Vec<_>>()
        .join("\n")
}

/// `spacepress <args>`, run as the CLI binary.
fn cli(args: &[&str]) -> Output {
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
        .env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"))
        .args(args)
        .output()
        .expect("run spacepress")
}

/// `spacepress <args>`, which must succeed: its stdout.
fn cli_ok(args: &[&str]) -> String {
    let out = cli(args);
    let stdout = String::from_utf8_lossy(&out.stdout).into_owned();
    assert!(
        out.status.success(),
        "spacepress {} failed:\nstdout:\n{stdout}\nstderr:\n{}",
        args.join(" "),
        String::from_utf8_lossy(&out.stderr)
    );
    stdout
}

fn compile_ok(dir: &Path) -> pipeline::Built {
    let entry = dir.join("spacepress.config.ts");
    let program = loader::load(&entry).expect("program should load");
    pipeline::build(dir, &program, || Ok(pipeline::Previous::none())).expect("program should compile")
}

#[test]
fn canonical_import_split_compiles_with_react_and_client_react_hooks() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "split-demo" });
"#,
    );
    write(
        root,
        "sp/schema.ts",
        r#"import { collection, f, mutation } from "spacepress";
import { HttpError } from "spacepress/server";

export const notes = collection({
  title: f.text().min(1),
}, { access: { read: "anyone", create: "anyone" } });

export const addNote = mutation({ access: "anyone" }, async ({ db }, { title }: { title: string }) => {
  if (!title.trim()) throw new HttpError(400, "empty", "Title required", "/title");
  const row = await db.notes.create({ title });
  return { id: row.id, title: row.title };
});
"#,
    );
    write(
        root,
        "sp/components/Counter.tsx",
        r#""use client";
import { useEffect, useRef, useState } from "react";
import { sharedState, useEvent, useLive, useMount, useMutation } from "spacepress/react";
import { api } from "../_generated/api";

export const shared = sharedState({ clicks: 0 });

export function Counter({ start }: { start: number }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [count, setCount] = useState(start);
  const [ready, setReady] = useState(false);
  const notes = useLive(api.notes.list({ limit: 10 }));
  const add = useMutation(api.addNote);
  useMount(() => { setReady(true); });
  useEffect(() => {
    if (shared.clicks > 0) buttonRef.current?.focus();
  }, [shared.clicks]);
  useEvent("keydown", (event) => {
    if (event.key === "Escape") setCount(0);
  });
  return (
    <div>
      <button ref={buttonRef} type="button" disabled={!ready || add.pending} onClick={async () => {
        setCount(count + 1);
        shared.clicks += 1;
        await add.mutate({ title: "Note" });
      }}>
        {count} ({notes.data?.length ?? 0})
      </button>
    </div>
  );
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Link, useFormState } from "spacepress/app";
import type { PageProps } from "./$types";
import { esc_html } from "spacepress/server/wp";
import { addNote } from "../schema";
import { Counter } from "../components/Counter";

export default async function Home({ db }: PageProps) {
  const rows = await db.notes.list({ limit: 5 });
  const state = useFormState(addNote);
  return (
    <main>
      <h1>{esc_html("Hello")} ({rows.length})</h1>
      <Link href="/">Refresh</Link>
      <form action={addNote}>
        <input name="title" defaultValue={state.values.title ?? ""} />
        <button type="submit">Save</button>
      </form>
      <Counter start={0} />
    </main>
  );
}
"#,
    );
    let built = compile_ok(root);
    let island = built
        .schema
        .islands
        .get("split-demo/Counter")
        .expect("Counter island should compile");
    assert!(
        island.source.contains("__spMutate(context.add, \"addNote\""),
        "expected compiled useMutation helper in island JS:\n{}",
        island.source
    );
    assert!(
        built.api_js.contains("addNote: actionRef(\"addNote\", \"mutation\""),
        "expected generated api.js action ref:\n{}",
        built.api_js
    );
    assert!(
        built.api_d_ts.contains("readonly notes:") && built.api_d_ts.contains("readonly addNote:"),
        "expected generated api.d.ts declarations:\n{}",
        built.api_d_ts
    );
    assert!(
        built.route_type_files.iter().any(|(p, _)| p == "sp/app/$types.d.ts"),
        "expected generated per-route $types.d.ts: {:?}",
        built.route_type_files
    );
    let routes = built.routes_ts.as_deref().unwrap_or("");
    assert!(
        routes.contains("declare module \"spacepress/app\""),
        "routes.d.ts should augment spacepress/app, got:\n{routes}"
    );
    assert!(
        built.gen_ts.contains("declare module \"spacepress/server/wp\""),
        "db.d.ts should augment spacepress/server/wp, got:\n{}",
        built.gen_ts
    );
}

#[test]
fn use_client_refuses_direct_and_transitive_server_imports() {
    for server_spec in ["spacepress/server", "spacepress/app", "spacepress/server/wp"] {
        let tmp = tempfile::tempdir().unwrap();
        let root = tmp.path();
        write(
            root,
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"guard-test\" });\n",
        );
        write(
            root,
            "sp/components/Bad.tsx",
            &format!(
                "\"use client\";\nimport {{ useState }} from \"react\";\nimport {{ x }} from \"{server_spec}\";\nexport function Bad() {{ const [n] = useState(0); return <div>{{n}}{{String(x)}}</div>; }}\n"
            ),
        );
        let msg = compile_err(root);
        assert!(
            msg.contains("server APIs run only on the server") && msg.contains("@spacepress/client"),
            "expected server-only refusal for {server_spec}, got:\n{msg}"
        );
    }

    // Transitive server import through a non-action helper is also refused.
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"transitive-guard\" });\n",
    );
    write(
        root,
        "sp/lib/serverHelper.ts",
        "import { db } from \"spacepress/server\";\nexport function helper() { return Boolean(db); }\n",
    );
    write(
        root,
        "sp/components/Sneaky.tsx",
        "\"use client\";\nimport { useState } from \"react\";\nimport { helper } from \"../lib/serverHelper\";\nexport function Sneaky() { const [n] = useState(0); return <button onClick={() => helper()}>{n}</button>; }\n",
    );
    let msg = compile_err(root);
    assert!(
        msg.contains("imports server-only module \"spacepress/server\"") && msg.contains("@spacepress/client"),
        "expected transitive server-only refusal, got:\n{msg}"
    );
}

#[test]
fn moved_and_legacy_specifiers_give_clear_diagnostics() {
    let cases = [
        ("import { db } from \"spacepress\";", "spacepress/server"),
        ("import { HttpError } from \"spacepress\";", "spacepress/server"),
        ("import { mail } from \"spacepress\";", "on `ctx`"),
        ("import { posts } from \"spacepress:db\";", "ctx.db"),
        ("import { esc_html } from \"php/wordpress\";", "spacepress/server/wp"),
        ("import { useState } from \"spacepress/client\";", "spacepress/client"),
    ];
    for (import_line, expected_target) in cases {
        let tmp = tempfile::tempdir().unwrap();
        let root = tmp.path();
        write(
            root,
            "spacepress.config.ts",
            &format!(
                "import {{ defineConfig }} from \"spacepress\";\n{import_line}\nexport default defineConfig({{ name: \"diag-test\" }});\n"
            ),
        );
        let msg = compile_err(root);
        assert!(
            msg.contains(expected_target),
            "expected diagnostic for `{import_line}` to point to `{expected_target}`, got:\n{msg}"
        );
    }

    // Inside `"use client"`, importing hooks from `spacepress/client` points directly to `react` / `spacepress/react`,
    // and stringly-typed `useLive("notes")` is refused in favor of `useLive(api.notes.list(...))`.
    for (body, expected) in [
        (
            "import { useState } from \"spacepress/client\";\nexport function A() { const [n] = useState(0); return <b>{n}</b>; }\n",
            "\"react\"",
        ),
        (
            "import { useLive } from \"spacepress/client\";\nexport function A() { const xs = useLive(null as any); return <b>{xs.loading ? 1 : 0}</b>; }\n",
            "\"spacepress/react\"",
        ),
        (
            "import { useLive } from \"spacepress/react\";\nexport function A() { const xs = useLive(\"notes\"); return <b>{xs.loading ? 1 : 0}</b>; }\n",
            "`useLive` takes a typed query from `_generated/api`, not a string",
        ),
    ] {
        let tmp = tempfile::tempdir().unwrap();
        let root = tmp.path();
        write(
            root,
            "spacepress.config.ts",
            "import { defineConfig, f, table } from \"spacepress\";\nexport const notes = table({ title: f.text() });\nexport default defineConfig({ name: \"client-diag\" });\n",
        );
        write(root, "sp/components/A.tsx", &format!("\"use client\";\n{body}"));
        let msg = compile_err(root);
        assert!(
            msg.contains(expected),
            "expected diagnostic `{expected}` for:\n{body}\ngot:\n{msg}"
        );
    }
}

#[test]
fn configurable_app_root_dir_works_end_to_end_beside_root_app() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();

    // Simulate an existing root app (e.g. Astro/Next/HTML) coexisting with SpacePress in `cms/`.
    write(root, "index.html", "<!doctype html><h1>Existing Root App</h1>\n");
    write(root, "src/outside.ts", "export const OUTSIDE = 1;\n");
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({
  name: "coexist-demo",
  dir: "cms",
});
"#,
    );
    write(
        root,
        "cms/schema.ts",
        r#"import { collection, f, mutation } from "spacepress";
import { wp } from "spacepress/server/wp";

export const articles = collection({
  title: f.text().min(1),
}, { access: { read: "anyone", create: "anyone" } });

export const publishArticle = mutation({ access: "anyone" }, async ({ db }, { title }: { title: string }) => {
  return await db.articles.create({ title });
});

export const more = wp.filter("excerpt_more", () => "…");
"#,
    );
    write(
        root,
        "cms/components/Badge.tsx",
        r#""use client";
import { useState } from "react";
export function Badge({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  return <button type="button" onClick={() => setOpen(!open)}>{open ? "Open" : label}</button>;
}
"#,
    );
    write(
        root,
        "cms/app/page.tsx",
        r#"import { Badge } from "../components/Badge";
import type { PageProps } from "./$types";

export default async function Home({ db }: PageProps) {
  const rows = await db.articles.list({ limit: 5 });
  return <main><h1>{rows.length}</h1><Badge label="Info" /></main>;
}
"#,
    );

    // Build via the real CLI binary to verify `_generated/`, `dist/`, migrations, and no `sp/` leakage.
    cli_ok(&["build", root.to_str().unwrap()]);

    // Everything lives under `cms/`, never `sp/`.
    assert!(
        !root.join("sp").exists(),
        "should not create default sp/ directory when dir is cms"
    );
    assert!(root.join("cms/_generated/db.d.ts").is_file());
    assert!(root.join("cms/_generated/routes.d.ts").is_file());
    assert!(root.join("cms/_generated/types/cms/app/$types.d.ts").is_file());
    assert!(root.join("cms/_generated/api.js").is_file());
    assert!(root.join("cms/_generated/api.d.ts").is_file());
    assert!(root.join("cms/_generated/openapi.json").is_file());
    assert!(root.join("cms/_generated/client/index.ts").is_file());
    assert!(root.join("cms/_generated/migrations").is_dir());
    assert!(root.join("cms/dist/wp-content/spacepress-manifest.json").is_file());

    // `spacepress init` writes AGENTS.md describing `cms/`, not `sp/`.
    cli_ok(&["init", root.to_str().unwrap()]);
    let agents = fs::read_to_string(root.join("AGENTS.md")).unwrap();
    assert!(agents.contains("`cms/`"), "AGENTS.md should document custom dir cms/");
    assert!(agents.contains("`cms/app/`"), "AGENTS.md should document cms/app/");
    assert!(
        agents.contains("`cms/_generated/`"),
        "AGENTS.md should document cms/_generated/"
    );

    // `spacepress check` succeeds cleanly on the custom dir project.
    cli_ok(&["check", root.to_str().unwrap()]);

    // Import fence enforces the custom `cms/` boundary (refuses `../src/outside`).
    write(
        root,
        "cms/bad.ts",
        "import { OUTSIDE } from \"../src/outside\";\nexport const x = OUTSIDE;\n",
    );
    let fence_err = compile_err(root);
    assert!(
        fence_err.contains("outside cms/"),
        "expected import fence error naming cms/, got:\n{fence_err}"
    );
}

#[test]
fn invalid_dir_values_are_refused() {
    for bad_dir in [
        "\"\"",
        "\"/cms\"",
        "\"cms/\"",
        "\"..\"",
        "\"../cms\"",
        "\"./foo\"",
        "\"foo/.\"",
        "\"./\"",
        "\".sp\"",
        "\".hidden\"",
        "\"node_modules\"",
        "\"public\"",
        "\"emails\"",
        "\"a\\\\b\"",
        "123",
    ] {
        let tmp = tempfile::tempdir().unwrap();
        let root = tmp.path();
        write(
            root,
            "spacepress.config.ts",
            &format!(
                "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"bad-dir\", dir: {bad_dir} }});\n"
            ),
        );
        let msg = compile_err(root);
        assert!(
            msg.contains("dir"),
            "expected invalid dir diagnostic for {bad_dir}, got:\n{msg}"
        );
    }
}

#[test]
fn root_dir_layout_builds_checks_and_excludes_non_source_dirs() {
    let outer = tempfile::tempdir().unwrap();
    let root = outer.path().join("project");
    fs::create_dir_all(&root).unwrap();
    write(outer.path(), "outside.ts", "export const OUTSIDE = 1;\n");

    write(
        &root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({
  name: "root-demo",
  dir: ".",
});
"#,
    );
    write(
        &root,
        "schema.ts",
        r#"import { collection, f, mutation } from "spacepress";
import { wp } from "spacepress/server/wp";

export const posts = collection({
  title: f.text().min(1),
}, { access: { read: "anyone", create: "anyone" } });

export const publishPost = mutation({ access: "anyone" }, async ({ db }, { title }: { title: string }) => {
  return await db.posts.create({ title });
});

export const more = wp.filter("excerpt_more", () => "...");
"#,
    );
    write(
        &root,
        "components/Badge.tsx",
        r##""use client";
import { useState } from "react";
import { useMutation } from "spacepress/react";
import { api } from "#sp/api";

export function Badge({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const add = useMutation(api.publishPost);
  return (
    <button
      type="button"
      disabled={add.pending}
      onClick={async () => {
        setOpen(!open);
        await add.mutate({ title: label });
      }}
    >
      {open ? "Open" : label}
    </button>
  );
}
"##,
    );
    write(&root, "app/site.css", "body { margin: 0; font-family: sans-serif; }\n");
    write(&root, "app/icon.svg", "<svg xmlns=\"http://www.w3.org/2000/svg\"/>\n");
    write(
        &root,
        "app/layout.tsx",
        r#"import "./site.css";
import type { LayoutProps } from "./$types";

export default function RootLayout({ children }: LayoutProps) {
  return <div className="shell">{children}</div>;
}
"#,
    );
    write(
        &root,
        "app/page.tsx",
        r#"import { Badge } from "../components/Badge";
import type { PageProps } from "./$types";

export default async function Home({ db }: PageProps) {
  const rows = await db.posts.list({ limit: 5 });
  return <main><h1>{rows.length}</h1><Badge label="Info" /></main>;
}
"#,
    );
    write(
        &root,
        "emails/_helper.ts",
        "export function greet(name: string) { return `Hello ${name}`; }\n",
    );
    write(
        &root,
        "emails/welcome.tsx",
        r#"import { greet } from "./_helper";

export default function Welcome({ name }: { name: string }) {
  return <div>{greet(name)}</div>;
}
"#,
    );
    // Non-SpacePress files at project root must never be scanned as app modules or typechecked.
    write(
        &root,
        "vite.config.ts",
        "import { defineConfig } from 'vite';\nexport default defineConfig({});\n",
    );
    write(&root, "vitest.config.mts", "export default { test: {} };\n");
    write(&root, "migrations/001_legacy.sql", "SELECT 1;\n");
    write(&root, "migrations/helper.ts", "this is not valid typescript !!!\n");
    write(&root, "unrelated.php", "<?php echo 'not app source';\n");
    write(&root, "README.md", "# Root project\n");
    write(
        &root,
        "public/not-source.ts",
        "import fs from 'node:fs'; export const bad = fs;\n",
    );
    write(&root, "target/generated.ts", "this is not valid typescript !!!\n");
    write(
        &root,
        "node_modules/fake/index.ts",
        "this is not valid typescript !!!\n",
    );
    write(&root, ".git/hook.ts", "this is not valid typescript !!!\n");
    write(&root, ".git/config", "[core]\n\trepositoryformatversion = 0\n");
    write(&root, ".sp/dev/credential.json", "{\"secret\":\"do-not-leak\"}\n");
    write(&root, ".hidden/scratch.ts", "export const SECRET = 1;\n");
    write(&root, "browser/index.ts", "document.title = 'browser entry';\n");
    write(
        &root,
        "tables.client.ts",
        "import { createClient } from \"./_generated/client/index.ts\";\nexport const client = createClient({ url: \"https://example.test\" });\n",
    );

    cli_ok(&["build", root.to_str().unwrap()]);

    // Everything lives at project root (_generated/, dist/), never sp/.
    assert!(!root.join("sp").exists(), "should not create sp/ when dir is '.'");
    assert!(root.join("_generated/db.d.ts").is_file());
    assert!(root.join("_generated/routes.d.ts").is_file());
    assert!(root.join("_generated/types/app/$types.d.ts").is_file());
    assert!(root.join("_generated/api.js").is_file());
    assert!(root.join("_generated/api.d.ts").is_file());
    assert!(root.join("_generated/openapi.json").is_file());
    assert!(root.join("_generated/client/index.ts").is_file());
    assert!(root.join("_generated/migrations").is_dir());
    assert!(root.join("dist/wp-content/spacepress-manifest.json").is_file());

    let route_types = fs::read_to_string(root.join("_generated/types/app/$types.d.ts")).unwrap();
    assert!(
        !route_types.contains("./app"),
        "route types should not contain './' prefixes:\n{route_types}"
    );
    let functions_php =
        fs::read_to_string(root.join("dist/wp-content/plugins/spacepress-app-root-demo/sp/app/functions.php")).unwrap();
    let schema_php =
        fs::read_to_string(root.join("dist/wp-content/plugins/spacepress-app-root-demo/sp/app/schema.php")).unwrap();
    for (name, body) in [("functions.php", &functions_php), ("schema.php", &schema_php)] {
        assert!(
            !body.contains("./app/") && !body.contains("./schema.ts") && !body.contains("./_generated"),
            "{name} should not contain messy './' prefixes"
        );
    }

    // `spacepress check --json` (with tsrs and no tsconfig.json) passes cleanly.
    assert!(!root.join("tsconfig.json").exists());
    let check_stdout = cli_ok(&["check", "--json", root.to_str().unwrap()]);
    let check_json: serde_json::Value = serde_json::from_str(&check_stdout).expect("valid JSON");
    assert_eq!(check_json["ok"], true, "{check_json}");
    assert!(check_json.get("typeDiagnostics").is_none(), "{check_json}");

    // A TypeScript-only type error in `app/page.tsx` is caught by tsrs with clean `app/page.tsx` path.
    let original_page = fs::read_to_string(root.join("app/page.tsx")).unwrap();
    write(
        &root,
        "app/page.tsx",
        r#"import { Badge } from "../components/Badge";
import type { PageProps } from "./$types";

type Bad = NonExistentType;

export default async function Home({ db }: PageProps) {
  const rows = await db.posts.list({ limit: 5 });
  return <main><h1>{rows.length}</h1><Badge label="Info" /></main>;
}
"#,
    );
    let type_err_out = cli(&["check", "--json", root.to_str().unwrap()]);
    assert!(!type_err_out.status.success(), "expected type error to fail check");
    let type_err_json: serde_json::Value = serde_json::from_slice(&type_err_out.stdout).expect("valid type error JSON");
    let diag_file = type_err_json["typeDiagnostics"][0]["file"].as_str().unwrap_or("");
    assert_eq!(
        diag_file, "app/page.tsx",
        "expected clean tsrs file path: {type_err_json}"
    );
    write(&root, "app/page.tsx", &original_page);

    // `spacepress init` writes AGENTS.md cleanly without `./app/` or `./_generated/`.
    cli_ok(&["init", root.to_str().unwrap()]);
    let agents = fs::read_to_string(root.join("AGENTS.md")).unwrap();
    assert!(agents.contains("`app/`"), "AGENTS.md should document app/");
    assert!(
        agents.contains("`_generated/`"),
        "AGENTS.md should document _generated/"
    );
    assert!(agents.contains("`dist/`"), "AGENTS.md should document dist/");
    assert!(
        !agents.contains("./app/") && !agents.contains("./_generated/") && !agents.contains("./dist/"),
        "AGENTS.md should not contain './' layout prefixes:\n{agents}"
    );

    // Import fence blocks escaping the project root without messy "outside ./".
    write(
        &root,
        "escape.ts",
        "import { OUTSIDE } from \"../outside\";\nexport const x = OUTSIDE;\n",
    );
    let fence_err = compile_err(&root);
    assert!(
        fence_err.contains("outside the project root") && !fence_err.contains("outside ./"),
        "expected clean project-root fence diagnostic, got:\n{fence_err}"
    );
    fs::remove_file(root.join("escape.ts")).unwrap();

    // Non-.tsx imports from emails/ are still fenced out of app code.
    write(
        &root,
        "bad_email_import.ts",
        "import { greet } from \"./emails/_helper\";\nexport const x = greet(\"world\");\n",
    );
    let email_fence_err = compile_err(&root);
    assert!(
        email_fence_err.contains("emails/"),
        "expected emails/ fence diagnostic, got:\n{email_fence_err}"
    );
    fs::remove_file(root.join("bad_email_import.ts")).unwrap();

    // Security fence: hidden dot-prefixed paths (.sp, .git, .hidden), dist/, and public/ are refused.
    write(&root, "public/hello.txt", "static asset");
    for (spec, expected) in [
        ("./.sp/dev/credential.json?raw", "dot-prefixed"),
        ("./.git/config?raw", "dot-prefixed"),
        ("./.hidden/scratch", "dot-prefixed"),
        ("./dist/wp-content/spacepress-manifest.json?raw", "dist/"),
        ("./public/hello.txt?raw", "public/"),
    ] {
        write(
            &root,
            "bad_secret_import.ts",
            &format!("import leaked from \"{spec}\";\nexport const x = leaked;\n"),
        );
        let err = compile_err(&root);
        assert!(
            err.contains(expected),
            "expected fence refusal mentioning `{expected}` for `{spec}`, got:\n{err}"
        );
        fs::remove_file(root.join("bad_secret_import.ts")).unwrap();
    }
}

#[test]
fn root_dir_layout_skips_custom_browser_entry_preserves_siblings_and_skips_astro_config() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({
  name: "root-custom-browser",
  dir: ".",
  browser: { site: "src/browser.ts" },
});
"#,
    );
    write(
        root,
        "schema.ts",
        r#"import { collection, f } from "spacepress";
export const notes = collection({ title: f.text() }, { access: { read: "anyone" } });
"#,
    );
    // Custom browser entry must be skipped, while sibling server modules in `src/` stay discovered and registered.
    write(
        root,
        "browser/helper.ts",
        "export function mark() { document.title = 'ok'; }\n",
    );
    write(
        root,
        "src/browser.ts",
        "import { mark } from \"../browser/helper\";\nmark();\n",
    );
    write(
        root,
        "src/helper.ts",
        r#"import { f, table } from "spacepress";
export const bookmarks = table({ url: f.text() }, { access: { read: "anyone" } });
"#,
    );
    // Astro content config is parsed statically by astro_content::module, never loaded as an app module or checked by tsrs.
    write(
        root,
        "src/content.config.ts",
        r#"import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({ title: z.string() }),
});
export const collections = { blog };
"#,
    );
    write(
        root,
        "vite.config.ts",
        "import { defineConfig } from 'vite';\nexport default defineConfig({});\n",
    );

    let built = compile_ok(root);
    assert!(built.schema.collections.contains_key("notes"));
    assert!(
        built.schema.collections.contains_key("bookmarks"),
        "sibling server module src/helper.ts must not be hidden by browser entry src/browser.ts"
    );
    assert!(built.schema.collections.contains_key("blog"));

    let stdout = cli_ok(&["check", "--json", root.to_str().unwrap()]);
    let json: serde_json::Value = serde_json::from_str(&stdout).expect("valid JSON");
    assert_eq!(json["ok"], true, "{json}");
    assert!(json.get("typeDiagnostics").is_none(), "{json}");
}

#[test]
fn root_dir_layout_captures_and_compiles_to_store() {
    let tmp = tempfile::tempdir().unwrap();
    let project = tmp.path().join("project");
    let bundle_dir = tmp.path().join("bundle");
    let assets_dir = tmp.path().join("assets");
    let store_dir = tmp.path().join("store");
    fs::create_dir_all(&project).unwrap();
    fs::create_dir_all(&bundle_dir).unwrap();
    fs::create_dir_all(assets_dir.join("public")).unwrap();

    write(
        &project,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "hosted-root", dir: "." });
"#,
    );
    write(
        &project,
        "schema.ts",
        r#"import { f, table } from "spacepress";
export const notes = table({
  title: f.text(),
}, { access: { read: "anyone", create: "anyone" } });
"#,
    );
    write(
        &project,
        "app/page.tsx",
        r#"import type { PageProps } from "./$types";
export default async function Home({ db }: PageProps) {
  const rows = await db.notes.list({ limit: 5 });
  return <main>{rows.length}</main>;
}
"#,
    );
    write(&project, "public/hello.txt", "hi");
    write(&project, "public/ignored.ts", "not valid ts !!!");
    write(&project, "target/ignored.ts", "not valid ts !!!");
    write(&project, "migrations/001_legacy.sql", "SELECT 1;\n");
    write(&project, "unrelated.php", "<?php echo 'unrelated';\n");
    write(&project, "README.md", "# Unrelated readme\n");
    write(&project, "emails/_helper.ts", "export const h = 1;");
    write(
        &project,
        "emails/welcome.tsx",
        "import { h } from \"./_helper\";\nexport default function Welcome() { return <p>{h}</p>; }\n",
    );

    let capture =
        spacepress::bundle::capture(std::rc::Rc::new(loader::Disk), &project, true).expect("capture root-dir project");
    let app_bundle: serde_json::Value = serde_json::from_str(&capture.app).unwrap();
    let captured_files = app_bundle["files"].as_object().unwrap();
    let captured_canonical = app_bundle["canonical"].as_object().unwrap();
    assert!(captured_files.contains_key("spacepress.config.ts"));
    assert!(captured_files.contains_key("schema.ts"));
    assert!(captured_files.contains_key("app/page.tsx"));
    assert!(captured_files.contains_key("emails/welcome.tsx"));
    assert!(!captured_files.contains_key("public/ignored.ts"));
    assert!(!captured_files.contains_key("target/ignored.ts"));
    assert!(!captured_files.contains_key("unrelated.php"));
    assert!(!captured_files.contains_key("README.md"));
    assert!(
        !captured_canonical.contains_key("unrelated.php"),
        "unrelated.php must not pollute canonical: {captured_canonical:?}"
    );
    assert!(
        !captured_canonical.contains_key("README.md"),
        "README.md must not pollute canonical: {captured_canonical:?}"
    );
    for key in captured_files.keys().chain(captured_canonical.keys()) {
        assert!(!key.starts_with("./"), "captured key has './' prefix: {key}");
    }

    fs::write(bundle_dir.join(spacepress::bundle::APP_FILE), &capture.app).unwrap();
    fs::write(bundle_dir.join(spacepress::bundle::VENDOR_FILE), &capture.vendor).unwrap();
    fs::write(bundle_dir.join(spacepress::bundle::MANIFEST_FILE), &capture.manifest).unwrap();
    fs::write(assets_dir.join("public/hello.txt"), "hi").unwrap();

    let first = spacepress::host::compile_to_store(&bundle_dir, &store_dir, &assets_dir, None)
        .expect("initial compile_to_store for dir='.'");
    assert_eq!(first.manifest.name, "hosted-root");
    assert!(first.manifest.baseline.is_none());
    let storage_path = store_dir.join(first.manifest.storage.as_deref().unwrap());
    assert!(storage_path.is_file(), "storage.json should exist");
    let baseline_dir = store_dir.join("baseline").join(&first.build_id);
    assert!(baseline_dir.join("storage.json").is_file());
    assert!(baseline_dir.join("snapshot.json").is_file());
    assert!(baseline_dir.join("migrations").is_dir());

    // Evolve schema and compile a second build against the first build's baseline.
    write(
        &project,
        "schema.ts",
        r#"import { f, table } from "spacepress";
export const notes = table({
  title: f.text(),
  body: f.text().optional(),
}, { access: { read: "anyone", create: "anyone" } });
"#,
    );
    let capture2 = spacepress::bundle::capture(std::rc::Rc::new(loader::Disk), &project, true)
        .expect("capture second root-dir build");
    let bundle_dir2 = tmp.path().join("bundle2");
    fs::create_dir_all(&bundle_dir2).unwrap();
    fs::write(bundle_dir2.join(spacepress::bundle::APP_FILE), &capture2.app).unwrap();
    fs::write(bundle_dir2.join(spacepress::bundle::VENDOR_FILE), &capture2.vendor).unwrap();
    fs::write(bundle_dir2.join(spacepress::bundle::MANIFEST_FILE), &capture2.manifest).unwrap();

    let second = spacepress::host::compile_to_store(&bundle_dir2, &store_dir, &assets_dir, Some(&first.build_id))
        .expect("incremental compile_to_store for dir='.'");
    assert_eq!(second.manifest.baseline.as_deref(), Some(first.build_id.as_str()));
    assert_ne!(second.build_id, first.build_id);
    let migrations_count = fs::read_dir(store_dir.join("baseline").join(&second.build_id).join("migrations"))
        .unwrap()
        .count();
    assert_eq!(migrations_count, 2, "expected initial + incremental migration");
}

#[test]
fn reactive_use_query_and_optimistic_use_mutation_compile() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();

    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "reactive-demo", admin: false });
"#,
    );
    write(
        root,
        "sp/schema.ts",
        r#"import { f, mutation, table } from "spacepress";
import { db } from "spacepress/server";

export const tasks = table({
  title: f.text(),
  done: f.boolean().default(false),
}, {
  access: { read: "anyone", create: "anyone", update: "anyone", delete: "anyone" },
});

export const addTask = mutation({
  access: "anyone",
}, async (_ctx, { title }: { title: string }) => {
  const row = await db.tasks.create({ title, done: false });
  return { id: row.id, title: row.title, done: row.done };
});
"#,
    );
    write(
        root,
        "sp/components/TaskBoard.tsx",
        r#""use client";
import { useState } from "react";
import { useLive, useMutation, useQuery } from "spacepress/react";
import { api } from "../_generated/api";

export function TaskBoard({ initialLimit }: { initialLimit: number }) {
  const [search, setSearch] = useState("");
  const [onlyDone, setOnlyDone] = useState(false);
  const filtered = useQuery(api.tasks.list, {
    search,
    where: { done: onlyDone },
    limit: initialLimit,
  });
  const liveAlias = useLive(api.tasks.list({ where: { done: onlyDone }, limit: initialLimit }));
  const total = useQuery(api.tasks.count, { where: { done: onlyDone } });
  const add = useMutation(api.addTask, {
    optimistic(store, input) {
      const current = store.getQuery(api.tasks.list({ where: { done: onlyDone }, limit: initialLimit }));
      store.setQuery(api.tasks.list({ where: { done: onlyDone }, limit: initialLimit }), [
        ...(current ?? []),
        { id: -1, title: input.title, done: false },
      ]);
    },
  });

  return (
    <section>
      <input value={search} onInput={(e) => setSearch(e.currentTarget.value)} />
      <button type="button" onClick={() => setOnlyDone(!onlyDone)}>Toggle</button>
      <button type="button" disabled={add.pending} onClick={async () => {
        await add.mutate({ title: search || "New task" });
      }}>
        Add ({filtered.data?.length ?? 0} / {liveAlias.data?.length ?? 0} / {total.data ?? 0})
      </button>
    </section>
  );
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { TaskBoard } from "../components/TaskBoard";

export default function Home() {
  return <main><TaskBoard initialLimit={20} /></main>;
}
"#,
    );

    let out = compile_ok(root);

    // Generated PHP seeds initial reactive queries synchronously and emits data-wp-watch directives.
    assert!(
        out.functions_php.contains("\\SpacePress\\Islands::live(")
            && out.functions_php.contains("'tasks'")
            && out.functions_php.contains("'count'"),
        "expected synchronous PHP seeding for reactive useQuery/useLive:\n{}",
        out.functions_php
    );
    assert!(
        out.functions_php.contains("data-wp-watch---live-filtered")
            && out.functions_php.contains("data-wp-watch---live-liveAlias")
            && out.functions_php.contains("data-wp-watch---live-total"),
        "expected reactive data-wp-watch directives for state-dependent queries:\n{}",
        out.functions_php
    );

    // Generated island JS uses liveWatch, shared per-page client cache, and optimistic rollback.
    let island = out
        .schema
        .islands
        .get("reactive-demo/TaskBoard")
        .expect("TaskBoard island compiled");
    assert!(
        island
            .source
            .contains("import { liveWatch } from \"@spacepress/live\";"),
        "expected liveWatch import in island JS:\n{}",
        island.source
    );
    assert!(
        island.source.contains("Symbol.for(\"sp/pageClient\")"),
        "expected shared per-page client cache in island JS:\n{}",
        island.source
    );
    assert!(
        island
            .source
            .contains("liveWatch(context, ref, \"filtered\", \"tasks\", \"list\"")
            && island.source.contains("context.search")
            && island.source.contains("context.onlyDone"),
        "expected reactive liveWatch reading state signals in island JS:\n{}",
        island.source
    );
    assert!(
        island
            .source
            .contains("store.getQuery(({ __sp: \"query\", kind: \"tasks\", op: \"list\"")
            && island.source.contains("store.setQuery((")
            && island.source.contains("rollback()"),
        "expected optimistic mutation callback and rollback in island JS:\n{}",
        island.source
    );
}

/// A sort direction may be a typed variable and a filter may be conditional, as `tsc` allows. A
/// plain string is still refused: it could hold anything.
#[test]
fn queries_take_typed_sort_directions_and_conditional_filters() {
    let project = |direction: &str| {
        let tmp = tempfile::tempdir().unwrap();
        write(
            tmp.path(),
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"orders\" });\n",
        );
        write(
            tmp.path(),
            "sp/schema.ts",
            &r#"import { f, query, table } from "spacepress";

export const orders = table({ status: f.text(), total: f.integer() });
export const recent = query({ access: "anyone" }, async ({ db }, { open, up }: { open: boolean; up: boolean }) => {
  const direction: DIRECTION = up ? "asc" : "desc";
  const where = open ? { status: "open" } : {};
  return await db.orders.list({ where, orderBy: { total: direction } });
});
"#
            .replace("DIRECTION", direction),
        );
        tmp
    };
    let built = compile_ok(project("\"asc\" | \"desc\"").path());
    assert!(
        built.functions_php.contains("'total' => $direction"),
        "{}",
        built.functions_php
    );

    let refused = project("string");
    let program = loader::load(&refused.path().join("spacepress.config.ts")).expect("program should load");
    let Err(diags) = pipeline::build(refused.path(), &program, || Ok(pipeline::Previous::none())) else {
        panic!("a plain string direction compiled");
    };
    assert!(
        diags[0].message.contains("sort direction must be"),
        "{}",
        diags[0].message
    );
}

/// A filter that takes several shapes is checked where it is written, in a query and in an access
/// rule. Refused: a part that may be missing, however deep, and one the compiler can't read.
#[test]
fn conditional_filters_are_checked_like_any_filter() {
    let build = |rule: &str, body: &str| {
        let tmp = tempfile::tempdir().unwrap();
        let source = r#"import { defineConfig, f, query, table } from "spacepress";
export const authors = table({ name: f.text(), active: f.boolean() });
export const books = table({ name: f.text(), writer: f.ref(authors) }, { access: { read: (ctx) => RULE } });
export const pick = query({ access: "anyone" }, async ({ db }, { open, id, s }: { open: boolean; id: number; s: string }) => {
  BODY
});
export default defineConfig({ name: "filters" });
"#;
        write(
            tmp.path(),
            "spacepress.config.ts",
            &source.replace("RULE", rule).replace("BODY", body),
        );
        let program = loader::load(&tmp.path().join("spacepress.config.ts")).expect("program should load");
        pipeline::build(tmp.path(), &program, || Ok(pipeline::Previous::none()))
            .map(|built| built.functions_php)
            .map_err(|diags| format!("{} | {}", diags[0].message, diags[0].help.clone().unwrap_or_default()))
    };
    let query = |filter: &str| build("true", &format!("return await db.books.list({{ where: {filter} }});"));
    let variable = |filter: &str| {
        build(
            "true",
            &format!("const where = {filter}; return await db.books.list({{ where }});"),
        )
    };
    let rule = |filter: &str| build(&format!("({{ AND: [{filter}] }})"), "return 1;");

    query("open ? { writer: { active: true } } : {}").expect("a relation in a branch");
    variable("open ? { writer: id } : { writer: { in: [id] } }").expect("the reference's own id");
    rule("ctx.user ? { writer: { active: true } } : { name: \"public\" }").expect("an access rule");
    // One shape that may be missing stays as it was: the runtime refuses it when it is.
    query("{ NOT: open ? { name: s } : undefined }").expect("one shape, or nothing");

    let missing = "a filter must be an object, not";
    let inline = "write it inline";
    let relation = "has no column or relation `nope`";
    for (built, message) in [
        (query("open ? { nope: 1 } : { name: \"a\" }"), relation),
        (rule("ctx.user ? { nope: 1 } : { name: \"a\" }"), relation),
        (
            query("open ? { name: s } : id > 1 ? { writer: id } : undefined"),
            missing,
        ),
        (
            variable("open ? { name: s } : id > 1 ? { writer: id } : undefined"),
            missing,
        ),
        (
            query("open ? { writer: id } : { NOT: id > 1 ? { name: s } : undefined }"),
            missing,
        ),
        (
            query("open ? { writer: id } : { AND: [id > 1 ? { name: s } : null] }"),
            missing,
        ),
        // The part that may be missing is refused beside a conditional too, before it or after it.
        (
            query("{ AND: [open ? { name: s } : { writer: id }, open ? { name: s } : undefined] }"),
            missing,
        ),
        (
            query("{ NOT: open ? { name: s } : undefined, AND: [open ? { name: s } : {}] }"),
            missing,
        ),
        (
            query("open ? { writer: { NOT: id > 1 ? { active: open } : undefined, name: s } } : {}"),
            missing,
        ),
        (
            query("open ? { name: { in: [s, id > 1 ? s : undefined] } } : {}"),
            "takes an array of values",
        ),
        (
            rule("ctx.user ? { name: \"a\" } : { NOT: ctx.op === \"read\" ? { name: \"b\" } : undefined }"),
            missing,
        ),
        (variable("open ? { writer: { active: true } } : {}"), inline),
        (variable("open ? { NOT: { name: s } } : {}"), inline),
        (variable("open ? { name: id } : {}"), inline),
    ] {
        let refused = built.expect_err(message);
        assert!(refused.contains(message), "expected {message:?} in {refused}");
    }
}

/// React code outside the app folder is checked with the project's own `tsconfig.json`: its `paths`,
/// `baseUrl` and strictness. The app folder stays strict, and there an import that only names a type
/// needs no `type` keyword.
#[test]
fn own_react_code_is_checked_by_the_projects_own_settings() {
    let tmp = tempfile::tempdir().unwrap();
    // A case-insensitive host still needs the project's spelling in both TS passes.
    let project = tmp.path().join("MixedCase");
    let root = project.as_path();
    let write = |file: &str, text: &str| {
        let path = root.join(file);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, text).unwrap();
    };
    let config = |more: &str| {
        format!(
            "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"own\"{more} }});\n"
        )
    };
    write("spacepress.config.ts", &config(", reactApp: \"next\""));
    let settings = |strict: bool| {
        format!(
            "{{ \"compilerOptions\": {{ \"strict\": {strict}, \"baseUrl\": \".\", \"paths\": {{ \"next/link\": [\"./lib/link.tsx\"], \"@parts/*\": [\"./parts/*\"] }} }} }}"
        )
    };
    write("tsconfig.json", &settings(false));
    write(
        "lib/link.tsx",
        "export default function Link({ href, children }: { href: string; children?: any }) { return <a href={href}>{children}</a>; }",
    );
    write("parts/props.ts", "export interface Props { label: string }");
    write(
        "parts/logo.svg",
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"15\" height=\"18\"/>",
    );
    write(
        "parts/Hero.tsx",
        "import Link from 'next/link';\nimport { Props } from '@parts/props';\nimport logo from 'parts/logo.svg';\nconst same = (x) => x;\nexport default function Hero({ label }: Props) { return <Link href=\"/\">{same(label)}{logo.width}</Link>; }\n",
    );
    write(
        "sp/components/hero.tsx",
        "\"use client\";\nimport Hero from \"../../parts/Hero\";\nexport const islandRuntime = \"react\";\nexport function HeroIsland() { return <Hero label=\"Hi\" />; }\n",
    );
    write(
        "sp/lib/seed.ts",
        "export interface Seed { name: string }\nexport const first = { name: \"Bean\" };\n",
    );
    let page = |body: &str| {
        format!(
            "import {{ HeroIsland }} from \"../components/hero\";\nimport {{ Seed, first }} from \"../lib/seed\";\n{body}\nexport default function Page() {{ const seed: Seed = first; return <main>{{seed.name}}<HeroIsland /></main>; }}\n"
        )
    };
    write("sp/app/page.tsx", &page(""));
    for package in ["@types/react", "csstype"] {
        let from = Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("tests/host-types/node_modules")
            .join(package);
        assert!(from.is_dir(), "run npm ci --prefix tests/host-types");
        common::copy_tree(&from, &root.join("node_modules").join(package), &[]);
    }
    let check = || -> serde_json::Value {
        let out = cli(&["check", "--json", root.to_str().unwrap()]);
        serde_json::from_slice(&out.stdout).unwrap()
    };
    let codes = |answer: &serde_json::Value| -> Vec<String> {
        answer["typeDiagnostics"]
            .as_array()
            .into_iter()
            .flatten()
            .map(|d| format!("{} {}", d["file"].as_str().unwrap_or(""), d["code"].as_str().unwrap()))
            .collect()
    };
    let answer = check();
    assert_eq!(answer["ok"], true, "{answer}");
    write("tsconfig.json", &settings(true));
    assert_eq!(codes(&check()), ["parts/Hero.tsx TS7006"]);
    // The project's own settings never relax the app folder.
    write("tsconfig.json", &settings(false));
    write("sp/app/page.tsx", &page("const same = (x) => x;\nsame(first);"));
    let answer = check();
    assert_eq!(codes(&answer), ["sp/app/page.tsx TS7006"], "{answer}");
    // Settings that leave out the DOM, or ask for more than a build needs, don't fail the check.
    write("sp/app/page.tsx", &page(""));
    let hero = std::fs::read_to_string(root.join("parts/Hero.tsx")).unwrap();
    write(
        "parts/Hero.tsx",
        "const unused = 1;\nexport default function Hero({ label }: { label: string }) { return <b>{label}{document.title}</b>; }\n",
    );
    for more in [
        "\"lib\": [\"ES2022\"], \"noUnusedLocals\": true",
        "\"lib\": [\"DOM\", \"ESNext\"]",
    ] {
        write(
            "tsconfig.json",
            &format!("{{ \"compilerOptions\": {{ \"strict\": true, {more} }} }}"),
        );
        assert_eq!(codes(&check()), Vec::<String>::new(), "{more}");
    }
    // `paths` start at `baseUrl`.
    write("parts/Hero.tsx", &hero.replace("(x) => x", "(x: string) => x"));
    write(
        "tsconfig.json",
        "{ \"compilerOptions\": { \"strict\": true, \"baseUrl\": \"./parts\", \"paths\": { \"next/link\": [\"../lib/link.tsx\"], \"@parts/*\": [\"./*\"], \"parts/*\": [\"./*\"] } } }",
    );
    assert_eq!(codes(&check()), Vec::<String>::new());
    write("parts/Hero.tsx", &hero);
    // A package's declarations are checked, unless those settings say otherwise.
    write(
        "node_modules/odd/package.json",
        r#"{"name":"odd","types":"index.d.ts","main":"index.js"}"#,
    );
    write("node_modules/odd/index.js", "exports.odd = 1;");
    write(
        "node_modules/odd/index.d.ts",
        "import type { Missing } from \"nowhere\";\nexport declare const odd: number | Missing;\n",
    );
    write(
        "parts/Hero.tsx",
        &format!("import {{ odd }} from \"odd\";\nexport const many = odd;\n{hero}"),
    );
    write("tsconfig.json", &settings(false));
    assert_eq!(codes(&check()), ["node_modules/odd/index.d.ts TS2307"]);
    write(
        "tsconfig.json",
        &settings(false).replacen(
            "\"compilerOptions\": {",
            "\"compilerOptions\": { \"skipLibCheck\": true,",
            1,
        ),
    );
    assert_eq!(codes(&check()), Vec::<String>::new());
    write("parts/Hero.tsx", &hero);
    write("tsconfig.json", &settings(false));
    // In an app from Vite, an image is its address there too.
    write("sp/app/page.tsx", &page(""));
    write("spacepress.config.ts", &config(", reactApp: \"vite\""));
    assert_eq!(codes(&check()), ["parts/Hero.tsx TS2339"]);
    // Without `reactApp`, the project's settings are never read: a file says that it is React, and is checked strictly.
    write("spacepress.config.ts", &config(""));
    write(
        "parts/Hero.tsx",
        "/** @jsxImportSource react */\nconst answer = (r: { ok: true } | { ok: false; error: string }) => { if (!r.ok) return r.error; return \"\"; };\nexport default function Hero({ label }: { label: string }) { return <b>{label}{answer({ ok: true })}</b>; }\n",
    );
    write(
        "tsconfig.json",
        "{ \"compilerOptions\": { \"strict\": false, \"baseUrl\": \"./nowhere\" } }",
    );
    assert_eq!(codes(&check()), Vec::<String>::new());
    // The project's own declaration of Sass modules is the only one then.
    write(
        "sp/sass.d.ts",
        "declare module \"*.module.scss\" { const classes: { readonly [name: string]: string }; export default classes; }\n",
    );
    assert_eq!(codes(&check()), Vec::<String>::new());
    // Its text is what the browser build goes by, so a value that only running the config gives is refused.
    for (before, more) in [
        ("", ", reactApp: \"other\""),
        ("", ", reactApp: `next`"),
        ("", ", ...{ reactApp: \"next\" }"),
        ("const from = \"next\";\n", ", reactApp: from"),
    ] {
        write("spacepress.config.ts", &format!("{before}{}", config(more)));
        let answer = check();
        let message = answer["diagnostics"][0]["message"].as_str().unwrap_or_default();
        assert!(
            message.contains("`reactApp` in defineConfig() must be"),
            "{more}: {answer}"
        );
    }
    write(
        "spacepress.config.ts",
        &config(", meta: { title: \"https://a.test /*\" }, reactApp: (\"next\")"),
    );
    assert_eq!(check()["diagnostics"], serde_json::json!([]));
}

/// Which JSX a file has follows from what renders it, so no file needs an `@jsxImportSource` comment.
#[test]
fn check_types_what_a_react_island_renders_without_a_jsx_comment() {
    let dir = tempfile::tempdir().unwrap();
    // As `check` and `sync` do: on a Mac the temporary folder is a link.
    let root = &dir.path().canonicalize().unwrap();
    let types = Path::new(env!("CARGO_MANIFEST_DIR")).join("tests/host-types/node_modules");
    assert!(
        types.join("@types/react").is_dir(),
        "run npm ci --prefix tests/host-types"
    );
    for package in ["@types/react", "csstype"] {
        for entry in fs::read_dir(types.join(package)).unwrap().filter_map(Result::ok) {
            if entry.path().is_file() {
                let to = root.join("node_modules").join(package).join(entry.file_name());
                fs::create_dir_all(to.parent().unwrap()).unwrap();
                fs::copy(entry.path(), to).unwrap();
            }
        }
    }
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"islands\" });\n",
    );
    write(
        root,
        "tsconfig.json",
        include_str!("../packages/create-spacepress/template/tsconfig.json"),
    );
    // PHP renders Card on the page, and React renders it in the island. Field is React's alone.
    write(
        root,
        "sp/components/Card.tsx",
        "import type { ReactNode } from \"spacepress/app\";\nexport function Card({ children }: { children?: ReactNode }) { return <p class=\"card\">{children}</p>; }\n",
    );
    let field = "import type { ChangeEvent } from \"react\";\nexport function Field({ label }: { label: string }) { return <input className={label} onChange={(event: ChangeEvent<HTMLInputElement>) => event.currentTarget.select()} />; }\n";
    write(root, "src/Field.tsx", field);
    write(
        root,
        "sp/components/Island.tsx",
        "\"use client\";\nimport { Card } from \"./Card\";\nimport { Field } from \"../../src/Field\";\nexport const islandRuntime = \"react\";\nexport function Island() { return <section><Card><b>in React</b></Card><Field label=\"x\" /></section>; }\n",
    );
    write(
        root,
        "sp/app/page.tsx",
        "import { Card } from \"../components/Card\";\nimport { Island } from \"../components/Island\";\nexport default function Page() { return <main class=\"page\"><Card>in PHP</Card><Island /></main>; }\n",
    );
    cli_ok(&["check", root.to_str().unwrap()]);

    // A component beside the pages whose props use React's types, and one in a linked workspace package.
    let two = |name: &str| {
        format!(
            "import type {{ CSSProperties, ReactNode }} from \"react\";\nexport function {name}({{ children, style }}: {{ children?: ReactNode; style?: CSSProperties }}) {{ return <p className=\"two\" style={{style}}>{{children}}</p>; }}\n"
        )
    };
    write(root, "sp/lib/Two.tsx", &two("Two"));
    write(
        root,
        "packages/ui/package.json",
        "{ \"name\": \"@w/ui\", \"type\": \"module\", \"exports\": \"./index.tsx\" }",
    );
    let linked = two("Linked").replace(
        "<p className",
        "<p onClick={event => event.currentTarget.focus()} className",
    );
    write(root, "packages/ui/index.tsx", &linked);
    #[cfg(unix)]
    {
        fs::create_dir_all(root.join("node_modules/@w")).unwrap();
        std::os::unix::fs::symlink("../../packages/ui", root.join("node_modules/@w/ui")).unwrap();
        write(
            root,
            "sp/components/Both.tsx",
            "\"use client\";\nimport { Linked } from \"@w/ui\";\nimport { Two } from \"../lib/Two\";\nexport const islandRuntime = \"react\";\nexport function Both() { return <Linked><Two style={{ color: \"red\" }}><b>x</b></Two></Linked>; }\n",
        );
        cli_ok(&["check", root.to_str().unwrap()]);
        write(root, "packages/ui/index.tsx", &linked.replace("focus()", "missing()"));
        let out = cli(&["check", root.to_str().unwrap()]);
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert!(
            !out.status.success() && stderr.contains("TS2339") && stderr.contains("HTMLParagraphElement"),
            "{stderr}"
        );
        write(root, "packages/ui/index.tsx", &linked);
    }

    // A file only React reaches, beside the pages.
    write(
        root,
        "sp/lib/Focus.tsx",
        "export function Focus() { return <input ref={element => { element?.focus(); }} />; }\n",
    );
    write(
        root,
        "sp/components/Focused.tsx",
        "\"use client\";\nimport { Focus } from \"../lib/Focus\";\nexport const islandRuntime = \"react\";\nexport function Focused() { return <Focus />; }\n",
    );
    cli_ok(&["check", root.to_str().unwrap()]);

    // A linked component that PHP renders keeps PHP's JSX when an island imports from its file too.
    #[cfg(unix)]
    {
        write(
            root,
            "packages/ui/package.json",
            "{ \"name\": \"@w/ui\", \"type\": \"module\", \"exports\": { \".\": \"./index.tsx\", \"./badge\": \"./components/Badge.tsx\" } }",
        );
        write(
            root,
            "packages/ui/components/Badge.tsx",
            "export const label = \"new\";\nexport function Badge() { return <span class=\"badge\">{label}</span>; }\n",
        );
        write(
            root,
            "sp/components/Labelled.tsx",
            "\"use client\";\nimport { Badge, label } from \"@w/ui/badge\";\nexport const islandRuntime = \"react\";\nexport function Labelled() { return <p title={label}><Badge /></p>; }\n",
        );
        write(
            root,
            "sp/app/badge/page.tsx",
            "import { Badge } from \"@w/ui/badge\";\nimport { Labelled } from \"../../components/Labelled\";\nexport default function Page() { return <main><Badge /><Labelled /></main>; }\n",
        );
        cli_ok(&["check", root.to_str().unwrap()]);
    }

    // React can't render an async component or `<Link requireAuth>`. PHP can, so it is a warning
    // about the island: `check` still passes.
    let warned = || {
        let out = cli(&["check", root.to_str().unwrap()]);
        let stderr = String::from_utf8_lossy(&out.stderr).into_owned();
        assert!(out.status.success(), "{stderr}");
        stderr
    };
    let card = "import { Link } from \"spacepress/app\";\nexport const NAME = \"card\";\nexport async function Later() { return <b class=\"later\">later</b>; }\nexport function Members() { return <p><Link href=\"/\" requireAuth>in</Link></p>; }\n";
    write(root, "sp/components/Server.tsx", card);
    write(
        root,
        "sp/components/Outer.tsx",
        "import { Later as Inner } from \"./Server\";\nexport function Outer() { return <div><Inner /></div>; }\n",
    );
    let island = |import: &str, body: &str| {
        format!(
            "\"use client\";\nimport {{ {import} }};\nexport const islandRuntime = \"react\";\nexport function Wrong() {{ return <section>{body}</section>; }}\n"
        )
    };
    write(
        root,
        "sp/app/server/page.tsx",
        "import { Later, Members } from \"../../components/Server\";\nimport { Wrong } from \"../../components/Wrong\";\nexport default function Page() { return <main><Later /><Members /><Wrong /></main>; }\n",
    );
    write(
        root,
        "sp/components/again.tsx",
        "import { Later } from \"./Server\";\nconst Same = Later;\nexport const Again = Same;\n",
    );
    let name_only = island("NAME } from \"./Server\"; import { useState", "{NAME}")
        .replace("useState }", "useState } from \"react\"");
    write(root, "sp/components/Wrong.tsx", &name_only);
    let said = warned();
    assert!(!said.contains("SP1001"), "{said}");
    for (import, body, file, reason) in [
        (
            "Later } from \"./Server\"; import { useState",
            "<Later />",
            "sp/components/Wrong.tsx(",
            "`Later` is async",
        ),
        (
            "Outer } from \"./Outer\"; import { useState",
            "<Outer />",
            "sp/components/Outer.tsx(",
            "`Inner` is async",
        ),
        (
            "Members } from \"./Server\"; import { useState",
            "<Members />",
            "sp/components/Server.tsx(",
            "requireAuth",
        ),
        (
            "Again } from \"./again\"; import { useState",
            "<Again />",
            "sp/components/Wrong.tsx(",
            "`Again` is async",
        ),
        (
            "Later } from \"./Server\"; import { useState",
            "{(() => { const row = () => <Later />; return row(); })()}",
            "sp/components/Wrong.tsx(",
            "`Later` is async",
        ),
    ] {
        let source = island(import, body).replace("useState }", "useState } from \"react\"");
        write(root, "sp/components/Wrong.tsx", &source);
        let stderr = warned();
        assert!(
            stderr.contains(file) && stderr.contains("warning SP1001") && stderr.contains(reason),
            "{body}: {stderr}"
        );
    }
    // A directive that expected main's refusal of a PHP component is unused now. That alone is a warning. Any other
    // unused directive is an error, and one with an error left to cover is no diagnostic at all.
    write(
        root,
        "sp/components/Fine.tsx",
        "export function Fine({ title }: { title?: string }) { return <p>{title}</p>; }\n",
    );
    write(
        root,
        "sp/components/Own.tsx",
        "\"use client\";\nimport { useState } from \"react\";\nexport const islandRuntime = \"react\";\nexport function Own() { const [n] = useState(0); return <b>{n}</b>; }\n",
    );
    let expects = "{\n    // @ts-expect-error why\n    ";
    for (name, body, found) in [
        ("a PHP component", "<Fine />}", vec!["warning"]),
        ("and text beside it", "<><Fine /> x</>}", vec!["warning"]),
        ("a React component", "<Own />}", vec!["error"]),
        ("another expression", "1 + 1}", vec!["error"]),
        ("a wrong prop, which is still an error", "<Fine title={3} />}", vec![]),
        ("a wrong prop beside it", "<><Fine /><Own no={1} /></>}", vec![]),
        (
            "one of each",
            "<Fine />}{\n    // @ts-expect-error why\n    <Own />}",
            vec!["warning", "error"],
        ),
    ] {
        write(
            root,
            "sp/components/Wrong.tsx",
            &format!(
                "\"use client\";\nimport {{ Fine }} from \"./Fine\";\nimport {{ Own }} from \"./Own\";\nexport const islandRuntime = \"react\";\nexport const kept = [Fine, Own].length;\nexport function Wrong() {{ return <section>{expects}{body}</section>; }}\n"
            ),
        );
        let out = cli(&["check", "--json", root.to_str().unwrap()]);
        let report: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
        let types = report["typeDiagnostics"].as_array().cloned().unwrap_or_default();
        let severities: Vec<_> = types.iter().map(|d| d["severity"].as_str().unwrap()).collect();
        assert_eq!(severities, found, "{name}: {types:?}");
        assert!(types.iter().all(|d| d["code"] == "TS2578"), "{name}: {types:?}");
        assert_eq!(out.status.success(), !found.contains(&"error"), "{name}");
        assert_eq!(report["ok"], out.status.success(), "{name}");
        if found.first() == Some(&"warning") {
            assert_eq!(types[0]["line"], 7, "{name}: {types:?}");
            assert!(
                types[0]["message"].as_str().unwrap().contains("Delete this comment"),
                "{name}: {types:?}"
            );
        }
    }
    write(root, "sp/components/Wrong.tsx", &name_only);
    // The same for React's `style` and `children` types in a file with PHP's JSX.
    for (name, code) in [
        (
            "style",
            "import type { CSSProperties } from \"react\";\nexport function Typed({ look }: { look: CSSProperties }) { return <p\n// @ts-expect-error why\nstyle={look}>x</p>; }\n",
        ),
        (
            "children",
            "import type { ReactNode } from \"react\";\nexport function Typed({ kids }: { kids: ReactNode }) { return (\n// @ts-expect-error why\n<p>{kids}</p>); }\n",
        ),
    ] {
        write(root, "sp/lib/Typed.tsx", code);
        let stderr = warned();
        assert!(
            stderr.contains("sp/lib/Typed.tsx(3,1): warning TS2578"),
            "{name}: {stderr}"
        );
    }
    fs::remove_file(root.join("sp/lib/Typed.tsx")).unwrap();
    let page = std::fs::read_to_string(root.join("sp/app/page.tsx")).unwrap();
    write(
        root,
        "sp/app/page.tsx",
        &page.replace("<Card>", "{\n  // @ts-expect-error not in an island\n  <Card />}<Card>"),
    );
    let out = cli(&["check", root.to_str().unwrap()]);
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        !out.status.success() && stderr.contains("sp/app/page.tsx(4,3): error TS2578"),
        "{stderr}"
    );
    write(root, "sp/app/page.tsx", &page);

    // `@ts-nocheck` turns it off in that file, as `create-spacepress --import` does with an app's own code.
    let source = island("Later } from \"./Server\"; import { useState", "<Later />")
        .replace("useState }", "useState } from \"react\"");
    write(root, "sp/components/Wrong.tsx", &format!("// @ts-nocheck\n{source}"));
    let said = warned();
    assert!(!said.contains("SP1001"), "{said}");

    // It covers what the file renders also where a component only wraps another one.
    let wrapped = "import { memo } from \"react\";\nimport { Outer } from \"../components/Outer\";\nexport const Wrapped = memo(Outer as never);\n";
    let source = island("Wrapped } from \"../lib/wrapped\"; import { useState", "<Wrapped />")
        .replace("useState }", "useState } from \"react\"");
    write(root, "sp/components/Wrong.tsx", &source);
    for (first, allowed) in [("", false), ("// @ts-nocheck\n", true)] {
        write(root, "sp/lib/wrapped.tsx", &format!("{first}{wrapped}"));
        let stderr = warned();
        assert_eq!(stderr.contains("`Inner` is async"), !allowed, "{first}: {stderr}");
    }

    // An island that is async itself is reported where the file exports it.
    for exported in [
        "export async function Wrong() { return <p>x</p>; }",
        "export const Wrong = async () => <>x</>;",
        "async function Wrong() { return <p>x</p>; }\nexport { Wrong };",
    ] {
        let source =
            format!("\"use client\";\nimport \"react\";\nexport const islandRuntime = \"react\";\n{exported}\n");
        write(root, "sp/components/Wrong.tsx", &source);
        let stderr = warned();
        assert!(
            stderr.contains("warning SP1001: `Wrong` is exported from a React island's file, is async"),
            "{exported}: {stderr}"
        );
    }

    // `@ts-ignore` covers the element below it, also over another comment. In a text it is no comment.
    for (above, allowed) in [
        (
            "{\n    // @ts-ignore\n    // Not in the browser yet.\n    <Later />}",
            true,
        ),
        ("{\"@ts-ignore\"}\n    <Later />", false),
    ] {
        let source = island("Later } from \"./Server\"; import { useState", above)
            .replace("useState }", "useState } from \"react\"");
        write(root, "sp/components/Wrong.tsx", &source);
        let stderr = warned();
        assert_eq!(!stderr.contains("SP1001"), allowed, "{above}: {stderr}");
    }

    // Apps with React's JSX comment build without this check today, so none of them may fail it. `--json` stays
    // `ok` too, and `spacepress sync` counts errors only.
    let comment = "/** @jsxImportSource react */\n";
    write(
        root,
        "sp/lib/Slow.tsx",
        &format!("{comment}export async function Slow() {{ return <p>x</p>; }}\n"),
    );
    for (name, code) in [
        ("an async island", "export async function Wrong() { return <p>x</p>; }"),
        (
            "one in the file",
            "async function Mine() { return <p>x</p>; }\nexport function Wrong() { return <section><Mine /></section>; }",
        ),
        (
            "an imported one",
            "export function Wrong() { return <section><Slow /></section>; }",
        ),
        (
            "memo with a cast",
            "const Fast = memo(Slow as unknown as ComponentType);\nexport function Wrong() { return <section><Fast /></section>; }",
        ),
        (
            "inside Suspense",
            "export function Wrong() { return <Suspense fallback={null}><Slow /></Suspense>; }",
        ),
        (
            "a helper",
            "export async function Confirm(show: (x: unknown) => void) { show(<b>saved</b>); }\nexport function Wrong() { return <p>x</p>; }",
        ),
    ] {
        let source = format!(
            "{comment}\"use client\";\nimport {{ memo, Suspense, type ComponentType }} from \"react\";\nimport {{ Slow }} from \"../lib/Slow\";\nexport const islandRuntime = \"react\";\nexport const kept = [memo, Suspense, Slow].length;\n{code}\n"
        );
        write(root, "sp/components/Wrong.tsx", &source);
        let report: serde_json::Value =
            serde_json::from_str(&cli_ok(&["check", "--json", "--frozen", root.to_str().unwrap()])).unwrap();
        let types = report["typeDiagnostics"].as_array().unwrap();
        assert_eq!(report["ok"], true, "{name}: {report}");
        assert_eq!(types.len(), 1, "{name}: {types:?}");
        assert_eq!(
            (&types[0]["code"], &types[0]["severity"]),
            (&"SP1001".into(), &"warning".into()),
            "{name}"
        );
        let checked = spacepress::typecheck::check(root, &compile_ok(root));
        assert_eq!(checked.errors, 0, "{name}");
    }

    // Working code that only looks like it: a parameter with the name of an async component, one that is
    // mentioned but not rendered, one in a function nobody calls, and a file whose types an island also imports.
    write(
        root,
        "sp/app/_parts/Named.tsx",
        "export interface NamedProps { label: string }\nexport function Named({ label }: NamedProps) { return <input title={label} ref={(element: HTMLInputElement | null) => { element?.focus(); }} />; }\n",
    );
    write(
        root,
        "sp/components/Wrong.tsx",
        "\"use client\";\nimport type { ComponentType } from \"react\";\nimport { Later } from \"./Server\";\nimport { Named } from \"../app/_parts/Named\";\nimport type { NamedProps } from \"../app/_parts/Named\";\nexport const islandRuntime = \"react\";\nconst names = new Map([[Later as unknown, \"later\"]]);\nconst props: NamedProps = { label: \"x\" };\nconst save = async () => { await fetch(\"/x\"); };\nexport const onSave = save;\nexport const SAVE = save;\nexport async function LOAD() { return 1; }\nexport { Later };\nfunction Row({ Later }: { Later: ComponentType }) { return <Later />; }\nfunction Plain() { return <i>{names.size}</i>; }\nexport function Wrong() { function unused() { return <Later />; } return <section><Row Later={Plain} /><Named {...props} /></section>; }\n",
    );
    let said = warned();
    assert!(!said.contains("SP1001"), "{said}");

    // A handler without an annotation gets the actual element type, even in an imported child.
    let typed = field.replace("event: ChangeEvent<HTMLInputElement>", "event");
    write(root, "src/Field.tsx", &typed);
    cli_ok(&["check", root.to_str().unwrap()]);
    write(
        root,
        "src/Field.tsx",
        &typed
            .replace("return <input", "return (\n// @ts-expect-error implicit event\n<input")
            .replace("/>;", "/>);"),
    );
    let stderr = warned();
    assert!(stderr.contains("Field.tsx(3,1): warning TS2578"), "{stderr}");
    write(root, "src/Field.tsx", &typed.replace("select()", "missing()"));
    let out = cli(&["check", root.to_str().unwrap()]);
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        !out.status.success()
            && stderr.contains("Field.tsx(2,")
            && stderr.contains("TS2339")
            && stderr.contains("HTMLInputElement"),
        "{stderr}"
    );
    write(root, "src/Field.tsx", field);

    // `spacepress sync` checks an edit before it writes it: the text it passes counts, not the file's.
    let built = compile_ok(root);
    let edited = field.replace("className={label}", "className={3}");
    let path = root.join("src/Field.tsx");
    for (changed, errors) in [(vec![], 0), (vec![(path.as_path(), edited.as_str())], 1)] {
        let report = spacepress::typecheck::check_with(root, &built, &changed, None).unwrap();
        let said: Vec<_> = report.diagnostics.iter().map(ToString::to_string).collect();
        assert_eq!(report.errors, errors, "{said:?}");
    }

    // What such files can say on main stays right: `class`, a tag of the app's own, and our element as the result.
    write(
        root,
        "src/Field.tsx",
        "import type { JSX } from \"spacepress/jsx-runtime\";\nexport function Field({ label }: { label: string }): JSX.Element { return <b class={label}><my-tag size={3}>x</my-tag></b>; }\n",
    );
    cli_ok(&["check", root.to_str().unwrap()]);
}

/// What an app may already have beside our JSX types: more members on `Element`, an interface that extends it, own
/// tags with a text or a number where ours has a handler, its own `React.CSSProperties`, and a directive over an
/// event without a type.
#[test]
fn check_accepts_an_apps_own_jsx_declarations() {
    let types = Path::new(env!("CARGO_MANIFEST_DIR")).join("tests/host-types/node_modules");
    assert!(
        types.join("@types/react").is_dir(),
        "run npm ci --prefix tests/host-types"
    );
    for react in [false, true] {
        let dir = tempfile::tempdir().unwrap();
        let root = &dir.path().canonicalize().unwrap();
        write(
            root,
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"own\" });\n",
        );
        write(
            root,
            "sp/app/page.tsx",
            "import { Pick } from \"../components/Pick\";\nexport default function Page() { return <main><Pick go={true} /></main>; }\n",
        );
        // Handlers that the compiler takes, whatever their type says.
        write(
            root,
            "sp/components/Pick.tsx",
            "\"use client\";\nimport { useState } from \"react\";\nexport function Pick({ go }: { go: boolean }) {\n  const [n, set] = useState(0);\n  const up: Function = () => set(n + 1);\n  const by = (event: Event, step: number) => set(n + step);\n  return <p title={go ? \"a\" : \"b\"}><button onClick={up}>{n}</button><button onClick={by}>{n}</button>{\n  // @ts-expect-error the event has no type\n  <button onClick={(event) => set(n + 2)}>{n}</button>}</p>;\n}\n",
        );
        write(
            root,
            "sp/lib/own.d.ts",
            "export {};\ndeclare module \"spacepress/jsx-runtime\" {\n  namespace JSX {\n    interface Element { extra?: string }\n    interface IntrinsicElements {\n      \"my-switch\": { onLabel: string; children?: Children };\n      \"my-list\": { ref?: number; onPick?: (event: CustomEvent<string>, index: number) => void };\n    }\n  }\n}\n",
        );
        if react {
            for package in ["@types/react", "csstype"] {
                for entry in fs::read_dir(types.join(package)).unwrap().filter_map(Result::ok) {
                    if entry.path().is_file() {
                        let to = root.join("node_modules").join(package).join(entry.file_name());
                        fs::create_dir_all(to.parent().unwrap()).unwrap();
                        fs::copy(entry.path(), to).unwrap();
                    }
                }
            }
            write(
                root,
                "sp/components/Icon.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { useState } from \"react\";\nimport type { JSX } from \"spacepress/jsx-runtime\";\nexport const islandRuntime = \"react\";\ninterface Named extends JSX.Element { readonly label?: string }\nexport function Icon() { const [icon] = useState<Named | null>(null); return <b title={icon?.extra}>{icon?.label}</b>; }\n",
            );
        } else {
            write(
                root,
                "sp/lib/style.d.ts",
                "export {};\ndeclare global { namespace React { type CSSProperties = { color?: string } } }\n",
            );
        }
        cli_ok(&["check", root.to_str().unwrap()]);
    }
}
