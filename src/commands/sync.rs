//! `spacepress sync` (design §5.4).
//!
//! ```text
//! spacepress sync [dir] [--site <url>] [--only c1,c2] [--check] [--no-commit] [--json]
//! spacepress sync --pr [dir] [--site <url>] [--repo owner/name] [--base branch]
//! spacepress sync status [dir] --site …     what a sync would do; writes nothing
//! spacepress sync resolve <uid> [dir] --site …
//! ```
//!
//! Without `--site`, the project's running dev site. The credential is the one `spacepress login`
//! stored for the site, or `SP_APP_PASSWORD` / `SP_TOKEN` in the environment (`remote::sign_in`); the
//! dev site needs neither: an administrator's application password is minted for it (`dev::credential`).
//!
//! `--adopt` only records a base where a file and its record already agree (`spacepress dev` runs it
//! once the site is up, so seeded records start out agreed on); it changes no file and nothing on the site.
//!
//! `--pr` runs on a fresh worktree of the default branch and opens or updates one pull request with
//! the result (see `sync::pr`); it needs `GITHUB_TOKEN`.
//!
//! Exit status is 0 for success, 1 for sync errors, 2 for pending changes or conflicts under
//! `--check`, 3 for usage or setup errors, 4 for authentication failures, and 5 for unresolved
//! conflicts after applying a local sync (`--pr` reports them in its pull request and exits 0).

use crate::sync::apply::{self, Options};
use crate::sync::client::{Client, Credential};
use crate::sync::{Report, git, pr};
use serde_json::json;
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};
use std::process::ExitCode;
use std::time::{Duration, Instant, SystemTime};

const USAGE: &str = "usage: spacepress sync [status | resolve <uid>] [dir] [--site <url>] [--only c1,c2] [--check] [--adopt] [--no-commit] [--watch] [--interval <seconds>] [--json]\n       spacepress sync --pr [dir] [--site <url>] [--repo owner/name] [--base branch] [--json]";

struct Flags {
    mode: Mode,
    project: PathBuf,
    site: Option<String>,
    only: Option<Vec<String>>,
    check: bool,
    adopt: bool,
    commit: bool,
    watch: bool,
    /// `--interval`, in seconds; `--watch` polls every 2 without it.
    interval: Option<u64>,
    json: bool,
    pr: bool,
    repo: Option<String>,
    base: Option<String>,
}

enum Mode {
    Sync,
    Status,
    Resolve(String),
}

impl Flags {
    /// Reports what a sync would do and writes nothing (`--check` or `status`).
    fn check(&self) -> bool {
        self.check || matches!(self.mode, Mode::Status)
    }
}

