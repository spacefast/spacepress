//! Run the optional site asset build on the author machine before compilation or capture.
//!
//! The build is `packages/frontend` (Vite, Rolldown and Tailwind), shipped inside this binary: a
//! project needs no `@spacepress/frontend` dependency of its own. Its third-party packages are
//! installed once per machine from the package's own lockfile into a cache directory named by the
//! hash of those files ([`toolchain`]), never into the project. The project installs only what its
//! browser code imports (React, Motion, ...).
use crate::diag::{Diag, Result, Span};
use std::fs::{File, OpenOptions};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

/// `packages/frontend` as the binary carries it: the files an install of the package has,
/// plus the React adapter for `@spacepress/ui` (`ui/index.mjs`) so islands can import
/// `spacepress/ui` or `@spacepress/ui` without a separate install.
const PACKAGE: &[(&str, &str)] = &[
    ("package.json", include_str!("../packages/frontend/package.json")),
    (
        "package-lock.json",
        include_str!("../packages/frontend/package-lock.json"),
    ),
    ("src/index.mjs", include_str!("../packages/frontend/src/index.mjs")),
    ("src/index.d.ts", include_str!("../packages/frontend/src/index.d.ts")),
    ("ui/index.mjs", include_str!("../packages/ui/src/index.mjs")),
    (
        "bin/spacepress-frontend.mjs",
        include_str!("../packages/frontend/bin/spacepress-frontend.mjs"),
    ),
    ("LICENSE", include_str!("../packages/frontend/LICENSE")),
];

/// The environment variable that points the toolchain at a directory of its own: tests and CI
/// machines that keep one between runs. Unset, it lives in the user's cache directory.
const CACHE_ENV: &str = "SP_FRONTEND_CACHE";

fn error(message: String) -> Diag {
    Diag::new(Span::NONE, message).code(crate::diag::Code::Import)
}

/// The Node.js the frontend build runs on (`PATH`'s `node`), checked against the embedded
/// package's `engines.node` before anything is installed or imported, so an old Node is reported
/// as such and never as a missing dependency deep inside Rolldown.
fn check_node() -> Result<String> {
    let out = Command::new("node")
        .args(["-p", "process.version + ' ' + process.platform + ' ' + process.arch + ' ' + (process.report.getReport().header.glibcVersionRuntime ? 'glibc' : 'musl')"])
        .stdin(Stdio::null())
        .output()
        .map_err(|e| error(format!("the frontend build needs Node.js and npm on PATH: {e}")))?;
    if !out.status.success() {
        return Err(error(format!(
            "the frontend build couldn't run Node.js: {}",
            String::from_utf8_lossy(&out.stderr).trim()
        )));
    }
    let report = String::from_utf8_lossy(&out.stdout).trim().to_string();
    let version = report.split(' ').next().unwrap_or_default();
    let manifest: serde_json::Value =
        serde_json::from_str(PACKAGE[0].1).expect("packages/frontend/package.json is JSON");
    let wanted = manifest["engines"]["node"]
        .as_str()
        .expect("packages/frontend declares engines.node");
    if !node_satisfies(version, wanted) {
        return Err(error(format!(
            "the frontend build needs Node.js {wanted}, and `node` on PATH is {version}"
        ))
        .help("Install a newer Node.js (the version in this repository's .node-version works), then run the command again."));
    }
    Ok(report)
}

/// `vX.Y.Z` against the `>=A.B.C` range `packages/frontend` declares.
fn node_satisfies(version: &str, wanted: &str) -> bool {
    let parse = |text: &str| -> Option<(u64, u64, u64)> {
        let mut parts = text.trim().trim_start_matches(['v', '>', '=', ' ']).split('.');
        Some((
            parts.next()?.parse().ok()?,
            parts.next().unwrap_or("0").parse().ok()?,
            parts.next().unwrap_or("0").split(['-', '+']).next()?.parse().ok()?,
        ))
    };
    match (
        parse(version),
        wanted.trim().starts_with(">=").then(|| parse(wanted)).flatten(),
    ) {
        (Some(have), Some(need)) => have >= need,
        _ => false,
    }
}

