//! One `spacepress sync` run (design §5.4): for every synced collection, references first, read the files,
//! the site and the bases, plan each uid, apply, and record the new bases.

use crate::sync::base::Bases;
use crate::sync::client::{Client, Problem};
use crate::sync::conflict::{self, Side};
use crate::sync::files::{self as layout, Shape, json_record, md_record, md_record_plain, tree_path, tree_place};
use crate::sync::plan::{self, Action, Item, Remote};
use crate::sync::uid::{for_file, valid as valid_uid};
use crate::sync::{Deferred, Report, write_atomic, yaml_out};
use indexmap::IndexMap;
use serde_json::{Map, Value, json};
use std::path::{Path, PathBuf};

pub struct Options {
    pub only: Option<Vec<String>>,
    /// Plan only: write nothing to either side.
    pub check: bool,
    /// Only record a base where the file and the site already hold the same record; change no file
    /// and nothing on the site. `spacepress dev` runs this once its site is up, so the records it
    /// seeded from the files start out agreed on, and a first edit syncs instead of conflicting.
    pub adopt: bool,
}

struct Collection {
    name: String,
    dir: PathBuf,
    format: String,
    slug: Option<String>,
    content: bool,
    commerce: bool,
    fields: Vec<String>,
    references: Vec<String>,
    nested: bool,
    shape: Shape,
    tree: std::cell::RefCell<IndexMap<String, (String, Option<String>)>>,
}

fn collections(schema: &Value, project: &Path, only: &Option<Vec<String>>) -> Result<Vec<Collection>, String> {
    let all = schema["kinds"].as_object().ok_or(
        "the site's schema (GET /wp-json/spacepress/v1) has no kinds; deploy this SpacePress version to the site",
    )?;
    let mut synced: IndexMap<String, Collection> = IndexMap::new();
    for (name, spec) in all {
        let Some(sync) = spec["sync"].as_object() else { continue };
        if only.as_ref().is_some_and(|o| !o.contains(name)) {
            continue;
        }
        let content = spec["content"].as_str();
        if sync["format"] == "json" && content.is_some_and(|c| c != "body") && spec["columns"].get("body").is_some() {
            return Err(format!(
                "{name}: syncs as JSON with a content column, so it can't also have a column named body; rename that column"
            ));
        }
        let pk = spec["primaryKey"].as_str().unwrap_or("id");
        let columns = spec["columns"].as_object().cloned().unwrap_or_default();
        let fields = columns
            .iter()
            .filter(|(c, def)| {
                *c != pk
                    && Some(c.as_str()) != content
                    && *c != "uid"
                    && def.get("onUpdate").is_none()
                    && def["hidden"] != true
                    && def["readOnly"] != true
                    && (def["derived"] != true || (*c == "translations" && spec["localized"] == true))
            })
            .map(|(c, _)| c.clone())
            .collect();
        let references = columns
            .values()
            .filter_map(|def| def["references"]["collection"].as_str().map(String::from))
            .filter(|target| target != name)
            .collect();
        synced.insert(
            name.clone(),
            Collection {
                name: name.clone(),
                dir: project.join(sync["dir"].as_str().unwrap_or(name)),
                format: sync["format"].as_str().unwrap_or("md").into(),
                slug: spec["slug"].as_str().map(String::from),
                content: content.is_some(),
                commerce: spec["commerce"].is_string(),
                fields,
                references,
                nested: sync.get("nested").is_some_and(|n| n == true),
                shape: layout::shape(&Value::Object(sync.clone())),
                tree: Default::default(),
            },
        );
    }
    if let Some(unknown) = only.iter().flatten().find(|o| !synced.contains_key(*o)) {
        return Err(format!("--only {unknown}: no such synced collection"));
    }
    let mut ordered: Vec<Collection> = Vec::new();
    let mut pending: Vec<String> = synced.keys().cloned().collect();
    while !pending.is_empty() {
        let ready = pending
            .iter()
            .position(|n| synced[n].references.iter().all(|r| !pending.contains(r) || r == n))
            .unwrap_or(0);
        let name = pending.remove(ready);
        ordered.push(synced.shift_remove(&name).expect("pending"));
    }
    Ok(ordered)
}

struct File {
    path: PathBuf,
    item: Item,
    bytes: String,
    companions: Vec<(PathBuf, String)>,
}

impl File {
    fn unchanged(&self) -> bool {
        unchanged(&self.path, Some(&self.bytes)) && self.companions.iter().all(|(p, d)| unchanged(p, Some(d)))
    }

    fn remove(&self, dir: &Path, report: &mut Report) -> Result<(), String> {
        let files = std::iter::once((&self.path, &self.bytes)).chain(self.companions.iter().map(|(p, d)| (p, d)));
        for (path, digest) in files {
            if !unchanged(path, Some(digest)) {
                return Err(format!(
                    "{} changed before it could be removed; run spacepress sync again",
                    report.rel(path)
                ));
            }
            std::fs::remove_file(path).map_err(|e| format!("{}: {e}", report.rel(path)))?;
            report.written(path);
            remove_empty_parents(path, dir);
        }
        Ok(())
    }
}

fn bytes_digest(bytes: &[u8]) -> String {
    use sha2::{Digest, Sha256};
    crate::hex(Sha256::digest(bytes))
}

fn check_sync_path(project: &Path, path: &Path) -> std::io::Result<()> {
    use std::io::{Error, ErrorKind};
    let mut at = project.to_path_buf();
    for component in path.strip_prefix(project).map_err(Error::other)?.components() {
        match component {
            std::path::Component::Normal(name) => at.push(name),
            std::path::Component::CurDir => continue,
            _ => return Err(Error::other("sync paths must stay inside the project")),
        }
        match std::fs::symlink_metadata(&at) {
            Ok(meta) if meta.is_symlink() => return Err(Error::other(format!("{} is a symbolic link", at.display()))),
            Ok(_) => {}
            Err(e) if e.kind() == ErrorKind::NotFound => {}
            Err(e) => return Err(e),
        }
    }
    Ok(())
}

fn unchanged(path: &Path, read: Option<&str>) -> bool {
    match (std::fs::read(path), read) {
        (Ok(now), Some(read)) => bytes_digest(&now) == read,
        (Err(e), None) => e.kind() == std::io::ErrorKind::NotFound,
        _ => false,
    }
}

fn without_body(item: &Item) -> Item {
    let mut record = item.record.clone();
    if let Some(r) = record.as_object_mut() {
        r.shift_remove("body");
    }
    Item::new(record)
}

