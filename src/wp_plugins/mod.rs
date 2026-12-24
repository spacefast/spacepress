//! Build-only WordPress plugin dependencies. No PHP is evaluated here. Declaring and resolving the
//! plan is part of the compiler core; downloading, unpacking and staging the archives is `cli`.
#[cfg(feature = "cli")]
mod archive;
#[cfg(feature = "cli")]
pub mod assembly;
pub mod version;

use serde::{Deserialize, Serialize};
#[cfg(feature = "cli")]
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, BTreeSet};
use std::io;
#[cfg(feature = "cli")]
use std::io::{Read, Write};
#[cfg(feature = "cli")]
use std::path::{Path, PathBuf};
#[cfg(feature = "cli")]
use std::time::{Duration, Instant};

#[cfg(feature = "cli")]
pub use assembly::{Prepared, copy_output};
pub type Result<T> = io::Result<T>;

fn invalid(message: impl Into<String>) -> io::Error {
    io::Error::other(message.into())
}

#[derive(Clone, Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Config {
    pub plugins: Vec<Plugin>,
}

#[derive(Clone, Debug, Deserialize, Serialize, PartialEq, Eq)]
#[serde(deny_unknown_fields, rename_all = "camelCase")]
pub struct Plugin {
    pub slug: String,
    pub version: String,
    #[serde(default)]
    pub plugin_data: Option<Resource>,
    #[serde(default)]
    pub sha256: Option<String>,
    #[serde(default)]
    pub requires: Vec<String>,
}

/// Blueprint v1 resource references. WordPress.org slugs must name an exact ZIP.
#[derive(Clone, Debug, Deserialize, Serialize, PartialEq, Eq)]
#[serde(tag = "resource", deny_unknown_fields)]
pub enum Resource {
    #[serde(rename = "wordpress.org/plugins")]
    WordPress { slug: String },
    #[serde(rename = "url")]
    Url { url: String },
}

pub struct Plan {
    /// Stable topological order (dependencies before dependants).
    pub plugins: Vec<Plugin>,
}

#[derive(Deserialize)]
#[serde(untagged)]
enum Declaration {
    Version(String),
    Detailed(Details),
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields, rename_all = "camelCase")]
struct Details {
    version: String,
    #[serde(default)]
    plugin_data: Option<Resource>,
    #[serde(default)]
    sha256: Option<String>,
    #[serde(default)]
    requires: Vec<String>,
}

/// Public package map -> existing assembler-facing plugin plan input.
pub fn parse(value: serde_json::Value) -> Result<Config> {
    let declarations: BTreeMap<String, Declaration> = serde_json::from_value(value).map_err(|e| {
        invalid(format!("plugins must be a package map, e.g. {{ \"classic-editor\": \"1.6.7\" }}; entries are exact version strings or {{version, pluginData?, sha256?, requires?}} objects; Blueprint steps and activation are unsupported: {e}"))
    })?;
    let plugins = declarations
        .into_iter()
        .map(|(slug, declaration)| {
            let details = match declaration {
                Declaration::Version(version) => Details {
                    version,
                    plugin_data: None,
                    sha256: None,
                    requires: Vec::new(),
                },
                Declaration::Detailed(details) => details,
            };
            Plugin {
                slug,
                version: details.version,
                plugin_data: details.plugin_data,
                sha256: details.sha256,
                requires: details.requires,
            }
        })
        .collect();
    Ok(Config { plugins })
}

fn slug(s: &str) -> bool {
    s.len() <= 100 && crate::is_kebab_slug(s)
}

#[cfg(feature = "cli")]
impl Resource {
    fn url(&self) -> String {
        match self {
            Self::WordPress { slug } => format!("https://downloads.wordpress.org/plugin/{slug}"),
            Self::Url { url } => url.clone(),
        }
    }
}

impl Plugin {
    fn resource(&self) -> Resource {
        self.plugin_data.clone().unwrap_or_else(|| Resource::WordPress {
            slug: format!("{}.{}.zip", self.slug, self.version),
        })
    }

