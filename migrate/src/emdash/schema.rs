//! Compile field declarations once. The same mapping drives the WordPress schema and the seed rows.
use super::{
    BTreeMap, BTreeSet, Candidate, Entry, Failure, Path, Value, blocks, fail, json, list, media, only, pointer, text,
};
use crate::config::translate::q;

pub(super) type Fields = indexmap::IndexMap<String, Field>;

pub(super) struct Field {
    name: String,
    builder: String,
    shape: Shape,
}

enum Shape {
    Scalar,
    Link,
    RichText,
    Image,
    Repeater(Fields),
    Blocks(BTreeMap<String, Fields>),
}

/// A slug becomes a TypeScript binding, a filesystem path segment or a quoted column key.
pub(super) fn ident<'a>(item: &'a Value, at: &str) -> Result<&'a str, Failure> {
    let name = text(item, "slug", at)?;
    if !name.starts_with(|c: char| c.is_ascii_alphabetic())
        || !name.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'_')
    {
        return Err(fail(
            &pointer(at, "slug"),
            "use a letter followed by letters, numbers or underscores",
        ));
    }
    Ok(name)
}

fn fields(seed: &Value, items: &[Value], at: &str, root: bool) -> Result<Fields, Failure> {
    let mut fields = Fields::new();
    let mut names = BTreeSet::new();
    for (index, item) in items.iter().enumerate() {
        let path = format!("{at}/{index}");
        only(
            item,
            &[
                "slug",
                "label",
                "type",
                "required",
                "searchable",
                "translatable",
                "validation",
                "options",
                "defaultValue",
            ],
            &path,
        )?;
        let key = ident(item, &path)?;
        let ty = text(item, "type", &path)?;
        let name = match (root, key, ty) {
            (true, "content", "portableText") => "body",
            // The native WordPress content column is HTML. Keep sections in a separate editable field.
            (true, "content", "blocks") => "emdashContent",
            (true, "content", _) => return Err(fail(&path, "expected Portable Text or section blocks for content")),
            (
                true,
                "id" | "slug" | "status" | "body" | "rolesBySlug" | "credits" | "tag" | "category" | "emdashContent",
                _,
            )
            | (false, "layout", _) => return Err(fail(&path, "field conflicts with generated record metadata")),
            _ => key,
        };
        if !names.insert(name) || fields.contains_key(key) {
            return Err(fail(&path, "duplicate field"));
        }
        let rules = &item["validation"];
        if !rules.is_null() {
            only(
                rules,
                &[
                    "minItems",
                    "maxItems",
                    "maxLength",
                    "pattern",
                    "allowedTypes",
                    "subFields",
                ],
                &format!("{path}/validation"),
            )?;
        }
        let (mut builder, shape) = match ty {
            "string" if rules["pattern"] == r"^[^\s@:/]+@[^\s@:/]+\.[^\s@:/]+$" => {
                ("f.email()".to_owned(), Shape::Scalar)
            }
            "string" if key.ends_with("_url") => ("f.text()".to_owned(), Shape::Link),
            "string" => ("f.text()".to_owned(), Shape::Scalar),
            "text" => ("f.text({ multiline: true })".to_owned(), Shape::Scalar),
            "url" => (
                if rules["pattern"] == "^https?://" {
                    "f.url()"
                } else {
                    "f.text()"
                }
                .to_owned(),
                Shape::Link,
            ),
            "boolean" => ("f.boolean()".to_owned(), Shape::Scalar),
            "number" => ("f.number()".to_owned(), Shape::Scalar),
            "integer" => (
                "f.integer().min(-9007199254740991).max(9007199254740991)".to_owned(),
                Shape::Scalar,
            ),
            "select" => {
                let values = list(item, "options", &path)?;
                if values.is_empty() || values.iter().any(|v| !v.is_string()) {
                    return Err(fail(&path, "expected select options as strings"));
                }
                (format!("f.select({})", item["options"]), Shape::Scalar)
            }
            // The file importer has no WordPress attachment IDs. Keep the metadata and the
            // optional copied URL in the adapter's image shape, including under repeaters.
            "image" => ("f.json()".to_owned(), Shape::Image),
            "portableText" => ("f.richText()".to_owned(), Shape::RichText),
            "repeater" if rules["subFields"].is_array() => {
                let children = self::fields(
                    seed,
                    list(rules, "subFields", &path)?,
                    &format!("{path}/validation/subFields"),
                    false,
                )?;
                (
                    format!("f.repeater({{{}}})", declarations(&children, false)),
                    Shape::Repeater(children),
                )
            }
            "blocks" if root => {
                let mut layouts = BTreeMap::new();
                let mut builders = Vec::new();
                for allowed in list(rules, "allowedTypes", &path)? {
                    let name = allowed.as_str().ok_or_else(|| fail(&path, "expected a block type"))?;
                    let mut matching = list(seed, "blockTypes", "")?
                        .iter()
                        .enumerate()
                        .filter(|(_, b)| b["slug"] == name);
                    let Some((i, block)) = matching.next() else {
                        return Err(fail(&path, "undefined block type"));
                    };
                    let at = format!("/blockTypes/{i}");
                    ident(block, &at)?;
                    only(
                        block,
                        &["slug", "label", "description", "category", "currentVersion", "versions"],
                        &at,
                    )?;
                    let versions = list(block, "versions", &at)?;
                    if matching.next().is_some()
                        || layouts.contains_key(name)
                        || versions.len() != 1
                        || block["currentVersion"] != 1
                        || versions[0]["version"] != 1
                    {
                        return Err(fail(&at, "expected one unambiguous version 1 block schema"));
                    }
                    only(&versions[0], &["version", "fields"], &format!("{at}/versions/0"))?;
                    let fields = self::fields(
                        seed,
                        list(&versions[0], "fields", &at)?,
                        &format!("{at}/versions/0/fields"),
                        false,
                    )?;
                    builders.push(format!("{}: {{ {} }}", q(name), declarations(&fields, false)));
                    layouts.insert(name.to_owned(), fields);
                }
                if layouts.is_empty() {
                    return Err(fail(&path, "expected allowed block types"));
                }
                (
                    format!("f.blocks({{\n{}\n}})", builders.join(",\n")),
                    Shape::Blocks(layouts),
                )
            }
            _ => return Err(fail(&path, format!("unsupported EmDash field type {ty:?}"))),
        };
        let required = match item.get("required") {
            Some(Value::Bool(b)) => *b,
            None => false,
            _ => return Err(fail(&path, "expected a boolean required flag")),
        };
        if required && builder.starts_with("f.text(") {
            builder.push_str(".min(1)");
        }
        for (key, method) in [("minItems", "min"), ("maxItems", "max"), ("maxLength", "max")] {
            if let Some(value) = rules.get(key) {
                let n = value
                    .as_u64()
                    .ok_or_else(|| fail(&path, "expected a whole number bound"))?;
                builder.push_str(&format!(".{method}({n})"));
            }
        }
        if let Some(default) = item.get("defaultValue").filter(|v| !v.is_null()) {
            if !matches!(shape, Shape::Scalar) || !(default.is_boolean() || default.is_string() || default.is_number())
            {
                return Err(fail(&path, "expected a scalar field default"));
            }
            builder.push_str(&format!(".default({default})"));
        }
        if let Some(label) = item.get("label") {
            if !label.is_string() {
                return Err(fail(&pointer(&path, "label"), "expected a field label"));
            }
            builder.push_str(&format!(".ui({{ label: {label} }})"));
        }
        if !required {
            builder.push_str(".optional()");
        }
        fields.insert(
            key.into(),
            Field {
                name: name.into(),
                builder,
                shape,
            },
        );
    }
    Ok(fields)
}