fn parse(args: &[String]) -> Result<Flags, String> {
    let mut flags = Flags {
        mode: Mode::Sync,
        project: PathBuf::from("."),
        site: None,
        only: None,
        check: false,
        adopt: false,
        commit: true,
        watch: false,
        interval: None,
        json: false,
        pr: false,
        repo: None,
        base: None,
    };
    let mut positional = Vec::new();
    let mut it = args.iter();
    while let Some(a) = it.next() {
        let mut value = |name: &str| it.next().cloned().ok_or(format!("{name} needs a value"));
        match a.as_str() {
            "--site" => flags.site = Some(value("--site")?),
            "--only" => {
                flags.only = Some(
                    value("--only")?
                        .split(',')
                        .map(|s| s.trim().to_string())
                        .filter(|s| !s.is_empty())
                        .collect(),
                )
            }
            "--check" => flags.check = true,
            "--adopt" => flags.adopt = true,
            "--no-commit" => flags.commit = false,
            "--json" => flags.json = true,
            "--pr" => flags.pr = true,
            "--repo" => flags.repo = Some(value("--repo")?),
            "--base" => flags.base = Some(value("--base")?),
            "--watch" => flags.watch = true,
            "--interval" => {
                let raw = value("--interval")?;
                let secs: u64 = raw
                    .parse()
                    .map_err(|_| format!("--interval must be a positive number of seconds, got `{raw}`"))?;
                if secs == 0 {
                    return Err("--interval must be at least 1 second".into());
                }
                flags.interval = Some(secs);
            }
            other if other.starts_with("--") => return Err(format!("unknown flag {other}")),
            other => positional.push(other.to_string()),
        }
    }
    let mut positional = positional.into_iter();
    match positional.next() {
        Some(p) if p == "status" => flags.mode = Mode::Status,
        Some(p) if p == "resolve" => {
            flags.mode = Mode::Resolve(positional.next().ok_or("resolve needs the uid of the conflict")?)
        }
        Some(p) => flags.project = PathBuf::from(p),
        None => {}
    }
    if let Some(p) = positional.next() {
        flags.project = PathBuf::from(p);
    }
    if positional.next().is_some() {
        return Err("too many arguments".into());
    }
    if flags.check && matches!(flags.mode, Mode::Resolve(_)) {
        return Err("resolve writes both sides; it has no --check (spacepress sync --check shows the conflict)".into());
    }
    if flags.pr && (flags.check || !flags.commit || !matches!(flags.mode, Mode::Sync)) {
        return Err(
            "--pr runs a sync and opens a pull request; it takes no --check, --no-commit, status or resolve".into(),
        );
    }
    if flags.pr && flags.only.is_some() {
        // The pull request is rebuilt from every synced kind; with some left out, their changes would
        // drop out of it.
        return Err("--pr syncs every kind; it takes no --only".into());
    }
    if flags.adopt && (flags.check || flags.pr || !matches!(flags.mode, Mode::Sync)) {
        return Err("--adopt only records agreed bases; it takes no --check, --pr, status or resolve".into());
    }
    if flags.watch && (flags.check || flags.pr || flags.adopt || !matches!(flags.mode, Mode::Sync)) {
        return Err("--watch syncs continuously; it takes no --check, --pr, --adopt, status or resolve".into());
    }
    if flags.interval.is_some() && !flags.watch {
        return Err("--interval goes with --watch".into());
    }
    if !flags.pr && (flags.repo.is_some() || flags.base.is_some()) {
        return Err("--repo and --base go with --pr".into());
    }
    Ok(flags)
}

#[derive(Debug, Clone, PartialEq, Eq)]
struct FileStamp {
    len: u64,
    modified: Option<SystemTime>,
}

/// Captures a lightweight snapshot of local files under `dirs` so `--watch` can trigger an
/// immediate sync pass when any synced file is created, edited, or deleted.
fn snapshot_dirs(dirs: &[PathBuf]) -> BTreeMap<PathBuf, FileStamp> {
    let mut out = BTreeMap::new();
    for dir in dirs {
        collect_dir(dir, &mut out);
    }
    out
}

fn collect_dir(dir: &Path, out: &mut BTreeMap<PathBuf, FileStamp>) {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        if entry.file_name().to_str().is_some_and(crate::sync::files::hidden) {
            continue;
        }
        let Ok(ty) = entry.file_type() else {
            continue;
        };
        let path = entry.path();
        if ty.is_dir() {
            collect_dir(&path, out);
        } else if ty.is_file()
            && let Ok(meta) = entry.metadata()
        {
            out.insert(
                path,
                FileStamp {
                    len: meta.len(),
                    modified: meta.modified().ok(),
                },
            );
        }
    }
}

