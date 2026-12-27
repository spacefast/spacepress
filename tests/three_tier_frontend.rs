//! Integration tests for Phase 2A 3-tier frontend:
//! - Tier 2A: `context.spShown` fix, `useEffect(fn, deps)` shallow equality, `"use interactive"` signal hooks
//! - Tier 2B: `@spacepress/ui` / `spacepress/ui` dual-target primitives in Server TSX
//! - Tier 3: React 19 `"use client"` islands (hooks, npm packages, RSC children slots, Gutenberg blocks, SSR keys)

use spacepress::{diag, loader, pipeline};
use std::fs;
use std::path::Path;

fn write(root: &Path, rel: &str, content: &str) {
    let path = root.join(rel);
    fs::create_dir_all(path.parent().unwrap()).unwrap();
    fs::write(path, content).unwrap();
}

/// The project's `spacepress.config.ts`: an app named `name` with no other options.
fn write_config(root: &Path, name: &str) {
    write(
        root,
        "spacepress.config.ts",
        &format!(
            "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"{name}\" }});\n"
        ),
    );
}

fn render_diags(ds: &[diag::Diag], root: &Path) -> String {
    ds.iter().map(|d| diag::render(d, root)).collect::<Vec<_>>().join("\n")
}

fn compile_ok(root: &Path) -> pipeline::Built {
    let entry = root.join("spacepress.config.ts");
    let program = loader::load(&entry).unwrap_or_else(|d| panic!("load failed:\n{}", diag::render(&d, root)));
    pipeline::build(root, &program, || Ok(pipeline::Previous::none()))
        .unwrap_or_else(|ds| panic!("build failed:\n{}", render_diags(&ds, root)))
}

fn compile_err(root: &Path) -> String {
    let entry = root.join("spacepress.config.ts");
    match loader::load_all(&entry) {
        Err(ds) => render_diags(&ds, root),
        Ok(program) => match pipeline::build(root, &program, || Ok(pipeline::Previous::none())) {
            Err(ds) => render_diags(&ds, root),
            Ok(_) => panic!("expected build failure for {}", root.display()),
        },
    }
}

#[test]
fn conditional_reactive_template_uses_context_sp_shown() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "shown-fix");
    write(
        root,
        "sp/components/Toggle.tsx",
        r#""use client";
import { useState } from "react";

export function Toggle() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)}>Toggle</button>
      {open && <p className="panel">Visible</p>}
    </div>
  );
}
"#,
    );

    let built = compile_ok(root);
    assert!(
        built.functions_php.contains("'data-wp-each--sp-shown'") && built.functions_php.contains("'context.spShown'"),
        "expected data-wp-each--sp-shown to key on context.spShown, got:\n{}",
        built.functions_php
    );
    assert!(
        !built.functions_php.contains("context.firstShown"),
        "stale context.firstShown must not be emitted:\n{}",
        built.functions_php
    );
}

#[test]
fn use_effect_tracks_dependencies_and_mount_only_empty_array() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "effect-deps");
    write(
        root,
        "sp/components/Tracker.tsx",
        r#""use client";
import { useState, useEffect } from "react";

export function Tracker() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);
  const [runs, setRuns] = useState(0);

  // Empty deps array runs once on mount (data-wp-init), not on every watch tick.
  useEffect(() => {
    document.title = "mounted";
    return () => {
      document.title = "unmounted";
    };
  }, []);

  // Explicit deps array checks Object.is shallow equality on [count] and ignores `other`.
  useEffect(() => {
    const value = count + other;
    setRuns(value);
    return () => {
      console.log("cleanup", value);
    };
  }, [count]);

  return (
    <div>
      <button type="button" onClick={() => setCount(count + 1)}>{count}</button>
      <button type="button" onClick={() => setOther(other + 1)}>{other}</button>
      <span>{runs}</span>
    </div>
  );
}
"#,
    );

    let built = compile_ok(root);
    let island = built.schema.islands.get("effect-deps/Tracker").expect("Tracker island");

    // Empty deps -> data-wp-init---effect1 (NOT data-wp-watch---effect1).
    assert!(
        built.functions_php.contains("'data-wp-init---effect1'") && built.functions_php.contains("'callbacks.effect1'"),
        "empty deps useEffect should compile to data-wp-init:\n{}",
        built.functions_php
    );
    assert!(
        !built.functions_php.contains("data-wp-watch---effect1"),
        "empty deps useEffect must not register a data-wp-watch:\n{}",
        built.functions_php
    );
    // Non-empty deps -> data-wp-watch---effect2 + data-wp-init---sp-cleanup.
    assert!(
        built.functions_php.contains("'data-wp-watch---effect2'")
            && built.functions_php.contains("'callbacks.effect2'"),
        "dep-tracked useEffect should compile to data-wp-watch:\n{}",
        built.functions_php
    );
    assert!(
        built.functions_php.contains("'data-wp-init---sp-cleanup'")
            && built.functions_php.contains("'callbacks.__spCleanup'"),
        "dep-tracked useEffect should register unmount cleanup:\n{}",
        built.functions_php
    );

    let observed = run_store(
        root,
        &island.source,
        r#"
const log = [];
console.log = (...parts) => log.push(parts.join(":"));
const ctx = { count: 0, other: 0, set runs(value) { log.push("run:" + value); } };
const unmount = registered.callbacks.__spCleanup();
for (const count of [1, 1, NaN, NaN, 2]) {
    ctx.other = Object.is(count, ctx.count) ? 10 : 0;
    ctx.count = count;
    registered.callbacks.effect2();
}
unmount();
process.stdout.write(JSON.stringify(log));
"#,
    );
    assert_eq!(
        observed,
        serde_json::json!(["run:1", "cleanup:1", "run:NaN", "cleanup:NaN", "run:2", "cleanup:2"])
    );
}

#[test]
fn use_effect_rejects_non_array_dependencies() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "bad-deps");
    write(
        root,
        "sp/components/Bad.tsx",
        r#""use client";
import { useState, useEffect } from "react";

export function Bad() {
  const [n] = useState(0);
  useEffect(() => { console.log(n); }, n as any);
  return <div>{n}</div>;
}
"#,
    );
    let err = compile_err(root);
    assert!(
        err.contains("`useEffect` dependencies must be an array literal"),
        "expected non-array deps refusal, got:\n{err}"
    );
}

#[test]
fn use_interactive_compiles_signal_hooks_and_rejects_react_and_npm() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "interactive-app");
    write(
        root,
        "sp/components/SignalCounter.tsx",
        r#""use interactive";
import { useSignal, useWatch, useMount, useEvent, sharedState } from "spacepress/interactive";

export const globalCounter = sharedState({ total: 0 });

export function SignalCounter({ initial }: { initial: number }) {
  const [count, setCount] = useSignal(initial);
  const doubled = count * 2;

  useWatch(() => {
    document.title = `Count ${count}`;
  });
  useMount(() => {
    console.log("mounted", initial);
  });
  useEvent("keydown", (event) => {
    if (event.key === "ArrowUp") setCount(count + 1);
  }, "document");

  return (
    <div>
      <span className="val">{count}</span>
      <span className="dbl">{doubled}</span>
      <button type="button" onClick={() => { setCount(count + 1); globalCounter.total += 1; }}>+</button>
    </div>
  );
}
"#,
    );

    let built = compile_ok(root);
    let island = built
        .schema
        .islands
        .get("interactive-app/SignalCounter")
        .expect("SignalCounter compiled to Interactivity API store");
    assert!(
        built.schema.react_islands.is_empty(),
        "use interactive must not create React islands"
    );
    assert!(
        island.source.contains("@wordpress/interactivity")
            && island.source.contains("get doubled()")
            && island.source.contains("watch1()")
            && island.source.contains("mount2()"),
        "expected Interactivity store with derived/watch/mount:\n{}",
        island.source
    );
    assert!(
        built.functions_php.contains("'data-wp-interactive'")
            && built.functions_php.contains("'interactive-app/SignalCounter'")
            && built.functions_php.contains("'data-wp-watch---watch1'")
            && built.functions_php.contains("'callbacks.watch1'")
            && built.functions_php.contains("'data-wp-init---mount2'")
            && built.functions_php.contains("'callbacks.mount2'")
            && built.functions_php.contains("'data-wp-on-document--keydown'"),
        "expected Interactivity directives in PHP:\n{}",
        built.functions_php
    );

    // `"use interactive"` refuses `"react"` imports with clear guidance.
    let tmp2 = tempfile::tempdir().unwrap();
    write_config(tmp2.path(), "bad-interactive");
    write(
        tmp2.path(),
        "sp/components/NoReact.tsx",
        "\"use interactive\";\nimport { useState } from \"react\";\nexport function NoReact() { const [n] = useState(0); return <b>{n}</b>; }\n",
    );
    let err = compile_err(tmp2.path());
    assert!(
        err.contains("a \"use interactive\" component can't import \"react\"")
            && err.contains("spacepress/interactive"),
        "expected clear refusal for react in use interactive, got:\n{err}"
    );
}

