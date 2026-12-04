//! File list markup shared by SpacePress pages and static host-generated file pages.

const ROW: &str = include_str!("../runtime/SpacePress/Render/FileListRow.html");
const LIST: &str = include_str!("../runtime/SpacePress/Render/FileList.html");
const FOLDER: &str = include_str!("../runtime/SpacePress/Render/FileListFolder.html");
const DOCUMENT: &str = include_str!("../runtime/SpacePress/Render/FileListDocument.html");

/// Render a row for a committed, root-relative file or directory path.
pub fn row(path: &str) -> String {
    let href = path
        .split('/')
        .map(crate::uri::encode_path_segment)
        .collect::<Vec<_>>()
        .join("/");
    let name = path.trim_end_matches('/').rsplit('/').next().unwrap_or_default();
    let (label, tile) = if path.ends_with('/') {
        (format!("{name}/"), FOLDER.trim_end().to_owned())
    } else {
        let badge = name
            .rsplit_once('.')
            .map(|(_, extension)| extension)
            .filter(|extension| !extension.is_empty() && extension.len() <= 4)
            .map(|extension| format!("<span class=\"sf-tile-ext\">{}</span>", escape(extension)))
            .unwrap_or_default();
        (name.to_owned(), DOCUMENT.trim_end().replace("{{badge}}", &badge))
    };
    let (before_href, rest) = ROW.trim_end().split_once("{{href}}").expect("file list href slot");
    let (before_tile, rest) = rest.split_once("{{tile}}").expect("file list tile slot");
    let (before_label, after_label) = rest.split_once("{{label}}").expect("file list label slot");
    format!("{before_href}{href}{before_tile}{tile}{before_label}{}{after_label}", escape(&label))
}

/// Wrap rendered row fragments or a host's row insertion marker.
pub fn list(rows: &str) -> String {
    LIST.trim_end().replace("{{rows}}", rows)
}

fn escape(text: &str) -> String {
    text.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&#x27;")
}
