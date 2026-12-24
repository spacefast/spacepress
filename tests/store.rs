#![cfg(feature = "host")]
use std::{fs, path::Path};

mod common;

/// Capture pantry with its `consume` message changed to `label`.
fn capture(work: &Path, label: &str) -> std::path::PathBuf {
    capture_with(work, label, |text| {
        text.replace("left` };", &format!("left ({label})` }};"))
    })
}

/// Capture pantry with `edit` applied to its config.
fn capture_with(work: &Path, label: &str, edit: impl Fn(&str) -> String) -> std::path::PathBuf {
    // The app name comes from the directory name: both builds are of one app, `pantry`.
    let project = work.join(label).join("pantry");
    common::copy_tree(Path::new("examples/pantry"), &project, &[".sp", "node_modules"]);
    let config = project.join("spacepress.config.ts");
    let text = fs::read_to_string(&config).unwrap();
    let changed = edit(&text);
    assert_ne!(text, changed, "the fixture edit applies");
    fs::write(&config, changed).unwrap();
    let sources = work.join(format!("sources-{label}"));
    spacepress::host::sources(&project, &sources).unwrap();
    sources
}

/// `php -r <code>` with the build loader of `built`, the store `root` and the build id as arguments.
fn loader_php(root: &Path, built: &spacepress::store::StoredBuild, code: &str) -> std::process::Output {
    std::process::Command::new("php")
        .args(["-r", code])
        .arg(
            root.join("runtime")
                .join(&built.runtime_revision)
                .join("spacepress-loader.php"),
        )
        .arg(root)
        .arg(&built.build_id)
        .output()
        .unwrap()
}

fn entries(dir: &Path) -> Vec<String> {
    let mut names: Vec<_> = fs::read_dir(dir)
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    names
}

