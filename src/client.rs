//! The typed client (§7): `sp/_generated/client/types.ts` (generated interfaces),
//! `sp/_generated/client/schema.ts` (the `SCHEMA` descriptor the runtime reads), and the client
//! itself from the handwritten TypeScript in `runtime/client/`, which `build.rs` joins.

use crate::schema::{Access, ColType, Collection, Column, RelKind, Schema, upper_first};
use crate::types::Ty;
use indexmap::IndexMap;
use std::collections::{HashMap, HashSet};
use std::fmt::Write as _;

/// "posts" → "Post", "shopping_list" → "ShoppingListItem"? No: singularize the last word only.
pub fn type_name(name: &str) -> String {
    let words: Vec<String> = name
        .split(['_', '-'])
        .filter(|w| !w.is_empty())
        .flat_map(split_camel)
        .collect();
    let n = words.len();
    let mut out = String::new();
    for (i, w) in words.iter().enumerate() {
        let w = if i + 1 == n { singular(w) } else { w.clone() };
        out.push_str(&upper_first(&w));
    }
    if out.is_empty() { "Row".into() } else { out }
}

fn split_camel(w: &str) -> Vec<String> {
    let mut out = vec![String::new()];
    for c in w.chars() {
        if c.is_ascii_uppercase() && !out.last().expect("word").is_empty() {
            out.push(String::new());
        }
        out.last_mut().expect("word").push(c);
    }
    out
}

fn singular(w: &str) -> String {
    let lower = w.to_ascii_lowercase();
    if lower.ends_with("ies") && w.len() > 3 {
        format!("{}y", &w[..w.len() - 3])
    } else if lower.ends_with("sses") || lower.ends_with("xes") || lower.ends_with("ches") || lower.ends_with("shes") {
        w[..w.len() - 2].to_string()
    } else if lower.ends_with('s') && !lower.ends_with("ss") && w.len() > 1 {
        w[..w.len() - 1].to_string()
    } else {
        w.to_string()
    }
}

fn lit(s: &str) -> String {
    serde_json::to_string(s).expect("string")
}

/// A safe TS property key.
fn key(k: &str) -> String {
    let ident = k
        .chars()
        .next()
        .is_some_and(|c| c.is_ascii_alphabetic() || c == '_' || c == '$')
        && k.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '$');
    if ident { k.to_string() } else { lit(k) }
}

/// Which shape a type describes: a row as read, an insert, or a patch (§4.3: in a patched group,
/// sub-fields the viewer can't read or can't set keep their stored values, so they may be omitted).
#[derive(Clone, Copy, PartialEq, Eq)]
enum Mode {
    Read,
    Insert,
    Patch,
}

impl From<bool> for Mode {
    fn from(insert: bool) -> Self {
        if insert { Mode::Insert } else { Mode::Read }
    }
}

/// The value type, before nullability. Sub-field objects follow the mode's optionality.
fn value_ts(c: &Column, mode: impl Into<Mode>) -> String {
    value_ts_with(c, mode, &crate::types::json_ty)
}

fn value_ts_with(c: &Column, mode: impl Into<Mode>, json_type: &dyn Fn(&Column) -> Ty) -> String {
    let insert = mode.into();
    let enum_union = |e: &Vec<String>| e.iter().map(|v| lit(v)).collect::<Vec<_>>().join(" | ");
    match c.ty {
        // The client uploads a file before it runs the action, and sends a stored one's reference.
        ColType::File if c.purpose.is_some() && insert == Mode::Insert => {
            "Blob | { readonly ref?: string } | string".into()
        }
        ColType::Integer | ColType::Real | ColType::Media | ColType::File => "number".into(),
        ColType::Boolean => "boolean".into(),
        ColType::Text => match &c.enum_values {
            Some(e) => enum_union(e),
            None => "string".into(),
        },
        ColType::Email | ColType::Url | ColType::Slug | ColType::RichText | ColType::Timestamp | ColType::Date => {
            "string".into()
        }
        ColType::Json => ty_ts(&crate::types::json_wire_type(&json_type(c)), &[]),
        ColType::MediaList | ColType::RefList => "number[]".into(),
        ColType::Select => format!(
            "({})[]",
            c.enum_values.as_ref().map(enum_union).unwrap_or("string".into())
        ),
        ColType::Group => fields_ts_with(c.fields.as_ref().expect("fields"), insert, json_type),
        ColType::Repeater => format!(
            "{}[]",
            fields_ts_with(c.fields.as_ref().expect("fields"), insert, json_type)
        ),
        ColType::Blocks => {
            let items: Vec<String> = c
                .layouts
                .as_ref()
                .expect("layouts")
                .iter()
                .map(|(name, fields)| {
                    let inner = fields_ts_with(fields, insert, json_type);
                    let body = inner
                        .strip_prefix("{ ")
                        .and_then(|s| s.strip_suffix(" }"))
                        .unwrap_or("");
                    if body.trim().is_empty() || inner == "{}" {
                        format!("{{ layout: {} }}", lit(name))
                    } else {
                        format!("{{ layout: {}; {} }}", lit(name), body.trim())
                    }
                })
                .collect();
            format!("({})[]", items.join(" | "))
        }
        ColType::Attestation => match insert {
            Mode::Read => "{ by: number | null; at: string; revision: number | null; current: boolean }".into(),
            Mode::Insert | Mode::Patch => "{ by?: number | null; at?: string }".into(),
        },
    }
}

fn col_ts(c: &Column, mode: impl Into<Mode>) -> String {
    col_ts_with(c, mode, &crate::types::json_ty)
}

fn col_ts_with(c: &Column, mode: impl Into<Mode>, json_type: &dyn Fn(&Column) -> Ty) -> String {
    let v = value_ts_with(c, mode, json_type);
    if c.not_null { v } else { format!("{v} | null") }
}

/// A read rule other than "anyone" can hide the column from a viewer, and hidden keys are removed
/// from rows (phase 2 §4.3), so read types make it optional.
fn may_hide(c: &Column) -> bool {
    c.access.get("read").is_some_and(|r| !r.is_anyone())
}

/// An update rule (or a read rule) can make the viewer's patch leave a sub-field out; so can one
/// anywhere below it, since the runtime then keeps the whole structured value (§4.3).
fn may_keep(c: &Column) -> bool {
    may_hide(c)
        || c.access.contains_key("update")
        || c.fields.as_ref().is_some_and(|f| f.values().any(may_keep))
        || c.layouts
            .as_ref()
            .is_some_and(|l| l.values().any(|f| f.values().any(may_keep)))
}

fn fields_ts(fields: &IndexMap<String, Column>, mode: impl Into<Mode>) -> String {
    fields_ts_with(fields, mode, &crate::types::json_ty)
}

fn fields_ts_with(
    fields: &IndexMap<String, Column>,
    mode: impl Into<Mode>,
    json_type: &dyn Fn(&Column) -> Ty,
) -> String {
    let insert = mode.into();
    if fields.is_empty() {
        return "{}".into();
    }
    let parts: Vec<String> = fields
        .values()
        .map(|f| {
            let optional = match insert {
                Mode::Insert => f.optional_on_insert(),
                Mode::Patch => f.optional_on_insert() || may_keep(f),
                Mode::Read => may_hide(f),
            };
            let opt = if optional { "?" } else { "" };
            format!("{}{opt}: {}", key(&f.name), col_ts_with(f, insert, json_type))
        })
        .collect();
    format!("{{ {} }}", parts.join("; "))
}