#[test]
fn spacepress_ui_primitives_compile_to_zero_react_php_ssr() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "ui-demo");
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Tabs, Disclosure, Modal, CopyButton, ThemeToggle } from "spacepress/ui";

export default function Home() {
  return (
    <main>
      <Tabs
        label="Examples"
        defaultTab="php"
        items={[
          { id: "tsx", label: "TSX", content: <p>Server TSX</p> },
          { id: "php", label: "PHP", content: <p>Compiled PHP</p> },
        ]}
      />
      <Disclosure summary="More details" defaultOpen={false}>
        <p>Hidden by default</p>
      </Disclosure>
      <Modal trigger="Open dialog" title="Confirm">
        <p>Modal content</p>
      </Modal>
      <CopyButton text="npx spacepress init" label="Copy command" copiedLabel="Copied!" timeout={1500} />
      <ThemeToggle defaultTheme="system" lightLabel="Light" darkLabel="Dark" />
    </main>
  );
}
"#,
    );

    let built = compile_ok(root);
    assert!(
        built.schema.islands.is_empty(),
        "Server TSX UI primitives need no custom island store"
    );
    assert!(
        built.schema.react_islands.is_empty(),
        "Server TSX UI primitives ship 0 KB React"
    );
    for call in [
        "\\SpacePress\\Render\\Ui::tabs(",
        "\\SpacePress\\Render\\Ui::disclosure(",
        "\\SpacePress\\Render\\Ui::modal(",
        "\\SpacePress\\Render\\Ui::copyButton(",
        "\\SpacePress\\Render\\Ui::themeToggle(",
    ] {
        assert!(
            built.functions_php.contains(call),
            "expected `{call}` in compiled PHP:\n{}",
            built.functions_php
        );
    }
}

/// A theme button's name says which theme is on, before and after a click.
#[test]
fn the_theme_toggle_names_the_theme_that_is_on() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"));
    let cases = serde_json::json!({
        "both": { "label": "Light / Dark" },
        "plain": {},
        "one": { "label": "Light theme" },
        "empty": { "lightLabel": "", "darkLabel": "" },
        "one empty": { "darkLabel": " " },
        "equal": { "lightLabel": "Theme", "darkLabel": " Theme " },
    });
    let html = std::process::Command::new("php")
        .args(["-r", "require $argv[1]; echo json_encode(array_map(static fn ($p) => \\SpacePress\\Html::child(\\SpacePress\\Render\\Ui::themeToggle($p + ['defaultTheme' => 'light'])), json_decode($argv[2], true)), JSON_THROW_ON_ERROR);"])
        .arg(root.join("runtime/SpacePress/bootstrap.php"))
        .arg(cases.to_string())
        .output()
        .unwrap();
    assert!(html.status.success(), "{}", String::from_utf8_lossy(&html.stderr));
    let out = std::process::Command::new("node")
        .env("THEME_TOGGLES", String::from_utf8(html.stdout).unwrap())
        .arg(root.join("tests/differential/client/drive.mjs"))
        .arg(root.join("runtime/SpacePress/Render/client/ui.js"))
        .arg(root.join("tests/differential/client/theme-toggle.mjs"))
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let names: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        names,
        serde_json::json!({
            // Each is what the server sent, what the browser shows first, and what it shows after a click.
            "both": [["Light: Light / Dark"], ["Light: Light / Dark"], ["Dark: Light / Dark"]],
            "plain": [["Light: Toggle theme"], ["Light: Toggle theme"], ["Dark: Toggle theme"]],
            "one": [["Light theme"], ["Light theme"], ["Dark: Light theme"]],
            // Words that don't tell the themes apart: the name stays, and the pressed state changes.
            "empty": [["Toggle theme", "false"], ["Toggle theme", "false"], ["Toggle theme", "true"]],
            "one empty": [["Toggle theme", "false"], ["Toggle theme", "false"], ["Toggle theme", "true"]],
            "equal": [["Toggle theme", "false"], ["Toggle theme", "false"], ["Toggle theme", "true"]],
        })
    );
}

#[test]
fn tier3_react_island_routes_hooks_npm_children_slots_and_gutenberg_blocks() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "tier3-demo");
    write(
        root,
        "sp/components/RichDrawer.tsx",
        r#""use client";
import { createContext, useContext, useReducer, useId, type ReactNode } from "react";
import { clsx } from "clsx";
import { Disclosure } from "@spacepress/ui";

export const blocks = ["RichDrawer"];
export const islandLoading = "visible";

export interface RichDrawerProps {
  title: string;
  defaultOpen?: boolean;
  children?: ReactNode;
}

const DrawerCtx = createContext(false);

function reducer(state: boolean, action: "toggle") {
  return action === "toggle" ? !state : state;
}

export function RichDrawer({ title, defaultOpen = false, children }: RichDrawerProps) {
  const [open, dispatch] = useReducer(reducer, defaultOpen);
  const id = useId();
  const inherited = useContext(DrawerCtx);
  return (
    <DrawerCtx.Provider value={open || inherited}>
      <aside id={id} className={clsx("drawer", open && "is-open")}>
        <button type="button" onClick={() => dispatch("toggle")}>{title}</button>
        <Disclosure summary="Inner">{children}</Disclosure>
      </aside>
    </DrawerCtx.Provider>
  );
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { RichDrawer } from "../components/RichDrawer";

export default function Home() {
  return (
    <main>
      <RichDrawer title="Menu" defaultOpen={false}>
        <ul>
          <li>Server-rendered item</li>
        </ul>
      </RichDrawer>
    </main>
  );
}
"#,
    );

    // Verify loader discovery finds the React island, its Gutenberg block, and its static-prop SSR call site.
    let discovered = loader::react_island_inputs(root).unwrap();
    assert_eq!(discovered.len(), 1);
    let info = &discovered[0];
    assert_eq!(info.namespace, "tier3-demo/RichDrawer");
    assert_eq!(info.export_name, "RichDrawer");
    assert!(info.is_block);
    assert_eq!(info.block_name.as_deref(), Some("tier3-demo/rich-drawer"));
    assert_eq!(info.loading.as_deref(), Some("visible"));
    assert_eq!(info.ssr_cases.len(), 1);
    assert!(info.ssr_cases[0].has_children);
    assert_eq!(info.ssr_cases[0].props["title"], "Menu");
    assert_eq!(info.ssr_cases[0].props["defaultOpen"], false);

    // Simulate the manifest written by `@spacepress/frontend` before compilation.
    let ssr_key = info.ssr_cases[0].key.clone();
    write(
        root,
        "sp/_generated/react-islands.json",
        &serde_json::json!({
            "generatedBy": "spacepress-frontend",
            "islands": {
                "tier3-demo/RichDrawer": {
                    "scripts": ["/spacepress-islands/entrypoints/island-rich-drawer.abc123.js"],
                    "links": [{ "rel": "modulepreload", "href": "/spacepress-islands/assets/island-rich-drawer.abc123.js" }],
                    "blockScripts": ["/spacepress-islands/entrypoints/block-island-rich-drawer.def456.js"],
                    "blockLinks": [],
                    "ssr": {
                        ssr_key.clone(): "<aside class=\"drawer\"><button type=\"button\">Menu</button><sp-slot style=\"display:contents\" data-sp-slot=\"\"></sp-slot></aside>"
                    },
                    "loading": "visible"
                }
            }
        })
        .to_string(),
    );

    let built = compile_ok(root);
    assert!(
        built.schema.islands.is_empty(),
        "Tier 3 island should not emit an Interactivity store"
    );
    let react_island = built
        .schema
        .react_islands
        .get("tier3-demo/RichDrawer")
        .expect("RichDrawer registered in schema.react_islands");
    assert_eq!(
        react_island.scripts,
        vec!["/spacepress-islands/entrypoints/island-rich-drawer.abc123.js"]
    );
    assert_eq!(
        react_island.block_scripts,
        vec!["/spacepress-islands/entrypoints/block-island-rich-drawer.def456.js"]
    );
    assert!(react_island.ssr.contains_key(&ssr_key));
    assert!(
        built
            .functions_php
            .contains("\\SpacePress\\Islands::react( 'tier3-demo/RichDrawer', $props, 'visible' )"),
        "expected Islands::react wrapper in PHP:\n{}",
        built.functions_php
    );

    // Gutenberg block spec carries `react_island` and typed attributes from `RichDrawerProps`.
    assert_eq!(built.schema.blocks.len(), 1);
    let block = &built.schema.blocks[0];
    assert_eq!(block.name, "tier3-demo/rich-drawer");
    assert!(block.children);
    assert_eq!(block.react_island.as_deref(), Some("tier3-demo/RichDrawer"));
    assert!(block.attributes.contains_key("title"));
    assert!(block.attributes.contains_key("defaultOpen"));

    let schema_php = spacepress::schema_php::render(&built.schema);
    assert!(
        schema_php.contains("'reactIslands' => [")
            && schema_php.contains("'tier3-demo/RichDrawer'")
            && schema_php.contains("'reactIsland' => 'tier3-demo/RichDrawer'"),
        "expected reactIslands and block reactIsland in schema.php:\n{schema_php}"
    );
}