fn read_files(c: &Collection, report: &mut Report, check: bool) -> (IndexMap<String, File>, bool) {
    match &c.shape {
        Shape::File(name) => return read_single(c, name, report),
        Shape::Bundle(entry) => return read_bundles(c, entry, report),
        Shape::Flat | Shape::Tree => {}
    }
    let mut out = IndexMap::new();
    let mut clean = true;
    let entries = match std::fs::read_dir(&c.dir) {
        Ok(entries) => entries,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return (out, true),
        Err(e) => {
            report.fail(format!("{}: {e}", report.rel(&c.dir)));
            return (out, false);
        }
    };
    let mut paths: Vec<PathBuf> = Vec::new();
    let mut pending = vec![entries];
    while let Some(entries) = pending.pop() {
        for entry in entries {
            match entry {
                Ok(entry) if c.nested && entry.file_type().is_ok_and(|t| t.is_dir()) => {
                    match std::fs::read_dir(entry.path()) {
                        Ok(more) => pending.push(more),
                        Err(e) => {
                            report.fail(format!("{}: {e}", report.rel(&entry.path())));
                            clean = false;
                        }
                    }
                }
                Ok(entry) => paths.push(entry.path()),
                Err(e) => {
                    report.fail(format!("{}: {e}", report.rel(&c.dir)));
                    clean = false;
                }
            }
        }
    }
    paths.retain(|p| p.extension().and_then(|e| e.to_str()) == Some(c.format.as_str()));
    paths.sort();
    let mut parents: Vec<(String, Option<String>)> = Vec::new();
    let mut by_path: IndexMap<String, String> = IndexMap::new();
    for path in paths {
        let rel = report.rel(&path);
        let raw = match std::fs::read(&path) {
            Ok(b) => b,
            Err(e) => {
                report.fail(format!("{rel}: {e}"));
                clean = false;
                continue;
            }
        };
        let Ok(text) = String::from_utf8(raw.clone()) else {
            report.fail(format!("{rel}: not UTF-8 text"));
            clean = false;
            continue;
        };
        let mut bytes = bytes_digest(&raw);
        let parsed = if c.format == "json" {
            json_record(&text, c.content)
        } else {
            md_record(&text)
        };
        let (mut front, body) = match parsed {
            Ok(p) => p,
            Err((line, message)) => {
                report.fail(format!("{rel}:{line}: {message}"));
                clean = false;
                continue;
            }
        };
        let below = path
            .strip_prefix(&c.dir)
            .unwrap_or(&path)
            .to_string_lossy()
            .replace('\\', "/");
        let place = if c.nested {
            match tree_place(&below, &c.format) {
                Ok((slug, parent)) => {
                    let slug_col = c.slug.clone().unwrap_or_else(|| "slug".into());
                    if let Some(key) = [slug_col.as_str(), "parent"]
                        .into_iter()
                        .find(|k| front.contains_key(*k))
                    {
                        report.fail(format!(
                            "{rel}: `{key}` comes from where the file is; remove it from the front matter"
                        ));
                        clean = false;
                        continue;
                    }
                    front.insert(slug_col, Value::String(slug));
                    Some(parent)
                }
                Err(message) => {
                    report.fail(format!("{rel}: {message}"));
                    clean = false;
                    continue;
                }
            }
        } else {
            None
        };
        let uid = match front.shift_remove("uid") {
            Some(Value::String(u)) if valid_uid(&u) => u,
            None if !check => {
                let uid = if c.nested {
                    crate::sync::uid::for_tree_file(
                        &c.name,
                        front[c.slug.as_deref().unwrap_or("slug")].as_str().unwrap_or_default(),
                    )
                } else {
                    for_file(&c.name, &path.file_name().unwrap_or_default().to_string_lossy())
                };
                let mut written = front.clone();
                if c.nested {
                    written.shift_remove(c.slug.as_deref().unwrap_or("slug"));
                }
                let text = render(c, &uid, &written, body.as_deref());
                if !unchanged(&path, Some(&bytes)) {
                    report.fail(format!(
                        "{rel}: changed while spacepress sync ran; left as it is, run spacepress sync again"
                    ));
                    clean = false;
                    continue;
                }
                if let Err(e) = write_atomic(&path, text.as_bytes()) {
                    report.fail(format!("{rel}: {e}"));
                    clean = false;
                    continue;
                }
                report.written(&path);
                bytes = bytes_digest(text.as_bytes());
                uid
            }
            None => {
                report.pending(format!(
                    "{rel}: new file; spacepress sync will give it a uid and push it"
                ));
                continue;
            }
            Some(_) => {
                report.fail(format!(
                    "{rel}: uid must be zr_ followed by 20 lowercase hex characters"
                ));
                clean = false;
                continue;
            }
        };
        if let Some(other) = out.get(&uid) {
            let other: &File = other;
            report.fail(format!("{rel}: uid {uid} is also in {}", report.rel(&other.path)));
            clean = false;
            continue;
        }
        if let Some(parent) = place {
            parents.push((uid.clone(), parent));
            by_path.insert(below.clone(), uid.clone());
        }
        let record = json!({"uid": uid, "fields": front, "body": body});
        out.insert(
            uid,
            File {
                path,
                item: Item::new(record),
                bytes,
                companions: Vec::new(),
            },
        );
    }
    for (uid, parent) in parents {
        let value = match parent {
            None => Value::Null,
            Some(p) => match by_path.get(&p) {
                Some(parent_uid) => Value::String(parent_uid.clone()),
                None => {
                    let rel = out.get(&uid).map(|f: &File| report.rel(&f.path)).unwrap_or_default();
                    report.fail(format!("{rel}: its folder has no {p}, the page the folder stands for"));
                    clean = false;
                    out.shift_remove(&uid);
                    continue;
                }
            },
        };
        if let Some(f) = out.get_mut(&uid) {
            f.item.record["fields"]["parent"] = value;
            f.item = Item::new(f.item.record.clone());
        }
    }
    (out, clean)
}

fn render(c: &Collection, uid: &str, fields: &Map<String, Value>, body: Option<&str>) -> String {
    let mut ordered = Map::new();
    let derived = derived_uid(c, fields);
    let fields = &{
        let mut f = fields.clone();
        if matches!(c.shape, Shape::Bundle(_)) {
            f.shift_remove(c.slug.as_deref().unwrap_or("slug"));
            f.shift_remove(layout::BUNDLE_FILES);
        }
        f
    };
    let fields = &{
        let mut f = fields.clone();
        if c.nested {
            f.shift_remove(c.slug.as_deref().unwrap_or("slug"));
            f.shift_remove("parent");
        }
        f
    };
    for name in &c.fields {
        if let Some(v) = fields.get(name) {
            ordered.insert(name.clone(), v.clone());
        }
    }
    for (k, v) in fields {
        if !ordered.contains_key(k) {
            ordered.insert(k.clone(), v.clone());
        }
    }
    if c.format == "json" {
        let mut out = Map::new();
        out.insert("uid".into(), Value::String(uid.into()));
        out.extend(ordered);
        if c.content {
            out.insert("body".into(), body.map_or(Value::Null, |b| Value::String(b.into())));
        }
        serde_json::to_string_pretty(&Value::Object(out)).expect("serializable") + "\n"
    } else if let Some(derived) = derived {
        layout::md_plain(uid, &derived, &ordered, body)
    } else {
        yaml_out::markdown(uid, &ordered, body)
    }
}

fn derived_uid(c: &Collection, fields: &Map<String, Value>) -> Option<String> {
    match &c.shape {
        Shape::File(name) => Some(for_file(&c.name, name)),
        Shape::Bundle(_) => {
            let slug = fields
                .get(c.slug.as_deref().unwrap_or("slug"))
                .and_then(Value::as_str)?;
            Some(crate::sync::uid::for_tree_file(&c.name, slug))
        }
        Shape::Flat | Shape::Tree => None,
    }
}

fn place_record(
    c: &Collection,
    path: &Path,
    fields_in: Map<String, Value>,
    body: Option<String>,
    report: &mut Report,
) -> Result<(String, Value), String> {
    let rel = report.rel(path);
    let mut front = fields_in;
    let uid = match front.shift_remove("uid") {
        Some(Value::String(u)) if valid_uid(&u) => Some(u),
        None => None,
        Some(_) => {
            return Err(format!(
                "{rel}: uid must be zr_ followed by 20 lowercase hex characters"
            ));
        }
    };
    let derived = derived_uid(c, &front).ok_or(format!("{rel}: no slug to name it by"))?;
    let uid = uid.unwrap_or(derived);
    Ok((uid.clone(), json!({"uid": uid, "fields": front, "body": body})))
}

fn read_single(c: &Collection, name: &str, report: &mut Report) -> (IndexMap<String, File>, bool) {
    let mut out = IndexMap::new();
    let path = c.dir.join(name);
    let rel = report.rel(&path);
    let raw = match check_sync_path(report.project(), &path).and_then(|()| std::fs::read(&path)) {
        Ok(b) => b,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return (out, true),
        Err(e) => {
            report.fail(format!("{rel}: {e}"));
            return (out, false);
        }
    };
    let Ok(text) = String::from_utf8(raw.clone()) else {
        report.fail(format!("{rel}: not UTF-8 text"));
        return (out, false);
    };
    let parsed = if c.format == "json" {
        json_record(&text, c.content)
    } else {
        md_record_plain(&text)
    };
    let (front, body) = match parsed {
        Ok(p) => p,
        Err((line, message)) => {
            report.fail(format!("{rel}:{line}: {message}"));
            return (out, false);
        }
    };
    match place_record(c, &path, front, body, report) {
        Ok((uid, record)) => {
            out.insert(
                uid,
                File {
                    path,
                    item: Item::new(record),
                    bytes: bytes_digest(&raw),
                    companions: Vec::new(),
                },
            );
            (out, true)
        }
        Err(message) => {
            report.fail(message);
            (out, false)
        }
    }
}

fn companions(dir: &Path, entry: &str) -> Result<Vec<(String, PathBuf)>, String> {
    let mut out = Vec::new();
    let mut pending = vec![dir.to_path_buf()];
    while let Some(at) = pending.pop() {
        let entries = std::fs::read_dir(&at).map_err(|e| format!("{}: {e}", at.display()))?;
        for item in entries {
            let item = item.map_err(|e| format!("{}: {e}", at.display()))?;
            let path = item.path();
            let below = path.strip_prefix(dir).unwrap_or(&path);
            let kind = item.file_type().map_err(|e| format!("{}: {e}", path.display()))?;
            let hidden = below
                .components()
                .any(|part| part.as_os_str().to_string_lossy().starts_with('.'));
            if hidden || kind.is_symlink() {
                continue;
            }
            let rel = manifest_key(below).map_err(|why| format!("{}: {why}", path.display()))?;
            if kind.is_dir() {
                pending.push(path);
            } else if rel != entry {
                out.push((rel, path));
            }
        }
    }
    out.sort();
    Ok(out)
}

