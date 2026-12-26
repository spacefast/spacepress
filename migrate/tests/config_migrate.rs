//! Config importer owner: run the CLI, compile the result, load emitted PHP metadata.

// Runs the `spacepress` binary: only with the cli feature (the browser build of the core has none).
use serde_json::{Value, json};
use std::path::{Path, PathBuf};
use std::process::{Command, Output};

fn repo() -> &'static Path {
    Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap()
}

fn compiler() -> Command {
    let mut command = Command::new(
        std::env::var_os("SP_BIN")
            .map(PathBuf::from)
            .unwrap_or_else(|| Path::new(env!("CARGO_BIN_EXE_spacepress-migrate")).with_file_name("spacepress")),
    );
    command.env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"));
    command
}

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/config-migrate")
        .join(name)
}
fn migrate(from: &str, input: &Path, out: &Path) -> Output {
    Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"))
        .args(["--from", from, "config"])
        .arg(input)
        .arg("--out")
        .arg(out)
        .output()
        .unwrap()
}
fn schema(path: &Path) -> Value {
    let out = Command::new("php")
        .args(["-r", "echo json_encode(require $argv[1]);"])
        .arg(path)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    serde_json::from_slice(&out.stdout).unwrap()
}

/// Migrate a fixture into a fresh directory; returns (dir, report).
fn migrate_fixture(from: &str, file: &str) -> (tempfile::TempDir, Value) {
    let dir = tempfile::tempdir().unwrap();
    let out = migrate(from, &fixture(file), &dir.path().join("spacepress.config.ts"));
    assert!(
        out.status.success(),
        "{from}: {}\n{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    (dir, serde_json::from_slice(&out.stdout).unwrap())
}

fn build_fixture(dir: &Path) -> PathBuf {
    let out = dir.join("wp-content");
    let build = compiler().args(["build", "--out"]).arg(&out).arg(dir).output().unwrap();
    assert!(build.status.success(), "{}", String::from_utf8_lossy(&build.stderr));
    out
}

#[test]
fn each_source_compiles_with_its_storage_and_access() {
    for (from, file, plugin, public) in [
        ("emdash", "emdash.json", "spacepress-app-imported", false),
        ("payload", "payload.ts", "spacepress-app-imported", true),
        ("sanity", "sanity.ts", "spacepress-app-imported", false),
        ("zero", "legacy-zero.ts", "spacepress-app-notes", true),
    ] {
        let (dir, report) = migrate_fixture(from, file);
        assert_eq!(report["status"], "written");
        // Each kind registers by its export (spec §1.1): the config lists none of them.
        let config = std::fs::read_to_string(dir.path().join("spacepress.config.ts")).unwrap();
        assert!(config.contains(" as notes"), "{from}: {config}");
        let built = compiler().args(["check"]).arg(dir.path()).output().unwrap();
        assert!(
            built.status.success(),
            "{from}: {}",
            String::from_utf8_lossy(&built.stderr)
        );
        assert!(
            report["entries"]
                .as_array()
                .unwrap()
                .iter()
                .any(|e| e["outcome"] == "review")
        );
        {
            let data = schema(&build_fixture(dir.path()).join(format!("plugins/{plugin}/sp/app/schema.php")));
            let notes = &data["collections"]["notes"];
            assert_eq!(notes["editor"], true, "{from}");
            assert_eq!(notes["columns"]["title"]["notNull"], true);
            assert_eq!(notes["access"]["read"]["allow"], json!(public), "{from}");
            assert_eq!(notes["access"]["create"]["allow"], false);
        }
    }
}

#[test]
fn publication_never_overwrites_the_source_or_an_existing_config() {
    let input = fixture("payload.ts");
    let original = std::fs::read(&input).unwrap();
    let (dir, _) = migrate_fixture("payload", "payload.ts");
    let config = dir.path().join("spacepress.config.ts");
    let before = std::fs::read(&config).unwrap();
    let collision = migrate("payload", &input, &config);
    assert_eq!(collision.status.code(), Some(1));
    assert_eq!(std::fs::read(&config).unwrap(), before);
    assert_eq!(std::fs::read(&input).unwrap(), original);
}

#[test]
fn required_emdash_and_sanity_strings_reject_empty_values() {
    for (from, file, fields) in [
        ("emdash", "emdash.json", vec!["title", "description"]),
        ("sanity", "sanity.ts", vec!["title"]),
    ] {
        let (dir, _) = migrate_fixture(from, file);
        let app = build_fixture(dir.path());
        let base: serde_json::Map<String, Value> = fields.iter().map(|f| (f.to_string(), json!("Value"))).collect();
        let cases = json!(fields.iter().map(|f| json!([f, ""])).collect::<Vec<_>>());
        let expected = json!(fields.iter().map(|f| json!(format!("/{f}"))).collect::<Vec<_>>());
        assert_eq!(accepts(&app, Value::Object(base), cases), expected, "{from}");
    }
}

#[test]
fn payload_optional_email_is_reported_for_empty_strings() {
    let (_dir, report) = migrate_fixture("payload", "payload.ts");
    assert!(
        report["entries"]
            .as_array()
            .unwrap()
            .iter()
            .any(|e| e["pointer"] == "/collections/0/fields/4"
                && e["outcome"] == "review"
                && e["reason"].as_str().unwrap().contains("empty strings"))
    );
}

/// The Payload fixture built for WordPress, plus a valid row's base values.
fn payload_app() -> (tempfile::TempDir, PathBuf, Value) {
    let (dir, _) = migrate_fixture("payload", "payload.ts");
    let app = build_fixture(dir.path());
    (dir, app, json!({"title": "Title", "body": "Body", "tags": ["one"]}))
}

/// Run PHP on a fresh WordPress-on-SQLite site with the built plugins active (`$app` is the booted
/// SpacePress\App, `$arg` the decoded argument); returns its JSON output. See tests/php/wp.php `eval`.
fn run_php(app: &Path, body: &str, arg: &Value) -> Value {
    let out = wp_eval(app, body, arg);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let text = String::from_utf8_lossy(&out.stdout);
    let json = text.lines().rfind(|l| !l.contains("wp_is_block_theme")).unwrap_or("");
    serde_json::from_str(json).unwrap_or_else(|_| panic!("{text}"))
}

fn wp_eval(app: &Path, body: &str, arg: &Value) -> Output {
    Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(repo().join("tests/php/wp.php"))
        .arg("eval")
        .arg(app)
        .arg(body)
        .arg(arg.to_string())
        .output()
        .unwrap()
}

/// The row the Payload app stores for the minimal valid input.
fn payload_default_row() -> Value {
    let (_dir, app, base) = payload_app();
    run_php(
        &app,
        "echo \\SpacePress\\Js::jsonStringify($app->db->insert('notes', $arg, true)[0]);",
        &base,
    )
}

#[test]
fn payload_declared_defaults_survive_the_import() {
    let row = payload_default_row();
    assert_eq!(
        [&row["priority"], &row["stage"], &row["details"]],
        [&json!(2), &json!("todo"), &json!([])]
    );
}

#[test]
fn payload_required_checkboxes_default_to_false() {
    assert_eq!(payload_default_row()["done"], false);
}

#[test]
fn payload_optional_checkboxes_stay_absent() {
    assert_eq!(payload_default_row()["archived"], Value::Null);
}

#[test]
fn payload_updated_at_moves_on_update() {
    let (_dir, app, base) = payload_app();
    let rows = run_php(
        &app,
        "$row = $app->db->insert('notes', $arg + ['updatedAt' => '2000-01-01T00:00:00.000Z'], true)[0];
         $next = $app->db->update('notes', ['priority' => 3], ['id' => $row['id']], true)[0];
         echo json_encode([$row['updatedAt'], $next['updatedAt'] > '2001']);",
        &base,
    );
    assert_eq!(rows, json!(["2000-01-01T00:00:00.000Z", true]));
}

#[test]
fn payload_literal_read_access_is_carried() {
    let (_dir, app, _) = payload_app();
    assert_eq!(
        run_php(
            &app,
            "echo json_encode($app->handle('GET', '/notes', [], '')[0]);",
            &Value::Null
        ),
        200
    );
}

#[test]
fn payload_number_bounds_are_carried() {
    let (_dir, app, base) = payload_app();
    assert_eq!(
        accepts(&app, base, json!([["priority", 5], ["priority", 6]])),
        json!([true, "/priority"])
    );
}

#[test]
fn payload_required_text_rejects_empty_strings() {
    let (_dir, app, base) = payload_app();
    assert_eq!(
        accepts(&app, base, json!([["title", ""], ["body", ""]])),
        json!(["/title", "/body"])
    );
}

#[test]
fn payload_required_multi_selects_reject_empty_lists() {
    let (_dir, app, base) = payload_app();
    assert_eq!(accepts(&app, base, json!([["tags", []]])), json!(["/tags"]));
}

#[test]
fn payload_required_json_must_be_truthy() {
    let (_dir, app, base) = payload_app();
    assert_eq!(
        accepts(
            &app,
            base,
            json!([["details", false], ["details", 0], ["details", ""], ["details", []], ["details", {"a": 1}]])
        ),
        json!(["/details", "/details", "/details", true, true])
    );
}

#[test]
fn payload_text_bounds_count_utf16_code_units() {
    let (_dir, app, base) = payload_app();
    // maxLength 120: 60 emoji are 120 code units, 61 are 122.
    assert_eq!(
        accepts(
            &app,
            base,
            json!([["title", "😀".repeat(60)], ["title", "😀".repeat(61)]])
        ),
        json!([true, "/title"])
    );
}

#[test]
fn payload_default_max_text_length_bounds_unbounded_text() {
    let (_dir, app, base) = payload_app();
    assert_eq!(
        accepts(
            &app,
            base,
            json!([["body", "a".repeat(40000)], ["body", "a".repeat(40001)]])
        ),
        json!([true, "/body"])
    );
}

#[test]
fn refuses_unsupported_constructs_at_their_pointer_without_output() {
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join("source.ts");
    let out = dir.path().join("migrated/spacepress.config.ts");
    for (from, source, pointer) in [
        (
            "zero",
            "export default { collections: {}, queries: { mine: () => [] } };",
            "/queries/mine",
        ),
        ("zero", "export default { collections: {}, schema: {} };", "/schema"),
        (
            "zero",
            "export default {collections:{posts:{fields:{}}}};",
            "/collections/posts",
        ),
        (
            "payload",
            "export default { collections: [{slug:'notes',fields:[{name:'body',type:'richText'}]}] };",
            "/collections/0/fields/0/type",
        ),
        (
            "payload",
            "const notes = {slug:'notes',fields:[],access:{read: () => true}}; const collections = [notes]; export default { collections };",
            "/collections/0/access/read",
        ),
        (
            "payload",
            "const access = {'a/b~': () => true}; export default {collections:[{slug:'notes',fields:[],access}]};",
            "/collections/0/access/a~1b~0",
        ),
        (
            "payload",
            "const unused = {read: () => true}; export default {collections:[]};",
            "",
        ),
        (
            "payload",
            "export default {collections:[{slug:'notes',fields:[]},{slug:'notes',fields:[]}]};",
            "/collections/1",
        ),
        (
            "payload",
            "export default {collections:[{slug:'notes',fields:[{name:'title',type:'text'},{name:'title',type:'text'}]}]};",
            "/collections/0/fields/1",
        ),
        (
            "sanity",
            "export default {schema:{types:[{name:'notes',type:'document',fields:[{name:'link',type:'url'}]}]}};",
            "/schema/types/0/fields/0/type",
        ),
        (
            "sanity",
            "import {defineConfig} from 'sanity'; export default defineConfig({schema:{types:[]},plugins:[]});",
            "/plugins",
        ),
        (
            "emdash",
            "export default {version:'1',collections:[],content:{notes:[]}};",
            "/content",
        ),
        (
            "emdash",
            "export default {version:'1',collections:[{slug:'notes',fields:[{slug:'link',type:'url'}]}]};",
            "/collections/0/fields/0/type",
        ),
        (
            "payload",
            "export default {collections:[],collections:[]};",
            "/collections",
        ),
    ] {
        std::fs::write(&input, source).unwrap();
        let result = migrate(from, &input, &out);
        assert_eq!(
            result.status.code(),
            Some(1),
            "{}",
            String::from_utf8_lossy(&result.stdout)
        );
        let report: Value = serde_json::from_slice(&result.stdout).unwrap();
        assert_eq!(report["errors"][0]["pointer"], pointer);
        assert!(!out.exists());
        assert!(!out.parent().unwrap().exists());
    }
}

/// Migrate `source` (written to `file`); expects a refusal and no output. Returns the first error.
fn refused(from: &str, file: &str, source: &str) -> Value {
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join(file);
    std::fs::write(&input, source).unwrap();
    let out = dir.path().join("migrated/spacepress.config.ts");
    let result = migrate(from, &input, &out);
    assert_eq!(
        result.status.code(),
        Some(1),
        "{}",
        String::from_utf8_lossy(&result.stdout)
    );
    assert!(!out.parent().unwrap().exists());
    serde_json::from_slice::<Value>(&result.stdout).unwrap()["errors"][0].clone()
}

#[test]
fn a_config_the_compiler_rejects_is_never_published() {
    let error = refused(
        "payload",
        "source.ts",
        "export default {collections:[{slug:'notes',fields:[{name:'done',type:'checkbox',defaultValue:'invalid'}]}]};",
    );
    assert!(error["reason"].as_str().unwrap().contains("cannot compile"));
}

#[test]
fn nested_validation_errors_point_into_the_validation_object() {
    let error = refused(
        "sanity",
        "source.json",
        r#"{"schema":{"types":[{"name":"notes","type":"document","fields":[{"name":"title","type":"string","validation":{"required":"yes"}}]}]}}"#,
    );
    assert_eq!(error["pointer"], "/schema/types/0/fields/0/validation/required");
}

#[test]
fn json_exports_with_duplicate_keys_are_refused() {
    let error = refused("payload", "source.json", r#"{"collections":[],"collections":[]}"#);
    assert!(error["reason"].as_str().unwrap().contains("duplicate key"));
}

#[test]
fn source_code_is_never_executed() {
    let dir = tempfile::tempdir().unwrap();
    let marker = dir.path().join("executed");
    refused(
        "payload",
        "source.ts",
        &format!(
            "import {{writeFileSync}} from 'node:fs'; writeFileSync({},'executed'); export default {{ collections: [] }};",
            serde_json::to_string(&marker.to_string_lossy()).unwrap()
        ),
    );
    assert!(!marker.exists());
}

/// Migrate one inline source and build it for WordPress; returns the wp-content directory.
fn migrated_app(from: &str, file: &str, source: &str) -> (tempfile::TempDir, PathBuf) {
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join(file);
    std::fs::write(&input, source).unwrap();
    let out = migrate(from, &input, &dir.path().join("app/spacepress.config.ts"));
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stdout));
    let app = dir.path().join("wp-content");
    let build = compiler()
        .args(["build", "--out"])
        .arg(&app)
        .arg(dir.path().join("app"))
        .output()
        .unwrap();
    assert!(build.status.success(), "{}", String::from_utf8_lossy(&build.stderr));
    (dir, app)
}

