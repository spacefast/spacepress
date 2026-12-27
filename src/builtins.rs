//! Accepted JavaScript built-in overloads. Arity and phase support live here;
//! type/coercion checks stay at the implementation boundary. `None` means refused.

use crate::diag::Diag;
use crate::diag::Span;
use crate::types::IntlKind;

/// A Node built-in module the compiler supplies itself. Nothing is loaded for it: an import is the
/// runtime module object `SpacePress\Node\Module::get(<name>)`, reached through checked JavaScript
/// dispatch in typed TypeScript and imported JavaScript alike (compile/host.rs).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BuiltinModule {
    Crypto,
    Buffer,
    Path,
    QueryString,
    StringDecoder,
    Events,
    Util,
    Zlib,
    /// The byte helpers imported from spacepress/server. This is not a Node module.
    ServerBytes,
}

impl BuiltinModule {
    const ALL: [BuiltinModule; 8] = [
        BuiltinModule::Crypto,
        BuiltinModule::Buffer,
        BuiltinModule::Path,
        BuiltinModule::QueryString,
        BuiltinModule::StringDecoder,
        BuiltinModule::Events,
        BuiltinModule::Util,
        BuiltinModule::Zlib,
    ];

    /// The bare name, which is also the runtime module's name.
    pub const fn name(self) -> &'static str {
        match self {
            BuiltinModule::Crypto => "crypto",
            BuiltinModule::Buffer => "buffer",
            BuiltinModule::Path => "path",
            BuiltinModule::QueryString => "querystring",
            BuiltinModule::StringDecoder => "string_decoder",
            BuiltinModule::Events => "events",
            BuiltinModule::Util => "util",
            BuiltinModule::Zlib => "zlib",
            BuiltinModule::ServerBytes => "spacepress/server.bytes",
        }
    }

    pub const fn specifier(self) -> &'static str {
        match self {
            BuiltinModule::Crypto => "node:crypto",
            BuiltinModule::Buffer => "node:buffer",
            BuiltinModule::Path => "node:path",
            BuiltinModule::QueryString => "node:querystring",
            BuiltinModule::StringDecoder => "node:string_decoder",
            BuiltinModule::Events => "node:events",
            BuiltinModule::Util => "node:util",
            BuiltinModule::Zlib => "node:zlib",
            BuiltinModule::ServerBytes => "spacepress/server.bytes",
        }
    }

    /// The exports SpacePress code may import. A module with none isn't available yet.
    pub const fn exports(self) -> &'static [&'static str] {
        match self {
            BuiltinModule::ServerBytes => &["xxHash32", "deflateSync", "inflateSync", "gzipSync", "gunzipSync"],
            BuiltinModule::Crypto => &[
                "createHash",
                "createHmac",
                "randomBytes",
                "randomUUID",
                "timingSafeEqual",
                "hash",
                "randomInt",
                "randomFillSync",
                "getRandomValues",
                "pbkdf2Sync",
                "pbkdf2",
                "hkdfSync",
                "hkdf",
                "getHashes",
                "getCiphers",
                "constants",
                "generateKeyPairSync",
                "generateKeyPair",
                "createPrivateKey",
                "createPublicKey",
                "createSecretKey",
                "KeyObject",
                "createSign",
                "createVerify",
                "sign",
                "verify",
                "publicEncrypt",
                "privateDecrypt",
                "privateEncrypt",
                "publicDecrypt",
                "createCipheriv",
                "createDecipheriv",
                "webcrypto",
                "subtle",
            ],
            BuiltinModule::Buffer => &["Buffer", "constants", "kMaxLength", "atob", "btoa", "isUtf8", "isAscii"],
            BuiltinModule::Path => &[
                "join",
                "resolve",
                "normalize",
                "relative",
                "dirname",
                "basename",
                "extname",
                "isAbsolute",
                "parse",
                "format",
                "sep",
                "delimiter",
                "posix",
                "toNamespacedPath",
                "_makeLong",
            ],
            BuiltinModule::QueryString => &[
                "parse",
                "decode",
                "stringify",
                "encode",
                "escape",
                "unescape",
                "unescapeBuffer",
            ],
            BuiltinModule::StringDecoder => &["StringDecoder"],
            BuiltinModule::Events => &[
                "EventEmitter",
                "once",
                "getEventListeners",
                "getMaxListeners",
                "setMaxListeners",
                "listenerCount",
                "errorMonitor",
            ],
            BuiltinModule::Util => &[
                "format",
                "inspect",
                "promisify",
                "callbackify",
                "inherits",
                "deprecate",
                "types",
                "isDeepStrictEqual",
                "TextEncoder",
                "TextDecoder",
            ],
            BuiltinModule::Zlib => &[
                "gzipSync",
                "gunzipSync",
                "deflateSync",
                "inflateSync",
                "deflateRawSync",
                "inflateRawSync",
                "unzipSync",
                "gzip",
                "gunzip",
                "deflate",
                "inflate",
                "deflateRaw",
                "inflateRaw",
                "unzip",
                "constants",
                "codes",
                "crc32",
            ],
        }
    }

    /// `name` among the exports, or a located refusal naming the closest one.
    pub fn export(self, name: &str, span: Span) -> Result<&'static str, Diag> {
        let exports = self.exports();
        if let Some(f) = exports.iter().find(|f| **f == name) {
            return Ok(f);
        }
        if self == BuiltinModule::Path && name == "win32" {
            return Err(
                Diag::new(span, "`node:path.win32` is unavailable: SpacePress runs on Linux")
                    .help("use the POSIX methods of node:path"),
            );
        }
        if self == BuiltinModule::Zlib && (name.starts_with("create") || name.to_lowercase().contains("brotli")) {
            return Err(
                Diag::new(span, format!("`node:zlib.{name}` is unavailable in SpacePress code"))
                    .help("use gzipSync, gunzipSync, deflateSync or inflateSync"),
            );
        }
        let d = Diag::new(
            span,
            format!("\"{}\" has no `{name}` in SpacePress code", self.specifier()),
        );
        Err(match crate::diag::suggest(name, exports.iter().copied()) {
            Some(s) => d.help(format!("did you mean `{s}`?")),
            None => d.help(format!(
                "SpacePress compiles {} from {} to PHP",
                exports.join(", "),
                self.specifier()
            )),
        })
    }
}

/// The one lookup for Node built-in modules, shared by `import ... from` and `require(...)`:
/// `node:x` or the bare `x`, as Node resolves a core module before any package.
pub fn module(spec: &str) -> Option<BuiltinModule> {
    let name = spec.strip_prefix("node:").unwrap_or(spec);
    BuiltinModule::ALL
        .into_iter()
        .find(|m| m.name() == name && !m.exports().is_empty())
}

#[derive(Clone, Copy)]
pub enum Phase {
    Evaluator,
    Emitter,
    Runtime,
}

impl Phase {
    const ALL: [Phase; 3] = [Phase::Evaluator, Phase::Emitter, Phase::Runtime];

    /// Where the phase's code runs, to finish "isn't supported ..." and "works ...".
    fn place(self) -> &'static str {
        match self {
            Phase::Evaluator => "while the config is evaluated",
            Phase::Emitter => "in compiled TypeScript",
            Phase::Runtime => "in installed JavaScript at run time",
        }
    }
}

#[derive(Clone, Copy)]
pub struct Arity {
    pub min: usize,
    pub max: usize,
}

#[derive(Clone, Copy)]
pub struct Contract {
    pub overload: &'static str,
    pub evaluator: Option<Arity>,
    pub emitter: Option<Arity>,
    pub runtime: Option<Arity>,
}

impl Contract {
    fn accepted(&self, phase: Phase) -> Option<Arity> {
        match phase {
            Phase::Evaluator => self.evaluator,
            Phase::Emitter => self.emitter,
            Phase::Runtime => self.runtime,
        }
    }
}

const fn arity(min: usize, max: usize) -> Option<Arity> {
    Some(Arity { min, max })
}
const VARIADIC: usize = usize::MAX;

/// Surface is `global`, a namespace, or an instance family (`string`, `array`, ...).
/// The runtime column describes checked JavaScript dispatch as well as typed helpers.
const fn overload(
    overload: &'static str,
    evaluator: Option<Arity>,
    emitter: Option<Arity>,
    runtime: Option<Arity>,
) -> Contract {
    Contract {
        overload,
        evaluator,
        emitter,
        runtime,
    }
}

/// The built-in Error constructors SpacePress models: callable, constructible, extendable, and
/// `instanceof` targets. The one list for the evaluator, the compiler and (through the generated
/// `Builtins::ERROR_CONSTRUCTORS`) the PHP runtime.
pub const ERROR_CONSTRUCTORS: &[&str] = &["Error", "TypeError", "RangeError", "SyntaxError", "ReferenceError"];