/// Which rows a filter value can compare against: the operators per column kind (§3.5).
fn filter_ts(c: &Column) -> String {
    let v = value_ts(c, false);
    if c.ty.is_json_kind() {
        return format!("{v} | null | {{ eq?: {v} | null; ne?: {v} | null; isNull?: true; isNotNull?: true }}");
    }
    if c.ty == ColType::RefList {
        // Never null: a row with no links holds `[]`. `true`/`false` (some link or none) and a filter
        // on the linked rows come from the relation (`collection_types`).
        return "[] | { has?: number; eq?: []; NOT?: { has?: number } }".into();
    }
    if c.ty.is_list_kind() {
        let el = v
            .trim_end_matches("[]")
            .trim_start_matches('(')
            .trim_end_matches(')')
            .to_string();
        return format!("[] | null | {{ has?: {el}; eq?: []; isNull?: true; isNotNull?: true }}");
    }
    let cmp = match c.ty {
        ColType::Timestamp | ColType::Date => "string".to_string(),
        _ => v.clone(),
    };
    let strings = matches!(
        c.ty,
        ColType::Text | ColType::Email | ColType::Url | ColType::Slug | ColType::RichText
    );
    let like = if strings {
        "; like?: string; ilike?: string; notLike?: string; notIlike?: string"
    } else {
        ""
    };
    let list = if v.contains('|') {
        format!("({v})[]")
    } else {
        format!("{v}[]")
    };
    format!(
        "{v} | null | {{ eq?: {v} | null; ne?: {v} | null; gt?: {cmp}; gte?: {cmp}; lt?: {cmp}; lte?: {cmp}; in?: {list}; notIn?: {list}{like}; isNull?: true; isNotNull?: true }}"
    )
}

/// Names the generated client declares as types; a global may not take one.
pub const RESERVED_TYPE_NAMES: &[&str] = &[
    "Id",
    "Role",
    "User",
    "Media",
    "PrivateFile",
    "RevisionSummary",
    "RevisionDiff",
    "Status",
    "Locale",
    "Collections",
    "Globals",
    "Actions",
    "Record",
    "Partial",
    "Pick",
    "Omit",
    "Extract",
    "Exclude",
    "PropertyKey",
    "Promise",
    "Error",
    "Blob",
    "URLSearchParams",
    "FormData",
    "Uint8Array",
    "Headers",
    "Request",
    "RequestInit",
    "Response",
    "SchemaDescriptor",
    "Descriptor",
    "CollectionDescriptors",
    "CollectionKey",
    "Row",
    "Rels",
    "IdOf",
    "Requested",
    "NestedWith",
    "RelationValue",
    "WithValue",
    "RowWith",
    "OptionalKeys",
    "ExactWith",
    "StatusQuery",
    "LocaleQuery",
    "ListQuery",
    "Query",
    "ReadCall",
    "CollectionClient",
    "MediaQuery",
    "MediaClient",
    "FileBucketClient",
    "FilesClient",
    "ActionsClient",
    "GlobalsClient",
    "Session",
    "AuthClient",
    "Client",
    "ClientOptions",
    "AuthOptions",
    "Problem",
    "SpacePressError",
    "Json",
    "Send",
    "Held",
    "Issued",
    "OidcTokens",
    "BrowserGlobals",
];

pub(crate) fn reserved_type_name(name: &str) -> bool {
    RESERVED_TYPE_NAMES.contains(&upper_first(name).as_str())
}

/// The interface name of each kind, global and action. The OpenAPI document names its components
/// with them (`openapi.rs`).
pub(crate) struct ClientNames {
    pub(crate) collections: IndexMap<String, String>,
    pub(crate) globals: IndexMap<String, String>,
    pub(crate) actions: IndexMap<String, String>,
    /// Every type `types.ts` declares for them, `PostInsert` and the like included.
    pub(crate) types: HashSet<String>,
}

fn claim_names(mut name: String, suffixes: &[&str], used: &mut HashSet<String>) -> String {
    while suffixes.iter().any(|suffix| {
        let candidate = format!("{name}{suffix}");
        reserved_type_name(&candidate) || used.contains(&candidate)
    }) {
        name.push_str("Row");
    }
    used.extend(suffixes.iter().map(|suffix| format!("{name}{suffix}")));
    name
}

pub(crate) fn names(schema: &Schema) -> ClientNames {
    let mut out = ClientNames {
        collections: IndexMap::new(),
        globals: IndexMap::new(),
        actions: IndexMap::new(),
        types: HashSet::new(),
    };
    // Names the client had for itself in earlier versions. An app's type keeps the other name it got then.
    let mut taken = HashSet::from([String::from("PageOptions")]);
    if schema.store.is_some() {
        taken.extend(
            [
                "WooCartItem",
                "WooCartTotals",
                "WooAddress",
                "WooShippingPackage",
                "WooCart",
                "WooStoreError",
                "WooCartClient",
            ]
            .map(String::from),
        );
    }
    let mut used = taken.clone();
    for c in schema.collections.values() {
        let suffixes: &[&str] = if c.localized {
            &["", "Insert", "Patch", "With", "Filter", "Order", "Fields"]
        } else {
            &["", "Insert", "Patch", "With", "Filter", "Order"]
        };
        out.collections
            .insert(c.table.clone(), claim_names(type_name(&c.key), suffixes, &mut used));
    }
    for g in schema.globals.values() {
        out.globals.insert(
            g.name.clone(),
            claim_names(upper_first(&g.name), &["", "Patch"], &mut used),
        );
    }
    for a in schema.actions.values() {
        out.actions.insert(
            a.name.clone(),
            claim_names(upper_first(&a.name), &["Input", "Output"], &mut used),
        );
    }
    out.types = used.difference(&taken).cloned().collect();
    out
}

/// A compiler type as TypeScript, without row names (generated ability types).
pub(crate) fn ty_ts_plain(t: &Ty) -> String {
    ty_ts(t, &[])
}