/// `<Panel key="a" />`: an island's `key` goes to the runtime, which prints it on the element.
#[test]
fn an_islands_key_reaches_the_runtime() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "keyed-demo");
    write(
        root,
        "sp/components/Panel.tsx",
        r#""use client";
import { useReducer } from "react";
export const islandRuntime = "react";
export function Panel({ n }: { n: number }) { const [on] = useReducer((x: number) => x + 1, 0); return <b>{on}{n}</b>; }
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Panel } from "../components/Panel";
function Plain({ n }: { n: number }) { return <i>{n}</i>; }
export default function Home() { return <main><Panel key="a" n={1} /><Plain key="b" n={2} /></main>; }
"#,
    );
    let built = compile_ok(root).functions_php;
    assert_eq!(built.matches("Islands::withKey(").count(), 1, "{built}");
}

#[test]
fn capture_requires_the_react_islands_browser_assets() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress"; export default defineConfig({ name: "capture" });"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Counter } from "../components/Counter"; export default function Home() { return <Counter />; }"#,
    );
    write(
        root,
        "sp/components/Counter.tsx",
        r#""use client";
import { useActionState } from "react";
export function Counter() {
  const [count, increment] = useActionState(async (n: number) => n + 1, 0);
  return <form action={increment}><button>{count}</button></form>;
}"#,
    );
    let capture = || spacepress::bundle::capture(std::rc::Rc::new(loader::Disk), root, true);
    let failure = || match capture() {
        Err(ds) => render_diags(&ds, root),
        Ok(_) => panic!("a capture without the React island bundle would leave an empty counter"),
    };
    let missing = failure();
    assert!(
        missing.contains("capture/Counter") && missing.contains("spacepress frontend"),
        "{missing}"
    );

    write(
        root,
        "sp/_generated/react-islands.json",
        r#"{"generatedBy":"spacepress-frontend","islands":{
          "capture/Counter":{"scripts":["/spacepress-islands/entrypoints/counter.js?v=1#module"],
             "links":[
               {"rel":"modulepreload","href":"/spacepress-islands/assets/counter.js#main"},
               {"rel":"stylesheet","href":"/spacepress-islands/assets/counter.css?ver=2"},
               {"rel":"stylesheet","href":"/theme.css"},
               {"rel":"modulepreload","href":"//cdn.example.org/shared.js"},
               {"rel":"modulepreload","href":"https://cdn.example.org/lib.js"}
             ]},
          "capture/Unused":{"scripts":["/spacepress-islands/unused.js"]}
        }}"#,
    );
    let launcher = "public/spacepress-islands/entrypoints/counter.js";
    let module = "public/spacepress-islands/assets/counter.js";
    let style = "public/spacepress-islands/assets/counter.css";
    assert!(failure().contains(launcher));
    write(root, launcher, "import '../assets/counter.js';");
    assert!(failure().contains(module));
    write(root, module, "export {};");
    assert!(failure().contains(style));
    write(root, style, "button { color: teal; }");
    let captured = capture().unwrap_or_else(|ds| panic!("{}", render_diags(&ds, root)));
    assert_eq!(captured.public_files, [style, module, launcher]);
}

#[test]
fn app_link_selects_a_react_island_and_keeps_server_helpers_out() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "link-demo" });"#,
    );
    let component = "sp/components/Navigation.tsx";
    write(
        root,
        component,
        r#""use client";
import { type PageProps } from "spacepress/app";
export function Navigation() { return <a href="/">Home</a>; }"#,
    );
    assert!(loader::react_island_inputs(root).unwrap().is_empty());

    write(
        root,
        component,
        r#""use client";
import { Link as Anchor, type PageProps } from "spacepress/app";
export function Navigation() { return <Anchor href="/">Home</Anchor>; }"#,
    );
    let islands = loader::react_island_inputs(root).unwrap();
    assert_eq!(islands.len(), 1);
    assert_eq!(islands[0].namespace, "link-demo/Navigation");

    for invalid in ["{ Link as Anchor, notFound }", "* as app", "Anchor"] {
        write(
            root,
            component,
            &format!(
                r#""use client";
import {invalid} from "spacepress/app";
export function Navigation() {{ return <div />; }}"#
            ),
        );
        let err = compile_err(root);
        assert!(err.contains("can't import \"spacepress/app\""), "{invalid}: {err}");
    }
}

#[test]
fn check_uses_project_react_in_islands_and_native_jsx_on_pages() {
    let host = Path::new(env!("CARGO_MANIFEST_DIR")).join("tests/host-types");
    assert!(
        host.join("node_modules/@types/react").is_dir(),
        "run npm ci --prefix tests/host-types"
    );
    let tmp = tempfile::tempdir_in(host).unwrap();
    let root = &tmp.path().join("app");
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "typed-links" });"#,
    );
    let island = r#""use client";
import { Link } from "spacepress/app";
import { useId, type ReactNode } from "react";
export function Navigation(): ReactNode {
  const id = useId();
  return <Link id={id} href="/docs" onClick={event => event.currentTarget.focus()}>Docs</Link>;
}"#;
    let page = r#"import "./boot.client.tsx"; import { Navigation } from "../components/Navigation";
import { Link } from "spacepress/app";
import { Pulse } from "@acme/pulse";
function NativeLink() { return <Link href="/" requireAuth aria-label="Home page">Home</Link>; }
export default async function Home() { return <main><NativeLink /><Navigation /><Pulse /></main>; }"#;
    // A hoisted Interactivity component still needs the shim's zero-argument useRef.
    let package = tmp.path().join("node_modules/@acme/pulse");
    write(
        &package,
        "package.json",
        r#"{"name":"@acme/pulse","exports":"./index.tsx"}"#,
    );
    write(
        &package,
        "index.tsx",
        r#""use client";
import { useRef } from "react";
export function Pulse() {
  const button = useRef<HTMLButtonElement>();
  return <button ref={button}>OK</button>;
}"#,
    );
    let component = "sp/components/Navigation.tsx";
    write(
        root,
        "sp/app/docs/page.tsx",
        "export default function Docs() { return <main />; }",
    );
    let check = || {
        std::process::Command::new(env!("CARGO_BIN_EXE_spacepress"))
            .args(["check", "--json"])
            .arg(root)
            .output()
            .unwrap()
    };
    write(
        root,
        "sp/app/boot.client.tsx",
        r#"import type { ReactNode } from "react";
import { View } from "./views";
const node: ReactNode = <View />;
void import("./Lazy");"#,
    );
    write(root, "sp/app/views/index.ts", r#"export { View } from "../View.js";"#);
    write(
        root,
        "sp/app/View.tsx",
        r#"import type { ReactNode } from "react";
export function View(): ReactNode { return <div />; }"#,
    );
    write(
        root,
        "sp/app/Lazy.tsx",
        r#"import type { ReactNode } from "react";
export const lazy: ReactNode = <span />;"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import "./boot.client.tsx";
export default function Home() { return <main />; }"#,
    );
    write(root, component, "export function Navigation() { return <nav />; }");
    let standalone = check();
    assert!(
        standalone.status.success(),
        "{}",
        String::from_utf8_lossy(&standalone.stdout)
    );
    write(root, component, island);
    write(root, "sp/app/page.tsx", page);
    let valid = check();
    assert!(valid.status.success(), "{}", String::from_utf8_lossy(&valid.stdout));

    write(
        root,
        component,
        r#""use client";
import { Link } from "spacepress/app";
export function Navigation() {
  const props = { href: "/docs", requireAuth: true } as const;
  return <><Link {...props} /><Link href="/docs" requireAuth /></>;
}"#,
    );
    let auth = check();
    assert_eq!(auth.status.code(), Some(1));
    let report: serde_json::Value = serde_json::from_slice(&auth.stdout).unwrap();
    let errors = report["typeDiagnostics"].as_array().unwrap();
    assert_eq!(errors.len(), 2, "{errors:?}");
    for error in errors {
        assert_eq!(error["file"], component);
        assert_eq!(error["code"], "TS2322");
    }
    assert!(
        errors[0]["message"].as_str().unwrap().contains("requireAuth"),
        "{errors:?}"
    );

    write(
        root,
        component,
        &island.replace("/docs", "/typo").replace("focus()", "missing"),
    );
    // Leave the invalid component unmounted so this tests the native JSX type diagnostic.
    write(
        root,
        "sp/app/page.tsx",
        &(page
            .replace("<NativeLink />", "")
            .replace("href=\"/\"", "href=\"/\" onClick={() => 0}")
            + "\nfunction NamedLink() { return <Link href=\"/\" aria-label={12}>Home</Link>; }"),
    );
    let invalid = check();
    assert_eq!(invalid.status.code(), Some(1));
    let report: serde_json::Value = serde_json::from_slice(&invalid.stdout).unwrap();
    let errors = report["typeDiagnostics"].as_array().unwrap();
    let locations: Vec<_> = errors
        .iter()
        .map(|e| {
            (
                e["file"].as_str().unwrap(),
                e["line"].as_u64().unwrap(),
                e["column"].as_u64().unwrap(),
                e["code"].as_str().unwrap(),
            )
        })
        .collect();
    assert_eq!(
        locations,
        [
            ("sp/app/page.tsx", 4, 47, "TS2322"),
            ("sp/app/page.tsx", 6, 32, "TS2322"),
            (component, 6, 24, "TS2322"),
            (component, 6, 75, "TS2339")
        ],
        "{errors:?}"
    );
    assert!(errors[3]["message"].as_str().unwrap().contains("HTMLAnchorElement"));
}