/// Insert each `{field: value}` case into `notes` (with `base` filled in), each in its own rolled-back
/// transaction so cases never see each other's rows; `true` = accepted, else the error pointer.
fn accepts(app: &Path, base: Value, cases: Value) -> Value {
    run_php(
        app,
        r#"
            [$base, $cases] = $arg;
            $out = [];
            foreach ($cases as [$field, $value]) {
                try {
                    $app->db->transaction(static function () use ($app, $field, $value, $base) {
                        $app->db->insert('notes', [$field => $value] + $base);
                        throw new \RuntimeException('accepted');
                    });
                } catch (\SpacePress\HttpError $e) { $out[] = $e->pointer; continue; }
                catch (\RuntimeException $e) { if ($e->getMessage() !== 'accepted') throw $e; }
                $out[] = true;
            }
            echo json_encode($out);
        "#,
        &json!([base, cases]),
    )
}

#[test]
fn payload_email_keeps_payloads_address_rule() {
    let (_dir, app) = migrated_app(
        "payload",
        "payload.ts",
        "export default {collections:[{slug:'notes',timestamps:false,fields:[{name:'title',type:'text',required:true},{name:'contact',type:'email'}]}]};",
    );
    assert_eq!(
        accepts(
            &app,
            json!({"title": "t"}),
            json!([
                ["contact", "user.name+alias@example.co.uk"],
                ["contact", "\"quoted\"@example.com"],
                ["contact", "user@[127.0.0.1]"],
                ["contact", format!("{}@example.com", "a".repeat(64))],
                ["contact", format!("{}@example.com", "a".repeat(65))]
            ])
        ),
        // A 65-character local part passes Payload's pattern but not PHP's check (reported for review).
        json!([true, "/contact", "/contact", true, "/contact"])
    );
}