fn manifest_key(below: &Path) -> Result<String, String> {
    let mut parts = Vec::new();
    for part in below.components() {
        match part {
            std::path::Component::Normal(name) => match name.to_str() {
                Some(name) if !name.contains('\\') => parts.push(name),
                _ => return Err("a companion file's path is UTF-8 without `\\`; rename it".into()),
            },
            _ => return Err("a companion path stays inside its folder".into()),
        }
    }
    Ok(parts.join("/"))
}

fn read_bundles(c: &Collection, entry: &str, report: &mut Report) -> (IndexMap<String, File>, bool) {
    let mut out = IndexMap::new();
    let mut clean = true;
    let folders = match check_sync_path(report.project(), &c.dir).and_then(|()| std::fs::read_dir(&c.dir)) {
        Ok(entries) => entries,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return (out, true),
        Err(e) => {
            report.fail(format!("{}: {e}", report.rel(&c.dir)));
            return (out, false);
        }
    };
    let slug_col = c.slug.clone().unwrap_or_else(|| "slug".into());
    let mut dirs: Vec<PathBuf> = Vec::new();
    for item in folders {
        match item {
            Ok(item) if item.file_type().is_ok_and(|t| t.is_dir()) => dirs.push(item.path()),
            Ok(_) => {}
            Err(e) => {
                report.fail(format!("{}: {e}", report.rel(&c.dir)));
                clean = false;
            }
        }
    }
    dirs.sort();
    for dir in dirs {
        let slug = dir.file_name().unwrap_or_default().to_string_lossy().into_owned();
        if slug.starts_with('.') {
            continue;
        }
        let path = dir.join(entry);
        let rel = report.rel(&path);
        let raw = match check_sync_path(report.project(), &path).and_then(|()| std::fs::read(&path)) {
            Ok(b) => b,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => continue,
            Err(e) => {
                report.fail(format!("{rel}: {e}"));
                clean = false;
                continue;
            }
        };
        if !layout::valid_slug(&slug) {
            report.fail(format!(
                "{}: `{slug}` isn't a slug: name folders with lowercase letters, digits and single hyphens",
                report.rel(&dir)
            ));
            clean = false;
            continue;
        }
        let Ok(text) = String::from_utf8(raw.clone()) else {
            report.fail(format!("{rel}: not UTF-8 text"));
            clean = false;
            continue;
        };
        let (mut front, body) = match md_record_plain(&text) {
            Ok(p) => p,
            Err((line, message)) => {
                report.fail(format!("{rel}:{line}: {message}"));
                clean = false;
                continue;
            }
        };
        if let Some(key) = [slug_col.as_str(), layout::BUNDLE_FILES]
            .into_iter()
            .find(|k| front.contains_key(*k))
        {
            report.fail(format!(
                "{rel}: `{key}` comes from the folder; remove it from the front matter"
            ));
            clean = false;
            continue;
        }
        let mut read = Vec::new();
        let mut entries = Vec::new();
        let listed = match companions(&dir, entry) {
            Ok(l) => l,
            Err(e) => {
                report.fail(e);
                clean = false;
                continue;
            }
        };
        let mut unreadable = false;
        for (rel_file, file) in listed {
            match std::fs::read(&file) {
                Ok(bytes) => {
                    read.push((file, bytes_digest(&bytes)));
                    entries.push((rel_file, bytes));
                }
                Err(e) => {
                    report.fail(format!("{}: {e}", report.rel(&file)));
                    unreadable = true;
                }
            }
        }
        if unreadable {
            clean = false;
            continue;
        }
        let manifest = match layout::manifest(&entries) {
            Ok(m) => m,
            Err(why) => {
                report.fail(format!("{}/{why}", report.rel(&dir)));
                clean = false;
                continue;
            }
        };
        front.insert(slug_col.clone(), Value::String(slug.clone()));
        front.insert(layout::BUNDLE_FILES.into(), manifest);
        match place_record(c, &path, front, body, report) {
            Ok((uid, record)) => {
                if let Some(other) = out.get(&uid) {
                    let other: &File = other;
                    report.fail(format!("{rel}: uid {uid} is also in {}", report.rel(&other.path)));
                    clean = false;
                    continue;
                }
                out.insert(
                    uid,
                    File {
                        path,
                        item: Item::new(record),
                        bytes: bytes_digest(&raw),
                        companions: read,
                    },
                );
            }
            Err(message) => {
                report.fail(message);
                clean = false;
            }
        }
    }
    (out, clean)
}

fn file_name(c: &Collection, record: &Value, current: Option<&Path>) -> String {
    match &c.shape {
        Shape::Tree => return tree_file(c, record, current),
        Shape::File(name) => return name.clone(),
        Shape::Bundle(entry) => {
            let slug = c
                .slug
                .as_ref()
                .and_then(|s| record["fields"][s].as_str())
                .filter(|s| layout::valid_slug(s))
                .unwrap_or(record["uid"].as_str().unwrap_or("record"));
            return format!("{slug}/{entry}");
        }
        Shape::Flat => {}
    }
    let slug = c.slug.as_ref().and_then(|s| record["fields"][s].as_str()).filter(|s| {
        !s.is_empty() && !s.starts_with('.') && s.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
    });
    format!(
        "{}.{}",
        slug.unwrap_or(record["uid"].as_str().unwrap_or("record")),
        c.format
    )
}

fn note_tree(c: &Collection, record: &Value) {
    if !c.nested {
        return;
    }
    let Some(uid) = record["uid"].as_str() else { return };
    let slug = c
        .slug
        .as_ref()
        .and_then(|s| record["fields"][s].as_str())
        .filter(|s| !s.is_empty())
        .unwrap_or(uid);
    let parent = record["fields"]["parent"].as_str().map(String::from);
    c.tree.borrow_mut().insert(uid.to_string(), (slug.to_string(), parent));
}

fn tree_file(c: &Collection, record: &Value, current: Option<&Path>) -> String {
    note_tree(c, record);
    let tree = c.tree.borrow();
    let uid = record["uid"].as_str().unwrap_or_default();
    let slug = c
        .slug
        .as_ref()
        .and_then(|s| record["fields"][s].as_str())
        .filter(|s| !s.is_empty())
        .unwrap_or(uid)
        .to_string();
    let mut ancestors = Vec::new();
    let mut at = record["fields"]["parent"].as_str().map(String::from);
    let mut seen = std::collections::HashSet::from([uid.to_string()]);
    while let Some(parent) = at {
        if !seen.insert(parent.clone()) {
            break;
        }
        let Some((slug, up)) = tree.get(&parent) else { break };
        ancestors.push(slug.clone());
        at = up.clone();
    }
    ancestors.reverse();
    let names: Vec<&str> = ancestors.iter().map(String::as_str).collect();
    let index = tree_path(&names, &slug, true, &c.format);
    let is_index = current.is_some_and(|p| p == c.dir.join(&index));
    let has_children = tree.values().any(|(_, p)| p.as_deref() == Some(uid));
    tree_path(&names, &slug, has_children || is_index, &c.format)
}

fn pull(client: &Client, c: &Collection) -> Result<IndexMap<String, Remote>, Problem> {
    let invalid = |why: String| Problem {
        status: 200,
        body: json!({"detail": format!("/sync/{}: {why}", c.name), "code": "invalid_response"}),
    };
    let mut out = IndexMap::new();
    let mut after: i64 = 0;
    loop {
        let page = client.get(&format!("/sync/{}?after={after}&first=100", c.name))?;
        let (Some(records), Some(next)) = (page["records"].as_array(), page.get("next")) else {
            return Err(invalid("the answer is not a records page".into()));
        };
        let next = match next {
            Value::Null => None,
            n => match n.as_i64() {
                Some(n) if n > after => Some(n),
                _ => return Err(invalid(format!("the page cursor {n} does not advance past {after}"))),
            },
        };
        if next.is_some() && records.is_empty() {
            return Err(invalid("a page with more to come is empty".into()));
        }
        for item in records {
            let (uid, remote) = entry(item).map_err(invalid)?;
            if out.insert(uid.clone(), remote).is_some() {
                return Err(invalid(format!("{uid} is listed twice")));
            }
        }
        match next {
            Some(n) => after = n,
            None => return Ok(out),
        }
    }
}