fn render_output(
    flags: &Flags,
    report: &Report,
    result: &Result<(), String>,
    commit: Option<&str>,
    pr_outcome: Option<&pr::Outcome>,
    code: u8,
) {
    if flags.json {
        let rel: Vec<String> = report.written.iter().map(|p| report.rel(p)).collect();
        let mut body = json!({
            "applied": report.applied, "pending": report.pending, "conflicts": report.conflicts, "refused": report.refused,
            "failed": report.failures, "notes": report.notes, "written": rel, "commit": commit,
        });
        if flags.pr {
            body["pr"] = pr_outcome.map_or(serde_json::Value::Null, |o| {
                json!({
                    "action": o.action,
                    "number": o.pull.as_ref().map(|p| p.number),
                    "url": o.pull.as_ref().map(|p| p.url.clone()),
                    "branch": o.pull.as_ref().map(|p| p.head.clone()),
                    "changes": o.changes,
                })
            });
        }
        match result {
            Ok(()) if code != 1 => println!("{}", json!({"data": body})),
            _ => println!(
                "{}",
                json!({"error": {"detail": result.as_ref().err().cloned().unwrap_or_else(|| report.failures.join("; ")), "data": body}})
            ),
        }
    } else {
        for n in &report.notes {
            println!("· {n}");
        }
        for p in &report.pending {
            println!("~ {p}");
        }
        for r in &report.refused {
            println!("! refused: {r}");
        }
        for c in &report.conflicts {
            println!("✗ conflict: {c}");
        }
        for f in &report.failures {
            eprintln!("✗ {f}");
        }
        if let Err(e) = result {
            eprintln!("✗ {e}");
        }
        let verb = if flags.check() { "pending" } else { "applied" };
        let count = if flags.check() {
            report.pending.len()
        } else {
            report.applied
        };
        println!(
            "{count} {verb}, {} conflicts{}",
            report.conflicts.len(),
            commit.map(|_| ", committed").unwrap_or_default()
        );
        if let Some(o) = pr_outcome {
            match (&o.pull, o.action) {
                (_, "none") => println!("no changes for a pull request"),
                (_, "base") => println!("only the sync base changed: pushed to the default branch"),
                (Some(p), action) => println!("pull request {action}: {}", p.url),
                (None, action) => println!("pull request {action}"),
            }
        }
    }
}

/// The exit status for a finished run (see the module doc).
fn exit_code(flags: &Flags, report: &Report, result: &Result<(), String>) -> u8 {
    let check = flags.check();
    match result {
        _ if report.denied => 4,
        Err(_) => 1,
        _ if !report.failures.is_empty() => 1,
        _ if check
            && matches!(flags.mode, Mode::Sync)
            && (!report.pending.is_empty() || !report.conflicts.is_empty()) =>
        {
            2
        }
        // `--pr` delivers conflicts as drafts in its pull request, so a scheduled run stays green.
        _ if !check && !flags.pr && !report.conflicts.is_empty() => 5,
        _ => 0,
    }
}

struct Pass {
    report: Report,
    result: Result<(), String>,
    commit: Option<String>,
    code: u8,
    /// The site's schema, when the pass read it.
    schema: Option<serde_json::Value>,
}

fn sync_pass(project: &Path, client: &Client, flags: &Flags, options: &Options, types: &mut apply::Types) -> Pass {
    let mut report = Report::new(project);
    let mut schema = None;
    let result = match &flags.mode {
        Mode::Resolve(uid) => apply::resolve(project, client, uid, &flags.only, &mut report),
        _ => apply::schema(client, &mut report)
            .and_then(|s| apply::run_with_schema(project, client, options, &mut report, schema.insert(s), types)),
    };
    let mut commit = None;
    if result.is_ok() && !options.check && !flags.adopt && flags.commit && !report.written.is_empty() {
        let message = format!(
            "spacepress sync: {} applied, {} conflicts",
            report.applied,
            report.conflicts.len()
        );
        match git::commit(project, &report.written, &message) {
            Ok(done) => commit = done.then_some(message),
            Err(e) => report.fail(e),
        }
    }
    let code = exit_code(flags, &report, &result);
    Pass {
        report,
        result,
        commit,
        code,
        schema,
    }
}

