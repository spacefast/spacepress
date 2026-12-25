//! Source-only publishing for hosts that own their compiler and WordPress platform.
//! No package installation, plugin downloads, user PHP, or subprocesses.

use crate::schema::{ColType, Column};
use crate::{
    diag::{Diag, Span},
    loader::{self, Fs},
    pipeline,
};
use serde::{Deserialize, Serialize};
use std::{
    cell::RefCell,
    collections::{BTreeMap, BTreeSet},
    path::{Path, PathBuf},
    rc::Rc,
};

pub const VERSION: &str = env!("CARGO_PKG_VERSION");
pub const FORMAT: &str = "spacepress.source-bundle.v1";
pub const APP_FILE: &str = "app.spacepress.json";
pub const VENDOR_FILE: &str = "vendor.spacepress.json";
pub const MANIFEST_FILE: &str = "manifest.json";

/// Original compiler inputs, not JavaScript bundler output. Paths retain module identity.
#[derive(Default, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SourceBundle {
    pub files: BTreeMap<String, String>,
    #[serde(default, skip_serializing_if = "BTreeMap::is_empty")]
    pub binary: BTreeMap<String, String>,
    pub canonical: BTreeMap<String, String>,
    /// The app has rules that run before its files (`schema.guarded`), and `binary` has the files of `public/` that
    /// only PHP may send. A compiler from before such rules stops at this field: it would build the site without them.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub guarded: bool,
}

#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Manifest {
    pub format: String,
    pub name: String,
    pub app_sha256: String,
    pub vendor_sha256: String,
}

fn hash(bytes: &[u8]) -> String {
    use sha2::{Digest, Sha256};
    crate::hex(Sha256::digest(bytes))
}

fn failure(message: impl Into<String>) -> Diag {
    Diag::new(Span::NONE, message)
}
fn io(error: std::io::Error) -> Diag {
    failure(error.to_string())
}

pub(crate) fn relative(root: &Path, path: &Path) -> std::io::Result<String> {
    let normalized = loader::normalize_path(path);
    let path = normalized
        .strip_prefix(root)
        .map_err(|_| std::io::Error::other("compiler input escapes project"))?;
    Ok(path.to_string_lossy().replace('\\', "/"))
}

struct Recording {
    /// The canonical project: every listing and read stays inside it.
    project: crate::project_root::ProjectRoot,
    files: RefCell<BTreeSet<String>>,
    /// Cached file bytes by canonical project-relative path so `capture()` never reads any file twice.
    cached: RefCell<BTreeMap<String, Vec<u8>>>,
    canonical: RefCell<BTreeMap<String, String>>,
    fs: Rc<dyn Fs>,
    packages: bool,
}

impl Recording {
    /// Resolves `path` inside the project and records its canonical entry, returning the real path
    /// with the project-relative forms of `path` and of the real path.
    fn resolve(&self, path: &Path) -> std::io::Result<(PathBuf, String, String)> {
        let rel = relative(self.project.real(), path)?;
        let real = self.project.contain(&*self.fs, path)?;
        let real_rel = relative(self.project.real(), &real)?;
        // The project itself is the bundle's root, not an input.
        if !rel.is_empty() {
            self.canonical.borrow_mut().insert(rel.clone(), real_rel.clone());
        }
        Ok((real, rel, real_rel))
    }
}

impl Fs for Recording {
    fn allow_packages(&self) -> bool {
        self.packages
    }
    fn read_dir(&self, path: &Path) -> std::io::Result<Vec<PathBuf>> {
        self.project.read_dir(&*self.fs, path)
    }
    fn read_to_string(&self, path: &Path) -> std::io::Result<String> {
        let (real, path_rel, real_rel) = self.resolve(path)?;
        let text = if let Some(bytes) = self.cached.borrow().get(&real_rel).cloned() {
            String::from_utf8(bytes).map_err(|e| std::io::Error::new(std::io::ErrorKind::InvalidData, e))?
        } else {
            let text = self.fs.read_to_string(&real)?;
            self.cached
                .borrow_mut()
                .insert(real_rel.clone(), text.as_bytes().to_vec());
            text
        };
        let mut files = self.files.borrow_mut();
        files.insert(path_rel);
        files.insert(real_rel);
        Ok(text)
    }
    fn read(&self, path: &Path) -> std::io::Result<Vec<u8>> {
        let (real, path_rel, real_rel) = self.resolve(path)?;
        let bytes = if let Some(bytes) = self.cached.borrow().get(&real_rel).cloned() {
            bytes
        } else {
            let bytes = self.fs.read(&real)?;
            self.cached.borrow_mut().insert(real_rel.clone(), bytes.clone());
            bytes
        };
        let mut files = self.files.borrow_mut();
        files.insert(path_rel);
        files.insert(real_rel);
        Ok(bytes)
    }
    fn canonicalize(&self, path: &Path) -> std::io::Result<PathBuf> {
        self.resolve(path).map(|(real, _, _)| real)
    }
    // A path that resolves out of the project is reported as it is on disk, as the loader sees it
    // natively: a symlinked folder the loader skips stays skipped, and reading or listing one fails.
    fn is_symlink(&self, path: &Path) -> bool {
        self.fs.is_symlink(path)
    }
    fn is_file(&self, path: &Path) -> bool {
        self.probe(path, |fs, p| fs.is_file(p))
    }
    fn is_dir(&self, path: &Path) -> bool {
        self.probe(path, |fs, p| fs.is_dir(p))
    }
    fn exists(&self, path: &Path) -> bool {
        self.probe(path, |fs, p| fs.exists(p))
    }
}

impl Recording {
    fn probe(&self, path: &Path, test: impl Fn(&dyn Fs, &Path) -> bool) -> bool {
        match self.project.contain(&*self.fs, path) {
            Ok(real) => test(&*self.fs, &real),
            Err(e) if e.kind() == std::io::ErrorKind::PermissionDenied => test(&*self.fs, path),
            Err(_) => false,
        }
    }
}

/// The deterministic bundle bytes and relative public files to copy separately.
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Capture {
    pub app: String,
    pub vendor: String,
    pub manifest: String,
    pub public_files: Vec<String>,
    /// Project sources a host with a browser bundler must build before publication.
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub browser_imports: BTreeMap<String, String>,
    /// The app's typed client (`sp/_generated/client/`), for a check that comes before the browser build.
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub client: BTreeMap<String, String>,
}

/// Capture exactly the files read by loading and compiling, through the caller's filesystem.
pub fn capture(fs: Rc<dyn Fs>, project: &Path, packages: bool) -> Result<Capture, Vec<Diag>> {
    capture_for_host(fs, project, packages, false, false, Vec::new())
}

/// With `check_content`, a synced file the seed would refuse is an error at that file. It covers
/// every synced kind, because a host seeds them all. A publish captures without it: a site keeps a
/// record it already has whatever the file says.
///
/// `history` is the migrations a site has applied, as `(id, ops.json)`: a schema change they refuse is
/// then an error here, before the site's own build meets it.
pub(crate) fn capture_for_host(
    fs: Rc<dyn Fs>,
    project: &Path,
    packages: bool,
    discover_browser: bool,
    check_content: bool,
    history: Vec<(String, serde_json::Value)>,
) -> Result<Capture, Vec<Diag>> {
    let root = crate::project_root::ProjectRoot::new(&*fs, project).map_err(|e| vec![io(e)])?;
    let project = root.real().to_path_buf();
    let recording = Rc::new(Recording {
        project: root,
        files: RefCell::new(BTreeSet::new()),
        cached: RefCell::new(BTreeMap::new()),
        canonical: RefCell::new(BTreeMap::new()),
        fs: fs.clone(),
        packages,
    });
    let entry = project.join(crate::layout::CONFIG);
    let program = if discover_browser {
        loader::load_for_check(recording.clone(), &entry)?
    } else {
        loader::load_from(recording.clone(), &entry)?
    };
    let built = pipeline::build_with_options(
        &project,
        &program,
        || pipeline::Previous::from_entries(history),
        pipeline::BuildOptions { emit: false },
    )?;
    if check_content {
        // Through the recording, so the capture returns the bytes that were checked.
        seed_records(&*recording, &project, &built.schema, true).map_err(|d| vec![d])?;
        // The host's build has no network. `spacepress build` and a local site can still fetch the family.
        let style = built.schema.style.as_ref();
        if let Some(d) = style.and_then(|style| pipeline::cdn_font(style, built.style_span)) {
            return Err(vec![d]);
        }
    }
    capture_after_build(fs, &project, recording, &program, &built, discover_browser).map_err(|d| vec![d])
}

fn capture_after_build(
    fs: Rc<dyn Fs>,
    project: &Path,
    recording: Rc<Recording>,
    program: &loader::Program,
    built: &pipeline::Built,
    discover_browser: bool,
) -> Result<Capture, Diag> {
    if built.plugins.as_ref().is_some_and(|p| !p.plugins.is_empty()) {
        return Err(failure(
            "hosted apps cannot install WordPress plugins; the host provides the platform",
        ));
    }
    let mut app = SourceBundle::default();
    let mut vendor = SourceBundle::default();
    if !program.layout.is_root() && fs.exists(&project.join(program.layout.old_ledger())) {
        return Err(crate::pipeline::moved_ledger_for(&program.layout));
    }
    let migration_dir = project.join(program.layout.migrations());
    if fs.is_dir(&migration_dir) {
        for path in recording.read_dir(&migration_dir).map_err(io)? {
            let name = path.file_name().unwrap_or_default().to_string_lossy().into_owned();
            if fs.is_dir(&path) {
                for child in recording.read_dir(&path).map_err(io)? {
                    let file = child.file_name().unwrap_or_default().to_string_lossy().into_owned();
                    let rel = format!("{name}/{file}");
                    safe_migration_name(&rel)?;
                    recording.read_to_string(&child).map_err(io)?;
                }
            } else {
                safe_migration_name(&name)?;
                recording.read_to_string(&path).map_err(io)?;
            }
        }
    }
    let scoped = recording.project.scoped(&*fs);
    let mut sync_bytes = 0usize;
    for collection in built.schema.collections.values() {
        let Some(sync) = &collection.sync else { continue };
        for path in sync_files(&scoped, project, sync)? {
            let bytes = recording.read(&path).map_err(io)?;
            sync_bytes += bytes.len();
            if sync_bytes > 8 * 1024 * 1024 {
                return Err(failure("synced files exceed the 8 MiB source bundle limit")
                    .code(crate::diag::Code::SyncFilesTooLarge));
            }
        }
    }
    {
        let cached = recording.cached.borrow();
        let canonical_map = recording.canonical.borrow();
        for path in recording.files.borrow().iter() {
            safe_input(path)?;
            let bundle = if is_vendor(path) { &mut vendor } else { &mut app };
            let canonical_key = canonical_map.get(path).map_or(path.as_str(), String::as_str);
            let bytes = if let Some(bytes) = cached.get(canonical_key).or_else(|| cached.get(path.as_str())) {
                bytes.clone()
            } else {
                scoped.read(&project.join(path)).map_err(io)?
            };
            match String::from_utf8(bytes) {
                Ok(text) => {
                    bundle.files.insert(path.clone(), text);
                }
                Err(err) => {
                    bundle
                        .binary
                        .insert(path.clone(), crate::assets::base64_encode(&err.into_bytes()));
                }
            }
        }
    }
    for (path, canonical) in recording.canonical.borrow().iter() {
        safe_input(path)?;
        safe_input(canonical)?;
        let bundle = if is_vendor(path) { &mut vendor } else { &mut app };
        bundle.canonical.insert(path.clone(), canonical.clone());
    }
    let mut public_files = Vec::new();
    capture_assets(&scoped, &project.join("public"), project, &mut public_files)?;
    public_files.sort();
    // Discovery comes before the browser build, so nothing it makes is there yet.
    if !discover_browser {
        let present = |file: &str| public_files.binary_search(&format!("public/{file}")).is_ok();
        crate::assets::require_frontend_styles(program, present)?;
        crate::assets::require_react_islands(&built.schema, present)?;
        crate::assets::require_browser_imports(program, &built.schema, &scoped, &project.join("public"))?;
    }
    if crate::app_plugin::guarded(&built.schema) {
        // A host publishes the files in the list by itself, so the others go with the app's code, which it keeps.
        app.guarded = true;
        let (open, private): (Vec<_>, Vec<_>) = public_files
            .into_iter()
            .partition(|file| crate::app_plugin::stays_open(file.strip_prefix("public/").unwrap_or(file)));
        public_files = open;
        for file in private {
            if !crate::assets::shippable_public_path(file.strip_prefix("public/").unwrap_or(&file)) {
                continue;
            }
            if is_vendor(&file) {
                return Err(failure(format!(
                    "{file}: rename the folder. A host takes nothing below a node_modules folder for a file of the app"
                )));
            }
            let bytes = scoped.read(&project.join(&file)).map_err(io)?;
            app.files.remove(&file);
            app.binary.insert(file, crate::assets::base64_encode(&bytes));
        }
    }
    let app = serde_json::to_string(&app).map_err(|e| failure(e.to_string()))?;
    let vendor = serde_json::to_string(&vendor).map_err(|e| failure(e.to_string()))?;
    let manifest = manifest_for(&built.schema.name, &app, &vendor);
    let client = if discover_browser {
        built.client_text()
    } else {
        BTreeMap::new()
    };
    Ok(Capture {
        browser_imports: program.browser_imports.entries.clone(),
        client,
        app,
        vendor,
        manifest,
        public_files,
    })
}

/// Sync globs are a single project-relative directory and extension, validated by extraction.
fn sync_files(fs: &dyn Fs, root: &Path, sync: &serde_json::Value) -> Result<Vec<PathBuf>, Diag> {
    let directory = root.join(sync["dir"].as_str().unwrap());
    if !fs.exists(&directory) {
        return Ok(Vec::new());
    }
    let mut paths = Vec::new();
    match crate::sync::files::shape(sync) {
        // `AGENTS.md`: the one file, when it is there.
        crate::sync::files::Shape::File(name) => {
            let path = directory.join(name);
            if fs.is_symlink(&path) {
                return Err(failure(format!("{}: sync entry is a symbolic link", path.display())));
            }
            if fs.exists(&path) {
                paths.push(path);
            }
        }
        // `skills/*/SKILL.md`: every folder with the entry file, and every file in it but hidden ones.
        crate::sync::files::Shape::Bundle(entry) => {
            for folder in fs.read_dir(&directory).map_err(io)? {
                if fs.is_symlink(&folder) || !fs.is_dir(&folder) || !fs.exists(&folder.join(&entry)) {
                    continue;
                }
                if fs.is_symlink(&folder.join(&entry)) {
                    return Err(failure(format!(
                        "{}: sync entry is a symbolic link",
                        folder.join(&entry).display()
                    )));
                }
                let mut pending = vec![folder.clone()];
                while let Some(dir) = pending.pop() {
                    for path in fs.read_dir(&dir).map_err(io)? {
                        let rel = relative(&folder, &path).map_err(io)?;
                        if crate::sync::files::hidden(&rel) || fs.is_symlink(&path) {
                            continue;
                        }
                        if fs.is_dir(&path) {
                            pending.push(path);
                        } else {
                            paths.push(path);
                        }
                    }
                }
            }
        }
        // `content/docs/**/*.md` walks the folders below too (`crate::sync::tree`), never a symlink.
        crate::sync::files::Shape::Flat | crate::sync::files::Shape::Tree => {
            let mut pending = vec![directory];
            while let Some(dir) = pending.pop() {
                for path in fs.read_dir(&dir).map_err(io)? {
                    if sync["nested"] == true && !fs.is_symlink(&path) && fs.is_dir(&path) {
                        pending.push(path);
                    } else if path.extension().and_then(|e| e.to_str()) == sync["format"].as_str() {
                        paths.push(path);
                    }
                }
            }
        }
    }
    paths.sort();
    for path in &paths {
        safe_input(&relative(root, path).map_err(io)?)?;
        safe_input(&relative(root, &fs.canonicalize(path).map_err(io)?).map_err(io)?)?;
        if !fs.is_file(path) {
            return Err(failure(format!("sync input must be a file: {}", path.display())));
        }
    }
    Ok(paths)
}