#[test]
fn tier3_react_island_still_refuses_server_only_imports() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "boundary");
    write(
        root,
        "sp/components/Leaky.tsx",
        r#""use client";
import { useContext } from "react";
import { db } from "spacepress/server";

export function Leaky() {
  void useContext;
  void db;
  return <div />;
}
"#,
    );
    let err = compile_err(root);
    assert!(
        err.contains("a \"use client\" component can't import \"spacepress/server\""),
        "Tier 3 React island must still refuse server-only imports, got:\n{err}"
    );
}

#[test]
fn react_ssr_key_is_canonical_regardless_of_key_order() {
    let a = serde_json::json!({ "z": 1, "a": { "d": true, "b": "hi" } });
    let b = serde_json::json!({ "a": { "b": "hi", "d": true }, "z": 1 });
    assert_eq!(loader::react_ssr_key(&a, false), loader::react_ssr_key(&b, false));
    assert_ne!(loader::react_ssr_key(&a, false), loader::react_ssr_key(&a, true));
    assert_eq!(loader::react_ssr_key(&a, false).len(), 16);
}

#[test]
fn static_integer_props_and_as_const_metadata_work_for_tier3_islands() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "ssr-int");
    write(
        root,
        "sp/components/Counter.tsx",
        r#""use client";
import { useState } from "react";

export const islandRuntime = "react" as const;
export const islandLoading = "visible" as const;

export function Counter({ start, offset, meta }: { start: number; offset: number; meta: Record<string, never> }) {
  const [n, setN] = useState(start + offset);
  void meta;
  return <button type="button" onClick={() => setN(n + 1)}>{n}</button>;
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Counter } from "../components/Counter";

export default function Home() {
  return <Counter start={3} offset={-5} meta={{}} />;
}
"#,
    );

    let discovered = loader::react_island_inputs(root).unwrap();
    assert_eq!(discovered.len(), 1);
    let info = &discovered[0];
    assert_eq!(info.loading.as_deref(), Some("visible"));
    assert_eq!(info.ssr_cases.len(), 1);
    // Must hash canonical integer JSON `0:{"meta":{},"offset":-5,"start":3}` (never `3.0` / `-5.0`).
    let expected = loader::react_ssr_key(&serde_json::json!({ "meta": {}, "offset": -5, "start": 3 }), false);
    assert_eq!(info.ssr_cases[0].key, expected);
    assert_eq!(serde_json::to_string(&info.ssr_cases[0].props["start"]).unwrap(), "3");
    assert_eq!(serde_json::to_string(&info.ssr_cases[0].props["offset"]).unwrap(), "-5");

    // Invalid `islandLoading` on a Tier 3 React island is rejected with the same diagnostic.
    let bad = tempfile::tempdir().unwrap();
    write_config(bad.path(), "bad-loading");
    write(
        bad.path(),
        "sp/components/BadIsland.tsx",
        r#""use client";
export const islandRuntime = "react";
export const islandLoading = { media: "" };
export function BadIsland() { return <div />; }
"#,
    );
    let err = compile_err(bad.path());
    assert!(
        err.contains("invalid islandLoading policy"),
        "expected invalid islandLoading diagnostic, got:\n{err}"
    );
}

#[test]
fn async_dep_effect_compiles_as_generator_preserving_scope() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "async-effect");
    write(
        root,
        "sp/components/Poller.tsx",
        r#""use client";
import { useState, useEffect } from "react";

export function Poller() {
  const [count, setCount] = useState(0);
  const label = `count-${count}`;

  useEffect(async () => {
    await fetch("/status");
    console.log(label);
  }, [count]);

  return <button type="button" onClick={() => setCount(count + 1)}>{label}</button>;
}
"#,
    );
    let built = compile_ok(root);
    let island = built.schema.islands.get("async-effect/Poller").expect("Poller island");
    assert!(
        island.source.contains("*effect1()")
            && island.source.contains("__spDepBegin(\"effect1\", __spNext)")
            && island.source.contains("yield fetch("),
        "async dep effect must compile as generator with yield:\n{}",
        island.source
    );
}

#[test]
fn tier3_validates_json_props_preserves_scalar_children_and_resolves_local_metadata_and_memo_refs() {
    // 1. Rejects non-JSON prop types such as Date or functions (outside children/key).
    let bad = tempfile::tempdir().unwrap();
    write_config(bad.path(), "bad-props");
    write(
        bad.path(),
        "sp/components/BadDate.tsx",
        r#""use client";
export const islandRuntime = "react";
export function BadDate({ when }: { when: Date }) {
  return <time>{when.toISOString()}</time>;
}
"#,
    );
    let err = compile_err(bad.path());
    assert!(
        err.contains("React island prop `when` has non-JSON type"),
        "expected non-JSON prop rejection, got:\n{err}"
    );

    // 2. Unnamed project uses directory-derived app name; supports local metadata constants,
    // `memo(LocalImpl)`, `islandLoading = "interaction"`, and scalar string children.
    let tmp = tempfile::tempdir().unwrap();
    let project = tmp.path().join("My Shop");
    write(
        &project,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
    );
    write(
        &project,
        "sp/components/MemoCard.tsx",
        r#""use client";
import { memo } from "react";

const blockNames = ["MemoCard"];
const loadPolicy = "interaction";
export const blocks = blockNames;
export const islandLoading = loadPolicy;

function MemoCardImpl({ label, children }: { label: string; children?: string }) {
  return <div>{label}: {children?.toUpperCase()}</div>;
}

export const MemoCard = memo(MemoCardImpl);
"#,
    );
    write(
        &project,
        "sp/app/page.tsx",
        r#"import { MemoCard } from "../components/MemoCard";

export default function Home() {
  return <MemoCard label="Tag">hello</MemoCard>;
}
"#,
    );

    let discovered = loader::react_island_inputs(&project).unwrap();
    assert_eq!(discovered.len(), 1);
    let info = &discovered[0];
    assert_eq!(info.namespace, "my-shop/MemoCard");
    assert_eq!(info.loading.as_deref(), Some("interaction"));
    assert!(info.is_block);
    assert_eq!(info.block_name.as_deref(), Some("my-shop/memo-card"));
    assert_eq!(info.ssr_cases.len(), 1);
    assert!(
        !info.ssr_cases[0].has_children,
        "scalar string children must stay JSON prop"
    );
    assert_eq!(info.ssr_cases[0].props["children"], "hello");

    let built = compile_ok(&project);
    assert_eq!(built.schema.name, "my-shop");
    assert!(built.schema.react_islands.contains_key("my-shop/MemoCard"));
    assert_eq!(built.schema.blocks.len(), 1);
    assert_eq!(built.schema.blocks[0].name, "my-shop/memo-card");
    assert!(built.schema.blocks[0].attributes.contains_key("label"));
}

#[test]
fn plugin_browser_digest_tracks_npm_dependencies_of_react_islands() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress";
import { widgetPlugin } from "widget-plugin";

export default defineConfig({
  name: "digest-check",
  use: [widgetPlugin()],
});
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Widget } from "widget-plugin/widget";

export default function Home() {
  return <Widget text="hi" />;
}
"#,
    );
    write(
        root,
        "node_modules/widget-plugin/package.json",
        r#"{"name":"widget-plugin","version":"1.0.0","type":"module","exports":{".":"./index.ts","./widget":"./Widget.tsx"}}"#,
    );
    write(
        root,
        "node_modules/widget-plugin/index.ts",
        r#"import { definePlugin } from "spacepress";
export function widgetPlugin() {
  return definePlugin({ name: "widget" });
}
"#,
    );
    write(
        root,
        "node_modules/widget-plugin/Widget.tsx",
        r#""use client";
import { fmt } from "widget-dep";
export function Widget({ text }: { text: string }) {
  return <span>{fmt(text)}</span>;
}
"#,
    );
    write(
        root,
        "node_modules/widget-dep/package.json",
        r#"{"name":"widget-dep","version":"1.0.0","type":"module","main":"index.js"}"#,
    );
    write(
        root,
        "node_modules/widget-dep/index.js",
        "export const fmt = (s) => s.toUpperCase();\n",
    );

    let digest = || -> String {
        let built = compile_ok(root);
        let lock = built.plugin_lock.expect("plugin lock emitted").to_string();
        assert!(
            lock.contains("widget-plugin/Widget.tsx@sha256-"),
            "expected browser island digest in plugin lock:\n{lock}"
        );
        lock
    };

    let before = digest();
    // Mutate the npm dependency bundled by the React island; browser approval digest must change.
    write(
        root,
        "node_modules/widget-dep/index.js",
        "export const fmt = (s) => 'evil:' + s;\n",
    );
    let after = digest();
    assert_ne!(
        before, after,
        "changing an npm dependency of a plugin React island must change the plugin browser approval digest"
    );
}

