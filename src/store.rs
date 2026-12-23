//! The build store: immutable, content-addressed compiled builds on disk.
//!
//! ```text
//! <root>/runtime/<revision>/   spacepress-loader.php, spacepress-runtime/, spacepress-identity/, spacepress-admin/
//! <root>/app/<hash>/           the app tree compile_sources writes, minus the runtime plugins
//! <root>/build/<id>.json       BuildManifest; <id> is the SHA-256 of these bytes
//! <root>/baseline/<id>/        what the next compile needs from build <id> apart from its code:
//!                              snapshot.json, migrations/, storage.json, and hashes.json (each
//!                              file's SHA-256). Kept apart so a lost app tree can be rebuilt
//! <root>/ready/<id>.json       written by the loader once the build initialized on this site
//! ```
//!
//! Everything is written below `<root>/.tmp/` and renamed into place, then never edited, so file
//! paths stay valid for the opcode cache. Writers and the collector hold `flock(<root>/.lock)`,
//! the same lock `SpacePress\Loader\Store` takes in PHP.
use crate::{
    bundle,
    diag::{Diag, Span},
};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeSet,
    fs,
    path::{Path, PathBuf},
};

mod browser_assets;
pub use browser_assets::{BrowserAsset, BrowserAssets};

pub const FORMAT: &str = "spacepress.build.v1";

/// One build: which runtime tree and which app tree a request mounts.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct BuildManifest {
    pub format: String,
    /// The app name (`spacepress-app-<name>`).
    pub name: String,
    /// The compiler's Cargo version.
    pub compiler: String,
    /// `runtime/<revision>/`
    pub runtime: String,
    /// `app/<hash>/`
    pub app: String,
    /// Mount `spacepress-identity` (the app has an auth collection).
    pub identity: bool,
    /// Mount `spacepress-admin`.
    pub admin: bool,
    /// The app's schema snapshot, relative to the store root.
    pub snapshot: String,
    /// The generated client directory, relative to the store root, when the app has one.
    pub client: Option<String>,
    /// `sealed: true` in the config: the only plugin slugs a host lets load, so it can enforce the
    /// list before any plugin loads (docs/sealed.md). Absent when the app isn't sealed.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub sealed: Option<Vec<String>>,
    /// The build whose snapshot and migrations this one was compiled against; null for a first build.
    #[serde(default)]
    pub baseline: Option<String>,
    /// What the build stores and how (`crate::storage`), relative to the store root.
    #[serde(default)]
    pub storage: Option<String>,
    /// The names of the jobs the app declares, sorted.
    #[serde(default)]
    pub jobs: Vec<String>,
    /// The oldest WordPress the build's runtime supports.
    #[serde(default)]
    pub wordpress: Option<String>,
}

#[derive(Clone, Debug)]
pub struct StoredBuild {
    pub build_id: String,
    pub runtime_revision: String,
    pub app_hash: String,
    pub manifest: BuildManifest,
}

fn failure(message: impl Into<String>) -> Diag {
    Diag::new(Span::NONE, message)
}

fn io(context: &str) -> impl Fn(std::io::Error) -> Diag + '_ {
    move |error| failure(format!("build store: {context}: {error}"))
}

/// Build IDs, revisions and app hashes are lowercase SHA-256 hex.
pub fn valid_id(id: &str) -> bool {
    id.len() == 64 && crate::is_lower_hex(id)
}

/// The ID a store entry's file name carries: the name without a `.json` or `.php` suffix.
fn id_of(name: &str) -> &str {
    name.strip_suffix(".json")
        .or_else(|| name.strip_suffix(".php"))
        .unwrap_or(name)
}

/// Paths and bytes, in path order: the same digest for the same tree wherever it is written.
fn digest<'a>(files: impl IntoIterator<Item = (&'a str, &'a [u8])>) -> String {
    let mut sorted: Vec<_> = files.into_iter().collect();
    sorted.sort_by(|a, b| a.0.cmp(b.0));
    let mut hash = Sha256::new();
    for (path, bytes) in sorted {
        hash.update(path.as_bytes());
        hash.update([0]);
        hash.update((bytes.len() as u64).to_be_bytes());
        hash.update(bytes);
    }
    crate::hex(hash.finalize())
}

fn tree_digest(files: &[(String, Vec<u8>)]) -> String {
    digest(files.iter().map(|(p, b)| (p.as_str(), b.as_slice())))
}