/// The cache directory: `SP_FRONTEND_CACHE` (made absolute), else `sp/frontend` in the user's cache.
fn cache_root() -> Result<PathBuf> {
    let dir = match std::env::var_os(CACHE_ENV).filter(|s| !s.is_empty()) {
        Some(dir) => PathBuf::from(dir),
        None => std::env::var_os("XDG_CACHE_HOME")
            .filter(|s| !s.is_empty())
            .map(PathBuf::from)
            .or_else(|| std::env::var_os("LOCALAPPDATA").map(PathBuf::from))
            .or_else(|| std::env::var_os("HOME").map(|p| PathBuf::from(p).join(".cache")))
            .ok_or_else(|| error("set XDG_CACHE_HOME to a writable cache directory for the frontend build".into()))?
            .join("sp/frontend"),
    };
    std::path::absolute(&dir).map_err(|e| error(format!("can't use {} for the frontend build: {e}", dir.display())))
}

/// Creates `dir` (and its parents) readable and writable by this user alone.
fn private_dir(dir: &Path) -> std::io::Result<()> {
    let mut builder = std::fs::DirBuilder::new();
    builder.recursive(true);
    #[cfg(unix)]
    std::os::unix::fs::DirBuilderExt::mode(&mut builder, 0o700);
    builder.create(dir)
}

/// Takes group and other write permission off `path` and everything below it (never following a
/// symbolic link).
#[cfg(unix)]
fn owner_only(path: &Path) -> std::io::Result<()> {
    use std::os::unix::fs::PermissionsExt;
    let meta = std::fs::symlink_metadata(path)?;
    if meta.file_type().is_symlink() {
        return Ok(());
    }
    let mode = meta.permissions().mode();
    if mode & 0o022 != 0 {
        std::fs::set_permissions(path, std::fs::Permissions::from_mode(mode & !0o022))?;
    }
    if meta.is_dir() {
        for entry in std::fs::read_dir(path)? {
            owner_only(&entry?.path())?;
        }
    }
    Ok(())
}

/// What runs as code from the cache must be this user's and writable by nobody else: another
/// account that could write there could put code in every later build. Checked on the cache, the
/// entry, and the files that load first.
fn trusted(path: &Path) -> std::result::Result<(), String> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        let meta = std::fs::symlink_metadata(path).map_err(|e| format!("{}: {e}", path.display()))?;
        // This process's user: the owner of a file it creates.
        let uid = tempfile::tempfile()
            .and_then(|f| f.metadata())
            .map(|m| m.uid())
            .map_err(|e| format!("can't tell which user this is: {e}"))?;
        if meta.file_type().is_symlink() {
            return Err(format!("{} is a symbolic link", path.display()));
        }
        if meta.uid() != uid {
            return Err(format!("{} belongs to another user", path.display()));
        }
        if meta.mode() & 0o022 != 0 {
            return Err(format!("{} is writable by other users", path.display()));
        }
    }
    #[cfg(not(unix))]
    let _ = path;
    Ok(())
}