    fn validate(&self) -> Result<()> {
        if !slug(&self.slug) || self.slug == "spacepress" || self.slug.starts_with("spacepress-") {
            return Err(invalid(format!(
                "invalid or reserved plugin slug `{}` (spacepress-* belongs to generated plugins)",
                self.slug
            )));
        }
        if !version::valid(&self.version) {
            return Err(invalid(format!(
                "plugin {} needs an exact numeric version (with optional WordPress suffix)",
                self.slug
            )));
        }
        if self
            .sha256
            .as_ref()
            .is_some_and(|sha| sha.len() != 64 || !crate::is_lower_hex(sha))
        {
            return Err(invalid(format!(
                "plugin {} needs a lowercase 64-character sha256 pin",
                self.slug
            )));
        }
        match self.plugin_data.as_ref() {
            Some(Resource::WordPress { slug }) if slug != &format!("{}.{}.zip", self.slug, self.version) => {
                return Err(invalid(format!(
                    "plugin {}: wordpress.org/plugins slug must be `{}.{}.zip` (floating releases are unsupported)",
                    self.slug, self.slug, self.version
                )));
            }
            Some(Resource::Url { url }) => {
                if self.sha256.is_none() {
                    return Err(invalid(format!("URL plugin {} requires an authored sha256", self.slug)));
                }
                let u = url::Url::parse(url).map_err(|e| invalid(format!("plugin {}: invalid URL: {e}", self.slug)))?;
                if !(u.scheme() == "https" || (u.scheme() == "http" && crate::is_loopback(&u)))
                    || u.host_str().is_none()
                    || !u.username().is_empty()
                    || u.password().is_some()
                    || u.fragment().is_some()
                {
                    return Err(invalid(format!(
                        "plugin {} URL must use HTTPS (HTTP only on loopback), without credentials or fragments",
                        self.slug
                    )));
                }
            }
            _ => {}
        }
        let mut seen = BTreeSet::new();
        for dep in &self.requires {
            if !slug(dep) || !seen.insert(dep) {
                return Err(invalid(format!(
                    "plugin {}: invalid or duplicate dependency `{dep}`",
                    self.slug
                )));
            }
        }
        Ok(())
    }
}

/// A3 supplies platform pins here too; user overrides must meet each platform floor.
/// Resolution never consults WordPress.org metadata or silently downloads transitive dependencies.
pub fn resolve(config: &Config, required: &[Plugin]) -> Result<Plan> {
    let mut plugins = BTreeMap::new();
    for p in required {
        p.validate()?;
        if plugins.insert(p.slug.clone(), p.clone()).is_some() {
            return Err(invalid(format!("duplicate platform plugin `{}`", p.slug)));
        }
    }
    let mut declared = BTreeSet::new();
    for p in &config.plugins {
        p.validate()?;
        if !declared.insert(p.slug.clone()) {
            return Err(invalid(format!("duplicate plugin declaration `{}`", p.slug)));
        }
        let mut entry = p.clone();
        if let Some(platform) = plugins.get(&p.slug) {
            if p.version == platform.version
                && p.resource() == platform.resource()
                && p.sha256
                    .as_ref()
                    .zip(platform.sha256.as_ref())
                    .is_some_and(|(a, b)| a != b)
            {
                return Err(invalid(format!(
                    "plugin {}: conflicting checksum for the required platform pin",
                    p.slug
                )));
            }
            if p.version == platform.version && p.resource() == platform.resource() && entry.sha256.is_none() {
                entry.sha256 = platform.sha256.clone();
            }
            for dep in &platform.requires {
                if !entry.requires.contains(dep) {
                    entry.requires.push(dep.clone());
                }
            }
        }
        plugins.insert(p.slug.clone(), entry);
    }
    for p in required {
        if !version::at_least(&plugins[&p.slug].version, &p.version) {
            return Err(invalid(format!(
                "platform plugin {} requires >= {}. Remove its entry from `plugins`, or raise it",
                p.slug, p.version
            )));
        }
    }
    fn visit(
        name: &str,
        plugins: &BTreeMap<String, Plugin>,
        visiting: &mut BTreeSet<String>,
        done: &mut BTreeSet<String>,
        out: &mut Vec<Plugin>,
    ) -> Result<()> {
        if done.contains(name) {
            return Ok(());
        }
        if !visiting.insert(name.to_string()) {
            return Err(invalid(format!("plugin dependency cycle at `{name}`")));
        }
        let p = plugins.get(name).ok_or_else(|| {
            invalid(format!(
                "undeclared plugin dependency `{name}`; declare its exact version and sha256 in plugins"
            ))
        })?;
        let mut deps = p.requires.clone();
        deps.sort();
        for dep in deps {
            visit(&dep, plugins, visiting, done, out)?;
        }
        visiting.remove(name);
        done.insert(name.to_string());
        out.push(p.clone());
        Ok(())
    }
    let mut plan = Plan { plugins: Vec::new() };
    let mut visiting = BTreeSet::new();
    let mut done = BTreeSet::new();
    for name in plugins.keys() {
        visit(name, &plugins, &mut visiting, &mut done, &mut plan.plugins)?;
    }
    Ok(plan)
}