fn entry(item: &Value) -> Result<(String, Remote), String> {
    let digest_ok =
        |d: &str| d.len() == 71 && d.starts_with("sha256:") && d[7..].bytes().all(|b| b.is_ascii_hexdigit());
    if item["trashed"] == true {
        let uid = item["uid"]
            .as_str()
            .filter(|u| valid_uid(u))
            .ok_or("a trashed entry has no valid uid")?;
        return Ok((uid.into(), Remote::Gone));
    }
    if item["trashed"] != false {
        return Err(format!("an entry has no trashed flag: {item}"));
    }
    if let Some(refused) = item["refused"].as_str() {
        let uid = item["uid"]
            .as_str()
            .filter(|u| valid_uid(u))
            .ok_or("a refused entry has no valid uid")?;
        return Ok((
            uid.into(),
            Remote::Refused(item["message"].as_str().unwrap_or(refused).to_string()),
        ));
    }
    let record = &item["record"];
    let uid = record["uid"]
        .as_str()
        .filter(|u| valid_uid(u))
        .ok_or_else(|| format!("an entry has no valid record uid: {item}"))?;
    let digest = item["digest"]
        .as_str()
        .filter(|d| digest_ok(d))
        .ok_or_else(|| format!("{uid} has no valid digest"))?;
    let body_ok = record.get("body").is_none_or(|b| b.is_null() || b.is_string());
    if !record["fields"].is_object() || !body_ok {
        return Err(format!("{uid} is not a record"));
    }
    if crate::sync::canon::digest(record) != digest {
        return Err(format!("{uid}'s digest doesn't match its record"));
    }
    Ok((
        uid.into(),
        Remote::Live(Item {
            record: record.clone(),
            digest: digest.into(),
        }),
    ))
}

/// Returns the local directories synced for this site (for `spacepress sync --watch`).
pub fn watch_dirs(project: &Path, client: &Client, only: &Option<Vec<String>>) -> Result<Vec<PathBuf>, String> {
    let schema = client.get("").map_err(|p| p.message())?;
    let all = collections(&schema, project, only)?;
    let mut dirs: Vec<PathBuf> = Vec::new();
    for c in all {
        if !dirs.contains(&c.dir) {
            dirs.push(c.dir);
        }
    }
    Ok(dirs)
}

pub fn run(project: &Path, client: &Client, options: &Options, report: &mut Report) -> Result<(), String> {
    let schema = client
        .get("")
        .map_err(|p| report.problem("could not read the site's schema", &p))?;
    let site = schema["site"]["id"]
        .as_str()
        .ok_or("the site's schema has no site id; rebuild and deploy with this SpacePress version")?
        .to_string();
    let mut bases = Bases::load(project)?;
    let known = bases.knows_site(&site);
    if !known {
        report.note("spacepress sync with this site: records are matched, nothing is deleted".into());
    }
    let all = collections(&schema, project, &options.only)?;
    let outcome = run_collections(client, &all, &site, known, &mut bases, options, report);
    if !options.check {
        bases.touch(&site);
        if bases.save()? {
            report.written(bases.path());
        }
    }
    outcome
}