/// The directory holding this binary's frontend build, ready to import: `src/index.mjs` with its
/// pinned dependencies in `node_modules/`. Installed on first use with `npm ci` from the embedded
/// lockfile (no install scripts), checked by importing it once, then reused by every project and
/// every later run on the same Node platform.
pub(crate) fn toolchain() -> Result<PathBuf> {
    use sha2::{Digest, Sha256};
    let platform = check_node()?;
    let cache = cache_root()?;
    let mut hash = Sha256::new();
    for (name, source) in PACKAGE {
        hash.update(name.as_bytes());
        hash.update([0]);
        hash.update(source.as_bytes());
        hash.update([0]);
    }
    // Native packages differ by platform (Lightning CSS, Rolldown, Tailwind's oxide): a cache shared
    // between machines or Node builds keeps one entry each. The Node version is left out.
    hash.update(platform.split_once(' ').map_or("", |(_, rest)| rest).as_bytes());
    let digest: String = hash.finalize().iter().map(|byte| format!("{byte:02x}")).collect();
    let key = &digest[..16];
    let dir = cache.join(key);
    let ready = dir.join(".installed");
    let refuse = |why: String| {
        error(format!("refusing the frontend build cache: {why}")).help(format!(
            "Remove {} (or set {CACHE_ENV} to a directory only you can write), then run the command again.",
            dir.display()
        ))
    };
    let accept = || -> Result<PathBuf> {
        for path in [
            cache.as_path(),
            dir.as_path(),
            &ready,
            &dir.join("src/index.mjs"),
            &dir.join("node_modules"),
        ] {
            trusted(path).map_err(refuse)?;
        }
        Ok(dir.clone())
    };
    if ready.is_file() {
        return accept();
    }
    private_dir(&cache).map_err(|e| error(format!("can't create {}: {e}", cache.display())))?;
    trusted(&cache).map_err(refuse)?;
    // One install at a time per cache; a second process waits for it, then finds it done.
    let mut options = OpenOptions::new();
    options.read(true).write(true).create(true).truncate(false);
    #[cfg(unix)]
    std::os::unix::fs::OpenOptionsExt::mode(&mut options, 0o600);
    let lock = options
        .open(cache.join(format!("{key}.lock")))
        .and_then(|lock| lock.lock().map(|()| lock))
        .map_err(|e| error(format!("can't lock the frontend build cache: {e}")))?;
    if ready.is_file() {
        return accept();
    }
    // A fresh directory each time: an install that was stopped never counts as done. tempfile
    // creates it owner-only.
    let staging = tempfile::Builder::new()
        .prefix(&format!(".{key}-"))
        .tempdir_in(&cache)
        .map_err(|e| error(format!("can't stage the frontend build: {e}")))?;
    for (name, source) in PACKAGE {
        let path = staging.path().join(name);
        private_dir(path.parent().expect("package files are in a directory"))
            .and_then(|()| std::fs::write(&path, source))
            .map_err(|e| error(format!("can't write the frontend build: {e}")))?;
    }
    // npm reads only this install's own settings: no user or global .npmrc, no enclosing workspace
    // or project, and every optional package (native bindings are optional dependencies) whatever
    // the environment says. The registry and proxy still come from the environment.
    let npmrc = staging.path().join(".npmrc");
    let global = staging.path().join(".npmrc-global");
    for file in [&npmrc, &global] {
        std::fs::write(file, "").map_err(|e| error(format!("can't write the frontend build: {e}")))?;
    }
    eprintln!("Installing the frontend build's pinned packages (once per SpacePress version) ...");
    let mut npm = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" });
    for (name, _) in std::env::vars_os() {
        let lower = name.to_string_lossy().to_ascii_lowercase();
        if lower.starts_with("npm_config_")
            && !matches!(
                lower.as_str(),
                "npm_config_registry"
                    | "npm_config_proxy"
                    | "npm_config_https_proxy"
                    | "npm_config_noproxy"
                    | "npm_config_cafile"
                    | "npm_config_cache"
            )
        {
            npm.env_remove(&name);
        }
    }
    let status = npm
        .current_dir(staging.path())
        .env("npm_config_userconfig", &npmrc)
        .env("npm_config_globalconfig", &global)
        .args(["ci", "--prefix"])
        .arg(staging.path())
        .args([
            "--workspaces=false",
            "--include-workspace-root=false",
            "--install-links=false",
            "--omit=dev",
            "--include=optional",
            "--ignore-scripts",
            "--no-audit",
            "--no-fund",
            "--loglevel=error",
        ])
        .stdin(Stdio::null())
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .status()
        .map_err(|e| error(format!("the frontend build needs npm on PATH: {e}")))?;
    if !status.success() {
        return Err(
            error(format!("couldn't install the frontend build's packages ({status})"))
                .help("Check that npm can reach its registry (HTTPS_PROXY for a proxy), then run the command again."),
        );
    }
    // npm can finish with a tree that doesn't load (a native binding it skipped). Load what the
    // build loads before the entry counts as installed.
    let probe = Command::new("node")
        .current_dir(staging.path())
        .args([
            "--input-type=module",
            "--eval",
            "const m = await import(process.argv[1]); await import('lightningcss'); await import('@tailwindcss/oxide'); await import('rolldown'); if (typeof m.buildFrontend !== 'function') process.exit(1);",
        ])
        .arg(file_url(&staging.path().join("src/index.mjs"))?)
        .stdin(Stdio::null())
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .status()
        .map_err(|e| error(format!("can't start Node.js to check the frontend build: {e}")))?;
    if !probe.success() {
        return Err(error(format!(
            "the frontend build's packages installed but don't load ({probe})"
        ))
        .help("A native package for this platform is missing; check npm's output above and run the command again."));
    }
    // npm writes with the process's umask: take write access from everyone but this user, on every
    // file and directory of the entry, before it counts as installed.
    std::fs::write(staging.path().join(".installed"), b"")
        .map_err(|e| error(format!("can't finish the frontend build install: {e}")))?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        owner_only(staging.path())
            .and_then(|()| std::fs::set_permissions(staging.path(), std::fs::Permissions::from_mode(0o700)))
            .map_err(|e| error(format!("can't protect the frontend build: {e}")))?;
    }
    let staged = staging.keep();
    if let Err(e) = std::fs::rename(&staged, &dir) {
        let _ = std::fs::remove_dir_all(&staged);
        if !ready.is_file() {
            return Err(error(format!(
                "can't place the frontend build at {}: {e}",
                dir.display()
            )));
        }
    }
    drop(lock);
    accept()
}