/// `supported.json`: the plugins and version ranges the SpacePress team tests.
#[derive(Deserialize)]
struct Supported {
    plugins: BTreeMap<String, Range>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Range {
    min: String,
    below: Option<String>,
}

fn supported() -> Supported {
    serde_json::from_str(include_str!("supported.json")).expect("src/wp_plugins/supported.json is valid")
}

const ISSUES: &str = "https://github.com/spacefast/spacepress/issues";

/// One warning per declared plugin outside `supported.json`. SpacePress still installs it: this is advice,
/// not a refusal, because SpacePress does not support every WordPress plugin.
pub fn unsupported(config: &Config) -> Vec<String> {
    let supported = supported();
    config
        .plugins
        .iter()
        .filter_map(|p| {
            let reason = match supported.plugins.get(&p.slug) {
                None => format!("plugin {} {} is not supported by the SpacePress team", p.slug, p.version),
                Some(r)
                    if !version::at_least(&p.version, &r.min)
                        || r.below.as_ref().is_some_and(|below| version::at_least(&p.version, below)) =>
                {
                    let range = match &r.below {
                        Some(below) => format!(">= {}, < {below}", r.min),
                        None => format!(">= {}", r.min),
                    };
                    format!(
                        "plugin {} {} is outside the version range the SpacePress team supports ({range})",
                        p.slug, p.version
                    )
                }
                Some(_) => return None,
            };
            Some(format!(
                "{reason}. SpacePress installs it, but doesn't test it; SpacePress doesn't support every WordPress plugin. To ask for support, open an issue: {ISSUES}"
            ))
        })
        .collect()
}

pub fn digest(bytes: &[u8]) -> String {
    crate::sha256_hex(bytes)
}

#[cfg(feature = "cli")]
const MAX_ZIP: u64 = 64 * 1024 * 1024;
#[cfg(feature = "cli")]
const DOWNLOAD_RETRY_BACKOFFS: [Duration; 3] = [
    Duration::from_millis(500),
    Duration::from_secs(1),
    Duration::from_secs(2),
];

#[cfg(feature = "cli")]
#[derive(Clone, Copy)]
struct DownloadTimeouts {
    total: Duration,
    connect: Duration,
    response: Duration,
    per_read: Duration,
    min_retry_budget: Duration,
}

#[cfg(feature = "cli")]
const DEFAULT_DOWNLOAD_TIMEOUTS: DownloadTimeouts = DownloadTimeouts {
    total: Duration::from_secs(60),
    connect: Duration::from_secs(15),
    response: Duration::from_secs(20),
    per_read: Duration::from_secs(20),
    min_retry_budget: Duration::from_secs(5),
};

#[cfg(feature = "cli")]
enum DownloadError {
    Transient(io::Error),
    Permanent(io::Error),
}

#[cfg(feature = "cli")]
fn is_transient_io(io: &io::Error) -> bool {
    matches!(
        io.kind(),
        io::ErrorKind::ConnectionReset
            | io::ErrorKind::ConnectionAborted
            | io::ErrorKind::ConnectionRefused
            | io::ErrorKind::BrokenPipe
            | io::ErrorKind::TimedOut
            | io::ErrorKind::Interrupted
            | io::ErrorKind::UnexpectedEof
            | io::ErrorKind::WouldBlock
    )
}

#[cfg(feature = "cli")]
fn retryable_download_error(error: &ureq::Error) -> bool {
    match error {
        ureq::Error::StatusCode(408 | 429 | 500 | 502 | 503 | 504)
        | ureq::Error::Timeout(_)
        | ureq::Error::ConnectionFailed => true,
        ureq::Error::Io(io) | ureq::Error::Decompress(_, io) => is_transient_io(io),
        _ => false,
    }
}

#[cfg(feature = "cli")]
fn classify_download_error(plugin: &Plugin, error: ureq::Error) -> DownloadError {
    let err = invalid(format!("plugin {}: download failed: {error}", plugin.slug));
    if retryable_download_error(&error) {
        DownloadError::Transient(err)
    } else {
        DownloadError::Permanent(err)
    }
}

#[cfg(feature = "cli")]
fn fetch_once(
    plugin: &Plugin,
    cache: &Path,
    url: &str,
    remaining: Duration,
    timeouts: DownloadTimeouts,
) -> std::result::Result<(tempfile::NamedTempFile, String), DownloadError> {
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .timeout_global(Some(remaining))
        .timeout_connect(Some(remaining.min(timeouts.connect)))
        .timeout_recv_response(Some(remaining.min(timeouts.response)))
        .timeout_per_read(Some(remaining.min(timeouts.per_read)))
        .https_only(url.starts_with("https:"))
        .max_redirects(5)
        .build()
        .into();
    let mut response = agent.get(url).call().map_err(|e| classify_download_error(plugin, e))?;
    let mut file = tempfile::NamedTempFile::new_in(cache).map_err(DownloadError::Permanent)?;
    let mut reader = response.body_mut().as_reader();
    let mut hasher = Sha256::new();
    let mut buf = [0u8; 64 * 1024];
    let mut copied = 0u64;
    loop {
        let n = match reader.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => n,
            Err(e) if e.kind() == io::ErrorKind::Interrupted => continue,
            Err(e) => return Err(classify_download_error(plugin, ureq::Error::from(e))),
        };
        copied += n as u64;
        if copied > MAX_ZIP {
            return Err(DownloadError::Permanent(invalid(format!(
                "plugin {} archive exceeds 64 MiB",
                plugin.slug
            ))));
        }
        hasher.update(&buf[..n]);
        file.write_all(&buf[..n]).map_err(DownloadError::Permanent)?;
    }
    file.flush().map_err(DownloadError::Permanent)?;
    Ok((file, hex(hasher.finalize())))
}

