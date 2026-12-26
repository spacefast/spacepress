//! Prepare a separate Astro frontend without executing the source project's config or scripts.
use crate::config::{Entry, Failure, Report, entry, fail, io};
use crate::project;
use serde_json::json;
use std::collections::BTreeMap;
use std::fs;
use std::path::Path;
use std::process::ExitCode;

const USAGE: &str = "usage: spacepress-migrate --from emdash theme <project> --template <blog|starter|blank|marketing|portfolio> --adapter <spacepress-astro.tgz> --out <new-dir> [--dry-run]";

pub fn cli(args: &[String]) -> ExitCode {
    let [source, template, name, adapter, archive, flag, output, options @ ..] = args else {
        eprintln!("{USAGE}");
        return ExitCode::from(2);
    };
    if template != "--template"
        || adapter != "--adapter"
        || flag != "--out"
        || [source, name, archive, output]
            .iter()
            .any(|arg| arg.is_empty() || arg.starts_with('-'))
        || !(options.is_empty() || options == ["--dry-run"])
    {
        eprintln!("{USAGE}");
        return ExitCode::from(2);
    }
    let out = Path::new(output);
    let mut report = Report::new("emdash");
    match project::unused_output(out)
        .and_then(|()| candidate(Path::new(source), name, Path::new(archive), &mut report.entries))
        .and_then(|files| {
            if options.is_empty() {
                project::write(out, &files)
            } else {
                Ok(())
            }
        }) {
        Ok(()) => report.status = if options.is_empty() { "written" } else { "dry-run" },
        Err(error) => report.errors.push(error),
    }
    report.emit()
}

// Use the same reviewed configurations as the official-source builds. Never take
// an Astro config, environment file or installation hook from the input.
fn candidate(
    root: &Path,
    template: &str,
    archive: &Path,
    entries: &mut Vec<Entry>,
) -> Result<BTreeMap<String, Vec<u8>>, Failure> {
    macro_rules! profile {
        ($name:literal) => {
            include_str!(concat!(
                "../../tests/emdash/official-sites/",
                $name,
                "/astro.config.mjs"
            ))
        };
    }
    let config = match template {
        "blank" => profile!("blank"),
        "blog" => profile!("blog"),
        "starter" => profile!("starter"),
        "marketing" => profile!("marketing"),
        "portfolio" => profile!("portfolio"),
        _ => return Err(fail("/template", "choose blog, starter, blank, marketing or portfolio")),
    };
    let root = root.canonicalize().map_err(io)?;
    let mut files = BTreeMap::new();
    for dir in ["src", "public", "emdash-env.d.ts"] {
        for relative in project::files_under(&root, Path::new(dir))? {
            let path = relative.to_str().ok_or_else(|| fail("", "file paths must be UTF-8"))?;
            if relative
                .iter()
                .any(|part| (part.to_string_lossy().starts_with('.') && part != ".gitkeep") || part == "node_modules")
                || path.starts_with("src/middleware.")
                || path.starts_with("src/middleware/")
            {
                return Err(fail(
                    &format!("/{path}"),
                    "review middleware or hidden files before importing the frontend",
                ));
            }
            files.insert(path.to_owned(), fs::read(root.join(relative)).map_err(io)?);
        }
    }
    if !files.contains_key("src/pages/index.astro") {
        return Err(fail(
            "/src/pages/index.astro",
            "expected the home page of an EmDash Astro template",
        ));
    }
    if !archive.symlink_metadata().map_err(io)?.is_file() {
        return Err(fail("/adapter", "provide a local SpacePress Astro package archive"));
    }
    let package = fs::read(archive).map_err(io)?;
    if !package.starts_with(&[0x1f, 0x8b, 0x08]) {
        return Err(fail("/adapter", "expected the gzip package produced by npm pack"));
    }
    files.insert("spacepress-astro.tgz".into(), package);
    let mut dependencies = json!({
        "@astrojs/node": "11.1.5", "astro": "7.4.5",
        "@spacepress/astro": "file:./spacepress-astro.tgz",
    });
    let fonts: &[&str] = match template {
        "marketing" => {
            dependencies["astro-iconset"] = "0.0.4".into();
            dependencies["@iconify-json/ph"] = "1.2.2".into();
            &["inter", "instrument-serif"]
        }
        "portfolio" => &["host-grotesk", "fragment-mono"],
        "blank" => &[],
        _ => &["inter", "jetbrains-mono"],
    };
    for font in fonts {
        dependencies[format!("@fontsource/{font}")] = "5.3.0".into();
    }
    if !fonts.is_empty() {
        files.insert(
            "fonts.mjs".into(),
            include_bytes!("../../tests/emdash/official-sites/fonts.mjs").to_vec(),
        );
    }
    files.insert(
        "astro.config.mjs".into(),
        config.replace("../fonts.mjs", "./fonts.mjs").into_bytes(),
    );
    let manifest = json!({
        "name":format!("spacepress-{template}"), "private":true, "type":"module",
        "engines":{"node":">=22.23.4"},
        "scripts":{"dev":"astro dev","build":"astro build","start":"node dist/server/entry.mjs"},
        "dependencies":dependencies,
    });
    files.insert("package.json".into(), format!("{manifest:#}\n").into_bytes());
    entries.push(entry(
        "/src",
        "copied",
        "kept the Astro theme source and public assets. Review the copied code before building",
    ));
    entries.push(entry(
        "/astro.config.mjs",
        "mapped",
        format!("selected the {template} SpacePress Astro preset. Point SP_URL at the converted WordPress backend"),
    ));
    entries.push(entry(
        "/src/pages",
        "review",
        "signed previews are read-only. Set --frontend on the content import and open /_emdash/admin/edit on the Astro host to edit marked fields in Space Canvas",
    ));
    entries.push(entry("/package.json", "review", "port any custom dependencies, plugins, access rules and hosting settings. The original configuration and installation scripts are excluded"));
    Ok(files)
}