/// A path as the `file:` URL Node's `import()` takes: absolute, percent-encoded (`#`, `?`, spaces).
fn file_url(path: &Path) -> Result<String> {
    let absolute = std::path::absolute(path).map_err(|e| error(format!("{}: {e}", path.display())))?;
    url::Url::from_file_path(&absolute)
        .map(String::from)
        .map_err(|()| error(format!("{} can't be a file URL", absolute.display())))
}

/// `import(...)` of the bundled build, for the scripts below.
pub(crate) fn module_url() -> Result<String> {
    file_url(&toolchain()?.join("src/index.mjs"))
}

/// Builds the project's frontend assets and answers the lock that keeps another build from
/// rewriting them: keep it alive until the caller has read `public/`.
pub(crate) fn prepare_styles(project: &Path) -> Result<Option<File>> {
    if !project.join(crate::layout::CONFIG).is_file() {
        return Ok(None);
    }
    let disk = crate::loader::Disk;
    let root = crate::project_root::ProjectRoot::new(&disk, project).map_err(|e| error(e.to_string()))?;
    let enabled = crate::loader::frontend_enabled(&root.scoped(&disk), project)?;
    let react_islands = crate::loader::react_island_inputs(project)?;
    let layout = crate::layout::Layout::from_project(project)?;
    let stale_islands = project.join(layout.react_islands()).is_file();
    if !enabled && react_islands.is_empty() && !stale_islands {
        return Ok(None);
    }
    let guard = (|| -> std::io::Result<File> {
        let state = project.join(".sp");
        std::fs::create_dir_all(&state)?;
        let lock = OpenOptions::new()
            .read(true)
            .write(true)
            .create(true)
            .truncate(false)
            .open(state.join("frontend.lock"))?;
        lock.try_lock().map_err(std::io::Error::other)?;
        Ok(lock)
    })()
    .map_err(|e| error(format!("can't lock frontend assets for this build: {e}")))?;
    if !react_islands.is_empty() || stale_islands {
        build_react_islands(project, layout.root(), &react_islands)?;
    }
    if !enabled {
        return Ok(Some(guard));
    }
    // The app directory as the compiler resolved and checked it: every build below writes its
    // metadata under `<dir>/_generated/`.
    let browser = crate::layout::Browser::from_fs(&root.scoped(&disk), &project.join(crate::layout::CONFIG))?;
    match &browser {
        crate::layout::Browser::Entries(entries) if std::env::var_os(DEV_SERVES_ENTRIES).is_none() => {
            build_entries(project, layout.root(), entries)?
        }
        crate::layout::Browser::Entries(_) => {}
        crate::layout::Browser::Off => rebuild_entries(project, layout.root())?,
    }
    let styles = crate::loader::stylesheet_inputs(project)?;
    if styles.is_empty() && !project.join(layout.frontend_styles()).is_file() {
        // The browser entries were just rebuilt into public/: the lock still covers reading them.
        return Ok(Some(guard));
    }

    let input =
        serde_json::to_vec(&serde_json::json!({ "styles": styles, "dir": layout.root(), "module": module_url()? }))
            .expect("paths are strings");
    let mut child = Command::new("node")
        .current_dir(project)
        .args([
            "--input-type=module",
            "--eval",
            r#"
import { readFileSync } from 'node:fs';
const payload = JSON.parse(readFileSync(0, 'utf8'));
const { buildStyles } = await import(payload.module);
await buildStyles({ root: process.cwd(), styles: payload.styles, dir: payload.dir });
"#,
        ])
        .stdin(Stdio::piped())
        .stdout(Stdio::inherit())
        .stderr(Stdio::inherit())
        .spawn()
        .map_err(|e| error(format!("can't start the frontend build with Node.js: {e}")))?;
    let write = child.stdin.take().expect("stdin is piped").write_all(&input);
    let status = child
        .wait()
        .map_err(|e| error(format!("can't wait for the frontend build: {e}")))?;
    if !status.success() {
        return Err(error(format!("frontend build failed ({status})"))
            .help("Install the project's own dependencies (what its stylesheets and browser code import), and check the output above."));
    }
    write.map_err(|e| error(format!("can't send stylesheet imports to the frontend build: {e}")))?;
    Ok(Some(guard))
}

