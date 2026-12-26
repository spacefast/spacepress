use std::process::ExitCode;

mod astro;
mod astro_dist;
mod config;
mod emdash;
mod emdash_theme;
mod project;
mod wordpress;
mod zero;

const USAGE: &str = "usage: spacepress-migrate --from <zero|astro|emdash|payload|sanity> <operation> [options]
  zero: app, config, wordpress
  astro: app, dist
  emdash: content, config, theme
  payload, sanity: config";

fn main() -> ExitCode {
    let args: Vec<_> = std::env::args().skip(1).collect();
    match args.as_slice() {
        [] => {
            eprintln!("{USAGE}");
            ExitCode::from(2)
        }
        [help] if help == "--help" || help == "-h" => {
            println!("{USAGE}");
            ExitCode::SUCCESS
        }
        [flag, source, operation, rest @ ..] if flag == "--from" => match (source.as_str(), operation.as_str()) {
            ("astro", "app") => astro::cli(rest),
            ("astro", "dist") => astro_dist::cli(rest),
            ("emdash", "content") => emdash::cli(rest),
            ("emdash", "theme") => emdash_theme::cli(rest),
            ("zero", "app") => zero::cli(rest),
            ("zero", "wordpress") => wordpress::cli(rest),
            (_, "config") if config::Source::parse(source).is_some() => config::cli(source, rest),
            _ => {
                eprintln!("{USAGE}");
                ExitCode::from(2)
            }
        },
        _ => {
            eprintln!("{USAGE}");
            ExitCode::from(2)
        }
    }
}