/// A compiler type as TypeScript, for action results. Row-shaped results are named when they match.
fn ty_ts(t: &Ty, rows: &[(String, Ty)]) -> String {
    if let Some((name, _)) = rows.iter().find(|(_, r)| r == t) {
        return name.clone();
    }
    match t {
        Ty::Instance(_, fields) | Ty::Rest(fields) => ty_ts(fields, rows),
        Ty::Num | Ty::FreshNumLit(_) | Ty::Date => "number".into(),
        Ty::NumLit(value) => value.to_string(),
        Ty::Str => "string".into(),
        Ty::StrLit(s) | Ty::FreshStrLit(s) => serde_json::to_string(s).expect("string"),
        Ty::Bool | Ty::FreshBoolLit(_) => "boolean".into(),
        Ty::BoolLit(value) => value.to_string(),
        Ty::Null => "null".into(),
        Ty::Undefined => "undefined".into(),
        Ty::Void => "void".into(),
        Ty::Never => "never".into(),
        Ty::NonEmptyArray(el) => {
            let inner = ty_ts(el, rows);
            format!("[{inner}, ...({inner})[]]")
        }
        Ty::Array(el) => {
            let inner = ty_ts(el, rows);
            if inner.contains(' ') {
                format!("({inner})[]")
            } else {
                format!("{inner}[]")
            }
        }
        Ty::Tuple(ts) | Ty::ArrayLiteral(ts) => {
            format!("[{}]", ts.iter().map(|t| ty_ts(t, rows)).collect::<Vec<_>>().join(", "))
        }
        Ty::Obj(f) | Ty::ObjLiteral(f) if f.is_empty() => "{}".into(),
        Ty::Obj(f) | Ty::ObjLiteral(f) => format!(
            "{{ {} }}",
            f.iter()
                .map(|(k, (t, o))| format!("{}{}: {}", key(k), if *o { "?" } else { "" }, ty_ts(t, rows)))
                .collect::<Vec<_>>()
                .join("; ")
        ),
        // A recursive value takes an index signature: `type N = Record<string, N>` is a circular
        // alias in TypeScript.
        Ty::Map(v) if crate::types::any_part(v, &|t| matches!(t, Ty::Rec { .. })) => {
            format!("{{ [key: string]: {} }}", ty_ts(v, rows))
        }
        Ty::Map(v) => format!("Record<string, {}>", ty_ts(v, rows)),
        Ty::Union(ts) => ts.iter().map(|t| ty_ts(t, rows)).collect::<Vec<_>>().join(" | "),
        Ty::Rec { id, .. } => rec_name(*id),
        _ => "unknown".into(),
    }
}

/// The generated name of recursive alias `id`: its own name, numbered so two modules' aliases of
/// one name can't clash. The `$` keeps it apart from every other generated name: kind, global and
/// built-in names never contain one, action names end in `Input` or `Output`, and the digits after
/// the last `$` are the id, so two aliases never share one either.
fn rec_name(id: usize) -> String {
    let name = crate::types::REC_TYPES
        .with(|t| t.borrow().get(id).map(|(name, _)| name.clone()))
        .unwrap_or_default();
    format!("{name}${id}")
}

/// The name and `export type Inline$0 = ...;` of every recursive alias `s` names, and those their bodies name.
pub(crate) fn rec_types(s: &str, rows: &[(String, Ty)]) -> Vec<(String, String)> {
    let count = || crate::types::REC_TYPES.with(|t| t.borrow().len());
    // Each alias's generated name, by id; aliases are only ever appended.
    let mut names: Vec<String> = (0..count()).map(rec_name).collect();
    let mut wanted: Vec<usize> = (0..names.len()).filter(|id| s.contains(&names[*id])).collect();
    let mut out = Vec::new();
    let mut i = 0;
    while i < wanted.len() {
        let body = crate::types::REC_TYPES.with(|t| t.borrow()[wanted[i]].1.clone());
        // Typing the body can add aliases (a member's present values), so count after it.
        let ts = ty_ts(&crate::types::json_wire_type(&body), rows);
        names.extend((names.len()..count()).map(rec_name));
        let name = names[wanted[i]].clone();
        let line = format!("export type {name} = {ts};\n");
        out.push((name, line));
        for (id, name) in names.iter().enumerate() {
            if !wanted.contains(&id) && ts.contains(name.as_str()) {
                wanted.push(id);
            }
        }
        i += 1;
    }
    out
}

/// `types.ts`, and the names of the recursive aliases in it.
fn types_ts(schema: &Schema, results: &HashMap<String, Ty>) -> (String, Vec<String>) {
    let names = names(schema);
    let mut s = String::from(
        "// Generated by `spacepress build` from spacepress.config.ts. Do not edit.\n// Interfaces for the typed client (sp/_generated/client/index.ts).\n\n",
    );
    s.push_str("export type Id<Kind extends string = string> = number & { readonly __sp_kind?: Kind };\n");
    s.push_str("export type Role = \"guest\" | \"subscriber\" | \"author\" | \"editor\" | \"admin\";\n");
    match schema.collections.values().find(|c| c.auth) {
        Some(c) => {
            let _ = writeln!(
                s,
                "export interface User {{ id: number; name: string; role: Role; member?: {} | null }}",
                names.collections[&c.table]
            );
        }
        None => s.push_str("export interface User { id: number; name: string; role: Role }\n"),
    }
    s.push_str("export interface Media { id: number; url: string; mime: string; size: number; width: number | null; height: number | null; alt: string | null; filename: string; createdAt: string; sizes: Record<string, { url: string; width: number; height: number }>; focal: { x: number; y: number } | null; author: number | null; caption: string }\n");
    s.push_str("export interface PrivateFile { id: number; bucket: string; filename: string; mime: string; size: number; sha256?: string | null; ownerId: number | null; createdAt: string; url: string; ref?: string }\n");
    s.push_str(
        "export interface RevisionSummary { id: number; version: number; op: \"create\" | \"update\" | \"delete\" | \"restore\" | \"purge\"; at: string; user: { id: number; name: string } | null; schemaMigration: string | null; changed: string[] | null }\n",
    );
    s.push_str(
        "export interface RevisionDiff<T = Record<string, unknown>> { from: number; to: number; changes: { field: keyof T & string; from: unknown; to: unknown }[] }\n",
    );
    s.push_str("export type Status = \"draft\" | \"published\" | \"scheduled\"");
    if schema
        .collections
        .values()
        .any(|c| matches!(c.access.get("create"), Some(Access::Contributor(_))))
    {
        s.push_str(" | \"pending\"");
    }
    s.push_str(";\n");
    let _ = writeln!(s, "export type Locale = {};\n", locale_ts(schema));

    for c in schema.collections.values() {
        collection_types(&mut s, c, &names.collections, schema);
    }

    for g in schema.globals.values() {
        let full = &names.globals[&g.name];
        let _ = writeln!(s, "export interface {full} {}", fields_ts(&g.fields, false));
        let patch: Vec<String> = g
            .fields
            .values()
            .map(|f| format!("{}?: {}", key(&f.name), col_ts(f, Mode::Patch)))
            .collect();
        let _ = writeln!(s, "export interface {full}Patch {{ {} }}\n", patch.join("; "));
    }

    let rows: Vec<(String, Ty)> = schema
        .collections
        .values()
        .map(|c| (names.collections[&c.table].clone(), crate::types::row_of(c)))
        .collect();
    for a in schema.actions.values() {
        let n = &names.actions[&a.name];
        let input: Vec<String> = a
            .input
            .values()
            .map(|f| {
                let opt = if f.optional_on_insert() { "?" } else { "" };
                format!("{}{opt}: {}", key(&f.name), col_ts(f, true))
            })
            .collect();
        if input.is_empty() {
            let _ = writeln!(s, "export type {n}Input = Record<string, never>;");
        } else {
            let _ = writeln!(s, "export interface {n}Input {{ {} }}", input.join("; "));
        }
        let out = results
            .get(&a.name)
            .map(|t| ty_ts(&crate::types::json_wire_type(t), &rows))
            .unwrap_or_else(|| "unknown".into());
        let _ = writeln!(s, "export type {n}Output = {out};\n");
    }

    let recursive = rec_types(&s, &rows);
    if !recursive.is_empty() {
        s.extend(recursive.iter().map(|(_, line)| line.as_str()));
        s.push('\n');
    }
    s.push_str("export interface Collections {\n");
    for c in schema.collections.values() {
        let n = &names.collections[&c.table];
        let _ = writeln!(
            s,
            "  {}: {{ row: {n}; insert: {n}Insert; patch: {n}Patch; with: {n}With; filter: {n}Filter; order: {n}Order }};",
            key(&c.key)
        );
    }
    s.push_str("}\n\n/** @deprecated Scheduled for removal alongside `global()`. */\nexport interface Globals {\n");
    for g in schema.globals.values() {
        let full = &names.globals[&g.name];
        let _ = writeln!(s, "  {}: {{ row: {full}; patch: {full}Patch }};", key(&g.name));
    }
    s.push_str("}\n\nexport interface Actions {\n");
    for a in schema.actions.values() {
        let n = &names.actions[&a.name];
        let _ = writeln!(s, "  {}: {{ input: {n}Input; output: {n}Output }};", key(&a.name));
    }
    s.push_str("}\n");
    (s, recursive.into_iter().map(|(name, _)| name).collect())
}