fn capture_assets(fs: &dyn Fs, from: &Path, root: &Path, files: &mut Vec<String>) -> Result<(), Diag> {
    if fs.is_symlink(from) {
        return Err(failure("public assets cannot contain symlinks or special files"));
    }
    if !fs.exists(from) {
        return Ok(());
    }
    if !fs.is_dir(from) {
        return Err(failure("public assets root must be a real directory"));
    }
    for path in fs.read_dir(from).map_err(io)? {
        safe_input(&path.file_name().unwrap_or_default().to_string_lossy())?;
        if fs.is_symlink(&path) {
            return Err(failure("public assets cannot contain symlinks or special files"));
        }
        if fs.is_dir(&path) {
            capture_assets(fs, &path, root, files)?;
        } else if fs.is_file(&path) {
            files.push(relative(root, &path).map_err(io)?);
        } else {
            return Err(failure("public assets cannot contain symlinks or special files"));
        }
    }
    Ok(())
}

/// Capture installed sources for the native CLI. The destination must be new.
#[cfg(feature = "host")]
pub fn sources(project: &Path, destination: &Path) -> Result<Manifest, Diag> {
    #[cfg(feature = "cli")]
    let _frontend = crate::frontend::prepare_styles(project).map_err(|mut d| d.remove(0))?;
    write_sources(project, destination, true)
}

#[cfg(feature = "host")]
pub(crate) fn write_sources(project: &Path, destination: &Path, packages: bool) -> Result<Manifest, Diag> {
    let captured = capture(Rc::new(loader::Disk), project, packages).map_err(|mut d| d.remove(0))?;
    write_capture(
        project,
        destination,
        [(APP_FILE, &captured.app), (VENDOR_FILE, &captured.vendor)],
        &captured.manifest,
        &captured.public_files,
    )
}

/// A capture's two bundles and manifest, and the project's `public/`, into a new directory.
#[cfg(feature = "host")]
pub(crate) fn write_capture(
    project: &Path,
    destination: &Path,
    bundles: [(&str, &String); 2],
    manifest: &str,
    public: &[String],
) -> Result<Manifest, Diag> {
    std::fs::create_dir(destination).map_err(io)?;
    for (name, text) in bundles {
        std::fs::write(destination.join(name), text).map_err(io)?;
    }
    std::fs::write(destination.join(MANIFEST_FILE), manifest).map_err(io)?;
    public_assets(&project.join("public"), None)?;
    for file in public {
        let to = destination.join(file);
        std::fs::create_dir_all(to.parent().expect("below public/")).map_err(io)?;
        std::fs::copy(project.join(file), to).map_err(io)?;
    }
    serde_json::from_str(manifest).map_err(|e| failure(e.to_string()))
}

/// The manifest of a capture whose bundles are `app` and `vendor`.
pub(crate) fn manifest_for(name: &str, app: &str, vendor: &str) -> String {
    serde_json::to_string(&Manifest {
        format: FORMAT.into(),
        name: name.into(),
        app_sha256: hash(app.as_bytes()),
        vendor_sha256: hash(vendor.as_bytes()),
    })
    .unwrap()
}

fn is_vendor(path: &str) -> bool {
    path.split('/').any(|part| part == "node_modules")
}

fn safe_input(path: &str) -> Result<(), Diag> {
    if path.is_empty()
        || path.contains('\\')
        || path.split('/').any(|s| s.is_empty() || s == "." || s == "..")
        || path.to_ascii_lowercase().ends_with(".php")
        || Path::new(path).has_root()
    {
        return Err(failure(format!("invalid hosted input: {path}")));
    }
    Ok(())
}

fn safe_migration_name(name: &str) -> Result<(), Diag> {
    safe_input(name)?;
    if let Some((id, file)) = name.split_once('/')
        && !file.contains('/')
        && crate::migrate::is_migration_id(id)
        && matches!(file, "ops.json" | "migration.sql")
    {
        return Ok(());
    }
    if name == "snapshot.json"
        || (name.len() > 9
            && name.as_bytes()[..4].iter().all(u8::is_ascii_digit)
            && name.as_bytes()[4] == b'_'
            && name.ends_with(".sql")
            && !name.contains('/'))
    {
        return Ok(());
    }
    Err(failure(format!("invalid hosted migration metadata: {name}")))
}

#[cfg(feature = "host")]
fn public_assets(from: &Path, to: Option<&Path>) -> Result<(), Diag> {
    match std::fs::symlink_metadata(from) {
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
        Err(error) => return Err(io(error)),
        Ok(metadata) if !metadata.is_dir() => return Err(failure("public assets root must be a real directory")),
        Ok(_) => {}
    }
    if let Some(to) = to {
        std::fs::create_dir_all(to).map_err(io)?;
    }
    for entry in std::fs::read_dir(from).map_err(io)? {
        let entry = entry.map_err(io)?;
        let name = entry.file_name();
        safe_input(&name.to_string_lossy())?;
        let kind = entry.file_type().map_err(io)?;
        if kind.is_dir() {
            public_assets(&entry.path(), to.map(|to| to.join(&name)).as_deref())?;
        } else if kind.is_file() {
            if let Some(to) = to {
                std::fs::copy(entry.path(), to.join(name)).map_err(io)?;
            }
        } else {
            return Err(failure("public assets cannot contain symlinks or special files"));
        }
    }
    Ok(())
}

#[cfg(feature = "host")]
struct CapturedFs {
    root: PathBuf,
    sources: SourceBundle,
}
#[cfg(feature = "host")]
impl CapturedFs {
    fn key(&self, path: &Path) -> Option<String> {
        relative(&self.root, path).ok()
    }

    fn map_has_prefix<V>(map: &BTreeMap<String, V>, prefix: &str) -> bool {
        map.range::<str, _>((std::ops::Bound::Included(prefix), std::ops::Bound::Unbounded))
            .next()
            .is_some_and(|(k, _)| k.starts_with(prefix))
    }

    fn collect_prefix_children<V>(map: &BTreeMap<String, V>, prefix: &str, dir: &Path, out: &mut BTreeSet<PathBuf>) {
        for (key, _) in map
            .range::<str, _>((std::ops::Bound::Included(prefix), std::ops::Bound::Unbounded))
            .take_while(|(k, _)| k.starts_with(prefix))
        {
            if let Some(rest) = key.strip_prefix(prefix)
                && let Some(child) = rest.split('/').next()
                && !child.is_empty()
            {
                out.insert(dir.join(child));
            }
        }
    }
}
#[cfg(feature = "host")]
impl Fs for CapturedFs {
    fn captured(&self) -> bool {
        true
    }

    fn read_dir(&self, path: &Path) -> std::io::Result<Vec<PathBuf>> {
        let prefix = self
            .key(path)
            .ok_or_else(|| std::io::Error::other("input escapes source bundle"))?;
        let prefix = if prefix.is_empty() { prefix } else { prefix + "/" };
        let mut children = BTreeSet::new();
        Self::collect_prefix_children(&self.sources.files, &prefix, path, &mut children);
        Self::collect_prefix_children(&self.sources.binary, &prefix, path, &mut children);
        Self::collect_prefix_children(&self.sources.canonical, &prefix, path, &mut children);
        Ok(children.into_iter().collect())
    }

    fn read_to_string(&self, path: &Path) -> std::io::Result<String> {
        let real = self.canonicalize(path)?;
        self.sources
            .files
            .get(&self.key(&real).unwrap())
            .cloned()
            .ok_or_else(|| std::io::Error::new(std::io::ErrorKind::NotFound, "module not captured"))
    }
    fn read(&self, path: &Path) -> std::io::Result<Vec<u8>> {
        let real = self.canonicalize(path)?;
        let key = self.key(&real).unwrap();
        if let Some(text) = self.sources.files.get(&key) {
            return Ok(text.as_bytes().to_vec());
        }
        if let Some(encoded) = self.sources.binary.get(&key) {
            return crate::assets::base64_decode(encoded).ok_or_else(|| {
                std::io::Error::new(std::io::ErrorKind::InvalidData, "invalid base64 in source bundle")
            });
        }
        Err(std::io::Error::new(std::io::ErrorKind::NotFound, "module not captured"))
    }
    fn canonicalize(&self, path: &Path) -> std::io::Result<PathBuf> {
        let key = self
            .key(path)
            .ok_or_else(|| std::io::Error::other("input escapes source bundle"))?;
        let canonical = self.sources.canonical.get(&key).unwrap_or(&key);
        if !self.sources.files.contains_key(canonical)
            && !self.sources.binary.contains_key(canonical)
            && !self.is_dir(&self.root.join(canonical))
        {
            return Err(std::io::Error::new(std::io::ErrorKind::NotFound, key));
        }
        Ok(self.root.join(canonical))
    }
    fn is_file(&self, path: &Path) -> bool {
        self.key(path).is_some_and(|p| {
            let target = self.sources.canonical.get(&p).unwrap_or(&p);
            self.sources.files.contains_key(target) || self.sources.binary.contains_key(target)
        })
    }
    fn is_dir(&self, path: &Path) -> bool {
        self.key(path).is_some_and(|p| {
            if p.is_empty() {
                return true;
            }
            let prefix = p + "/";
            Self::map_has_prefix(&self.sources.files, &prefix) || Self::map_has_prefix(&self.sources.binary, &prefix)
        })
    }
    fn exists(&self, path: &Path) -> bool {
        self.is_file(path) || self.is_dir(path)
    }
}

/// Compile a captured source tree with a host-owned previous compiled tree as the migration baseline.
/// Executable output is compiler-generated. Uploaded migration metadata is archived separately.
/// The output directory must not exist yet.
#[cfg(feature = "host")]
pub fn compile(
    source: &Path,
    output: &Path,
    assets: &Path,
    previous: Option<&Path>,
) -> Result<serde_json::Value, Diag> {
    crate::runtime_assets::resolve_runtime_dir().map_err(io)?;
    compile_tree(source, output, assets, previous, true).map(|compiled| compiled.manifest)
}

/// The app and vendor bundles of a captured source tree, each checked against its manifest hash on
/// the bytes as captured, with every path validated and module ownership (app or vendor) checked.
#[cfg(feature = "host")]
pub(crate) fn read_bundles(source: &Path, files: [(&str, &String); 2]) -> Result<SourceBundle, Diag> {
    let [(app, app_hash), (vendor, vendor_hash)] = files;
    check_bundles([
        (app, std::fs::read(source.join(app)).map_err(io)?, app_hash),
        (vendor, std::fs::read(source.join(vendor)).map_err(io)?, vendor_hash),
    ])
}

/// [`read_bundles`] on bytes already read: (file name, bytes, expected hash) for app, then vendor.
#[cfg(feature = "host")]
pub(crate) fn check_bundles(files: [(&str, Vec<u8>, &String); 2]) -> Result<SourceBundle, Diag> {
    let mut sources = SourceBundle::default();
    for ((file, bytes, expected), vendor) in files.into_iter().zip([false, true]) {
        if hash(&bytes) != *expected {
            return Err(failure(format!("source bundle hash mismatch: {file}")));
        }
        let bundle: SourceBundle = serde_json::from_slice(&bytes).map_err(|e| failure(e.to_string()))?;
        for path in bundle
            .files
            .keys()
            .chain(bundle.binary.keys())
            .chain(bundle.canonical.keys())
            .chain(bundle.canonical.values())
        {
            safe_input(path)?;
        }
        if bundle
            .files
            .keys()
            .chain(bundle.binary.keys())
            .chain(bundle.canonical.keys())
            .any(|p| is_vendor(p) != vendor)
        {
            return Err(failure("app and vendor module ownership mismatch"));
        }
        sources.guarded |= bundle.guarded;
        sources.files.extend(bundle.files);
        sources.binary.extend(bundle.binary);
        sources.canonical.extend(bundle.canonical);
    }
    Ok(sources)
}

/// What a build store records beside the compiled tree.
#[cfg(feature = "host")]
pub(crate) struct Compiled {
    pub manifest: serde_json::Value,
    pub name: String,
    /// The app has an auth collection, so it mounts `spacepress-identity`.
    pub identity: bool,
    pub admin: bool,
    /// `sealed: true`: the plugin slugs a host lets load, SpacePress's own and the platform's.
    pub sealed: Option<Vec<String>>,
    /// The names of the jobs the app declares, sorted.
    pub jobs: Vec<String>,
}

/// The line of a sync file that sets `key`: `key:` in front matter, `"key"` in JSON. Line 1 when
/// the file doesn't name it (a missing field).
fn field_line(text: &str, key: &str) -> usize {
    let quoted = format!("\"{key}\"");
    text.lines()
        .position(|line| {
            let line = line.trim_start();
            line.strip_prefix(key).is_some_and(|rest| rest.starts_with(':')) || line.starts_with(&quoted)
        })
        .map_or(1, |index| index + 1)
}

fn format_rule_count(n: f64, unit: &str) -> String {
    let shown = if n.fract() == 0.0 {
        format!("{}", n as i64)
    } else {
        n.to_string()
    };
    match unit {
        "" => shown,
        unit => format!("{shown} {unit}{}", if n == 1.0 { "" } else { "s" }),
    }
}

fn is_safe_int(value: &serde_json::Value) -> bool {
    const MAX_SAFE_INT: f64 = 9_007_199_254_740_991.0;
    let Some(n) = value.as_number() else { return false };
    if n.is_i64() {
        return true;
    }
    n.as_f64()
        .is_some_and(|f| f.is_finite() && f.fract() == 0.0 && f.abs() <= MAX_SAFE_INT)
}

fn is_json_integer(value: &serde_json::Value) -> bool {
    let Some(n) = value.as_number() else { return false };
    n.is_i64() || n.as_f64().is_some_and(|f| f.is_finite() && f.fract() == 0.0)
}

fn safe_int_value(value: &serde_json::Value) -> Option<i64> {
    if !is_safe_int(value) {
        return None;
    }
    let n = value.as_number()?;
    n.as_i64().or_else(|| n.as_f64().map(|f| f as i64))
}

