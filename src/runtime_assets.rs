//! Resolves the GPL-2.0-or-later WordPress PHP runtime plugins (`runtime/SpacePress/`,
//! `runtime/identity/`, `runtime/admin/`, `runtime/spacepress-plugin/`, `runtime/wp-plugin/`)
//! without embedding them in the MIT-licensed Rust CLI binary.
//!
//! Resolution order:
//! 1. `SP_RUNTIME_DIR` environment variable (explicit unpacked runtime directory).
//! 2. Local source checkout (`CARGO_MANIFEST_DIR/runtime`) when this binary is an unpinned dev/test
//!    build and `SP_RELEASE_BASE_URL` is not set — so `cargo test` and local builds stay 100% offline.
//! 3. Verified cache under `~/.cache/sp/runtime/<version>-<sha256>/` (owner-only permissions),
//!    downloading `spacepress-runtime-v<version>.tar.gz` on demand and verifying its SHA-256 against
//!    the compile-time `SP_RUNTIME_SHA256` pin (or the release `.sha256` receipt for unpinned builds).

use std::io;
use std::path::{Component, Path, PathBuf};

/// The SpacePress release version whose runtime archive matches this compiler.
pub const VERSION: &str = env!("CARGO_PKG_VERSION");

/// Compile-time SHA-256 pin for `spacepress-runtime-v<version>.tar.gz` (set in release builds).
pub const PINNED_SHA256: Option<&str> = option_env!("SP_RUNTIME_SHA256");

/// Archive filename on the release mirror.
pub fn archive_name() -> String {
    format!("spacepress-runtime-v{VERSION}.tar.gz")
}

/// Validates that `rel` is a clean relative POSIX path with no traversal, drive prefix, or NUL bytes.
fn validate_rel_path(rel: &str) -> io::Result<&Path> {
    if rel.is_empty() || rel.contains('\0') || rel.contains('\\') {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            format!("invalid runtime path: {rel:?}"),
        ));
    }
    let path = Path::new(rel);
    for component in path.components() {
        match component {
            Component::Normal(_) => {}
            _ => {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidInput,
                    format!("unsafe runtime path: {rel:?}"),
                ));
            }
        }
    }
    Ok(path)
}

