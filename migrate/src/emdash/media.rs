use super::{BTreeMap, Entry, Failure, Path, Value, entry, fail, fs, only, text};
use sha2::{Digest, Sha256};

pub(super) fn image(
    value: &Value,
    at: &str,
    published: bool,
    media: Option<&Path>,
    assets: &mut BTreeMap<String, Vec<u8>>,
    entries: &mut Vec<Entry>,
) -> Result<Value, Failure> {
    only(value, &["$media"], at)?;
    let source = &value["$media"];
    only(
        source,
        &["url", "file", "filename", "alt", "caption", "libraryCaption"],
        at,
    )?;
    for (field, value) in source.as_object().expect("checked above") {
        if !value.is_null() && !value.is_string() {
            return Err(fail(&format!("{at}/$media/{field}"), "expected a string"));
        }
    }
    let mut image = source.clone();
    let local = match (source["url"].as_str(), source["file"].as_str()) {
        (Some(url), None) if url.starts_with("https://") || url.starts_with("http://") => {
            let host = url.split_once("://").unwrap().1.split(['/', '?', '#']).next().unwrap();
            if host.is_empty()
                || host.contains('@')
                || url.contains('\\')
                || url.chars().any(|c| c.is_control() || c.is_whitespace())
            {
                return Err(fail(at, "expected a public HTTP(S) image URL"));
            }
            image["src"] = url.into();
            entries.push(entry(
                at,
                "review",
                "external featured image URL retained without downloading an attachment",
            ));
            return Ok(image);
        }
        (Some(url), None) => url
            .strip_prefix("/_emdash/api/media/file/")
            .ok_or_else(|| fail(at, "expected an EmDash media URL"))?,
        (None, Some(_)) => text(source, "file", at)?,
        _ => return Err(fail(at, "expected exactly one media file or URL")),
    };
    if local
        .split('/')
        .any(|p| p.is_empty() || p.starts_with('.') || p.contains(['\\', ':']) || p.chars().any(char::is_control))
    {
        return Err(fail(at, "expected a file inside the media directory"));
    }
    let Some(root) = media.filter(|_| published) else {
        entries.push(entry(
            at,
            "review",
            if published {
                "metadata retained, pass --media-dir to copy the public image"
            } else {
                "draft metadata retained, add the image in WordPress before publishing"
            },
        ));
        return Ok(image);
    };
    let path = Path::new(local);
    crate::zero::unlinked(&spacepress::loader::Disk, root, path)?;
    let file = root.join(path);
    if !file.is_file() {
        return Err(fail(at, "image missing from the media directory"));
    }
    let data = fs::read(file).map_err(|e| fail(at, e.to_string()))?;
    let ext = if data.starts_with(b"\x89PNG\r\n\x1a\n") {
        "png"
    } else if data.starts_with(b"\xff\xd8\xff") {
        "jpg"
    } else if data.starts_with(b"GIF89a") || data.starts_with(b"GIF87a") {
        "gif"
    } else if data.starts_with(b"RIFF") && data.get(8..12) == Some(b"WEBP") {
        "webp"
    } else {
        return Err(fail(at, "expected a PNG, JPEG, GIF or WebP image"));
    };
    let url = format!("/emdash-media/{}.{ext}", spacepress::hex(Sha256::digest(&data)));
    assets.insert(format!("public{url}"), data);
    image["src"] = url.into();
    entries.push(entry(at, "copied", "public featured image copied as a static asset"));
    Ok(image)
}
