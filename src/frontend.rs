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

/// `packages/frontend` as the binary carries it: the files an install of the package has.
const PACKAGE: &[(&str, &str)] = &[
    ("package.json", include_str!("../packages/frontend/package.json")),
    (
        "package-lock.json",
        include_str!("../packages/frontend/package-lock.json"),
    ),
    ("src/index.mjs", include_str!("../packages/frontend/src/index.mjs")),
    ("src/index.d.ts", include_str!("../packages/frontend/src/index.d.ts")),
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

/// The directory holding this binary's frontend build, ready to import: `src/index.mjs` with its
/// pinned dependencies in `node_modules/`. Installed on first use with `npm ci` from the embedded
/// lockfile (no install scripts), then reused by every project and every later run.
pub(crate) fn toolchain() -> Result<PathBuf> {
    use sha2::{Digest, Sha256};
    let cache = match std::env::var_os(CACHE_ENV).filter(|s| !s.is_empty()) {
        Some(dir) => PathBuf::from(dir),
        None => std::env::var_os("XDG_CACHE_HOME")
            .filter(|s| !s.is_empty())
            .map(PathBuf::from)
            .or_else(|| std::env::var_os("LOCALAPPDATA").map(PathBuf::from))
            .or_else(|| std::env::var_os("HOME").map(|p| PathBuf::from(p).join(".cache")))
            .ok_or_else(|| error("set XDG_CACHE_HOME to a writable cache directory for the frontend build".into()))?
            .join("sp/frontend"),
    };
    let mut hash = Sha256::new();
    for (name, source) in PACKAGE {
        hash.update(name.as_bytes());
        hash.update([0]);
        hash.update(source.as_bytes());
        hash.update([0]);
    }
    let digest: String = hash.finalize().iter().map(|byte| format!("{byte:02x}")).collect();
    let dir = cache.join(&digest[..16]);
    let ready = dir.join(".installed");
    if ready.is_file() {
        return Ok(dir);
    }
    std::fs::create_dir_all(&cache).map_err(|e| error(format!("can't create {}: {e}", cache.display())))?;
    // One install at a time per cache; a second process waits for it, then finds it done.
    let lock = OpenOptions::new()
        .read(true)
        .write(true)
        .create(true)
        .truncate(false)
        .open(cache.join(format!("{}.lock", &digest[..16])))
        .and_then(|lock| lock.lock().map(|()| lock))
        .map_err(|e| error(format!("can't lock the frontend build cache: {e}")))?;
    if ready.is_file() {
        return Ok(dir);
    }
    // A fresh directory each time: an install that was stopped never counts as done.
    let staging = tempfile::Builder::new()
        .prefix(&format!(".{}-", &digest[..16]))
        .tempdir_in(&cache)
        .map_err(|e| error(format!("can't stage the frontend build: {e}")))?;
    for (name, source) in PACKAGE {
        let path = staging.path().join(name);
        std::fs::create_dir_all(path.parent().expect("package files are in a directory"))
            .and_then(|()| std::fs::write(&path, source))
            .map_err(|e| error(format!("can't write the frontend build: {e}")))?;
    }
    eprintln!("Installing the frontend build's pinned packages (once per SpacePress version) ...");
    let status = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .current_dir(staging.path())
        .args([
            "ci",
            "--omit=dev",
            "--ignore-scripts",
            "--no-audit",
            "--no-fund",
            "--loglevel=error",
        ])
        .stdin(Stdio::null())
        .stdout(std::io::stderr())
        .stderr(Stdio::inherit())
        .status()
        .map_err(|e| error(format!("the frontend build needs Node.js 22+ and npm: {e}")))?;
    if !status.success() {
        return Err(
            error(format!("couldn't install the frontend build's packages ({status})"))
                .help("Check that npm can reach its registry (HTTPS_PROXY for a proxy), then run the command again."),
        );
    }
    std::fs::write(staging.path().join(".installed"), b"")
        .map_err(|e| error(format!("can't finish the frontend build install: {e}")))?;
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
    Ok(dir)
}

/// `import(...)` of the bundled build, for the scripts below.
pub(crate) fn module_url() -> Result<String> {
    let index = toolchain()?.join("src/index.mjs");
    Ok(format!("file://{}", index.to_string_lossy().replace('\\', "/")))
}

/// Builds the project's frontend assets and answers the lock that keeps another build from
/// rewriting them: keep it alive until the caller has read `public/`.
pub(crate) fn prepare_styles(project: &Path) -> Result<Option<File>> {
    if !project.join(crate::layout::CONFIG).is_file() {
        return Ok(None);
    }
    let disk = crate::loader::Disk;
    let root = crate::project_root::ProjectRoot::new(&disk, project).map_err(|e| error(e.to_string()))?;
    if !crate::loader::frontend_enabled(&root.scoped(&disk), project)? {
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
    let browser = crate::layout::Browser::from_fs(&root.scoped(&disk), &project.join(crate::layout::CONFIG))?;
    match &browser {
        crate::layout::Browser::Entries(entries) if std::env::var_os(DEV_SERVES_ENTRIES).is_none() => {
            build_entries(project, entries)?
        }
        crate::layout::Browser::Entries(_) => {}
        crate::layout::Browser::Off => rebuild_entries(project)?,
    }
    let layout = crate::layout::Layout::from_project(project)?;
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

/// `defineConfig({ browser })`'s entries, built into `public/spacepress-assets/` with their
/// metadata in `<dir>/_generated/frontend.ts`, before anything reads them.
fn build_entries(project: &Path, entries: &[(String, String)]) -> Result<()> {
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
await buildFrontend({ root: process.cwd(), entries: JSON.parse(process.env.SP_FRONTEND_ENTRIES), logLevel: 'warn' });
"#,
        ])
        .env("SP_FRONTEND_MODULE", module_url()?)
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
fn rebuild_entries(project: &Path) -> Result<()> {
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
await rebuildFrontend({ root: process.cwd() });
"#,
        ])
        .env("SP_FRONTEND_MODULE", module_url()?)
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