/// The TS type of a collection's primary key (row ids in `translations` and `translationOf`).
fn pk_ts(c: &Collection) -> String {
    c.primary_key()
        .map(|p| value_ts(p, false))
        .unwrap_or_else(|| "number".into())
}

/// The configured locales as a TS union (`never` without `locales`).
fn locale_ts(schema: &Schema) -> String {
    let all: Vec<String> = schema
        .locales
        .as_ref()
        .and_then(|l| l["all"].as_array())
        .map(|a| a.iter().filter_map(|v| v.as_str()).map(lit).collect())
        .unwrap_or_default();
    if all.is_empty() {
        "never".into()
    } else {
        all.join(" | ")
    }
}

fn collection_types(s: &mut String, c: &Collection, names: &IndexMap<String, String>, schema: &Schema) {
    let n = &names[&c.table];
    // Hidden columns (auth's passwordHash, ...) never cross the API, so no client type names them.
    let columns = || c.columns.values().filter(|col| !col.hidden);
    let branded_col_ts = |col: &Column, mode: Mode| -> String {
        if col.primary_key && col.ty == ColType::Integer {
            return format!("Id<{}>", lit(&c.key));
        }
        if let Some(r) = &col.references
            && let Some(target) = schema.collections.get(&r.collection)
        {
            if col.ty == ColType::Integer {
                let id = format!("Id<{}>", lit(&target.key));
                return if col.not_null { id } else { format!("{id} | null") };
            }
            if col.ty == ColType::RefList {
                return format!("Id<{}>[]", lit(&target.key));
            }
        }
        col_ts(col, mode)
    };
    let row: Vec<String> = columns()
        .map(|col| match col.name.as_str() {
            // §7.3: locale → id of every row in the translation group.
            "translations" if c.localized && col.system => {
                format!("translations: Partial<Record<{}, {}>>", locale_ts(schema), pk_ts(c))
            }
            _ => format!(
                "{}{}: {}",
                key(&col.name),
                if may_hide(col) { "?" } else { "" },
                branded_col_ts(col, Mode::Read)
            ),
        })
        .collect();
    let _ = writeln!(s, "export interface {n} {{ {} }}", row.join("; "));
    let mut insert: Vec<String> = columns()
        .filter(|col| !col.auto_increment && !col.derived && !col.read_only)
        .map(|col| {
            // Slugs derive from their source when omitted.
            let opt = col.optional_on_insert() || col.ty == ColType::Slug && col.source.is_some();
            format!(
                "{}{}: {}",
                key(&col.name),
                if opt { "?" } else { "" },
                branded_col_ts(col, Mode::Insert)
            )
        })
        .collect();
    if c.auth {
        // Write-only: accepted on create/update, never returned.
        insert.push("password?: string".into());
    }
    if c.commerce.as_deref() == Some("order") {
        let _ = writeln!(s, "export type {n}Insert = never;");
    } else if c.localized {
        // §7.3: a new row, or a translation joining another row's group. A translation copies every
        // synced (non-localized) column from its group, so those may be omitted there.
        insert.push("translationOf?: undefined".into());
        let _ = writeln!(s, "export interface {n}Fields {{ {} }}", insert.join("; "));
        let synced: Vec<String> = columns()
            .filter(|col| !col.translated() && !col.system && !col.primary_key && Some(&col.name) != c.slug.as_ref())
            .map(|col| lit(&col.name))
            .collect();
        let synced = if synced.is_empty() {
            "never".to_string()
        } else {
            synced.join(" | ")
        };
        let _ = writeln!(
            s,
            "export type {n}Insert = {n}Fields | (Omit<{n}Fields, {synced} | \"translationOf\"> & Partial<Pick<{n}Fields, {synced}>> & {{ translationOf: {} }});",
            pk_ts(c)
        );
    } else {
        let _ = writeln!(s, "export interface {n}Insert {{ {} }}", insert.join("; "));
    }
    // `locale` is fixed per row and `translationOf` only applies on create, so neither is patchable.
    let mut patch: Vec<String> = columns()
        .filter(|col| {
            !(col.auto_increment || col.derived || col.read_only || c.localized && col.system && col.name == "locale")
        })
        .map(|col| format!("{}?: {}", key(&col.name), col_ts(col, Mode::Patch)))
        .collect();
    if c.auth {
        patch.push("password?: string".into());
    }
    if c.commerce.as_deref() == Some("order") {
        let _ = writeln!(s, "export type {n}Patch = never;");
    } else {
        let _ = writeln!(s, "export interface {n}Patch {{ {} }}", patch.join("; "));
    }

    // With: relations (true or nested options) and media columns (true).
    let mut with = Vec::new();
    for r in c.relations.values() {
        with.push(format!(
            "{}?: true | {{ where?: {tn}Filter; orderBy?: {tn}Order; limit?: number; offset?: number; with?: {tn}With }}",
            key(&r.name),
            tn = names[&r.collection]
        ));
    }
    for col in columns() {
        if matches!(col.ty, ColType::Media | ColType::MediaList | ColType::File)
            || (col.ty == ColType::Attestation && col.attestation.as_ref().is_some_and(|a| a.by.is_some()))
        {
            with.push(format!("{}?: true", key(&col.name)));
        }
    }
    let _ = writeln!(s, "export interface {n}With {{ {} }}", with.join("; "));

    // A `ref()` field is both: its id's filter, or a filter on the row it refers to.
    let mut filter: Vec<String> = columns()
        .filter(|col| !col.derived)
        .map(|col| match c.relations.get(&col.name) {
            Some(r) if col.ty == ColType::RefList => format!(
                "{}?: {} | true | false | {}Filter",
                key(&col.name),
                filter_ts(col),
                names[&r.collection]
            ),
            Some(r) => format!(
                "{}?: {} | {}Filter",
                key(&col.name),
                filter_ts(col),
                names[&r.collection]
            ),
            None => format!("{}?: {}", key(&col.name), filter_ts(col)),
        })
        .collect();
    for r in c.relations.values().filter(|r| !c.columns.contains_key(&r.name)) {
        filter.push(format!("{}?: true | {}Filter", key(&r.name), names[&r.collection]));
    }
    filter.push(format!("AND?: {n}Filter[]"));
    filter.push(format!("OR?: {n}Filter[]"));
    filter.push(format!("NOT?: {n}Filter"));
    let _ = writeln!(s, "export interface {n}Filter {{ {} }}", filter.join("; "));

    let order: Vec<String> = columns()
        .filter(|col| !col.ty.is_json_kind() && !col.ty.is_list_kind())
        .map(|col| lit(&col.name))
        .collect();
    let _ = writeln!(
        s,
        "export type {n}Order = Partial<Record<{}, \"asc\" | \"desc\">> | string;",
        if order.is_empty() {
            "never".to_string()
        } else {
            order.join(" | ")
        }
    );
    s.push('\n');
}

