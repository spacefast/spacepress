//! File list markup shared by SpacePress pages and static host-generated file pages.

const ROW: &str = include_str!("../runtime/SpacePress/Render/FileListRow.html");
const LIST: &str = include_str!("../runtime/SpacePress/Render/FileList.html");
const FOLDER: &str = include_str!("../runtime/SpacePress/Render/FileListFolder.html");
const DOCUMENT: &str = include_str!("../runtime/SpacePress/Render/FileListDocument.html");

/// Render a row for a root-relative file or directory path.
///
/// Enforces the same path rules as `runtime/SpacePress/Render/FileList.php` (leading `/`, no `\`,
/// no ASCII control bytes `0x00..=0x1F` or `0x7F`, and no empty, `.`, or `..` segments), returning
/// an empty string when `path` is invalid.
///
/// Unlike PHP `<FileList>`, which omits paths with a trailing slash, `row` allows at most one
/// trailing `/` so static host-generated listings can render directory rows.
pub fn row(path: &str) -> String {
    let Some(rest) = path.strip_prefix('/') else {
        return String::new();
    };
    if rest.contains('\\') || rest.bytes().any(|byte| byte.is_ascii_control()) {
        return String::new();
    }
    let (trimmed, is_dir) = match rest.strip_suffix('/') {
        Some(trimmed) => (trimmed, true),
        None => (rest, false),
    };
    let segments: Vec<&str> = trimmed.split('/').collect();
    if segments.iter().any(|segment| matches!(*segment, "" | "." | "..")) {
        return String::new();
    }

    let encoded = segments
        .iter()
        .map(|segment| crate::uri::encode_path_segment(segment))
        .collect::<Vec<_>>()
        .join("/");
    let href = if is_dir {
        format!("/{encoded}/")
    } else {
        format!("/{encoded}")
    };
    let name = segments.last().copied().unwrap_or_default();
    let (label, tile) = if is_dir {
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
    format!(
        "{before_href}{href}{before_tile}{tile}{before_label}{}{after_label}",
        escape(&label)
    )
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

#[cfg(test)]
mod tests {
    use super::{list, row};

    fn assert_row(path: &str, href: &str, label: &str) {
        let rendered = row(path);
        assert!(rendered.contains(&format!("href=\"{href}\"")), "{rendered}");
        assert!(
            rendered.contains(&format!("class=\"sf-file-name\">{label}</span>")),
            "{rendered}"
        );
    }

    #[test]
    fn renders_valid_files_and_directories() {
        assert_row("/guide.pdf", r#"/guide.pdf"#, r#"guide.pdf"#);
        assert_row(
            "/downloads/2026/a-b_c.d~e.pdf",
            r#"/downloads/2026/a-b_c.d~e.pdf"#,
            r#"a-b_c.d~e.pdf"#,
        );
        assert_row("/downloads/", r#"/downloads/"#, r#"downloads/"#);
        assert_row("/downloads/reports/", r#"/downloads/reports/"#, r#"reports/"#);
    }

    #[test]
    fn encodes_unicode_and_reserved_characters() {
        assert_row(
            "/downloads/résumé & notes.pdf",
            r#"/downloads/r%C3%A9sum%C3%A9%20%26%20notes.pdf"#,
            r#"résumé &amp; notes.pdf"#,
        );
        assert_row(
            "/資料/日本語 ファイル.txt",
            r#"/%E8%B3%87%E6%96%99/%E6%97%A5%E6%9C%AC%E8%AA%9E%20%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB.txt"#,
            r#"日本語 ファイル.txt"#,
        );
        assert_row(
            "/downloads/price#list?v=1!(2026) [final].csv",
            r#"/downloads/price%23list%3Fv%3D1%21%282026%29%20%5Bfinal%5D.csv"#,
            r#"price#list?v=1!(2026) [final].csv"#,
        );
        assert_row(
            "/dir with space/sub?dir#1/",
            r#"/dir%20with%20space/sub%3Fdir%231/"#,
            r#"sub?dir#1/"#,
        );
    }

    #[test]
    fn escapes_html_metacharacters() {
        assert_row(
            r#"/files/<script>&"a"'b'.txt"#,
            r#"/files/%3Cscript%3E%26%22a%22%27b%27.txt"#,
            r#"&lt;script&gt;&amp;&quot;a&quot;&#x27;b&#x27;.txt"#,
        );
        assert_row(
            r#"/<dir&"'>/"#,
            r#"/%3Cdir%26%22%27%3E/"#,
            r#"&lt;dir&amp;&quot;&#x27;&gt;/"#,
        );
    }

    #[test]
    fn preserves_template_markers_literally() {
        let path = "/files/{{href}}-{{label}}-{{rows}}.txt";
        assert_row(
            path,
            "/files/%7B%7Bhref%7D%7D-%7B%7Blabel%7D%7D-%7B%7Brows%7D%7D.txt",
            "{{href}}-{{label}}-{{rows}}.txt",
        );
    }

    #[test]
    fn wraps_empty_and_non_empty_lists() {
        assert_eq!(list(""), r#"<ul class="sf-files" role="list"></ul>"#);
        let rows = [row("/a.txt"), row("/dir/")].concat();
        assert_eq!(list(&rows), format!(r#"<ul class="sf-files" role="list">{rows}</ul>"#));
    }

    #[test]
    fn rejects_invalid_paths() {
        let invalid = [
            "",
            "/",
            "//",
            "//evil.com/x",
            "/../x",
            "/./x",
            "/a/../b",
            "/a/./b",
            "/.",
            "/..",
            "/./",
            "/../",
            "/a//b",
            "/a//",
            "/\\evil.com",
            "/a\\b",
            "relative/path.txt",
            "file.txt",
            "./file.txt",
            "../file.txt",
            "/a\x00b",
            "/a\tb",
            "/a\nb",
            "/a\rb",
            "/a\x1fb",
            "/a\x7fb",
        ];
        for path in invalid {
            assert_eq!(row(path), "", "expected invalid path to be rejected: {path:?}");
        }
    }
}