/// `spacepress dev` sets this for the builds it runs: it serves the browser entries' sources through
/// Vite, so rebuilding their bundle on every save would be wasted work.
pub(crate) const DEV_SERVES_ENTRIES: &str = "SP_DEV_SERVES_FRONTEND";

/// Bundles discovered Tier 3 `"use client"` React 19 islands into `public/spacepress-islands/`
/// (plus optional build-time `renderToString` SSR and Gutenberg editor bundles) and writes
/// `<dir>/_generated/react-islands.json`.
fn build_react_islands(project: &Path, dir: &str, islands: &[crate::loader::ReactIslandInput]) -> Result<()> {
    let input = serde_json::to_vec(&serde_json::json!({
        "dir": dir,
        "islands": islands,
        "module": module_url()?,
    }))
    .expect("react island inputs are JSON");
    let mut child = Command::new("node")
        .current_dir(project)
        .args([
            "--input-type=module",
            "--eval",
            r#"
import { readFileSync } from 'node:fs';
const payload = JSON.parse(readFileSync(0, 'utf8'));
const { buildReactIslands } = await import(payload.module);
await buildReactIslands({ root: process.cwd(), dir: payload.dir, islands: payload.islands, logLevel: 'warn' });
"#,
        ])
        .stdin(Stdio::piped())
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .spawn()
        .map_err(|e| error(format!("can't start the React islands build with Node.js: {e}")))?;
    let write = child.stdin.take().expect("stdin is piped").write_all(&input);
    let status = child
        .wait()
        .map_err(|e| error(format!("can't wait for the React islands build: {e}")))?;
    if !status.success() {
        return Err(error(format!("React islands build failed ({status})")).help(
            "Install the project's React and UI dependencies (`react`, `react-dom`, and any npm packages your \"use client\" islands import), then run the command again.",
        ));
    }
    write.map_err(|e| error(format!("can't send React island inputs to the frontend build: {e}")))?;
    Ok(())
}

/// `defineConfig({ browser })`'s entries, built into `public/spacepress-assets/` with their
/// metadata in `<dir>/_generated/frontend.ts`, before anything reads them.
fn build_entries(project: &Path, dir: &str, entries: &[(String, String)]) -> Result<()> {
    let entries: serde_json::Map<String, serde_json::Value> = entries
        .iter()
        .map(|(name, file)| (name.clone(), file.clone().into()))
        .collect();
    let status = Command::new("node")
        .current_dir(project)
        .args([
            "--input-type=module",
            "--eval",
            r#"
const { buildFrontend } = await import(process.env.SP_FRONTEND_MODULE);
await buildFrontend({ root: process.cwd(), dir: process.env.SP_FRONTEND_DIR, entries: JSON.parse(process.env.SP_FRONTEND_ENTRIES), logLevel: 'warn' });
"#,
        ])
        .env("SP_FRONTEND_MODULE", module_url()?)
        .env("SP_FRONTEND_DIR", dir)
        .env("SP_FRONTEND_ENTRIES", serde_json::Value::Object(entries).to_string())
        .stdin(Stdio::null())
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .status()
        .map_err(|e| error(format!("can't start the frontend build with Node.js: {e}")))?;
    if !status.success() {
        return Err(error(format!("the browser entries could not be built ({status})"))
            .help("Fix the error above. The entries' own imports (React, Motion, ...) come from the project's node_modules: install them."));
    }
    Ok(())
}