fn run_watch(project: &Path, site: &str, client: &Client, flags: &Flags, options: &Options) -> ExitCode {
    let interval = flags.interval.unwrap_or(2);
    let poll_every = Duration::from_secs(interval);
    let tick = Duration::from_millis(250);
    let mut dirs = vec![project.join("content")];
    let mut snapshot = BTreeMap::new();
    let mut last_sync = Instant::now();
    let mut types = apply::Types::default();
    let mut first = true;
    loop {
        if !first {
            std::thread::sleep(tick);
            let local_changed = snapshot_dirs(&dirs) != snapshot;
            if !local_changed && last_sync.elapsed() < poll_every {
                continue;
            }
            // Small debounce after a local filesystem edit so multi-file saves settle before syncing.
            if local_changed {
                std::thread::sleep(Duration::from_millis(150));
            }
        }
        let pass = sync_pass(project, client, flags, options, &mut types);
        last_sync = Instant::now();
        // The dirs follow the site's schema; without one this pass, the last ones stay watched.
        if let Some(updated) = pass
            .schema
            .as_ref()
            .and_then(|schema| apply::watch_dirs_for_schema(schema, project, &flags.only).ok())
        {
            dirs = updated;
        }
        snapshot = snapshot_dirs(&dirs);
        let report = &pass.report;
        let noteworthy = pass.result.is_err()
            || report.applied > 0
            || !report.conflicts.is_empty()
            || !report.failures.is_empty()
            || !report.refused.is_empty()
            || !report.written.is_empty();
        if first || noteworthy {
            render_output(flags, report, &pass.result, pass.commit.as_deref(), None, pass.code);
        }
        if pass.code == 4 {
            return ExitCode::from(4);
        }
        if first && !flags.json {
            println!(
                "watching {} against {site} every {interval}s (Ctrl-C to stop)",
                dirs.iter().map(|d| report.rel(d)).collect::<Vec<_>>().join(", "),
            );
        }
        first = false;
    }
}

/// Why the site refuses `client`'s credential, if it does: 401 or 403 from /me, or an anonymous answer.
fn refused(client: &Client) -> Option<String> {
    match client.get("/me") {
        Err(p) if p.is_auth() => Some(p.message()),
        Ok(me) if me.is_null() => Some("the credential signs in as nobody".into()),
        _ => None,
    }
}

/// The site, the canonical project, and a client whose credential the site accepts; or the message and
/// exit status of why there is none.
fn connect(flags: &Flags) -> Result<(String, PathBuf, Client), (String, u8)> {
    let usage = |e: String| (e, 3);
    let site = match &flags.site {
        Some(site) => site.clone(),
        None => super::dev::url(&flags.project).map_err(usage)?,
    };
    let project = flags.project.canonicalize().unwrap_or(flags.project.clone());
    // The project's own dev site needs no `spacepress login`: one is minted for it on first use.
    let dev_site = flags.site.is_none();
    if dev_site {
        super::dev::secure(&site).map_err(usage)?;
    }
    // Only a missing credential falls back to minting; a misconfigured one (both env vars set) is reported.
    let stored = if dev_site {
        super::remote::sign_in(&site)
    } else {
        super::remote::require(&site).map(Some)
    }
    .map_err(|e| usage(format!("{e}\n{USAGE}\n{}", super::remote::SIGN_IN)))?;
    let minted = stored.is_none();
    let client_for = |fresh: bool| -> Result<Client, (String, u8)> {
        match &stored {
            Some(signed) => Ok(Client::new(&site, signed.credential.clone())
                .map_err(usage)?
                .with_rest_root(signed.rest.as_deref().unwrap_or_default())),
            None => Client::new(
                &site,
                Credential::AppPassword(super::dev::credential(&project, &site, fresh).map_err(usage)?),
            )
            .map_err(usage),
        }
    };
    // Fail on credentials before touching any file.
    let mut client = client_for(false)?;
    let mut why = refused(&client);
    // A minted password outlives a dev site that was deleted and created again: mint a new one once.
    if minted && why.is_some() {
        client = client_for(true)?;
        why = refused(&client);
    }
    match why {
        Some(why) => Err((format!("{site}: {why}"), 4)),
        None => Ok((site, project, client)),
    }
}