/// Column → its `showIf` filter; sub-field conditions nest under `fields` (and `layouts`).
fn show_if(columns: &IndexMap<String, Column>) -> serde_json::Value {
    let mut out = serde_json::Map::new();
    for c in columns.values() {
        let mut entry = serde_json::Map::new();
        if let Some(f) = &c.show_if {
            entry.insert("when".into(), f.clone());
        }
        if let Some(fs) = c
            .fields
            .as_ref()
            .map(show_if)
            .filter(|v| v.as_object().is_some_and(|o| !o.is_empty()))
        {
            entry.insert("fields".into(), fs);
        }
        let layouts: serde_json::Map<String, serde_json::Value> = c
            .layouts
            .iter()
            .flatten()
            .map(|(name, fs)| (name.clone(), show_if(fs)))
            .filter(|(_, v)| v.as_object().is_some_and(|o| !o.is_empty()))
            .collect();
        if !layouts.is_empty() {
            entry.insert("layouts".into(), layouts.into());
        }
        if !entry.is_empty() {
            out.insert(c.name.clone(), entry.into());
        }
    }
    out.into()
}

/// `SCHEMA`: collection → relations/media columns, plus globals and actions (§7).
fn descriptor(schema: &Schema) -> serde_json::Value {
    let mut collections = serde_json::Map::new();
    for c in schema.collections.values() {
        let mut rels = serde_json::Map::new();
        for r in c.relations.values() {
            rels.insert(
                r.name.clone(),
                serde_json::json!({
                    "kind": if r.kind == RelKind::One { "one" } else { "many" },
                    "collection": schema.collections[&r.collection].key,
                    "optional": r.optional,
                }),
            );
        }
        let media: Vec<serde_json::Value> = c
            .columns
            .values()
            .filter(|col| matches!(col.ty, ColType::Media | ColType::MediaList))
            .map(|col| serde_json::json!(col.name))
            .collect();
        let media_multiple: Vec<serde_json::Value> = c
            .columns
            .values()
            .filter(|col| col.ty == ColType::MediaList)
            .map(|col| serde_json::json!(col.name))
            .collect();
        let files: Vec<serde_json::Value> = c
            .columns
            .values()
            .filter(|col| col.ty == ColType::File)
            .map(|col| serde_json::json!(col.name))
            .collect();
        let mut attestations = serde_json::Map::new();
        for col in c.columns.values() {
            if col.ty == ColType::Attestation
                && let Some(target_table) = col.attestation.as_ref().and_then(|a| a.by.as_deref())
                && let Some(target_coll) = schema.collections.get(target_table)
            {
                attestations.insert(col.name.clone(), serde_json::json!(target_coll.key));
            }
        }
        let mut entry = serde_json::json!({
            "path": c.table,
            "primaryKey": c.primary_key().map(|p| p.name.clone()).unwrap_or_else(|| "id".into()),
            "drafts": c.drafts,
            "revisions": c.revisions,
            "rev": c.carries_rev(),
            "softDelete": c.soft_delete,
            "localized": c.localized,
            "relations": rels,
            "media": media,
            "mediaList": media_multiple,
            "files": files,
            "attestations": attestations,
        });
        // The kind's abilities, `<app>/<ability>-list`, `-get`, `-create`, … (runtime
        // `Abilities\Register::collection`). A taxonomy has none: the client uses its REST route.
        if c.taxonomy.is_none() {
            entry["ability"] = serde_json::json!(crate::wordpress::abilities::kebab(&c.table));
        }
        // Editor conditions (§4.3), so a frontend form can mirror the editor; only when present.
        let conditions = show_if(&c.columns);
        if conditions.as_object().is_some_and(|o| !o.is_empty()) {
            entry["showIf"] = conditions;
        }
        collections.insert(c.key.clone(), entry);
    }
    let globals: Vec<serde_json::Value> = schema.globals.keys().map(|g| serde_json::json!(g)).collect();
    let actions: Vec<serde_json::Value> = schema.actions.keys().map(|a| serde_json::json!(a)).collect();
    let kebab = crate::wordpress::abilities::kebab;
    // Each action's ability and how core's run route takes it: GET for a readonly ability, DELETE
    // for a destructive and idempotent one, POST otherwise (the client outside WordPress picks).
    let action_abilities: serde_json::Map<String, serde_json::Value> = schema
        .actions
        .iter()
        .map(|(name, a)| {
            let mut entry = serde_json::json!({ "ability": kebab(name) });
            if a.readonly {
                entry["readonly"] = true.into();
            }
            if a.destructive {
                entry["destructive"] = true.into();
            }
            if a.idempotent || a.readonly {
                entry["idempotent"] = true.into();
            }
            let files = crate::schema::upload_inputs(&a.input);
            if !files.is_empty() {
                entry["files"] = files
                    .into_iter()
                    .map(|(path, bucket)| (path.to_string(), bucket.into()))
                    .collect::<serde_json::Map<_, _>>()
                    .into();
            }
            (name.clone(), entry)
        })
        .collect();
    let global_abilities: serde_json::Map<String, serde_json::Value> = schema
        .globals
        .keys()
        .map(|g| (g.clone(), serde_json::json!(kebab(g))))
        .collect();
    serde_json::json!({
        "name": schema.name,
        // The abilities' namespace: `<app>/<name>`.
        "app": kebab(&schema.name),
        "abilities": { "actions": action_abilities, "globals": global_abilities },
        "collections": collections,
        "globals": globals,
        "actions": actions,
        "buckets": schema.files.keys().collect::<Vec<_>>(),
    })
}

fn schema_ts(descriptor: &serde_json::Value) -> String {
    format!(
        "// Generated by `spacepress build` from spacepress.config.ts. Do not edit.\n// What the client runtime needs to know about this app (no types, no function names).\n\nexport const SCHEMA = {} as const;\n\nexport type SchemaDescriptor = typeof SCHEMA;\n",
        serde_json::to_string_pretty(descriptor).expect("json")
    )
}

/// The type of `value as const`.
fn constant_type(value: &serde_json::Value) -> String {
    use serde_json::Value;
    match value {
        Value::Object(members) => {
            let members: String = members
                .iter()
                .map(|(name, value)| format!("readonly {}: {}; ", lit(name), constant_type(value)))
                .collect();
            format!("{{ {members}}}")
        }
        Value::Array(items) => format!(
            "readonly [{}]",
            items.iter().map(constant_type).collect::<Vec<_>>().join(", ")
        ),
        literal => literal.to_string(),
    }
}

