//! The project's compile-time file boundary: one canonical root, and reads that stay below it.
//!
//! Import resolution fences each import on its canonical target (`loader::fence`), and an installed
//! package may legitimately live above the project (a workspace's hoisted `node_modules`). Everything
//! else the build finds or reads by walking the project (route and module discovery, `page.md`
//! bodies, `public/`, the migration ledger, the locks) goes through a [`ProjectRoot`]: the target's
//! canonical path must be the root or below it, so a symlink that leads out of the project is refused
//! by name instead of shipping or compiling a file from elsewhere on the machine. A symlink that stays
//! inside the project is followed.

use crate::loader::Fs;
use std::{
    collections::HashSet,
    io,
    path::{Path, PathBuf},
};

/// A project directory, canonicalized once.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ProjectRoot {
    /// The directory as the build names it. A file SpacePress generates and never puts on disk
    /// (`markdown_site::Overlay`) resolves to itself below it; a fully resolved path on disk can only
    /// start with it when it is the real directory.
    given: PathBuf,
    real: PathBuf,
}

impl ProjectRoot {
    /// The project at `root`, canonicalized through `fs`.
    pub fn new(fs: &dyn Fs, root: &Path) -> io::Result<Self> {
        let real = fs
            .canonicalize(root)
            .map_err(|e| io::Error::new(e.kind(), format!("{}: {e}", root.display())))?;
        Ok(Self {
            given: root.to_path_buf(),
            real,
        })
    }

    /// A root `fs` can't resolve as a directory (a captured source bundle lists files, not folders):
    /// the caller's path, already canonical in `fs`'s terms, is the boundary.
    pub(crate) fn resolved(root: PathBuf) -> Self {
        Self {
            given: root.clone(),
            real: root,
        }
    }

    /// The canonical project directory.
    pub fn real(&self) -> &Path {
        &self.real
    }

    /// `path` resolved through every symlink on the way, or an error naming it when that leaves the
    /// project.
    pub fn contain(&self, fs: &dyn Fs, path: &Path) -> io::Result<PathBuf> {
        let real = fs
            .canonicalize(path)
            .map_err(|e| io::Error::new(e.kind(), format!("{}: {e}", path.display())))?;
        if real.starts_with(&self.real) || real.starts_with(&self.given) {
            Ok(real)
        } else {
            Err(io::Error::new(
                io::ErrorKind::PermissionDenied,
                format!(
                    "{} resolves to {}, outside the project {}",
                    path.display(),
                    real.display(),
                    self.real.display()
                ),
            ))
        }
    }

    pub fn read(&self, fs: &dyn Fs, path: &Path) -> io::Result<Vec<u8>> {
        fs.read(&self.contain(fs, path)?)
    }

    pub fn read_to_string(&self, fs: &dyn Fs, path: &Path) -> io::Result<String> {
        fs.read_to_string(&self.contain(fs, path)?)
    }

    /// The entries of the directory at `dir`, named below `dir` as given (not its canonical path).
    pub fn read_dir(&self, fs: &dyn Fs, dir: &Path) -> io::Result<Vec<PathBuf>> {
        self.contain(fs, dir)?;
        fs.read_dir(dir)
    }

    /// Every file below `dir`, as (`/`-separated path below `dir`, path), sorted by that name.
    /// Symlinks inside the project are followed; each real directory is listed once, so a link
    /// cycle ends.
    pub fn files(&self, fs: &dyn Fs, dir: &Path) -> io::Result<Vec<(String, PathBuf)>> {
        let mut out = Vec::new();
        let mut seen = HashSet::new();
        let mut pending = vec![dir.to_path_buf()];
        while let Some(at) = pending.pop() {
            if !seen.insert(self.contain(fs, &at)?) {
                continue;
            }
            for path in fs.read_dir(&at)? {
                if fs.is_dir(&path) {
                    pending.push(path);
                } else {
                    self.contain(fs, &path)?;
                    let rel = path
                        .strip_prefix(dir)
                        .expect("below dir")
                        .to_string_lossy()
                        .replace('\\', "/");
                    out.push((rel, path));
                }
            }
        }
        out.sort();
        Ok(out)
    }
}

#[cfg(all(test, unix, feature = "cli"))]
mod tests {
    use super::*;
    use crate::loader::Disk;
    use std::os::unix::fs::symlink;

    fn layout() -> (tempfile::TempDir, PathBuf, PathBuf) {
        let tmp = tempfile::tempdir().unwrap();
        let project = tmp.path().join("app");
        let outside = tmp.path().join("outside");
        std::fs::create_dir_all(project.join("public")).unwrap();
        std::fs::create_dir_all(&outside).unwrap();
        std::fs::write(outside.join("secret.txt"), "private").unwrap();
        (tmp, project, outside)
    }

    #[test]
    fn a_symlink_out_of_the_project_is_refused_by_name() {
        let (_tmp, project, outside) = layout();
        symlink(outside.join("secret.txt"), project.join("public/linked.txt")).unwrap();
        let root = ProjectRoot::new(&Disk, &project).unwrap();
        let error = root.read(&Disk, &project.join("public/linked.txt")).unwrap_err();
        assert_eq!(error.kind(), io::ErrorKind::PermissionDenied);
        assert!(error.to_string().contains("linked.txt"), "{error}");
        assert!(error.to_string().contains("outside the project"), "{error}");
    }

    #[test]
    fn a_symlinked_parent_folder_out_of_the_project_is_refused() {
        let (_tmp, project, outside) = layout();
        symlink(&outside, project.join("public/shared")).unwrap();
        let root = ProjectRoot::new(&Disk, &project).unwrap();
        assert!(root.read(&Disk, &project.join("public/shared/secret.txt")).is_err());
        assert!(root.read_dir(&Disk, &project.join("public/shared")).is_err());
        assert!(root.files(&Disk, &project.join("public")).is_err());
    }

    #[test]
    fn symlinks_inside_the_project_are_followed_and_cycles_end() {
        let (_tmp, project, _outside) = layout();
        std::fs::create_dir_all(project.join("assets/img")).unwrap();
        std::fs::write(project.join("assets/img/a.png"), "png").unwrap();
        symlink(project.join("assets/img"), project.join("public/img")).unwrap();
        symlink(project.join("public"), project.join("public/loop")).unwrap();
        let root = ProjectRoot::new(&Disk, &project).unwrap();
        let files = root.files(&Disk, &project.join("public")).unwrap();
        let names: Vec<&str> = files.iter().map(|(rel, _)| rel.as_str()).collect();
        assert_eq!(names, ["img/a.png"]);
        assert_eq!(root.read(&Disk, &files[0].1).unwrap(), b"png");
    }

    #[test]
    fn a_project_reached_through_a_symlink_is_its_real_directory() {
        let (tmp, project, _outside) = layout();
        std::fs::write(project.join("public/a.txt"), "a").unwrap();
        let alias = tmp.path().join("alias");
        symlink(&project, &alias).unwrap();
        let root = ProjectRoot::new(&Disk, &alias).unwrap();
        assert_eq!(root.real(), project.canonicalize().unwrap());
        assert_eq!(root.read(&Disk, &alias.join("public/a.txt")).unwrap(), b"a");
    }
}