fn valid_domain_label(label: &str) -> bool {
    !label.is_empty()
        && label.len() <= 63
        && !label.starts_with('-')
        && !label.ends_with('-')
        && label.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

/// Email validation matching PHP `filter_var($v, FILTER_VALIDATE_EMAIL)` (ASCII RFC 5321/5322).
fn is_valid_email(s: &str) -> bool {
    if !s.is_ascii() || s.len() > 320 {
        return false;
    }
    let Some((local, domain)) = s.rsplit_once('@') else {
        return false;
    };
    if local.is_empty() || local.len() > 64 || domain.is_empty() || domain.len() > 255 {
        return false;
    }
    if local.starts_with('"') && local.ends_with('"') && local.len() >= 2 {
        let bytes = &local.as_bytes()[1..local.len() - 1];
        let mut i = 0;
        while i < bytes.len() {
            let b = bytes[i];
            if b == b'\\' {
                i += 1;
                if i >= bytes.len() || !(0x20..=0x7E).contains(&bytes[i]) {
                    return false;
                }
            } else if b == b'"' || !(0x20..=0x7E).contains(&b) {
                return false;
            }
            i += 1;
        }
    } else {
        if local.starts_with('.') || local.ends_with('.') || local.contains("..") {
            return false;
        }
        if !local.bytes().all(|b| {
            b.is_ascii_alphanumeric()
                || matches!(
                    b,
                    b'!' | b'#'
                        | b'$'
                        | b'%'
                        | b'&'
                        | b'\''
                        | b'*'
                        | b'+'
                        | b'-'
                        | b'/'
                        | b'='
                        | b'?'
                        | b'^'
                        | b'_'
                        | b'`'
                        | b'{'
                        | b'|'
                        | b'}'
                        | b'~'
                        | b'.'
                )
        }) {
            return false;
        }
    }
    if domain.starts_with('[') && domain.ends_with(']') {
        let inner = &domain[1..domain.len() - 1];
        if inner.parse::<std::net::Ipv4Addr>().is_ok() {
            return true;
        }
        if let Some(v6) = inner
            .get(..5)
            .filter(|p| p.eq_ignore_ascii_case("IPv6:"))
            .map(|_| &inner[5..])
        {
            return v6.parse::<std::net::Ipv6Addr>().is_ok();
        }
        return false;
    }
    if !domain.contains('.') {
        return false;
    }
    let labels: Vec<&str> = domain.split('.').collect();
    if !labels.iter().all(|l| valid_domain_label(l)) {
        return false;
    }
    labels
        .last()
        .is_some_and(|tld| tld.bytes().any(|b| b.is_ascii_alphabetic()))
}

/// Absolute http(s) URL or IRI matching PHP `Schema::is_url()`: starts with `http://` or
/// `https://` (case-insensitive), rejects ASCII control chars (`\x00`..`\x1F`, `\x7F`) and ASCII
/// whitespace (` `, `\t`, `\r`, `\n`), and accepts valid non-ASCII UTF-8 IRIs.
fn is_valid_url(s: &str) -> bool {
    let rest = if s.get(..7).is_some_and(|p| p.eq_ignore_ascii_case("http://")) {
        &s[7..]
    } else if s.get(..8).is_some_and(|p| p.eq_ignore_ascii_case("https://")) {
        &s[8..]
    } else {
        return false;
    };
    if s.bytes().any(|b| b <= 0x20 || b == 0x7F) {
        return false;
    }
    let authority = rest.split(['/', '?', '#']).next().unwrap_or("");
    if authority.is_empty() || authority.contains('\\') {
        return false;
    }
    let hostport = authority.rsplit_once('@').map_or(authority, |(_, hp)| hp);
    if hostport.is_empty() {
        return false;
    }
    let Ok(parsed) = url::Url::parse(s) else {
        return false;
    };
    if !matches!(parsed.scheme(), "http" | "https") {
        return false;
    }
    match parsed.host() {
        Some(url::Host::Domain(domain)) => {
            let trimmed = domain.strip_suffix('.').unwrap_or(domain);
            !trimmed.is_empty() && trimmed.len() <= 253 && trimmed.split('.').all(valid_domain_label)
        }
        Some(url::Host::Ipv4(_) | url::Host::Ipv6(_)) => true,
        None => false,
    }
}

pub(crate) fn parse_date(s: &str) -> Option<(i64, u32, u32)> {
    let bytes = s.as_bytes();
    if bytes.len() != 10 || bytes[4] != b'-' || bytes[7] != b'-' {
        return None;
    }
    if !bytes[0..4]
        .iter()
        .chain(&bytes[5..7])
        .chain(&bytes[8..10])
        .all(u8::is_ascii_digit)
    {
        return None;
    }
    let y: i64 = s[0..4].parse().ok()?;
    let mo: u32 = s[5..7].parse().ok()?;
    let d: u32 = s[8..10].parse().ok()?;
    if !(1..=12).contains(&mo) {
        return None;
    }
    let leap = y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
    let max_day = [31, if leap { 29 } else { 28 }, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][(mo - 1) as usize];
    (1..=max_day).contains(&d).then_some((y, mo, d))
}

const MIN_MS: i64 = -62_167_219_200_000;
const MAX_MS: i64 = 253_402_300_799_999;

/// Epoch ms or ISO-8601 timestamp matching PHP `Schema::timestamp()` (four-digit UTC year `0000..=9999`).
pub(crate) fn is_valid_timestamp(value: &serde_json::Value) -> bool {
    if let Some(n) = value.as_number() {
        if let Some(i) = n.as_i64() {
            return (MIN_MS..=MAX_MS).contains(&i);
        }
        return n
            .as_f64()
            .is_some_and(|f| f.is_finite() && f.fract() == 0.0 && f >= MIN_MS as f64 && f <= MAX_MS as f64);
    }
    value.as_str().is_some_and(|s| timestamp_ms(s).is_some())
}

/// The epoch milliseconds of an ISO-8601 timestamp [`is_valid_timestamp`] accepts.
pub(crate) fn timestamp_ms(s: &str) -> Option<i64> {
    if !s.is_ascii() {
        return None;
    }
    let bytes = s.as_bytes();
    if bytes.len() < 10 {
        return None;
    }
    let (y, mo, d) = parse_date(&s[..10])?;
    let day_ms = crate::num::days_from_civil(y, mo, d) * 86_400_000;
    if bytes.len() == 10 {
        return (MIN_MS..=MAX_MS).contains(&day_ms).then_some(day_ms);
    }
    if bytes[10] != b'T' {
        return None;
    }
    let rest = &s[11..];
    let rb = rest.as_bytes();
    if rb.len() < 6
        || rb[2] != b':'
        || !rb[0].is_ascii_digit()
        || !rb[1].is_ascii_digit()
        || !rb[3].is_ascii_digit()
        || !rb[4].is_ascii_digit()
    {
        return None;
    }
    let Ok(hh) = rest[0..2].parse::<i64>() else {
        return None;
    };
    let Ok(mm) = rest[3..5].parse::<i64>() else {
        return None;
    };
    if hh > 23 || mm > 59 {
        return None;
    }
    let mut pos = 5;
    let mut ss: i64 = 0;
    let mut ms: i64 = 0;
    if rb.get(pos) == Some(&b':') {
        if pos + 3 > rb.len() || !rb[pos + 1].is_ascii_digit() || !rb[pos + 2].is_ascii_digit() {
            return None;
        }
        let Ok(parsed_ss) = rest[pos + 1..pos + 3].parse::<i64>() else {
            return None;
        };
        if parsed_ss > 59 {
            return None;
        }
        ss = parsed_ss;
        pos += 3;
        if rb.get(pos) == Some(&b'.') {
            pos += 1;
            let frac_start = pos;
            while pos < rb.len() && rb[pos].is_ascii_digit() {
                pos += 1;
            }
            if pos == frac_start {
                return None;
            }
            let frac = &rb[frac_start..pos];
            let d0 = i64::from(frac[0] - b'0');
            let d1 = frac.get(1).map_or(0, |b| i64::from(b - b'0'));
            let d2 = frac.get(2).map_or(0, |b| i64::from(b - b'0'));
            ms = d0 * 100 + d1 * 10 + d2;
        }
    }
    let offset_ms: i64 = match rb.get(pos) {
        Some(b'Z') if pos + 1 == rb.len() => 0,
        Some(&sign @ (b'+' | b'-')) if pos + 6 == rb.len() && rb[pos + 3] == b':' => {
            if !rb[pos + 1].is_ascii_digit()
                || !rb[pos + 2].is_ascii_digit()
                || !rb[pos + 4].is_ascii_digit()
                || !rb[pos + 5].is_ascii_digit()
            {
                return None;
            }
            let Ok(oh) = rest[pos + 1..pos + 3].parse::<i64>() else {
                return None;
            };
            let Ok(om) = rest[pos + 4..pos + 6].parse::<i64>() else {
                return None;
            };
            if oh > 23 || om > 59 {
                return None;
            }
            let total = (oh * 60 + om) * 60_000;
            if sign == b'+' { total } else { -total }
        }
        _ => return None,
    };
    let utc_ms = day_ms + (hh * 3600 + mm * 60 + ss) * 1000 + ms - offset_ms;
    (MIN_MS..=MAX_MS).contains(&utc_ms).then_some(utc_ms)
}

fn matches_js_pattern(source: &str, flags: &str, text: &str) -> Option<bool> {
    // Rust `regex` diverges from JS / PHP `SpacePress\RegExp` on a few constructs:
    // `\A`/`\z`/`\Z` are text anchors in Rust (literal escapes in JS without `u`),
    // `m` only breaks on `\n` in Rust (JS also treats `\r`, `\u2028`, `\u2029` as line terminators),
    // and `\w`/`\W`/`\d`/`\D`/`\b`/`\B`/`\s`/`\S` + `i` are Unicode-aware in Rust (ASCII-only in JS).
    // Defer those cases to runtime validation rather than risk false positives at check time.
    if source.contains("\\A") || source.contains("\\z") || source.contains("\\Z") {
        return None;
    }
    if flags.contains('m') && text.chars().any(|c| matches!(c, '\r' | '\u{2028}' | '\u{2029}')) {
        return None;
    }
    // `i` there also ties `ſ` to `s` and the Kelvin sign to `k`, which JavaScript doesn't without `u`.
    if flags.contains('i') && (!source.is_ascii() || source.contains("\\u") || source.contains("\\x")) {
        return None;
    }
    if !text.is_ascii()
        && (flags.contains('i')
            || ["\\w", "\\W", "\\d", "\\D", "\\b", "\\B", "\\s", "\\S"]
                .iter()
                .any(|esc| source.contains(esc)))
    {
        return None;
    }
    thread_local! {
        // Seed validation checks the same column pattern once per record; compile it once.
        static COMPILED: RefCell<std::collections::HashMap<(String, String), Option<regex::Regex>>> =
            RefCell::default();
    }
    COMPILED.with_borrow_mut(|compiled| {
        let re = compiled
            .entry((source.to_owned(), flags.to_owned()))
            .or_insert_with(|| {
                regex::RegexBuilder::new(source)
                    .case_insensitive(flags.contains('i'))
                    .multi_line(flags.contains('m'))
                    .dot_matches_new_line(flags.contains('s'))
                    .build()
                    .ok()
            })
            .as_ref()?;
        if flags.contains('y') {
            Some(re.find(text).is_some_and(|m| m.start() == 0))
        } else {
            Some(re.is_match(text))
        }
    })
}

fn validate_nested_fields_normalize(
    fields: &indexmap::IndexMap<String, Column>,
    map: &serde_json::Map<String, serde_json::Value>,
    skip_layout: bool,
) -> Option<(String, Option<String>)> {
    for key in map.keys() {
        if skip_layout && key == "layout" {
            continue;
        }
        if !fields.contains_key(key) {
            return Some((
                format!("Unknown field '{key}'"),
                crate::diag::suggest(key, fields.keys().map(String::as_str))
                    .map(|near| format!("did you mean `{near}`?")),
            ));
        }
    }
    for (sub_name, sub_col) in fields {
        match map.get(sub_name) {
            None => {
                if sub_col.default.is_none() && !sub_col.omit && (sub_col.not_null || sub_col.required) {
                    return Some((format!("{sub_name} is required"), None));
                }
            }
            Some(sub_val) => {
                if let Some(err) = validate_column_normalize(sub_col, sub_val, sub_name) {
                    return Some(err);
                }
            }
        }
    }
    None
}

fn validate_nested_fields_rules(
    fields: &indexmap::IndexMap<String, Column>,
    map: &serde_json::Map<String, serde_json::Value>,
) -> Option<(String, Option<String>)> {
    for (sub_name, sub_col) in fields {
        if let Some(sub_val) = map.get(sub_name)
            && !sub_val.is_null()
            && let Some(err) = validate_column_rules(sub_col, sub_val, sub_name)
        {
            return Some(err);
        }
    }
    None
}

/// Type, format, enum, and nested-shape checks matching PHP `Schema::normalize()`.
fn validate_column_normalize(
    column: &Column,
    value: &serde_json::Value,
    name: &str,
) -> Option<(String, Option<String>)> {
    use serde_json::Value;
    if value.is_null() {
        if column.not_null {
            return Some((format!("{name} is required"), None));
        }
        return None;
    }
    match column.ty {
        ColType::Integer => {
            if !is_safe_int(value) {
                return Some((format!("{name} must be an integer"), None));
            }
        }
        ColType::Media => {
            if !is_safe_int(value) {
                return Some((format!("{name} must be a media id"), None));
            }
        }
        ColType::File => {
            if !is_safe_int(value) {
                return Some((format!("{name} must be a file id"), None));
            }
        }
        ColType::Real => {
            if !value.as_number().and_then(|n| n.as_f64()).is_some_and(f64::is_finite) {
                return Some((format!("{name} must be a finite number"), None));
            }
        }
        ColType::Text | ColType::RichText => {
            if !value.is_string() {
                return Some((
                    format!("{name} must be a string"),
                    (value.is_number() || value.is_boolean()).then(|| format!("quote it: `{name}: \"{value}\"`")),
                ));
            }
        }
        ColType::Email => {
            if !value.as_str().is_some_and(is_valid_email) {
                return Some((format!("{name} must be an email address"), None));
            }
        }
        ColType::Url => {
            if !value.as_str().is_some_and(is_valid_url) {
                let help = value
                    .as_str()
                    .filter(|s| s.bytes().any(|b| matches!(b, b' ' | b'\t' | b'\r' | b'\n')))
                    .map(|_| "percent-encode spaces as %20".to_string());
                return Some((format!("{name} must be an absolute http(s) URL"), help));
            }
        }
        ColType::Slug => {
            if !value.as_str().is_some_and(crate::sync::files::valid_slug) {
                return Some((
                    format!(
                        "{name} must be a slug (lowercase letters, digits and single hyphens, at most 200 characters)"
                    ),
                    None,
                ));
            }
        }
        ColType::Boolean => {
            if !value.is_boolean() {
                return Some((format!("{name} must be a boolean"), None));
            }
        }
        ColType::Date => {
            if !value.as_str().is_some_and(|s| parse_date(s).is_some()) {
                return Some((format!("{name} must be a date (YYYY-MM-DD)"), None));
            }
        }
        ColType::Timestamp => {
            if !is_valid_timestamp(value) {
                return Some((
                    format!("{name} must be an ISO-8601 timestamp or epoch milliseconds"),
                    None,
                ));
            }
        }
        ColType::Json => {}
        ColType::Attestation => {
            let Value::Object(map) = value else {
                return Some((format!("{name} must be an attestation object"), None));
            };
            for (k, v) in map {
                match k.as_str() {
                    "by" => {
                        if !v.is_null() && safe_int_value(v).is_none() {
                            return Some(("by must be an integer".into(), None));
                        }
                    }
                    "at" => {
                        if !v.is_null() && !is_valid_timestamp(v) {
                            return Some(("at must be an ISO-8601 timestamp or epoch milliseconds".into(), None));
                        }
                    }
                    other => {
                        return Some((format!("Unknown field '{other}'"), None));
                    }
                }
            }
        }
        ColType::MediaList => {
            let Value::Array(items) = value else {
                return Some((format!("{name} must be a list of media ids"), None));
            };
            for item in items {
                if !is_json_integer(item) {
                    return Some((format!("{name} items must be media ids"), None));
                }
            }
        }
        ColType::RefList => {
            let Value::Array(items) = value else {
                return Some((format!("{name} must be a list of ids"), None));
            };
            let mut seen = BTreeSet::new();
            for item in items {
                let Some(id) = safe_int_value(item) else {
                    return Some((format!("{name} items must be ids"), None));
                };
                if !seen.insert(id) {
                    return Some((format!("{name} has a duplicate id {id}"), None));
                }
            }
        }
        ColType::Select => {
            let Value::Array(items) = value else {
                return Some((format!("{name} must be a list of options"), None));
            };
            let allowed = column.enum_values.as_deref().unwrap_or(&[]);
            let mut seen = BTreeSet::new();
            for item in items {
                let Some(s) = item.as_str() else {
                    return Some((format!("{name} items must be one of: {}", allowed.join(", ")), None));
                };
                if !allowed.iter().any(|v| v == s) {
                    return Some((format!("{name} items must be one of: {}", allowed.join(", ")), None));
                }
                if !seen.insert(s) {
                    return Some((format!("{name} has a duplicate value '{s}'"), None));
                }
            }
        }
        ColType::Group => {
            let Value::Object(map) = value else {
                return Some((format!("{name} must be an object"), None));
            };
            if let Some(fields) = &column.fields
                && let Some(err) = validate_nested_fields_normalize(fields, map, false)
            {
                return Some(err);
            }
        }
        ColType::Repeater => {
            let Value::Array(items) = value else {
                return Some((format!("{name} must be a list of objects"), None));
            };
            for item in items {
                let Value::Object(map) = item else {
                    return Some((format!("{name} items must be objects"), None));
                };
                if let Some(fields) = &column.fields
                    && let Some(err) = validate_nested_fields_normalize(fields, map, false)
                {
                    return Some(err);
                }
            }
        }
        ColType::Blocks => {
            let Value::Array(items) = value else {
                return Some((format!("{name} must be a list of objects"), None));
            };
            let layouts = column.layouts.as_ref();
            for item in items {
                let Value::Object(map) = item else {
                    return Some((format!("{name} items must be objects"), None));
                };
                let layout_name = map.get("layout").and_then(Value::as_str);
                let Some((layout_fields, _)) =
                    layout_name.and_then(|l| layouts.and_then(|ls| ls.get(l)).map(|f| (f, l)))
                else {
                    let names: Vec<&str> = layouts
                        .map(|ls| ls.keys().map(String::as_str).collect())
                        .unwrap_or_default();
                    return Some((format!("layout must be one of: {}", names.join(", ")), None));
                };
                if let Some(err) = validate_nested_fields_normalize(layout_fields, map, true) {
                    return Some(err);
                }
            }
        }
    }
    if column.ty != ColType::Select
        && let Some(allowed) = &column.enum_values
        && !value.as_str().is_some_and(|given| allowed.iter().any(|v| v == given))
    {
        return Some((format!("{name} must be one of: {}", allowed.join(", ")), None));
    }
    None
}

/// Rule checks (`min`, `max`, `pattern`, and recursive sub-field rules) matching PHP `Schema::checkRules()`.
fn validate_column_rules(column: &Column, value: &serde_json::Value, name: &str) -> Option<(String, Option<String>)> {
    use serde_json::Value;
    if value.is_null() {
        return None;
    }
    let measured = match column.ty {
        ColType::Text | ColType::Email | ColType::Url | ColType::Slug | ColType::RichText => {
            value.as_str().map(|text| (text.chars().count() as f64, "character"))
        }
        ColType::MediaList | ColType::Select | ColType::RefList | ColType::Repeater | ColType::Blocks => {
            value.as_array().map(|items| (items.len() as f64, "item"))
        }
        ColType::Integer | ColType::Real | ColType::Media | ColType::File => {
            value.as_number().and_then(|n| n.as_f64()).map(|n| (n, ""))
        }
        ColType::Boolean
        | ColType::Date
        | ColType::Timestamp
        | ColType::Json
        | ColType::Group
        | ColType::Attestation => None,
    };
    if let Some((size, unit)) = measured {
        let verb = if unit == "item" { "have" } else { "be" };
        if let Some(min) = column.rules.min.filter(|min| size < *min) {
            return Some((
                format!("{name} must {verb} at least {}", format_rule_count(min, unit)),
                None,
            ));
        }
        if let Some(max) = column.rules.max.filter(|max| size > *max) {
            let has = match unit {
                "" => String::new(),
                unit => format!("it has {}", format_rule_count(size, unit)),
            };
            return Some((
                format!("{name} must {verb} at most {}", format_rule_count(max, unit)),
                (!has.is_empty()).then_some(has),
            ));
        }
    }
    if let (Some((source, flags)), Some(text)) = (&column.rules.pattern, value.as_str())
        && matches_js_pattern(source, flags, text) == Some(false)
    {
        return Some((format!("{name} must match /{source}/{flags}"), None));
    }
    match column.ty {
        ColType::Group => {
            if let (Some(fields), Value::Object(map)) = (&column.fields, value)
                && let Some(err) = validate_nested_fields_rules(fields, map)
            {
                return Some(err);
            }
        }
        ColType::Repeater => {
            if let (Some(fields), Value::Array(items)) = (&column.fields, value) {
                for item in items {
                    if let Value::Object(map) = item
                        && let Some(err) = validate_nested_fields_rules(fields, map)
                    {
                        return Some(err);
                    }
                }
            }
        }
        ColType::Blocks => {
            if let (Some(layouts), Value::Array(items)) = (&column.layouts, value) {
                for item in items {
                    if let Value::Object(map) = item
                        && let Some(layout_name) = map.get("layout").and_then(Value::as_str)
                        && let Some(layout_fields) = layouts.get(layout_name)
                        && let Some(err) = validate_nested_fields_rules(layout_fields, map)
                    {
                        return Some(err);
                    }
                }
            }
        }
        ColType::Integer
        | ColType::Real
        | ColType::Text
        | ColType::Boolean
        | ColType::Timestamp
        | ColType::Date
        | ColType::Json
        | ColType::Email
        | ColType::Url
        | ColType::Slug
        | ColType::RichText
        | ColType::Media
        | ColType::File
        | ColType::MediaList
        | ColType::Select
        | ColType::RefList
        | ColType::Attestation => {}
    }
    None
}

/// Validate one column value against `Schema::normalize()` and `Schema::checkRules()` parity rules.
/// Returns `Some((message, help))` on the first problem, or `None` if valid.
pub fn validate_column_value(
    column: &Column,
    value: &serde_json::Value,
    name: &str,
) -> Option<(String, Option<String>)> {
    if let Some(err) = validate_column_normalize(column, value, name) {
        return Some(err);
    }
    validate_column_rules(column, value, name)
}

/// A `beforeCreate`/`beforeUpdate` hook may fill or change fields, so seed checks defer to runtime.
fn has_before_write_hook(collection: &crate::schema::Collection) -> bool {
    use crate::schema::HookKind;
    [HookKind::BeforeCreate, HookKind::BeforeUpdate]
        .iter()
        .any(|hook| collection.hooks.contains_key(hook))
}

/// What the seed would refuse in one record's fields, as (field, message, help), in the runtime's
/// own words (`Sync\Wire::decode`, `Schema::normalize`, `Schema::checkRules`, `Db::insert`).
///
/// Covers every non-reference, non-system column type and rule (`min`, `max`, `pattern`, `enum`,
/// nested `group`/`repeater`/`blocks`). References (`ref` / `refList`) are resolved and checked in
/// Pass 2 of [`seed_records`]; custom JS `validate` functions and any kind with a `beforeCreate`
/// or `beforeUpdate` hook stay for the runtime, which runs the hook before checking values.
fn seed_field_problem(
    collection: &crate::schema::Collection,
    fields: &serde_json::Map<String, serde_json::Value>,
    runtime_fields: bool,
) -> Option<(String, String, Option<String>)> {
    let primary_key = collection.primary_key().map(|c| c.name.as_str());
    let content = collection.content.as_deref();
    let translations = |c: &Column| c.name == "translations" && collection.localized && c.system;
    // `Sync\Wire::fieldNames`: the fields a record may carry.
    let writable = |c: &Column| {
        Some(c.name.as_str()) != primary_key
            && Some(c.name.as_str()) != content
            && c.name != "uid"
            && !c.read_only
            && c.on_update.is_none()
            && !c.hidden
            && c.ty != ColType::Attestation
            && (!c.derived || translations(c))
    };
    // `Sync\Routes::seeds_modified`: a `seed:` file may date its item with WordPress's modified date.
    let dates_modified = collection.seed_only && collection.editor && collection.commerce.is_none();
    let hooked = has_before_write_hook(collection);
    for (name, value) in fields {
        if dates_modified && name == "updatedAt" && collection.columns.get(name).is_some_and(|c| c.system) {
            if value.is_null() || is_valid_timestamp(value) {
                continue;
            }
            return Some((
                name.clone(),
                "updatedAt must be an ISO-8601 timestamp or epoch milliseconds".into(),
                None,
            ));
        }
        let Some(column) = collection.columns.get(name).filter(|c| writable(c)) else {
            // With `runtimeSchema` the site may have fields this build doesn't declare.
            if runtime_fields {
                continue;
            }
            let names = collection
                .columns
                .values()
                .filter(|c| writable(c))
                .map(|c| c.name.as_str());
            return Some((
                name.clone(),
                format!("Unknown or generated field '{name}'"),
                crate::diag::suggest(name, names).map(|near| format!("did you mean `{near}`?")),
            ));
        };
        // Drafts' own fields follow rules the write applies, references are resolved and checked
        // in Pass 2 of `seed_records`, and a hook runs before validation and may change values.
        if column.system || column.references.is_some() || hooked {
            continue;
        }
        // `Db::insert` derives a `slug({ source })` when left out, null, or empty.
        if column.ty == ColType::Slug && column.source.is_some() && (value.is_null() || value.as_str() == Some("")) {
            continue;
        }
        if let Some((message, help)) = validate_column_value(column, value, name) {
            return Some((name.clone(), message, help));
        }
    }
    // A new record needs every required field (`Db::insert`); WooCommerce fills its own.
    if collection.commerce.is_none() {
        for column in collection.columns.values() {
            if writable(column)
                && !column.system
                && !column.optional_on_insert()
                && Some(column.name.as_str()) != collection.slug.as_deref()
                && !collection.before_create_fills.contains(&column.name)
                && !fields.contains_key(&column.name)
            {
                return Some((column.name.clone(), format!("{} is required", column.name), None));
            }
        }
    }
    None
}

/// The first HTML block of a Markdown body, as (line in the body, its opening text). The runtime
/// reads one as a Custom HTML block (`core/html`), which `Sync\Markdown::fromBlocks` refuses to
/// write back, so the record would be refused when it is seeded. HTML inside a line of text is
/// kept, and code is text.
///
/// A body that holds serialized blocks (`<!-- wp:`) is read by WordPress's own parser, and one
/// that writes a component's tag (`<Callout>`, when the app has components content may use) is
/// split around its tags and judged by what it reads back as: the runtime decides both.
fn markdown_html_block(body: &str, components: bool) -> Option<(usize, String)> {
    use pulldown_cmark::{Event, Parser, Tag};
    if body.contains("<!-- wp:")
        || components
            && body.lines().any(|line| {
                line.strip_prefix('<')
                    .is_some_and(|rest| rest.starts_with(|c: char| c.is_ascii_uppercase()))
            })
    {
        return None;
    }
    for (event, range) in Parser::new(body).into_offset_iter() {
        if !matches!(event, Event::Start(Tag::HtmlBlock)) {
            continue;
        }
        let html = body[range.clone()].trim();
        // pulldown-cmark's CommonMark adds `search` to the block tags; the runtime's
        // league/commonmark doesn't, and reads `<search>` as inline HTML in a paragraph.
        if html.get(..7).is_some_and(|tag| tag.eq_ignore_ascii_case("<search"))
            && html[7..].starts_with(|c: char| c == '>' || c == '/' || c.is_ascii_whitespace())
        {
            continue;
        }
        let line = body[..range.start].matches('\n').count() + 1;
        let shown = html.lines().next().unwrap_or_default();
        let shown = match shown.char_indices().nth(60) {
            Some((end, _)) => format!("{}…", &shown[..end]),
            None => shown.to_string(),
        };
        return Some((line, shown));
    }
    None
}

fn seed_diagnostic(path: &Path, text: &str, line: usize, message: String) -> Diag {
    let file = crate::diag::register_file(path, text);
    Diag::new(crate::diag::line_span(file, text, line), message)
}

struct PendingRecord {
    uid: String,
    fields: serde_json::Map<String, serde_json::Value>,
    body: Option<String>,
    shown: String,
    path: PathBuf,
    text: String,
}

struct PendingCollection<'a> {
    name: String,
    collection: &'a crate::schema::Collection,
    format: serde_json::Value,
    nested: bool,
    records: Vec<PendingRecord>,
}