#[test]
fn payload_dates_accept_what_date_parse_accepts() {
    let (_dir, app) = migrated_app(
        "payload",
        "payload.ts",
        "export default {collections:[{slug:'notes',timestamps:false,fields:[{name:'title',type:'text',required:true},{name:'due',type:'date'}]}]};",
    );
    assert_eq!(
        accepts(
            &app,
            json!({"title": "t"}),
            json!([
                ["due", "2026-01-01T10:00:00.000Z"],
                ["due", "2026-01-01"],
                ["due", "tomorrow"],
                // Date.parse rejects out-of-range times that PHP's parser would roll over.
                ["due", "2026-01-01T24:01:00Z"],
                ["due", "2026-01-01T00:00:00+24:00"],
                ["due", "2026-01-01T24:00:00.0001Z"]
            ])
        ),
        json!([true, true, "/due", "/due", "/due", "/due"])
    );
}

const EMDASH_DATETIME_SOURCE: &str = r#"{"version":"1","collections":[{"slug":"notes","fields":[{"slug":"title","type":"string","required":true},{"slug":"at","type":"datetime"}]}]}"#;
const SANITY_DATETIME_SOURCE: &str = r#"{"schema":{"types":[{"name":"notes","type":"document","fields":[{"name":"title","type":"string"},{"name":"at","type":"datetime"}]}]}}"#;