#[allow(clippy::too_many_arguments)]
fn run_collections(
    client: &Client,
    all: &[Collection],
    site: &str,
    known: bool,
    bases: &mut Bases,
    options: &Options,
    report: &mut Report,
) -> Result<(), String> {
    for c in all {
        collection(client, c, site, known, bases, options, report, None)?;
    }
    loop {
        let deferred = std::mem::take(&mut report.deferred);
        if deferred.is_empty() {
            break;
        }
        report.identities = 0;
        for c in all {
            let records: IndexMap<String, Deferred> = deferred
                .iter()
                .filter(|d| d.collection == c.name)
                .map(|d| (d.uid.clone(), d.clone()))
                .collect();
            if !records.is_empty() {
                collection(client, c, site, known, bases, options, report, Some(&records))?;
            }
        }
        let state = |ds: &[Deferred]| {
            let mut s: Vec<(String, String, String)> = ds
                .iter()
                .map(|d| (d.collection.clone(), d.uid.clone(), d.expect.clone()))
                .collect();
            s.sort();
            s
        };
        if report.identities == 0 && state(&report.deferred) == state(&deferred) {
            for d in std::mem::take(&mut report.deferred) {
                report.fail(format!("{}/{}: references a record that isn't on the site and can't be created first; sync it, or make one of the references nullable", d.collection, d.uid));
            }
            break;
        }
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
fn collection(
    client: &Client,
    c: &Collection,
    site: &str,
    known: bool,
    bases: &mut Bases,
    options: &Options,
    report: &mut Report,
    only: Option<&IndexMap<String, Deferred>>,
) -> Result<(), String> {
    let (files, clean) = read_files(c, report, options.check || options.adopt);
    let mut remote = pull(client, c).map_err(|p| report.problem(&c.name, &p))?;
    if let Shape::File(name) = &c.shape {
        let live = remote
            .iter()
            .filter(|(_, r)| matches!(r, Remote::Live(_)))
            .map(|(uid, _)| uid);
        let local = files.keys().filter(|uid| !remote.contains_key(*uid));
        if live.chain(local).nth(1).is_some() {
            report.fail(format!(
                "{}: single-file kind {} has more than one record",
                report.rel(&c.dir.join(name)),
                c.name
            ));
            return Ok(());
        }
    }
    let base_entries = bases.collection(site, &c.name);
    for r in remote.values() {
        if let Remote::Live(item) = r {
            note_tree(c, &item.record);
        }
    }
    for f in files.values() {
        let uid = f.item.record["uid"].as_str().unwrap_or_default();
        let changed_here = base_entries
            .get(uid)
            .is_some_and(|b| b["digest"].as_str() != Some(f.item.digest.as_str()));
        if changed_here || !c.tree.borrow().contains_key(uid) {
            note_tree(c, &f.item.record);
        }
    }
    let mut uids: Vec<String> = files.keys().cloned().collect();
    for uid in remote.keys().chain(base_entries.keys()) {
        if !uids.contains(uid) {
            uids.push(uid.clone());
        }
    }
    if let Some(only) = only {
        uids.retain(|u| only.contains_key(u));
    }
    if c.nested {
        let tree = c.tree.borrow();
        let depth = |uid: &str| {
            let mut n = 0;
            let mut at = tree.get(uid).and_then(|(_, p)| p.clone());
            while let Some(p) = at {
                n += 1;
                if n > tree.len() {
                    break;
                }
                at = tree.get(&p).and_then(|(_, up)| up.clone());
            }
            n
        };
        uids.sort_by_key(|u| depth(u));
    }
    let mut merges: Vec<(String, plan::BodyMerge)> = Vec::new();
    let base_of = |uid: &str| {
        base_entries.get(uid).map(|b| Item {
            record: b["record"].clone(),
            digest: b["digest"].as_str().unwrap_or_default().into(),
        })
    };
    for uid in uids.iter().filter(|_| !options.adopt) {
        let r = remote.get(uid).cloned().unwrap_or(Remote::Gone);
        if let Some(m) = plan::body_merge(files.get(uid).map(|f| &f.item), &r, base_of(uid).as_ref()) {
            merges.push((uid.clone(), m));
        }
    }
    let mut merged: IndexMap<String, Result<String, ()>> = IndexMap::new();
    for chunk in merges.chunks(100) {
        let records: Vec<Value> = chunk
            .iter()
            .map(|(_, (b, o, t))| json!({"base": b, "ours": o, "theirs": t}))
            .collect();
        let answer = client
            .post(&format!("/sync/{}/merge", c.name), &json!({"records": records}))
            .map_err(|p| report.problem(&c.name, &p))?;
        for ((uid, _), result) in chunk.iter().zip(answer["records"].as_array().into_iter().flatten()) {
            merged.insert(uid.clone(), result["merged"].as_str().map(String::from).ok_or(()));
        }
    }
    for uid in &uids {
        let mut r = remote.shift_remove(uid).unwrap_or(Remote::Gone);
        let base = base_of(uid);
        let hidden_body = match &r {
            Remote::Live(item) => item.record.get("body").is_none(),
            _ => base.as_ref().is_some_and(|b| b.record.get("body").is_none()),
        };
        let bodiless;
        let file = match files.get(uid) {
            Some(f) if hidden_body && f.item.record.get("body").is_some() => {
                bodiless = File {
                    path: f.path.clone(),
                    item: without_body(&f.item),
                    bytes: f.bytes.clone(),
                    companions: f.companions.clone(),
                };
                Some(&bodiless)
            }
            other => other,
        };
        let mut retried = false;
        loop {
            let waiting = only.and_then(|o| o.get(uid));
            let forced = (!retried)
                .then_some(waiting)
                .flatten()
                .filter(|d| d.local == file.map(|f| f.item.digest.clone()))
                .map(|d| Action::Push {
                    record: d.record.clone(),
                    expect: d.expect.clone(),
                });
            let action = forced.unwrap_or_else(|| match waiting {
                Some(d) if d.identity && remote_digest(&r) == Some(d.expect.as_str()) => match file {
                    Some(f) => Action::Push {
                        record: f.item.record.clone(),
                        expect: d.expect.clone(),
                    },
                    None if clean => Action::TrashRemote {
                        expect: d.expect.clone(),
                    },
                    None => Action::Skip("its file can't be read; the record waits for it".into()),
                },
                _ => plan::plan(
                    file.map(|f| &f.item),
                    &r,
                    base.as_ref(),
                    known && clean,
                    merged.get(uid).cloned(),
                ),
            });
            match perform(
                client,
                c,
                uid,
                action,
                file,
                base.as_ref(),
                &r,
                site,
                bases,
                options,
                report,
                waiting.is_some_and(|d| d.identity),
            ) {
                Ok(()) => break,
                Err(Stale) if !retried => {
                    retried = true;
                    r = pull(client, c)
                        .map_err(|p| report.problem(&c.name, &p))?
                        .shift_remove(uid)
                        .unwrap_or(Remote::Gone);
                    merged.shift_remove(uid);
                    if let Some((b, o, t)) = plan::body_merge(file.map(|f| &f.item), &r, base.as_ref()) {
                        let answer = client
                            .post(
                                &format!("/sync/{}/merge", c.name),
                                &json!({"base": b, "ours": o, "theirs": t}),
                            )
                            .map_err(|p| report.problem(&c.name, &p))?;
                        merged.insert(uid.clone(), answer["merged"].as_str().map(String::from).ok_or(()));
                    }
                }
                Err(Stale) => {
                    report.fail(format!(
                        "{}/{uid}: the site kept changing; run spacepress sync again",
                        c.name
                    ));
                    break;
                }
            }
        }
    }
    Ok(())
}

struct Stale;

#[allow(clippy::too_many_arguments)]
fn perform(
    client: &Client,
    c: &Collection,
    uid: &str,
    action: Action,
    file: Option<&File>,
    base: Option<&Item>,
    remote: &Remote,
    site: &str,
    bases: &mut Bases,
    options: &Options,
    report: &mut Report,
    only_identity: bool,
) -> Result<(), Stale> {
    let name = &c.name;
    let pending = |report: &mut Report, what: &str| report.pending(format!("{name}/{uid}: {what}"));
    if options.adopt {
        if let Action::Adopt(item) = action
            && file.is_none_or(|f| f.path == c.dir.join(file_name(c, &item.record, Some(&f.path))))
        {
            bases.set(site, name, uid, &item.digest, &item.record);
        }
        return Ok(());
    }
    match action {
        Action::Nothing => {
            if let Some(f) = file.filter(|f| f.path != c.dir.join(file_name(c, &f.item.record, Some(&f.path)))) {
                if options.check {
                    pending(report, "move the file to its slug");
                } else {
                    write_record(c, Some(f), &f.item.record, report);
                }
            }
        }
        Action::Skip(why) => report.note(format!("{name}/{uid}: {why}")),
        Action::Refused(message) => report.refused(message),
        Action::Adopt(item) => {
            let misplaced = file.filter(|f| f.path != c.dir.join(file_name(c, &item.record, Some(&f.path))));
            if options.check {
                if misplaced.is_some() {
                    pending(report, "move the file to its slug");
                }
            } else if misplaced.is_none() || write_record(c, misplaced, &item.record, report) {
                bases.set(site, name, uid, &item.digest, &item.record);
            }
        }
        Action::Forget => {
            if let (Shape::Bundle(entry), Some(base)) = (&c.shape, base)
                && let Err(e) = finish_bundle_deletion(c, entry, &base.record, options.check, report)
            {
                report.fail(e);
                return Ok(());
            }
            if !options.check {
                bases.remove(site, name, uid);
            }
        }
        Action::Pull(item) => {
            if options.check {
                pending(report, "pull from the site");
                return Ok(());
            }
            if write_record(c, file, &item.record, report) {
                bases.set(site, name, uid, &item.digest, &item.record);
                report.applied();
            }
        }
        Action::Push { record, expect } => {
            if matches!(c.shape, Shape::Bundle(_))
                && let Err(why) = layout::unpack(&record["fields"][layout::BUNDLE_FILES])
            {
                report.fail(format!("{name} {uid}: {why}"));
                return Ok(());
            }
            if options.check {
                pending(report, "push to the site");
                return Ok(());
            }
            match client.post(&format!("/sync/{name}"), &json!({"record": &record, "expect": &expect})) {
                Ok(answer) => {
                    let stored = answer
                        .get("record")
                        .filter(|r| r.is_object())
                        .cloned()
                        .unwrap_or_else(|| record.clone());
                    let digest = answer["digest"].as_str().unwrap_or_default().to_string();
                    let in_place = file.is_some_and(|f| {
                        f.item.digest == digest
                            && f.path == c.dir.join(file_name(c, &stored, Some(&f.path)))
                            && unchanged(&f.path, Some(&f.bytes))
                    });
                    let landed = in_place || write_record(c, file, &stored, report);
                    if landed {
                        bases.set(site, name, uid, &digest, &stored);
                        report.applied();
                    }
                }
                Err(p) if p.code() == "sync_stale" => return Err(Stale),
                Err(p) if p.code() == "reference_violation" && p.body["pointer"].as_str().is_some() => {
                    let mut expect_next = expect.clone();
                    let mut identity = only_identity;
                    if expect == "absent"
                        && let Ok(digest) = identity_push(client, name, &record, &p)
                    {
                        expect_next = digest;
                        identity = true;
                        report.identities += 1;
                    }
                    report.defer(Deferred {
                        collection: name.clone(),
                        uid: uid.to_string(),
                        record: record.clone(),
                        expect: expect_next,
                        local: file.map(|f| f.item.digest.clone()),
                        identity,
                    });
                }
                Err(p) => {
                    let message = report.problem(&format!("{name}/{uid}"), &p);
                    report.fail(message);
                }
            }
        }
        Action::TrashRemote { expect } => {
            if c.commerce {
                report.note(format!("{name}/{uid}: missing source file leaves the native catalog item unchanged; retire it explicitly in Woo or the API"));
                return Ok(());
            }
            if options.check {
                pending(report, "trash on the site (its file was deleted)");
                return Ok(());
            }
            match reappeared(c, uid) {
                Ok(None) => {}
                Ok(Some(back)) => {
                    report.fail(format!(
                        "{}: reappeared while spacepress sync ran; nothing was trashed, run spacepress sync again",
                        report.rel(&back)
                    ));
                    return Ok(());
                }
                Err(e) => {
                    report.fail(format!("{e}; can't confirm the file is gone, so nothing was trashed"));
                    return Ok(());
                }
            }
            match client.post(&format!("/sync/{name}/trash"), &json!({"uid": uid, "expect": expect})) {
                Ok(_) => {
                    bases.remove(site, name, uid);
                    match reappeared(c, uid) {
                        Ok(None) => report.applied(),
                        Ok(Some(back)) => report.fail(format!(
                            "{}: came back while its record was being trashed; the next spacepress sync pushes it again",
                            report.rel(&back)
                        )),
                        Err(e) => report.fail(format!(
                            "{e}; the record was trashed, check the file and run spacepress sync again"
                        )),
                    }
                }
                Err(p) if p.code() == "sync_stale" => return Err(Stale),
                Err(p) => {
                    let message = report.problem(&format!("{name}/{uid}"), &p);
                    report.fail(message);
                }
            }
        }
        Action::DeleteFile => {
            if options.check {
                pending(report, "delete the file (trashed on the site)");
                return Ok(());
            }
            let f = file.expect("a file to delete");
            let path = &f.path;
            if !f.unchanged() {
                report.fail(format!(
                    "{}: changed while spacepress sync ran; left as it is, run spacepress sync again",
                    report.rel(path)
                ));
                return Ok(());
            }
            match f.remove(&c.dir, report) {
                Ok(()) => {
                    bases.remove(site, name, uid);
                    report.applied();
                }
                Err(e) => report.fail(e),
            }
        }
        Action::Conflict(pointers) => {
            let theirs = match remote {
                Remote::Live(item) => Some(item),
                _ => None,
            };
            let path = report.project().join(".sp/conflicts").join(format!("{uid}.md"));
            if !options.check {
                let text = conflict::render(conflict::Conflict {
                    uid,
                    pointers: &pointers,
                    local_digest: file.map_or("absent", |f| f.item.digest.as_str()),
                    remote_digest: theirs.map_or("absent", |t| t.digest.as_str()),
                    ours: Side {
                        record: file.map(|f| &f.item.record),
                    },
                    base: Side {
                        record: base.map(|b| &b.record),
                    },
                    theirs: Side {
                        record: theirs.map(|t| &t.record),
                    },
                });
                let kept = match std::fs::read(&path) {
                    Ok(bytes) => Some(bytes),
                    Err(e) if e.kind() == std::io::ErrorKind::NotFound => None,
                    Err(e) => {
                        report.fail(format!("{}: {e}", report.rel(&path)));
                        return Ok(());
                    }
                };
                let write = match &kept {
                    None => Some(text),
                    Some(bytes) => std::str::from_utf8(bytes)
                        .ok()
                        .and_then(|draft| conflict::with_header(draft, &text)),
                };
                let read = kept.as_deref().map(bytes_digest);
                if let Some(write) = write.filter(|_| unchanged(&path, read.as_deref()))
                    && let Err(e) = write_atomic(&path, write.as_bytes())
                {
                    report.fail(format!("{}: {e}", report.rel(&path)));
                    return Ok(());
                }
            }
            report.conflict(format!("{name}/{uid}: {} → {}", pointers.join(", "), report.rel(&path)));
        }
    }
    Ok(())
}

fn reappeared(c: &Collection, uid: &str) -> Result<Option<PathBuf>, String> {
    if matches!(c.shape, Shape::File(_) | Shape::Bundle(_)) {
        let mut scratch = Report::new(&c.dir);
        let (files, clean) = read_files(c, &mut scratch, true);
        if !clean {
            return Err(scratch.failures.join("; "));
        }
        return Ok(files.get(uid).map(|f| f.path.clone()));
    }
    let mut pending = vec![c.dir.clone()];
    while let Some(dir) = pending.pop() {
        let entries = match std::fs::read_dir(&dir) {
            Ok(entries) => entries,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => continue,
            Err(e) => return Err(format!("{}: {e}", dir.display())),
        };
        for entry in entries {
            let entry = entry.map_err(|e| format!("{}: {e}", dir.display()))?;
            let path = entry.path();
            if c.nested && entry.file_type().is_ok_and(|t| t.is_dir()) {
                pending.push(path);
                continue;
            }
            if path.extension().and_then(|e| e.to_str()) != Some(c.format.as_str()) {
                continue;
            }
            let text = std::fs::read_to_string(&path).map_err(|e| format!("{}: {e}", path.display()))?;
            let parsed = if c.format == "json" {
                json_record(&text, c.content)
            } else {
                md_record(&text)
            };
            let (front, _) = parsed.map_err(|(line, m)| format!("{}:{line}: {m}", path.display()))?;
            if front.get("uid").and_then(Value::as_str) == Some(uid) {
                return Ok(Some(path));
            }
        }
    }
    Ok(None)
}

fn remote_digest(r: &Remote) -> Option<&str> {
    match r {
        Remote::Live(item) => Some(item.digest.as_str()),
        _ => None,
    }
}

fn identity_push(client: &Client, name: &str, record: &Value, first: &Problem) -> Result<String, Problem> {
    let mut identity = record.clone();
    let mut problem = Problem {
        status: first.status,
        body: first.body.clone(),
    };
    loop {
        let column = problem.body["pointer"]
            .as_str()
            .and_then(|p| p.strip_prefix('/'))
            .filter(|c| !c.contains('/'))
            .map(|c| c.replace("~1", "/").replace("~0", "~"));
        match column {
            Some(c) if identity["fields"].get(&c).is_some_and(|v| !v.is_null()) => {
                identity["fields"][c.as_str()] = Value::Null;
            }
            _ => return Err(problem),
        }
        match client.post(
            &format!("/sync/{name}"),
            &json!({"record": identity, "expect": "absent"}),
        ) {
            Ok(answer) => return answer["digest"].as_str().map(String::from).ok_or(problem),
            Err(p) if p.code() == "reference_violation" => problem = p,
            Err(p) => return Err(p),
        }
    }
}

fn write_record(c: &Collection, current: Option<&File>, record: &Value, report: &mut Report) -> bool {
    let empty = Map::new();
    let uid = record["uid"].as_str().unwrap_or_default();
    let target = c.dir.join(file_name(c, record, current.map(|f| f.path.as_path())));
    if matches!(c.shape, Shape::File(_) | Shape::Bundle(_))
        && let Err(e) = check_sync_path(report.project(), &target)
    {
        report.fail(format!("{}: {e}", report.rel(&target)));
        return false;
    }
    let changed = match current {
        Some(f) => !f.unchanged(),
        None => !unchanged(&target, None),
    };
    if changed {
        let shown = current.map_or(target.clone(), |f| f.path.clone());
        report.fail(format!(
            "{}: changed while spacepress sync ran; left as it is, run spacepress sync again",
            report.rel(&shown)
        ));
        return false;
    }
    if let Shape::Bundle(_) = &c.shape {
        return write_bundle(c, current, &target, record, report);
    }
    let current = current.map(|f| f.path.as_path());
    let text = render(
        c,
        uid,
        record["fields"].as_object().unwrap_or(&empty),
        record["body"].as_str(),
    );
    if target.exists() && current != Some(target.as_path()) {
        report.fail(format!(
            "{}: already holds another record; rename one of them",
            report.rel(&target)
        ));
        return false;
    }
    if let Err(e) = write_atomic(&target, text.as_bytes()) {
        report.fail(format!("{}: {e}", report.rel(&target)));
        return false;
    }
    report.written(&target);
    if let Some(old) = current.filter(|old| *old != target.as_path()) {
        if let Err(e) = std::fs::remove_file(old) {
            report.fail(format!(
                "{}: moved to {} but couldn't remove the old file: {e}",
                report.rel(old),
                report.rel(&target)
            ));
            report.written(&target);
            return false;
        }
        report.written(old);
    }
    true
}

fn write_bundle(c: &Collection, current: Option<&File>, target: &Path, record: &Value, report: &mut Report) -> bool {
    let empty = Map::new();
    let uid = record["uid"].as_str().unwrap_or_default();
    let folder = target.parent().expect("a bundle entry sits in its folder");
    let files = match layout::unpack(&record["fields"][layout::BUNDLE_FILES]) {
        Ok(f) => f,
        Err(why) => {
            report.fail(format!("{}/{why}", report.rel(folder)));
            return false;
        }
    };
    let moved = current.is_some_and(|f| f.path.parent() != Some(folder));
    if (current.is_none() || moved) && folder.exists() {
        report.fail(format!(
            "{}: already holds another record; rename one of them",
            report.rel(folder)
        ));
        return false;
    }
    let read: Vec<&(PathBuf, String)> = current.map(|f| f.companions.iter().collect()).unwrap_or_default();
    for (rel, _) in &files {
        let path = folder.join(rel);
        let first = rel.split('/').next().unwrap_or_default();
        if first
            .trim_end_matches(['.', ' '])
            .eq_ignore_ascii_case(target.file_name().unwrap_or_default().to_string_lossy().as_ref())
        {
            report.fail(format!("{rel}: a companion cannot occupy the bundle entry"));
            return false;
        }
        if let Err(e) = check_sync_path(report.project(), &path) {
            report.fail(format!("{}: {e}", report.rel(&path)));
            return false;
        }
        if !moved && !read.iter().any(|(p, _)| *p == path) && !unchanged(&path, None) {
            report.fail(format!(
                "{}: changed while spacepress sync ran; left as it is, run spacepress sync again",
                report.rel(&path)
            ));
            return false;
        }
    }
    let text = render(
        c,
        uid,
        record["fields"].as_object().unwrap_or(&empty),
        record["body"].as_str(),
    );
    let mut writes: Vec<(PathBuf, &[u8])> = files
        .iter()
        .map(|(rel, bytes)| (folder.join(rel), bytes.as_slice()))
        .collect();
    writes.push((target.to_path_buf(), text.as_bytes()));
    let mut undo = Undo::default();
    for (path, bytes) in &writes {
        if std::fs::read(path).is_ok_and(|now| now == *bytes) {
            continue;
        }
        if let Err(e) = undo.write(path, bytes) {
            report.fail(format!("{}: {e}", report.rel(path)));
            undo.roll_back(&c.dir, report);
            return false;
        }
    }
    let keep: Vec<PathBuf> = if moved {
        Vec::new()
    } else {
        files.iter().map(|(rel, _)| folder.join(rel)).collect()
    };
    let mut gone: Vec<PathBuf> = read
        .iter()
        .map(|(p, _)| p.clone())
        .filter(|p| !keep.contains(p))
        .collect();
    if let Some(f) = current.filter(|_| moved) {
        gone.push(f.path.clone());
    }
    for path in &gone {
        if let Err(e) = undo.remove(path) {
            report.fail(format!("{}: couldn't remove it: {e}", report.rel(path)));
            undo.roll_back(&c.dir, report);
            return false;
        }
    }
    for (path, _, now) in &undo.0 {
        report.written(path);
        if now.is_none() {
            remove_empty_parents(path, &c.dir);
        }
    }
    true
}

#[derive(Default)]
struct Undo(Vec<(PathBuf, Option<Vec<u8>>, Option<String>)>);

impl Undo {
    fn before(path: &Path) -> Result<Option<Vec<u8>>, String> {
        match std::fs::read(path) {
            Ok(bytes) => Ok(Some(bytes)),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
            Err(e) => Err(e.to_string()),
        }
    }

    fn write(&mut self, path: &Path, bytes: &[u8]) -> Result<(), String> {
        let before = Self::before(path)?;
        write_atomic(path, bytes)?;
        self.0.push((path.to_path_buf(), before, Some(bytes_digest(bytes))));
        Ok(())
    }

    fn remove(&mut self, path: &Path) -> Result<(), String> {
        let before = Self::before(path)?;
        std::fs::remove_file(path).map_err(|e| e.to_string())?;
        self.0.push((path.to_path_buf(), before, None));
        Ok(())
    }

    fn roll_back(self, dir: &Path, report: &mut Report) {
        for (path, before, now) in self.0.into_iter().rev() {
            if !unchanged(&path, now.as_deref()) {
                report.fail(format!(
                    "{}: changed while spacepress sync ran; left as it is",
                    report.rel(&path)
                ));
                continue;
            }
            let restored = match &before {
                Some(bytes) => write_atomic(&path, bytes),
                None => std::fs::remove_file(&path).map_err(|e| e.to_string()),
            };
            match restored {
                Ok(()) if before.is_none() => remove_empty_parents(&path, dir),
                Ok(()) => {}
                Err(e) => report.fail(format!("{}: couldn't put it back: {e}", report.rel(&path))),
            }
        }
    }
}

fn finish_bundle_deletion(
    c: &Collection,
    entry: &str,
    record: &Value,
    check: bool,
    report: &mut Report,
) -> Result<(), String> {
    let path = c.dir.join(file_name(c, record, None));
    check_sync_path(report.project(), &path).map_err(|e| e.to_string())?;
    let folder = path.parent().expect("a bundle entry has a folder");
    if path.try_exists().map_err(|e| e.to_string())? || !folder.try_exists().map_err(|e| e.to_string())? {
        return Ok(());
    }
    let manifest = &record["fields"][layout::BUNDLE_FILES];
    for (rel, file) in companions(folder, entry)? {
        let Some(digest) = manifest[&rel]["sha256"].as_str() else {
            continue;
        };
        let bytes = std::fs::read(&file).map_err(|e| format!("{}: {e}", report.rel(&file)))?;
        if bytes_digest(&bytes) != digest {
            continue;
        }
        if check {
            report.pending(format!("{}: remove remaining bundle companion", report.rel(&file)));
        } else {
            std::fs::remove_file(&file).map_err(|e| format!("{}: {e}", report.rel(&file)))?;
            report.written(&file);
            remove_empty_parents(&file, &c.dir);
        }
    }
    Ok(())
}

fn remove_empty_parents(path: &Path, stop: &Path) {
    let mut at = path.parent();
    while let Some(dir) = at {
        if dir == stop || !dir.starts_with(stop) || std::fs::remove_dir(dir).is_err() {
            break;
        }
        at = dir.parent();
    }
}

/// `spacepress sync resolve <uid>`: the edited conflict file becomes the record on both sides.
pub fn resolve(project: &Path, client: &Client, uid: &str, report: &mut Report) -> Result<(), String> {
    let path = project.join(".sp/conflicts").join(format!("{uid}.md"));
    let raw = std::fs::read(&path).map_err(|e| format!("{}: {e}", report.rel(&path)))?;
    let draft = bytes_digest(&raw);
    let text = String::from_utf8(raw).map_err(|_| format!("{}: not UTF-8 text", report.rel(&path)))?;
    let (files_digest, site_digest) = conflict::digests(&text)
        .ok_or("the conflict file's header is missing; run spacepress sync to put it back above your edit")?;
    let resolved = conflict::resolved(&text)?;
    let schema = client.get("").map_err(|p| report.problem("site", &p))?;
    let site = schema["site"]["id"]
        .as_str()
        .ok_or("the site's schema has no site id")?
        .to_string();
    let mut bases = Bases::load(project)?;
    for c in collections(&schema, project, &None)? {
        let (files, _) = read_files(&c, report, true);
        let remote = pull(client, &c).map_err(|p| report.problem("site", &p))?;
        let in_files = files.get(uid);
        let on_site = remote.get(uid);
        if in_files.is_none() && on_site.is_none() && bases.get(&site, &c.name, uid).is_none() {
            continue;
        }
        let base = bases.get(&site, &c.name, uid).map(|b| b["record"].clone());
        let hidden_body = match on_site {
            Some(Remote::Live(i)) => i.record.get("body").is_none(),
            _ => base.as_ref().is_some_and(|b| b.get("body").is_none()),
        };
        let local_now = in_files.map_or("absent".to_string(), |f| {
            if hidden_body {
                without_body(&f.item).digest
            } else {
                f.item.digest.clone()
            }
        });
        let remote_now = match on_site {
            Some(Remote::Live(i)) => i.digest.clone(),
            _ => "absent".into(),
        };
        if local_now != files_digest || remote_now != site_digest {
            return Err(format!(
                "{uid} changed since the conflict was written; delete .sp/conflicts/{uid}.md and run spacepress sync to write a fresh one"
            ));
        }
        if resolved.trim() == "(deleted)" {
            if let Some(f) = in_files
                && !f.unchanged()
            {
                return Err(format!(
                    "{} changed while resolve ran; nothing was deleted",
                    report.rel(&f.path)
                ));
            }
            if site_digest != "absent" {
                client
                    .post(
                        &format!("/sync/{}/trash", c.name),
                        &json!({"uid": uid, "expect": site_digest}),
                    )
                    .map_err(|p| report.problem("site", &p))?;
            }
            let edited = in_files.is_some_and(|f| !f.unchanged());
            let bundle = in_files.filter(|f| !edited && !f.companions.is_empty());
            if let Some(f) = bundle {
                bases.set(&site, &c.name, uid, &f.item.digest, &f.item.record);
            } else {
                bases.remove(&site, &c.name, uid);
            }
            if bases.save()? {
                report.written(bases.path());
            }
            if let Some(f) = in_files {
                if edited {
                    return Err(format!(
                        "{} changed while resolve ran; the record was trashed but your newer file is kept (the next spacepress sync pushes it back)",
                        report.rel(&f.path)
                    ));
                }
                f.remove(&c.dir, report)?;
            }
            if bundle.is_some() {
                bases.remove(&site, &c.name, uid);
                if bases.save()? {
                    report.written(bases.path());
                }
            }
            report.applied();
            if !unchanged(&path, Some(&draft)) {
                return Err(format!(
                    "{} changed while resolve ran; the deletion was applied and your newer edit is kept there",
                    report.rel(&path)
                ));
            }
            std::fs::remove_file(&path).map_err(|e| e.to_string())?;
            report.written(&path);
            return Ok(());
        }
        let (mut front, body) =
            md_record(&resolved).map_err(|(line, m)| format!("{}:{}: {m}", report.rel(&path), line + 6))?;
        if front.shift_remove("uid").as_ref().and_then(Value::as_str) != Some(uid) {
            return Err("the resolved record must keep its uid".into());
        }
        let mut record = json!({"uid": uid, "fields": front, "body": body});
        if hidden_body {
            record
                .as_object_mut()
                .expect("a record is an object")
                .shift_remove("body");
        }
        let answer = client
            .post(
                &format!("/sync/{}", c.name),
                &json!({"record": record, "expect": site_digest}),
            )
            .map_err(|p| report.problem("site", &p))?;
        let stored = answer
            .get("record")
            .filter(|r| r.is_object())
            .cloned()
            .unwrap_or(record);
        if !write_record(&c, in_files, &stored, report) {
            return Err("the record was applied on the site but its file could not be written".into());
        }
        bases.set(
            &site,
            &c.name,
            uid,
            answer["digest"].as_str().unwrap_or_default(),
            &stored,
        );
        if bases.save()? {
            report.written(bases.path());
        }
        report.applied();
        if !unchanged(&path, Some(&draft)) {
            let now = std::fs::read_to_string(&path).map_err(|e| e.to_string())?;
            let local = if hidden_body {
                without_body(&Item::new(stored.clone())).digest
            } else {
                Item::new(stored.clone()).digest
            };
            let site_digest = answer["digest"].as_str().unwrap_or_default();
            write_atomic(&path, conflict::with_digests(&now, &local, site_digest).as_bytes())?;
            return Err(format!(
                "{} changed while resolve ran; the version read before was applied, and your newer edit is kept there (run spacepress sync resolve again to apply it)",
                report.rel(&path)
            ));
        }
        std::fs::remove_file(&path).map_err(|e| e.to_string())?;
        report.written(&path);
        return Ok(());
    }
    Err(format!("no synced record has uid {uid}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[test]
    fn companion_paths_that_differ_only_by_a_backslash_stay_apart() {
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir(dir.path().join("notes")).unwrap();
        std::fs::write(dir.path().join("notes/draft.txt"), "a").unwrap();
        let listed = companions(dir.path(), "SKILL.md").unwrap();
        assert_eq!(listed[0].0, "notes/draft.txt");
        std::fs::write(dir.path().join("notes\\draft.txt"), "b").unwrap();
        assert!(companions(dir.path(), "SKILL.md").unwrap_err().contains("without `\\`"));
    }

    fn bundle_kind(project: &Path) -> Collection {
        Collection {
            name: "skills".into(),
            dir: project.join("skills"),
            format: "md".into(),
            slug: Some("slug".into()),
            content: true,
            commerce: false,
            fields: vec!["title".into(), "slug".into(), "files".into()],
            references: Vec::new(),
            nested: false,
            shape: Shape::Bundle("SKILL.md".into()),
            tree: Default::default(),
        }
    }

    fn read_bundle(c: &Collection, slug: &str, files: &[(&str, &str)]) -> File {
        let folder = c.dir.join(slug);
        let mut companions = Vec::new();
        for (rel, text) in files {
            let path = folder.join(rel);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(&path, text).unwrap();
            if *rel != "SKILL.md" {
                companions.push((path, bytes_digest(text.as_bytes())));
            }
        }
        let entry = folder.join("SKILL.md");
        File {
            bytes: bytes_digest(&std::fs::read(&entry).unwrap()),
            path: entry,
            item: Item::new(json!({})),
            companions,
        }
    }

    fn skill(slug: &str, files: &[(&str, &str)]) -> Value {
        let entries: Vec<(String, Vec<u8>)> = files
            .iter()
            .map(|(p, t)| (p.to_string(), t.as_bytes().to_vec()))
            .collect();
        json!({
            "uid": crate::sync::uid::for_tree_file("skills", "sample"),
            "fields": {"title": "Sample", "slug": slug, "files": layout::manifest(&entries).unwrap()},
            "body": "New body\n",
        })
    }

    #[cfg(unix)]
    fn read_only(dir: &Path) -> Option<()> {
        use std::os::unix::fs::PermissionsExt;
        std::fs::create_dir_all(dir).unwrap();
        std::fs::set_permissions(dir, std::fs::Permissions::from_mode(0o555)).unwrap();
        let probe = dir.join("probe");
        if std::fs::write(&probe, "").is_ok() {
            let _ = std::fs::remove_file(probe);
            return None;
        }
        Some(())
    }

    #[cfg(unix)]
    fn writable(dir: &Path) {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(dir, std::fs::Permissions::from_mode(0o755)).unwrap();
    }

    #[cfg(unix)]
    #[test]
    fn a_bundle_write_that_fails_halfway_puts_the_folder_back() {
        let project = tempfile::tempdir().unwrap();
        let c = bundle_kind(project.path());
        let folder = c.dir.join("sample");
        let current = read_bundle(&c, "sample", &[("SKILL.md", "Old body\n"), ("a.txt", "old a")]);
        let locked = folder.join("locked");
        if read_only(&locked).is_none() {
            return;
        }
        let record = skill("sample", &[("a.txt", "new a"), ("locked/b.txt", "b")]);
        let mut report = Report::new(project.path());
        assert!(!write_bundle(&c, Some(&current), &current.path, &record, &mut report));
        writable(&locked);
        assert!(current.unchanged(), "{:?}", report.failures);
        assert!(!locked.join("b.txt").exists());
        assert!(report.written.is_empty(), "{:?}", report.written);
    }

    #[cfg(unix)]
    #[test]
    fn a_bundle_move_that_cannot_remove_the_old_folder_is_undone() {
        let project = tempfile::tempdir().unwrap();
        let c = bundle_kind(project.path());
        let current = read_bundle(&c, "old", &[("SKILL.md", "Old body\n"), ("ro/x.txt", "x")]);
        let ro = c.dir.join("old/ro");
        if read_only(&ro).is_none() {
            return;
        }
        let record = skill("new", &[("ro/x.txt", "x")]);
        let target = c.dir.join("new/SKILL.md");
        let mut report = Report::new(project.path());
        assert!(!write_bundle(&c, Some(&current), &target, &record, &mut report));
        writable(&ro);
        assert!(current.unchanged(), "{:?}", report.failures);
        assert!(!c.dir.join("new").exists());
        assert!(
            report.failures.iter().any(|f| f.contains("couldn't remove it")),
            "{:?}",
            report.failures
        );
    }

    #[test]
    fn a_bundle_lands_whole_with_its_entry_last() {
        let project = tempfile::tempdir().unwrap();
        let c = bundle_kind(project.path());
        let current = read_bundle(&c, "old", &[("SKILL.md", "Old body\n"), ("gone.txt", "g")]);
        let record = skill("new", &[("docs/intro.md", "intro")]);
        let target = c.dir.join("new/SKILL.md");
        let mut report = Report::new(project.path());
        assert!(
            write_bundle(&c, Some(&current), &target, &record, &mut report),
            "{:?}",
            report.failures
        );
        assert!(!c.dir.join("old").exists());
        assert_eq!(
            std::fs::read_to_string(c.dir.join("new/docs/intro.md")).unwrap(),
            "intro"
        );
        assert!(std::fs::read_to_string(&target).unwrap().contains("New body"));
        assert_eq!(report.written.len(), 4, "{:?}", report.written);
    }

    #[test]
    fn records_page_entries_must_be_well_formed() {
        let digest = format!("sha256:{}", "0".repeat(64));
        let record = json!({"uid": "zr_00000000000000000000", "fields": {}, "body": null});
        let live = json!({"record": record, "digest": crate::sync::canon::digest(&record), "trashed": false});
        assert!(matches!(entry(&live), Ok((_, Remote::Live(_)))));
        let hidden = json!({"uid": "zr_00000000000000000000", "fields": {}});
        assert!(matches!(
            entry(&json!({"record": hidden, "digest": crate::sync::canon::digest(&hidden), "trashed": false})),
            Ok((_, Remote::Live(_)))
        ));
        assert!(matches!(
            entry(&json!({"uid": "zr_00000000000000000000", "record": null, "digest": null, "trashed": true})),
            Ok((_, Remote::Gone))
        ));
        for bad in [
            json!({}),
            json!({"trashed": false}),
            json!({"record": {"uid": "nope", "fields": {}, "body": null}, "digest": digest, "trashed": false}),
            json!({"record": {"uid": "zr_00000000000000000000", "fields": {}, "body": null}, "digest": "sha256:x", "trashed": false}),
            json!({"record": {"uid": "zr_00000000000000000000", "fields": [], "body": null}, "digest": digest, "trashed": false}),
            json!({"record": {"uid": "zr_00000000000000000000", "fields": {}, "body": 7}, "digest": crate::sync::canon::digest(&json!({"uid": "zr_00000000000000000000", "fields": {}, "body": 7})), "trashed": false}),
            json!({"record": record, "digest": digest, "trashed": false}),
            json!({"uid": "", "trashed": true}),
        ] {
            assert!(entry(&bad).is_err(), "{bad}");
        }
    }
}