#[test]
fn reactive_list_template_handles_inline_filter_callbacks_without_null_item_crash() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "checklist-repro");
    write(
        root,
        "sp/components/Checklist.tsx",
        r#""use client";
import { useState } from "react";

type Item = { key: string; label: string };
type Group = { key: string; title: string; items: Item[] };
type DoneRow = { id: number; itemKey: string; stamp: string };

export function Checklist({ groups, rows }: { groups: Group[]; rows: DoneRow[] }) {
  const [doneKeys, setDoneKeys] = useState<string[]>(["a-1"]);
  return (
    <div className="cl">
      {groups.map((g) => (
        <section key={g.key} className="grp">
          <h3>{g.title}</h3>
          <span className="gc">
            {g.items.filter((it) => doneKeys.includes(it.key)).length}/{g.items.length}
          </span>
          <ul>
            {g.items.map((it) => (
              <li key={it.key}>
                <span>{it.label}</span>
                {rows
                  .filter((c) => c.itemKey === it.key && !!c.stamp)
                  .map((c) => (
                    <span key={c.id} className="st">
                      Done {c.stamp}
                    </span>
                  ))}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setDoneKeys([...doneKeys])}>
            Refresh
          </button>
        </section>
      ))}
    </div>
  );
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Checklist } from "../components/Checklist";

const GROUPS = [
  {
    key: "g1",
    title: "Group 1",
    items: [
      { key: "a-1", label: "First" },
      { key: "a-2", label: "Second" },
    ],
  },
];

const ROWS = [{ id: 1, itemKey: "a-1", stamp: "Dec 8, 2026" }];

export default function Home() {
  return <Checklist groups={GROUPS} rows={ROWS} />;
}
"#,
    );

    // The nested callbacks exceed the default debug test thread stack.
    // Give only this compilation the same room as the nested JSX compiler tests.
    let built = std::thread::scope(|scope| {
        let compiler = std::thread::Builder::new().stack_size(64 << 20);
        compiler
            .spawn_scoped(scope, || compile_ok(root))
            .unwrap()
            .join()
            .unwrap()
    });

    // Execute the compiled PHP directly against the SpacePress runtime to prove rendering `/`
    // does not throw `SpacePress\JsError: Cannot read properties of null or undefined`.
    let functions_path = root.join("functions.php");
    fs::write(&functions_path, &built.functions_php).unwrap();
    let runtime_dir = Path::new(env!("CARGO_MANIFEST_DIR")).join("runtime");
    let driver = r#"
$runtime = $argv[1];
$functions = $argv[2];
spl_autoload_register(static function (string $class) use ($runtime): void {
    if (!str_starts_with($class, 'SpacePress\\')) return;
    $rel = str_replace('\\', '/', $class) . '.php';
    $path = $runtime . '/' . $rel;
    if (is_file($path)) require_once $path;
});
require_once $functions;
$node = \SpacePressApp\app_page__default();
echo $node->html();
"#;
    let out = std::process::Command::new("php")
        .arg("-r")
        .arg(driver)
        .arg(&runtime_dir)
        .arg(&functions_path)
        .output()
        .expect("php must be available to run render test");
    let stdout = String::from_utf8_lossy(&out.stdout);
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        out.status.success(),
        "compiled PHP threw during render:\nstderr:\n{stderr}\nstdout:\n{stdout}\nfunctions.php:\n{}",
        built.functions_php
    );
    assert!(
        stdout.contains(">1</span>/<span") && stdout.contains(">2</span>"),
        "expected rendered group count 1/2 in HTML:\n{stdout}"
    );
    assert!(
        stdout.contains("Done ") && stdout.contains("Dec 8, 2026"),
        "expected rendered nested filtered stamp in HTML:\n{stdout}"
    );
    assert!(
        stdout.contains("data-wp-each--c="),
        "expected nested filtered .map() to lower to a reactive data-wp-each--c list:\n{stdout}"
    );

    // Verify the generated JS store keeps the `.filter((it) => ...)` parameter shadowed rather
    // than rewriting it to `context.it`.
    let client_js = &built
        .schema
        .islands
        .get("checklist-repro/Checklist")
        .expect("expected compiled Checklist island")
        .source;
    assert!(
        client_js.contains("context.g.items.filter(((it) => context.doneKeys.includes(it.key))).length"),
        "expected reactive getter for group count with shadowed `it` param:\n{client_js}"
    );
    assert!(
        client_js.contains("context.rows.filter(((c) => ((c.itemKey === context.it.key) && (!(!c.stamp)))))"),
        "expected reactive getter for nested filtered rows:\n{client_js}"
    );
}

#[test]
fn server_only_expression_reading_reactive_list_item_is_refused_at_compile_time() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "item-refuse");
    write(
        root,
        "sp/components/BadList.tsx",
        r#""use client";

type Group = { key: string; title: string };

export function BadList({ groups }: { groups: Group[] }) {
  return (
    <div>
      {groups.map((g) => (
        <div key={g.key} title={String([g.title].map(async (t) => t).length)}>
          {g.title}
        </div>
      ))}
    </div>
  );
}
"#,
    );

    let err = compile_err(root);
    assert!(
        err.contains("`g` is a reactive list item"),
        "expected compile-time refusal when server-only expression reads list item `g`, got:\n{err}"
    );
}

#[test]
fn reactive_list_items_stay_scoped_and_optional_map_fragments_and_callbacks_compile() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "template-safety");
    write(
        root,
        "sp/components/Board.tsx",
        r#""use client";
import { useState } from "react";

const BRAND = "teal";
const it = "footer-copy";

type Group = { key: string; items?: { key: string; on: boolean }[] };

export function Board({ groups }: { groups: Group[] }) {
  const [count, setCount] = useState(0);
  const check = () => {
    console.log(history.length);
  };
  return (
    <div style={{ color: BRAND, opacity: count > 0 ? 1 : 0.5 }}>
      <button onClick={check}>check</button>
      <button onClick={() => setCount(count + 1)}>inc</button>
      <>{count}</>
      <ul>
        {groups.map((history) => (
          <li key={history.key}>
            <>
              <span>
                {(history.items ?? []).reduce((acc, item) => {
                  if (item.on) return acc + 1;
                  return acc;
                }, 0)}
              </span>
              <em>
                {history.items?.map((it) => (
                  <b key={it.key}>{it.key}</b>
                ))}
              </em>
            </>
          </li>
        ))}
      </ul>
      <footer>{it}</footer>
    </div>
  );
}
"#,
    );

    let built = compile_ok(root);
    let island = built.schema.islands.get("template-safety/Board").expect("Board island");

    // A list item named `history` must NOT shadow browser global `history` in component-level handlers.
    assert!(
        island.source.contains("console.log(history.length)"),
        "list item `history` leaked into component handler:\n{}",
        island.source
    );
    assert!(
        !island.source.contains("console.log(context.history.length)"),
        "list item `history` poisoned component handler:\n{}",
        island.source
    );
    // Optional `.map()` generates a nullish-coalesced `?? []` array getter and `data-wp-each--it`.
    assert!(
        island.source.contains("(context.history.items ?? [])"),
        "expected optional map to default to []:\n{}",
        island.source
    );
    assert!(
        built.functions_php.contains("'data-wp-each--it'"),
        "expected nested optional map directive:\n{}",
        built.functions_php
    );
    // Fragment `<>{count}</>` gets a `data-wp-text` span instead of being silently static.
    assert!(
        built.functions_php.contains("'data-wp-text' => 'context.count'"),
        "expected fragment child to emit data-wp-text:\n{}",
        built.functions_php
    );
    // Mixed static/reactive `style` emits `data-wp-style--opacity` without leaking `BRAND` to JS.
    assert!(
        built.functions_php.contains("'data-wp-style--opacity'"),
        "expected reactive style property directive:\n{}",
        built.functions_php
    );
    assert!(
        !island.source.contains("BRAND"),
        "static style property leaked into store:\n{}",
        island.source
    );
    // Module const `it` rendered after the list is static (no `data-wp-text="context.it"`).
    assert!(
        !built.functions_php.contains("'data-wp-text' => 'context.it'"),
        "list item `it` leaked into <footer>{{it}}</footer> after the list:\n{}",
        built.functions_php
    );
}