/// The review text reported for a migrated field.
fn field_review(from: &str, file: &str, source: &str, field_pointer: &str) -> String {
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join(file);
    std::fs::write(&input, source).unwrap();
    let out = migrate(from, &input, &dir.path().join("app/spacepress.config.ts"));
    let report: Value = serde_json::from_slice(&out.stdout).unwrap();
    report["entries"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|e| e["pointer"] == field_pointer && e["outcome"] == "review")
        .map(|e| e["reason"].as_str().unwrap().to_string())
        .collect()
}

#[test]
fn imported_datetimes_are_timestamp_columns() {
    for (from, file, source) in [
        ("emdash", "emdash.json", EMDASH_DATETIME_SOURCE),
        ("sanity", "sanity.json", SANITY_DATETIME_SOURCE),
    ] {
        let dir = tempfile::tempdir().unwrap();
        let input = dir.path().join(file);
        std::fs::write(&input, source).unwrap();
        assert!(
            migrate(from, &input, &dir.path().join("app/spacepress.config.ts"))
                .status
                .success()
        );
        let built = build_fixture(&dir.path().join("app"));
        assert_eq!(
            schema(&built.join("plugins/spacepress-app-imported/sp/app/schema.php"))["collections"]["notes"]["columns"]
                ["at"]["type"],
            "timestamp",
            "{from}"
        );
    }
}

#[test]
fn imported_datetime_reports_state_zeros_grammar_and_storage() {
    for (from, file, source, pointer) in [
        (
            "emdash",
            "emdash.json",
            EMDASH_DATETIME_SOURCE,
            "/collections/0/fields/1",
        ),
        (
            "sanity",
            "sanity.json",
            SANITY_DATETIME_SOURCE,
            "/schema/types/0/fields/1",
        ),
    ] {
        let reason = field_review(from, file, source, pointer);
        for disclosed in [
            "accept exactly YYYY-MM-DD",
            "epoch milliseconds",
            "0000-9999",
            "millisecond precision",
            "whole seconds",
        ] {
            assert!(reason.contains(disclosed), "{from} {disclosed}: {reason}");
        }
    }
}

#[test]
fn emdash_datetime_report_names_what_emdash_refused() {
    let reason = field_review(
        "emdash",
        "emdash.json",
        EMDASH_DATETIME_SOURCE,
        "/collections/0/fields/1",
    );
    assert!(reason.contains("a date alone"), "{reason}");
}

#[test]
fn sanity_datetime_report_names_the_forms_now_refused() {
    let reason = field_review(
        "sanity",
        "sanity.json",
        SANITY_DATETIME_SOURCE,
        "/schema/types/0/fields/1",
    );
    assert!(reason.contains("all now refused"), "{reason}");
}

/// The codec's grammar is held by tests/php/schema_test.php; these prove the imported column uses it.
#[test]
fn imported_datetimes_refuse_bad_dates_through_the_generated_app() {
    for (from, file, source) in [
        ("emdash", "emdash.json", EMDASH_DATETIME_SOURCE),
        ("sanity", "sanity.json", SANITY_DATETIME_SOURCE),
    ] {
        let (_dir, app) = migrated_app(from, file, source);
        assert_eq!(
            accepts(
                &app,
                json!({"title": "t"}),
                json!([
                    ["at", "2026-01-01T10:00:00Z"],
                    ["at", "2026-02-30T00:00:00Z"],
                    ["at", "2026-W05-3"]
                ])
            ),
            json!([true, "/at", "/at"]),
            "{from}"
        );
    }
}

#[test]
fn imported_datetimes_store_utc() {
    // The imported collection has a title, so it is post-backed: its timestamp lives in SCF's picker
    // field, which keeps whole seconds (custom tables keep milliseconds; tests/php/db_test.php).
    let (_dir, app) = migrated_app("emdash", "emdash.json", EMDASH_DATETIME_SOURCE);
    let stored = run_php(
        &app,
        "echo json_encode($app->db->insert('notes', $arg, true)[0]['at']);",
        &json!({"title": "t", "at": "2024-02-29T10:00:00.123456+02:00"}),
    );
    assert_eq!(stored, "2024-02-29T08:00:00.000Z");
}

#[test]
fn emdash_integers_stay_within_zods_safe_integer_range() {
    // `n` declares nothing, `wide` declares bounds past the safe range, `tight` declares a narrower one.
    let (_dir, app) = migrated_app(
        "emdash",
        "emdash.json",
        r#"{"version":"1","collections":[{"slug":"notes","fields":[{"slug":"title","type":"string","required":true},{"slug":"n","type":"integer"},{"slug":"wide","type":"integer","min":-1e20,"max":1e20},{"slug":"tight","type":"integer","min":0,"max":10}]}]}"#,
    );
    let over = 9007199254740992u64;
    assert_eq!(
        accepts(
            &app,
            json!({"title": "t"}),
            json!([
                ["n", 9007199254740991u64],
                ["n", -9007199254740991i64],
                ["n", over],
                ["n", -9007199254740992i64],
                ["wide", 9007199254740991u64],
                ["wide", over],
                ["tight", 10],
                ["tight", 11]
            ])
        ),
        json!([true, true, "/n", "/n", true, "/wide", true, "/tight"])
    );
}

#[test]
fn emdash_booleans_report_that_numeric_flags_are_refused() {
    let source = r#"{"version":"1","collections":[{"slug":"notes","fields":[{"slug":"title","type":"string","required":true},{"slug":"done","type":"boolean"}]}]}"#;
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join("emdash.json");
    std::fs::write(&input, source).unwrap();
    let out = migrate("emdash", &input, &dir.path().join("report/spacepress.config.ts"));
    let report: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert!(
        report["entries"]
            .as_array()
            .unwrap()
            .iter()
            .any(|e| e["pointer"] == "/collections/0/fields/1"
                && e["outcome"] == "review"
                && e["reason"].as_str().unwrap().contains("0/1"))
    );
    let (_dir, app) = migrated_app("emdash", "emdash.json", source);
    assert_eq!(
        accepts(
            &app,
            json!({"title": "t"}),
            json!([["done", true], ["done", 1], ["done", 0]])
        ),
        json!([true, "/done", "/done"])
    );
}