#[test]
fn rebuilding_a_page_with_images_keeps_its_public_asset_urls() {
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("gallery");
    let app = project.join("sp/app");
    fs::create_dir_all(&app).unwrap();
    fs::write(
        project.join("spacepress.config.ts"),
        r#"import { defineConfig } from "spacepress"; export default defineConfig({ name: "gallery" });"#,
    )
    .unwrap();
    let mut imports = String::new();
    let mut images = String::new();
    for i in 1..=8 {
        fs::write(
            app.join(format!("icon{i}.svg")),
            format!(r#"<svg viewBox="0 0 {i} {i}">{}</svg>"#, " ".repeat(600)),
        )
        .unwrap();
        imports.push_str(&format!("import icon{i} from './icon{i}.svg';\n"));
        images.push_str(&format!("<img src={{icon{i}}} alt='' />"));
    }
    fs::write(
        app.join("page.tsx"),
        format!("{imports}export default function Page() {{ return <main>{images}</main>; }}"),
    )
    .unwrap();

    fs::create_dir(project.join("public")).unwrap();
    fs::write(project.join("public/settings.json"), "{}").unwrap();
    fs::write(project.join("public/disabled.php.js"), "private").unwrap();
    let sources = work.path().join("sources");
    let store = work.path().join("store");
    spacepress::host::sources(&project, &sources).unwrap();
    let first = spacepress::host::compile_to_store(&sources, &store, &sources, None).unwrap();
    let rebuilt = spacepress::host::compile_to_store(&sources, &store, &sources, Some(&first.build_id)).unwrap();
    assert_eq!(first.app_hash, rebuilt.app_hash);
    let app = store.join("app").join(&first.app_hash);
    let revision = &first.runtime_revision;
    let inventory: spacepress::host::BrowserAssets =
        serde_json::from_slice(&fs::read(app.join("browser-assets.json")).unwrap()).unwrap();
    assert_eq!(inventory.format, "spacepress.browser-assets.v1");
    assert_eq!(inventory.runtime, *revision);
    assert_eq!(inventory.mounts["runtime"], "r-{runtime}");
    assert_eq!(
        inventory.mounts["app/plugins/spacepress-app-gallery/sp/app/assets"],
        "{app}/assets"
    );
    assert!(inventory.files.windows(2).all(|pair| pair[0].path < pair[1].path));
    let runtime = store.join("runtime").join(revision);
    let mut images = 0;
    for file in &inventory.files {
        let (tree, relative) = file.path.split_once('/').unwrap();
        let base = match tree {
            "app" => &app,
            "runtime" => &runtime,
            _ => panic!("unexpected tree {tree}"),
        };
        let bytes = fs::read(base.join(relative)).unwrap();
        assert_eq!(file.sha256, spacepress::wp_plugins::digest(&bytes));
        assert!(file.immutable);
        assert!(!relative.ends_with(".php") && !relative.contains("disabled.php") && !relative.contains(".htaccess"));
        if let Some(name) = relative.strip_prefix("plugins/spacepress-app-gallery/sp/app/assets/") {
            if let Some(identity) = name.strip_suffix(".svg.gz") {
                assert_eq!(file.alias, format!("assets/{identity}.svg.gz"));
                assert_eq!(file.mime, "application/gzip");
                continue;
            }
            assert_eq!(file.mime, "image/svg+xml");
            assert_eq!(file.alias, format!("assets/{name}"));
            images += 1;
        }
    }
    assert_eq!(images, 8);
    // The development bar links to these scripts, so a host has to serve them.
    for script in ["routes.js", "dev-bar.js", "prepare-editor.js", "classic-screen.js"] {
        let path = format!("runtime/spacepress-admin/{script}");
        assert_eq!(
            inventory.files.iter().any(|file| file.path == path),
            runtime.join("spacepress-admin").join(script).is_file(),
            "{path}"
        );
    }
    #[cfg(feature = "cli")]
    assert_eq!(
        inventory
            .files
            .iter()
            .filter(|file| file.alias.ends_with(".svg.gz"))
            .count(),
        images
    );
    let alias = |path: &str| {
        inventory
            .files
            .iter()
            .find(|file| file.path == path)
            .unwrap()
            .alias
            .as_str()
    };
    assert_eq!(
        alias("app/plugins/spacepress-app-gallery/public/settings.json"),
        "{app}/public/settings.json"
    );
    assert_eq!(
        alias("runtime/spacepress-runtime/sp/Render/client/router.js"),
        "r-{runtime}/spacepress-runtime/sp/Render/client/router.js"
    );

    // A cached mount table and a loader mounting a retained build agree without reading the full inventory.
    let output = loader_php(
        &store,
        &first,
        r#"
define('ABSPATH', '/');
require $argv[1];
$manifest = SpacePress\Loader\Store::manifestFast($argv[2], $argv[3], $mounts);
$paths = SpacePress\Loader\Loader::asset_paths($manifest, $mounts);
$old = SpacePress\Loader\Loader::asset_paths($manifest);
echo json_encode([$mounts, $paths == $old]);
"#,
    );
    assert!(output.status.success(), "{}", String::from_utf8_lossy(&output.stderr));
    assert_eq!(
        serde_json::from_slice::<serde_json::Value>(&output.stdout).unwrap(),
        serde_json::json!([inventory.mounts, true])
    );
}

#[test]
fn two_builds_share_one_runtime_tree_and_collect_only_unreferenced_trees() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let one = capture(work.path(), "one");
    let two = capture(work.path(), "two");

    let first = spacepress::host::compile_to_store(&one, &root, &one, None).unwrap();
    let runtime = root.join("runtime").join(&first.runtime_revision);
    assert!(runtime.join("spacepress-runtime/spacepress-runtime.php").is_file());
    assert!(runtime.join("spacepress-identity/spacepress-identity.php").is_file());
    assert!(runtime.join("spacepress-loader.php").is_file());
    let app = root.join("app").join(&first.app_hash);
    assert!(app.join("plugins/spacepress-app-pantry/sp/app/functions.php").is_file());
    assert!(
        !app.join("plugins/spacepress-runtime").exists(),
        "the app tree holds no runtime copy"
    );
    assert_eq!(first.manifest.runtime, first.runtime_revision);
    assert_eq!(first.manifest.app, first.app_hash);
    assert!(app.join("snapshot.json").is_file());

    // The runtime tree is written once: its bytes keep their inode, so opcache paths stay valid.
    let marker = fs::metadata(runtime.join("spacepress-runtime/spacepress-runtime.php")).unwrap();
    let second = spacepress::host::compile_to_store(&two, &root, &two, Some(&first.build_id)).unwrap();
    assert_eq!(second.runtime_revision, first.runtime_revision);
    assert_ne!(second.app_hash, first.app_hash);
    assert_ne!(second.build_id, first.build_id);
    assert_eq!(entries(&root.join("runtime")), vec![first.runtime_revision.clone()]);
    assert_eq!(entries(&root.join("app")).len(), 2);
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        let after = fs::metadata(runtime.join("spacepress-runtime/spacepress-runtime.php")).unwrap();
        assert_eq!(after.ino(), marker.ino());
    }

    // Each build's action code is its own.
    let functions = |hash: &str| {
        fs::read_to_string(
            root.join("app")
                .join(hash)
                .join("plugins/spacepress-app-pantry/sp/app/functions.php"),
        )
        .unwrap()
    };
    assert!(functions(&first.app_hash).contains("(one)"));
    assert!(functions(&second.app_hash).contains("(two)"));

    // Same sources, same baseline: the same build, nothing new written.
    let again = spacepress::host::compile_to_store(&two, &root, &two, Some(&first.build_id)).unwrap();
    assert_eq!(again.build_id, second.build_id);
    assert_eq!(entries(&root.join("app")).len(), 2);
    assert_eq!(entries(&root.join(".tmp")), Vec::<String>::new());

    // A dry run reports and removes nothing.
    let doomed = spacepress::host::store_gc(&root, &[&second.build_id], true).unwrap();
    assert_eq!(
        doomed,
        vec![
            root.join("build").join(format!("{}.json", first.build_id)),
            root.join("build").join(format!("{}.php", first.build_id)),
            root.join("app").join(&first.app_hash),
        ]
    );
    assert!(app.is_dir());
    let removed = spacepress::host::store_gc(&root, &[&second.build_id], false).unwrap();
    assert_eq!(removed, doomed);
    assert!(!app.exists());
    assert!(
        runtime.is_dir(),
        "the shared runtime stays while a kept build references it"
    );
    assert_eq!(
        entries(&root.join("build")),
        vec![format!("{}.json", second.build_id), format!("{}.php", second.build_id),]
    );

    // An unknown or tampered kept build fails instead of collecting around it.
    assert!(spacepress::host::store_gc(&root, &["0".repeat(64).as_str()], true).is_err());
    let manifest = root.join("build").join(format!("{}.json", second.build_id));
    let mut bytes = fs::read(&manifest).unwrap();
    bytes.push(b'\n');
    fs::write(&manifest, bytes).unwrap();
    assert!(spacepress::host::store_gc(&root, &[&second.build_id], true).is_err());
}