pub fn run(args: &[String]) -> ExitCode {
    let flags = match parse(args) {
        Ok(f) => f,
        Err(e) => {
            eprintln!("{e}\n{USAGE}");
            return ExitCode::from(3);
        }
    };
    let (site, project, client) = match connect(&flags) {
        Ok(connected) => connected,
        Err((e, code)) => {
            eprintln!("{e}");
            return ExitCode::from(code);
        }
    };
    let options = Options {
        only: flags.only.clone(),
        check: flags.check(),
        adopt: flags.adopt,
    };
    if flags.watch {
        return run_watch(&project, &site, &client, &flags, &options);
    }
    if flags.pr {
        let settings = pr::Settings {
            repo: flags.repo.clone(),
            base: flags.base.clone(),
            site: site.clone(),
        };
        let (report, result, pr_outcome) = match pr::run(&project, &settings, &mut |dir, report| {
            apply::run(dir, &client, &options, report)
        }) {
            Ok(done) => done,
            Err(e) => {
                if flags.json {
                    println!("{}", json!({"error": {"detail": e}}));
                } else {
                    eprintln!("✗ {e}");
                }
                return ExitCode::from(1);
            }
        };
        let code = exit_code(&flags, &report, &result);
        render_output(&flags, &report, &result, None, pr_outcome.as_ref(), code);
        return ExitCode::from(code);
    }
    let pass = sync_pass(&project, &client, &flags, &options, &mut apply::Types::default());
    render_output(
        &flags,
        &pass.report,
        &pass.result,
        pass.commit.as_deref(),
        None,
        pass.code,
    );
    ExitCode::from(pass.code)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn args(list: &[&str]) -> Vec<String> {
        list.iter().map(|s| (*s).to_string()).collect()
    }

    #[test]
    fn parse_watch_flags_and_reject_invalid_combinations() {
        let f = parse(&args(&["--watch"])).unwrap();
        assert!(f.watch);
        assert_eq!(f.interval, None);

        let f = parse(&args(&["--watch", "--interval", "5", "--no-commit"])).unwrap();
        assert!(f.watch);
        assert_eq!(f.interval, Some(5));
        assert!(!f.commit);

        assert!(parse(&args(&["--watch", "--interval", "0"])).is_err());
        assert!(parse(&args(&["--interval", "5"])).is_err());
        assert!(parse(&args(&["--watch", "--check"])).is_err());
        assert!(parse(&args(&["--watch", "--pr"])).is_err());
        assert!(parse(&args(&["--watch", "--adopt"])).is_err());
        assert!(parse(&args(&["status", "--watch"])).is_err());
    }

    #[test]
    fn snapshot_dirs_tracks_changes_and_skips_hidden_entries() {
        let dir = tempfile::tempdir().unwrap();
        let posts = dir.path().join("content/posts");
        std::fs::create_dir_all(&posts).unwrap();
        std::fs::create_dir_all(posts.join(".hidden")).unwrap();
        std::fs::write(posts.join(".hidden/ignored.md"), "ignore").unwrap();

        let s0 = snapshot_dirs(std::slice::from_ref(&posts));
        assert!(s0.is_empty());

        let file = posts.join("hello.md");
        std::fs::write(&file, "first").unwrap();
        let s1 = snapshot_dirs(std::slice::from_ref(&posts));
        assert_eq!(s1.len(), 1);
        assert_ne!(s0, s1);

        std::fs::write(&file, "updated body").unwrap();
        let s2 = snapshot_dirs(std::slice::from_ref(&posts));
        assert_ne!(s1, s2);

        std::fs::remove_file(&file).unwrap();
        let s3 = snapshot_dirs(&[posts]);
        assert!(s3.is_empty());
    }
}