#[test]
fn emdash_required_json_rejects_only_the_empty_string() {
    let (_dir, app) = migrated_app(
        "emdash",
        "emdash.json",
        r#"{"version":"1","collections":[{"slug":"notes","fields":[{"slug":"title","type":"string","required":true},{"slug":"data","type":"json","required":true}]}]}"#,
    );
    assert_eq!(
        accepts(
            &app,
            json!({"title": "t"}),
            json!([["data", ""], ["data", false], ["data", 0], ["data", []], ["data", {"a": 1}]])
        ),
        json!(["/data", true, true, true, true])
    );
}

#[test]
fn json_defaults_keep_numeric_keyed_objects() {
    let (_dir, app) = migrated_app(
        "emdash",
        "emdash.json",
        r#"{"version":"1","collections":[{"slug":"notes","fields":[{"slug":"title","type":"string","required":true},{"slug":"data","type":"json","defaultValue":{"nested":{"1":"b","0":"a"}}}]}]}"#,
    );
    let value = run_php(
        &app,
        "echo \\SpacePress\\Js::jsonStringify($app->db->insert('notes', ['title' => 't'], true)[0]['data']);",
        &Value::Null,
    );
    assert_eq!(value, json!({"nested": {"0": "a", "1": "b"}}));
}

/// A migrated original-Zero app with a required `project` and an optional self `helper` reference,
/// plus one project, a helper task and a task pointing at both.
fn reference_app() -> (tempfile::TempDir, PathBuf) {
    migrated_app(
        "zero",
        "capsule.ts",
        r#"import { capsule } from "@spacefast/zero/server";
export default capsule({ collections: {
  tasks: { fields: { title: { kind: "text", required: true }, project: { kind: "reference", to: "projects", required: true }, helper: { kind: "reference", to: "tasks" } } },
  projects: { fields: { title: { kind: "text", required: true } } },
} });"#,
    )
}
const REFERENCE_SEED: &str = "$p = $app->db->insert('projects', ['title' => 'P'], true)[0];
    $helper = $app->db->insert('tasks', ['title' => 'Helper', 'projectId' => $p['id']], true)[0];
    $task = $app->db->insert('tasks', ['title' => 'T', 'projectId' => $p['id'], 'helperId' => $helper['id']], true)[0];";