/// Zero-server-code runtime API bridge (`<dir>/_generated/api.js`): safe to import in SpacePress
/// `"use client"` islands, Next.js, Astro, Vite, and Node without pulling in any server code.
pub fn api_js(schema: &Schema) -> String {
    let kebab = crate::wordpress::abilities::kebab;
    let app = kebab(&schema.name);
    let mut out = String::from(
        "// Generated by `spacepress build`. Do not edit.\n// Zero server code: safe to import in \"use client\" islands, Next.js, Astro, Vite, and Node.\n\nfunction liveQuery(kind, op, args, id) {\n  return id === undefined ? { __sp: \"query\", kind, op, args: args ?? {} } : { __sp: \"query\", kind, op, id, args: args ?? {} };\n}\nfunction liveQueryFn(kind, op, fn) {\n  return Object.freeze(Object.assign(fn, { __sp: \"queryFn\", kind, op }));\n}\nfunction actionRef(name, kind, ability) {\n  return Object.freeze({ __sp: \"action\", name, kind, ability });\n}\nfunction queryRef(name, ability) {\n  const fn = (input) => ({ __sp: \"actionQuery\", name, input: input ?? {} });\n  return Object.freeze(Object.defineProperty(Object.assign(fn, { __sp: \"action\", kind: \"query\", ability }), \"name\", { value: name, enumerable: true }));\n}\n\nexport const api = Object.freeze({\n",
    );
    for c in schema.collections.values() {
        let k = key(&c.key);
        let k_lit = lit(&c.key);
        let _ = writeln!(
            out,
            "  {k}: Object.freeze({{\n    list: liveQueryFn({k_lit}, \"list\", (query) => liveQuery({k_lit}, \"list\", query)),\n    paginate: liveQueryFn({k_lit}, \"paginate\", (query) => liveQuery({k_lit}, \"paginate\", query)),\n    get: liveQueryFn({k_lit}, \"get\", (id, query) => liveQuery({k_lit}, \"get\", query, id)),\n    count: liveQueryFn({k_lit}, \"count\", (query) => liveQuery({k_lit}, \"count\", query)),\n  }}),"
        );
    }
    for a in schema.actions.values() {
        let k = key(&a.name);
        let ability = format!("{app}/{}", kebab(&a.name));
        if a.readonly {
            let _ = writeln!(out, "  {k}: queryRef({}, {}),", lit(&a.name), lit(&ability));
        } else {
            let _ = writeln!(
                out,
                "  {k}: actionRef({}, \"mutation\", {}),",
                lit(&a.name),
                lit(&ability)
            );
        }
    }
    for g in schema.globals.values() {
        let k = key(&g.name);
        let _ = writeln!(
            out,
            "  {k}: Object.freeze({{ get: () => Object.freeze({{ __sp: \"global\", name: {}, op: \"get\" }}) }}),",
            lit(&g.name)
        );
    }
    for bucket in schema.files.keys() {
        let k = key(bucket);
        let _ = writeln!(
            out,
            "  {k}: Object.freeze({{ __sp: \"bucket\", bucket: {} }}),",
            lit(bucket)
        );
    }
    out.push_str("});\n");
    out
}

/// TypeScript declarations matching [`api_js`] (`<dir>/_generated/api.d.ts`). Uses only generated
/// client types (no server file imports) so external bundlers never trace into server code.
pub fn api_d_ts(schema: &Schema) -> String {
    let mut out = String::from(
        "// Generated by `spacepress build`. Do not edit.\n// Zero server code: safe to import in \"use client\" islands, Next.js, Astro, Vite, and Node.\nimport type { Actions, Collections, Globals, Locale, Status } from \"./client/types.ts\";\n\nexport interface LiveQueryRef<T = unknown> {\n  readonly __sp: \"query\";\n  readonly kind: string;\n  readonly op: \"list\" | \"get\" | \"count\" | \"paginate\";\n  readonly id?: string | number;\n  readonly args: Record<string, unknown>;\n  readonly __type?: T;\n}\n\nexport interface LiveActionQueryRef<T = unknown> {\n  readonly __sp: \"actionQuery\";\n  readonly name: string;\n  readonly input: Record<string, unknown>;\n  readonly __type?: T;\n}\n\nexport interface LiveGlobalRef<T = unknown> {\n  readonly __sp: \"global\";\n  readonly name: string;\n  readonly op: \"get\";\n  readonly __type?: T;\n}\n\nexport interface ActionRef<Input = void, Output = unknown, Kind extends \"query\" | \"mutation\" = \"mutation\"> {\n  readonly __sp: \"action\";\n  readonly name: string;\n  readonly kind: Kind;\n  readonly ability?: string;\n  readonly __input?: Input;\n  readonly __output?: Output;\n}\n\nexport interface QueryRef<Input = void, Output = unknown> extends ActionRef<Input, Output, \"query\"> {\n  (input: Input): LiveActionQueryRef<Output>;\n}\n\nexport interface BucketRef<Name extends string = string> {\n  readonly __sp: \"bucket\";\n  readonly bucket: Name;\n}\n\nexport type LiveListQuery<C extends { row: unknown; filter: unknown; order: unknown; with: unknown }> = {\n  where?: C[\"filter\"];\n  orderBy?: C[\"order\"];\n  limit?: number;\n  offset?: number;\n  search?: string;\n  with?: C[\"with\"];\n  columns?: Partial<Record<keyof C[\"row\"], boolean>>;\n  status?: Status | \"any\";\n  locale?: Locale;\n};\n\nexport type LivePageQuery<C extends { row: unknown; filter: unknown; order: unknown; with: unknown }> = Omit<LiveListQuery<C>, \"offset\" | \"columns\" | \"status\" | \"with\"> & { cursor?: string | null } & ({ keyset?: never } | { keyset: \"asc\" | \"desc\"; orderBy?: never });\n\nexport type LiveCountQuery<C extends { filter: unknown }> = {\n  where?: C[\"filter\"];\n  search?: string;\n  status?: Status | \"any\";\n  locale?: Locale;\n};\n\nexport type LiveGetQuery<C extends { with: unknown }> = {\n  with?: C[\"with\"];\n  locale?: Locale;\n};\n\nexport declare const api: {\n",
    );
    for c in schema.collections.values() {
        let k = key(&c.key);
        let k_lit = lit(&c.key);
        let _ = writeln!(
            out,
            "  readonly {k}: {{\n    readonly list: (query?: LiveListQuery<Collections[{k_lit}]>) => LiveQueryRef<Collections[{k_lit}][\"row\"][]>;\n    readonly paginate: (query?: LivePageQuery<Collections[{k_lit}]>) => LiveQueryRef<{{ rows: Collections[{k_lit}][\"row\"][]; cursor: string | null }}>;\n    readonly get: (id: number | string, query?: LiveGetQuery<Collections[{k_lit}]>) => LiveQueryRef<Collections[{k_lit}][\"row\"]>;\n    readonly count: (query?: LiveCountQuery<Collections[{k_lit}]>) => LiveQueryRef<number>;\n  }};"
        );
    }
    for a in schema.actions.values() {
        let k = key(&a.name);
        let k_lit = lit(&a.name);
        if a.readonly {
            let _ = writeln!(
                out,
                "  readonly {k}: QueryRef<Actions[{k_lit}][\"input\"], Actions[{k_lit}][\"output\"]>;"
            );
        } else {
            let _ = writeln!(
                out,
                "  readonly {k}: ActionRef<Actions[{k_lit}][\"input\"], Actions[{k_lit}][\"output\"], \"mutation\">;"
            );
        }
    }
    for g in schema.globals.values() {
        let k = key(&g.name);
        let k_lit = lit(&g.name);
        let _ = writeln!(
            out,
            "  /** @deprecated Scheduled for removal alongside `global()`. */\n  readonly {k}: {{\n    readonly get: () => LiveGlobalRef<Globals[{k_lit}][\"row\"]>;\n  }};"
        );
    }
    for bucket in schema.files.keys() {
        let k = key(bucket);
        let b_lit = lit(bucket);
        let _ = writeln!(out, "  readonly {k}: BucketRef<{b_lit}>;");
    }
    out.push_str("};\n");
    out
}