// Columns: surface, names, overload, evaluator arity, emitter arity, runtime arity.
#[rustfmt::skip]
pub const CONTRACTS: &[(&str, &[&str], Contract)] = &[
    ("spacepress", &["collection", "table"], overload("fields: object, options?: object", arity(1, 2), None, None)),
    ("spacepress", &["extend"], overload("target: \"posts\" | \"pages\" | \"users\", options?: object", arity(1, 2), None, None)),
    ("spacepress", &["global"], overload("fields: object, options?: object", arity(1, 3), None, None)),
    ("spacepress", &["defineRelations"], overload("schema: object, relations: function", arity(2, 2), None, None)),
    ("spacepress", &["ref"], overload("kind: Collection | () => Collection", arity(1, 1), None, None)),
    ("spacepress", &["store"], overload("options: object", arity(1, 1), None, None)),
    ("spacepress", &["product", "productCategory", "productTag", "order"], overload("options?: object", arity(0, 1), None, None)),
    ("spacepress", &["taxonomy"], overload("fields?: object, options?: object", arity(0, 2), None, None)),
    ("spacepress", &["terms"], overload("taxonomy: Taxonomy | () => Taxonomy", arity(1, 1), None, None)),
    ("spacepress", &["defineConfig", "env", "agent", "adminScreen", "defineView", "adminWidget", "adminDashboard", "item"], overload("one configuration or environment name", arity(1, 1), None, None)),
    ("spacepress", &["query", "mutation"], overload("options: object, handler: function", arity(2, 2), None, None)),
    ("spacepress", &["job"], overload("optionsOrHandler, handler?: function", arity(1, 2), None, None)),
    ("spacepress", &["cron"], overload("schedule: string, handler: function", arity(2, 2), None, None)),
    ("spacepress", &["files"], overload("options: object", arity(1, 2), None, None)),
    ("spacepress", &["relation"], overload("options?: object", arity(0, 1), None, None)),
    ("wp", &["action", "filter"], overload("hook: string, optionsOrHandler, handler?: function", arity(2, 3), None, None)),
    ("field", &["text", "slug", "media"], overload("options?: object", arity(0, 1), None, None)),
    ("field", &["integer", "number", "boolean", "date", "timestamp", "json", "email", "url", "richText"], overload("no arguments", arity(0, 0), None, None)),
    ("field", &["file", "upload"], overload("bucket: FileBucket", arity(1, 1), None, None)),
    ("field", &["select"], overload("options: string[]", arity(1, 1), None, None)),
    ("field", &["group", "repeater", "blocks"], overload("fields: object", arity(1, 1), None, None)),
    ("field", &["attestation"], overload("options: object", arity(1, 1), None, None)),
    ("column", &["optional", "localized", "many", "unique", "defaultNow"], overload("no runtime arguments", arity(0, 0), None, None)),
    ("column", &["searchable"], overload("on?: boolean", arity(0, 1), None, None)),
    ("column", &["access", "showIf", "ui", "min", "max", "pattern", "validate", "default", "onUpdate", "$default", "$onUpdate", "was", "column", "alias", "onDelete", "reverse"], overload("one value or callback", arity(1, 1), None, None)),
    ("column", &["references"], overload("target: function, options?: object", arity(1, 2), None, None)),
    ("constructor", &["HttpError"], overload("runtime-only status: number, code: string, message: string, details?: object", None, arity(3, 4), None)),
    ("constructor", &["Response"], overload("runtime-only body?: string | null, init?: { status?: number; headers?: Record<string, string> }", None, arity(0, 2), None)),
    ("Response", &["json"], overload("runtime-only data: unknown, init?: { status?: number; headers?: Record<string, string> }", None, arity(1, 2), None)),
    ("db", &["insert", "update", "delete"], overload("collection: static registered Collection reference", None, arity(1, 1), None)),
    ("db.builder", &["values", "set"], overload("one values or changes object", None, arity(1, 1), None)),
    ("db.builder", &["where"], overload("one filter object; updates require set(...) first", None, arity(1, 1), None)),
    ("db.builder", &["returning"], overload("no arguments", None, arity(0, 0), None)),
    ("global", &["String", "Number", "Boolean"], overload("value?: unknown", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("global", &["BigInt"], overload("value: bigint|number|string|boolean", arity(1, 1), arity(1, 1), arity(1, 1))),
    ("BigInt", &["asIntN", "asUintN"], overload("bits: number, value: bigint", arity(2, 2), arity(2, 2), arity(2, 2))),
    ("bigint", &["toString"], overload("radix?: number (2..36)", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("bigint", &["valueOf"], overload("no arguments", arity(0, 0), arity(0, 0), arity(0, 0))),
    ("bigint", &["toLocaleString"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("global", &["parseInt"], overload("text: string, radix?: number; other than base 10/powers of two: safe integers only", arity(1, 2), arity(1, 2), arity(0, 2))),
    ("global", &["parseFloat"], overload("text: string", arity(1, 1), arity(1, 1), arity(0, 1))),
    ("global", &["isFinite", "isNaN"], overload("value?: unknown", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("global", &["encodeURI", "encodeURIComponent", "decodeURI", "decodeURIComponent"], overload("text: string", arity(1, 1), arity(1, 1), arity(1, 1))),
    ("global", &["structuredClone"], overload("value: data", None, arity(1, 1), arity(1, 1))),
    ("global", ERROR_CONSTRUCTORS, overload("message?: string; options without cause", arity(0, 2), arity(0, 1), arity(0, 2))),
    ("Math", &["min", "max", "hypot"], overload("...values: number[]", arity(0, VARIADIC), arity(0, VARIADIC), arity(0, VARIADIC))),
    ("Math", &["floor", "ceil", "abs", "sqrt", "trunc", "round"], overload("value: number", arity(0, 1), arity(1, 1), arity(0, 1))),
    ("Math", &["sign", "log", "exp", "log2", "log10", "log1p", "expm1", "sin", "cos", "tan", "asin", "acos", "atan", "sinh", "cosh", "tanh", "asinh", "acosh", "atanh", "cbrt", "clz32"], overload("value: number", arity(0, 1), arity(1, 1), arity(0, 1))),
    ("Math", &["pow", "atan2", "imul"], overload("a: number, b: number", arity(0, 2), arity(2, 2), arity(0, 2))),
    ("Math", &["random"], overload("no arguments", None, arity(0, 0), arity(0, 0))),
    ("Date", &["now"], overload("no arguments", None, arity(0, 0), arity(0, 0))),
    ("Date", &["UTC"], overload("year: number, month?: number, day?: number, hours?: number, minutes?: number, seconds?: number, ms?: number", None, arity(1, 7), arity(0, VARIADIC))),
    ("Date", &["parse"], overload("text: string", None, arity(1, 1), arity(0, 1))),
    ("Intl", &["DateTimeFormat", "NumberFormat", "Collator"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("constructor", &["Intl.DateTimeFormat", "Intl.NumberFormat", "Intl.Collator", "Intl.PluralRules"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("Object", &["keys", "values", "entries"], overload("value: object", arity(1, 1), arity(1, 1), arity(1, 1))),
    ("Object", &["fromEntries"], overload("entries: [key, value][]", arity(1, 1), arity(1, 1), arity(1, 1))),
    ("Object", &["hasOwn"], overload("receiver: data, key: propertyKey (evaluator: primitive)", arity(2, 2), arity(2, 2), arity(2, 2))),
    ("Object", &["defineProperty"], overload("target: plain object | function, key: string | symbol (run time only), descriptor: data or accessor descriptor", arity(3, 3), None, arity(3, 3))),
    ("Object", &["getOwnPropertyDescriptor"], overload("build time only: target: object | function | primitive, key: string", arity(2, 2), None, None)),
    ("Object", &["getPrototypeOf"], overload("target: plain object | compiled class instance | prototype (checked JavaScript only)", None, None, arity(1, 1))),
    ("Object", &["create"], overload("prototype: null | Object.prototype | a class's prototype (checked JavaScript at run time; no properties argument at build time), properties?: descriptors", arity(1, 2), None, arity(1, 2))),
    ("Object", &["getOwnPropertyDescriptors"], overload("target: plain object | compiled class instance (checked JavaScript only)", None, None, arity(1, 1))),
    ("Object", &["is"], overload("left: unknown, right: unknown (checked JavaScript only)", None, None, arity(2, 2))),
    ("Object", &["freeze"], overload("checked JavaScript only: freeze a plain object or return a primitive", None, None, arity(0, VARIADIC))),
    ("Object", &["assign"], overload("build time only in typed code; checked JavaScript also at run time: target: object | function (build time) | object or array (run time), ...sources: object", arity(1, VARIADIC), None, arity(1, VARIADIC))),
    ("Reflect", &["ownKeys"], overload("target: object or array (checked JavaScript only)", None, None, arity(1, 1))),
    ("Array", &["isArray"], overload("value?: unknown", arity(0, 1), arity(1, 1), arity(0, 1))),
    ("Array", &["from"], overload("source: iterable | {length: number}, mapper?: function, thisArg?: unknown", arity(1, 3), arity(1, 3), arity(1, 3))),
    ("Array", &["of"], overload("...values: unknown[]", None, None, arity(0, VARIADIC))),
    ("String", &["raw"], overload("template: { raw: string[] }, ...substitutions: unknown[]", arity(1, VARIADIC), arity(1, VARIADIC), arity(1, VARIADIC))),
    ("String", &["fromCharCode", "fromCodePoint"], overload("...codes: number[]; a result with an unpaired surrogate is refused", arity(0, VARIADIC), arity(0, VARIADIC), arity(0, VARIADIC))),
    ("Number", &["isInteger", "isFinite"], overload("value?: unknown", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("Number", &["isNaN"], overload("value?: unknown", None, None, arity(0, 1))),
    ("Number", &["parseInt"], overload("text: string, radix?: number; other than base 10/powers of two: safe integers only", None, arity(1, 2), arity(0, 2))),
    ("Number", &["parseFloat"], overload("text: string", None, arity(1, 1), arity(0, 1))),
    ("JSON", &["stringify"], overload("value: data, replacer?: null|undefined, space?: number|string", arity(1, 3), arity(1, 3), arity(0, 3))),
    ("JSON", &["parse"], overload("text: string, reviver?: null|undefined", arity(1, 2), arity(1, 2), arity(1, 2))),
    ("console", &["log", "info", "warn", "error", "debug"], overload("...values: unknown[]", None, arity(0, VARIADIC), arity(0, VARIADIC))),
    ("string", &["toLowerCase", "toUpperCase", "trim", "trimStart", "trimEnd", "toString"], overload("no arguments", arity(0, 0), arity(0, 0), arity(0, 0))),
    ("string", &["includes", "startsWith", "endsWith"], overload("search: string, position?: number", arity(1, 2), arity(1, 2), arity(0, 2))),
    ("string", &["slice"], overload("start?: number, end?: number", arity(0, 2), arity(0, 2), arity(0, 2))),
    ("string", &["split"], overload("separator: string, limit?: number", arity(1, 2), arity(0, 2), arity(0, 2))),
    ("string", &["repeat"], overload("count: number", arity(1, 1), arity(1, 1), arity(0, 1))),
    ("string", &["replace", "replaceAll"], overload("pattern: string|RegExp, replacement: string|function (evaluator: string)", arity(2, 2), arity(2, 2), arity(2, 2))),
    ("string", &["concat"], overload("...values: string[]", None, arity(0, VARIADIC), arity(0, VARIADIC))),
    ("string", &["indexOf", "lastIndexOf"], overload("search: string, position?: number", None, arity(1, 2), arity(0, 2))),
    ("string", &["substr"], overload("start?: number, length?: number (checked JavaScript only)", None, None, arity(0, 2))),
    ("string", &["substring"], overload("start?: number, end?: number", None, arity(0, 2), arity(0, 2))),
    ("string", &["padStart", "padEnd"], overload("target: number, fill?: string", None, arity(1, 2), arity(1, 2))),
    ("string", &["charAt"], overload("index?: number", None, arity(0, 1), arity(0, 1))),
    ("string", &["normalize"], overload("form?: \"NFC\" | \"NFD\" | \"NFKC\" | \"NFKD\"", None, arity(0, 1), arity(0, 1))),
    ("string", &["at"], overload("index: number", None, arity(1, 1), arity(0, 1))),
    ("string", &["charCodeAt"], overload("index?: number", None, None, arity(0, 1))),
    ("string", &["match"], overload("pattern: RegExp", None, arity(1, 1), arity(0, 1))),
    ("string", &["localeCompare"], overload("that: string, locales?: string | string[], options?: object", None, arity(1, 3), arity(0, 3))),
    ("number", &["toFixed"], overload("digits?: number (0..100)", None, arity(0, 1), arity(0, 1))),
    ("number", &["toLocaleString"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("global", &["RegExp"], overload("pattern?: string|RegExp, flags?: string (evaluator: strings)", arity(1, 2), arity(0, 2), arity(0, 2))),
    ("constructor", &["RegExp"], overload("pattern?: string|RegExp, flags?: string (evaluator: strings)", arity(1, 2), arity(0, 2), arity(0, 2))),
    ("constructor", &["Date"], overload("value?: unknown | (year, month, day?, hours?, minutes?, seconds?, ms?)", None, arity(0, 7), arity(0, VARIADIC))),
    ("constructor", ERROR_CONSTRUCTORS, overload("message?: string; options without cause", arity(0, 2), arity(0, 2), arity(0, 2))),
    ("constructor", &["Map", "Set"], overload("entries?: iterable (evaluator: array of static data; read-only)", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("constructor", &["WeakMap", "WeakSet"], overload("entries?: iterable of object keys (evaluator: none)", arity(0, 0), None, arity(0, 1))),
    ("constructor", &["Symbol"], overload("refused: Symbol is not a constructor; call Symbol(description)", None, None, None)),
    ("global", &["Symbol"], overload("description?: unknown", arity(0, 1), None, arity(0, 1))),
    ("Symbol", &["for"], overload("key: string", arity(1, 1), None, arity(0, 1))),
    ("Symbol", &["keyFor"], overload("symbol: symbol", arity(1, 1), None, arity(0, 1))),
    ("symbol", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("weakmap", &["get", "has", "delete"], overload("key: object", None, None, arity(0, 1))),
    ("weakmap", &["set"], overload("key: object, value: unknown", None, None, arity(0, 2))),
    ("weakset", &["add", "has", "delete"], overload("value: object", None, None, arity(0, 1))),
    ("constructor", &["Promise"], overload("executor: (resolve, reject) => void", None, arity(1, 1), arity(1, 1))),
    ("constructor", &["ReadableStream", "WritableStream"], overload("source?: object, strategy?: { highWaterMark }; imported JavaScript only", None, None, arity(0, 2))),
    ("constructor", &["TransformStream"], overload("transformer?: object; imported JavaScript only", None, None, arity(0, 1))),
    ("Promise", &["resolve", "reject"], overload("value?: unknown", None, arity(0, 1), arity(0, 1))),
    ("Promise", &["all", "allSettled", "any", "race"], overload("values: iterable", None, arity(1, 1), arity(1, 1))),
    ("Promise", &["withResolvers"], overload("no arguments", None, arity(0, 0), arity(0, 0))),
    ("promise", &["then"], overload("onFulfilled?: function, onRejected?: function", None, arity(0, 2), arity(0, 2))),
    ("promise", &["catch", "finally"], overload("callback?: function", None, arity(0, 1), arity(0, 1))),
    ("generator", &["next", "return", "throw"], overload("value?: unknown", None, None, arity(0, 1))),
    ("number", &["toString"], overload("decimal; checked JavaScript: radix 2..36", arity(0, 0), arity(0, 0), arity(0, 1))),
    ("array", &["map", "filter", "find", "findIndex", "some", "every", "flatMap", "forEach"], overload("callback: function (thisArg: checked JavaScript at run time only)", arity(1, 1), arity(1, 1), arity(1, 2))),
    ("array", &["findLast", "findLastIndex"], overload("callback: function (thisArg: checked JavaScript at run time only)", None, arity(1, 1), arity(1, 2))),
    ("array", &["reduce"], overload("callback: function, initial?: unknown", arity(1, 2), arity(1, 2), arity(1, 2))),
    ("array", &["includes", "indexOf"], overload("value: unknown, from?: number", arity(1, 2), arity(1, 2), arity(0, 2))),
    ("array", &["lastIndexOf"], overload("value: unknown, from?: number", None, arity(1, 2), arity(0, 2))),
    ("array", &["join"], overload("separator?: string", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("array", &["slice"], overload("start?: number, end?: number", arity(0, 2), arity(0, 2), arity(0, 2))),
    ("array", &["concat", "push"], overload("...values: unknown[]", arity(0, VARIADIC), arity(0, VARIADIC), arity(0, VARIADIC))),
    ("array", &["unshift"], overload("...values: unknown[]", None, arity(0, VARIADIC), arity(0, VARIADIC))),
    ("array", &["pop", "shift", "reverse", "toReversed"], overload("no arguments; JavaScript dispatch ignores extra arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("array", &["sort", "toSorted"], overload("compare?: function; V8 TimSort call order", arity(0, 1), arity(0, 1), arity(0, 1))),
    ("array", &["flat"], overload("depth?: 0 | 1 | null (typed; undefined defaults to 1); depth?: number (checked JavaScript)", None, arity(0, 1), arity(0, 1))),
    ("array", &["fill"], overload("value: unknown, start?: number, end?: number", None, arity(1, 3), arity(1, 3))),
    ("array", &["splice"], overload("start: number, deleteCount?: number, ...values: unknown[]", None, arity(1, VARIADIC), arity(0, VARIADIC))),
    ("array", &["at"], overload("index: number", None, arity(1, 1), arity(0, 1))),
    ("date", &["toISOString", "toJSON", "getTime", "valueOf", "toString", "toDateString", "toTimeString", "toUTCString", "toGMTString", "getFullYear", "getYear", "getMonth", "getDate", "getDay", "getHours", "getMinutes", "getSeconds", "getMilliseconds", "getTimezoneOffset", "getUTCFullYear", "getUTCMonth", "getUTCDate", "getUTCDay", "getUTCHours", "getUTCMinutes", "getUTCSeconds", "getUTCMilliseconds"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("date", &["setTime", "setYear", "setMilliseconds", "setUTCMilliseconds", "setDate", "setUTCDate"], overload("value: number", None, arity(1, 1), arity(0, VARIADIC))),
    ("date", &["setSeconds", "setUTCSeconds", "setMonth", "setUTCMonth"], overload("first: number, second?: number", None, arity(1, 2), arity(0, VARIADIC))),
    ("date", &["setMinutes", "setUTCMinutes", "setFullYear", "setUTCFullYear"], overload("first: number, second?: number, third?: number", None, arity(1, 3), arity(0, VARIADIC))),
    ("date", &["setHours", "setUTCHours"], overload("hours: number, min?: number, sec?: number, ms?: number", None, arity(1, 4), arity(0, VARIADIC))),
    ("date", &["toLocaleString", "toLocaleDateString", "toLocaleTimeString"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("array", &["toLocaleString"], overload("locales?: string | string[], options?: object", None, arity(0, 2), arity(0, 2))),
    ("regex", &["test"], overload("text: string", None, arity(1, 1), arity(0, 1))),
    ("regex", &["exec"], overload("text: string", None, arity(1, 1), arity(0, 1))),
    ("set", &["has"], overload("value: unknown", arity(1, 1), arity(1, 1), arity(0, VARIADIC))),
    ("set", &["add", "delete"], overload("value: unknown", None, arity(1, 1), arity(0, 1))),
    ("map", &["get", "has"], overload("key: unknown", arity(1, 1), arity(1, 1), arity(0, 1))),
    ("map", &["delete"], overload("key: unknown", None, arity(1, 1), arity(0, 1))),
    ("map", &["set"], overload("key: unknown, value: unknown", None, arity(2, 2), arity(0, 2))),
    ("set", &["clear", "keys", "values", "entries"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("map", &["clear", "keys", "values", "entries"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("set", &["forEach"], overload("callback: function, thisArg?: unknown", None, arity(1, 2), arity(1, 2))),
    ("map", &["forEach"], overload("callback: function, thisArg?: unknown", None, arity(1, 2), arity(1, 2))),
    ("array", &["keys", "values", "entries"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("iterator", &["next"], overload("no arguments", None, None, arity(0, VARIADIC))),
    ("constructor", &["AbortController"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("abortcontroller", &["abort"], overload("reason?: unknown", None, arity(0, 1), arity(0, 1))),
    ("abortsignal", &["throwIfAborted"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("abortsignal", &["addEventListener", "removeEventListener"], overload("type: \"abort\", listener: function, options?: { once?: boolean } | boolean", None, arity(2, 3), arity(2, 3))),
    ("abortsignal", &["dispatchEvent"], overload("refused: synthetic events are not modeled", None, None, None)),
    ("AbortSignal", &["abort"], overload("reason?: unknown", None, arity(0, 1), arity(0, 1))),
    ("AbortSignal", &["timeout"], overload("ms: number; fires only while the request waits", None, arity(1, 1), arity(1, 1))),
    ("AbortSignal", &["any"], overload("signals: AbortSignal[]", None, arity(1, 1), arity(1, 1))),
    ("global", &["setTimeout"], overload("callback: function, delay?: number, ...args; runs only while the request waits", None, arity(1, VARIADIC), arity(1, VARIADIC))),
    ("global", &["clearTimeout"], overload("id?: number", None, arity(0, 1), arity(0, 1))),
    ("constructor", &["URL"], overload("url: string|URL, base?: string|URL; WHATWG URL Standard", None, arity(1, 2), arity(1, 2))),
    ("constructor", &["URLSearchParams"], overload("init?: string | [name, value][] | Record<string, string>", None, arity(0, 1), arity(0, 1))),
    ("URL", &["canParse", "parse"], overload("url: string|URL, base?: string|URL", None, arity(1, 2), arity(1, 2))),
    ("url", &["toString", "toJSON"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("urlsearchparams", &["get", "getAll"], overload("name: string", None, arity(1, 1), arity(1, 1))),
    ("urlsearchparams", &["has", "delete"], overload("name: string, value?: string", None, arity(1, 2), arity(1, 2))),
    ("urlsearchparams", &["append", "set"], overload("name: string, value: string", None, arity(2, 2), arity(2, 2))),
    ("urlsearchparams", &["sort", "toString", "keys", "values", "entries"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("urlsearchparams", &["forEach"], overload("callback: function (thisArg refused)", None, arity(1, 1), arity(1, 2))),
    ("URL", &["createObjectURL", "revokeObjectURL"], overload("refused: blob URLs need a document", None, None, None)),
    ("string", &["valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("number", &["valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("array", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("regex", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("set", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("map", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("object", &["hasOwnProperty", "propertyIsEnumerable"], overload("key: propertyKey (checked JavaScript only)", None, None, arity(0, 1))),
    ("object", &["constructor", "isPrototypeOf", "toLocaleString", "__defineGetter__", "__defineSetter__", "__lookupGetter__", "__lookupSetter__", "__proto__"], overload("inherited Object prototype properties are unsupported", None, None, None)),
    ("object", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("boolean", &["toString", "valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),
    ("function", &["call"], overload("thisArg?: unknown, ...arguments: unknown[]", None, None, arity(0, VARIADIC))),
    ("function", &["apply"], overload("thisArg?: unknown, arguments?: array-like", None, None, arity(0, 2))),
    ("function", &["bind"], overload("thisArg?: unknown, ...arguments: unknown[]", None, None, arity(0, VARIADIC))),
    ("function", &["valueOf"], overload("no semantic arguments", None, None, arity(0, VARIADIC))),

    ("string", &["trimLeft", "trimRight"], overload("no arguments", None, arity(0, 0), arity(0, VARIADIC))),
    ("string", &["toLocaleLowerCase", "toLocaleUpperCase"], overload("locales?: string | string[]", None, arity(0, 1), arity(0, VARIADIC))),
    ("string", &["codePointAt"], overload("index?: number", None, arity(0, 1), arity(0, VARIADIC))),
    ("string", &["matchAll", "search"], overload("pattern: string|RegExp (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("string", &["isWellFormed", "toWellFormed"], overload("no arguments (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("number", &["toExponential", "toPrecision"], overload("digits?: number", None, arity(0, 1), arity(0, VARIADIC))),
    ("array", &["reduceRight"], overload("callback: function, initial?: unknown (checked JavaScript only)", None, None, arity(1, VARIADIC))),
    ("array", &["toSpliced"], overload("start?: number, deleteCount?: number, ...values: unknown[] (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("array", &["with"], overload("index: number, value: unknown (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("array", &["copyWithin"], overload("target: number, start?: number, end?: number (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("set", &["difference", "intersection", "isSubsetOf", "isSupersetOf", "isDisjointFrom", "symmetricDifference", "union"], overload("other: Set | Map | { size, has, keys } (checked JavaScript only)", None, None, arity(1, VARIADIC))),
    ("iterator", &["map", "filter", "flatMap", "take", "drop", "toArray", "reduce", "forEach", "some", "every", "find"], overload("as Iterator.prototype has it (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("iterator", &["return"], overload("as an iterator helper has it (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("Object", &["groupBy"], overload("items: iterable, callback: function (checked JavaScript only)", None, None, arity(2, VARIADIC))),
    ("Map", &["groupBy"], overload("items: iterable, callback: function (checked JavaScript only)", None, None, arity(2, VARIADIC))),
    ("Object", &["getOwnPropertyNames", "getOwnPropertySymbols", "isFrozen"], overload("value: unknown (checked JavaScript only)", None, None, arity(1, VARIADIC))),
    ("Object", &["defineProperties"], overload("target: plain object, descriptors: object (checked JavaScript only)", None, None, arity(2, VARIADIC))),
    ("Reflect", &["has"], overload("target: object, key: propertyKey (checked JavaScript only)", None, None, arity(2, VARIADIC))),
    ("Reflect", &["apply"], overload("target: function, thisArg: unknown, arguments: array-like (checked JavaScript only)", None, None, arity(3, VARIADIC))),
    ("Array", &["fromAsync"], overload("source: async iterable | iterable | array-like, mapper?: function, thisArg?: unknown (checked JavaScript only)", None, None, arity(1, VARIADIC))),
    ("Number", &["isSafeInteger"], overload("value?: unknown (checked JavaScript only)", None, None, arity(0, VARIADIC))),
    ("Math", &["fround"], overload("value: number (checked JavaScript only)", None, None, arity(0, VARIADIC))),

    ("string", &["anchor", "big", "blink", "bold", "fontcolor", "fontsize", "fixed", "italics", "link", "small", "strike", "sub", "sup"], overload("unimplemented native methods are refused", None, None, None)),
    ("regex", &["compile"], overload("unimplemented native methods are refused", None, None, None)),
    ("date", &["toTemporalInstant"], overload("unimplemented native methods are refused", None, None, None)),
    ("map", &["getOrInsert", "getOrInsertComputed"], overload("unimplemented native methods are refused", None, None, None)),
    ("function", &["toString"], overload("unimplemented native methods are refused", None, None, None)),
    ("intl", &["formatRange", "formatRangeToParts", "selectRange"], overload("unimplemented native methods are refused", None, None, None)),
    ("Math", &["f16round"], overload("unimplemented native methods are refused", None, None, None)),
];

/// A comparator that subtracts the same numeric key of its two parameters, as
/// `(a, b) => a - b` or `(a, b) => b.rank - a.rank`: the key path and whether it is descending.
/// The runtime then sorts by keys read once (Js::sortComparator) whenever that gives the result
/// calling the comparator would.
pub fn sort_key(f: &crate::ir::Func) -> Option<(Vec<String>, bool)> {
    use crate::ir::{BinOp, Expr, ExprKind, FnBody, Pat, Stmt};
    fn path(e: &Expr) -> Option<(&str, Vec<String>)> {
        match &e.kind {
            ExprKind::Ident(name) => Some((name, Vec::new())),
            ExprKind::Member {
                obj,
                prop,
                optional: false,
                ..
            } => {
                let (name, mut keys) = path(obj)?;
                keys.push(prop.clone());
                Some((name, keys))
            }
            ExprKind::As(e, _) | ExprKind::NonNull(e) => path(e),
            _ => None,
        }
    }
    if f.is_async || f.is_generator || f.params.len() != 2 || f.params.iter().any(|p| p.default.is_some() || p.rest) {
        return None;
    }
    let (Pat::Id(a, _), Pat::Id(b, _)) = (&f.params[0].pat, &f.params[1].pat) else {
        return None;
    };
    let expr = match &f.body {
        FnBody::Expr(e) => e,
        FnBody::Block(stmts) => match stmts.as_slice() {
            [Stmt::Return(Some(e), _)] => e,
            _ => return None,
        },
    };
    let ExprKind::Binary(BinOp::Sub, left, right) = &expr.kind else {
        return None;
    };
    let (ln, lp) = path(left)?;
    let (rn, rp) = path(right)?;
    if lp != rp {
        return None;
    }
    if ln == a && rn == b {
        Some((lp, false))
    } else if ln == b && rn == a {
        Some((lp, true))
    } else {
        None
    }
}

/// The string values an `Intl` option accepts, for the options with a fixed set.
fn intl_option_values(kind: IntlKind, name: &str) -> Option<&'static [&'static str]> {
    use IntlKind::{Collator, DateTimeFormat as Date, NumberFormat as Number};
    Some(match (kind, name) {
        (Date, "dateStyle" | "timeStyle") => &["full", "long", "medium", "short"],
        (Date, "weekday" | "era" | "dayPeriod") => &["long", "short", "narrow"],
        (Date, "year" | "day" | "hour" | "minute" | "second") => &["numeric", "2-digit"],
        (Date, "month") => &["numeric", "2-digit", "long", "short", "narrow"],
        (Date, "hourCycle") => &["h11", "h12", "h23", "h24"],
        (Date, "formatMatcher") => &["basic", "best fit"],
        (Number, "style") => &["decimal", "percent", "currency", "unit"],
        (Number, "currencyDisplay") => &["symbol", "narrowSymbol", "code", "name"],
        (Number, "currencySign") => &["standard", "accounting"],
        (Number, "unitDisplay") => &["short", "long", "narrow"],
        (Number, "notation") => &["standard", "scientific", "engineering", "compact"],
        (Number, "compactDisplay") => &["short", "long"],
        (Number, "signDisplay") => &["auto", "always", "never", "exceptZero", "negative"],
        (Number, "roundingIncrement") => &[
            "1", "2", "5", "10", "20", "25", "50", "100", "200", "250", "500", "1000", "2000", "2500", "5000",
        ],
        (Number, "roundingMode") => &[
            "ceil",
            "floor",
            "expand",
            "trunc",
            "halfCeil",
            "halfFloor",
            "halfExpand",
            "halfTrunc",
            "halfEven",
        ],
        (Number, "trailingZeroDisplay") => &["auto", "stripIfInteger"],
        (Collator, "usage") => &["sort", "search"],
        (Collator, "sensitivity") => &["base", "accent", "case", "variant"],
        (Collator, "caseFirst") => &["upper", "lower", "false"],
        _ => return None,
    })
}

/// A misspelled value in a literal `Intl` options object. JavaScript throws there, but a caller may
/// catch that, so it is a hint. A later spread or computed key can replace the options before it.
pub fn intl_option_hint(kind: IntlKind, options: Option<&crate::ir::ArrEl>) -> Option<(Span, String)> {
    use crate::ir::{ArrEl, ExprKind, Prop, PropKey};
    let Some(ArrEl::Item(options)) = options else {
        return None;
    };
    let ExprKind::Object(props) = &options.kind else {
        return None;
    };
    props
        .iter()
        .rev()
        .map_while(|prop| match prop {
            Prop::KV(PropKey::Static(name), value) => Some((name, value)),
            _ => None,
        })
        .find_map(|(name, value)| {
            let (text, near) = match &value.kind {
                // JavaScript converts "05" to 5, so text is left to the runtime.
                ExprKind::Str(_) if name == "roundingIncrement" => return None,
                ExprKind::Str(text) => (text.clone(), true),
                ExprKind::Num(n) if *n > 5000.0 => (n.to_string(), false),
                ExprKind::Num(n) => (n.floor().to_string(), false),
                _ => return None,
            };
            let accepted = intl_option_values(kind, name).filter(|accepted| !accepted.contains(&text.as_str()))?;
            // The closest number by spelling isn't advice.
            let help = match crate::diag::suggest(&text, accepted.iter().copied()).filter(|_| near) {
                Some(value) => format!("did you mean `{value}`?"),
                None => format!("use one of: {}", accepted.join(", ")),
            };
            Some((
                value.span,
                format!("`{text}` isn't a value of the Intl option `{name}`; {help}"),
            ))
        })
}

pub fn check_date_literal(_args: &[crate::ir::ArrEl], _span: Span) -> Result<(), Diag> {
    Ok(())
}

pub fn contains_typed_date(ty: &crate::types::Ty) -> bool {
    crate::types::any_part(ty, &|t| *t == crate::types::Ty::Date)
}

pub fn check_string_coercion_type(ty: &crate::types::Ty, span: Span) -> Result<(), Diag> {
    use crate::types::Ty;
    // Array elements join into the string, so a function anywhere in them is converted too,
    // including below a recursive alias (`type R = [R[], () => string]`).
    fn function(ty: &Ty, seen: &mut Vec<usize>) -> bool {
        match ty {
            Ty::Fn(..) => true,
            Ty::Rec { id, .. } => {
                !seen.contains(id) && {
                    seen.push(*id);
                    function(&ty.unfold(), seen)
                }
            }
            Ty::Array(t) | Ty::NonEmptyArray(t) => function(t, seen),
            Ty::Tuple(items) | Ty::ArrayLiteral(items) | Ty::Union(items) => items.iter().any(|t| function(t, seen)),
            _ => false,
        }
    }
    if function(ty, &mut Vec::new()) {
        return Err(Diag::new(span, "function string coercion isn't supported")
            .help("pass an explicit string; function source text is not preserved"));
    }
    Ok(())
}

pub fn check_json_serialization_type(ty: &crate::types::Ty, span: Span) -> Result<(), Diag> {
    use crate::types::{Ty, any_part};
    // Whether a value of `ty` can be callable, looking through recursive aliases at its top
    // (`toJSON: N` where `type N = { toJSON: N } | (() => string)`).
    fn callable(ty: &Ty, seen: &mut Vec<usize>) -> bool {
        match ty {
            Ty::Fn(..) | Ty::Unknown | Ty::Dynamic => true,
            Ty::Union(items) => items.iter().any(|t| callable(t, seen)),
            Ty::Rec { id, .. } if !seen.contains(id) => {
                seen.push(*id);
                callable(&ty.unfold(), seen)
            }
            _ => false,
        }
    }
    let custom = |ty: &Ty| {
        any_part(ty, &|t| {
            matches!(t, Ty::Obj(fields) | Ty::ObjLiteral(fields) if fields.iter().any(|(key, (ty, _))| {
                key == "toJSON" && callable(ty, &mut Vec::new())
            }))
        })
    };
    let html = |ty: &Ty| any_part(ty, &|t| *t == Ty::Html);
    if html(ty) {
        return Err(Diag::new(span, "rendered JSX can't be serialized as JSON")
            .help("JSX renders only inside components; return the data, and render it in a component"));
    }
    if contains_typed_date(ty) {
        return Err(Diag::new(span, "typed Dates require explicit JSON serialization")
            .help("call toISOString() or toJSON() before JSON.stringify or returning a Date from an action"));
    }
    if custom(ty) {
        Err(Diag::new(span, "custom toJSON callbacks aren't supported")
            .help("serialize the callback's result explicitly before JSON.stringify or returning data from an action"))
    } else {
        Ok(())
    }
}

pub const UNSAFE_RADIX: &str = "parseInt with this radix requires a safe integer result";

pub fn check_parse_int_literals(args: &[crate::ir::ArrEl], span: Span) -> Result<(), Diag> {
    use crate::ir::{ArrEl, ExprKind, UnOp};
    let Some(ArrEl::Item(text)) = args.first() else {
        return Ok(());
    };
    let ExprKind::Str(text) = &text.kind else {
        return Ok(());
    };
    let radix = match args.get(1) {
        None => 0,
        Some(ArrEl::Item(expr)) => match &expr.kind {
            ExprKind::Undefined | ExprKind::Null => 0,
            ExprKind::Num(n) => crate::num::to_int32(*n),
            ExprKind::Unary(UnOp::Neg, expr) => match expr.kind {
                ExprKind::Num(n) => crate::num::to_int32(-n),
                _ => return Ok(()),
            },
            _ => return Ok(()),
        },
        _ => return Ok(()),
    };
    if crate::num::parse_int(text, radix).is_none() {
        return Err(Diag::new(span, UNSAFE_RADIX).help("use base 10, a power-of-two base, or a safe integer result"));
    }
    Ok(())
}

pub fn check_power(_a: f64, _b: f64, _span: Span) -> Result<(), Diag> {
    Ok(())
}

pub fn check_transcendental_literals(_method: &str, _args: &[crate::ir::ArrEl], _span: Span) -> Result<(), Diag> {
    Ok(())
}

pub fn check_power_literals(_args: &[crate::ir::ArrEl], _span: Span) -> Result<(), Diag> {
    Ok(())
}

pub fn contract(surface: &str, name: &str) -> Option<Contract> {
    // One entry per `(surface, name)`; `CONTRACTS` lists each pair once (checked when the PHP arities render).
    static INDEX: std::sync::LazyLock<std::collections::HashMap<(&str, &str), Contract>> =
        std::sync::LazyLock::new(|| {
            CONTRACTS
                .iter()
                .flat_map(|(surface, names, c)| names.iter().map(move |name| ((*surface, *name), *c)))
                .collect()
        });
    INDEX.get(&(surface, name)).copied()
}

/// Static functions Node has and checked JavaScript doesn't: calling one throws when PHP runs.
const MISSING_STATICS: &[(&str, &[&str])] = &[
    (
        "Object",
        &[
            "isExtensible",
            "isSealed",
            "preventExtensions",
            "seal",
            "setPrototypeOf",
        ],
    ),
    (
        "Reflect",
        &[
            "construct",
            "defineProperty",
            "deleteProperty",
            "get",
            "getOwnPropertyDescriptor",
            "getPrototypeOf",
            "isExtensible",
            "preventExtensions",
            "set",
            "setPrototypeOf",
        ],
    ),
    ("Intl", &["getCanonicalLocales", "supportedValuesOf"]),
];

/// Whether `owner.name(...)` on a JavaScript global is a function of Node's that throws when PHP runs.
pub fn missing_static(owner: &str, name: &str) -> bool {
    match contract(owner, name) {
        Some(c) => c.runtime.is_none(),
        None => MISSING_STATICS
            .iter()
            .any(|(surface, names)| *surface == owner && names.contains(&name)),
    }
}

/// The types of `CONTRACTS` whose names are methods of a JavaScript value. The others are globals and
/// SpacePress's own builders.
const VALUE_TYPES: &[&str] = &[
    "string",
    "number",
    "bigint",
    "boolean",
    "symbol",
    "function",
    "object",
    "array",
    "regex",
    "date",
    "set",
    "map",
    "weakset",
    "weakmap",
    "iterator",
    "generator",
    "promise",
    "intl",
    "url",
    "urlsearchparams",
    "abortsignal",
    "abortcontroller",
];

/// The type whose method `name` is, when no value in checked JavaScript has a method of that name
/// unless the code made one itself.
pub fn missing_method(name: &str) -> Option<&'static str> {
    // `x.constructor(...)` calls the class an object came from.
    if name == "constructor" {
        return None;
    }
    let mut missing = None;
    for (surface, names, c) in CONTRACTS {
        if VALUE_TYPES.contains(surface) && names.contains(&name) {
            if c.runtime.is_some() {
                return None;
            }
            missing = missing.or(Some(*surface));
        }
    }
    missing
}

/// What to write instead of a method that no phase supports, or not typed code.
pub fn instead(surface: &str, name: &str) -> Option<&'static str> {
    Some(match (surface, name) {
        ("set", "union") => "`b` must be a Set or Map: write `new Set([...a, ...b.keys()])`",
        ("set", "intersection") => {
            "`b` must be a Set or Map: write `new Set(a.size <= b.size ? [...a].filter((v) => b.has(v)) : [...b.keys()].filter((v) => a.has(v)))`"
        }
        ("set", "difference") => "`b` must be a Set or Map: write `new Set([...a].filter((v) => !b.has(v)))`",
        ("set", "symmetricDifference") => {
            "`b` must be a Set or Map: write `new Set([...a, ...b.keys()].filter((v) => !a.has(v) || !b.has(v)))`"
        }
        ("set", "isSubsetOf") => "`b` must be a Set or Map: write `[...a].every((v) => b.has(v))`",
        ("set", "isSupersetOf") => "`b` must be a Set or Map: write `[...b.keys()].every((v) => a.has(v))`",
        ("set", "isDisjointFrom") => "`b` must be a Set or Map: write `![...a].some((v) => b.has(v))`",
        (
            "string",
            "anchor" | "big" | "blink" | "bold" | "fixed" | "fontcolor" | "fontsize" | "italics" | "link" | "small"
            | "strike" | "sub" | "sup",
        ) => "render the text with JSX, such as `<b>{text}</b>`; JSX escapes it, and this method does not",
        _ => return None,
    })
}

pub fn check(surface: &str, name: &str, count: usize, phase: Phase, span: Span) -> Result<(), Diag> {
    let Some(c) = contract(surface, name) else {
        return Ok(());
    };
    if matches!(phase, Phase::Evaluator) && surface == "Date" && name == "now" {
        return Err(Diag::new(
            span,
            "`Date.now()` isn't available while the config is evaluated (builds must be repeatable)",
        )
        .code(crate::diag::Code::BuildTimeClock)
        .help("compute the time in a hook or use timestamp().defaultNow()"));
    }
    let Some(accepted) = c.accepted(phase) else {
        // No argument count would be accepted here, so don't blame the arguments.
        let message = format!("`{surface}.{name}` isn't supported {}", phase.place());
        let places: Vec<_> = Phase::ALL
            .into_iter()
            .filter(|phase| c.accepted(*phase).is_some())
            .map(Phase::place)
            .collect();
        return Err(Diag::new(span, message).help(match instead(surface, name) {
            Some(instead) => instead.to_string(),
            None if places.is_empty() => c.overload.to_string(),
            None => format!("it works {}: {}", places.join(" and "), c.overload),
        }));
    };
    if (accepted.min..=accepted.max).contains(&count) {
        return Ok(());
    }
    let message = format!("unsupported overload of `{surface}.{name}` ({count} arguments)");
    Err(Diag::new(span, message).help(format!("accepted contract: {}", c.overload)))
}

/// Whether a group without captures tries to match nothing only after everything longer. JavaScript drops a
/// repetition that took nothing and PCRE keeps it, which is the same then: both go on from the same place. An
/// alternative or a lazy quantifier can try nothing first, and PCRE would stop there.
fn empty_last(body: &str) -> bool {
    let body = body.strip_prefix("?:").unwrap_or(body);
    let mut in_class = false;
    let mut before = ' ';
    let mut chars = body.chars();
    while let Some(c) = chars.next() {
        match c {
            '\\' => {
                chars.next();
                before = ' ';
                continue;
            }
            '[' => in_class = true,
            ']' => in_class = false,
            '|' if !in_class => return false,
            '?' if !in_class && matches!(before, '*' | '+' | '?' | '}') => return false,
            _ => {}
        }
        before = if in_class { ' ' } else { c };
    }
    true
}

/// How long a class range of surrogates only is at the start of `rest`, such as `\u{D800}-\u{DFFF}`.
fn surrogate_range(rest: &str) -> Option<usize> {
    fn half(text: &str) -> Option<(usize, u32)> {
        let text = text.strip_prefix("\\u")?;
        let (length, hex) = match text.strip_prefix('{') {
            Some(braced) => {
                let hex = braced.split_once('}')?.0;
                (hex.len() + 4, hex)
            }
            None => (6, text.get(..4)?),
        };
        let code = u32::from_str_radix(hex, 16).ok()?;
        (0xd800..=0xdfff).contains(&code).then_some((length, code))
    }
    let (first, low) = half(rest)?;
    let (second, high) = half(rest[first..].strip_prefix('-')?)?;
    (low <= high).then_some(first + 1 + second)
}

/// Whether every match of a group's text takes at least one character. `^` and `$` hold on empty text, so asking
/// whether it matches that covers them. What else only looks around is left out, because it can't add a match.
fn consuming_group_body(body: &str) -> bool {
    let body = if let Some(named) = body.strip_prefix("?<") {
        let Some((_, body)) = named.split_once('>') else {
            return false;
        };
        body
    } else {
        body.strip_prefix("?:").unwrap_or(body)
    };
    let mut kept = String::new();
    let mut in_class = false;
    // Open groups, and for each whether it only looks around.
    let mut groups: Vec<bool> = Vec::new();
    let mut looking = 0;
    let mut chars = body.char_indices();
    while let Some((at, c)) = chars.next() {
        let mut part = String::from(c);
        let mut closes = false;
        match c {
            '\\' => {
                let Some((_, next)) = chars.next() else { return false };
                if !in_class && matches!(next, 'k' | '1'..='9') {
                    return false;
                }
                part.push(next);
                if !in_class && matches!(next, 'b' | 'B') {
                    part.clear();
                }
            }
            '[' => in_class = true,
            ']' => in_class = false,
            '(' if !in_class => {
                let looks = ["?=", "?!", "?<=", "?<!"]
                    .iter()
                    .any(|kind| body[at + 1..].starts_with(kind));
                groups.push(looks);
                looking += usize::from(looks);
            }
            ')' if !in_class => closes = groups.pop().unwrap_or(false),
            _ => {}
        }
        if looking == 0 {
            kept.push_str(&part);
        }
        if closes {
            looking -= 1;
            if looking == 0 {
                kept.push_str("(?:)");
            }
        }
    }
    regex::Regex::new(&kept).is_ok_and(|re| !re.is_match(""))
}

/// ECMAScript EscapeRegExpPattern, used by source and string conversion.
pub fn regex_source(pattern: &str) -> String {
    if pattern.is_empty() {
        return "(?:)".into();
    }
    let mut out = String::new();
    let mut escaped = false;
    let mut in_class = false;
    for c in pattern.chars() {
        let line = match c {
            '\n' => Some("\\n"),
            '\r' => Some("\\r"),
            '\u{2028}' => Some("\\u2028"),
            '\u{2029}' => Some("\\u2029"),
            _ => None,
        };
        if let Some(line) = line {
            if escaped {
                out.pop();
            }
            out.push_str(line);
            escaped = false;
            continue;
        }
        if !escaped {
            match c {
                '[' => in_class = true,
                ']' => in_class = false,
                '/' if !in_class => out.push('\\'),
                _ => {}
            }
        }
        out.push(c);
        escaped = c == '\\' && !escaped;
    }
    out
}

pub fn check_regex_literals(args: &[crate::ir::ArrEl], span: Span) -> Result<(), Diag> {
    use crate::ir::{ArrEl, ExprKind};
    let Some(ArrEl::Item(pattern)) = args.first() else {
        return Ok(());
    };
    let ExprKind::Str(pattern) = &pattern.kind else {
        return Ok(());
    };
    let flags = match args.get(1) {
        None => "",
        Some(ArrEl::Item(flags)) => match &flags.kind {
            ExprKind::Str(flags) => flags,
            ExprKind::Undefined => "",
            _ => return Ok(()),
        },
        _ => return Ok(()),
    };
    check_regex(pattern, flags, span)
}

/// Refuse engine-specific capture retention rather than emulate a regex engine.
pub fn check_regex(pattern: &str, flags: &str, span: Span) -> Result<(), Diag> {
    let bytes = pattern.as_bytes();
    let mut stack = Vec::new();
    let mut captures = 0;
    let mut in_class = false;
    let mut class_dash = false;
    let mut i = 0;
    while i < bytes.len() {
        match bytes[i] {
            b'\\' => {
                if in_class
                    && bytes
                        .get(i + 1)
                        .is_some_and(|c| matches!(c, b'd' | b'D' | b'w' | b'W' | b's' | b'S'))
                    && (class_dash || bytes.get(i + 2) == Some(&b'-'))
                {
                    return Err(
                        Diag::new(span, "character-class escapes adjacent to hyphens aren't supported")
                            .help("escape a literal hyphen with \\- or spell out the character range"),
                    );
                }
                if bytes.get(i + 1) == Some(&b'u') {
                    let rest = &pattern[i + 2..];
                    let braced = flags.contains('u') && rest.starts_with('{');
                    let hex = if braced {
                        rest.strip_prefix('{')
                            .and_then(|s| s.split_once('}'))
                            .map(|(hex, _)| hex)
                    } else {
                        rest.get(..4)
                    };
                    if let Some(cp) = hex.and_then(|hex| u32::from_str_radix(hex, 16).ok())
                        && (0xd800..=0xdfff).contains(&cp)
                        && in_class
                        && flags.contains('u')
                    {
                        let paired = !braced
                            && cp <= 0xdbff
                            && pattern.get(i + 6..i + 8) == Some("\\u")
                            && pattern
                                .get(i + 8..i + 12)
                                .and_then(|hex| u32::from_str_radix(hex, 16).ok())
                                .is_some_and(|lo| (0xdc00..=0xdfff).contains(&lo));
                        if paired {
                            i += 12;
                            class_dash = false;
                            continue;
                        }
                        // Text here is UTF-8, which holds no half of a pair, so a range of them matches nothing.
                        if let Some(length) = surrogate_range(&pattern[i..]) {
                            i += length;
                            class_dash = false;
                            continue;
                        }
                        return Err(Diag::new(
                            span,
                            "lone surrogate escapes in regex character classes aren't supported",
                        )
                        .help("use a Unicode scalar character or a valid surrogate pair with the u flag"));
                    }
                }
                class_dash = false;
                if flags.contains('u') && bytes.get(i + 1).is_some_and(|c| matches!(c, b'p' | b'P')) {
                    let rest = &pattern[i + 2..];
                    let Some(inner) = rest.strip_prefix('{').and_then(|s| s.split_once('}')).map(|(a, _)| a) else {
                        return Err(Diag::new(span, "invalid Unicode property escape"));
                    };
                    if inner.is_empty() {
                        return Err(Diag::new(span, "invalid Unicode property escape"));
                    }
                    i += 2 + 1 + inner.len() + 1;
                    continue;
                }
                i += 1;
            }
            b'[' => {
                in_class = true;
                class_dash = false;
            }
            b']' => {
                in_class = false;
                class_dash = false;
            }
            b'-' if in_class => class_dash = true,
            b'(' if !in_class => {
                let tail = &pattern[i + 1..];
                let special = tail.starts_with('?');
                let named = tail.starts_with("?<") && !tail.starts_with("?<=") && !tail.starts_with("?<!");
                if tail.starts_with('*')
                    || special && !named && !["?:", "?=", "?!", "?<=", "?<!"].iter().any(|p| tail.starts_with(p))
                {
                    return Err(Diag::new(span, "this regex group syntax isn't supported")
                        .help("use JavaScript capture, noncapturing or lookaround groups"));
                }
                stack.push((captures, i));
                if !special || named {
                    captures += 1;
                }
            }
            b')' if !in_class => {
                if let Some((before, start)) = stack.pop() {
                    if captures == before {
                        if bytes.get(i + 1).is_some_and(|b| matches!(b, b'*' | b'+' | b'?' | b'{'))
                            && !consuming_group_body(&pattern[start + 1..i])
                            && !(matches!(bytes.get(i + 1), Some(b'*' | b'?')) && empty_last(&pattern[start + 1..i]))
                        {
                            return Err(
                                Diag::new(span, "quantified regex groups must have a provably nonempty body")
                                    .help("make each group iteration consume a character or remove its quantifier"),
                            );
                        }
                    } else {
                        if pattern[start + 1..].starts_with("?<=") || pattern[start + 1..].starts_with("?<!") {
                            return Err(Diag::new(span, "capturing lookbehind isn't supported")
                                .help("use noncapturing lookbehind or match the prefix outside the assertion"));
                        }
                        // JavaScript clears the captures inside a group each time it repeats, and PCRE keeps
                        // them. A group that is the only capture itself is set anew each time in both, unless
                        // its own text refers back to it.
                        let body = &pattern[start + 1..i];
                        let itself = captures == before + 1 && (!body.starts_with('?') || body.starts_with("?<"));
                        let refers = pattern
                            .as_bytes()
                            .windows(2)
                            .any(|w| w[0] == b'\\' && matches!(w[1], b'1'..=b'9' | b'k'));
                        if bytes.get(i + 1).is_some_and(|b| matches!(b, b'*' | b'+' | b'{'))
                            && !(itself && !refers && consuming_group_body(body))
                        {
                            return Err(
                                Diag::new(span, "repeated regex groups containing captures aren't supported")
                                    .help("remove the capture or repeat the captured text outside the group"),
                            );
                        }
                        if bytes.get(i + 1) == Some(&b'?') && !consuming_group_body(&pattern[start + 1..i]) {
                            return Err(Diag::new(
                                span,
                                "optional regex groups containing captures must have a nonempty body",
                            )
                            .help("remove the optional group or require a nonempty capture"));
                        }
                    }
                }
            }
            _ => class_dash = false,
        }
        i += 1;
    }
    Ok(())
}

#[derive(Clone, Copy)]
pub struct ArrayMutation {
    /// Arguments whose values become receiver elements (excluding index/count arguments).
    inserted_start: usize,
    inserted_limit: Option<usize>,
}

impl ArrayMutation {
    pub fn inserted<T>(self, args: &[T]) -> &[T] {
        let start = self.inserted_start.min(args.len());
        let end = self
            .inserted_limit
            .map_or(args.len(), |n| start.saturating_add(n).min(args.len()));
        &args[start..end]
    }
}

pub fn array_mutation(name: &str) -> Option<ArrayMutation> {
    let (inserted_start, inserted_limit) = match name {
        "push" | "unshift" => (0, None),
        "splice" => (2, None),
        "fill" => (0, Some(1)),
        "pop" | "shift" | "sort" | "reverse" | "copyWithin" => (0, Some(0)),
        _ => return None,
    };
    Some(ArrayMutation {
        inserted_start,
        inserted_limit,
    })
}

/// `new Boolean(x)`, `new String(x)` and `new Number(x)` create wrapper objects (a
/// `new Boolean(false)` is truthy); SpacePress has primitives only, so they're refused.
pub fn wrapper_object_refusal(g: &str, span: Span) -> Diag {
    Diag::new(
        span,
        format!("`new {g}(...)` creates a wrapper object, which isn't supported"),
    )
    .help(format!(
        "call `{g}(value)` without `new` for a primitive {}",
        match g {
            "Boolean" => "boolean",
            "String" => "string",
            _ => "number",
        }
    ))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fmt::Write;

    #[test]
    fn runtime_contract_is_current() {
        let mut php = String::from(
            "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePress;\n\n// Generated from src/builtins.rs; UPDATE_BUILTINS=1 cargo test --lib builtins::tests\nfinal class Builtins {\n\n",
        );
        let quoted: Vec<String> = ERROR_CONSTRUCTORS.iter().map(|name| format!("'{name}'")).collect();
        writeln!(
            php,
            "\t/** The built-in Error constructors (src/builtins.rs ERROR_CONSTRUCTORS). */\n\tpublic const ERROR_CONSTRUCTORS = [{}];\n",
            quoted.join(", ")
        )
        .unwrap();
        php.push_str("\tprivate const ARITIES = [\n");
        let mut keys = std::collections::HashSet::new();
        for (surface, names, c) in CONTRACTS {
            assert!(!c.overload.is_empty());
            for name in *names {
                let key = format!("{surface}.{name}");
                assert!(keys.insert(key.clone()), "duplicate {key}");
                let bounds = c.runtime.map_or("null".into(), |a| {
                    format!(
                        "[{}, {}]",
                        a.min,
                        if a.max == VARIADIC {
                            "PHP_INT_MAX".into()
                        } else {
                            a.max.to_string()
                        }
                    )
                });
                writeln!(php, "\t\t'{key}' => {bounds},").unwrap();
            }
        }
        php.push_str("\t];\n\n\tpublic static function has(string $surface, string $name): bool {\n\t\t$key = $surface . '.' . $name;\n\t\tif (!array_key_exists($key, self::ARITIES)) {\n\t\t\treturn false;\n\t\t}\n\t\tif (null === self::ARITIES[$key]) {\n\t\t\tthrow new JsError('Unsupported built-in ' . $key, 'TypeError');\n\t\t}\n\t\treturn true;\n\t}\n\n\tpublic static function check(string $surface, string $name, int $count): void {\n\t\t$key = $surface . '.' . $name;\n\t\tif (!array_key_exists($key, self::ARITIES)) {\n\t\t\treturn;\n\t\t}\n\t\t$arity = self::ARITIES[$key];\n\t\tif (null === $arity || $count < $arity[0] || $count > $arity[1]) {\n\t\t\tthrow new JsError(null === $arity ? 'Unsupported built-in ' . $key : 'Unsupported overload of ' . $key . ' (' . $count . ' arguments)', 'TypeError');\n\t\t}\n\t}\n}\n");
        let php = crate::php_layout::format(&php);
        let path = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("runtime/SpacePress/Builtins.php");
        if std::env::var_os("UPDATE_BUILTINS").is_some() {
            std::fs::write(&path, &php).unwrap();
        }
        assert_eq!(
            std::fs::read_to_string(path).unwrap(),
            php,
            "regenerate the runtime contract"
        );
    }

    #[test]
    fn a_method_is_missing_only_when_no_value_has_one_of_its_name() {
        assert_eq!(missing_method("bold"), Some("string"));
        assert_eq!(missing_method("formatRange"), Some("intl"));
        // Dates, arrays and numbers have toLocaleString; functions alone lack toString.
        // `response.text()` and `rows.where()` share a name with SpacePress's builders.
        for name in [
            "toLocaleString",
            "toString",
            "search",
            "union",
            "constructor",
            "ownMethod",
            "text",
            "where",
            "json",
        ] {
            assert_eq!(missing_method(name), None, "{name}");
        }
        assert!(missing_static("Reflect", "construct"));
        assert!(missing_static("Object", "getOwnPropertyDescriptor"));
        assert!(!missing_static("Object", "groupBy"));
        assert!(!missing_static("Object", "ownMethod"));
    }

    #[test]
    fn unicode_property_escapes_work_in_regex_checks() {
        assert!(consuming_group_body(r"?:\p{L}"));
        assert!(consuming_group_body(r"?<word>\p{Script=Latin}"));
        assert!(consuming_group_body(r"?:\p{Assigned}"));
        assert!(consuming_group_body(r"?:\P{Nd}"));
        check_regex(r"(?:\p{L})+", "u", Span::NONE).unwrap();
        check_regex(r"(?:\p{Script=Latin})+", "u", Span::NONE).unwrap();
        check_regex(r"(?<word>\p{Script=Latin})?", "u", Span::NONE).unwrap();
    }
}