#[test]
fn original_zero_references_type_check_as_written() {
    // Self and circular references need an annotated callback (types/first: `(): AnyColumn => ...`)
    // or strict TypeScript loses the collection types (TS7022/TS7024).
    let dir = tempfile::tempdir().unwrap();
    let input = dir.path().join("capsule.ts");
    std::fs::write(
        &input,
        r#"import { capsule } from "@spacefast/zero/server";
export default capsule({ collections: {
  tasks: { fields: { title: { kind: "text", required: true }, project: { kind: "reference", to: "projects", required: true }, helper: { kind: "reference", to: "tasks" } } },
  projects: { fields: { title: { kind: "text", required: true }, lead: { kind: "reference", to: "tasks" } } },
} });"#,
    )
    .unwrap();
    let config = dir.path().join("app/spacepress.config.ts");
    assert!(migrate("zero", &input, &config).status.success());
    let types = repo().join("types/spacepress/index.d.ts");
    std::fs::write(
        dir.path().join("app/tsconfig.json"),
        json!({"compilerOptions": {"target": "ES2022", "lib": ["ES2022"], "module": "ESNext", "moduleResolution": "bundler", "strict": true, "noEmit": true, "types": [], "paths": {"spacepress": [types]}}, "include": ["spacepress.config.ts"]}).to_string(),
    )
    .unwrap();
    let out = Command::new(std::env::var_os("TSC").unwrap_or_else(|| "tsc".into()))
        .arg("-p")
        .arg(dir.path().join("app"))
        .output()
        .expect("tsc (or TSC) must be installed to check generated configs");
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

#[test]
fn original_zero_references_resolve_with_relations() {
    let (_dir, app) = reference_app();
    let read = run_php(
        &app,
        &format!(
            "{REFERENCE_SEED} $r = $app->db->findFirst('tasks', ['where' => ['id' => $task['id']], 'with' => ['projectId' => true, 'helperId' => true]]); echo json_encode([$r['projectId']['title'], $r['helperId']['title']]);"
        ),
        &Value::Null,
    );
    assert_eq!(read, json!(["P", "Helper"]));
}

#[test]
fn original_zero_required_references_block_deleting_their_target() {
    let (_dir, app) = reference_app();
    let error = run_php(
        &app,
        &format!(
            "{REFERENCE_SEED} try {{ $app->db->delete('projects', ['id' => $p['id']]); echo 'null'; }} catch (\\SpacePress\\HttpError $e) {{ echo json_encode([$e->status, $e->errorCode]); }}"
        ),
        &Value::Null,
    );
    assert_eq!(error, json!([409, "reference_violation"]));
}

#[test]
fn original_zero_optional_references_clear_when_their_target_goes() {
    let (_dir, app) = reference_app();
    let cleared = run_php(
        &app,
        &format!(
            "{REFERENCE_SEED} $app->db->delete('tasks', ['id' => $helper['id']]); echo json_encode($app->db->findFirst('tasks', ['where' => ['id' => $task['id']]])['helperId']);"
        ),
        &Value::Null,
    );
    assert_eq!(cleared, Value::Null);
}

#[test]
fn original_zero_media_fields_keep_their_cardinality() {
    let (_dir, app) = migrated_app(
        "zero",
        "capsule.ts",
        r#"import { capsule } from "@spacefast/zero/server";
export default capsule({ collections: { notes: { fields: { title: { kind: "text", required: true }, cover: { kind: "media" }, gallery: { kind: "media", multiple: true, required: true } } } } });"#,
    );
    let columns =
        &schema(&app.join("plugins/spacepress-app-imported/sp/app/schema.php"))["collections"]["notes"]["columns"];
    assert_eq!(columns["cover"], json!({"type": "media", "accept": "any"}));
    assert_eq!(
        columns["gallery"],
        json!({"type": "mediaList", "accept": "any", "notNull": true, "rules": {"min": 1}})
    );
}

#[test]
fn original_zero_multiple_references_are_refused_at_the_field() {
    let error = refused(
        "zero",
        "capsule.ts",
        r#"import { capsule } from "@spacefast/zero/server";
export default capsule({ collections: { notes: { fields: { title: { kind: "text", required: true }, related: { kind: "reference", to: "notes", multiple: true } } } } });"#,
    );
    assert_eq!(error["pointer"], "/collections/notes/fields/related/multiple");
}

#[test]
fn payload_presentation_metadata_is_preserved_and_unknown_admin_behavior_is_refused() {
    let tmp = tempfile::tempdir().unwrap();
    let input = tmp.path().join("payload.json");
    let document = json!({"collections": [{"slug": "notes", "fields": [{
        "name": "title", "type": "text", "required": true, "label": "Headline",
        "admin": {"description": "Shown in search", "placeholder": "Write a title", "width": "50%"}
    }]}]});
    std::fs::write(&input, document.to_string()).unwrap();
    let project = tmp.path().join("imported");
    let out = migrate("payload", &input, &project.join("spacepress.config.ts"));
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let report: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert!(
        report["entries"]
            .as_array()
            .unwrap()
            .iter()
            .any(|e| { e["pointer"] == "/collections/0/fields/0/admin/width" && e["outcome"] == "mapped" })
    );
    let built = build_fixture(&project);
    let schema = schema(&built.join("plugins/spacepress-app-imported/sp/app/schema.php"));
    assert_eq!(
        schema["collections"]["notes"]["columns"]["title"]["ui"],
        json!({"label": "Headline", "help": "Shown in search", "placeholder": "Write a title", "width": 50})
    );

    for admin in [
        json!({"readOnly": true}),
        json!({"width": "calc(50%)"}),
        json!({"width": "0%"}),
        json!({"description": false}),
    ] {
        let mut invalid = document.clone();
        invalid["collections"][0]["fields"][0]["admin"] = admin;
        std::fs::write(&input, invalid.to_string()).unwrap();
        let out = migrate("payload", &input, &tmp.path().join("refused/spacepress.config.ts"));
        assert!(!out.status.success(), "{}", String::from_utf8_lossy(&out.stdout));
        assert!(!tmp.path().join("refused/spacepress.config.ts").exists());
    }
}

#[test]
fn emdash_replays_leave_wordpress_revisions_and_edits_alone() {
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("seed.json");
    let project = dir.path().join("project");
    let seed = json!({
        "version": "1",
        "collections": [{"slug":"posts"}, {"slug":"pages"}],
        "content": {
            "posts": [{"id":"p","slug":"canals","data":{
                "title":"  Bridges & boats <today>  ", "excerpt":"A & B"
            }}, {"id":"p2","slug":"empty","data":{"title":"Empty","excerpt":""}}],
            "pages": [{"id":"a","slug":"about","data":{"title":"About &amp; more"}}]
        }
    });
    std::fs::write(&source, seed.to_string()).unwrap();
    let out = Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"))
        .args(["--from", "emdash", "content"])
        .arg(&source)
        .arg("--out")
        .arg(&project)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stdout));
    let result = run_php(
        &build_fixture(&project),
        r#"
        $plugin = \SpacePress\Wp\Plugin::instance();
        $replay = static fn() => \SpacePress\Sync\Seed::run($plugin, $plugin->dir . '/sp/app/seed');
        $post = get_page_by_path('canals', OBJECT, 'post');
        $page = get_page_by_path('about');
        $revision = static fn() => get_post_meta($post->ID, '_sp_rev_seq', true);
        wp_set_current_user(0);
        $before = $revision();
        $first = $replay();
        $second = $replay();
        $after = $revision();
        wp_set_current_user(1);
        wp_update_post(['ID' => $post->ID, 'post_title' => 'Local title', 'post_content' => 'Local copy.'], true);
        $edited = $replay();
        $current = get_page_by_path('canals', OBJECT, 'post');
        echo json_encode([
            'titles' => [$post->post_title, $page->post_title],
            'excerpt' => $post->post_excerpt,
            'replays' => [$first, $second],
            'revision' => [$before, $after],
            'edited' => [$edited['posts']['skipped_existing'], $current->ID === $post->ID, $current->post_title, $current->post_content]
        ]);
        "#,
        &Value::Null,
    );
    for receipt in result["replays"].as_array().unwrap() {
        assert_eq!(receipt["posts"]["unchanged"], 2, "{result}");
        assert_eq!(receipt["pages"]["unchanged"], 1, "{result}");
    }
    assert_eq!(result["revision"], json!(["1", "1"]));
    assert_eq!(
        result["titles"],
        json!(["Bridges &amp; boats &lt;today&gt;", "About &amp;amp; more"])
    );
    assert_eq!(result["excerpt"], "A &amp; B");
    assert_eq!(result["edited"], json!([1, true, "Local title", "Local copy."]));
}