#[test]
fn a_failed_compile_leaves_the_store_unchanged() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let sources = capture(work.path(), "bad");
    fs::write(sources.join("manifest.json"), "{}").unwrap();
    assert!(spacepress::host::compile_to_store(&sources, &root, &sources, None).is_err());
    for dir in ["runtime", "app", "build", ".tmp"] {
        assert_eq!(entries(&root.join(dir)), Vec::<String>::new(), "{dir}");
    }
}

/// Sealed mode (docs/sealed.md): a sealed app's build manifest lists the plugin directory slugs a
/// host lets load, so the host can enforce them before any plugin loads; an unsealed one has none.
#[test]
fn a_sealed_build_lists_the_plugins_a_host_lets_load() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let plain = capture(work.path(), "plain");
    let built = spacepress::host::compile_to_store(&plain, &root, &plain, None).unwrap();
    assert_eq!(built.manifest.sealed, None);
    let manifest = fs::read_to_string(root.join("build").join(format!("{}.json", built.build_id))).unwrap();
    assert!(
        !manifest.contains("sealed"),
        "an unsealed build's manifest has no sealed key"
    );
    // Nor does the hosted manifest inside the app tree, so an unsealed app hashes as it did before.
    let hosted = fs::read_to_string(root.join("app").join(&built.app_hash).join("manifest.json")).unwrap();
    assert!(!hosted.contains("\"sealed\""), "{hosted}");

    let sources = capture_with(work.path(), "sealed", |text| {
        text.replacen("defineConfig({", "defineConfig({\n  sealed: true,", 1)
    });
    let built = spacepress::host::compile_to_store(&sources, &root, &sources, None).unwrap();
    let listed = built.manifest.sealed.clone().expect("a sealed build lists its plugins");
    // Exactly the plugins this host mounts for this app, plus the SpacePress plugin and SpacePress's admin
    // (always listed): no
    // identity (no users kind), no pages, no Polylang (no locales).
    assert_eq!(
        listed,
        [
            "action-scheduler",
            "mcp-adapter",
            "secure-custom-fields",
            "spacepress",
            "spacepress-admin",
            "spacepress-app-pantry",
            "spacepress-runtime",
            "two-factor"
        ]
    );
    let manifest: serde_json::Value =
        serde_json::from_slice(&fs::read(root.join("build").join(format!("{}.json", built.build_id))).unwrap())
            .unwrap();
    assert_eq!(manifest["sealed"], serde_json::json!(listed));
    // The hosted manifest in the app tree carries the same list.
    let hosted: serde_json::Value =
        serde_json::from_slice(&fs::read(root.join("app").join(&built.app_hash).join("manifest.json")).unwrap())
            .unwrap();
    assert_eq!(hosted["sealed"], serde_json::json!(listed));
    // The build loader accepts this manifest and a host reads the list from it; a manifest whose
    // list isn't plugin directory names is refused, like any other malformed manifest.
    let php = |code: &str| String::from_utf8_lossy(&loader_php(&root, &built, code).stdout).into_owned();
    let read = php(
        "define('ABSPATH', '/'); require $argv[1]; echo json_encode(SpacePress\\Loader\\Loader::sealed($argv[2], $argv[3]));",
    );
    assert_eq!(
        serde_json::from_str::<serde_json::Value>(&read).unwrap(),
        serde_json::json!(listed)
    );
    let kept = php(
        "define('ABSPATH', '/'); require $argv[1]; $l = SpacePress\\Loader\\Loader::sealed($argv[2], $argv[3]);
         echo json_encode([SpacePress\\Loader\\Loader::allowedPlugins(['akismet/akismet.php', 'two-factor/two-factor.php', 'two-factor.php', 'two-factor/x/y.php', 'two-factor/../akismet/akismet.php', 7], $l),
            SpacePress\\Loader\\Loader::keepUnlisted(['two-factor/two-factor.php'], ['akismet/akismet.php', 'two-factor/two-factor.php', 'spacepress-runtime/spacepress-runtime.php'], $l)]);",
    );
    assert_eq!(
        serde_json::from_str::<serde_json::Value>(&kept).unwrap(),
        serde_json::json!([
            ["two-factor/two-factor.php"],
            ["akismet/akismet.php", "two-factor/two-factor.php"]
        ])
    );
    // A plugin a sealed site never runs doesn't load even when the list a host holds names it.
    let denied = php(
        "define('ABSPATH', '/'); require $argv[1];
         echo json_encode(SpacePress\\Loader\\Loader::allowedPlugins(['vip-block-data-api/vip-block-data-api.php', 'vip-decoupled-bundle/vip-decoupled.php', 'two-factor/two-factor.php'], ['vip-block-data-api', 'vip-decoupled-bundle', 'two-factor']));",
    );
    assert_eq!(
        serde_json::from_str::<serde_json::Value>(&denied).unwrap(),
        serde_json::json!(["two-factor/two-factor.php"])
    );
}

