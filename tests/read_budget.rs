#![cfg(feature = "cli")]
use std::path::{Path, PathBuf};
use std::process::Command;

fn spacepress() -> Command {
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
}

fn root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
}

fn copy(from: &Path, to: &Path) {
    std::fs::create_dir_all(to).unwrap();
    for entry in std::fs::read_dir(from).unwrap() {
        let entry = entry.unwrap();
        let name = entry.file_name();
        if matches!(
            name.to_str(),
            Some(".sp" | ".build" | ".showcase" | ".wp-plugins.build.lock" | "node_modules" | "dist")
        ) {
            continue;
        }
        let target = to.join(&name);
        if entry.file_type().unwrap().is_dir() {
            copy(&entry.path(), &target);
        } else {
            std::fs::copy(entry.path(), target).unwrap();
        }
    }
}

fn run(command: &mut Command) -> Vec<u8> {
    let out = command.output().unwrap();
    assert!(
        out.status.success(),
        "{command:?}\n{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    out.stdout
}

fn build(work: &Path, source: &str, seeded: bool) -> (PathBuf, Option<PathBuf>) {
    let project = work.join("project");
    if source == "shop" {
        std::fs::create_dir_all(&project).unwrap();
        std::fs::write(
            project.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"shop\" });\n",
        )
        .unwrap();
        run(spacepress().arg("add").arg("shop").arg(&project));
    } else {
        copy(&root().join(source), &project);
    }
    if source == "www" {
        copy(
            &root().join("packages/docs"),
            &project.join("node_modules/@spacepress/docs"),
        );
        copy(&root().join("scripts/release"), &work.join("scripts/release"));
        std::fs::copy(root().join("Cargo.toml"), work.join("Cargo.toml")).unwrap();
        for package in ["packages/cli", "packages/create-spacepress"] {
            std::fs::create_dir_all(work.join(package)).unwrap();
            std::fs::copy(
                root().join(package).join("package.json"),
                work.join(package).join("package.json"),
            )
            .unwrap();
        }
        run(Command::new("node").arg(project.join("scripts/sources.mjs")));
        run(Command::new("node")
            .args(["--input-type=module", "-e"])
            .arg("import { generateAiAssets } from './scripts/generate-ai-assets.mjs'; generateAiAssets();")
            .current_dir(&project));
    }
    run(spacepress().arg("build").arg(&project).arg("--quiet"));
    let seed = seeded.then(|| {
        let (sources, compiled) = (work.join("sources"), work.join("compiled"));
        run(spacepress().arg("sources").arg(&project).arg("--out").arg(&sources));
        run(spacepress()
            .arg("compile-sources")
            .arg(&sources)
            .arg(&compiled)
            .arg(&project));
        compiled.join("seed")
    });
    (project.join("sp/dist/wp-content"), seed)
}

fn measure(app: &str, content: &Path, seed: Option<&Path>) -> serde_json::Value {
    let mut php = Command::new("php");
    php.args(["-d", "memory_limit=1G"])
        .arg(root().join("tests/php/read_budget.php"))
        .arg(app)
        .arg(content)
        .env("SP_WP_THEMES", "1");
    if let Some(seed) = seed {
        php.arg(seed);
    }
    let out = run(&mut php);
    let report = serde_json::from_slice(&out).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out)));
    if std::env::var_os("SP_READ_BUDGET_REPORT").is_some() {
        println!("{app} {report}");
    }
    report
}

type Budget = (&'static str, u64, u64, u64);

fn hold(app: &str, report: &serde_json::Value, budgets: &[Budget]) {
    let mut over = Vec::new();
    for (route, sql, cold, trips) in budgets {
        let seen = &report[*route];
        assert!(seen.is_object(), "{app}: no measurement for {route}: {report:#}");
        for (what, max) in [("max_sql", sql), ("max_cold", cold), ("max_trips", trips)] {
            let got = seen[what].as_u64().unwrap();
            if got > *max {
                over.push(format!("{app} {route} {what}: {got}, budget {max}"));
            }
        }
    }
    assert!(
        over.is_empty(),
        "over budget (statements = $wpdb->num_queries + Connection::run):\n{}\n{report:#}",
        over.join("\n")
    );
}

fn same_for_everyone(app: &str, report: &serde_json::Value, route: &str) {
    assert_eq!(
        report[format!("{route}/anonymous")]["body"],
        report[format!("{route}/signed-in")]["body"],
        "{app} {route}: {report:#}"
    );
}

#[test]
fn drive_store_reads_stay_within_budget() {
    let work = tempfile::tempdir().unwrap();
    let (content, _) = build(work.path(), "examples/drive-store", false);
    let report = measure("drive-store", &content, None);
    hold(
        "drive-store",
        &report,
        &[
            ("catalog/anonymous", 5, 68, 83),
            ("catalog/signed-in", 7, 73, 90),
            ("product/anonymous", 8, 66, 67),
            ("product/signed-in", 10, 72, 75),
            ("api-list/anonymous", 9, 71, 73),
            ("api-list/signed-in", 9, 73, 76),
        ],
    );
    assert_eq!(report["api-list/anonymous"]["rows"], 4, "{report:#}");
    same_for_everyone("drive-store", &report, "api-list");
}

#[test]
fn website_reads_stay_within_budget() {
    let work = tempfile::tempdir().unwrap();
    let (content, seed) = build(work.path(), "www", true);
    let report = measure("www", &content, seed.as_deref());
    hold(
        "www",
        &report,
        &[
            ("doc/anonymous", 2, 29, 32),
            ("doc/signed-in", 2, 30, 36),
            ("route-handler/anonymous", 1, 15, 18),
            ("route-handler/signed-in", 1, 17, 21),
            ("api-list/anonymous", 6, 34, 31),
            ("api-list/signed-in", 6, 37, 34),
        ],
    );
    assert_eq!(report["api-list/anonymous"]["rows"], 24, "{report:#}");
    same_for_everyone("www", &report, "api-list");
    same_for_everyone("www", &report, "route-handler");
}

#[test]
fn shop_reads_stay_within_budget() {
    let work = tempfile::tempdir().unwrap();
    let (content, _) = build(work.path(), "shop", false);
    let report = measure("shop", &content, None);
    hold(
        "shop",
        &report,
        &[
            ("catalog/anonymous", 9, 74, 74),
            ("catalog/signed-in", 11, 79, 79),
            ("product/anonymous", 7, 63, 64),
            ("product/signed-in", 9, 66, 69),
        ],
    );
    let report = measure("shop-24", &content, None);
    hold(
        "shop (24 products)",
        &report,
        &[
            ("catalog/anonymous", 9, 100, 171),
            ("catalog/signed-in", 11, 105, 176),
            ("product/anonymous", 7, 63, 64),
            ("product/signed-in", 9, 66, 69),
        ],
    );
}