#[test]
fn emdash_content_seeds_wordpress_blocks_terms_and_drafts() {
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("seed.json");
    let app = dir.path().join("imported");
    let fixture = repo().join("tests/emdash/official-sites/blog/seed/seed.json");
    let mut seed: Value = serde_json::from_slice(&std::fs::read(fixture).unwrap()).unwrap();
    seed["content"]["posts"][1]["status"] = json!("draft");
    seed["content"]["pages"].as_array_mut().unwrap().push(json!({
        "id":"unpublished", "slug":"unpublished", "status":"draft", "data":{"title":"Private page"}
    }));
    let draft = &seed["content"]["posts"][1]["slug"];
    let draft = draft.as_str().unwrap().to_owned();
    std::fs::write(&source, seed.to_string()).unwrap();
    let run = |dry| {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"));
        cmd.args(["--from", "emdash", "content"])
            .arg(&source)
            .arg("--out")
            .arg(&app);
        if dry {
            cmd.arg("--dry-run");
        }
        let output = cmd.output().unwrap();
        let report: Value = serde_json::from_slice(&output.stdout).unwrap();
        assert_eq!(output.status.success(), report["errors"] == json!([]), "{report}");
        report
    };
    let plan = run(true);
    assert_eq!(plan["status"], "dry-run", "{plan}");
    assert!(!app.exists());
    let result = run(false);
    assert_eq!(result["status"], "written", "{result}");
    assert_eq!(plan["entries"], result["entries"]);
    let built = build_fixture(&app);
    let read = run_php(
        &built,
        r#"
        $imported = get_page_by_path('building-for-the-long-term', OBJECT, 'post');
        $draft = get_page_by_path($arg, OBJECT, 'post');
        $about = get_page_by_path('about');
        wp_set_current_user(0);
        $read = static function ($path) {
            [, , $json] = \SpacePress\Wp\Facade::route(\SpacePress\Wp\Plugin::instance(), 'GET', $path, [], '');
            return array_column(json_decode($json, true)['data'], 'slug');
        };
        $data = static function ($path) {
            [, , $json] = \SpacePress\Wp\Facade::route(\SpacePress\Wp\Plugin::instance(), 'GET', $path, [], '');
            return json_decode($json, true)['data'];
        };
        echo json_encode([
            'settings' => $data('/settings'),
            'theme' => $data('/emdash_theme')[0],
            'public_pages' => $read('/pages'),
            'public_posts' => $read('/posts'),
            'post' => [$imported->post_title, $imported->post_status],
            'excerpt' => $imported->post_excerpt,
            'draft' => [$draft->post_name, $draft->post_status],
            'page' => [$about->post_title, $about->post_status],
            'blocks' => array_values(array_filter(array_column(parse_blocks($imported->post_content), 'blockName'))),
            'category' => wp_get_object_terms($imported->ID, 'sp_category', ['fields' => 'slugs']),
            'credits' => wp_get_object_terms($imported->ID, 'sp_credits', ['fields' => 'slugs', 'orderby' => 'term_order']),
        ]);
    "#,
        &json!(draft),
    );
    assert_eq!(read["settings"]["title"], seed["settings"]["title"], "{read}");
    assert_eq!(read["theme"]["menus"], seed["menus"]);
    assert_eq!(read["theme"]["widgetAreas"], seed["widgetAreas"]);
    let first = &seed["content"]["posts"][0]["data"];
    assert_eq!(read["post"], json!([first["title"], "publish"]));
    assert_eq!(read["excerpt"], first["excerpt"]);
    assert_eq!(read["draft"], json!([draft, "draft"]));
    assert_eq!(read["page"], json!(["About", "publish"]));
    let public_pages = read["public_pages"].as_array().unwrap();
    assert!(public_pages.contains(&json!("about")), "{read}");
    assert!(!public_pages.contains(&json!("unpublished")));
    let public_posts = read["public_posts"].as_array().unwrap();
    assert!(public_posts.contains(&json!("building-for-the-long-term")), "{read}");
    assert!(!public_posts.contains(&json!(draft)));
    assert_eq!(read["blocks"][0], "core/paragraph");
    assert_eq!(read["blocks"][2], "core/heading");
    assert_eq!(read["category"], json!(["development"]));
    assert_eq!(read["credits"], json!(["emdash-editorial", "guest-contributor"]));
    assert_eq!(run(false)["status"], "refused");
    assert_eq!(std::fs::read_to_string(source).unwrap(), seed.to_string());
}

#[test]
fn emdash_section_sites_serve_nested_content_and_withhold_draft_projects() {
    for name in ["portfolio", "marketing"] {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("seed.json");
        let project = dir.path().join("project");
        let fixture = repo().join(format!("tests/emdash/official-sites/{name}/seed/seed.json"));
        let mut seed: Value = serde_json::from_slice(&std::fs::read(fixture).unwrap()).unwrap();
        if name == "portfolio" {
            seed["content"]["projects"][1]["status"] = json!("draft");
        }
        std::fs::write(&source, seed.to_string()).unwrap();
        let out = Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"))
            .args(["--from", "emdash", "content"])
            .arg(&source)
            .arg("--out")
            .arg(&project)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stdout));
        let result = run_php(
            &build_fixture(&project),
            r#"
            wp_set_current_user(0);
            $read = static function ($path) {
                [, , $json] = \SpacePress\Wp\Facade::route(\SpacePress\Wp\Plugin::instance(), 'GET', $path, [], '');
                return array_column(json_decode($json, true)['data'], null, 'slug');
            };
            $importedPages = $read('/pages');
            if ($arg === 'portfolio') {
                $projects = $read('/projects');
                $plugin = \SpacePress\Wp\Plugin::instance();
                $replay = \SpacePress\Sync\Seed::run($plugin, $plugin->dir . '/sp/app/seed');
                echo json_encode([
                    'replay' => $replay,
                    'home' => $importedPages['home']['layout'],
                    'blocks' => array_values(array_filter(array_column(parse_blocks($importedPages['about']['content']), 'blockName'))),
                    'gallery' => $projects['north-bakehouse']['gallery'],
                    'tags' => wp_get_object_terms($projects['north-bakehouse']['id'], 'sp_tag', ['fields' => 'slugs']),
                    'published' => array_keys($projects),
                    'draft' => get_page_by_path('lowland-coffee', OBJECT, 'sp_projects')->post_status
                ]);
            } else {
                echo json_encode([
                    'hero' => $importedPages['home']['emdashContent'][0],
                    'plans' => $importedPages['pricing']['emdashContent'][1]['plans']
                ]);
            }
        "#,
            &json!(name),
        );
        if name == "portfolio" {
            assert_eq!(result["home"][0]["layout"], "portfolio_statement");
            assert_eq!(result["blocks"][1], "core/image");
            for kind in ["pages", "projects"] {
                let count = seed["content"][kind].as_array().unwrap().len();
                assert_eq!(result["replay"][kind]["unchanged"], count, "{kind}");
            }
            assert_eq!(
                result["gallery"][0]["image"]["$media"]["src"],
                seed["content"]["projects"][0]["data"]["gallery"][0]["image"]["$media"]["url"]
            );
            assert_eq!(result["tags"], json!(["identity", "packaging"]));
            assert_eq!(result["draft"], "draft");
            let public = result["published"].as_array().unwrap();
            assert_eq!(public.len(), 5);
            assert!(!public.contains(&json!("lowland-coffee")));
        } else {
            assert_eq!(result["hero"]["layout"], "marketing_hero");
            assert_eq!(
                result["hero"]["headline"],
                seed["content"]["pages"][0]["data"]["content"][0]["headline"]
            );
            assert_eq!(
                result["plans"][0]["name"],
                seed["content"]["pages"][1]["data"]["content"][1]["plans"][0]["name"]
            );
        }
    }
}