/// Each build keeps `baseline/<id>/` beside its app tree: the snapshot, the migrations and
/// `storage.json`, with each file's hash, so a lost app tree can be rebuilt. The manifest names the
/// baseline it was compiled against, its storage description, its jobs and its WordPress floor.
#[test]
fn every_build_keeps_a_baseline_and_describes_its_storage() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let one = capture(work.path(), "one");
    let two = capture(work.path(), "two");
    let first = spacepress::host::compile_to_store(&one, &root, &one, None).unwrap();
    let second = spacepress::host::compile_to_store(&two, &root, &two, Some(&first.build_id)).unwrap();
    assert_eq!(first.manifest.baseline, None);
    assert_eq!(second.manifest.baseline.as_deref(), Some(first.build_id.as_str()));
    assert_eq!(first.manifest.jobs, ["notifyLowStock", "weeklyList"]);
    assert_eq!(
        first.manifest.wordpress.as_deref(),
        Some(spacepress::platform::WORDPRESS)
    );

    for built in [&first, &second] {
        let baseline = root.join("baseline").join(&built.build_id);
        let app = root.join("app").join(&built.app_hash);
        let hashes: serde_json::Map<String, serde_json::Value> =
            serde_json::from_slice(&fs::read(baseline.join("hashes.json")).unwrap()).unwrap();
        let keys: Vec<String> = hashes.keys().cloned().collect();
        assert_eq!(keys.len(), 4, "{keys:?}");
        assert!(
            keys[0].starts_with("migrations/") && keys[0].ends_with("_init/migration.sql"),
            "{keys:?}"
        );
        assert!(
            keys[1].starts_with("migrations/") && keys[1].ends_with("_init/ops.json"),
            "{keys:?}"
        );
        assert_eq!(&keys[2..], ["snapshot.json", "storage.json"]);
        for (rel, hash) in &hashes {
            let bytes = fs::read(baseline.join(rel)).unwrap();
            assert_eq!(bytes, fs::read(app.join(rel)).unwrap(), "{rel} is the app tree's");
            let digest = spacepress::wp_plugins::digest(&bytes);
            assert_eq!(hash.as_str(), Some(digest.as_str()), "{rel}");
        }
        assert_eq!(
            built.manifest.storage.as_deref(),
            Some(format!("app/{}/storage.json", built.app_hash).as_str())
        );
    }
    // Only action code differs: both builds store the same things the same way.
    let storage = |built: &spacepress::store::StoredBuild| {
        fs::read(root.join("app").join(&built.app_hash).join("storage.json")).unwrap()
    };
    assert_eq!(storage(&first), storage(&second));

    let described: serde_json::Value = serde_json::from_slice(&storage(&first)).unwrap();
    assert_eq!(described["format"], "spacepress.storage.v1");
    let items = &described["kinds"]["items"];
    assert_eq!(items["in"], "table");
    assert_eq!(items["table"], "sp_items");
    assert_eq!(
        items["fields"]["slug"],
        serde_json::json!({ "at": { "column": "slug", "table": "sp_items" }, "max": 191.0, "required": true, "type": "text", "unique": true })
    );
    assert_eq!(items["fields"]["opened"]["default"], false);
    assert_eq!(
        items["indexes"],
        serde_json::json!([{ "columns": ["id"], "name": "PRIMARY", "unique": true }, { "columns": ["slug", "_live"], "name": "slug_unique", "unique": true }, { "columns": ["deletedAt"], "name": "deletedAt_idx", "unique": false }, { "columns": ["locationId"], "name": "sp_items_locationId_fk", "unique": false }])
    );
    assert_eq!(
        described["kinds"]["locations"]["fields"]["kind"]["choices"],
        serde_json::json!(["fridge", "freezer", "pantry"])
    );
    // Storage only: no access rules, actions, jobs or hooks.
    let stored = String::from_utf8(storage(&first)).unwrap();
    for key in ["access", "actions", "jobs", "hooks", "ui"] {
        assert!(!stored.contains(&format!("\"{key}\"")), "{key}");
    }

    // Written once: compiling the same thing again leaves the baseline as it was.
    let marker = fs::metadata(root.join("baseline").join(&second.build_id).join("hashes.json")).unwrap();
    let again = spacepress::host::compile_to_store(&two, &root, &two, Some(&first.build_id)).unwrap();
    assert_eq!(again.build_id, second.build_id);
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        let after = fs::metadata(root.join("baseline").join(&second.build_id).join("hashes.json")).unwrap();
        assert_eq!(after.ino(), marker.ino());
    }
}