struct CollectionIndex {
    uids: BTreeSet<String>,
    /// Present when the collection has a `slug` column; maps slug -> canonical uid(s).
    slugs: Option<BTreeMap<String, Vec<String>>>,
}

fn collection_slug_column(collection: &crate::schema::Collection) -> Option<&Column> {
    collection
        .slug
        .as_deref()
        .and_then(|s| collection.columns.get(s))
        .or_else(|| collection.columns.values().find(|c| c.ty == ColType::Slug))
}

/// ASCII slug derivation matching PHP `Db::slugify()` for pure-ASCII strings.
fn ascii_slugify(s: &str) -> String {
    let mut out = String::new();
    let mut prev_dash = false;
    for b in s.bytes() {
        if b.is_ascii_alphanumeric() {
            out.push(b.to_ascii_lowercase() as char);
            prev_dash = false;
        } else if !out.is_empty() && !prev_dash {
            out.push('-');
            prev_dash = true;
        }
    }
    let trimmed = out.trim_end_matches('-');
    let capped = &trimmed[..trimmed.len().min(190)];
    capped.trim_end_matches('-').to_string()
}

fn record_slug(
    collection: &crate::schema::Collection,
    fields: &serde_json::Map<String, serde_json::Value>,
) -> Option<String> {
    let col = collection_slug_column(collection)?;
    if let Some(s) = fields.get(&col.name).and_then(serde_json::Value::as_str)
        && !s.is_empty()
    {
        return Some(s.to_string());
    }
    if let Some(src) = &col.source
        && let Some(text) = fields.get(src).and_then(serde_json::Value::as_str)
        && text.is_ascii()
    {
        let derived = ascii_slugify(text);
        if !derived.is_empty() {
            return Some(derived);
        }
    }
    None
}

fn resolve_ref_string(
    raw: &str,
    target_name: &str,
    field_name: &str,
    indexes: &BTreeMap<String, CollectionIndex>,
    check: bool,
) -> Result<Option<String>, (String, Option<String>)> {
    if crate::sync::uid::valid(raw) {
        if let Some(target) = indexes.get(target_name)
            && check
            && !target.uids.contains(raw)
        {
            let help = match &target.slugs {
                Some(_) => format!(
                    "use an existing {target_name} record's slug or `uid`, or add the missing {target_name} file"
                ),
                None => format!("use an existing {target_name} record's `uid`, or add the missing {target_name} file"),
            };
            return Err((
                format!("{field_name}: no {target_name} record has uid `{raw}`"),
                Some(help),
            ));
        }
        return Ok(None);
    }
    if let Some(target) = indexes.get(target_name)
        && let Some(slugs) = &target.slugs
    {
        if let Some(matches) = slugs.get(raw) {
            if matches.len() == 1 {
                return Ok(Some(matches[0].clone()));
            }
            if check {
                return Err((
                    format!(
                        "{field_name}: slug `{raw}` is ambiguous in {target_name} (matches {})",
                        matches.join(", ")
                    ),
                    Some(format!(
                        "use the target record's `uid` directly, or give each {target_name} record a unique slug"
                    )),
                ));
            }
            return Ok(None);
        }
        if check {
            let near = crate::diag::suggest(raw, slugs.keys().map(String::as_str));
            let help = match near {
                Some(near) => {
                    format!("did you mean `{near}`? a ref to {target_name} takes the target record's slug or `uid`")
                }
                None => format!("a ref to {target_name} takes the target record's slug or `uid` (`zr_...`)"),
            };
            return Err((
                format!("{field_name}: no {target_name} record has slug `{raw}`"),
                Some(help),
            ));
        }
        return Ok(None);
    }
    if check {
        return Err((
            format!(
                "{field_name}: `{raw}` must be a {target_name} uid (`zr_` followed by 20 lowercase hex characters)"
            ),
            Some(format!(
                "{target_name} is not synced locally with a slug column, so references must use its `uid`"
            )),
        ));
    }
    Ok(None)
}

