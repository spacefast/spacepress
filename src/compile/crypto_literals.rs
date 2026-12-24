//! Literal algorithm names and options of `node:crypto` and Web Crypto calls that would fail on every
//! request, reported as build hints. @types/node types them as `string` or `number`, so the type
//! checker accepts them. The runtime (`runtime/SpacePress/Node`) still checks every value.
use super::*;

const HASHES: &[&str] = &[
    "sha256",
    "sha384",
    "sha512",
    "sha1",
    "sha224",
    "md5",
    "sha512-224",
    "sha512-256",
    "sha3-256",
    "sha3-384",
    "sha3-512",
];
/// The dashed spellings OpenSSL also accepts.
const HASH_ALIASES: &[&str] = &[
    "sha-1", "sha-224", "sha2-224", "sha-256", "sha2-256", "sha-384", "sha2-384", "sha-512", "sha2-512",
];
/// OpenSSL digests that only signatures and RSA-OAEP accept.
const OPENSSL_DIGESTS: &[&str] = &[
    "blake2b512",
    "blake2s256",
    "md4",
    "md5-sha1",
    "mdc2",
    "ripemd",
    "ripemd160",
    "ripemd160withrsa",
    "rmd160",
    "sha1-2",
    "sha3-224",
    "sha512/224",
    "sha512/256",
    "shake128",
    "shake256",
    "sm3",
    "ssl3-md5",
    "ssl3-sha1",
    "whirlpool",
];
const CIPHERS: &[&str] = &[
    "aes-256-gcm",
    "aes-128-gcm",
    "aes-256-cbc",
    "aes-128-cbc",
    "aes256",
    "aes128",
];
const EXPORT_CIPHERS: &[&str] = &["aes-256-cbc", "aes-192-cbc", "aes-128-cbc", "des-ede3-cbc"];
const CURVES: &[&str] = &["P-256", "P-384", "prime256v1", "secp384r1"];
const KEY_TYPES: &[&str] = &["rsa", "ec", "ed25519"];
const WEB_HASHES: &[&str] = &["SHA-256", "SHA-384", "SHA-512", "SHA-1"];
const WEB_ALGORITHMS: &[&str] = &[
    "HMAC",
    "AES-GCM",
    "AES-CBC",
    "PBKDF2",
    "HKDF",
    "RSASSA-PKCS1-v1_5",
    "RSA-PSS",
    "RSA-OAEP",
    "ECDSA",
    "Ed25519",
];

/// The argument at `index`, unless a spread before it moves the positions.
fn arg(args: &[ArrEl], index: usize) -> Option<&Expr> {
    args.get(..=index)?.iter().try_fold(None, |_, arg| match arg {
        ArrEl::Item(e) => Some(Some(e)),
        ArrEl::Spread(_) => None,
    })?
}

/// The value an object literal gives `name`, unless a spread or a computed key could replace it.
fn option<'e>(object: Option<&'e Expr>, name: &str) -> Option<&'e Expr> {
    let ExprKind::Object(props) = &object?.kind else {
        return None;
    };
    props.iter().try_fold(None, |found, prop| match prop {
        Prop::KV(PropKey::Static(key), value) => Some(if key == name { Some(value) } else { found }),
        Prop::NullPrototype => Some(found),
        Prop::KV(PropKey::Computed(_), _) | Prop::Spread(_) => None,
    })?
}

fn text(value: Option<&Expr>) -> Option<&str> {
    match &value?.kind {
        ExprKind::Str(text) => Some(text),
        _ => None,
    }
}

/// Reports a string literal that `known` doesn't accept.
fn name(value: Option<&Expr>, what: &str, supported: &[&str], known: impl Fn(&str) -> bool) -> Result<()> {
    match value {
        Some(Expr {
            kind: ExprKind::Str(text),
            span,
            ..
        }) if !known(text) => err_help(
            *span,
            format!("SpacePress has no {what} `{text}`"),
            match crate::diag::suggest(text, supported.iter().copied()) {
                Some(close) => format!("did you mean `{close}`?"),
                None => format!("use one of {}", supported.join(", ")),
            },
        ),
        _ => Ok(()),
    }
}