pub(super) fn collection(seed: &Value, item: &Value, at: &str) -> Result<Fields, Failure> {
    only(
        item,
        &[
            "slug",
            "label",
            "labelSingular",
            "description",
            "icon",
            "sortOrder",
            "admin",
            "urlPattern",
            "supports",
            "commentsEnabled",
            "fields",
        ],
        at,
    )?;
    if let Some(admin) = item.get("admin") {
        only(admin, &["listColumns"], &format!("{at}/admin"))?;
    }
    let mut fields = fields(seed, list(item, "fields", at)?, &format!("{at}/fields"), true)?;
    let native = matches!(item["slug"].as_str(), Some("pages" | "posts"));
    if !native && !fields.contains_key("title") {
        return Err(fail(at, "expected a title field for this WordPress collection"));
    }
    for (key, ty) in [("title", "string"), ("excerpt", "text"), ("featured_image", "image")] {
        if let Some(field) = list(item, "fields", at)?.iter().find(|f| f["slug"] == key) {
            if field["type"] != ty {
                return Err(fail(at, format!("expected {key} to be {ty}")));
            }
        }
    }
    if native {
        for (key, name, shape) in [("title", "title", Shape::Scalar), ("content", "body", Shape::RichText)] {
            fields.entry(key.into()).or_insert(Field {
                name: name.into(),
                builder: String::new(),
                shape,
            });
        }
        if item["slug"] == "posts" {
            fields.entry("excerpt".into()).or_insert(Field {
                name: "excerpt".into(),
                builder: String::new(),
                shape: Shape::Scalar,
            });
            fields.entry("featured_image".into()).or_insert(Field {
                name: "featured_image".into(),
                builder: "f.json().optional()".into(),
                shape: Shape::Image,
            });
        }
    }
    Ok(fields)
}