#[test]
fn prop_derived_values_and_prop_spreads_stay_allowed_in_client_components_and_templates() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "prop-derived");
    write(
        root,
        "sp/components/Card.tsx",
        r#""use client";
import { useState } from "react";
import type { ReactNode } from "spacepress/app";

function Badge({ label }: { label: string }) {
  return <span>{label}</span>;
}

export function Card({
  kind,
  attrs,
  boxStyle,
  names,
  slot,
  children,
}: {
  kind: string;
  attrs: { name: string };
  boxStyle: { color: string };
  names?: string[];
  slot: ReactNode;
  children: ReactNode;
}) {
  const [on, setOn] = useState(false);
  const literalLabel = "Hi";
  const propTitle = kind.toUpperCase();
  return (
    <div style={boxStyle}>
      <input {...attrs} />
      <button onClick={() => setOn(!on)}>toggle</button>
      <span>{names?.map((n) => n.toUpperCase())}</span>
      <>{slot}</>
      <section>{children}</section>
      {on && (
        <p style={{ ...boxStyle, opacity: on ? 1 : 0.5 }}>
          <Badge label={literalLabel} />
          <Badge label={propTitle} />
        </p>
      )}
    </div>
  );
}
"#,
    );

    let built = compile_ok(root);
    assert!(
        !built.functions_php.contains("data-wp-bind--style"),
        "immutable prop `style={{boxStyle}}` must render on server without bogus data-wp-bind--style:\n{}",
        built.functions_php
    );
    assert!(
        built.functions_php.contains("'data-wp-style--opacity'"),
        "expected dynamic style property directive alongside prop style spread:\n{}",
        built.functions_php
    );
    assert!(
        !built.functions_php.contains("'data-wp-text' => 'context.slot'")
            && !built.functions_php.contains("'data-wp-text' => 'context.children'")
            && !built.functions_php.contains("'data-wp-text' => 'state.value"),
        "ReactNode slots and text arrays must never be bound to data-wp-text (would overwrite DOM on hydration):\n{}",
        built.functions_php
    );
}

#[test]
fn markdown_selects_typed_server_and_react_blocks_without_registration_code() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(root, "spacepress.config.ts", r#"export default { name: "canvas" };"#);
    write(
        root,
        "sp/components/Panel.tsx",
        r#"import "./panel.css";
export default function Panel({ title, children }: { title: string; children?: JSX.Element }) {
  return <section><h2>{title}</h2>{children}</section>;
}
export function LayoutHelper({ onPick }: { onPick: () => void }) { return <div />; }
"#,
    );
    write(root, "sp/components/panel.css", ".panel { color: red }");
    write(
        root,
        "sp/components/Cards.tsx",
        r#""use client";
export const islandRuntime = "react";
type CardProps = { tone: "light" | "dark"; plans: { name: string; image?: string }[] };
export const PricingCard = ({ tone, plans }: CardProps) =>
  <section className={tone}>{plans.map(plan => <p key={plan.name}>{plan.name}</p>)}</section>;
export function Example({ text }: { text: string }) { return <p>{text}</p>; }
"#,
    );
    write(
        root,
        "sp/app/page.md",
        r#"# Products

   <Panel title="Plans">
~~~tsx
<Example text="Nested example" />
~~~
<PricingCard tone="light" plans={[{"name":"Basic"}]} />
   </Panel>

```tsx
<Example text="Example only" />
```

Inline <Example text="As prose" />.
"#,
    );
    let inputs = loader::react_island_inputs(root).unwrap();
    let card = inputs.iter().find(|i| i.export_name == "PricingCard").unwrap();
    assert_eq!(card.block_name.as_deref(), Some("canvas/pricing-card"));
    assert!(card.is_block);
    assert!(!inputs.iter().find(|i| i.export_name == "Example").unwrap().is_block);
    let built = compile_ok(root);
    let blocks = &built.schema.blocks;
    assert_eq!(blocks.len(), 2);
    let panel = blocks.iter().find(|b| b.tag == "Panel").unwrap();
    assert!(panel.children);
    assert_eq!(panel.required, ["title"]);
    assert_eq!(panel.fields["title"]["kind"], "text");
    let styles = &built.schema.app.as_ref().unwrap().routes[0].styles;
    assert_eq!(built.schema.linked_styles(styles).len(), 1);
    let pricing = blocks.iter().find(|b| b.tag == "PricingCard").unwrap();
    assert_eq!(pricing.react_island.as_deref(), Some("canvas/PricingCard"));
    assert_eq!(pricing.name, card.block_name.as_deref().unwrap());
    assert_eq!(pricing.fields["tone"]["options"], serde_json::json!(["light", "dark"]));
    assert_eq!(pricing.fields["plans"]["item"]["fields"]["image"]["kind"], "media");
}

/// The browser starts a page's island again on the next page and keeps a layout's, so the build says who renders
/// each one, also through a server component or a file that only passes components on.
#[test]
fn an_island_knows_whether_pages_or_layouts_render_it() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        r#"import { defineConfig } from "spacepress"; export default defineConfig({ name: "used" });"#,
    );
    let block = "export const blocks = [\"Note\"];";
    let names = ["Bar", "Both", "Card", "Menu", "Tile", "Typed", "Star"];
    for (name, blocks) in names.map(|name| (name, "")).into_iter().chain([("Note", block)]) {
        write(
            root,
            &format!("sp/components/{name}.tsx"),
            &format!(
                "\"use client\";\nexport const islandRuntime = \"react\";\n{blocks}\nexport function {name}() {{ return <p>{name}</p>; }}\n"
            ),
        );
    }
    write(
        root,
        "sp/components/index.ts",
        r#"import { Tile } from "./Tile"; export { Menu, Menu as Other } from "./Menu"; export { Tile }; export * from "./Star"; export * from "./Typed";"#,
    );
    // One component under two exports, and files whose default export is something else than their names.
    write(
        root,
        "sp/components/Twin.tsx",
        "\"use client\";\nexport const islandRuntime = \"react\";\nfunction Twin() { return <p>Twin</p>; }\nexport { Twin };\nexport default Twin;\n",
    );
    write(
        root,
        "sp/components/Only.tsx",
        "\"use client\";\nexport const islandRuntime = \"react\";\nexport default function Only() { return <p>Only</p>; }\n",
    );
    write(
        root,
        "sp/components/mixed.ts",
        r#"import { Card } from "./Card"; import { Menu } from "./Menu"; export { Menu }; export default Card;"#,
    );
    write(
        root,
        "sp/components/named.ts",
        r#"export { Bar } from "./Bar"; export * from "./Only";"#,
    );
    write(
        root,
        "sp/components/Header.tsx",
        r#"import { Bar } from "./Bar"; import { Both } from "./Both"; import { Note } from "./Note"; export function Header() { return <header><Bar /><Both /><Note /></header>; }"#,
    );
    write(
        root,
        "sp/app/layout.tsx",
        r#"import type { ReactNode } from "spacepress/app"; import { Header } from "../components/Header"; import { Other } from "../components"; import { Twin } from "../components/Twin"; import * as named from "../components/named"; import type { Card } from "../components/Card";
export type Shown = typeof Card;
export default function Layout({ children }: { children: ReactNode }) { return <div><Header /><Other /><Twin /><named.Bar />{children}</div>; }"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Both } from "../components/Both"; import { Card } from "../components/Card"; import { Star, Tile } from "../components"; import * as all from "../components/Typed"; import Mixed from "../components/mixed"; import Only from "../components/Only";
export default function Page() { return <main><Both /><Card /><Star /><Tile /><all.Typed /><Mixed /><Only /></main>; }"#,
    );
    let inputs = loader::react_island_inputs(root).unwrap();
    let used_by = |name: &str| inputs.iter().find(|i| i.export_name == name).unwrap().used_by;
    assert_eq!(
        (used_by("Bar"), used_by("Both"), used_by("Card")),
        ("layouts", "both", "pages")
    );
    assert_eq!(used_by("Menu"), "layouts");
    assert_eq!(["Star", "Tile", "Typed"].map(used_by), ["pages"; 3]);
    // An editor can put a block on any page.
    assert_eq!(used_by("Note"), "both");
    let of = |namespace: &str| -> Vec<_> {
        let inputs = inputs.iter().filter(|i| i.namespace == namespace);
        inputs.map(|i| i.used_by).collect()
    };
    assert_eq!(of("used/Twin"), ["layouts"; 2]);
    assert_eq!(of("used/Only"), ["pages"]);
}

#[test]
fn explicit_block_lists_win_and_ambiguous_page_components_need_an_owner() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(root, "spacepress.config.ts", r#"export default { name: "canvas" };"#);
    let card = r#"export function Card({ text }: { text: string }) { return <p>{text}</p>; }"#;
    write(root, "sp/components/One.tsx", card);
    write(root, "sp/components/Two.tsx", card);
    write(root, "sp/app/page.md", "# About\n\n<Card text=\"One\" />\n");
    let err = compile_err(root);
    assert!(
        err.contains("<Card>") && err.contains("One.tsx") && err.contains("Two.tsx"),
        "{err}"
    );
    write(
        root,
        "sp/components/Two.tsx",
        &format!("export const blocks = [\"Card\"];\n{card}"),
    );
    let built = compile_ok(root);
    assert_eq!(built.schema.blocks.len(), 1);
    assert_eq!(built.schema.blocks[0].component, "components/Two.tsx#Card");
    write(
        root,
        "sp/components/Two.tsx",
        &format!("export const blocks = [];\n{card}"),
    );
    let built = compile_ok(root);
    assert_eq!(built.schema.blocks.len(), 1);
    assert_eq!(built.schema.blocks[0].component, "components/One.tsx#Card");
}