/// Every file of the client, `sp/_generated/client/`, complete: a host writes them as they are.
///
/// `index.ts` is the client as one TypeScript module, and in an app with a store it exports the cart's modules
/// beside it. `client.js` with `client.d.ts` is all of it in one file, for a page without a bundler. `react.ts`
/// adds the hooks.
pub fn files(schema: &Schema, results: &HashMap<String, Ty>) -> Vec<(String, Vec<u8>)> {
    let own = names(schema).types;
    let descriptor = descriptor(schema);
    let schema_src = schema_ts(&descriptor);
    let (types, recursive) = types_ts(schema, results);
    let declarations = client_d_ts(schema, &descriptor, &types, &recursive, &own);
    let mut license = include_str!("../runtime/client/LICENSE").to_string();
    let mut react = include_str!("../runtime/client/react.ts").to_string();
    let mut out = vec![
        ("types.ts".to_string(), types),
        ("schema.ts".into(), schema_src.clone()),
        ("index.ts".into(), client_ts(schema, &schema_src, &own)),
        ("client.js".into(), client_js(schema, &schema_src)),
        ("client.d.ts".into(), declarations),
        (
            "README.md".into(),
            include_str!("../runtime/client/README.md").replace("{{name}}", &schema.name),
        ),
    ];
    if schema.store.is_some() {
        license.push_str(COMMERCE_NOTICE);
        // Node needs the full name, which TypeScript refuses without a setting.
        react.push_str(&format!("\n// @ts-ignore\nexport * from \"./{CART_REACT}\";\n"));
        out.extend(CART_FILES.map(|(file, text)| (file.into(), format!("{NOCHECK}{text}"))));
    }
    out.extend([("react.ts".into(), react), ("LICENSE".into(), license)]);
    out.into_iter().map(|(name, text)| (name, text.into_bytes())).collect()
}

/// The value type used by the backend registry, independently of config exports.
pub(crate) fn registry_value(c: &Column, insert: bool) -> String {
    value_ts_with(c, insert, &crate::types::json_authored_ty)
}

/// An app's TypeScript settings can be stricter than the ones the client is written for, and refuse an import
/// of a `.ts` file. They still apply to the code that uses the client.
const NOCHECK: &str = "// @ts-nocheck\n";
const CART_REACT: &str = "cart-react.ts";
/// The cart, only in an app with a store.
pub(crate) const CART_FILES: [(&str, &str); 3] = [
    ("commerce.ts", include_str!("../runtime/client/commerce.ts")),
    ("cart-store.ts", include_str!("../runtime/client/cart-store.ts")),
    (CART_REACT, include_str!("../runtime/client/cart-react.ts")),
];
const COMMERCE_NOTICE: &str = "\nPortions are adapted from Spacefast's Woo Store SDK (@woo/storefront-core),\nhttps://github.com/spacefast/woo-store-sdk, under the MIT License above.\n";

/// A part of the client as `build.rs` makes it from `runtime/client/`: the same for every app.
struct Part {
    js: &'static str,
    d_ts: &'static str,
    /// The types it declares for [`exported_types`] to export, by module.
    types: &'static [(&'static str, &'static [&'static str])],
}

// `CLIENT` and `CART`.
include!(concat!(env!("OUT_DIR"), "/client_parts.rs"));

/// The client, and the cart after it in an app with a store.
fn parts(schema: &Schema) -> impl Iterator<Item = Part> {
    [CLIENT].into_iter().chain(schema.store.is_some().then_some(CART))
}

/// Exports a part's types. The app's types are imported, never beside the client's own, so neither can
/// change what a name means to the other. Where both have a type of one name, such as `SignedIn`, the name
/// is the app's, and the client's is `SpacePress$SignedIn`.
fn exported_types(part: &Part, own: &HashSet<String>) -> String {
    let names: Vec<String> = part
        .types
        .iter()
        .flat_map(|(_, names)| *names)
        .map(|name| {
            if own.contains(*name) {
                format!("{name} as SpacePress${name}")
            } else {
                name.to_string()
            }
        })
        .collect();
    format!("export type {{ {} }};\n", names.join(", "))
}

/// The client as TypeScript.
fn client_ts(schema: &Schema, schema_src: &str, own: &HashSet<String>) -> String {
    let mut out = format!(
        "{NOCHECK}{schema_src}{}{}",
        include_str!(concat!(env!("OUT_DIR"), "/CLIENT.ts")),
        exported_types(&CLIENT, own)
    );
    if schema.store.is_some() {
        for (file, types) in CART.types.iter().filter(|(file, _)| *file != CART_REACT) {
            let _ = writeln!(out, "export * from \"./{file}\";");
            // A name exported by itself goes before the same one from `*`.
            for name in types.iter().filter(|name| own.contains(**name)) {
                let _ = writeln!(
                    out,
                    "export type {{ {name} }} from \"./types.ts\";\nexport type {{ {name} as SpacePress${name} }} from \"./{file}\";"
                );
            }
        }
    }
    out
}

/// The types every app has in `types.ts`. All are reserved, so no kind of an app takes one.
const APP_TYPES: [&str; 12] = [
    "Id",
    "Role",
    "User",
    "Media",
    "PrivateFile",
    "RevisionSummary",
    "RevisionDiff",
    "Status",
    "Locale",
    "Collections",
    "Globals",
    "Actions",
];