#[test]
fn emdash_theme_preserves_upstream_pages_but_does_not_run_or_copy_project_configuration() {
    let dir = tempfile::tempdir().unwrap();
    let adapter = dir.path().join("adapter.tgz");
    let archive = std::process::Command::new("tar")
        .args(["-czf"])
        .arg(&adapter)
        .arg("-C")
        .arg(repo().join("packages/astro"))
        .args(["package.json", "src"])
        .status()
        .unwrap();
    assert!(archive.success());
    let run = |source: &Path, template: &str, output: &Path, dry| {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"));
        cmd.args(["--from", "emdash", "theme"])
            .arg(source)
            .args(["--template", template, "--adapter"])
            .arg(&adapter)
            .arg("--out")
            .arg(output);
        if dry {
            cmd.arg("--dry-run");
        }
        let result = cmd.output().unwrap();
        let report: Value = serde_json::from_slice(&result.stdout).unwrap();
        assert_eq!(result.status.success(), report["errors"] == json!([]));
        report
    };
    for name in ["blank", "starter", "blog", "marketing", "portfolio"] {
        let source = repo().join("tests/emdash/official-sites").join(name);
        let output = dir.path().join(name);
        let dry = run(&source, name, &output, true);
        assert_eq!(dry["status"], "dry-run");
        assert!(
            dry["entries"]
                .as_array()
                .unwrap()
                .iter()
                .any(|e| { e["outcome"] == "review" && e["reason"].as_str().unwrap().contains("read-only") })
        );
        assert!(!output.exists());
        assert_eq!(run(&source, name, &output, false)["status"], "written");
        let page = "src/pages/index.astro";
        assert_eq!(
            std::fs::read(output.join(page)).unwrap(),
            std::fs::read(source.join(page)).unwrap()
        );
        assert!(!output.join("seed").exists());
        assert_eq!(run(&source, name, &output, false)["status"], "refused");
    }
    let source = dir.path().join("custom");
    std::fs::create_dir_all(source.join("src/pages")).unwrap();
    std::fs::write(source.join("src/pages/index.astro"), "<main>Hello</main>").unwrap();
    std::fs::write(source.join(".env"), "PRIVATE=local-test").unwrap();
    std::fs::write(source.join("astro.config.mjs"), "throw Error()").unwrap();
    std::fs::write(
        source.join("src/middleware.ts"),
        "export const onRequest = () => new Response()",
    )
    .unwrap();
    let output = dir.path().join("refused");
    assert_eq!(
        run(&source, "starter", &output, false)["errors"][0]["pointer"],
        "/src/middleware.ts"
    );
    assert!(!output.exists());
}

#[test]
fn emdash_frontend_sends_wordpress_links_to_astro() {
    let dir = tempfile::tempdir().unwrap();
    let app = dir.path().join("imported");
    let run = |options: &[&str]| {
        Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"))
            .args(["--from", "emdash", "content"])
            .arg(repo().join("tests/emdash/official-sites/blog/seed/seed.json"))
            .arg("--out")
            .arg(&app)
            .args(options)
            .output()
            .unwrap()
    };
    for options in [
        &["--frontend"][..],
        &["--frontend", "--dry-run"],
        &["--frontend", "https://one.example", "--frontend", "https://two.example"],
    ] {
        assert_eq!(run(options).status.code(), Some(2));
    }
    let refused = run(&["--frontend", "https://blog.example/path"]);
    assert_eq!(refused.status.code(), Some(1));
    let failure: Value = serde_json::from_slice(&refused.stdout).unwrap();
    assert_eq!(failure["errors"][0]["pointer"], "/frontend");
    let plan = run(&["--dry-run", "--frontend", "https://blog.example/"]);
    assert!(plan.status.success(), "{}", String::from_utf8_lossy(&plan.stdout));
    assert!(!app.exists());
    let saved = run(&["--frontend", "https://blog.example"]);
    assert!(saved.status.success(), "{}", String::from_utf8_lossy(&saved.stdout));
    let plan: Value = serde_json::from_slice(&plan.stdout).unwrap();
    let saved: Value = serde_json::from_slice(&saved.stdout).unwrap();
    assert_eq!(plan["entries"], saved["entries"]);
    let links = run_php(
        &build_fixture(&app),
        r#"
        $post = get_page_by_path('building-for-the-long-term', OBJECT, 'post');
        $page = get_page_by_path('about');
        $links = [
            get_permalink($post),
            get_permalink($page),
            get_preview_post_link($post),
            get_preview_post_link($page, ['mode' => 'compact']),
            get_preview_post_link($page, [], 'http://blog.example.other/own/'),
        ];
        update_option('page_on_front', $page->ID);
        update_option('show_on_front', 'page');
        $links[] = get_permalink($page);
        echo json_encode($links);
        "#,
        &Value::Null,
    );
    assert_eq!(
        links,
        json!([
            "https://blog.example/posts/building-for-the-long-term/",
            "https://blog.example/pages/about/",
            "https://blog.example/posts/building-for-the-long-term/?preview=true",
            "https://blog.example/pages/about/?mode=compact&preview=true",
            "http://blog.example.other/own/?preview=true",
            "https://blog.example/"
        ])
    );
}