/// The SHA-256 of a file's bytes, read in pieces.
#[cfg(feature = "cli")]
fn file_digest(path: &Path) -> io::Result<String> {
    let mut file = std::fs::File::open(path)?;
    let mut hash = Sha256::new();
    let mut buf = [0u8; 64 * 1024];
    loop {
        match file.read(&mut buf) {
            Ok(0) => return Ok(hex(hash.finalize())),
            Ok(n) => hash.update(&buf[..n]),
            Err(e) if e.kind() == io::ErrorKind::Interrupted => {}
            Err(e) => return Err(e),
        }
    }
}

#[cfg(feature = "cli")]
fn acquire(plugin: &Plugin, pin: Option<&str>, cache: &Path, url: &str) -> Result<(PathBuf, String)> {
    acquire_with(plugin, pin, cache, url, DEFAULT_DOWNLOAD_TIMEOUTS, &mut |wait| {
        std::thread::sleep(wait)
    })
}

#[cfg(feature = "cli")]
fn acquire_with(
    plugin: &Plugin,
    pin: Option<&str>,
    cache: &Path,
    url: &str,
    timeouts: DownloadTimeouts,
    pause: &mut dyn FnMut(Duration),
) -> Result<(PathBuf, String)> {
    std::fs::create_dir_all(cache)?;
    if let Some(pin) = pin {
        let path = cache.join(format!("{pin}.zip"));
        if let Ok(meta) = std::fs::symlink_metadata(&path) {
            if !meta.is_file() || meta.len() > MAX_ZIP || file_digest(&path)? != pin {
                return Err(invalid(format!(
                    "plugin {}: corrupt or unsafe cache entry; remove {} and rebuild",
                    plugin.slug,
                    path.display()
                )));
            }
            return Ok((path, pin.to_string()));
        }
    }
    let started = Instant::now();
    let mut attempt = 0usize;
    let (file, sha) = loop {
        attempt += 1;
        let remaining = timeouts
            .total
            .saturating_sub(started.elapsed())
            .max(Duration::from_millis(1));
        match fetch_once(plugin, cache, url, remaining, timeouts) {
            Ok(downloaded) => break downloaded,
            Err(DownloadError::Permanent(e)) => return Err(e),
            Err(DownloadError::Transient(e)) => {
                if let Some(&wait) = DOWNLOAD_RETRY_BACKOFFS.get(attempt - 1)
                    && timeouts.total.saturating_sub(started.elapsed()) >= wait + timeouts.min_retry_budget
                {
                    pause(wait);
                    continue;
                }
                return Err(if attempt > 1 {
                    invalid(format!("{e} ({attempt} attempts)"))
                } else {
                    e
                });
            }
        }
    };
    if pin.is_some_and(|pin| pin != sha) {
        return Err(invalid(format!("plugin {}: sha256 mismatch", plugin.slug)));
    }
    let path = cache.join(format!("{sha}.zip"));
    file.persist(&path).map_err(|e| e.error)?;
    Ok((path, sha))
}