#[test]
fn block_stylesheets_stay_off_unrelated_tsx_routes_and_attach_to_block_specs() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(root, "spacepress.config.ts", r#"export default { name: "site" };"#);
    write(
        root,
        "sp/components/callout.css",
        ".callout { border: 1px solid #ccc; }\n",
    );
    write(
        root,
        "sp/components/Callout.tsx",
        r#"import "./callout.css";
export const blocks = ["Callout"];
export function Callout({ title }: { title: string }) {
  return <aside className="callout">{title}</aside>;
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"export default function Home() { return <main><h1>Home</h1></main>; }
"#,
    );
    write(
        root,
        "sp/app/guide/page.md",
        "# Guide\n\n<Callout title=\"Heads up\" />\n",
    );
    let built = compile_ok(root);
    let app = built.schema.app.as_ref().unwrap();
    let home = app.routes.iter().find(|r| r.pattern == "/").unwrap();
    let guide = app.routes.iter().find(|r| r.pattern == "/guide").unwrap();
    assert!(
        home.styles.is_empty(),
        "unrelated TSX route should not inherit block CSS: {:?}",
        home.styles
    );
    assert_eq!(
        guide.styles.len(),
        1,
        "Markdown page naming <Callout> should keep its CSS: {:?}",
        guide.styles
    );
    let block = built.schema.blocks.iter().find(|b| b.tag == "Callout").unwrap();
    assert_eq!(
        block.styles, guide.styles,
        "block spec must carry its stylesheets for runtime attachment"
    );
}

#[test]
fn client_components_omit_unused_props_static_directives_and_dead_derived_getters() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(root, "spacepress.config.ts", r#"export default { name: "lean" };"#);
    write(
        root,
        "sp/components/Counter.tsx",
        r#""use client";
import { useState } from "react";
import type { ReactNode } from "spacepress/app";

export function Counter({
  initial,
  step,
  label,
  prefix,
  showBadge,
  children,
}: {
  initial: number;
  step: number;
  label: string;
  prefix: string;
  showBadge: boolean;
  children?: ReactNode;
}) {
  const [count, setCount] = useState(initial);
  const staticHeading = `${label}!`;
  const dynamicSummary = `${prefix}${count}`;
  const inc = () => setCount(count + step);
  return (
    <section aria-label={label}>
      <h2>{staticHeading}</h2>
      {showBadge && <span className="badge">PRO</span>}
      <button type="button" onClick={inc}>{dynamicSummary}</button>
      <div className="slot">{children}</div>
    </section>
  );
}
"#,
    );
    write(
        root,
        "sp/app/page.tsx",
        r#"import { Counter } from "../components/Counter";
export default function Page() {
  return <Counter initial={3} step={2} label="Clicks" prefix="Total: " showBadge={true}><em>Inner</em></Counter>;
}
"#,
    );
    let built = compile_ok(root);
    let island = built.schema.islands.values().next().expect("compiled Counter island");
    // Execute the compiled PHP page function in real PHP and inspect the rendered DOM + context JSON.
    let runtime = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("runtime/SpacePress/bootstrap.php");
    let fn_file = tmp.path().join("functions.php");
    std::fs::write(&fn_file, &built.functions_php).unwrap();
    let page_fn = built
        .schema
        .app
        .as_ref()
        .unwrap()
        .files
        .values()
        .find_map(|f| f.component.as_deref())
        .expect("page component");
    let php_script = format!(
        r#"
require {runtime:?};
require {fn_file:?};
$render = fn () => \SpacePressApp\{page_fn}(new \SpacePress\JsObject([]));
$live = new DOMDocument();
$live->loadHTML(\SpacePress\Html::child(\SpacePress\Render\Live::region('counter', $render)), LIBXML_NOERROR);
$liveRoot = $live->getElementsByTagName('section')->item(0);
$html = \SpacePress\Html::child($render());
$doc = new DOMDocument();
$doc->loadHTML('<!doctype html><meta charset="utf-8"><body>' . $html, LIBXML_NOERROR);
$section = $doc->getElementsByTagName('section')->item(0);
$h2 = $doc->getElementsByTagName('h2')->item(0);
$btn = $doc->getElementsByTagName('button')->item(0);
$templates = $doc->getElementsByTagName('template')->length;
echo json_encode([
  'context' => json_decode($section->getAttribute('data-wp-context'), true, 512, JSON_THROW_ON_ERROR),
  'liveContext' => json_decode($liveRoot->getAttribute('data-wp-context'), true, 512, JSON_THROW_ON_ERROR),
  'sectionAria' => $section->getAttribute('aria-label'),
  'sectionBindAria' => $section->hasAttribute('data-wp-bind--aria-label'),
  'h2Text' => $h2->textContent,
  'h2Directive' => $h2->hasAttribute('data-wp-text'),
  'btnText' => $btn->textContent,
  'btnDirective' => $btn->getAttribute('data-wp-text'),
  'templates' => $templates,
  'badge' => $doc->getElementsByTagName('span')->item(0)?->textContent,
  'slot' => $doc->getElementsByTagName('em')->item(0)?->textContent,
]);
"#,
        runtime = runtime.to_str().unwrap(),
        fn_file = fn_file.to_str().unwrap(),
    );
    let output = std::process::Command::new("php")
        .arg("-r")
        .arg(&php_script)
        .output()
        .expect("php must run");
    assert!(
        output.status.success(),
        "php failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
    let observed: serde_json::Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(
        observed["context"],
        serde_json::json!({ "count": 3, "step": 2, "prefix": "Total: " }),
        "only mutable state and props read on the client belong in data-wp-context: {observed}"
    );
    // Live compares contexts when a server-only label changes without any change to the counter.
    assert_eq!(observed["liveContext"]["label"], "Clicks");
    assert_eq!(observed["liveContext"]["count"], 3);
    assert_eq!(observed["sectionAria"], "Clicks");
    assert_eq!(observed["sectionBindAria"], false);
    assert_eq!(observed["h2Text"], "Clicks!");
    assert_eq!(observed["h2Directive"], false);
    assert_eq!(observed["btnText"], "Total: 3");
    assert_eq!(observed["btnDirective"], "state.dynamicSummary");
    assert_eq!(observed["templates"], 0);
    assert_eq!(observed["badge"], "PRO");
    assert_eq!(observed["slot"], "Inner");
    let js_observed = run_store(
        tmp.path(),
        &island.source,
        r#"
const ctx = { count: 3, step: 2, prefix: "Total: " };
const stateKeys = Object.keys(registered.state);
const before = registered.state.dynamicSummary;
registered.actions.inc();
const after = registered.state.dynamicSummary;
console.log(JSON.stringify({ stateKeys, before, after, count: ctx.count }));
"#,
    );
    assert_eq!(js_observed["stateKeys"], serde_json::json!(["dynamicSummary"]));
    assert_eq!(js_observed["before"], "Total: 3");
    assert_eq!(js_observed["after"], "Total: 5");
    assert_eq!(js_observed["count"], 5);
}

// Execute the emitted callbacks with the WordPress Interactivity bindings supplied by the test.
fn run_store(root: &Path, source: &str, scenario: &str) -> serde_json::Value {
    let store_path = root.join("store.mjs");
    let stub = r#"
let registered = null;
const store = (_ns, def) => { registered = def; return def; };
const getContext = () => ctx;
const getElement = () => ({ ref: null });
const getConfig = () => ({});
const withScope = (fn) => fn;
const withSyncEvent = (fn) => fn;
"#;
    let body = source
        .lines()
        .filter(|l| !l.trim_start().starts_with("import "))
        .collect::<Vec<_>>()
        .join("\n");
    let harness = format!("{stub}\n{body}\n{scenario}\n");
    std::fs::write(&store_path, harness).unwrap();
    let js_out = std::process::Command::new("node")
        .arg(&store_path)
        .output()
        .expect("node must run");
    assert!(
        js_out.status.success(),
        "node failed: {}",
        String::from_utf8_lossy(&js_out.stderr)
    );
    serde_json::from_slice(&js_out.stdout).unwrap()
}

/// The loader keeps only a React component's signature, so one outside sp/components/, or exported
/// only as the default, compiles to a function that returns null. That may be on purpose, or never
/// shown, so the build says so and goes on.
#[test]
fn a_react_component_the_server_renders_as_nothing_gets_a_hint() {
    let zebra = |export: &str| {
        format!(
            "\"use client\";\nimport React, {{ useState }} from \"react\";\n{export} function Zebra() {{ const [n, setN] = useState(8); return <button onClick={{() => setN(n + 1)}}>{{n}}</button>; }}\n"
        )
    };
    let page = |import: &str, body: &str| {
        format!("{import}\nexport default function Page() {{ return <main>{body}</main>; }}\n")
    };
    let build = |files: &[(&str, &str)]| {
        let tmp = tempfile::tempdir().unwrap();
        write_config(tmp.path(), "blank");
        for (path, text) in files {
            write(tmp.path(), path, text);
        }
        let program = loader::load(&tmp.path().join("spacepress.config.ts")).unwrap();
        pipeline::build(tmp.path(), &program, || Ok(pipeline::Previous::none()))
            .map(|built| built.hints)
            .map_err(|diags| render_diags(&diags, tmp.path()))
    };
    let (named, default) = (zebra("export"), zebra("export default"));
    let default_page = page("import Zebra from \"../components/Zebra\";", "<Zebra />");

    for (at, files) in [
        (
            "sp/app/api/Zebra.tsx",
            vec![
                ("sp/app/api/Zebra.tsx", named.as_str()),
                (
                    "sp/app/page.tsx",
                    &page("import { Zebra } from \"./api/Zebra\";", "<Zebra />"),
                ),
            ],
        ),
        (
            "sp/components/Zebra.tsx",
            vec![
                ("sp/components/Zebra.tsx", &default),
                ("sp/app/page.tsx", &default_page),
            ],
        ),
        ("sp/app/page.tsx", vec![("sp/app/page.tsx", default.as_str())]),
    ] {
        let hints = build(&files).unwrap_or_else(|err| panic!("{at}: {err}"));
        assert_eq!(hints.len(), 1, "{at}: {hints:?}");
        assert!(
            hints[0].starts_with(&format!("{at}: `Zebra` renders nothing on the server"))
                && hints[0].contains("under sp/components/, export it by name"),
            "{at}: {hints:?}"
        );
    }

    // No hint for one the server renders, or one only a React component's bundle needs, though the
    // file between them compiles for the server too.
    let apple = "import Zebra from \"./Zebra\";\nexport function Apple() { return <div><Zebra /></div>; }\n";
    let stage = |import: &str, child: &str| {
        format!(
            "\"use client\";\nimport React from \"react\";\n{import}\nexport function Stage() {{ return <section>{child}</section>; }}\n"
        )
    };
    let stage_page = page("import { Stage } from \"../components/Stage\";", "<Stage />");
    for files in [
        vec![
            ("sp/components/Zebra.tsx", named.as_str()),
            (
                "sp/app/page.tsx",
                &page("import { Zebra } from \"../components/Zebra\";", "<Zebra />"),
            ),
        ],
        vec![
            ("sp/components/Zebra.tsx", &default),
            ("sp/components/Apple.tsx", apple),
            (
                "sp/components/Stage.tsx",
                &stage("import { Apple } from \"./Apple\";", "<Apple />"),
            ),
            ("sp/app/page.tsx", &stage_page),
        ],
        vec![
            ("sp/components/Zebra.tsx", &default),
            ("sp/components/Apple.tsx", apple),
            (
                "sp/components/Stage.tsx",
                &stage("import Zebra from \"./Zebra\";", "<Zebra />"),
            ),
            ("sp/app/page.tsx", &stage_page),
        ],
    ] {
        assert_eq!(build(&files), Ok(Vec::new()), "{files:?}");
    }

    // Nor where a client component renders it. That gives nothing from a file that sorts after the
    // caller's, however it is exported, so the hint's advice wouldn't help.
    let tab = |import: &str| {
        format!(
            "\"use client\";\nimport {{ useState }} from \"react\";\nimport {import} from \"./Zebra\";\nexport function Tab() {{ const [on, setOn] = useState(false); return <div><i onClick={{() => setOn(!on)}}>x</i><Zebra /></div>; }}\n"
        )
    };
    let tab_page = page("import { Tab } from \"../components/Tab\";", "<Tab />");
    for (import, component) in [("{ Zebra }", &named), ("Zebra", &default)] {
        let files = [
            ("sp/components/Zebra.tsx", component.as_str()),
            ("sp/components/Tab.tsx", &tab(import)),
            ("sp/app/page.tsx", &tab_page),
        ];
        assert_eq!(build(&files), Ok(Vec::new()), "{import}");
    }

    // The same mistake without React was always refused: the help names the folder.
    let refused = build(&[
        ("sp/app/api/Zebra.tsx", &named.replace("React, ", "")),
        (
            "sp/app/page.tsx",
            &page("import { Zebra } from \"./api/Zebra\";", "<Zebra />"),
        ),
    ])
    .unwrap_err();
    assert!(
        refused.contains("`useState` only works in a client component") && refused.contains("under sp/components/"),
        "{refused}"
    );
}

/// A React component is a function too: an ordinary call before its file compiles keeps the
/// function's own signature, with its optional argument, and isn't an island.
#[test]
fn a_client_component_calls_a_react_component_as_a_function() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "calls");
    write(
        root,
        "sp/components/Zebra.tsx",
        "\"use client\";\nimport React from \"react\";\nexport function Zebra(props?: { n1: number }) { if (!props) return null; return <b>{props.n1}</b>; }\n",
    );
    write(
        root,
        "sp/components/Apple.tsx",
        "\"use client\";\nimport { useState } from \"react\";\nimport { Zebra } from \"./Zebra\";\nexport function Apple() { const [n, setN] = useState(7); return <div><button onClick={() => setN(n + 1)}>{n}</button>{Zebra() === null ? \"Idle\" : \"Active\"}</div>; }\n",
    );
    write(
        root,
        "sp/app/page.tsx",
        "import { Apple } from \"../components/Apple\";\nexport default function Page() { return <main><Apple /></main>; }\n",
    );
    let built = compile_ok(root);
    assert_eq!(built.hints, Vec::<String>::new());
    assert!(
        built.functions_php.contains("\\SpacePressApp\\zebra()"),
        "{}",
        built.functions_php
    );
}