fn resolve_record_references(
    collection: &crate::schema::Collection,
    nested: bool,
    record: &mut PendingRecord,
    indexes: &BTreeMap<String, CollectionIndex>,
    check: bool,
) -> Result<(), Diag> {
    use serde_json::Value;

    let hooked = has_before_write_hook(collection);
    let fail = |record: &PendingRecord, field: &str, message: String, help: Option<String>| -> Diag {
        let problem = seed_diagnostic(&record.path, &record.text, field_line(&record.text, field), message);
        match help {
            Some(help) => problem.help(help),
            None => problem,
        }
    };

    let keys: Vec<String> = record.fields.keys().cloned().collect();
    for field_name in keys {
        let Some(column) = collection.columns.get(&field_name) else {
            continue;
        };
        let Some(reference) = &column.references else {
            continue;
        };
        // Folder-tree sync already set `parent` from the folder hierarchy.
        if nested && field_name == "parent" {
            continue;
        }
        let target_name = reference.collection.as_str();
        let target_has_slugs = indexes.get(target_name).is_some_and(|idx| idx.slugs.is_some());

        if column.ty == ColType::RefList {
            let Some(value) = record.fields.get_mut(&field_name) else {
                continue;
            };
            if value.is_null() && !column.not_null {
                continue;
            }
            let Value::Array(items) = value else {
                if check && !hooked {
                    let msg = if target_has_slugs {
                        format!("{field_name} must be a list of {target_name} slugs or uids")
                    } else {
                        format!("{field_name} must be a list of {target_name} uids")
                    };
                    return Err(fail(record, &field_name, msg, None));
                }
                continue;
            };
            let mut seen_uids: BTreeSet<String> = BTreeSet::new();
            let mut resolved_items: Vec<(usize, String)> = Vec::new();
            let mut error: Option<(String, Option<String>)> = None;
            for (idx, item) in items.iter().enumerate() {
                let Some(raw) = item.as_str() else {
                    if check && !hooked {
                        let msg = if target_has_slugs {
                            format!("{field_name} items must be {target_name} slugs or uids")
                        } else {
                            format!("{field_name} items must be {target_name} uids")
                        };
                        error = Some((msg, None));
                        break;
                    }
                    continue;
                };
                match resolve_ref_string(raw, target_name, &field_name, indexes, check) {
                    Ok(Some(uid)) => {
                        if check && !seen_uids.insert(uid.clone()) {
                            error = Some((
                                format!("{field_name} has a duplicate reference to `{raw}` ({uid})"),
                                None,
                            ));
                            break;
                        }
                        resolved_items.push((idx, uid));
                    }
                    Ok(None) => {
                        if check && crate::sync::uid::valid(raw) && !seen_uids.insert(raw.to_string()) {
                            error = Some((format!("{field_name} has a duplicate reference `{raw}`"), None));
                            break;
                        }
                    }
                    Err(e) => {
                        error = Some(e);
                        break;
                    }
                }
            }
            if let Some((msg, help)) = error {
                return Err(fail(record, &field_name, msg, help));
            }
            for (idx, uid) in resolved_items {
                items[idx] = Value::String(uid);
            }
            let len = items.len() as f64;
            if check && !hooked {
                if let Some(min) = column.rules.min.filter(|min| len < *min) {
                    return Err(fail(
                        record,
                        &field_name,
                        format!("{field_name} must have at least {}", format_rule_count(min, "item")),
                        None,
                    ));
                }
                if let Some(max) = column.rules.max.filter(|max| len > *max) {
                    return Err(fail(
                        record,
                        &field_name,
                        format!("{field_name} must have at most {}", format_rule_count(max, "item")),
                        Some(format!("it has {}", format_rule_count(len, "item"))),
                    ));
                }
            }
        } else {
            let outcome: Result<Option<String>, (String, Option<String>)> = match record.fields.get(&field_name) {
                None => Ok(None),
                Some(Value::Null) => {
                    if check && !hooked && column.not_null && column.default.is_none() {
                        Err((format!("{field_name} is required"), None))
                    } else {
                        Ok(None)
                    }
                }
                Some(Value::String(raw)) => resolve_ref_string(raw, target_name, &field_name, indexes, check),
                Some(_) => {
                    if check && !hooked {
                        let msg = if target_has_slugs {
                            format!("{field_name} must be the slug or uid of a {target_name} record")
                        } else {
                            format!("{field_name} must be the uid of a {target_name} record")
                        };
                        Err((msg, None))
                    } else {
                        Ok(None)
                    }
                }
            };
            match outcome {
                Ok(Some(uid)) => {
                    record.fields.insert(field_name, Value::String(uid));
                }
                Ok(None) => {}
                Err((msg, help)) => return Err(fail(record, &field_name, msg, help)),
            }
        }
    }
    Ok(())
}

/// Each synced kind's files as seed records (`wp spacepress seed --records`), as a publish seeds a Space:
/// one `{collection, format, records}` document per kind, by kind name, parents before children.
///
/// Pass 1 parses every synced collection and builds a per-collection index of canonical `uid`s and
/// `slug`s. Pass 2 validates and resolves `ref()` and `refList()` fields across collections,
/// rewriting target slugs to their canonical `uid`s in the compiled seed JSON.
///
/// With `check`, a file the seed would refuse on the site is an error here, at the file and the
/// field ([`seed_field_problem`], [`markdown_html_block`]): what a project built from disk gets,
/// where the author can fix the file. A captured source bundle is compiled without it, as before:
/// the site answers for each record there, and one it already has is kept whatever its file says.
/// Compiles seed records for collections that ship in the standalone plugin's seed manifest:
/// all file-backed collections when `schema.seed` or `schema.store` is enabled, otherwise only
/// collections explicitly configured with `seed:`.
pub(crate) fn shipped_seed_records(
    fs: &dyn Fs,
    root: &Path,
    schema: &crate::schema::Schema,
    check: bool,
) -> Result<Vec<(String, serde_json::Value)>, Diag> {
    seed_records_inner(fs, root, schema, check, true)
}

pub(crate) fn seed_records(
    fs: &dyn Fs,
    root: &Path,
    schema: &crate::schema::Schema,
    check: bool,
) -> Result<Vec<(String, serde_json::Value)>, Diag> {
    seed_records_inner(fs, root, schema, check, false)
}

fn seed_records_inner(
    fs: &dyn Fs,
    root: &Path,
    schema: &crate::schema::Schema,
    check: bool,
    only_shipped: bool,
) -> Result<Vec<(String, serde_json::Value)>, Diag> {
    let project = crate::project_root::ProjectRoot::new(fs, root).map_err(io)?;
    let scoped = project.scoped(fs);
    let root = project.real();

    // Pass 1: read, parse, and validate non-reference fields for every synced collection, and
    // index every collection's canonical uids and slugs.
    let mut pending: Vec<PendingCollection<'_>> = Vec::new();
    let mut indexes: BTreeMap<String, CollectionIndex> = BTreeMap::new();

    for (name, collection) in &schema.collections {
        if only_shipped && !(schema.seed || collection.seed_only || schema.store.is_some()) {
            continue;
        }
        let Some(sync) = &collection.sync else { continue };
        let mut records: Vec<PendingRecord> = Vec::new();
        // uid → the file that has it, so a copied file's error names both.
        let mut uids: BTreeMap<String, String> = BTreeMap::new();
        let mut validate = |path: &Path,
                            text: &str,
                            uid: &str,
                            fields: &serde_json::Map<String, serde_json::Value>,
                            body: Option<&str>| {
            let diagnostic = |line, message| seed_diagnostic(path, text, line, message);
            let shown = relative(root, path).map_err(io)?;
            if let Some(other) = uids.insert(uid.to_owned(), shown.clone()) {
                return Err(diagnostic(
                    field_line(text, "uid"),
                    format!("{shown} and {other} have the same uid {uid}"),
                )
                .help("a copied file keeps its `uid` line: delete that line from the copy"));
            }
            // What the seed would refuse, found here so the build names the file and the field.
            if check
                && let Some((field, message, help)) =
                    seed_field_problem(collection, fields, schema.runtime_schema.is_some())
            {
                let problem = diagnostic(field_line(text, &field), message);
                return Err(match help {
                    Some(help) => problem.help(help),
                    None => problem,
                });
            }
            if check
                && sync["format"] == "md"
                && collection
                    .content
                    .as_ref()
                    .is_some_and(|c| collection.columns.get(c).is_some_and(|c| c.ty == ColType::RichText))
                && let Some(body) = body
                && let Some((line, html)) = markdown_html_block(body, !schema.blocks.is_empty())
            {
                // The body is the end of the file, so its lines count from where the front matter stops.
                let first = text.lines().count().saturating_sub(body.lines().count());
                return Err(diagnostic(
                    first + line,
                    format!("`{html}` is an HTML block, which a Markdown file can't hold: WordPress stores it as a Custom HTML block that can't be written back as Markdown"),
                )
                .help("write it in Markdown, or put the markup in a component the content may use (`export const blocks` in sp/components/) and write its tag"));
            }
            Ok(shown)
        };
        let nested = sync["nested"] == true;
        let sync_dir = root.join(sync["dir"].as_str().unwrap_or("."));
        if let shape @ (crate::sync::files::Shape::File(_) | crate::sync::files::Shape::Bundle(_)) =
            crate::sync::files::shape(sync)
        {
            records = placed_seed_records(&scoped, root, name, collection, &shape, &mut validate)?;
        } else {
            // A folder tree: (record index, the file holding its parent), resolved once every file is read.
            let mut parents: Vec<(usize, Option<String>)> = Vec::new();
            let mut by_path: BTreeMap<String, String> = BTreeMap::new();
            // Each placed file's slug, to the path below the sync folder that has it.
            let mut by_slug: BTreeMap<String, String> = BTreeMap::new();
            for path in sync_files(&scoped, root, sync)? {
                let text = scoped.read_to_string(&path).map_err(io)?;
                let parsed = if sync["format"] == "md" {
                    crate::sync::files::md_record(&text)
                } else {
                    crate::sync::files::json_record(&text, collection.content.is_some())
                };
                let diagnostic = |line, message| seed_diagnostic(&path, &text, line, message);
                let (mut fields, body) = parsed.map_err(|(line, message)| diagnostic(line, message))?;
                if collection.commerce.as_deref() == Some("product")
                    && fields.get("price").is_some_and(|v| !v.is_string() && !v.is_null())
                {
                    return Err(diagnostic(
                        1,
                        "price must be an exact decimal string (quote it in front matter)".into(),
                    ));
                }
                // Below the sync folder: what a folder-tree file is named by, and its stable identity.
                let below = relative(&sync_dir, &path).map_err(io)?;
                let place = if nested {
                    let format = sync["format"].as_str().unwrap_or("md");
                    let slug_col = collection.slug.clone().expect("a folder-tree sync has a slug");
                    let (slug, parent) = crate::sync::files::check_draft_folder(&path, &fields, &slug_col)
                        .and_then(|()| crate::sync::files::tree_place(&below, format))
                        .map_err(|message| diagnostic(1, message))?;
                    for (key, what) in [(slug_col.as_str(), "slug"), ("parent", "parent")] {
                        if fields.contains_key(key) {
                            return Err(diagnostic(
                                1,
                                format!(
                                    "`{key}` comes from where the file is: its {what} is set by its path ({below})"
                                ),
                            ));
                        }
                    }
                    fields.insert(slug_col, serde_json::Value::String(slug));
                    Some(parent)
                } else {
                    None
                };
                let placed_slug = if place.is_some() {
                    // Slugs are unique in a kind, and a file without a uid is identified by its slug.
                    let slug = fields[collection.slug.as_deref().unwrap_or("slug")]
                        .as_str()
                        .unwrap_or_default()
                        .to_string();
                    if let Some(other) = by_slug.get(&slug).filter(|_| !slug.is_empty()) {
                        return Err(diagnostic(
                            1,
                            format!(
                                "{below} and {other} both have the slug `{slug}`; a kind's slugs are unique, so rename one"
                            ),
                        ));
                    }
                    Some(slug)
                } else {
                    None
                };
                let uid = match fields.shift_remove("uid") {
                    None if nested => crate::sync::uid::for_tree_file(
                        name,
                        fields[collection.slug.as_deref().unwrap_or("slug")]
                            .as_str()
                            .unwrap_or_default(),
                    ),
                    None => crate::sync::uid::for_file(name, &path.file_name().unwrap_or_default().to_string_lossy()),
                    Some(serde_json::Value::String(uid)) if crate::sync::uid::valid(&uid) => uid,
                    Some(_) => {
                        return Err(diagnostic(
                            1,
                            "uid must be zr_ followed by 20 lowercase hex characters".into(),
                        ));
                    }
                };
                let shown = validate(&path, &text, &uid, &fields, body.as_deref())?;
                if let Some(parent) = place {
                    parents.push((records.len(), parent));
                    if let Some(slug) = placed_slug {
                        by_slug.insert(slug, below.clone());
                    }
                    by_path.insert(below, uid.clone());
                }
                records.push(PendingRecord {
                    uid,
                    fields,
                    body,
                    shown,
                    path,
                    text,
                });
            }
            if nested {
                // Each record's parent is its folder's index file, by uid; parents are seeded before
                // their children, so every reference names a row that already exists.
                let mut depth = vec![0usize; records.len()];
                for (index, parent) in &parents {
                    if let Some(parent) = parent {
                        let Some(uid) = by_path.get(parent) else {
                            return Err(failure(format!(
                                "{}: its folder has no {}, the page the folder stands for",
                                records[*index].shown, parent
                            )));
                        };
                        records[*index]
                            .fields
                            .insert("parent".into(), serde_json::Value::String(uid.clone()));
                        depth[*index] = parent.matches('/').count();
                    }
                }
                let mut ordered: Vec<(usize, PendingRecord)> = depth.into_iter().zip(records).collect();
                ordered.sort_by(|a, b| a.0.cmp(&b.0).then_with(|| a.1.shown.cmp(&b.1.shown)));
                records = ordered.into_iter().map(|(_, r)| r).collect();
            }
        }

        let has_slug = collection_slug_column(collection).is_some();
        let mut index_uids = BTreeSet::new();
        let mut index_slugs = has_slug.then(BTreeMap::<String, Vec<String>>::new);
        for rec in &records {
            index_uids.insert(rec.uid.clone());
            if let Some(slugs) = &mut index_slugs
                && let Some(slug) = record_slug(collection, &rec.fields)
            {
                slugs.entry(slug).or_default().push(rec.uid.clone());
            }
        }
        indexes.insert(
            name.clone(),
            CollectionIndex {
                uids: index_uids,
                slugs: index_slugs,
            },
        );
        pending.push(PendingCollection {
            name: name.clone(),
            collection,
            format: sync["format"].clone(),
            nested,
            records,
        });
    }

    // Pass 2: resolve slug references to canonical uids and validate all reference fields.
    let mut seeds = Vec::with_capacity(pending.len());
    for mut coll in pending {
        for rec in &mut coll.records {
            resolve_record_references(coll.collection, coll.nested, rec, &indexes, check)?;
        }
        let records: Vec<serde_json::Value> = coll
            .records
            .into_iter()
            .map(|r| serde_json::json!({"uid": r.uid, "fields": r.fields, "body": r.body, "path": r.shown}))
            .collect();
        seeds.push((
            coll.name.clone(),
            serde_json::json!({"collection": coll.name, "format": coll.format, "records": records}),
        ));
    }
    Ok(seeds)
}