/// A manifest with the deployment fields loads in the build loader, whose `Store::manifest` checks
/// named keys only (unchanged since before these fields), and a manifest from before them still
/// reads here: they are optional.
#[test]
fn manifests_with_and_without_the_deployment_fields_load() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let one = capture(work.path(), "one");
    let built = spacepress::host::compile_to_store(&one, &root, &one, None).unwrap();
    let out = loader_php(
        &root,
        &built,
        "define('ABSPATH', '/'); require $argv[1]; echo json_encode(SpacePress\\Loader\\Store::manifest($argv[2], $argv[3])['jobs'] ?? null);",
    );
    assert_eq!(
        String::from_utf8_lossy(&out.stdout),
        "[\"notifyLowStock\",\"weeklyList\"]",
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
    // A manifest without the new fields, as the previous compiler wrote it, deserializes.
    let old = serde_json::json!({ "format": "spacepress.build.v1", "name": "pantry", "compiler": "0.3.0", "runtime": "a".repeat(64),
        "app": "b".repeat(64), "identity": false, "admin": true, "snapshot": "app/x/snapshot.json", "client": null });
    let manifest: spacepress::store::BuildManifest = serde_json::from_value(old).unwrap();
    assert_eq!(
        (manifest.baseline, manifest.storage, manifest.jobs, manifest.wordpress),
        (None, None, Vec::new(), None)
    );
}