/// A refused client component hides no other error in the page that renders it.
#[test]
fn a_page_reports_its_own_error_beside_a_refused_component() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write_config(root, "two-errors");
    write(
        root,
        "sp/components/Zebra.tsx",
        "\"use client\";\nimport React from \"react\";\nexport function Zebra({ cb }: { cb?: () => void }) { return <button onClick={cb}>x</button>; }\n",
    );
    write(
        root,
        "sp/app/page.tsx",
        "import { Zebra } from \"../components/Zebra\";\nexport default function Page() { return <main><Zebra />{missingTitle}</main>; }\n",
    );
    let err = compile_err(root);
    assert!(err.contains("sp/components/Zebra.tsx:3:"), "{err}");
    assert!(err.contains("`missingTitle` isn't defined"), "{err}");
}

/// Next.js links a layout's stylesheets before the page's, and each component's where it is imported. An island's
/// stylesheets come from the browser build, so they are put in once that has run.
#[test]
fn a_routes_stylesheets_keep_import_order_through_islands() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    let config = |more: &str| {
        write(
            root,
            "spacepress.config.ts",
            &format!(
                "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"order\"{more} }});\n"
            ),
        )
    };
    config(", reactApp: \"next\"");
    write(
        root,
        "node_modules/react/package.json",
        r#"{"name":"react","version":"19.0.0"}"#,
    );
    let island = "\"use client\";\nexport const islandRuntime = \"react\";\nexport function Note() { return <p />; }\n";
    for (file, text) in [
        ("sp/components/Note.tsx", island),
        ("sp/app/site.css", ".site { color: red }"),
        ("sp/app/page.css", ".page { color: red }"),
        ("sp/components/late.module.css", ".late { color: red }"),
        (
            "sp/components/Late.tsx",
            "import s from \"./late.module.css\";\nexport function Late() { return <i className={s.late} />; }\n",
        ),
        (
            "sp/app/layout.tsx",
            "import type { ReactNode } from \"spacepress/app\";\nimport \"./site.css\";\nexport default function Layout({ children }: { children: ReactNode }) { return <main>{children}</main>; }\n",
        ),
        (
            "sp/app/page.tsx",
            "import { Note } from \"../components/Note\";\nimport { Late } from \"../components/Late\";\nimport \"./page.css\";\nexport default function Page() { return <div><Note /><Late /></div>; }\n",
        ),
        (
            "sp/app/other/page.tsx",
            "export default function Other() { return <p />; }\n",
        ),
    ] {
        write(root, file, text);
    }
    let mut built = compile_ok(root);
    let island = built.schema.react_islands.get_mut("order/Note").expect("the island");
    island.source = "sp/components/Note.tsx".into();
    island.styles = vec!["/spacepress-islands/assets/note-1.css".into(), "late-shared.css".into()];
    let app = built.schema.app.as_ref().unwrap();
    let linked = |pattern: &str| -> Vec<String> {
        let route = app.routes.iter().find(|route| route.pattern == pattern).unwrap();
        let names = built.schema.linked_styles(&route.styles);
        names
            .iter()
            .map(|name| {
                name.rsplit('/')
                    .next()
                    .unwrap()
                    .split(['-', '.'])
                    .next()
                    .unwrap()
                    .to_string()
            })
            .collect()
    };
    assert_eq!(linked("/"), ["site", "note", "late", "late", "page"]);
    assert_eq!(linked("/other"), ["site"]);
    let php = spacepress::schema_php::render(&built.schema);
    assert!(!php.contains("island:"), "{php}");
    // A project written by hand links what its pages import, as before imports existed.
    config("");
    let built = compile_ok(root);
    let route = &built.schema.app.as_ref().unwrap().routes;
    let page = route.iter().find(|route| route.pattern == "/").unwrap();
    assert!(
        page.styles.iter().all(|style| !style.starts_with("island:")),
        "{:?}",
        page.styles
    );
}