#[cfg(feature = "cli")]
use crate::hex;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn unsupported_warns_outside_the_manifest_and_its_ranges() {
        let config = parse(serde_json::json!({
            "classic-editor": "1.6.7",
            "polylang": "4.0",
            "secure-custom-fields": "6.9.6",
            "hello-dolly": "1.7.2",
        }))
        .unwrap();
        let warnings = unsupported(&config);
        assert_eq!(warnings.len(), 3, "{warnings:#?}");
        assert!(warnings[0].starts_with("plugin hello-dolly 1.7.2 is not supported by the SpacePress team."));
        assert!(warnings[1].starts_with(
            "plugin polylang 4.0 is outside the version range the SpacePress team supports (>= 3.9.3, < 4)."
        ));
        assert!(warnings[2].starts_with("plugin secure-custom-fields 6.9.6 is outside"));
        assert!(warnings.iter().all(|w| w.ends_with(ISSUES)));
    }

    /// SpacePress installs its platform pins itself, so they must sit inside the ranges it claims to support.
    #[test]
    fn platform_pins_are_supported() {
        let plugins = crate::platform::plugins(true);
        assert_eq!(unsupported(&Config { plugins }), Vec::<String>::new());
    }

    #[cfg(feature = "cli")]
    mod download_retry_tests {
        use super::*;
        use std::net::TcpListener;
        use std::sync::{
            Arc,
            atomic::{AtomicUsize, Ordering},
        };

        enum Scripted {
            Status(&'static str, Vec<u8>),
            Truncated { declared_len: usize, partial: Vec<u8> },
            Gzip { declared_len: usize, body: Vec<u8> },
            SlowChunks { chunks: Vec<Vec<u8>>, delay: Duration },
            HangHeaders(Duration),
        }

        fn run_acquire(
            pin: Option<&str>,
            cache: &Path,
            url: &str,
            timeouts: DownloadTimeouts,
        ) -> (Result<(PathBuf, String)>, Vec<Duration>) {
            let mut pauses = Vec::new();
            let result = acquire_with(&test_plugin(), pin, cache, url, timeouts, &mut |wait| {
                pauses.push(wait);
            });
            (result, pauses)
        }

        fn test_plugin() -> Plugin {
            Plugin {
                slug: "example".into(),
                version: "1.0".into(),
                plugin_data: None,
                sha256: None,
                requires: Vec::new(),
            }
        }

        fn spawn_scripted(responses: Vec<Scripted>) -> (String, Arc<AtomicUsize>) {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let address = listener.local_addr().unwrap();
            let hits = Arc::new(AtomicUsize::new(0));
            let counter = Arc::clone(&hits);
            std::thread::spawn(move || {
                for response in responses {
                    let (mut conn, _) = listener.accept().unwrap();
                    conn.set_read_timeout(Some(Duration::from_secs(10))).unwrap();
                    let mut request = Vec::new();
                    let mut byte = [0];
                    while conn.read(&mut byte).unwrap_or(0) != 0 {
                        request.push(byte[0]);
                        if request.ends_with(b"\r\n\r\n") {
                            break;
                        }
                    }
                    counter.fetch_add(1, Ordering::SeqCst);
                    match response {
                        Scripted::Status(status, body) => {
                            let _ = write!(
                                conn,
                                "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
                                body.len()
                            );
                            let _ = conn.write_all(&body);
                        }
                        Scripted::Truncated { declared_len, partial } => {
                            let _ = write!(
                                conn,
                                "HTTP/1.1 200 OK\r\nContent-Length: {declared_len}\r\nConnection: close\r\n\r\n"
                            );
                            let _ = conn.write_all(&partial);
                        }
                        Scripted::Gzip { declared_len, body } => {
                            let _ = write!(
                                conn,
                                "HTTP/1.1 200 OK\r\nContent-Encoding: gzip\r\nContent-Length: {declared_len}\r\nConnection: close\r\n\r\n"
                            );
                            let _ = conn.write_all(&body);
                        }
                        Scripted::SlowChunks { chunks, delay } => {
                            let total: usize = chunks.iter().map(Vec::len).sum();
                            let _ = write!(
                                conn,
                                "HTTP/1.1 200 OK\r\nContent-Length: {total}\r\nConnection: close\r\n\r\n"
                            );
                            let _ = conn.flush();
                            for chunk in chunks {
                                std::thread::sleep(delay);
                                let _ = conn.write_all(&chunk);
                                let _ = conn.flush();
                            }
                        }
                        Scripted::HangHeaders(delay) => {
                            std::thread::spawn(move || {
                                let _keep = conn;
                                std::thread::sleep(delay);
                            });
                        }
                    }
                }
            });
            (format!("http://{address}/example.zip"), hits)
        }

        #[test]
        fn retries_transient_statuses_and_caches_cleanly() {
            let body = b"zip-payload".to_vec();
            let expected_sha = digest(&body);
            let (url, hits) = spawn_scripted(vec![
                Scripted::Status("502 Bad Gateway", b"bad gateway".to_vec()),
                Scripted::Status("503 Service Unavailable", b"busy".to_vec()),
                Scripted::Status("200 OK", body.clone()),
            ]);
            let cache = tempfile::tempdir().unwrap();
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let (path, sha) = result.unwrap();
            assert_eq!(sha, expected_sha);
            assert_eq!(std::fs::read(&path).unwrap(), body);
            assert_eq!(hits.load(Ordering::SeqCst), 3);
            assert_eq!(pauses, vec![DOWNLOAD_RETRY_BACKOFFS[0], DOWNLOAD_RETRY_BACKOFFS[1]]);
            let entries: Vec<_> = std::fs::read_dir(cache.path())
                .unwrap()
                .map(|e| e.unwrap().file_name())
                .collect();
            assert_eq!(entries, vec![std::ffi::OsString::from(format!("{expected_sha}.zip"))]);
        }

        #[test]
        fn fails_fast_on_404_without_retrying() {
            let (url, hits) = spawn_scripted(vec![Scripted::Status("404 Not Found", b"missing".to_vec())]);
            let cache = tempfile::tempdir().unwrap();
            let (result, pauses) = run_acquire(None, cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let err = result.unwrap_err();
            let msg = err.to_string();
            assert!(
                msg.contains("plugin example: download failed: http status: 404"),
                "{msg}"
            );
            assert!(!msg.contains("attempts"), "{msg}");
            assert_eq!(hits.load(Ordering::SeqCst), 1);
            assert!(pauses.is_empty());
        }

        #[test]
        fn exhausts_retries_on_persistent_502() {
            let (url, hits) = spawn_scripted(
                (0..=DOWNLOAD_RETRY_BACKOFFS.len())
                    .map(|_| Scripted::Status("502 Bad Gateway", b"bad gateway".to_vec()))
                    .collect(),
            );
            let cache = tempfile::tempdir().unwrap();
            let (result, pauses) = run_acquire(None, cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let err = result.unwrap_err();
            let msg = err.to_string();
            assert!(
                msg.contains("plugin example: download failed: http status: 502 (4 attempts)"),
                "{msg}"
            );
            assert_eq!(hits.load(Ordering::SeqCst), DOWNLOAD_RETRY_BACKOFFS.len() + 1);
            assert_eq!(pauses, DOWNLOAD_RETRY_BACKOFFS.to_vec());
            assert_eq!(std::fs::read_dir(cache.path()).unwrap().count(), 0);
        }

        #[test]
        fn retries_truncated_body_and_discards_partial_file() {
            let body = b"complete archive bytes".to_vec();
            let expected_sha = digest(&body);
            let (url, hits) = spawn_scripted(vec![
                Scripted::Truncated {
                    declared_len: 1024,
                    partial: b"partial".to_vec(),
                },
                Scripted::Status("200 OK", body.clone()),
            ]);
            let cache = tempfile::tempdir().unwrap();
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let (path, sha) = result.unwrap();
            assert_eq!(sha, expected_sha);
            assert_eq!(std::fs::read(&path).unwrap(), body);
            assert_eq!(hits.load(Ordering::SeqCst), 2);
            assert_eq!(pauses, vec![DOWNLOAD_RETRY_BACKOFFS[0]]);
            let entries: Vec<_> = std::fs::read_dir(cache.path())
                .unwrap()
                .map(|e| e.unwrap().file_name())
                .collect();
            assert_eq!(entries, vec![std::ffi::OsString::from(format!("{expected_sha}.zip"))]);
        }

        #[test]
        fn fails_fast_on_sha256_mismatch_without_retrying() {
            let (url, hits) = spawn_scripted(vec![Scripted::Status("200 OK", b"wrong bytes".to_vec())]);
            let cache = tempfile::tempdir().unwrap();
            let expected_sha = "0".repeat(64);
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let err = result.unwrap_err();
            assert!(err.to_string().contains("sha256 mismatch"), "{err}");
            assert_eq!(hits.load(Ordering::SeqCst), 1);
            assert!(pauses.is_empty());
            assert_eq!(std::fs::read_dir(cache.path()).unwrap().count(), 0);
        }

        #[test]
        fn classifies_connection_refused_and_gzip_decompress_errors() {
            assert!(retryable_download_error(&ureq::Error::Io(io::Error::new(
                io::ErrorKind::ConnectionRefused,
                "refused",
            ))));
            assert!(retryable_download_error(&ureq::Error::Decompress(
                "gzip",
                io::Error::new(io::ErrorKind::UnexpectedEof, "eof"),
            )));
            assert!(retryable_download_error(&ureq::Error::Decompress(
                "gzip",
                io::Error::new(io::ErrorKind::ConnectionReset, "reset"),
            )));
            assert!(!retryable_download_error(&ureq::Error::Decompress(
                "gzip",
                io::Error::new(io::ErrorKind::InvalidInput, "corrupt gzip"),
            )));
            assert!(!retryable_download_error(&ureq::Error::Io(io::Error::new(
                io::ErrorKind::PermissionDenied,
                "denied",
            ))));
        }

        #[test]
        fn retries_truncated_gzip_body_and_fails_fast_on_corrupt_gzip() {
            let payload = b"complete gzipped archive payload".to_vec();
            let expected_sha = digest(&payload);
            let mut encoder = flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
            encoder.write_all(&payload).unwrap();
            let gzipped = encoder.finish().unwrap();
            let truncated = gzipped[..gzipped.len() / 2].to_vec();

            let (url, hits) = spawn_scripted(vec![
                Scripted::Gzip {
                    declared_len: gzipped.len(),
                    body: truncated,
                },
                Scripted::Gzip {
                    declared_len: gzipped.len(),
                    body: gzipped,
                },
            ]);
            let cache = tempfile::tempdir().unwrap();
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let (path, sha) = result.unwrap();
            assert_eq!(sha, expected_sha);
            assert_eq!(std::fs::read(&path).unwrap(), payload);
            assert_eq!(hits.load(Ordering::SeqCst), 2);
            assert_eq!(pauses, vec![DOWNLOAD_RETRY_BACKOFFS[0]]);

            // Invalid compressed data must fail fast without retrying.
            let corrupt = b"not a valid gzip stream".to_vec();
            let (bad_url, bad_hits) = spawn_scripted(vec![Scripted::Gzip {
                declared_len: corrupt.len(),
                body: corrupt,
            }]);
            let bad_cache = tempfile::tempdir().unwrap();
            let (bad_result, bad_pauses) = run_acquire(None, bad_cache.path(), &bad_url, DEFAULT_DOWNLOAD_TIMEOUTS);
            let err = bad_result.unwrap_err();
            assert!(err.to_string().contains("download failed"), "{err}");
            assert!(!err.to_string().contains("attempts"), "{err}");
            assert_eq!(bad_hits.load(Ordering::SeqCst), 1);
            assert!(bad_pauses.is_empty());
        }

        #[test]
        fn allows_slow_steady_stream_exceeding_phase_timeout() {
            let chunks: Vec<Vec<u8>> = (0..5).map(|i| format!("chunk-{i};").into_bytes()).collect();
            let full: Vec<u8> = chunks.iter().flatten().copied().collect();
            let expected_sha = digest(&full);
            let (url, hits) = spawn_scripted(vec![Scripted::SlowChunks {
                chunks,
                delay: Duration::from_millis(60),
            }]);
            let cache = tempfile::tempdir().unwrap();
            let timeouts = DownloadTimeouts {
                total: Duration::from_secs(5),
                connect: Duration::from_millis(150),
                response: Duration::from_millis(150),
                per_read: Duration::from_millis(150),
                min_retry_budget: Duration::from_millis(100),
            };
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, timeouts);
            let (path, sha) = result.unwrap();
            assert_eq!(sha, expected_sha);
            assert_eq!(std::fs::read(&path).unwrap(), full);
            assert_eq!(hits.load(Ordering::SeqCst), 1);
            assert!(pauses.is_empty());
        }

        #[test]
        fn retries_stalled_response_headers_within_total_budget() {
            let body = b"recovered archive".to_vec();
            let expected_sha = digest(&body);
            let (url, hits) = spawn_scripted(vec![
                Scripted::HangHeaders(Duration::from_millis(300)),
                Scripted::Status("200 OK", body.clone()),
            ]);
            let cache = tempfile::tempdir().unwrap();
            let timeouts = DownloadTimeouts {
                total: Duration::from_secs(5),
                connect: Duration::from_secs(2),
                response: Duration::from_millis(100),
                per_read: Duration::from_secs(2),
                min_retry_budget: Duration::from_millis(100),
            };
            let (result, pauses) = run_acquire(Some(&expected_sha), cache.path(), &url, timeouts);
            let (path, sha) = result.unwrap();
            assert_eq!(sha, expected_sha);
            assert_eq!(std::fs::read(&path).unwrap(), body);
            assert_eq!(hits.load(Ordering::SeqCst), 2);
            assert_eq!(pauses, vec![DOWNLOAD_RETRY_BACKOFFS[0]]);
        }
    }
}