fn hash(value: Option<&Expr>) -> Result<()> {
    name(value, "digest", HASHES, |text| {
        let text = text.to_lowercase();
        HASH_ALIASES.contains(&text.as_str()) || HASHES.contains(&text.strip_prefix("rsa-").unwrap_or(&text))
    })
}

fn openssl_digest(value: Option<&Expr>) -> Result<()> {
    name(value, "digest", HASHES, |text| {
        let text = text.to_lowercase();
        let text = text.strip_prefix("rsa-").unwrap_or(&text);
        let text = text.strip_suffix("withrsaencryption").unwrap_or(text);
        let text = text.strip_prefix("id-rsassa-pkcs1-v1_5-with-").unwrap_or(text);
        [HASHES, HASH_ALIASES, OPENSSL_DIGESTS]
            .iter()
            .any(|list| list.contains(&text))
    })
}

/// A call of a `node:crypto` export.
pub(super) fn node(f: &str, args: &[ArrEl]) -> Result<()> {
    match f {
        "createHash" | "createHmac" | "hash" | "hkdf" | "hkdfSync" => hash(arg(args, 0)),
        "pbkdf2" | "pbkdf2Sync" => hash(arg(args, 4)),
        "createSign" | "createVerify" | "sign" | "verify" => openssl_digest(arg(args, 0)),
        // Another padding than OAEP, which is 4 and the default, ignores the digest.
        "publicEncrypt" | "privateDecrypt"
            if option(arg(args, 0), "padding").is_none_or(|e| matches!(e.kind, ExprKind::Num(4.0))) =>
        {
            openssl_digest(option(arg(args, 0), "oaepHash"))
        }
        "createCipheriv" | "createDecipheriv" => {
            name(arg(args, 0), "cipher", CIPHERS, |text| {
                CIPHERS.contains(&text.to_lowercase().as_str())
            })?;
            if text(arg(args, 0)).is_some_and(|cipher| cipher.to_lowercase().ends_with("-gcm")) {
                tag_length(option(arg(args, 3), "authTagLength"), 1.0)?;
            }
            Ok(())
        }
        "generateKeyPair" | "generateKeyPairSync" => key_pair(arg(args, 0), arg(args, 1)),
        _ => Ok(()),
    }
}

fn key_pair(kind: Option<&Expr>, options: Option<&Expr>) -> Result<()> {
    name(kind, "key type", KEY_TYPES, |text| KEY_TYPES.contains(&text))?;
    if text(kind) == Some("ec") {
        name(option(options, "namedCurve"), "EC curve", CURVES, |text| {
            CURVES.contains(&text)
        })?;
    }
    if text(kind) == Some("rsa")
        && let Some(e) = option(options, "publicExponent")
        && matches!(e.kind, ExprKind::Num(n) if n != 65537.0)
    {
        return err_help(
            e.span,
            "SpacePress only generates RSA keys with public exponent 65537",
            "remove `publicExponent`",
        );
    }
    let encoding = option(options, "privateKeyEncoding");
    // Without `format: "pem"` or `"der"` the cipher may not be read.
    if !matches!(text(option(encoding, "format")), Some("pem" | "der")) {
        return Ok(());
    }
    let cipher = option(encoding, "cipher");
    if let (Some(_), Some(e), Some(kind @ ("pkcs1" | "sec1"))) =
        (text(cipher), option(encoding, "type"), text(option(encoding, "type")))
    {
        return err_help(
            e.span,
            format!("SpacePress can't encrypt an exported `{kind}` key"),
            "use the type `pkcs8`",
        );
    }
    name(cipher, "cipher for exported keys", EXPORT_CIPHERS, |text| {
        let text = text.to_lowercase();
        EXPORT_CIPHERS.contains(&text.as_str()) || ["aes128", "aes192", "aes256", "des3"].contains(&text.as_str())
    })
}