pub(super) fn has_body(fields: &Fields) -> bool {
    fields.get("content").is_some_and(|f| f.name == "body")
}

pub(super) fn declarations(fields: &Fields, native: bool) -> String {
    fields
        .values()
        .filter(|field| !native || !matches!(field.name.as_str(), "title" | "body" | "excerpt"))
        .map(|field| format!("{}: {}", q(&field.name), field.builder))
        .collect::<Vec<_>>()
        .join(",\n")
}

pub(super) struct Values<'a> {
    pub candidate: &'a mut Candidate,
    pub media: Option<&'a Path>,
    pub published: bool,
    pub entries: &'a mut Vec<Entry>,
}

impl Values<'_> {
    pub fn image(&mut self, value: &Value, path: &str) -> Result<Value, Failure> {
        media::image(
            value,
            path,
            self.published,
            self.media,
            &mut self.candidate.assets,
            self.entries,
        )
    }

    pub fn row(&mut self, data: &Value, at: &str, fields: &Fields, root: bool) -> Result<Value, Failure> {
        let mut row = json!({});
        for (key, value) in data.as_object().ok_or_else(|| fail(at, "expected a record"))? {
            if !root && matches!(key.as_str(), "_key" | "_version" | "_type") {
                continue;
            }
            let path = pointer(at, key);
            let field = fields
                .get(key)
                .ok_or_else(|| fail(&path, "field has no matching declaration"))?;
            if !value.is_null() {
                row[&field.name] = self.value(&field.shape, value, &path, root && key == "featured_image")?;
            }
        }
        Ok(row)
    }

    fn value(&mut self, shape: &Shape, value: &Value, path: &str, featured: bool) -> Result<Value, Failure> {
        match shape {
            Shape::Scalar if value.is_boolean() || value.is_number() || value.is_string() => Ok(value.clone()),
            Shape::Scalar => Err(fail(path, "expected a scalar field value")),
            Shape::Link => {
                let href = value.as_str().ok_or_else(|| fail(path, "expected a link"))?;
                if !href.is_empty() && !super::valid_link(href) {
                    return Err(fail(path, "expected an HTTP(S), local, email or telephone link"));
                }
                Ok(value.clone())
            }
            Shape::Image => {
                let image = self.image(value, path)?;
                if featured {
                    Ok(image)
                } else {
                    Ok(json!({"$media":image}))
                }
            }
            Shape::RichText => Ok(blocks::render(
                value.as_array().ok_or_else(|| fail(path, "expected Portable Text"))?,
                path,
                self,
            )?
            .into()),
            Shape::Repeater(_) | Shape::Blocks(_) => {
                let mut rows = vec![];
                for (i, item) in value
                    .as_array()
                    .ok_or_else(|| fail(path, "expected an array"))?
                    .iter()
                    .enumerate()
                {
                    let at = format!("{path}/{i}");
                    let row = match shape {
                        Shape::Repeater(fields) => {
                            if item.get("_type").is_some() || item.get("_version").is_some() {
                                return Err(fail(&at, "expected a repeater row"));
                            }
                            self.row(item, &at, fields, false)?
                        }
                        Shape::Blocks(layouts) => {
                            let name = text(item, "_type", &at)?;
                            let fields = layouts.get(name).ok_or_else(|| fail(&at, "unknown section type"))?;
                            if item["_version"] != 1 {
                                return Err(fail(&at, "expected version 1 section"));
                            }
                            let mut row = self.row(item, &at, fields, false)?;
                            row["layout"] = name.into();
                            row
                        }
                        _ => unreachable!(),
                    };
                    rows.push(row);
                }
                Ok(Value::Array(rows))
            }
        }
    }
}