/// The declarations of [`client_js`], whole: `tsc` takes a `.ts` file they import for the app's own source and
/// moves its output. The app's types are in a namespace, apart from the client's.
fn client_d_ts(
    schema: &Schema,
    descriptor: &serde_json::Value,
    types: &str,
    recursive: &[String],
    own: &HashSet<String>,
) -> String {
    let mut out = format!(
        "// Generated by `spacepress build` from spacepress.config.ts. Do not edit.\nexport declare const SCHEMA: {};\nexport type SchemaDescriptor = typeof SCHEMA;\ndeclare namespace SpacePress$App {{\n{types}}}\n",
        constant_type(descriptor)
    );
    let mut exported: Vec<String> = Vec::new();
    for name in APP_TYPES {
        let _ = writeln!(out, "import {name} = SpacePress$App.{name};");
        exported.push(name.into());
    }
    let mut kinds: Vec<&String> = own.iter().chain(recursive).collect();
    kinds.sort_unstable();
    for name in kinds {
        let _ = writeln!(out, "import App${name} = SpacePress$App.{name};");
        exported.push(format!("App${name} as {name}"));
    }
    let _ = writeln!(out, "export type {{ {} }};", exported.join(", "));
    for part in parts(schema) {
        out.push_str(part.d_ts);
        out.push_str(&exported_types(&part, own));
    }
    out
}

/// The client as one browser module without dependencies.
fn client_js(schema: &Schema, schema_src: &str) -> String {
    let mut out = schema_src.replace(" as const;\n\nexport type SchemaDescriptor = typeof SCHEMA;\n", ";\n");
    for part in parts(schema) {
        out.push_str(part.js);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn page_options_global_keeps_its_key_without_shadowing_the_client_type() {
        assert!(!reserved_type_name("pageOptions"));
        let mut schema = Schema::default();
        schema.globals.insert(
            "pageOptions".into(),
            crate::schema::Global {
                name: "pageOptions".into(),
                label: "Page options".into(),
                agents: false,
                fields: IndexMap::new(),
                access: IndexMap::new(),
                ui: None,
            },
        );
        assert_eq!(names(&schema).globals["pageOptions"], "PageOptionsRow");
    }

    /// `#sp/api` loads in Node, where a strict module can't assign a function's read-only `name`.
    #[test]
    fn the_generated_api_module_loads_with_a_query_action() {
        let dir = tempfile::tempdir().unwrap();
        let entry = dir.path().join("spacepress.config.ts");
        std::fs::write(
            &entry,
            "import { defineConfig, query } from \"spacepress\";\nexport const stats = query({}, () => ({ ok: true }));\nexport default defineConfig({ name: \"demo\" });\n",
        )
        .unwrap();
        let program = crate::loader::load(&entry).expect("load");
        let mut evaluator = crate::eval::Evaluator::new(&program);
        let config = evaluator.run().expect("eval");
        let mut diagnostics = Vec::new();
        crate::pipeline::exports::register(&program, &mut evaluator, &config, &mut diagnostics);
        assert!(diagnostics.is_empty(), "{diagnostics:?}");
        let extracted =
            crate::extract::extract(&config, &mut evaluator, crate::diag::Span::NONE, "demo").expect("extract");
        std::fs::write(dir.path().join("api.mjs"), api_js(&extracted.schema)).unwrap();
        let out = std::process::Command::new("node")
            .current_dir(dir.path())
            .args(["--input-type=module", "-e"])
            .arg("import { api } from './api.mjs'; process.stdout.write(JSON.stringify([api.stats.__sp, api.stats.name, api.stats.kind, api.stats({ year: 1 })]));")
            .output()
            .expect("node");
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        assert_eq!(
            String::from_utf8_lossy(&out.stdout),
            r#"["action","stats","query",{"__sp":"actionQuery","name":"stats","input":{"year":1}}]"#
        );
    }

    #[test]
    fn attestation_with_metadata_emits_schema_and_types_row_with() {
        let project = tempfile::tempdir().unwrap();
        let entry = project.path().join("spacepress.config.ts");
        std::fs::write(
            &entry,
            r#"
import { collection, defineConfig, f } from "spacepress";

export const people = collection({
  name: f.text(),
}, { title: "name" });

export const articles = collection({
  title: f.text(),
  review: f.attestation({ by: people, tracks: ["title"] }).optional(),
  requiredReview: f.attestation({ by: people, tracks: ["title"] }),
  userReview: f.attestation({ tracks: ["title"] }).optional(),
});

export default defineConfig({ name: "demo" });
"#,
        )
        .unwrap();
        let program = crate::loader::load(&entry).expect("load");
        let mut evaluator = crate::eval::Evaluator::new(&program);
        let config = evaluator.run().expect("eval");
        let mut diagnostics = Vec::new();
        crate::pipeline::exports::register(&program, &mut evaluator, &config, &mut diagnostics);
        assert!(diagnostics.is_empty(), "{diagnostics:?}");
        let extracted =
            crate::extract::extract(&config, &mut evaluator, crate::diag::Span::NONE, "demo").expect("extract");
        let generated_schema = schema_ts(&descriptor(&extracted.schema));
        assert!(
            generated_schema.contains("\"attestations\"")
                && generated_schema.contains("\"review\": \"people\"")
                && generated_schema.contains("\"requiredReview\": \"people\""),
            "schema_ts missing attestation metadata:\n{generated_schema}"
        );
        assert!(
            !generated_schema.contains("\"userReview\":"),
            "attestation without `by` target should not be in `attestations`:\n{generated_schema}"
        );

        let dir = tempfile::tempdir().unwrap();
        let results = HashMap::new();
        for (rel, bytes) in files(&extracted.schema, &results) {
            let dest = dir.path().join(rel);
            if let Some(parent) = dest.parent() {
                std::fs::create_dir_all(parent).unwrap();
            }
            std::fs::write(dest, bytes).unwrap();
        }
        std::fs::write(
            dir.path().join("check.ts"),
            r#"
import { createClient, type Collections } from "./index.ts";

type Person = Collections["people"]["row"];
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function expectType<T extends true>() {}

async function check() {
  const client = createClient({ url: "https://example.test/wp-json/spacepress/v1" });
  const row = await client.articles.get(1, { with: { review: true, requiredReview: true } });
  expectType<Equal<typeof row.review, { by: Person | null; at: string; revision: number | null; current: boolean } | null>>();
  expectType<Equal<typeof row.requiredReview, { by: Person | null; at: string; revision: number | null; current: boolean }>>();
  if (row.review && row.review.by) {
    const reviewerName: string = row.review.by.name;
    void reviewerName;
  }
  const current: boolean = row.requiredReview.current;
  void current;
}
void check;
"#,
        )
        .unwrap();
        std::fs::write(
            dir.path().join("tsconfig.json"),
            r#"{"compilerOptions":{"target":"ES2022","module":"ESNext","moduleResolution":"bundler","strict":true,"noEmit":true,"allowImportingTsExtensions":true},"include":["index.ts","types.ts","schema.ts","check.ts"]}"#,
        )
        .unwrap();
        let tsc = std::process::Command::new(std::env::var_os("TSC").unwrap_or_else(|| "tsc".into()))
            .args(["--noEmit", "-p"])
            .arg(dir.path().join("tsconfig.json"))
            .output();
        match tsc {
            Ok(out) => {
                assert!(
                    out.status.success(),
                    "generated client attestation with-typing failed tsc:\nstdout:\n{}\nstderr:\n{}",
                    String::from_utf8_lossy(&out.stdout),
                    String::from_utf8_lossy(&out.stderr),
                );
            }
            Err(err) if err.kind() == std::io::ErrorKind::NotFound => {}
            Err(err) => panic!("failed to invoke tsc: {err}"),
        }
    }
}