/// A GCM tag length in units of `1 / unit` bytes: Node counts bytes, Web Crypto counts bits and drops a
/// fraction.
fn tag_length(value: Option<&Expr>, unit: f64) -> Result<()> {
    match value {
        Some(Expr {
            kind: ExprKind::Num(n),
            span,
            ..
        }) if ![4.0, 8.0, 12.0, 13.0, 14.0, 15.0, 16.0]
            .contains(&(if unit == 8.0 { n.trunc() / unit } else { *n })) =>
        {
            err_help(
                *span,
                format!("{n} is not a valid AES-GCM tag length"),
                format!("use {}", 16.0 * unit),
            )
        }
        _ => Ok(()),
    }
}

/// A `crypto.subtle` method call. Parameters an operation ignores aren't checked.
pub(super) fn subtle(method: &str, args: &[ArrEl]) -> Result<()> {
    let check = |value, what, list: &[&str]| {
        name(value, what, list, |text| {
            list.iter().any(|known| known.eq_ignore_ascii_case(text))
        })
    };
    let algorithm = arg(args, if method == "importKey" { 2 } else { 0 });
    let named = option(algorithm, "name").or(algorithm);
    match method {
        "digest" => return check(named, "Web Crypto digest", WEB_HASHES),
        "importKey" | "generateKey" | "sign" | "verify" | "encrypt" | "decrypt" | "deriveBits" | "deriveKey" => {
            check(named, "Web Crypto algorithm", WEB_ALGORITHMS)?;
        }
        _ => return Ok(()),
    }
    let upper = text(named).map(str::to_uppercase).unwrap_or_default();
    let reads_hash = match method {
        "importKey" | "generateKey" => upper == "HMAC" || upper.starts_with("RSA"),
        "sign" | "verify" => upper == "ECDSA",
        _ => method.starts_with("derive"),
    };
    if reads_hash {
        let hash = option(algorithm, "hash");
        check(option(hash, "name").or(hash), "Web Crypto digest", WEB_HASHES)?;
    }
    if matches!(method, "encrypt" | "decrypt") && upper == "AES-GCM" {
        tag_length(option(algorithm, "tagLength"), 8.0)?;
    }
    match method {
        "importKey" => usages(&upper, arg(args, 4)),
        "generateKey" => usages(&upper, arg(args, 2)),
        _ => Ok(()),
    }
}

/// Reports a literal key usage that no key of `algorithm` (in upper case) can have.
fn usages(algorithm: &str, list: Option<&Expr>) -> Result<()> {
    let allowed: &[&str] = match algorithm {
        "AES-GCM" | "AES-CBC" | "RSA-OAEP" => &["encrypt", "decrypt", "wrapKey", "unwrapKey"],
        "PBKDF2" | "HKDF" => &["deriveBits", "deriveKey"],
        "HMAC" | "RSASSA-PKCS1-V1_5" | "RSA-PSS" | "ECDSA" | "ED25519" => &["sign", "verify"],
        _ => return Ok(()),
    };
    let Some(Expr {
        kind: ExprKind::Array(items),
        ..
    }) = list
    else {
        return Ok(());
    };
    let known = WEB_ALGORITHMS.iter().find(|name| name.eq_ignore_ascii_case(algorithm));
    let name = known.copied().unwrap_or(algorithm);
    for item in items {
        if let ArrEl::Item(e) = item
            && let Some(usage) = text(Some(e))
            && !allowed.contains(&usage)
        {
            return err_help(
                e.span,
                format!("`{usage}` is not a key usage of {name}"),
                // wrapKey and unwrapKey import, but SpacePress has no such methods.
                format!("use {}", allowed[..2].join(", ")),
            );
        }
    }
    Ok(())
}
