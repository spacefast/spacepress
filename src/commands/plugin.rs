//! `spacepress plugin [--out <file>]`: write the SpacePress WordPress plugin as a ZIP to upload in wp-admin.
//!
//! The plugin (runtime/spacepress-plugin/) is the same for every app: it checks and installs what SpacePress
//! needs, receives deployments from `spacepress push`, and mounts the live build through SpacePress's loader.
//! Its version and platform pins are this compiler's.
use crate::app_plugin::substitute;
use crate::platform;
use std::io::Write as _;
use std::path::{Path, PathBuf};
use std::process::ExitCode;

const USAGE: &str = "usage: spacepress plugin [--out <file.zip>]";
/// The plugin's directory in wp-content/plugins.
pub(crate) const SLUG: &str = "spacepress";

/// The plugin files by content, with this compiler's version and pins: the same plugin
/// has the same hash wherever it is written.
pub(crate) fn hash() -> std::io::Result<String> {
    Ok(hash_of(crate::emit::runtime_dir_files("spacepress-plugin")?))
}

/// [`hash`] over the plugin's runtime files as `runtime_dir_files` lists them.
fn hash_of(mut files: Vec<(String, Vec<u8>)>) -> String {
    use sha2::Digest as _;
    let mut hash = sha2::Sha256::new();
    files.sort();
    for (path, bytes) in &files {
        hash.update(path.as_bytes());
        hash.update([0]);
        hash.update((bytes.len() as u64).to_be_bytes());
        hash.update(bytes);
    }
    hash.update(env!("CARGO_PKG_VERSION").as_bytes());
    hash.update(platform::requirements().to_string().as_bytes());
    crate::hex(hash.finalize())
}

/// The plugin's files, as (path below the plugins directory, bytes).
pub(crate) fn files() -> std::io::Result<Vec<(String, Vec<u8>)>> {
    let runtime = crate::emit::runtime_dir_files("spacepress-plugin")?;
    let vars = [
        ("spVersion", env!("CARGO_PKG_VERSION").to_string()),
        ("wpVersion", platform::WORDPRESS.to_string()),
        ("phpVersion", platform::PHP.to_string()),
        ("pluginHash", hash_of(runtime.clone())),
    ];
    let mut files: Vec<(String, Vec<u8>)> = runtime
        .into_iter()
        .map(|(rest, bytes)| {
            let bytes = if matches!(rest.as_str(), "spacepress.php" | "readme.txt") {
                substitute(&String::from_utf8_lossy(&bytes), &vars).into_bytes()
            } else {
                bytes
            };
            (format!("{SLUG}/{rest}"), bytes)
        })
        .collect();
    files.push((
        format!("{SLUG}/requirements.json"),
        super::pretty_json(&platform::requirements()).into_bytes(),
    ));
    files.push((
        format!("{SLUG}/LICENSE"),
        crate::emit::require_runtime_file("SpacePress/LICENSE")?,
    ));
    files.sort();
    Ok(files)
}

/// The plugin as the ZIP wp-admin's Upload Plugin takes.
pub(crate) fn archive() -> std::io::Result<Vec<u8>> {
    let files = files()?;
    zip(files.iter().map(|(p, b)| (p.as_str(), b.as_slice())), true)
}

/// Now, as a ZIP timestamp (UTC). The plugin's files are replaced in place on a site, and PHP's
/// opcode cache keeps a file whose modification time did not change, so they can't all carry the
/// format's default of 1980-01-01.
fn now() -> Option<zip::DateTime> {
    let seconds = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .ok()?
        .as_secs();
    let (year, month, day, hour, minute, second) = crate::num::civil_from_epoch(seconds);
    zip::DateTime::from_date_and_time(
        u16::try_from(year).ok()?,
        month as u8,
        day as u8,
        hour as u8,
        minute as u8,
        second as u8,
    )
    .ok()
}