/// Seed records of a single-file (`AGENTS.md`) or folder-per-record (`skills/*/SKILL.md`) sync,
/// each with the uid `spacepress sync` gives it: from its front matter, else from its place.
fn placed_seed_records(
    fs: &dyn Fs,
    root: &Path,
    name: &str,
    collection: &crate::schema::Collection,
    shape: &crate::sync::files::Shape,
    validate: &mut impl FnMut(
        &Path,
        &str,
        &str,
        &serde_json::Map<String, serde_json::Value>,
        Option<&str>,
    ) -> Result<String, Diag>,
) -> Result<Vec<PendingRecord>, Diag> {
    use crate::sync::files::{self as layout, Shape};
    let sync = collection.sync.as_ref().expect("a placed sync");
    let sync_dir = root.join(sync["dir"].as_str().unwrap_or("."));
    let mut grouped: BTreeMap<PathBuf, Vec<PathBuf>> = BTreeMap::new();
    for path in sync_files(fs, root, sync)? {
        let key = match shape {
            Shape::Bundle(_) => {
                let below = relative(&sync_dir, &path).map_err(io)?;
                sync_dir.join(below.split('/').next().unwrap_or_default())
            }
            _ => path.clone(),
        };
        grouped.entry(key).or_default().push(path);
    }
    let slug_col = collection.slug.clone().unwrap_or_else(|| "slug".into());
    let mut out = Vec::new();
    for (key, paths) in grouped {
        let (entry_path, slug) = match shape {
            Shape::File(file) => (sync_dir.join(file), None),
            Shape::Bundle(entry) => (
                key.join(entry),
                Some(key.file_name().unwrap_or_default().to_string_lossy().into_owned()),
            ),
            _ => unreachable!("only placed shapes"),
        };
        let shown = relative(root, &entry_path).map_err(io)?;
        let text = fs.read_to_string(&entry_path).map_err(io)?;
        let parsed = if sync["format"] == "json" {
            layout::json_record(&text, collection.content.is_some())
        } else {
            layout::md_record_plain(&text)
        };
        let (mut fields, body) = parsed.map_err(|(line, message)| failure(format!("{shown}:{line}: {message}")))?;
        let derived = match (&slug, shape) {
            (Some(slug), _) => {
                if !layout::valid_slug(slug) {
                    return Err(failure(format!(
                        "{shown}: `{slug}` isn't a slug: name folders with lowercase letters, digits and single hyphens"
                    )));
                }
                for key in [slug_col.as_str(), layout::BUNDLE_FILES] {
                    if fields.contains_key(key) {
                        return Err(failure(format!(
                            "{shown}: `{key}` comes from the folder; remove it from the front matter"
                        )));
                    }
                }
                let mut companions = Vec::new();
                for path in paths.iter().filter(|p| **p != entry_path) {
                    companions.push((relative(&key, path).map_err(io)?, fs.read(path).map_err(io)?));
                }
                fields.insert(slug_col.clone(), serde_json::Value::String(slug.clone()));
                fields.insert(
                    layout::BUNDLE_FILES.into(),
                    layout::manifest(&companions)
                        .map_err(|why| failure(format!("{}/{why}", relative(root, &key).unwrap_or_default())))?,
                );
                crate::sync::uid::for_tree_file(name, slug)
            }
            (None, Shape::File(file)) => crate::sync::uid::for_file(name, file),
            _ => unreachable!("only placed shapes"),
        };
        let uid = match fields.shift_remove("uid") {
            None => derived,
            Some(serde_json::Value::String(uid)) if crate::sync::uid::valid(&uid) => uid,
            Some(_) => {
                return Err(failure(format!(
                    "{shown}: uid must be zr_ followed by 20 lowercase hex characters"
                )));
            }
        };
        validate(&entry_path, &text, &uid, &fields, body.as_deref())?;
        out.push(PendingRecord {
            uid,
            fields,
            body,
            shown,
            path: entry_path,
            text,
        });
    }
    Ok(out)
}

/// `compile`, optionally without the schema-independent runtime plugins (a build store keeps
/// those once per revision).
#[cfg(feature = "host")]
pub(crate) fn compile_tree(
    source: &Path,
    output: &Path,
    assets: &Path,
    previous: Option<&Path>,
    runtime: bool,
) -> Result<Compiled, Diag> {
    let bytes = std::fs::read(source.join(MANIFEST_FILE)).map_err(io)?;
    let manifest: Manifest = serde_json::from_slice(&bytes).map_err(|e| failure(e.to_string()))?;
    if manifest.format != FORMAT
        || manifest.name.is_empty()
        || !manifest
            .name
            .bytes()
            .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-')
    {
        return Err(failure("invalid source bundle format or app name"));
    }
    let mut sources = read_bundles(
        source,
        [(APP_FILE, &manifest.app_sha256), (VENDOR_FILE, &manifest.vendor_sha256)],
    )?;
    let layout = sources
        .files
        .get(crate::layout::CONFIG)
        .map(|src| crate::layout::Layout::from_config_source(Path::new(crate::layout::CONFIG), src))
        .transpose()?
        .unwrap_or_default();
    let old_ledger = layout.old_ledger();
    if !layout.is_root()
        && sources.files.keys().any(|path| {
            path.strip_prefix(&old_ledger)
                .is_some_and(|suffix| suffix.starts_with('/'))
        })
    {
        return Err(crate::pipeline::moved_ledger_for(&layout));
    }
    // A capture from before `sp/app/` may hold TSX pages for the old renderer (`pages/`, with
    // their `sp/pages.json` artifact). There is no renderer for them any more, and compiling the
    // rest would publish the site without its pages.
    if layout.is_default()
        && let Some(path) = sources
            .files
            .keys()
            .find(|p| *p == "sp/pages.json" || p.starts_with("pages/"))
    {
        return Err(failure(format!(
            "this bundle has TSX pages from the old pages renderer ({path}), which SpacePress no longer has"
        ))
        .help(
            "move the pages to sp/app/ (/docs/core/pages-and-islands), then publish again with `spacepress sources`",
        ));
    }
    let name = manifest.name;
    let root = source.join("modules");
    let ledger_prefix = layout.migrations();
    let source_migrations = sources
        .files
        .iter()
        .filter_map(|(path, text)| {
            path.strip_prefix(&ledger_prefix)?
                .strip_prefix('/')
                .map(|name| (name, text))
        })
        .map(|(name, text)| {
            safe_migration_name(name)?;
            Ok((name.to_owned(), text.clone()))
        })
        .collect::<Result<Vec<_>, Diag>>()?;
    let marked = sources.guarded;
    let mut private_paths = Vec::new();
    let mut private = Vec::new();
    if marked {
        for (file, text) in &sources.binary {
            if let Some(path) = file.strip_prefix("public/")
                && !crate::app_plugin::stays_open(path)
            {
                let bytes =
                    crate::assets::base64_decode(text).ok_or_else(|| failure(format!("invalid base64 for {file}")))?;
                private_paths.push(format!("/{path}"));
                private.push((path.to_string(), bytes));
            }
        }
        sources
            .binary
            .retain(|file, _| file.strip_prefix("public/").is_none_or(crate::app_plugin::stays_open));
    }
    let fs = Rc::new(CapturedFs {
        root: root.clone(),
        sources,
    });
    let entry = root.join(crate::layout::CONFIG);
    let program = loader::load_from(fs.clone(), &entry).map_err(|mut d| d.remove(0))?;
    let previous_migrations = previous.map(|p| p.join("migrations"));
    let mut prev_entries: Vec<(String, serde_json::Value)> = Vec::new();
    let mut prev_folders: Vec<String> = Vec::new();
    if let Some(p) = &previous_migrations
        && p.is_dir()
    {
        for entry in std::fs::read_dir(p).map_err(io)? {
            let entry = entry.map_err(io)?;
            let path = entry.path();
            if path.is_dir() {
                let id = entry.file_name().to_string_lossy().into_owned();
                let ops_bytes = std::fs::read(path.join("ops.json")).map_err(io)?;
                let ops: serde_json::Value = serde_json::from_slice(&ops_bytes).map_err(|e| failure(e.to_string()))?;
                prev_entries.push((id.clone(), ops));
                prev_folders.push(id);
            }
        }
    }
    let built = pipeline::build(Path::new(&name), &program, || {
        pipeline::Previous::from_entries(prev_entries)
    })
    .map_err(|mut d| d.remove(0))?;
    if built.plugins.as_ref().is_some_and(|p| !p.plugins.is_empty()) {
        return Err(failure("hosted apps cannot install WordPress plugins"));
    }
    let seeds = seed_records(&*fs, &root, &built.schema, false)?;
    let public = assets.join("public");
    public_assets(&public, None)?;
    if crate::app_plugin::guarded(&built.schema) {
        if !marked {
            return Err(failure(
                "this app has rules that run before its files, and the capture is from a SpacePress that didn't know them. Capture it again with this version",
            ));
        }
        let mut given = Vec::new();
        capture_assets(&loader::Disk, &public, assets, &mut given)?;
        if let Some(file) = given
            .iter()
            .find(|file| !crate::app_plugin::stays_open(file.strip_prefix("public/").unwrap_or(file)))
        {
            return Err(failure(format!(
                "{file} is beside the capture, where the host publishes it before app/proxy.ts and the config's rules run"
            ))
            .help("publish only the files the capture lists (`publicFiles`). The others are in the capture, and the app sends them"));
        }
    }
    crate::assets::require_frontend_styles(&program, |file| public.join(file).is_file())?;
    crate::assets::require_browser_imports(&program, &built.schema, &loader::Disk, &public)?;
    std::fs::create_dir(output).map_err(io)?;
    if !source_migrations.is_empty() {
        let archive = output.join("source-migrations");
        std::fs::create_dir(&archive).map_err(io)?;
        for (name, text) in source_migrations {
            let dest = archive.join(&name);
            if let Some(parent) = dest.parent() {
                std::fs::create_dir_all(parent).map_err(io)?;
            }
            std::fs::write(dest, text).map_err(io)?;
        }
    }
    if !seeds.is_empty() {
        std::fs::create_dir(output.join("seed")).map_err(io)?;
        for (name, records) in seeds {
            std::fs::write(
                output.join("seed").join(format!("{name}.json")),
                serde_json::to_vec(&records).unwrap(),
            )
            .map_err(io)?;
        }
    }
    let migrations = output.join("migrations");
    std::fs::create_dir(&migrations).map_err(io)?;
    if let Some(previous) = previous_migrations {
        for id in &prev_folders {
            let dst = migrations.join(id);
            std::fs::create_dir_all(&dst).map_err(io)?;
            for file in ["ops.json", "migration.sql"] {
                let src_f = previous.join(id).join(file);
                if src_f.is_file() {
                    std::fs::copy(src_f, dst.join(file)).map_err(io)?;
                }
            }
        }
    }
    for entry in &built.migrations {
        let dst = migrations.join(&entry.id);
        std::fs::create_dir_all(&dst).map_err(io)?;
        std::fs::write(
            dst.join("ops.json"),
            serde_json::to_string_pretty(&entry.ops).map_err(|e| failure(e.to_string()))? + "\n",
        )
        .map_err(io)?;
        std::fs::write(dst.join("migration.sql"), &entry.sql).map_err(io)?;
    }
    std::fs::write(
        output.join("snapshot.json"),
        serde_json::to_vec(&built.snapshot).map_err(|e| failure(e.to_string()))?,
    )
    .map_err(io)?;
    std::fs::write(output.join(crate::storage::FILE), crate::storage::bytes(&built.schema)).map_err(io)?;
    crate::emit::emit_generated(assets, &migrations, &output.join("plugins"), &built, runtime, private).map_err(io)?;
    let client = output.join("client");
    for (name, bytes) in &built.client_files {
        std::fs::create_dir_all(&client).map_err(io)?;
        std::fs::write(client.join(name), bytes).map_err(io)?;
    }
    let requirements: BTreeMap<_, _> =
        crate::platform::app_plugins(built.schema.locales.is_some(), built.schema.store.is_some())
            .into_iter()
            .map(|p| (p.slug, p.version))
            .collect();
    // The app's `sp/app/` routes and pages, so the host can tell which of its URLs outside
    // /wp-json to hand to WordPress without booting it to ask. Identity's /identity and the app
    // plugin's own files are not listed. Both lists use the route path grammar: a
    // leading `/`, no trailing slash except `/`, literal segments, `:name` for one segment and a
    // final `*name` for one or more. A host matching against them should:
    // - trim one trailing `/` from the request path first (pages canonicalize `/about/` to `/about`);
    // - treat HEAD as GET, as SpacePress\App::routeFor does;
    // - hand over any request whose path matches an entry, whatever its method, so a known path with
    //   the wrong method gets the runtime's 405 rather than the host's 404.
    // `pagePaths` are GET and HEAD only. The runtime still picks the most specific route.
    let mut app_routes: Vec<(String, String)> = Vec::new();
    let mut page_paths: Vec<String> = Vec::new();
    // `sp/app/` pages are GET paths; `route.ts` handlers and pages with handlers take any
    // method. A zero-or-more catch-all (`**rest`) is its folder plus `*rest`, in the host grammar.
    if let Some(app) = &built.schema.app {
        if app.image_revision.is_some() {
            app_routes.push(("/__sp/og/*path".into(), "GET".into()));
        }
        for route in &app.routes {
            let paths = match route.pattern.rsplit_once("/**") {
                Some((base, name)) => vec![
                    if base.is_empty() {
                        "/".to_string()
                    } else {
                        base.to_string()
                    },
                    format!("{base}/*{name}"),
                ],
                None => vec![route.pattern.clone()],
            };
            let file = route
                .handler
                .as_ref()
                .or(route.page.as_ref())
                .and_then(|f| app.files.get(f));
            for path in paths {
                if route.page.is_some() {
                    page_paths.push(path.clone());
                }
                for method in file
                    .map(|f| f.methods.keys().cloned().collect::<Vec<_>>())
                    .unwrap_or_default()
                {
                    app_routes.push((path.clone(), method));
                }
            }
        }
    }
    let mut routes: Vec<(&str, &str)> = app_routes.iter().map(|(p, m)| (p.as_str(), m.as_str())).collect();
    routes.sort();
    routes.dedup();
    let routes: Vec<_> = routes
        .iter()
        .map(|(path, method)| serde_json::json!({"method": method, "path": path}))
        .collect();
    let has_pages = !page_paths.is_empty();
    // The files that only the app sends, by their names as they are. `*` would be a pattern to the host.
    page_paths.extend(private_paths.into_iter().filter(|path| !path.contains("/*")));
    page_paths.sort();
    page_paths.dedup();
    // What a host shows and routes without reading SpacePress's generated files (docs/host-contract.md).
    let schema = &built.schema;
    // Names as the REST API spells them (`/wp-json/sp/v1/<name>`).
    let mut tables: Vec<&str> = schema
        .collections
        .values()
        .filter(|c| !c.editor && !c.auth && c.taxonomy.is_none() && c.commerce.is_none())
        .map(|c| c.table.as_str())
        .collect();
    tables.sort();
    let mut collections: Vec<&str> = schema.collections.keys().map(String::as_str).collect();
    collections.sort();
    let mut actions: Vec<&str> = schema.actions.keys().map(String::as_str).collect();
    actions.sort();
    let summary = serde_json::json!({"name": schema.name, "collections": collections, "tables": tables, "actions": actions,
        "identity": schema.collections.values().any(|c| c.auth), "admin": schema.admin});
    let owns_frontend = schema.frontend.is_none()
        && (has_pages
            || schema.app.as_ref().is_some_and(|app| app.not_found.is_some())
            || schema.collections.values().any(|c| c.url.is_some()));
    let mut manifest = serde_json::json!({"format":"spacepress.hosted.v1", "hostContract":crate::host_contract::HOST_CONTRACT, "compiler":VERSION, "app":built.schema.name,
        "wordpress":crate::platform::WORDPRESS, "php":crate::platform::PHP, "requires":requirements, "routes":routes, "pagePaths":page_paths, "ownsFrontend":owns_frontend,
        "summary":summary, "host":crate::host_contract::manifest_host(), "appSourceSha256":manifest.app_sha256, "vendorSourceSha256":manifest.vendor_sha256});
    if let Some(meta) = &schema.meta {
        manifest["meta"] = meta.json();
    }
    if built.schema.store.is_some() {
        manifest["maxTablePrefix"] = serde_json::json!(20);
        manifest["host"]["maxTablePrefix"] = serde_json::json!(20);
    }
    let sealed = sealed_plugins(&built.schema, hosted_first(&built.schema));
    // No key when the app isn't sealed, so an unsealed app's tree hashes as it did before.
    if let Some(sealed) = &sealed {
        manifest["sealed"] = sealed.clone().into();
    }
    std::fs::write(
        output.join("manifest.json"),
        serde_json::to_vec_pretty(&manifest).unwrap(),
    )
    .map_err(io)?;
    Ok(Compiled {
        manifest,
        identity: built.schema.collections.values().any(|c| c.auth),
        admin: built.schema.admin,
        sealed,
        jobs: {
            let mut jobs: Vec<String> = built.schema.jobs.keys().cloned().collect();
            jobs.sort();
            jobs
        },
        name: built.schema.name,
    })
}