/// The browser entries `@spacepress/frontend` built in this project before (`.sp/frontend-dev.json`
/// records them), built again before anything reads `public/spacepress-assets`: `spacepress dev` never
/// rewrites that bundle, so a `build`, `push` or `export` after a dev session would otherwise ship
/// the one from before the session's edits. A project with no record (a fresh checkout) is left to
/// its own build script, as before. A project whose config names its entries builds them instead
/// ([`build_entries`]).
fn rebuild_entries(project: &Path, dir: &str) -> Result<()> {
    if std::env::var_os(DEV_SERVES_ENTRIES).is_some() || !project.join(".sp/frontend-dev.json").is_file() {
        return Ok(());
    }
    let status = Command::new("node")
        .current_dir(project)
        .args([
            "--input-type=module",
            "--eval",
            r#"
const { rebuildFrontend } = await import(process.env.SP_FRONTEND_MODULE);
await rebuildFrontend({ root: process.cwd(), dir: process.env.SP_FRONTEND_DIR });
"#,
        ])
        .env("SP_FRONTEND_MODULE", module_url()?)
        .env("SP_FRONTEND_DIR", dir)
        .stdin(Stdio::null())
        // The command's own standard output is its report (`built … -> …`); Vite's goes to stderr.
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .status()
        .map_err(|e| error(format!("can't start the frontend build with Node.js: {e}")))?;
    if !status.success() {
        return Err(error(format!("the browser entries in public/spacepress-assets could not be rebuilt ({status})"))
            .help("Fix the error above, or run the project's own frontend build. The existing bundle may be older than the sources."));
    }
    Ok(())
}

/// `spacepress frontend [dir]`: the step `build`, `push` and `export` run first, on its own. It
/// writes `public/spacepress-assets/`, `public/spacepress-styles/` and their metadata in
/// `<dir>/_generated/`, so an editor resolves the generated `frontend` import before a build.
pub(crate) fn cli(args: &[String]) -> std::process::ExitCode {
    let project = match args {
        [] => PathBuf::from("."),
        [dir] if !dir.starts_with('-') => PathBuf::from(dir),
        _ => {
            eprintln!("usage: spacepress frontend [dir]");
            return std::process::ExitCode::from(2);
        }
    };
    let project = match project.canonicalize() {
        Ok(project) => project,
        Err(e) => {
            eprintln!("{}: {e}", project.display());
            return std::process::ExitCode::from(2);
        }
    };
    match prepare_styles(&project) {
        Ok(Some(_)) => std::process::ExitCode::SUCCESS,
        Ok(None) => {
            eprintln!(
                "spacepress frontend: nothing to build. Set `browser: true` in {} to build browser/index.ts and the plain stylesheets pages import.",
                crate::layout::CONFIG
            );
            std::process::ExitCode::FAILURE
        }
        Err(d) => {
            eprint!("{}", crate::diag::render(&d, &project));
            std::process::ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// The engines check compares numbers, not strings: 22.9 is older than 22.23.4.
    #[test]
    fn node_versions_compare_against_the_package_range() {
        for (version, ok) in [
            ("v22.23.4", true),
            ("v22.23.5", true),
            ("v24.1.0", true),
            ("v22.23.1", false),
            ("v22.9.0", false),
            ("v18.19.0", false),
            ("v26.0.0-nightly2026", true),
            ("garbage", false),
        ] {
            assert_eq!(node_satisfies(version, ">=22.23.4"), ok, "{version}");
        }
        assert!(
            !node_satisfies("v22.23.4", "^22"),
            "an unsupported range shape is refused"
        );
    }

    /// A cache path with `#`, `?` or spaces, relative or absolute, is a file URL Node imports.
    #[test]
    fn module_paths_become_absolute_percent_encoded_file_urls() {
        let url = file_url(Path::new("cache#1/a b?/src/index.mjs")).unwrap();
        let parsed = url::Url::parse(&url).unwrap();
        assert_eq!(parsed.scheme(), "file");
        assert_eq!(parsed.fragment(), None);
        assert_eq!(parsed.query(), None);
        assert_eq!(
            parsed.to_file_path().unwrap(),
            std::env::current_dir().unwrap().join("cache#1/a b?/src/index.mjs")
        );
    }
}
