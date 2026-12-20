pub(crate) mod abilities;
pub(crate) mod add;
pub(crate) mod build;
pub(crate) mod danger;
pub(crate) mod deploy;
mod describe;
mod dev;
pub(crate) mod dev_proxy;
mod doctor;
pub(crate) mod export;
pub(crate) mod init;
mod init_github;
pub(crate) mod links;
pub(crate) mod login;
pub(crate) mod mcp;
pub(crate) mod plugin;
pub(crate) mod pull;
pub(crate) mod push;
pub(crate) mod remote;
pub(crate) mod site;
pub(crate) mod styles;
mod sync;

pub(crate) use sync::run as sync;

pub(crate) fn run(args: &crate::cli::Args) -> std::process::ExitCode {
    match args.command.as_str() {
        "doctor" => doctor::run(args),
        "dev" => dev::run(args),
        _ => build::run(args),
    }
}

/// A child's exit status as this process's exit code: a signal is 1.
pub(crate) fn exit_code(status: std::process::ExitStatus) -> std::process::ExitCode {
    std::process::ExitCode::from(status.code().unwrap_or(1).clamp(0, 255) as u8)
}

/// A child's exit status as error text: its code, or `signal`.
pub(crate) fn exit_text(status: std::process::ExitStatus) -> String {
    status.code().map_or("signal".into(), |code| code.to_string())
}

/// A command's exit code, its error printed to stderr as exit 1.
pub(crate) fn finish(result: Result<std::process::ExitCode, String>) -> std::process::ExitCode {
    result.unwrap_or_else(|e| {
        eprintln!("{e}");
        std::process::ExitCode::from(1)
    })
}

/// The JSON file at `path`, or `None` when it is missing or not JSON.
pub(crate) fn read_json(path: &std::path::Path) -> Option<serde_json::Value> {
    serde_json::from_slice(&std::fs::read(path).ok()?).ok()
}

/// JSON as a committed file writes it: pretty, with a final newline.
pub(crate) fn pretty_json(value: &impl serde::Serialize) -> String {
    serde_json::to_string_pretty(value).expect("JSON") + "\n"
}

/// The JSON document a site command printed: its last line that is one `keep` accepts. A PHP notice
/// or a Studio banner printed before it does not hide the answer.
pub(crate) fn last_document(stdout: &str, keep: impl Fn(&serde_json::Value) -> bool) -> Option<serde_json::Value> {
    stdout
        .lines()
        .rev()
        .find_map(|line| serde_json::from_str(line.trim()).ok().filter(&keep))
}