/// A host marks a preview binding with `preview: true` in `Loader::load`; the runtime sees it before
/// the app mounts, and a build loaded without it is not a preview. Anything but a bool is refused.
#[test]
fn the_loader_tells_the_runtime_about_a_preview_binding() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let one = capture(work.path(), "one");
    let built = spacepress::host::compile_to_store(&one, &root, &one, None).unwrap();
    // Before WordPress initializes: the loader only registers its mount for plugins_loaded.
    let load = |options: &str| {
        let code = format!(
            "define('ABSPATH', '/');
             function did_action($h) {{ return 0; }} function doing_action($h) {{ return false; }}
             function add_action(...$a) {{ return true; }} function add_filter(...$a) {{ return true; }}
             require $argv[1];
             try {{ SpacePress\\Loader\\Loader::load($argv[2], $argv[3], {options}); }}
             catch (InvalidArgumentException $e) {{ echo json_encode(['refused' => $e->getMessage()]); return; }}
             echo json_encode(['preview' => SpacePress\\Preview::on(), 'loaded' => SpacePress\\Loader\\Loader::loaded()['preview']]);"
        );
        let out = loader_php(&root, &built, &code);
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        serde_json::from_slice::<serde_json::Value>(&out.stdout).unwrap_or_else(|_| {
            panic!(
                "{}{}",
                String::from_utf8_lossy(&out.stdout),
                String::from_utf8_lossy(&out.stderr)
            )
        })
    };
    assert_eq!(load("[]"), serde_json::json!({ "preview": false, "loaded": false }));
    assert_eq!(
        load("['preview' => true]"),
        serde_json::json!({ "preview": true, "loaded": true })
    );
    assert_eq!(
        load("['preview' => 'yes']"),
        serde_json::json!({ "refused": "preview must be true or false" })
    );
    assert_eq!(
        load("['preview' => null]"),
        serde_json::json!({ "refused": "preview must be true or false" })
    );
}

/// The SpacePress plugin publishes an uploaded tree only under the name its contents hash to
/// (runtime/spacepress-plugin/src/Trees.php). That hash must be the compiler's, or no upload would ever
/// be accepted: both are computed here over the same two stored trees.
#[test]
fn the_plugin_hashes_a_stored_tree_to_the_name_the_compiler_gave_it() {
    let work = tempfile::tempdir().unwrap();
    let root = work.path().join("store");
    let sources = capture(work.path(), "digest");
    let built = spacepress::host::compile_to_store(&sources, &root, &sources, None).unwrap();
    let digest = |dir: std::path::PathBuf| {
        let out = std::process::Command::new("php")
            .args([
                "-r",
                "require $argv[1]; echo SpacePressPlugin\\Trees::digest($argv[2]);",
                "runtime/spacepress-plugin/src/Trees.php",
            ])
            .arg(&dir)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        String::from_utf8(out.stdout).unwrap()
    };
    assert_eq!(digest(root.join("app").join(&built.app_hash)), built.app_hash);
    assert_eq!(
        digest(root.join("runtime").join(&built.runtime_revision)),
        built.runtime_revision
    );
    // One changed byte is another tree.
    let app = root.join("app").join(&built.app_hash);
    fs::write(app.join("snapshot.json"), b"{}").unwrap();
    assert_ne!(digest(app), built.app_hash);
}
