//! `defineConfig({ theme })` end to end: `spacepress build` writes the generated theme.json, the runtime
//! and host token sheets, the Tailwind tokens and the manifest's `theme`, and a config without `theme`
//! builds as it did before.
use std::path::Path;
use std::process::Command;

fn build(project: &Path, config: &str) -> std::process::Output {
    std::fs::write(project.join("spacepress.config.ts"), config).unwrap();
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
        .arg("build")
        .arg(project)
        .output()
        .unwrap()
}

fn read(path: impl AsRef<Path>) -> String {
    std::fs::read_to_string(path.as_ref()).unwrap_or_else(|e| panic!("{}: {e}", path.as_ref().display()))
}

#[test]
fn the_theme_config_compiles_into_every_output() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    std::fs::create_dir_all(project.join("sp")).unwrap();
    // The project's own file still applies, over the generated one.
    std::fs::write(
        project.join("sp/theme.json"),
        r##"{"version":3,"settings":{"color":{"palette":[{"slug":"brand","color":"#123456","name":"Brand"}]}}}"##,
    )
    .unwrap();
    let out = build(
        project,
        r##"import { defineConfig } from "spacepress";
const fonts = { sans: "Inter, sans-serif" };
export default defineConfig({ name: "themed", admin: false, theme: { preset: "indigo", radius: "lg", dark: "auto", fonts } });
"##,
    );
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let app = project.join("sp/dist/wp-content/plugins/spacepress-app-themed");
    let layer: serde_json::Value = serde_json::from_str(&read(app.join("sp/app/theme-preset.json"))).unwrap();
    let palette = layer["settings"]["color"]["palette"].as_array().unwrap();
    assert!(
        palette
            .iter()
            .any(|c| c["slug"] == "primary" && c["color"] == "#4f46e5"),
        "{layer}"
    );
    assert_eq!(palette.last().unwrap()["slug"], "brand", "{layer}");
    assert_eq!(
        layer["settings"]["typography"]["fontFamilies"][0]["fontFamily"],
        "Inter, sans-serif"
    );
    // The project's file ships unchanged, for `spacepress styles pull`.
    let shipped: serde_json::Value = serde_json::from_str(&read(app.join("sp/app/theme.json"))).unwrap();
    assert_eq!(shipped["settings"]["color"]["palette"].as_array().unwrap().len(), 1);
    let runtime = read(app.join("sp/app/theme.css"));
    assert!(
        runtime.contains("--primary:var(--wp--preset--color--primary);"),
        "{runtime}"
    );
    assert!(runtime.contains("--radius:0.75rem;"), "{runtime}");
    assert!(runtime.contains("@media (prefers-color-scheme: dark)"), "{runtime}");
    let host = read(project.join("sp/_generated/theme-tokens.css"));
    assert_eq!(host, read(app.join("sp/app/theme-tokens.css")));
    assert!(
        host.contains("  --primary: #4f46e5;\n") && !host.contains("--wp--"),
        "{host}"
    );
    let tailwind = read(project.join("sp/_generated/theme.css"));
    assert!(
        tailwind.contains("  --color-primary: var(--wp--preset--color--primary);\n"),
        "{tailwind}"
    );
    assert!(
        tailwind.contains("  --color-brand: var(--wp--preset--color--brand);\n"),
        "{tailwind}"
    );
    assert!(
        tailwind.contains("  --radius-lg: var(--wp--preset--border-radius--lg);\n"),
        "{tailwind}"
    );
    let manifest: serde_json::Value =
        serde_json::from_str(&read(project.join("sp/dist/wp-content/spacepress-manifest.json"))).unwrap();
    assert_eq!(manifest["theme"]["preset"], "indigo");
    assert_eq!(manifest["theme"]["dark"], "auto");
    assert_eq!(manifest["theme"]["colors"]["light"]["primary"], "#4f46e5");
    assert_eq!(
        manifest["theme"]["css"],
        "spacepress-app-themed/sp/app/theme-tokens.css"
    );

    // Without `theme`: no generated layer, no host sheet, no manifest key; the project's file alone.
    let out = build(
        project,
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "themed", admin: false });
"#,
    );
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    for gone in [
        "sp/app/theme-preset.json",
        "sp/app/theme.css",
        "sp/app/theme-tokens.css",
    ] {
        assert!(!app.join(gone).exists(), "{gone}");
    }
    assert!(!project.join("sp/_generated/theme-tokens.css").exists());
    assert!(app.join("sp/app/theme.json").exists());
    let manifest: serde_json::Value =
        serde_json::from_str(&read(project.join("sp/dist/wp-content/spacepress-manifest.json"))).unwrap();
    assert!(manifest.get("theme").is_none(), "{manifest}");
    let tailwind = read(project.join("sp/_generated/theme.css"));
    assert!(
        !tailwind.contains("--color-primary:") && tailwind.contains("--color-brand:"),
        "{tailwind}"
    );
}

#[test]
fn a_theme_mistake_fails_the_build_at_the_theme_key() {
    let project = tempfile::tempdir().unwrap();
    let out = build(
        project.path(),
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "themed", theme: { preset: "purple" } });
"#,
    );
    assert!(!out.status.success());
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(stderr.contains("theme.preset is one of"), "{stderr}");
    assert!(stderr.contains("spacepress.config.ts:2:"), "{stderr}");
}