/// A ZIP of `files` (paths with `/`). `stamped` gives every entry the current time; without it they
/// carry the format's fixed default, so the same files make the same archive.
pub(crate) fn zip<'a>(files: impl IntoIterator<Item = (&'a str, &'a [u8])>, stamped: bool) -> std::io::Result<Vec<u8>> {
    let mut writer = zip::ZipWriter::new(std::io::Cursor::new(Vec::new()));
    let mut options = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);
    if let Some(now) = stamped.then(now).flatten() {
        options = options.last_modified_time(now);
    }
    for (path, bytes) in files {
        writer.start_file(path, options).map_err(std::io::Error::other)?;
        writer.write_all(bytes)?;
    }
    Ok(writer.finish().map_err(std::io::Error::other)?.into_inner())
}

pub(crate) fn cli(args: &[String]) -> ExitCode {
    let out = match args {
        [] => PathBuf::from("spacepress.zip"),
        [flag, path] if flag == "--out" => PathBuf::from(path),
        _ => {
            eprintln!("{USAGE}");
            return ExitCode::from(2);
        }
    };
    match write(&out) {
        Ok(()) => {
            println!(
                "wrote {} (SpacePress {})\nIn wp-admin: Plugins, Add Plugin, Upload Plugin, choose this file, then activate SpacePress.\nThen, in your project: spacepress login <site-url> and spacepress push",
                out.display(),
                env!("CARGO_PKG_VERSION")
            );
            ExitCode::SUCCESS
        }
        Err(e) => {
            eprintln!("{}: {e}", out.display());
            ExitCode::from(1)
        }
    }
}

fn write(out: &Path) -> std::io::Result<()> {
    crate::sync::write_atomic(out, &archive()?).map_err(std::io::Error::other)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Read as _;

    fn entries(bytes: Vec<u8>) -> Vec<(String, Vec<u8>)> {
        let mut archive = zip::ZipArchive::new(std::io::Cursor::new(bytes)).unwrap();
        (0..archive.len())
            .map(|i| {
                let mut entry = archive.by_index(i).unwrap();
                let mut bytes = Vec::new();
                entry.read_to_end(&mut bytes).unwrap();
                let name = entry.name().unwrap().into_owned();
                (name, bytes)
            })
            .collect()
    }

    #[test]
    fn the_plugin_archive_is_one_directory_with_every_placeholder_filled() {
        let entries = entries(archive().unwrap());
        assert!(entries.iter().any(|(name, _)| name == "spacepress/spacepress.php"));
        for (name, bytes) in &entries {
            assert!(
                name.starts_with("spacepress/"),
                "{name} is outside the plugin's directory"
            );
            assert!(
                !String::from_utf8_lossy(bytes).contains("{{"),
                "{name} still has a placeholder"
            );
        }
    }

    #[test]
    fn the_plugin_pins_what_the_platform_fixture_pins() {
        let entries = entries(archive().unwrap());
        let (_, bytes) = entries
            .iter()
            .find(|(name, _)| name == "spacepress/requirements.json")
            .unwrap();
        let shipped: serde_json::Value = serde_json::from_slice(bytes).unwrap();
        let fixture: serde_json::Value =
            serde_json::from_str(include_str!("../../tests/fixtures/platform.json")).unwrap();
        assert_eq!(shipped, fixture);
    }

    #[test]
    fn the_plugin_hash_is_the_same_for_the_same_files() {
        assert_eq!(hash().unwrap(), hash().unwrap());
        assert_eq!(hash().unwrap().len(), 64);
    }

    #[test]
    fn stamped_entries_carry_the_current_date_and_unstamped_ones_do_not() {
        let year = |bytes: Vec<u8>| {
            let mut archive = zip::ZipArchive::new(std::io::Cursor::new(bytes)).unwrap();
            archive.by_index(0).unwrap().last_modified().map(|t| t.year())
        };
        let this_year = crate::num::civil_from_epoch(
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_secs(),
        )
        .0;
        assert_eq!(
            year(zip([("a.txt", b"a".as_slice())], true).unwrap()).map(i64::from),
            Some(this_year)
        );
        assert_ne!(
            year(zip([("a.txt", b"a".as_slice())], false).unwrap()).map(i64::from),
            Some(this_year)
        );
        // The same files make the same unstamped archive: a tree's upload can be resumed by checksum.
        assert_eq!(
            zip([("a.txt", b"a".as_slice())], false).unwrap(),
            zip([("a.txt", b"a".as_slice())], false).unwrap()
        );
    }
}