/// The SpacePress plugins a host mounts for this build (the build store loader's order).
#[cfg(feature = "host")]
fn hosted_first(schema: &crate::schema::Schema) -> Vec<String> {
    [
        "spacepress-runtime".to_string(),
        crate::app_plugin::app_slug(&schema.name),
    ]
    .into_iter()
    .chain(
        schema
            .collections
            .values()
            .any(|c| c.auth)
            .then(|| "spacepress-identity".to_string()),
    )
    .chain(schema.admin.then(|| "spacepress-admin".to_string()))
    .collect()
}

/// Plugins a sealed site never runs, declared or not: each serves stored content around SpacePress's
/// read rules. The Block Data API answers a post's raw `post_content` after an item-level check
/// only, which shows a rich text field that a field rule hides; the decoupled bundle ships that
/// API and WPGraphQL. Kept in step with `Sealed::DENIED` in the runtime.
pub(crate) const SEALED_DENIED: [&str; 2] = ["vip-block-data-api", "vip-decoupled-bundle"];

/// A sealed app's plugin allow-list (docs/sealed.md), by directory slug: `spacepress` (the SpacePress plugins
/// of this target, which its caller names), SpacePress's admin, the platform pins this app needs, and
/// the WordPress plugins the config declares. `None` when the app isn't sealed. Plugin packages (`use`) are compiled into the app
/// plugin, so they need no entry.
pub(crate) fn sealed_plugins(
    schema: &crate::schema::Schema,
    first: impl IntoIterator<Item = String>,
) -> Option<Vec<String>> {
    let declared = schema.sealed.as_ref()?;
    let mut slugs: Vec<String> = first
        .into_iter()
        // SpacePress's admin is SpacePress's own plugin: listed whether or not this build ships it
        // (`admin: true`), so a sealed site never refuses it however it is installed. So is the
        // SpacePress plugin (`spacepress`, runtime/spacepress-plugin), which a site deployed to with `spacepress push`
        // runs its builds through.
        .chain(["spacepress".to_string(), "spacepress-admin".to_string()])
        .chain(
            crate::platform::app_plugins(schema.locales.is_some(), schema.store.is_some())
                .into_iter()
                .map(|p| p.slug),
        )
        .chain(declared.iter().cloned())
        .collect();
    slugs.sort();
    slugs.dedup();
    Some(slugs)
}

/// Renders a command's diagnostic on failure.
#[cfg(feature = "cli")]
fn cli_exit(result: Result<(), Diag>) -> std::process::ExitCode {
    match result {
        Ok(()) => std::process::ExitCode::SUCCESS,
        Err(e) => {
            eprintln!("{}", crate::diag::render(&e, Path::new(".")));
            std::process::ExitCode::FAILURE
        }
    }
}

#[cfg(feature = "cli")]
pub(crate) fn sources_cli(args: &[String]) -> std::process::ExitCode {
    cli_exit(match args {
        [project, flag, output] if flag == "--out" => sources(Path::new(project), Path::new(output)).map(|_| ()),
        _ => Err(failure("usage: spacepress sources <project> --out <new-directory>")),
    })
}

/// `spacepress compile-to-store <sources> <store> <assets> [previous-build]`: prints the build receipt.
#[cfg(feature = "cli")]
pub(crate) fn compile_to_store_cli(args: &[String]) -> std::process::ExitCode {
    cli_exit(match args {
        [source, root, assets, previous @ ..] if previous.len() <= 1 => crate::store::compile_to_store(
            Path::new(source),
            Path::new(root),
            Path::new(assets),
            previous.first().map(String::as_str),
        )
        .map(|build| {
            println!(
                "{}",
                serde_json::json!({"build": build.build_id, "runtime": build.runtime_revision, "app": build.app_hash})
            );
        }),
        _ => Err(failure(
            "usage: spacepress compile-to-store <sources> <store> <assets> [previous-build]",
        )),
    })
}

/// Native hosts pass private input/output directories, never author PHP.
#[cfg(feature = "cli")]
pub(crate) fn compile_cli(args: &[String]) -> std::process::ExitCode {
    cli_exit(match args {
        [source, output, assets, previous @ ..] if previous.len() <= 1 => compile(
            Path::new(source),
            Path::new(output),
            Path::new(assets),
            previous.first().map(Path::new),
        )
        .map(|_| ()),
        _ => Err(failure(
            "usage: spacepress compile-sources <sources> <new-output> <assets> [previous-output]",
        )),
    })
}

#[cfg(test)]
mod field_validation_conformance_tests {
    use super::validate_column_value;
    use crate::schema::{ColType, Column, DefaultKind};
    use indexmap::IndexMap;
    use serde_json::Value;
    use std::collections::BTreeSet;

    fn parse_col_type(name: &str) -> ColType {
        match name {
            "integer" => ColType::Integer,
            "real" => ColType::Real,
            "text" => ColType::Text,
            "boolean" => ColType::Boolean,
            "timestamp" => ColType::Timestamp,
            "date" => ColType::Date,
            "json" => ColType::Json,
            "email" => ColType::Email,
            "url" => ColType::Url,
            "slug" => ColType::Slug,
            "richText" => ColType::RichText,
            "media" => ColType::Media,
            "file" => ColType::File,
            "mediaList" => ColType::MediaList,
            "select" => ColType::Select,
            "refList" => ColType::RefList,
            "group" => ColType::Group,
            "repeater" => ColType::Repeater,
            "blocks" => ColType::Blocks,
            "attestation" => ColType::Attestation,
            other => panic!("unknown column type in fixture: {other}"),
        }
    }

    fn parse_column(name: &str, spec: &Value) -> Column {
        let obj = spec.as_object().expect("column spec must be an object");
        let ty = parse_col_type(obj["type"].as_str().expect("column type"));
        let mut col = Column::new(name, ty);
        col.not_null = obj.get("notNull").and_then(Value::as_bool).unwrap_or(false);
        col.required = obj.get("required").and_then(Value::as_bool).unwrap_or(false);
        col.omit = obj.get("omit").and_then(Value::as_bool).unwrap_or(false);
        if let Some(default) = obj.get("default")
            && let Some(val) = default.get("value")
        {
            col.default = Some(DefaultKind::Value(val.clone()));
        }
        if let Some(enums) = obj.get("enum").and_then(Value::as_array) {
            col.enum_values = Some(
                enums
                    .iter()
                    .map(|v| v.as_str().expect("enum string").to_string())
                    .collect(),
            );
        }
        if let Some(rules) = obj.get("rules").and_then(Value::as_object) {
            col.rules.min = rules.get("min").and_then(Value::as_f64);
            col.rules.max = rules.get("max").and_then(Value::as_f64);
            if let Some(pat) = rules.get("pattern").and_then(Value::as_object) {
                col.rules.pattern = Some((
                    pat["source"].as_str().expect("pattern source").to_string(),
                    pat.get("flags").and_then(Value::as_str).unwrap_or("").to_string(),
                ));
            }
        }
        if let Some(fields) = obj.get("fields").and_then(Value::as_object) {
            let mut map = IndexMap::new();
            for (k, v) in fields {
                map.insert(k.clone(), parse_column(k, v));
            }
            col.fields = Some(map);
        }
        if let Some(layouts) = obj.get("layouts").and_then(Value::as_object) {
            let mut map = IndexMap::new();
            for (layout_name, layout_fields) in layouts {
                let mut f_map = IndexMap::new();
                for (k, v) in layout_fields.as_object().expect("layout fields object") {
                    f_map.insert(k.clone(), parse_column(k, v));
                }
                map.insert(layout_name.clone(), f_map);
            }
            col.layouts = Some(map);
        }
        col
    }

    #[test]
    fn shared_field_validation_fixture_matches_php() {
        let cases: Value = serde_json::from_str(include_str!("../tests/fixtures/field-validation.json")).unwrap();
        let cases = cases.as_array().expect("fixture must be a JSON array");
        assert!(!cases.is_empty());

        let mut seen_valid = BTreeSet::new();
        let mut seen_invalid = BTreeSet::new();
        for case in cases {
            let name = case["name"].as_str().unwrap();
            let col = parse_column("field", &case["column"]);
            let val = &case["value"];
            let expect_valid = case["valid"].as_bool().unwrap();
            let ty_name = col.ty.name();
            if expect_valid {
                seen_valid.insert(ty_name);
            } else {
                seen_invalid.insert(ty_name);
            }
            let result = validate_column_value(&col, val, "field");
            if expect_valid {
                assert!(result.is_none(), "expected valid for `{name}`, got error: {result:?}");
            } else {
                assert!(
                    result.is_some(),
                    "expected invalid for `{name}`, but value was accepted: {val}"
                );
            }
        }

        for ty in [
            "integer",
            "real",
            "text",
            "boolean",
            "timestamp",
            "date",
            "json",
            "email",
            "url",
            "slug",
            "richText",
            "media",
            "file",
            "mediaList",
            "select",
            "refList",
            "group",
            "repeater",
            "blocks",
        ] {
            assert!(seen_valid.contains(ty), "fixture missing valid case for {ty}");
            assert!(seen_invalid.contains(ty), "fixture missing invalid case for {ty}");
        }
    }

    #[test]
    fn url_with_space_suggests_percent_encoding() {
        let col = Column::new("website", ColType::Url);
        let err = validate_column_value(
            &col,
            &Value::String("https://example.com/hello world".into()),
            "website",
        )
        .expect("space in URL must be rejected");
        assert_eq!(err.0, "website must be an absolute http(s) URL");
        assert_eq!(err.1.as_deref(), Some("percent-encode spaces as %20"));
    }

    #[test]
    fn matches_js_pattern_supports_unicode_property_escapes() {
        assert_eq!(super::matches_js_pattern(r"^(?:\p{L})+$", "u", "Привет"), Some(true));
        assert_eq!(super::matches_js_pattern(r"^(?:\p{L})+$", "u", "123"), Some(false));
        assert_eq!(
            super::matches_js_pattern(r"^(?<word>\p{Script=Latin})+$", "u", "café"),
            Some(true)
        );
        assert_eq!(
            super::matches_js_pattern(r"^(?<word>\p{Script=Latin})+$", "u", "λ"),
            Some(false)
        );
        assert_eq!(super::matches_js_pattern(r"^\p{Assigned}$", "u", "€"), Some(true));
        assert_eq!(super::matches_js_pattern(r"^\P{Nd}$", "u", "a"), Some(true));
    }
}

#[cfg(all(test, feature = "host"))]
mod seed_check_tests {
    use super::markdown_html_block;

    #[test]
    fn an_html_block_is_found_with_its_line_and_inline_html_and_code_are_not() {
        assert_eq!(
            markdown_html_block("Hello\n\n<iframe src=\"https://example.com\"></iframe>\n\nBye\n", false),
            Some((3, "<iframe src=\"https://example.com\"></iframe>".into()))
        );
        assert_eq!(
            markdown_html_block("- one\n- <div>two</div>\n", false),
            Some((2, "<div>two</div>".into()))
        );
        assert_eq!(
            markdown_html_block("a\n\n<!-- a note -->\n", false),
            Some((3, "<!-- a note -->".into()))
        );
        for kept in [
            "press <kbd>Ctrl</kbd> and <iframe src=\"x\"></iframe> inline\n",
            "```html\n<iframe></iframe>\n```\n",
            "para\n\n    <iframe></iframe>\n",
            "use `<iframe>` here\n",
            "see <https://example.com>\n",
            "<em>emphasis</em> first on its line\n",
            // A block tag only in pulldown-cmark's CommonMark version; the runtime keeps it inline.
            "text\n\n<search>x</search> more\n",
            "text\n<search>x</search>\n",
            "<SEARCH role=\"search\">x</SEARCH>\n",
        ] {
            assert_eq!(markdown_html_block(kept, false), None, "{kept}");
        }
    }

    #[test]
    fn serialized_blocks_and_component_tags_are_left_to_the_runtime() {
        assert_eq!(
            markdown_html_block("<!-- wp:paragraph -->\n<p>hi</p>\n<!-- /wp:paragraph -->\n", false),
            None
        );
        let callout = "<Callout type=\"note\">\nhi\n</Callout>\n\n<div>x</div>\n";
        assert_eq!(markdown_html_block(callout, true), None);
        // Without components content may use, the tag is plain HTML to WordPress.
        assert_eq!(
            markdown_html_block(callout, false),
            Some((1, "<Callout type=\"note\">".into()))
        );
    }

    fn build_schema(config: &str) -> crate::schema::Schema {
        let dir = tempfile::tempdir().unwrap();
        let entry = dir.path().join("spacepress.config.ts");
        std::fs::write(&entry, config).unwrap();
        let program = crate::loader::load(&entry).expect("load config");
        let built = crate::pipeline::build(std::path::Path::new("test"), &program, || {
            crate::pipeline::Previous::from_entries(Vec::new())
        })
        .expect("build schema");
        built.schema
    }

    #[test]
    fn seed_records_resolves_slug_refs_and_ref_lists_to_canonical_uids() {
        let schema = build_schema(
            r#"
import { collection, defineConfig, f, table, taxonomy } from "spacepress";

export const authors = collection({
  name: f.text(),
  slug: f.slug({ source: "name" }),
  bio: f.richText().optional(),
}, { title: "name", content: "bio", sync: "content/authors/*.md" });

export const tags = taxonomy({}, { sync: "content/tags/*.json" });

export const external = table({
  label: f.text(),
}, { uid: true });

export const posts = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  author: f.ref(authors),
  reviewer: f.ref(authors).optional(),
  tags: f.terms(tags),
  externalRef: f.ref(external).optional(),
  website: f.url().optional(),
  body: f.richText().optional(),
}, { title: "title", content: "body", sync: "content/posts/*.md" });

export default defineConfig({ name: "blog", seed: true });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        std::fs::create_dir_all(root.join("content/authors")).unwrap();
        std::fs::create_dir_all(root.join("content/tags")).unwrap();
        std::fs::create_dir_all(root.join("content/posts")).unwrap();

        // Explicit uid + explicit slug
        std::fs::write(
            root.join("content/authors/ada.md"),
            "---\nuid: zr_aaaaaaaaaaaaaaaaaaa1\nname: Ada Lovelace\nslug: ada\n---\n",
        )
        .unwrap();
        // Derived uid (no uid line) + derived slug from `name` (no slug line)
        std::fs::write(root.join("content/authors/grace.md"), "---\nname: Grace Hopper\n---\n").unwrap();
        let grace_uid = crate::sync::uid::for_file("authors", "grace.md");

        // Synced taxonomy terms: one derived uid, one explicit uid
        std::fs::write(
            root.join("content/tags/rust.json"),
            r#"{"name": "Rust", "slug": "rust"}"#,
        )
        .unwrap();
        std::fs::write(
            root.join("content/tags/php.json"),
            r#"{"uid": "zr_ccccccccccccccccccc1", "name": "PHP", "slug": "php"}"#,
        )
        .unwrap();
        let rust_uid = crate::sync::uid::for_file("tags", "rust.json");

        // Post referencing authors and tags by slug (plus uid), unsynced external record by uid, and IRI URL
        std::fs::write(
            root.join("content/posts/hello.md"),
            "---\ntitle: Hello\nslug: hello\nauthor: ada\nreviewer: grace-hopper\ntags:\n  - rust\n  - zr_ccccccccccccccccccc1\nexternalRef: zr_bbbbbbbbbbbbbbbbbbb1\nwebsite: https://example.com/en–dash/café\n---\n",
        )
        .unwrap();

        let seeds = super::seed_records(&crate::loader::Disk, root, &schema, true).expect("seed records");
        let posts_seed =
            seeds.iter().find(|(name, _)| name == "posts").expect("posts seed").1["records"][0]["fields"].clone();