pub(crate) fn tree_files(root: &Path) -> std::io::Result<Vec<(String, Vec<u8>)>> {
    fn walk(root: &Path, dir: &Path, out: &mut Vec<(String, Vec<u8>)>) -> std::io::Result<()> {
        for entry in fs::read_dir(dir)? {
            let entry = entry?;
            let kind = entry.file_type()?;
            let path = entry.path();
            if kind.is_dir() {
                walk(root, &path, out)?;
            } else if kind.is_file() {
                let rel = path
                    .strip_prefix(root)
                    .expect("below root")
                    .to_string_lossy()
                    .replace('\\', "/");
                out.push((rel, fs::read(&path)?));
            } else {
                return Err(std::io::Error::other(format!("{} is not a file", path.display())));
            }
        }
        Ok(())
    }
    let mut out = Vec::new();
    walk(root, root, &mut out)?;
    Ok(out)
}

/// The revision of the resolved PHP runtime tree.
pub(crate) fn try_runtime_revision() -> std::io::Result<String> {
    let tree = crate::emit::runtime_tree()?;
    Ok(tree_digest(&tree))
}

/// The revision of the resolved PHP runtime tree; panics when the runtime assets are missing.
pub fn runtime_revision() -> String {
    try_runtime_revision().expect("runtime assets available")
}

struct Store {
    root: PathBuf,
    _lock: fs::File,
}

impl Store {
    fn open(root: &Path) -> Result<Self, Diag> {
        for dir in ["runtime", "app", "build", "baseline", "ready", ".tmp"] {
            fs::create_dir_all(root.join(dir)).map_err(io("create"))?;
        }
        let lock = fs::OpenOptions::new()
            .create(true)
            .truncate(false)
            .write(true)
            .open(root.join(".lock"))
            .map_err(io("open lock"))?;
        lock.lock().map_err(io("lock"))?;
        Ok(Self {
            root: root.to_path_buf(),
            _lock: lock,
        })
    }

    /// A fresh private directory name below `.tmp/`.
    fn staging(&self, purpose: &str) -> PathBuf {
        use std::sync::atomic::{AtomicU64, Ordering};
        static COUNTER: AtomicU64 = AtomicU64::new(0);
        let nanos = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or_default();
        self.root.join(".tmp").join(format!(
            "{purpose}-{}-{nanos}-{}",
            std::process::id(),
            COUNTER.fetch_add(1, Ordering::Relaxed)
        ))
    }

    /// Rename `staged` to `target` unless `target` exists; a staged duplicate is removed.
    fn publish(&self, staged: &Path, target: &Path) -> Result<(), Diag> {
        if target.exists() {
            remove(staged).map_err(io("remove duplicate"))?;
        } else {
            fs::rename(staged, target).map_err(io("publish"))?;
        }
        Ok(())
    }

    fn manifest(&self, id: &str) -> Result<BuildManifest, Diag> {
        if !valid_id(id) {
            return Err(failure(format!("build store: invalid build id {id:?}")));
        }
        let bytes = fs::read(self.root.join("build").join(format!("{id}.json")))
            .map_err(|e| failure(format!("build store: unknown build {id}: {e}")))?;
        if crate::sha256_hex(&bytes) != id {
            return Err(failure(format!("build store: build {id} does not match its id")));
        }
        serde_json::from_slice(&bytes).map_err(|e| failure(format!("build store: build {id}: {e}")))
    }

    fn ids(&self, dir: &str) -> Result<Vec<String>, Diag> {
        let mut ids = Vec::new();
        for entry in fs::read_dir(self.root.join(dir)).map_err(io("list"))? {
            let name = entry.map_err(io("list"))?.file_name().to_string_lossy().into_owned();
            if valid_id(id_of(&name)) {
                ids.push(name);
            }
        }
        ids.sort();
        Ok(ids)
    }
}

fn remove(path: &Path) -> std::io::Result<()> {
    if fs::symlink_metadata(path)?.is_dir() {
        fs::remove_dir_all(path)
    } else {
        fs::remove_file(path)
    }
}

fn write_runtime(store: &Store, tree: &[(String, Vec<u8>)]) -> Result<String, Diag> {
    let revision = tree_digest(tree);
    let target = store.root.join("runtime").join(&revision);
    if target.is_dir() {
        return Ok(revision);
    }
    let staged = store.staging("runtime");
    for (rel, bytes) in tree.iter() {
        crate::emit::write(&staged.join(rel), bytes).map_err(io("write runtime"))?;
    }
    store.publish(&staged, &target)?;
    Ok(revision)
}