#[cfg(feature = "cli")]
fn is_valid_sha256(s: &str) -> bool {
    s.len() == 64 && s.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

fn is_runtime_root(dir: &Path) -> bool {
    dir.join("SpacePress/bootstrap.php").is_file() && dir.join("wp-plugin/spacepress-runtime.php").is_file()
}

/// Resolves the directory containing the unpacked PHP runtime tree (`SpacePress/`, `identity/`,
/// `admin/`, `spacepress-plugin/`, `wp-plugin/`), downloading and verifying it into the cache on
/// demand when needed.
pub(crate) fn resolve_runtime_dir() -> io::Result<PathBuf> {
    if let Some(explicit) = std::env::var_os("SP_RUNTIME_DIR").filter(|s| !s.is_empty()) {
        let dir = PathBuf::from(explicit);
        if !is_runtime_root(&dir) {
            return Err(io::Error::new(
                io::ErrorKind::NotFound,
                format!(
                    "SP_RUNTIME_DIR={} does not contain a SpacePress PHP runtime (missing SpacePress/bootstrap.php or wp-plugin/spacepress-runtime.php)",
                    dir.display()
                ),
            ));
        }
        return Ok(dir);
    }

    // Local source checkouts and `cargo test` resolve directly from `CARGO_MANIFEST_DIR/runtime`
    // completely offline unless this is a SHA-256-pinned release binary or `SP_RELEASE_BASE_URL` is
    // explicitly set to exercise archive downloads.
    let release_override = std::env::var_os("SP_RELEASE_BASE_URL").is_some_and(|s| !s.is_empty());
    if PINNED_SHA256.is_none() && !release_override {
        let local = Path::new(env!("CARGO_MANIFEST_DIR")).join("runtime");
        if is_runtime_root(&local) {
            return Ok(local);
        }
    }

    #[cfg(feature = "cli")]
    {
        download::ensure_cached_runtime(PINNED_SHA256)
    }

    #[cfg(not(feature = "cli"))]
    {
        Err(io::Error::new(
            io::ErrorKind::NotFound,
            "SpacePress PHP runtime directory not found. Set SP_RUNTIME_DIR to the unpacked spacepress-runtime directory.",
        ))
    }
}

/// Reads a single file from the resolved PHP runtime directory.
pub(crate) fn read_file(rel: &str) -> io::Result<Option<Vec<u8>>> {
    let rel_path = validate_rel_path(rel)?;
    let root = resolve_runtime_dir()?;
    let target = root.join(rel_path);
    match std::fs::symlink_metadata(&target) {
        Ok(meta) if meta.is_file() => Ok(Some(std::fs::read(&target)?)),
        Ok(meta) if meta.file_type().is_symlink() => Err(io::Error::new(
            io::ErrorKind::PermissionDenied,
            format!("refusing symlink in runtime directory: {}", target.display()),
        )),
        Ok(_) => Ok(None),
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(e),
    }
}

/// Collects every shipped file under `prefix` (e.g. `"SpacePress"`, `"identity"`, `"admin"`,
/// `"spacepress-plugin"`, or `""` for the whole runtime root), in deterministic path order.
/// Paths returned are relative to the runtime root (with `/` separators).
pub(crate) fn collect_tree(prefix: &str) -> io::Result<Vec<(String, Vec<u8>)>> {
    let root = resolve_runtime_dir()?;
    let start = if prefix.is_empty() {
        root.clone()
    } else {
        root.join(validate_rel_path(prefix)?)
    };
    let mut out = Vec::new();
    if start.is_dir() {
        walk_runtime(&start, &root, &mut out)?;
    }
    Ok(out)
}

/// Exclusion rules matching the runtime archive packager (`scripts/release/runtime-archive.mjs`):
/// skips dotfiles (except `.manifest.json`), Composer/Node dev artifacts, and upstream vendor docs/tests.
pub(crate) fn should_skip(rel: &Path, name: &str) -> bool {
    let vendor = rel.components().any(|part| part.as_os_str() == "vendor-prefixed");
    (name.starts_with('.') && name != ".manifest.json")
        || matches!(
            name,
            "vendor"
                | "node_modules"
                | "apps"
                | "upstream-metadata"
                | "composer.json"
                | "composer.lock"
                | "vendor.sh"
                | "vendor-metadata.php"
        )
        || (vendor
            && (name.eq_ignore_ascii_case("tests") || name.eq_ignore_ascii_case("docs") || name.ends_with(".md")))
}

fn walk_runtime(dir: &Path, root: &Path, out: &mut Vec<(String, Vec<u8>)>) -> io::Result<()> {
    let mut entries: Vec<_> = std::fs::read_dir(dir)?.collect::<io::Result<Vec<_>>>()?;
    entries.sort_by_key(|e| e.file_name());
    for entry in entries {
        let path = entry.path();
        let kind = entry.file_type()?;
        let name = entry.file_name();
        let name_str = name.to_string_lossy();
        let rel = path.strip_prefix(root).expect("under runtime root");
        if should_skip(rel, &name_str) {
            continue;
        }
        if kind.is_symlink() {
            return Err(io::Error::new(
                io::ErrorKind::PermissionDenied,
                format!("refusing symlink in runtime tree: {}", path.display()),
            ));
        }
        if kind.is_dir() {
            walk_runtime(&path, root, out)?;
        } else if kind.is_file() {
            out.push((rel.to_string_lossy().replace('\\', "/"), std::fs::read(&path)?));
        }
    }
    Ok(())
}

#[cfg(feature = "cli")]
mod download {
    use super::{VERSION, archive_name, is_runtime_root, is_valid_sha256, validate_rel_path};
    use flate2::read::GzDecoder;
    use sha2::{Digest, Sha256};
    use std::fs::{self, File, OpenOptions};
    use std::io::{self, Read, Write};
    use std::path::{Path, PathBuf};
    use std::sync::atomic::{AtomicU64, Ordering};
    use std::time::{Duration, SystemTime, UNIX_EPOCH};
    use url::Url;

    const MAX_RECEIPT_BYTES: u64 = 4096;
    const MAX_ARCHIVE_BYTES: u64 = 128 * 1024 * 1024;
    const MAX_EXTRACTED_BYTES: u64 = 256 * 1024 * 1024;
    const MAX_EXTRACTED_FILES: usize = 10_000;
    const MAX_REDIRECTS: usize = 5;

    pub(super) fn ensure_cached_runtime(pinned_sha256: Option<&str>) -> io::Result<PathBuf> {
        let cache_root = runtime_cache_root()?;
        ensure_private_dir(&cache_root)?;
        let offline = is_offline();
        let name = archive_name();

        // Fast path for compile-time pinned builds: check cache before touching the network.
        if let Some(pin) = pinned_sha256 {
            let target = cache_root.join(format!("{VERSION}-{pin}"));
            if let Some(dir) = check_cached(&target, VERSION, pin)? {
                return Ok(dir);
            }
            if offline {
                return Err(io::Error::new(
                    io::ErrorKind::NotFound,
                    format!(
                        "SpacePress PHP runtime {VERSION} is not cached at {} and downloads are disabled (SP_OFFLINE=1). Run once while online or set SP_RUNTIME_DIR.",
                        target.display()
                    ),
                ));
            }
            let base = release_base_url()?;
            return fetch_and_install(&cache_root, &base, &name, pin);
        }

        // Unpinned build (e.g. local source build moved outside checkout or acceptance test).
        if offline {
            if let Some(dir) = find_any_cached(&cache_root, VERSION)? {
                return Ok(dir);
            }
            return Err(io::Error::new(
                io::ErrorKind::NotFound,
                format!(
                    "SpacePress PHP runtime {VERSION} is not cached in {} and downloads are disabled (SP_OFFLINE=1). Run once while online or set SP_RUNTIME_DIR.",
                    cache_root.display()
                ),
            ));
        }

        let base = release_base_url()?;
        let receipt_url = base
            .join(&format!("{name}.sha256"))
            .map_err(|e| io::Error::new(io::ErrorKind::InvalidInput, e.to_string()))?;
        let receipt_bytes = fetch_bytes(&receipt_url, MAX_RECEIPT_BYTES)?;
        let expected_sha256 = parse_sha256_receipt(&receipt_bytes, &name)?;
        let target = cache_root.join(format!("{VERSION}-{expected_sha256}"));
        if let Some(dir) = check_cached(&target, VERSION, &expected_sha256)? {
            return Ok(dir);
        }
        fetch_and_install(&cache_root, &base, &name, &expected_sha256)
    }

    fn is_offline() -> bool {
        std::env::var("SP_OFFLINE").is_ok_and(|v| v == "1")
            || std::env::var("npm_config_offline").is_ok_and(|v| v == "true")
    }

    pub(super) fn runtime_cache_root() -> io::Result<PathBuf> {
        if let Some(dir) = std::env::var_os("SP_RUNTIME_CACHE_DIR").filter(|s| !s.is_empty()) {
            let path = PathBuf::from(dir);
            if !path.is_absolute() {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidInput,
                    "SP_RUNTIME_CACHE_DIR must be an absolute path",
                ));
            }
            return Ok(path);
        }
        if let Some(xdg) = std::env::var_os("XDG_CACHE_HOME").filter(|s| !s.is_empty()) {
            let path = PathBuf::from(xdg);
            if !path.is_absolute() {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidInput,
                    "XDG_CACHE_HOME must be an absolute path",
                ));
            }
            return Ok(path.join("sp/runtime"));
        }
        if let Some(local) = std::env::var_os("LOCALAPPDATA").filter(|s| !s.is_empty()) {
            return Ok(PathBuf::from(local).join("sp/runtime"));
        }
        if let Some(home) = std::env::var_os("HOME").filter(|s| !s.is_empty()) {
            return Ok(PathBuf::from(home).join(".cache/sp/runtime"));
        }
        Err(io::Error::new(
            io::ErrorKind::NotFound,
            "cannot determine cache directory; set XDG_CACHE_HOME or SP_RUNTIME_CACHE_DIR",
        ))
    }

    fn release_base_url() -> io::Result<Url> {
        let raw = std::env::var("SP_RELEASE_BASE_URL")
            .ok()
            .filter(|s| !s.is_empty())
            .unwrap_or_else(|| format!("https://github.com/spacefast/spacepress/releases/download/v{VERSION}/"));
        let mut url = Url::parse(&raw).map_err(|e| {
            io::Error::new(
                io::ErrorKind::InvalidInput,
                format!("invalid SP_RELEASE_BASE_URL {raw:?}: {e}"),
            )
        })?;
        if !url.path().ends_with('/') {
            let path = format!("{}/", url.path());
            url.set_path(&path);
        }
        validate_release_url(&url, true)?;
        if url.query().is_some() || url.fragment().is_some() {
            return Err(io::Error::new(
                io::ErrorKind::InvalidInput,
                "release base URLs cannot contain queries or fragments",
            ));
        }
        Ok(url)
    }

    fn is_loopback(url: &Url) -> bool {
        matches!(url.host_str(), Some("127.0.0.1" | "localhost" | "[::1]"))
    }

    fn validate_release_url(url: &Url, allow_file: bool) -> io::Result<()> {
        if !url.username().is_empty() || url.password().is_some() {
            return Err(io::Error::new(
                io::ErrorKind::InvalidInput,
                "refusing release URL with embedded credentials",
            ));
        }
        match url.scheme() {
            "https" => Ok(()),
            "file" if allow_file => Ok(()),
            "http" if is_loopback(url) => Ok(()),
            _ => Err(io::Error::new(
                io::ErrorKind::InvalidInput,
                format!("refusing insecure release URL: {url}"),
            )),
        }
    }

    fn parse_sha256_receipt(bytes: &[u8], expected_name: &str) -> io::Result<String> {
        let text = std::str::from_utf8(bytes)
            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "SHA-256 receipt is not UTF-8"))?;
        let parts: Vec<&str> = text.split_whitespace().collect();
        if parts.len() != 2 || !is_valid_sha256(parts[0]) || parts[1] != expected_name {
            return Err(io::Error::new(
                io::ErrorKind::InvalidData,
                format!("invalid SHA-256 receipt for {expected_name}"),
            ));
        }
        Ok(parts[0].to_string())
    }

    fn check_cached(dir: &Path, version: &str, sha256: &str) -> io::Result<Option<PathBuf>> {
        match fs::symlink_metadata(dir) {
            Ok(meta) if meta.is_dir() => {}
            Ok(_) => {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    format!("runtime cache entry is not a real directory: {}", dir.display()),
                ));
            }
            Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(None),
            Err(e) => return Err(e),
        }
        let receipt_path = dir.join("receipt.json");
        let receipt_bytes = fs::read(&receipt_path).map_err(|e| {
            io::Error::new(
                io::ErrorKind::InvalidData,
                format!(
                    "cached runtime at {} is missing receipt.json ({e}); remove it and retry",
                    dir.display()
                ),
            )
        })?;
        let receipt: serde_json::Value = serde_json::from_slice(&receipt_bytes).map_err(|e| {
            io::Error::new(
                io::ErrorKind::InvalidData,
                format!(
                    "cached runtime at {} has corrupt receipt.json ({e}); remove it and retry",
                    dir.display()
                ),
            )
        })?;
        if receipt["version"].as_str() != Some(version)
            || receipt["archiveSha256"].as_str() != Some(sha256)
            || !is_runtime_root(dir)
        {
            return Err(io::Error::new(
                io::ErrorKind::InvalidData,
                format!(
                    "cached runtime at {} failed verification; remove it and retry",
                    dir.display()
                ),
            ));
        }
        Ok(Some(dir.to_path_buf()))
    }

    fn find_any_cached(cache_root: &Path, version: &str) -> io::Result<Option<PathBuf>> {
        let prefix = format!("{version}-");
        let mut entries: Vec<_> = fs::read_dir(cache_root)?.collect::<io::Result<Vec<_>>>()?;
        entries.sort_by_key(|e| e.file_name());
        for entry in entries {
            let name = entry.file_name().to_string_lossy().into_owned();
            if let Some(sha) = name.strip_prefix(&prefix)
                && is_valid_sha256(sha)
                && let Ok(Some(dir)) = check_cached(&entry.path(), version, sha)
            {
                return Ok(Some(dir));
            }
        }
        Ok(None)
    }

    fn ensure_private_dir(path: &Path) -> io::Result<()> {
        fs::create_dir_all(path)?;
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            fs::set_permissions(path, fs::Permissions::from_mode(0o700))?;
        }
        Ok(())
    }

    fn create_private_file(path: &Path) -> io::Result<File> {
        let mut opts = OpenOptions::new();
        opts.write(true).create_new(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            opts.mode(0o600);
        }
        opts.open(path)
    }

    fn fetch_bytes(url: &Url, max_bytes: u64) -> io::Result<Vec<u8>> {
        let mut out = Vec::new();
        fetch_into(url, max_bytes, &mut out)?;
        Ok(out)
    }

    fn fetch_into(url: &Url, max_bytes: u64, dest: &mut impl Write) -> io::Result<String> {
        validate_release_url(url, true)?;
        if url.scheme() == "file" {
            let path = url.to_file_path().map_err(|()| {
                io::Error::new(
                    io::ErrorKind::InvalidInput,
                    format!("invalid file:// release URL: {url}"),
                )
            })?;
            let mut file = File::open(&path)?;
            return copy_hashed(&mut file, dest, max_bytes);
        }

        let agent = ureq::Agent::config_builder()
            .timeout_global(Some(Duration::from_secs(120)))
            .max_redirects(0)
            .http_status_as_error(false)
            .build()
            .new_agent();

        let mut current = url.clone();
        for hop in 0..=MAX_REDIRECTS {
            validate_release_url(&current, false)?;
            let response = agent
                .get(current.as_str())
                .call()
                .map_err(|e| io::Error::other(format!("downloading {current}: {e}")))?;
            let status = response.status().as_u16();
            if matches!(status, 301 | 302 | 303 | 307 | 308) {
                if hop == MAX_REDIRECTS {
                    return Err(io::Error::other(format!("excessive redirects downloading {url}")));
                }
                let next = response
                    .headers()
                    .get("location")
                    .and_then(|v| v.to_str().ok())
                    .ok_or_else(|| io::Error::other(format!("redirect without Location header from {current}")))?;
                current = current
                    .join(next)
                    .map_err(|e| io::Error::other(format!("invalid redirect {next:?}: {e}")))?;
                continue;
            }
            if !(200..300).contains(&status) {
                return Err(io::Error::other(format!(
                    "runtime archive unavailable (HTTP {status}): {url}"
                )));
            }
            let mut reader = response.into_body().into_reader();
            return copy_hashed(&mut reader, dest, max_bytes);
        }
        Err(io::Error::other(format!("excessive redirects downloading {url}")))
    }

    fn copy_hashed(reader: &mut impl Read, dest: &mut impl Write, max_bytes: u64) -> io::Result<String> {
        let mut buf = [0u8; 64 * 1024];
        let mut hasher = Sha256::new();
        let mut total: u64 = 0;
        loop {
            let n = reader.read(&mut buf)?;
            if n == 0 {
                break;
            }
            total = total
                .checked_add(n as u64)
                .ok_or_else(|| io::Error::new(io::ErrorKind::InvalidData, "download size overflow"))?;
            if total > max_bytes {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    format!("download exceeds maximum size of {max_bytes} bytes"),
                ));
            }
            hasher.update(&buf[..n]);
            dest.write_all(&buf[..n])?;
        }
        Ok(crate::hex(hasher.finalize()))
    }

    fn unique_name(prefix: &str) -> String {
        static COUNTER: AtomicU64 = AtomicU64::new(0);
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or_default();
        format!(
            ".{prefix}-{}-{nanos}-{}",
            std::process::id(),
            COUNTER.fetch_add(1, Ordering::Relaxed)
        )
    }

    pub(super) fn fetch_and_install(
        cache_root: &Path,
        base: &Url,
        name: &str,
        expected_sha256: &str,
    ) -> io::Result<PathBuf> {
        let target = cache_root.join(format!("{VERSION}-{expected_sha256}"));
        let archive_url = base
            .join(name)
            .map_err(|e| io::Error::new(io::ErrorKind::InvalidInput, e.to_string()))?;
        let tmp_archive = cache_root.join(unique_name("download"));
        let stage = cache_root.join(unique_name("stage"));

        let install_result = (|| -> io::Result<()> {
            {
                let mut file = create_private_file(&tmp_archive)?;
                let actual_sha256 = fetch_into(&archive_url, MAX_ARCHIVE_BYTES, &mut file)?;
                file.flush()?;
                if actual_sha256 != expected_sha256 {
                    return Err(io::Error::new(
                        io::ErrorKind::InvalidData,
                        format!(
                            "SHA-256 checksum mismatch for {name}: expected {expected_sha256}, got {actual_sha256}"
                        ),
                    ));
                }
            }
            ensure_private_dir(&stage)?;
            let archive_file = File::open(&tmp_archive)?;
            extract_tar_gz(archive_file, &stage)?;
            if !is_runtime_root(&stage) {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    format!("{name} does not contain SpacePress/bootstrap.php and wp-plugin/spacepress-runtime.php"),
                ));
            }
            let receipt = serde_json::json!({
                "version": VERSION,
                "archiveSha256": expected_sha256,
            });
            let mut receipt_file = create_private_file(&stage.join("receipt.json"))?;
            receipt_file.write_all((serde_json::to_string_pretty(&receipt).expect("json") + "\n").as_bytes())?;
            receipt_file.flush()?;

            match fs::rename(&stage, &target) {
                Ok(()) => Ok(()),
                Err(_) if target.is_dir() => {
                    // Another process finished installing this exact verified version first.
                    let _ = fs::remove_dir_all(&stage);
                    Ok(())
                }
                Err(e) => Err(e),
            }
        })();

        let _ = fs::remove_file(&tmp_archive);
        if install_result.is_err() {
            let _ = fs::remove_dir_all(&stage);
            install_result?;
        }

        check_cached(&target, VERSION, expected_sha256)?.ok_or_else(|| {
            io::Error::other(format!(
                "runtime cache disappeared during installation at {}",
                target.display()
            ))
        })
    }

    /// Strict POSIX ustar / PAX / GNU-longname `.tar.gz` extractor.
    /// Allows only regular files and directories with validated relative paths; rejects symlinks,
    /// hardlinks, device nodes, path traversal, and oversized archives.
    pub(super) fn extract_tar_gz(reader: impl Read, dest: &Path) -> io::Result<()> {
        let mut gz = GzDecoder::new(reader);
        let mut header = [0u8; 512];
        let mut total_bytes: u64 = 0;
        let mut file_count: usize = 0;
        let mut pax_path: Option<String> = None;
        let mut gnu_long_name: Option<String> = None;

        loop {
            if !read_block(&mut gz, &mut header)? {
                break;
            }
            if header.iter().all(|&b| b == 0) {
                // Standard tar end-of-archive marker (two 512-byte zero blocks).
                break;
            }
            verify_tar_checksum(&header)?;

            let size = parse_tar_size(&header[124..136])?;
            let padded_size = size.div_ceil(512) * 512;
            let typeflag = header[156];

            match typeflag {
                // PAX extended header for next entry (`x`) or global (`g`)
                b'x' | b'g' => {
                    if size > 1024 * 1024 {
                        return Err(io::Error::new(io::ErrorKind::InvalidData, "PAX header too large"));
                    }
                    let mut payload = vec![0u8; size as usize];
                    gz.read_exact(&mut payload)?;
                    skip_exact(&mut gz, padded_size - size)?;
                    if typeflag == b'x' {
                        pax_path = parse_pax_path(&payload)?;
                    }
                }
                // GNU LongName (`L`)
                b'L' => {
                    if size > 64 * 1024 {
                        return Err(io::Error::new(io::ErrorKind::InvalidData, "GNU long name too large"));
                    }
                    let mut payload = vec![0u8; size as usize];
                    gz.read_exact(&mut payload)?;
                    skip_exact(&mut gz, padded_size - size)?;
                    while payload.last() == Some(&0) {
                        payload.pop();
                    }
                    gnu_long_name = Some(String::from_utf8(payload).map_err(|_| {
                        io::Error::new(io::ErrorKind::InvalidData, "non-UTF-8 GNU long name in tar archive")
                    })?);
                }
                // Directory (`5`)
                b'5' => {
                    let raw = entry_path(&header, pax_path.take(), gnu_long_name.take())?;
                    skip_exact(&mut gz, padded_size)?;
                    let trimmed = raw.trim_start_matches("./").trim_end_matches('/');
                    if trimmed.is_empty() || trimmed == "." {
                        continue;
                    }
                    let rel = validate_rel_path(trimmed)?;
                    ensure_private_dir(&dest.join(rel))?;
                }
                // Regular file (`0` or `\0`)
                b'0' | 0 => {
                    let raw = entry_path(&header, pax_path.take(), gnu_long_name.take())?;
                    let trimmed = raw.trim_start_matches("./");
                    let rel = validate_rel_path(trimmed)?;
                    file_count += 1;
                    if file_count > MAX_EXTRACTED_FILES {
                        return Err(io::Error::new(
                            io::ErrorKind::InvalidData,
                            "runtime archive exceeds maximum file count",
                        ));
                    }
                    total_bytes = total_bytes
                        .checked_add(size)
                        .ok_or_else(|| io::Error::new(io::ErrorKind::InvalidData, "extracted size overflow"))?;
                    if total_bytes > MAX_EXTRACTED_BYTES {
                        return Err(io::Error::new(
                            io::ErrorKind::InvalidData,
                            "runtime archive exceeds maximum extracted size",
                        ));
                    }
                    let target = dest.join(rel);
                    if let Some(parent) = target.parent() {
                        ensure_private_dir(parent)?;
                    }
                    let mut out = create_private_file(&target)?;
                    let mut limited = (&mut gz).take(size);
                    let written = io::copy(&mut limited, &mut out)?;
                    if written != size {
                        return Err(io::Error::new(
                            io::ErrorKind::UnexpectedEof,
                            "truncated entry in runtime archive",
                        ));
                    }
                    out.flush()?;
                    skip_exact(&mut gz, padded_size - size)?;
                }
                other => {
                    return Err(io::Error::new(
                        io::ErrorKind::InvalidData,
                        format!(
                            "refusing unsupported tar entry type {:?} in runtime archive",
                            other as char
                        ),
                    ));
                }
            }
        }
        Ok(())
    }

    fn read_block(reader: &mut impl Read, buf: &mut [u8; 512]) -> io::Result<bool> {
        let mut offset = 0;
        while offset < buf.len() {
            let n = reader.read(&mut buf[offset..])?;
            if n == 0 {
                if offset == 0 {
                    return Ok(false);
                }
                return Err(io::Error::new(
                    io::ErrorKind::UnexpectedEof,
                    "truncated tar header in runtime archive",
                ));
            }
            offset += n;
        }
        Ok(true)
    }

    fn skip_exact(reader: &mut impl Read, mut remaining: u64) -> io::Result<()> {
        let mut sink = [0u8; 4096];
        while remaining > 0 {
            let chunk = remaining.min(sink.len() as u64) as usize;
            reader.read_exact(&mut sink[..chunk])?;
            remaining -= chunk as u64;
        }
        Ok(())
    }

    fn verify_tar_checksum(header: &[u8; 512]) -> io::Result<()> {
        let stored = parse_tar_octal(&header[148..156])?;
        let mut unsigned_sum: u64 = 0;
        let mut signed_sum: i64 = 0;
        for (i, &b) in header.iter().enumerate() {
            let val = if (148..156).contains(&i) { b' ' } else { b };
            unsigned_sum += u64::from(val);
            signed_sum += i64::from(val as i8);
        }
        if stored == unsigned_sum || (signed_sum >= 0 && stored == signed_sum as u64) {
            Ok(())
        } else {
            Err(io::Error::new(
                io::ErrorKind::InvalidData,
                "corrupt tar header checksum in runtime archive",
            ))
        }
    }

    fn parse_tar_octal(field: &[u8]) -> io::Result<u64> {
        let trimmed = field.split(|&b| b == 0).next().unwrap_or(field);
        let text = std::str::from_utf8(trimmed)
            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "invalid tar octal field"))?
            .trim();
        if text.is_empty() {
            return Ok(0);
        }
        u64::from_str_radix(text, 8)
            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, format!("invalid tar octal {text:?}")))
    }

    fn parse_tar_size(field: &[u8]) -> io::Result<u64> {
        // GNU base-256 extension (high bit set)
        if field.first().is_some_and(|&b| b & 0x80 != 0) {
            let mut val: u64 = 0;
            for &b in &field[1..] {
                val = val
                    .checked_shl(8)
                    .ok_or_else(|| io::Error::new(io::ErrorKind::InvalidData, "tar size overflow"))?
                    | u64::from(b);
            }
            return Ok(val);
        }
        parse_tar_octal(field)
    }

    fn cstr(field: &[u8]) -> io::Result<&str> {
        let end = field.iter().position(|&b| b == 0).unwrap_or(field.len());
        std::str::from_utf8(&field[..end])
            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "non-UTF-8 path in tar archive"))
    }

    fn entry_path(header: &[u8; 512], pax: Option<String>, gnu: Option<String>) -> io::Result<String> {
        if let Some(p) = pax {
            return Ok(p);
        }
        if let Some(g) = gnu {
            return Ok(g);
        }
        let name = cstr(&header[0..100])?;
        let prefix = cstr(&header[345..500])?;
        if prefix.is_empty() {
            Ok(name.to_string())
        } else {
            Ok(format!("{prefix}/{name}"))
        }
    }

    fn parse_pax_path(payload: &[u8]) -> io::Result<Option<String>> {
        let mut cursor = payload;
        let mut found = None;
        while !cursor.is_empty() {
            let Some(space) = cursor.iter().position(|&b| b == b' ') else {
                return Err(io::Error::new(io::ErrorKind::InvalidData, "malformed PAX record"));
            };
            let len: usize = std::str::from_utf8(&cursor[..space])
                .ok()
                .and_then(|s| s.parse().ok())
                .ok_or_else(|| io::Error::new(io::ErrorKind::InvalidData, "invalid PAX record length"))?;
            if len <= space + 1 || len > cursor.len() {
                return Err(io::Error::new(io::ErrorKind::InvalidData, "truncated PAX record"));
            }
            let record = &cursor[space + 1..len];
            let record = record.strip_suffix(b"\n").unwrap_or(record);
            if let Some(value) = record.strip_prefix(b"path=") {
                found = Some(
                    String::from_utf8(value.to_vec())
                        .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "non-UTF-8 PAX path"))?,
                );
            }
            cursor = &cursor[len..];
        }
        Ok(found)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn resolves_local_checkout_runtime_offline() {
        let dir = resolve_runtime_dir().expect("local checkout runtime");
        assert!(dir.join("SpacePress/bootstrap.php").is_file());
        assert!(dir.join("wp-plugin/spacepress-runtime.php").is_file());
        let bytes = read_file("wp-plugin/spacepress-runtime.php")
            .unwrap()
            .expect("runtime plugin template");
        assert!(String::from_utf8_lossy(&bytes).contains("SpacePress Runtime"));
    }

    #[test]
    fn rejects_path_traversal_in_read_file() {
        assert!(read_file("../Cargo.toml").is_err());
        assert!(read_file("/etc/passwd").is_err());
        assert!(read_file("SpacePress/../../Cargo.toml").is_err());
    }

    #[cfg(feature = "cli")]
    mod archive_tests {
        use super::super::download::{extract_tar_gz, fetch_and_install};
        use flate2::Compression;
        use flate2::write::GzEncoder;
        use sha2::{Digest, Sha256};
        use std::io::Write;
        use url::Url;

        fn write_tar_entry(tar: &mut Vec<u8>, path: &str, typeflag: u8, data: &[u8]) {
            if path.len() > 100 {
                // Emit PAX extended header with `path=<path>\n`
                let body_no_len = format!(" path={path}\n");
                let mut total = body_no_len.len() + 1;
                loop {
                    let record = format!("{total}{body_no_len}");
                    if record.len() == total {
                        write_tar_entry(tar, "PaxHeader", b'x', record.as_bytes());
                        break;
                    }
                    total = record.len();
                }
            }
            let mut header = [0u8; 512];
            let short = &path.as_bytes()[..path.len().min(99)];
            header[..short.len()].copy_from_slice(short);
            header[100..108].copy_from_slice(b"0000644\0");
            header[108..116].copy_from_slice(b"0000000\0");
            header[116..124].copy_from_slice(b"0000000\0");
            let size_oct = format!("{:011o}\0", data.len());
            header[124..136].copy_from_slice(size_oct.as_bytes());
            header[136..148].copy_from_slice(b"00000000000\0");
            header[148..156].copy_from_slice(b"        ");
            header[156] = typeflag;
            header[257..263].copy_from_slice(b"ustar\0");
            header[263..265].copy_from_slice(b"00");
            let sum: u32 = header.iter().map(|&b| u32::from(b)).sum();
            let cksum = format!("{sum:06o}\0 ");
            header[148..156].copy_from_slice(cksum.as_bytes());
            tar.extend_from_slice(&header);
            tar.extend_from_slice(data);
            let pad = (512 - (data.len() % 512)) % 512;
            tar.extend(std::iter::repeat_n(0u8, pad));
        }

        fn make_tar_gz(entries: &[(&str, u8, &[u8])]) -> Vec<u8> {
            let mut tar = Vec::new();
            for &(path, typeflag, data) in entries {
                write_tar_entry(&mut tar, path, typeflag, data);
            }
            tar.extend(std::iter::repeat_n(0u8, 1024));
            let mut enc = GzEncoder::new(Vec::new(), Compression::default());
            enc.write_all(&tar).unwrap();
            enc.finish().unwrap()
        }

        #[test]
        fn downloads_verifies_extracts_and_caches_with_owner_only_permissions() {
            let work = tempfile::tempdir().unwrap();
            let mirror = work.path().join("mirror");
            let cache = work.path().join("cache");
            std::fs::create_dir_all(&mirror).unwrap();
            std::fs::create_dir_all(&cache).unwrap();

            let long_path = format!("SpacePress/vendor-prefixed/{}/deep-module-file.php", "a".repeat(90));
            let archive_bytes = make_tar_gz(&[
                ("SpacePress/bootstrap.php", b'0', b"<?php // bootstrap\n"),
                ("wp-plugin/spacepress-runtime.php", b'0', b"<?php // runtime\n"),
                (&long_path, b'0', b"<?php // long path\n"),
            ]);
            let sha = crate::hex(Sha256::digest(&archive_bytes));
            let name = super::super::archive_name();
            std::fs::write(mirror.join(&name), &archive_bytes).unwrap();

            let base = Url::from_directory_path(&mirror).unwrap();
            let installed = fetch_and_install(&cache, &base, &name, &sha).unwrap();
            assert_eq!(installed, cache.join(format!("{}-{sha}", super::super::VERSION)));
            assert!(installed.join("SpacePress/bootstrap.php").is_file());
            assert!(installed.join(&long_path).is_file());
            assert!(installed.join("receipt.json").is_file());

            #[cfg(unix)]
            {
                use std::os::unix::fs::PermissionsExt;
                let dir_mode = std::fs::metadata(&installed).unwrap().permissions().mode() & 0o777;
                assert_eq!(dir_mode, 0o700, "cached runtime directory must be owner-only");
                let file_mode = std::fs::metadata(installed.join("SpacePress/bootstrap.php"))
                    .unwrap()
                    .permissions()
                    .mode()
                    & 0o777;
                assert_eq!(file_mode, 0o600, "cached runtime files must be owner-only");
            }

            // Wrong SHA-256 is refused and leaves nothing installed.
            let bad_sha = "0".repeat(64);
            let err = fetch_and_install(&cache, &base, &name, &bad_sha).unwrap_err();
            assert!(err.to_string().contains("checksum mismatch"), "{err}");
            assert!(!cache.join(format!("{}-{bad_sha}", super::super::VERSION)).exists());
        }

        #[test]
        fn refuses_path_traversal_and_symlinks_in_tar_gz() {
            let dest = tempfile::tempdir().unwrap();
            let traversal = make_tar_gz(&[("../escape.php", b'0', b"<?php")]);
            assert!(extract_tar_gz(traversal.as_slice(), dest.path()).is_err());

            let symlink = make_tar_gz(&[("SpacePress/link.php", b'2', b"")]);
            let err = extract_tar_gz(symlink.as_slice(), dest.path()).unwrap_err();
            assert!(err.to_string().contains("unsupported tar entry"), "{err}");
        }
    }
}
