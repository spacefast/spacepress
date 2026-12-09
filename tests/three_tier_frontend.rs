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

fn render_diags(ds: &[diag::Diag], root: &Path) -> String {
    ds.iter().map(|d| diag::render(d, root)).collect::<Vec<_>>().join("\n")
}

fn compile_ok(root: &Path) -> pipeline::Built {
    let entry = root.join("spacepress.config.ts");
    let program = loader::load(&entry).unwrap_or_else(|d| panic!("load failed:\n{}", diag::render(&d, root)));
    pipeline::build(root, &program, || Ok(pipeline::Previous::none()), |_| None)
        .unwrap_or_else(|ds| panic!("build failed:\n{}", render_diags(&ds, root)))
}

fn compile_err(root: &Path) -> String {
    let entry = root.join("spacepress.config.ts");
    match loader::load_all(&entry) {
        Err(ds) => render_diags(&ds, root),
        Ok(program) => match pipeline::build(root, &program, || Ok(pipeline::Previous::none()), |_| None) {
            Err(ds) => render_diags(&ds, root),
            Ok(_) => panic!("expected build failure for {}", root.display()),
        },
    }
}

#[test]
fn conditional_reactive_template_uses_context_sp_shown() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"shown-fix\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"effect-deps\" });\n",
    );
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
    setRuns(count + other);
    return () => {
      console.log("cleanup", count);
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

    // Store JS checks shallow Object.is equality against [context.count] and tracks cleanup.
    assert!(
        island.source.contains("Object.is(v, prev.deps[i])"),
        "store should compare deps with Object.is:\n{}",
        island.source
    );
    assert!(
        island.source.contains("const __spNext = [context.count];"),
        "store should capture dependency array [context.count]:\n{}",
        island.source
    );
    assert!(
        island.source.contains("__spCleanup()"),
        "store should emit __spCleanup for unmount cleanup:\n{}",
        island.source
    );
}

#[test]
fn use_effect_rejects_non_array_dependencies() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bad-deps\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"interactive-app\" });\n",
    );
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
    write(
        tmp2.path(),
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bad-interactive\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"ui-demo\" });\n",
    );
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

#[test]
fn tier3_react_island_routes_hooks_npm_children_slots_and_gutenberg_blocks() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"tier3-demo\" });\n",
    );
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

#[test]
fn tier3_react_island_still_refuses_server_only_imports() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"boundary\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"ssr-int\" });\n",
    );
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
    write(
        bad.path(),
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bad-loading\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"async-effect\" });\n",
    );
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
    write(
        bad.path(),
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bad-props\" });\n",
    );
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
        let entry = root.join("spacepress.config.ts");
        let program = loader::load(&entry).unwrap_or_else(|d| panic!("{}", diag::render(&d, root)));
        let built = pipeline::build(root, &program, || Ok(pipeline::Previous::none()), |_| None)
            .unwrap_or_else(|ds| panic!("{}", render_diags(&ds, root)));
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"checklist-repro\" });\n",
    );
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

    let built = compile_ok(root);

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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"item-refuse\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"template-safety\" });\n",
    );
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
    write(
        root,
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"prop-derived\" });\n",
    );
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