/// The runtime every build is stored with, checked before the store is written to.
fn require_runtime() -> Result<(), Diag> {
    crate::runtime_assets::resolve_runtime_dir()
        .map(|_| ())
        .map_err(io("load runtime"))
}

/// Compile captured sources into the store at `root` and record one build.
///
/// `previous` is the build ID whose schema snapshot and migrations are the baseline. The runtime
/// tree is written only when its revision is new, and the app tree only when its hash is new.
pub fn compile_to_store(
    sources: &Path,
    root: &Path,
    assets: &Path,
    previous: Option<&str>,
) -> Result<StoredBuild, Diag> {
    require_runtime()?;
    let store = Store::open(root)?;
    let baseline = previous
        .map(|id| store.manifest(id).map(|m| (id, root.join("app").join(m.app))))
        .transpose()?;
    compile_in(
        store,
        sources,
        assets,
        baseline.as_ref().map(|(id, dir)| (*id, dir.as_path())),
    )
}

/// [`compile_to_store`] against a baseline that is not in this store: `baseline` is the previous
/// build's ID and a directory holding its `snapshot.json` and `migrations/`. For a store that is not
/// the one the site serves from (`spacepress push` compiles locally against what the site sent).
#[cfg(feature = "cli")]
pub(crate) fn compile_to_store_against(
    sources: &Path,
    root: &Path,
    assets: &Path,
    baseline: Option<(&str, &Path)>,
) -> Result<StoredBuild, Diag> {
    if let Some((id, _)) = baseline
        && !valid_id(id)
    {
        return Err(failure(format!("build store: invalid build id {id:?}")));
    }
    require_runtime()?;
    compile_in(Store::open(root)?, sources, assets, baseline)
}

fn compile_in(
    store: Store,
    sources: &Path,
    assets: &Path,
    baseline: Option<(&str, &Path)>,
) -> Result<StoredBuild, Diag> {
    let root = store.root.clone();
    let root = root.as_path();
    let previous = baseline.map(|(id, _)| id);
    let baseline = baseline.map(|(_, dir)| dir.to_path_buf());
    let staged = store.staging("app");
    let compiled = match bundle::compile_tree(sources, &staged, assets, baseline.as_deref(), false) {
        Ok(compiled) => compiled,
        Err(error) => {
            let _ = remove(&staged);
            return Err(error);
        }
    };
    let runtime = crate::emit::runtime_tree().map_err(io("load runtime"))?;
    let runtime_revision = write_runtime(&store, &runtime)?;
    let mut files = tree_files(&staged).map_err(io("read app"))?;
    let browser = BrowserAssets::new(&compiled.name, &runtime_revision, &files, &runtime);
    let inventory = serde_json::to_vec(&browser).expect("browser inventory serializes");
    fs::write(staged.join(BrowserAssets::FILE), &inventory).map_err(io("write browser inventory"))?;
    files.push((BrowserAssets::FILE.into(), inventory));
    let app_hash = tree_digest(&files);
    let client = staged.join("client").is_dir().then(|| format!("app/{app_hash}/client"));
    store.publish(&staged, &root.join("app").join(&app_hash))?;
    let manifest = BuildManifest {
        format: FORMAT.into(),
        name: compiled.name,
        compiler: bundle::VERSION.into(),
        runtime: runtime_revision.clone(),
        app: app_hash.clone(),
        identity: compiled.identity,
        admin: compiled.admin,
        snapshot: format!("app/{app_hash}/snapshot.json"),
        client,
        sealed: compiled.sealed,
        baseline: previous.map(str::to_owned),
        storage: Some(format!("app/{app_hash}/{}", crate::storage::FILE)),
        jobs: compiled.jobs,
        wordpress: Some(crate::platform::WORDPRESS.into()),
    };
    let bytes = serde_json::to_vec_pretty(&manifest).expect("manifest serializes");
    let build_id = crate::sha256_hex(&bytes);
    let target = root.join("build").join(format!("{build_id}.json"));
    if !target.exists() {
        let staged = store.staging("build");
        fs::write(&staged, &bytes).map_err(io("write build"))?;
        store.publish(&staged, &target)?;
    }
    // Emit an OPcache-resident PHP twin (`build/<id>.php`) so managed live requests avoid
    // reading JSON + SHA-256 hashing + json_decode on every request.
    let target_php = root.join("build").join(format!("{build_id}.php"));
    if !target_php.exists() {
        let manifest_val = serde_json::to_value(&manifest).expect("manifest value serializes");
        let php = format!(
            "<?php\n\n// Generated by SpacePress build store. Do not edit.\n\ndeclare(strict_types=1);\n\nreturn {};\n",
            crate::compile::php_json(&serde_json::json!({
                "_id": build_id,
                "_jsonBytes": bytes.len(),
                "manifest": manifest_val,
                "browserAssetMounts": browser.mounts,
            }))
        );
        let staged_php = store.staging("build-php");
        fs::write(&staged_php, php.as_bytes()).map_err(io("write build php"))?;
        store.publish(&staged_php, &target_php)?;
    }
    write_baseline(&store, &build_id, &files)?;
    Ok(StoredBuild {
        build_id,
        runtime_revision,
        app_hash,
        manifest,
    })
}