        assert_eq!(posts_seed["author"], "zr_aaaaaaaaaaaaaaaaaaa1");
        assert_eq!(posts_seed["reviewer"], grace_uid);
        assert_eq!(
            posts_seed["tags"],
            serde_json::json!([rust_uid, "zr_ccccccccccccccccccc1"])
        );
        assert_eq!(posts_seed["externalRef"], "zr_bbbbbbbbbbbbbbbbbbb1");
        assert_eq!(posts_seed["website"], "https://example.com/en–dash/café");

        // Also check `check == false` (captured source bundles) resolves slugs too.
        let unchecked = super::seed_records(&crate::loader::Disk, root, &schema, false).expect("unchecked");
        let unchecked_fields =
            unchecked.iter().find(|(name, _)| name == "posts").unwrap().1["records"][0]["fields"].clone();
        assert_eq!(unchecked_fields["author"], "zr_aaaaaaaaaaaaaaaaaaa1");
        assert_eq!(unchecked_fields["reviewer"], grace_uid);
        assert_eq!(
            unchecked_fields["tags"],
            serde_json::json!([rust_uid, "zr_ccccccccccccccccccc1"])
        );
    }

    #[test]
    fn seed_records_reports_missing_ambiguous_and_unsynced_ref_errors() {
        let schema = build_schema(
            r#"
import { collection, defineConfig, f, table, taxonomy } from "spacepress";

export const authors = collection({
  name: f.text(),
  slug: f.slug({ source: "name" }),
  bio: f.richText().optional(),
}, { title: "name", content: "bio", sync: "content/authors/*.md" });

export const tags = taxonomy({}, { sync: "content/tags/*.json" });

export const external = table({
  label: f.text(),
}, { uid: true });

export const posts = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  author: f.ref(authors).optional(),
  tags: f.terms(tags),
  externalRef: f.ref(external).optional(),
  body: f.richText().optional(),
}, { title: "title", content: "body", sync: "content/posts/*.md" });

export default defineConfig({ name: "blog", seed: true });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        std::fs::create_dir_all(root.join("content/authors")).unwrap();
        std::fs::create_dir_all(root.join("content/tags")).unwrap();
        std::fs::create_dir_all(root.join("content/posts")).unwrap();

        std::fs::write(
            root.join("content/authors/ada.md"),
            "---\nuid: zr_aaaaaaaaaaaaaaaaaaa1\nname: Ada\nslug: ada\n---\n",
        )
        .unwrap();
        std::fs::write(
            root.join("content/tags/rust.json"),
            r#"{"uid": "zr_ccccccccccccccccccc1", "name": "Rust", "slug": "rust"}"#,
        )
        .unwrap();

        // 1. Typo slug suggests `ada`
        std::fs::write(
            root.join("content/posts/p.md"),
            "---\ntitle: Hello\nslug: hello\nauthor: adaa\n---\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(rendered.contains("no authors record has slug `adaa`"), "{rendered}");
        assert!(rendered.contains("did you mean `ada`?"), "{rendered}");
        assert!(rendered.contains("content/posts/p.md:4:"), "{rendered}");

        // 2. Missing valid uid in locally synced target
        std::fs::write(
            root.join("content/posts/p.md"),
            "---\ntitle: Hello\nslug: hello\nauthor: zr_00000000000000000099\n---\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(
            rendered.contains("no authors record has uid `zr_00000000000000000099`"),
            "{rendered}"
        );

        // 3. Non-uid for unsynced target
        std::fs::write(
            root.join("content/posts/p.md"),
            "---\ntitle: Hello\nslug: hello\nexternalRef: some-slug\n---\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(rendered.contains("must be a external uid"), "{rendered}");

        // 4. Duplicate target in refList (slug + its own uid)
        std::fs::write(
            root.join("content/posts/p.md"),
            "---\ntitle: Hello\nslug: hello\ntags:\n  - rust\n  - zr_ccccccccccccccccccc1\n---\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(rendered.contains("duplicate reference"), "{rendered}");

        // 5. Ambiguous slug when two authors share the same slug
        std::fs::write(
            root.join("content/authors/ada2.md"),
            "---\nuid: zr_aaaaaaaaaaaaaaaaaaa2\nname: Ada Two\nslug: ada\n---\n",
        )
        .unwrap();
        std::fs::write(
            root.join("content/posts/p.md"),
            "---\ntitle: Hello\nslug: hello\nauthor: ada\n---\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(rendered.contains("ambiguous"), "{rendered}");
        assert!(rendered.contains("uid"), "{rendered}");

        // 6. With check == false (captured source bundles), unresolved refs do not fail compilation
        super::seed_records(&crate::loader::Disk, root, &schema, false).expect("unchecked stays compatible");
    }

    #[test]
    fn seed_field_problem_respects_before_create_hook_carve_out() {
        let schema = build_schema(
            r#"
import { collection, defineConfig, f } from "spacepress";

export const links = collection({
  title: f.text(),
  href: f.url(),
  body: f.richText().optional(),
}, { title: "title", content: "body", sync: "content/links/*.md" }).on({
  beforeCreate({ data }) {
    if (typeof data.href === "string" && !data.href.startsWith("http")) {
      data.href = "https://" + data.href;
    }
  },
});

export default defineConfig({ name: "hooks", seed: true });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        std::fs::create_dir_all(root.join("content/links")).unwrap();
        std::fs::write(
            root.join("content/links/a.md"),
            "---\ntitle: Example\nhref: example.com\n---\n",
        )
        .unwrap();
        super::seed_records(&crate::loader::Disk, root, &schema, true)
            .expect("beforeCreate hook carve-out preserves runtime normalization");
    }

    #[test]
    fn seed_files_may_set_the_modified_date_and_synced_files_may_not() {
        let check = |option: &str, updated: &str| {
            let schema = build_schema(&format!(
                r#"
import {{ collection, defineConfig, f }} from "spacepress";

export const guides = collection({{
  title: f.text(),
  body: f.richText().optional(),
}}, {{ title: "title", content: "body", {option}: "content/guides/*.md" }});

export default defineConfig({{ name: "dated", seed: true }});
"#
            ));
            let dir = tempfile::tempdir().unwrap();
            let root = dir.path();
            std::fs::create_dir_all(root.join("content/guides")).unwrap();
            std::fs::write(
                root.join("content/guides/a.md"),
                format!("---\ntitle: A\nupdatedAt: {updated}\n---\nBody.\n"),
            )
            .unwrap();
            super::seed_records(&crate::loader::Disk, root, &schema, true)
                .map(|_| ())
                .map_err(|e| crate::diag::render(&e, root))
        };
        check("seed", "2026-12-04").unwrap();
        check("seed", "2026-12-04T09:30:00Z").unwrap();
        let bad = check("seed", "last week").unwrap_err();
        assert!(bad.contains("updatedAt must be an ISO-8601 timestamp"), "{bad}");
        // WordPress's own posts, too.
        let posts = build_schema(
            r#"
import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { seed: "content/blog/*.md" });
export default defineConfig({ name: "dated", seed: true });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir_all(dir.path().join("content/blog")).unwrap();
        std::fs::write(
            dir.path().join("content/blog/a.md"),
            "---\ntitle: A\nupdatedAt: 2026-12-04\n---\nBody.\n",
        )
        .unwrap();
        super::seed_records(&crate::loader::Disk, dir.path(), &posts, true).unwrap();
        let php = crate::schema_php::render(&posts);
        let kind = &php[php.find("'posts' => [").unwrap()..];
        assert!(
            kind.contains("'seedOnly' => true") && kind.contains("'updatedAt' => ["),
            "{kind}"
        );
        // A synced file is written back from the site, where every save sets the date.
        let synced = check("sync", "2026-12-04").unwrap_err();
        assert!(synced.contains("Unknown or generated field 'updatedAt'"), "{synced}");
    }

    #[test]
    fn matches_js_pattern_defers_when_rust_regex_semantics_diverge_from_js() {
        assert_eq!(super::matches_js_pattern(r"^\W+$", "", "é"), None);
        assert_eq!(super::matches_js_pattern(r"\bcaf\b", "", "café"), None);
        assert_eq!(super::matches_js_pattern(r"^bar$", "m", "foo\rbar"), None);
        assert_eq!(super::matches_js_pattern(r"^\A$", "", "A"), None);
        assert_eq!(super::matches_js_pattern(r"^\w+$", "", "café"), None);
        assert_eq!(super::matches_js_pattern("^ſ$", "i", "s"), None);
        assert_eq!(super::matches_js_pattern(r"^\u212a$", "i", "k"), None);
        // Plain ASCII regexes still validate deterministically.
        assert_eq!(super::matches_js_pattern(r"^[a-z0-9-]+$", "", "ok-1"), Some(true));
        assert_eq!(super::matches_js_pattern(r"^[a-z0-9-]+$", "", "BAD!"), Some(false));
    }

    #[test]
    fn is_valid_timestamp_rejects_malformed_unicode_without_panicking() {
        for bad in [
            "123456789é",
            "2026-01-01é00:00:00Z",
            "éééééééééé",
            "2026-01-01T12:34:56é",
        ] {
            assert!(
                !super::is_valid_timestamp(&serde_json::json!(bad)),
                "expected false for {bad:?}"
            );
        }
        let mut col = crate::schema::Column::new("review", crate::schema::ColType::Attestation);
        col.attestation = Some(crate::schema::Attestation {
            by: None,
            tracks: vec!["title".into()],
        });
        let err = super::validate_column_normalize(&col, &serde_json::json!({ "at": "123456789é" }), "review");
        assert!(
            err.is_some(),
            "malformed Unicode attestation timestamp should fail cleanly"
        );
    }

    #[test]
    fn seed_validation_excludes_attestation_columns() {
        let schema = build_schema(
            r#"
import { collection, defineConfig, f } from "spacepress";

export const guides = collection({
  title: f.text(),
  body: f.richText().optional(),
  review: f.attestation({ tracks: ["title", "body"] }),
}, { title: "title", content: "body", sync: "content/guides/*.md" });

export default defineConfig({ name: "sync-att", seed: true });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        std::fs::create_dir_all(root.join("content/guides")).unwrap();
        // Omitting the runtime attestation column succeeds (even when non-optional).
        std::fs::write(root.join("content/guides/clean.md"), "---\ntitle: Clean\n---\nBody.\n").unwrap();
        super::seed_records(&crate::loader::Disk, root, &schema, true)
            .expect("seed file without attestation column should pass validation");

        // Including a dumped attestation object in frontmatter fails cleanly as an unknown/generated field.
        std::fs::write(
            root.join("content/guides/clean.md"),
            "---\ntitle: Clean\nreview:\n  by: 1\n  at: '2026-01-01T00:00:00.000Z'\n  revision: 42\n  current: true\n---\nBody.\n",
        )
        .unwrap();
        let err = super::seed_records(&crate::loader::Disk, root, &schema, true).unwrap_err();
        let rendered = crate::diag::render(&err, root);
        assert!(rendered.contains("Unknown or generated field 'review'"), "{rendered}");
    }

    #[test]
    fn seed_records_resolves_ref_many_slugs_and_accepts_null_on_optional_ref_many() {
        let schema = build_schema(
            r#"
import { collection, defineConfig, f } from "spacepress";

export const people = collection(
  { name: f.text(), slug: f.slug({ source: "name" }) },
  { title: "name", seed: "content/people/*.json" },
);

export const guides = collection(
  {
    title: f.text(),
    slug: f.slug({ source: "title" }).optional(),
    body: f.richText().optional(),
    authors: f.ref(people).many().optional(),
  },
  { title: "title", content: "body", seed: "content/guides/*.md" },
);

export default defineConfig({ name: "seed-ref-many" });
"#,
        );
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        std::fs::create_dir_all(root.join("content/people")).unwrap();
        std::fs::create_dir_all(root.join("content/guides")).unwrap();
        std::fs::write(root.join("content/people/ada.json"), r#"{"name":"Ada","slug":"ada"}"#).unwrap();
        std::fs::write(
            root.join("content/guides/with-author.md"),
            "---\ntitle: With Author\nslug: with-author\nauthors: [ada]\n---\nHello.\n",
        )
        .unwrap();
        std::fs::write(
            root.join("content/guides/empty-author.md"),
            "---\ntitle: Empty Author\nslug: empty-author\nauthors:\n---\nHello.\n",
        )
        .unwrap();

        let records = super::shipped_seed_records(&crate::loader::Disk, root, &schema, true)
            .expect("seed-only ref().many() with slugs and null should pass");
        let people_doc = &records.iter().find(|(k, _)| k == "people").unwrap().1;
        let ada_uid = people_doc["records"][0]["uid"].as_str().unwrap().to_string();
        let guides_doc = &records.iter().find(|(k, _)| k == "guides").unwrap().1;
        let guide_rows = guides_doc["records"].as_array().unwrap();
        let with_author = guide_rows
            .iter()
            .find(|r| r["fields"]["slug"] == "with-author")
            .unwrap();
        assert_eq!(with_author["fields"]["authors"], serde_json::json!([ada_uid]));
        let empty_author = guide_rows
            .iter()
            .find(|r| r["fields"]["slug"] == "empty-author")
            .unwrap();
        assert!(empty_author["fields"]["authors"].is_null());
    }

    /// The project on disk, where every read of `post` after the first finds an invalid file.
    struct Edited {
        post: std::path::PathBuf,
        reads: std::cell::Cell<usize>,
    }

    impl Edited {
        fn count(&self, path: &std::path::Path) -> bool {
            let post = path == self.post;
            self.reads.set(self.reads.get() + usize::from(post));
            post && self.reads.get() > 1
        }
    }

    impl crate::loader::Fs for Edited {
        fn read(&self, path: &std::path::Path) -> std::io::Result<Vec<u8>> {
            if self.count(path) {
                return Ok(b"---\ntitle: A\nrating: none\n---\n".to_vec());
            }
            crate::loader::Fs::read(&crate::loader::Disk, path)
        }
        fn read_to_string(&self, path: &std::path::Path) -> std::io::Result<String> {
            self.read(path).map(|bytes| String::from_utf8(bytes).unwrap())
        }
        fn read_dir(&self, path: &std::path::Path) -> std::io::Result<Vec<std::path::PathBuf>> {
            crate::loader::Fs::read_dir(&crate::loader::Disk, path)
        }
        fn canonicalize(&self, path: &std::path::Path) -> std::io::Result<std::path::PathBuf> {
            crate::loader::Fs::canonicalize(&crate::loader::Disk, path)
        }
        fn is_symlink(&self, path: &std::path::Path) -> bool {
            crate::loader::Fs::is_symlink(&crate::loader::Disk, path)
        }
        fn is_file(&self, path: &std::path::Path) -> bool {
            crate::loader::Fs::is_file(&crate::loader::Disk, path)
        }
        fn is_dir(&self, path: &std::path::Path) -> bool {
            crate::loader::Fs::is_dir(&crate::loader::Disk, path)
        }
        fn exists(&self, path: &std::path::Path) -> bool {
            crate::loader::Fs::exists(&crate::loader::Disk, path)
        }
    }

    #[test]
    fn a_capture_returns_the_content_it_checked() {
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path().canonicalize().unwrap();
        let post = root.join("content/posts/a.md");
        std::fs::create_dir_all(post.parent().unwrap()).unwrap();
        std::fs::create_dir_all(root.join("sp")).unwrap();
        std::fs::write(
            root.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"checked\" });\n",
        )
        .unwrap();
        std::fs::write(
            root.join("sp/schema.ts"),
            "import { collection, f } from \"spacepress\";\nexport const notes = collection({ title: f.text(), rating: f.integer(), body: f.richText().optional() }, { content: \"body\", sync: \"content/posts/*.md\" });\n",
        )
        .unwrap();
        std::fs::write(&post, "---\ntitle: A\nrating: 5\n---\n").unwrap();
        let fs = std::rc::Rc::new(Edited {
            post,
            reads: Default::default(),
        });
        let capture =
            super::capture_for_host(fs, &root, false, false, true, Vec::new()).expect("valid when it was checked");
        assert!(capture.app.contains("rating: 5"), "{}", capture.app);
    }
}
