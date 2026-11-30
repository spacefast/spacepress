//! A folder of Markdown files and nothing else builds as a SpacePress site (src/markdown_site.rs):
//! no `spacepress.config.ts`, no `package.json`, no `sp/`, and nothing in the folder runs as code.

use std::path::Path;
use std::process::Command;

fn first() -> Command {
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
}

fn text(bytes: &[u8]) -> String {
    String::from_utf8_lossy(bytes).into_owned()
}

#[test]
fn a_folder_of_markdown_builds_as_a_site_of_wordpress_pages() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("field-notes");
    std::fs::create_dir_all(project.join("guides")).unwrap();
    std::fs::create_dir_all(project.join("img")).unwrap();
    std::fs::write(
        project.join("index.md"),
        "# Field notes\n\nRead the [guide](guides/setup.md).\n",
    )
    .unwrap();
    std::fs::write(
        project.join("guides/setup.md"),
        "---\ntitle: Setup\nlayout: post\n---\n![map](../img/map.png)\n",
    )
    .unwrap();
    std::fs::write(project.join("img/map.png"), b"\x89PNG\r\n\x1a\n").unwrap();
    std::fs::write(project.join("notes.txt"), "never published").unwrap();

    let check = first().args(["check", "--json"]).arg(&project).output().unwrap();
    assert!(check.status.success(), "{}{}", text(&check.stdout), text(&check.stderr));

    let out = first().arg("build").arg(&project).output().unwrap();
    assert!(out.status.success(), "{}", text(&out.stderr));
    // Nothing is written into the folder but SpacePress's generated and build folders.
    assert!(!project.join("spacepress.config.ts").exists());
    assert!(!project.join("sp/app").exists());
    let plugin = project.join("sp/dist/wp-content/plugins/spacepress-app-field-notes");
    let schema = std::fs::read_to_string(plugin.join("sp/app/schema.php")).unwrap();
    for needle in [
        "'path' => '/', 'slug' => 'home', 'title' => 'Field notes'",
        "'path' => '/guides/setup', 'slug' => 'setup', 'title' => 'Setup'",
    ] {
        assert!(schema.contains(needle), "{needle} in {schema}");
    }
    let bodies = std::fs::read_to_string(plugin.join("sp/app/content.php")).unwrap();
    assert!(bodies.contains("[guide](/guides/setup)"), "{bodies}");
    assert!(bodies.contains("![map](/img/map.png)"), "{bodies}");
    assert!(plugin.join("public/img/map.png").is_file(), "the linked image ships");
    assert!(
        !plugin.join("public/notes.txt").exists(),
        "an unlinked file never ships"
    );

    // A second build of the unchanged folder plans no new migration.
    let again = first().arg("build").arg(&project).output().unwrap();
    assert!(again.status.success(), "{}", text(&again.stderr));
    assert!(
        !text(&again.stdout).contains("new migrations"),
        "{}",
        text(&again.stdout)
    );
}

#[test]
fn a_folder_with_nothing_to_build_says_what_to_add() {
    let dir = tempfile::tempdir().unwrap();
    std::fs::write(dir.path().join("notes.txt"), "").unwrap();
    let out = first().arg("build").arg(dir.path()).output().unwrap();
    assert_eq!(out.status.code(), Some(1));
    let stderr = text(&out.stderr);
    assert!(stderr.starts_with("error[") || stderr.starts_with("error:"), "{stderr}");
    assert!(stderr.contains("nothing to build in"), "{stderr}");
    assert!(stderr.contains("put the app in sp/"), "{stderr}");
    assert!(stderr.contains("Markdown files"), "{stderr}");
    assert!(
        Path::new(dir.path()).read_dir().unwrap().count() == 1,
        "nothing written"
    );
}

/// An app in `sp/` with no `spacepress.config.ts` and no `package.json` builds with every default:
/// it is named after its folder, lives in `sp/`, and no config file is written for it (`.sp/` is the
/// usual plugin download cache).
#[test]
fn an_app_in_sp_builds_with_no_config_and_no_package_json() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("Field Notes");
    std::fs::create_dir_all(project.join("sp/app")).unwrap();
    std::fs::write(
        project.join("sp/schema.ts"),
        "import { collection, f } from \"spacepress\";\nexport const notes = collection({ title: f.text() });\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        "export default function Home() {\n  return <h1>Hello</h1>;\n}\n",
    )
    .unwrap();
    let out = first().args(["build", "--quiet"]).arg(&project).output().unwrap();
    assert!(out.status.success(), "{}", text(&out.stderr));
    let plugin = project.join("sp/dist/wp-content/plugins/spacepress-app-field-notes/sp/app/schema.php");
    assert!(plugin.is_file(), "named after its folder: {}", plugin.display());
    let schema = std::fs::read_to_string(&plugin).unwrap();
    assert!(schema.contains("'name' => 'field-notes',"), "{schema}");
    assert!(schema.contains("'notes' => ["), "{schema}");
    let mut top: Vec<String> = std::fs::read_dir(&project)
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    top.sort();
    assert_eq!(top, [".sp", "sp"], "no spacepress.config.ts or package.json written");
    // A second build has nothing new to migrate.
    let again = first().arg("build").arg(&project).output().unwrap();
    assert!(again.status.success(), "{}", text(&again.stderr));
    assert!(
        !text(&again.stdout).contains("new migrations"),
        "{}",
        text(&again.stdout)
    );
}