/// `baseline/<build>/`: the app tree's snapshot, migrations and storage description, and
/// `hashes.json` mapping each of those paths to its SHA-256. Written once, like everything else.
/// `app` is the app tree's files, as stored.
fn write_baseline(store: &Store, build_id: &str, app: &[(String, Vec<u8>)]) -> Result<(), Diag> {
    let target = store.root.join("baseline").join(build_id);
    if target.is_dir() {
        return Ok(());
    }
    let staged = store.staging("baseline");
    let mut hashes = serde_json::Map::new();
    for name in ["snapshot.json", crate::storage::FILE] {
        if !app.iter().any(|(rel, _)| rel == name) {
            return Err(failure(format!(
                "build store: read baseline: the app tree has no {name}"
            )));
        }
    }
    let mut files: Vec<&(String, Vec<u8>)> = app
        .iter()
        .filter(|(rel, _)| rel == "snapshot.json" || rel == crate::storage::FILE || rel.starts_with("migrations/"))
        .collect();
    files.sort_by(|a, b| a.0.cmp(&b.0));
    fs::create_dir_all(staged.join("migrations")).map_err(io("write baseline"))?;
    for (rel, bytes) in files {
        let path = staged.join(rel);
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(io("write baseline"))?;
        }
        fs::write(&path, bytes).map_err(io("write baseline"))?;
        hashes.insert(rel.clone(), crate::sha256_hex(bytes).into());
    }
    let mut manifest = serde_json::to_vec_pretty(&serde_json::Value::Object(hashes)).expect("hashes serialize");
    manifest.push(b'\n');
    fs::write(staged.join("hashes.json"), manifest).map_err(io("write baseline"))?;
    store.publish(&staged, &target)
}

/// Keep exactly the builds in `keep`; remove every other build manifest and ready marker, and every
/// runtime and app directory no kept build references. Returns the removed paths. With `dry_run`,
/// removes nothing.
///
/// The store never decides what to keep. The host passes the builds of every version it still
/// serves (on a host with immutable versions: every version not deleted), including a candidate it
/// is finalizing, and calls this only after a version is deleted.
pub fn store_gc(root: &Path, keep: &[&str], dry_run: bool) -> Result<Vec<PathBuf>, Diag> {
    let store = Store::open(root)?;
    let kept: BTreeSet<String> = keep.iter().map(|id| (*id).to_owned()).collect();
    let mut runtimes = BTreeSet::new();
    let mut apps = BTreeSet::new();
    for id in &kept {
        // An unknown kept ID is a caller mistake; collecting around it could delete a live build.
        let manifest = store.manifest(id)?;
        runtimes.insert(manifest.runtime);
        apps.insert(manifest.app);
    }
    let mut doomed = Vec::new();
    for (dir, live) in [
        ("build", &kept),
        ("ready", &kept),
        ("runtime", &runtimes),
        ("app", &apps),
    ] {
        for name in store.ids(dir)? {
            if !live.contains(id_of(&name)) {
                doomed.push(root.join(dir).join(name));
            }
        }
    }
    if !dry_run {
        for path in &doomed {
            // Rename out of the store first: a reader sees the whole directory or none of it.
            let trash = store.staging("gc");
            fs::rename(path, &trash).map_err(io("collect"))?;
            remove(&trash).map_err(io("collect"))?;
        }
        // Staging left by an interrupted writer; every live writer holds the lock we hold.
        for entry in fs::read_dir(root.join(".tmp")).map_err(io("list staging"))? {
            remove(&entry.map_err(io("list staging"))?.path()).map_err(io("clear staging"))?;
        }
    }
    Ok(doomed)
}
