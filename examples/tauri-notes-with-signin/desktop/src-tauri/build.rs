// The app is built for one Space and one Sign in with Spacefast app. Which ones is not in the
// source: it comes from the environment when the app is built, or from desktop/.env.local (which
// git ignores; desktop/.env.example lists the names). The README says where each value comes from.
//
// None of them is a secret. They are compiled into the app, so a built app needs no environment.

fn main() {
    println!("cargo:rerun-if-changed=../.env.local");
    let file = std::fs::read_to_string("../.env.local").unwrap_or_default();

    // The Space's address is written without its last slash, so paths can follow it. The sign-in
    // code and the session travel to it, so it is HTTPS. Plain HTTP is for a `spacepress dev` on
    // this computer only.
    let url = setting(&file, "SPACE_NOTES_URL");
    let url = url.trim_end_matches('/');
    require("SPACE_NOTES_URL", url);
    if !(url.starts_with("https://") || is_local(url)) {
        panic!("SPACE_NOTES_URL must be an https:// address, or http:// on localhost for local development: {url}");
    }
    println!("cargo:rustc-env=SPACE_NOTES_URL={url}");

    // The OAuth app's client ID, and its redirect URL when it is not `<SPACE_NOTES_URL>/callback`.
    // The redirect URL is left to the letter: it must equal the one registered on the OAuth app.
    let client_id = setting(&file, "SPACE_NOTES_CLIENT_ID");
    require("SPACE_NOTES_CLIENT_ID", &client_id);
    println!("cargo:rustc-env=SPACE_NOTES_CLIENT_ID={client_id}");
    let redirect = setting(&file, "SPACE_NOTES_REDIRECT_URL");
    println!("cargo:rustc-env=SPACE_NOTES_REDIRECT_URL={redirect}");

    // The shell's script for the window, which src/main.rs compiles in.
    println!("cargo:rerun-if-changed=../gen/native.js");
    if !std::path::Path::new("../gen/native.js").exists() {
        panic!("desktop/gen/native.js is missing. Run `npm run native` in desktop/ (`npm run tauri build` does).");
    }

    tauri_build::build();
}

/// `http://localhost`, `http://127.0.0.1` or `http://[::1]`, with or without a port and a path.
fn is_local(url: &str) -> bool {
    let Some(rest) = url.strip_prefix("http://") else { return false };
    let authority = rest.split('/').next().unwrap_or_default();
    let host = match authority.strip_prefix('[') {
        Some(bracketed) => bracketed.split(']').next().unwrap_or_default(),
        None => authority.split(':').next().unwrap_or_default(),
    };
    !authority.contains('@') && matches!(host, "localhost" | "127.0.0.1" | "::1")
}

/// A setting from the environment, else from .env.local, trimmed; empty when neither has it.
fn setting(file: &str, name: &str) -> String {
    println!("cargo:rerun-if-env-changed={name}");
    let value = std::env::var(name).ok().or_else(|| from_file(file, name));
    value.unwrap_or_default().trim().to_string()
}

fn require(name: &str, value: &str) {
    if value.is_empty() {
        panic!(
            "{name} is not set. Set it in the environment or in desktop/.env.local \
             (copy desktop/.env.example); the README lists the settings."
        );
    }
}

/// `NAME=value` from an env file: one setting a line, `#` for comments, quotes optional.
fn from_file(file: &str, name: &str) -> Option<String> {
    file.lines().find_map(|line| {
        let (key, value) = line.trim().split_once('=')?;
        (key.trim() == name).then(|| value.trim().trim_matches(['"', '\'']).to_string())
    })
}
