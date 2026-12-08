use std::path::{Path, PathBuf};
use std::process::Command;

const HEADER: &str = "# Written by `spacepress init --github`";
const KEEP: &str = "; delete this line to keep your own edits.";

fn header(rel: &str) -> String {
    format!("{HEADER} for {}{KEEP}", if rel.is_empty() { "." } else { rel })
}

fn owner(text: &str) -> Option<&str> {
    text.lines()
        .next()?
        .strip_prefix(HEADER)?
        .strip_prefix(" for ")?
        .strip_suffix(KEEP)
}
pub const DISPATCH_EVENT: &str = "spacepress-content-changed";
const CHECKOUT: &str = "actions/checkout@fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09 # v5.1.0";
const SETUP_NODE: &str = "actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38 # v6.5.0";

fn git(dir: &Path, args: &[&str]) -> Option<String> {
    let out = Command::new("git").arg("-C").arg(dir).args(args).output().ok()?;
    out.status
        .success()
        .then(|| String::from_utf8_lossy(&out.stdout).trim().to_string())
        .filter(|s| !s.is_empty())
}

fn in_repository(project: &Path) -> Option<String> {
    let root = git(project, &["rev-parse", "--show-toplevel"]).map(PathBuf::from)?;
    let canonical = |p: &Path| p.canonicalize().unwrap_or_else(|_| p.to_path_buf());
    canonical(project)
        .strip_prefix(canonical(&root))
        .ok()
        .map(|p| p.to_string_lossy().replace('\\', "/"))
}

/// A YAML double-quoted scalar (JSON's string syntax is one).
fn quoted(s: &str) -> String {
    serde_json::Value::String(s.to_string()).to_string()
}

/// The workflow's path relative to the project, and its text. `dirs` are the synced folders,
/// relative to the project. None outside a git repository: GitHub reads workflows only at a
/// repository's root, and without one there is no root to put it in.
pub(super) fn workflow(project: &Path, dirs: &[String]) -> Option<(PathBuf, String)> {
    let rel = in_repository(project)?;
    let in_repo = |p: &str| {
        if rel.is_empty() {
            p.to_string()
        } else {
            format!("{rel}/{p}")
        }
    };
    let mut paths: Vec<String> = dirs
        .iter()
        .map(|d| {
            if d == "." {
                in_repo("**")
            } else {
                in_repo(&format!("{d}/**"))
            }
        })
        .collect();
    paths.sort();
    paths.dedup();
    let install = if project.join("package-lock.json").is_file() {
        "npm ci"
    } else {
        "npm install --no-audit --no-fund"
    };
    let working = if rel.is_empty() {
        String::new()
    } else {
        format!(
            "    defaults:\n      run:\n        working-directory: {}\n",
            quoted(&rel)
        )
    };
    let mut push = String::new();
    if !paths.is_empty() {
        // Branches only: tags have no paths to filter on, and would each start a skipped run.
        push.push_str("  push:\n    branches: [\"**\"]\n    paths:\n");
        for p in &paths {
            push.push_str(&format!("      - {}\n", quoted(p)));
        }
    }
    let header = header(&rel);
    let text = format!(
        "{header}
#
# Content in git (https://spacepress.dev/docs/integrations/markdown-sync):
# on a schedule, and on a {DISPATCH_EVENT} dispatch (a save on the site can send one), the site's
# edits come back as one pull request; on a push to the default branch that changes synced files, those files go
# to the site. Both are `spacepress sync --pr`.
#
# Settings > Secrets and variables > Actions:
#   variable SP_SITE_URL       the site's URL
#   secret   SP_APP_PASSWORD   user:application-password of a user who may update the synced kinds
#                                 (spacepress identity agent add <user> --name=sync --write); or SP_TOKEN
name: SpacePress content sync

on:
  schedule:
    - cron: \"17 * * * *\"
  repository_dispatch:
    types: [{DISPATCH_EVENT}]
  workflow_dispatch:
{push}
permissions:
  contents: write
  pull-requests: write

concurrency:
  group: spacepress-sync
  cancel-in-progress: false

jobs:
  sync:
    # Pushes count only on the default branch: that is the branch the site's content comes from.
    if: github.event_name != 'push' || github.ref == format('refs/heads/{{0}}', github.event.repository.default_branch)
    runs-on: ubuntu-24.04
    timeout-minutes: 30
{working}    steps:
      - uses: {CHECKOUT}
        with:
          fetch-depth: 0
      - uses: {SETUP_NODE}
        with:
          node-version: \"22\"
      - run: {install}
      - name: spacepress sync --pr
        env:
          SP_SITE_URL: ${{{{ vars.SP_SITE_URL }}}}
          SP_APP_PASSWORD: ${{{{ secrets.SP_APP_PASSWORD }}}}
          SP_TOKEN: ${{{{ secrets.SP_TOKEN }}}}
          GITHUB_TOKEN: ${{{{ secrets.GITHUB_TOKEN }}}}
        run: npx --no-install spacepress sync --pr --site \"$SP_SITE_URL\"
"
    );
    let up = rel
        .split('/')
        .filter(|s| !s.is_empty())
        .fold(PathBuf::new(), |p, _| p.join(".."));
    Some((up.join(".github/workflows/spacepress-sync.yml"), text))
}

pub(super) fn written(project: &Path) -> bool {
    let Some((path, text)) = workflow(project, &[]) else {
        return false;
    };
    std::fs::read_to_string(project.join(path))
        .is_ok_and(|current| owner(&current).is_some() && owner(&current) == owner(&text))
}

pub(super) enum Plan {
    Write,
    Keep,
    Refuse(String),
}

pub(super) fn plan(current: Option<&str>, next: &str, asked: bool) -> Plan {
    match current {
        None if asked => Plan::Write,
        None => Plan::Keep,
        Some(text) if text == next => Plan::Keep,
        Some(text) if owner(text).is_some() && owner(text) == owner(next) => Plan::Write,
        Some(_) if !asked => Plan::Keep,
        Some(text) => Plan::Refuse(match owner(text) {
            Some(other) => format!(
                ".github/workflows/spacepress-sync.yml was written for the project at {other}; one repository has one sync workflow. Run spacepress init --github there, or delete the file first"
            ),
            None => ".github/workflows/spacepress-sync.yml is your own (its first line isn't spacepress init's); delete it first to have spacepress init write one".into(),
        }),
    }
}
