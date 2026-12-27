use crate::config::{Entry, Failure, Report, fail, io};
use spacepress::{diag, loader, pipeline, wasm};
use std::collections::BTreeMap;
use std::fs;
use std::io::{self, Write};
use std::process::ExitCode;

/// The `spacepress.config.ts` of a candidate whose app lives under `sp/` alone.
pub const EMPTY_CONFIG: &str = "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n";

use std::path::{Path, PathBuf};
use std::rc::Rc;

pub fn check(files: &BTreeMap<PathBuf, String>) -> Result<pipeline::Built, Failure> {
    let root = Path::new("/candidate");
    let memory = wasm::Memory::new(
        files
            .iter()
            .map(|(path, text)| (root.join(path), text.clone()))
            .collect(),
    );
    let diagnostic = |d: diag::Diag| fail("", diag::render(&d, root)).spanned(d.span, root);
    let program = loader::load_from(Rc::new(memory), &root.join("spacepress.config.ts"))
        .map_err(|mut errors| diagnostic(errors.remove(0)))?;
    pipeline::build(root, &program, || Ok(pipeline::Previous::none()))
        .map_err(|mut errors| diagnostic(errors.remove(0)))
}

/// Converts into a new directory, or only checks that it would, and prints the report.
pub(crate) fn convert(
    source: &str,
    out: &Path,
    dry_run: bool,
    candidate: impl FnOnce(&mut Vec<Entry>) -> Result<BTreeMap<String, Vec<u8>>, Failure>,
) -> ExitCode {
    let mut report = Report::new(source);
    match unused_output(out)
        .and_then(|()| candidate(&mut report.entries))
        .and_then(|files| if dry_run { Ok(()) } else { write(out, &files) })
    {
        Ok(()) => report.status = if dry_run { "dry-run" } else { "written" },
        Err(error) => report.errors.push(error),
    }
    report.emit()
}

pub fn unused_output(out: &Path) -> Result<(), Failure> {
    match std::fs::symlink_metadata(out) {
        Ok(_) => Err(fail("", "output already exists; choose a new directory")),
        Err(error) if error.kind() == io::ErrorKind::NotFound => Ok(()),
        Err(error) => Err(io(error)),
    }
}

pub fn write(out: &Path, files: &BTreeMap<String, impl AsRef<[u8]>>) -> Result<(), Failure> {
    if let Some(parent) = out.parent().filter(|p| !p.as_os_str().is_empty()) {
        std::fs::create_dir_all(parent).map_err(io)?;
    }
    std::fs::create_dir(out).map_err(io)?;
    let result = (|| {
        for (path, bytes) in files {
            let target = out.join(path);
            std::fs::create_dir_all(target.parent().expect("file parent")).map_err(io)?;
            let mut file = std::fs::OpenOptions::new()
                .write(true)
                .create_new(true)
                .open(target)
                .map_err(io)?;
            file.write_all(bytes.as_ref()).map_err(io)?;
        }
        Ok(())
    })();
    if result.is_err() {
        let _ = std::fs::remove_dir_all(out);
    }
    result
}

pub(crate) fn files_under(root: &Path, relative: &Path) -> Result<Vec<PathBuf>, Failure> {
    crate::zero::unlinked(&loader::Disk, root, relative)?;
    let path = root.join(relative);
    let at = relative.to_string_lossy();
    let report = |e: std::io::Error| fail(&format!("/{at}"), e.to_string());
    let kind = match path.symlink_metadata() {
        Ok(meta) => meta.file_type(),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Vec::new()),
        Err(e) => return Err(report(e)),
    };
    if kind.is_file() {
        return Ok(vec![relative.to_owned()]);
    }
    if !kind.is_dir() {
        return Err(fail(&format!("/{at}"), "copy requires a regular file or directory"));
    }
    let children = fs::read_dir(&path)
        .map_err(report)?
        .map(|entry| entry.map(|entry| relative.join(entry.file_name())).map_err(report))
        .collect::<Result<Vec<_>, _>>()?;
    let mut files = Vec::new();
    for child in children {
        files.extend(files_under(root, &child)?);
    }
    files.sort();
    Ok(files)
}
