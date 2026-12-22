//! Native Woo kinds: fixed shapes over Woo's objects, with the shared kind API and sync contract.
use crate::diag::{Diag, Result, Span};
use crate::eval::to_json;
use crate::schema::*;
use crate::value::{CollectionVal, StorageKind, Value};
use indexmap::IndexMap;
use serde_json::{Value as Json, json};

pub fn store(config: &IndexMap<String, Value>, schema: &mut Schema, span: Span) -> Result<()> {
    let store = match config.get("stores") {
        Some(Value::Object(o)) => {
            let stores = o.borrow();
            if stores.len() > 1 {
                return Err(Diag::new(span, "at most one store() is allowed"));
            }
            stores.values().next().cloned()
        }
        _ => None,
    };
    let Some(store) = store else {
        if schema.collections.values().any(|c| c.commerce.is_some()) {
            return Err(Diag::new(span, "commerce kinds require an exported store()"));
        }
        return Ok(());
    };
    let Value::Store(value) = &store else {
        return Err(Diag::new(span, "stores entries must be declared with store()"));
    };
    let data = to_json(&value.config).ok_or_else(|| Diag::new(value.span, "store settings must be static data"))?;
    validate_store(&data).map_err(|e| Diag::new(value.span, e))?;
    if schema
        .collections
        .values()
        .any(|c| c.key == "store" || c.table == "store")
    {
        return Err(Diag::new(span, "store is reserved for the store information API"));
    }
    schema.store = Some(data);
    Ok(())
}

fn object<'a>(v: &'a Json, keys: &[&str], at: &str) -> std::result::Result<&'a serde_json::Map<String, Json>, String> {
    let o = v.as_object().ok_or_else(|| format!("{at} must be an object"))?;
    if let Some(key) = o.keys().find(|k| !keys.contains(&k.as_str())) {
        return Err(format!("{at} has no option `{key}`"));
    }
    Ok(o)
}
fn text<'a>(v: Option<&'a Json>, at: &str) -> std::result::Result<&'a str, String> {
    v.and_then(Json::as_str)
        .filter(|s| !s.is_empty())
        .ok_or_else(|| format!("{at} must be a nonempty string"))
}
fn countries(v: &Json, rest: bool) -> std::result::Result<(), String> {
    if v == if rest { "rest" } else { "all" } {
        return Ok(());
    }
    let list = v
        .as_array()
        .filter(|a| !a.is_empty())
        .ok_or("countries must be a nonempty country list")?;
    for c in list {
        if !country(c.as_str().unwrap_or("")) {
            return Err(format!("unknown country {c}"));
        }
    }
    Ok(())
}
fn country(c: &str) -> bool {
    COUNTRIES.split_whitespace().any(|s| s == c)
}
const COUNTRIES: &str = "AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW";
fn money(v: &Json) -> bool {
    v.as_str().is_some_and(|s| match s.split_once('.') {
        Some((whole, frac)) => {
            !whole.is_empty()
                && !frac.is_empty()
                && whole.bytes().all(|b| b.is_ascii_digit())
                && frac.bytes().all(|b| b.is_ascii_digit())
        }
        None => !s.is_empty() && s.bytes().all(|b| b.is_ascii_digit()),
    })
}
fn has_percent_escape(name: &str) -> bool {
    name.as_bytes()
        .windows(3)
        .any(|s| s[0] == b'%' && s[1].is_ascii_hexdigit() && s[2].is_ascii_hexdigit())
}
fn validate_store(v: &Json) -> std::result::Result<(), String> {
    let o = object(
        v,
        &[
            "currency", "country", "address", "sellTo", "units", "shipping", "payments", "email", "checkout",
        ],
        "store()",
    )?;
    let currency = text(o.get("currency"), "currency")?;
    // Woo's supported ISO currencies (not arbitrary three-letter strings).
    if !CURRENCIES.split_whitespace().any(|c| c == currency) {
        return Err(format!("unknown currency {currency}"));
    }
    let location = text(o.get("country"), "country")?;
    if !country(location.split(':').next().unwrap()) || location.ends_with(':') {
        return Err(format!("unknown country {location}"));
    }
    if let Some(a) = o.get("address") {
        let a = object(a, &["line1", "line2", "city", "postcode"], "address")?;
        for k in ["line1", "city", "postcode"] {
            text(a.get(k), k)?;
        }
    }
    if let Some(c) = o.get("sellTo") {
        countries(c, false)?;
    }
    if let Some(u) = o.get("units") {
        let u = object(u, &["weight", "dimension"], "units")?;
        for (k, allowed) in [
            ("weight", &["kg", "g", "lbs", "oz"][..]),
            ("dimension", &["m", "cm", "mm", "in", "yd"][..]),
        ] {
            if !allowed.contains(&text(u.get(k), k)?) {
                return Err(format!("unknown {k} unit"));
            }
        }
    }
    if let Some(zones) = o.get("shipping") {
        let zones = zones.as_array().ok_or("shipping must be an array")?;
        let mut names = std::collections::HashSet::new();
        for (index, zone) in zones.iter().enumerate() {
            let z = object(zone, &["name", "countries", "methods"], "shipping zone")?;
            let name = text(z.get("name"), "zone name")?;
            if name.trim() != name {
                return Err("shipping zone names cannot start or end with whitespace".into());
            }
            if !names.insert(name) {
                return Err("shipping zone names must be unique".into());
            }
            let c = z.get("countries").ok_or("shipping zone needs countries")?;
            countries(c, true)?;
            if c == "rest" {
                if index + 1 != zones.len() {
                    return Err("the rest shipping zone must be last".into());
                }
            } else {
                if name.starts_with('\0')
                    || name.ends_with('\0')
                    || name.contains("  ")
                    || name.contains(['\t', '\n', '\r', '<'])
                    || has_percent_escape(name)
                {
                    return Err("shipping zone name contains formatting WooCommerce would remove".into());
                }
                if name == "0" {
                    return Err("a named shipping zone cannot be called 0".into());
                }
            }
            for m in z
                .get("methods")
                .and_then(Json::as_array)
                .ok_or("zone methods must be an array")?
            {
                let m = object(m, &["type", "title", "cost", "minimum"], "shipping method")?;
                text(m.get("title"), "shipping title")?;
                let kind = text(m.get("type"), "shipping type")?;
                if !["flatRate", "freeShipping", "localPickup"].contains(&kind) {
                    return Err(format!("unknown shipping method {kind}"));
                }
                if kind == "flatRate" && !m.get("cost").is_some_and(money) {
                    return Err("flatRate cost must be an exact decimal string".into());
                }
                for k in ["cost", "minimum"] {
                    if m.get(k).is_some_and(|v| !money(v)) {
                        return Err(format!("{k} must be an exact decimal string"));
                    }
                }
                if (kind != "freeShipping" && m.contains_key("minimum"))
                    || (kind == "freeShipping" && m.contains_key("cost"))
                {
                    return Err("shipping method has an unsupported option".into());
                }
            }
        }
    }
    if let Some(p) = o.get("payments") {
        let p = p.as_array().ok_or("payments must be an array")?;
        for id in p {
            text(Some(id), "gateway id")?;
        }
    }
    if let Some(e) = o.get("email") {
        let e = object(e, &["fromName", "fromAddress"], "email")?;
        text(e.get("fromName"), "fromName")?;
        let address = text(e.get("fromAddress"), "fromAddress")?;
        if !address.contains('@') {
            return Err("fromAddress must be an email address".into());
        }
    }
    if let Some(p) = o.get("checkout") {
        let p = text(Some(p), "checkout")?;
        if !p.starts_with('/')
            || p.starts_with("//")
            || p.contains(['?', '#', ':', '[', ']', '\\'])
            || p.split('/').any(|s| s == "..")
            || p == "/"
        {
            return Err("checkout must be a static site-relative page path".into());
        }
    }
    Ok(())
}
const CURRENCIES: &str = "AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTC BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GGP GHS GIP GMD GNF GTQ GYD HKD HNL HRK HTG HUF IDR ILS IMP INR IQD IRR IRT ISK JEP JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PRB PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLL SLE SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VEF VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW";

fn field<'a>(
    c: &'a mut Collection,
    name: &str,
    ty: ColType,
    required: bool,
    read: bool,
    default: Option<Json>,
) -> &'a mut Column {
    let mut col = Column::new(name, ty);
    col.not_null = required;
    col.read_only = read;
    col.default = default.map(DefaultKind::Value);
    let (i, _) = c.columns.insert_full(name.into(), col);
    &mut c.columns[i]
}
pub fn kind(value: &CollectionVal, schema: &mut Schema) -> Result<()> {
    let kind = value.kind;
    if schema
        .collections
        .values()
        .filter(|c| c.commerce.as_deref() == Some(kind.builder()))
        .count()
        > 1
    {
        return Err(Diag::new(
            value.span,
            format!("at most one {}() is allowed", kind.builder()),
        ));
    }
    let o = match &value.options {
        None => json!({}),
        Some(options) => {
            let Value::Object(object) = options else {
                unreachable!("validated by evaluator")
            };
            let json = if kind == StorageKind::Product {
                let mut options = object.borrow().clone();
                options.shift_remove("fields");
                to_json(&Value::object(options))
            } else {
                to_json(options)
            };
            json.ok_or_else(|| Diag::new(value.span, "commerce options must be static data"))?
        }
    };
    let allowed = if kind == StorageKind::Order {
        &["api", "agents", "label"][..]
    } else if kind == StorageKind::Product {
        &["sync", "api", "agents", "label", "inventory", "reviews"][..]
    } else {
        &["sync", "api", "agents", "label"][..]
    };
    if o.get("url").is_some() {
        return Err(Diag::new(
            value.span,
            "`url` on commerce kinds is gone: routes in `sp/app/` own URLs",
        )
        .help("create a route like `sp/app/shop/[slug]/page.tsx` that loads the item with `db.<kind>.get({ slug: params.slug })`, or set `permalinks` in `defineConfig()` for headless sites"));
    }
    object(&o, allowed, kind.builder()).map_err(|e| Diag::new(value.span, e))?;
    let c = schema.collections.get_mut(value.table()).unwrap();
    c.editor = false;
    c.drafts = false;
    c.revisions = false;
    c.staged = false;
    c.hierarchical = kind == StorageKind::ProductCategory;
    let flag = |name| match o.get(name) {
        Some(Json::Bool(on)) => Ok(*on),
        None => Ok(false),
        _ => Err(Diag::new(value.span, format!("{name} must be a boolean"))),
    };
    c.comments = flag("reviews")?;
    if c.comments {
        c.comment_policy = Some(CommentPolicy {
            types: vec!["review".into()],
            ..CommentPolicy::default()
        });
    }
    c.uid = kind != StorageKind::Order;
    if let Some(label) = o.get("label") {
        c.label = text(Some(label), "label").map_err(|e| Diag::new(value.span, e))?.into();
    }
    if let Some(agents) = o.get("agents") {
        c.agents = agents
            .as_bool()
            .ok_or_else(|| Diag::new(value.span, "agents must be true or false"))?;
    }
    c.access = ["read", "create", "update", "delete"]
        .into_iter()
        .map(|op| {
            (
                op.into(),
                Access::Role(
                    if op == "read" && kind != StorageKind::Order {
                        "anyone"
                    } else {
                        "admin"
                    }
                    .into(),
                ),
            )
        })
        .collect();
    if kind == StorageKind::Order {
        c.api.create = false;
        c.api.update = false;
        c.api.delete = false;
        for op in ["create", "update", "delete"] {
            c.access.insert(op.into(), Access::Allow(false));
        }
    }
    if let Some(api) = o.get("api") {
        if api == &Json::Bool(false) {
            c.api = Api::all(false);
        } else {
            let a = object(api, &["list", "get", "create", "update", "delete"], "api")
                .map_err(|e| Diag::new(value.span, e))?;
            for (key, val) in a {
                let v = val
                    .as_bool()
                    .ok_or_else(|| Diag::new(value.span, "api operations must be booleans"))?;
                if kind == StorageKind::Order && v && !["list", "get"].contains(&key.as_str()) {
                    return Err(Diag::new(value.span, "order() is read-only"));
                }
                c.api.set(key, v);
            }
        }
    }
    if let Some(pattern) = o.get("sync") {
        let sync = crate::extract::sync_config(
            text(Some(pattern), "sync").map_err(|e| Diag::new(value.span, e))?,
            value.span,
        )?;
        if sync["nested"] == true && !c.hierarchical {
            return Err(Diag::new(value.span, "a `**` sync pattern needs a hierarchical kind")
                .help("use a flat pattern such as content/products/*.md"));
        }
        c.sync = Some(sync);
    }
    c.columns.insert("id".into(), Column::primary_id());
    if c.uid {
        let uid = field(c, "uid", ColType::Text, true, false, None);
        uid.system = true;
        uid.unique = true;
        uid.rules.max = Some(23.0);
    }
    if kind == StorageKind::Order {
        for (name, ty) in [
            ("status", ColType::Text),
            ("currency", ColType::Text),
            ("precision", ColType::Integer),
            ("createdAt", ColType::Timestamp),
            ("updatedAt", ColType::Timestamp),
            ("paidAt", ColType::Timestamp),
            ("completedAt", ColType::Timestamp),
            ("customer", ColType::Integer),
            ("paymentMethod", ColType::Text),
            ("paymentTitle", ColType::Text),
            ("transactionId", ColType::Text),
            ("transactionUrl", ColType::Text),
            ("total", ColType::Text),
            ("subtotal", ColType::Text),
            ("discountTotal", ColType::Text),
            ("shippingTotal", ColType::Text),
            ("taxTotal", ColType::Text),
            ("billing", ColType::Group),
            ("shipping", ColType::Group),
            ("lines", ColType::Repeater),
            ("shippingLines", ColType::Repeater),
            ("taxLines", ColType::Repeater),
            ("feeLines", ColType::Repeater),
            ("couponLines", ColType::Repeater),
            ("refunds", ColType::Repeater),
        ] {
            field(
                c,
                name,
                ty,
                !["paidAt", "completedAt", "customer", "transactionId", "transactionUrl"].contains(&name),
                true,
                None,
            );
        }
        for name in ["billing", "shipping"] {
            c.columns.get_mut(name).unwrap().fields = Some(
                [
                    "first_name",
                    "last_name",
                    "company",
                    "address_1",
                    "address_2",
                    "city",
                    "state",
                    "postcode",
                    "country",
                    "email",
                    "phone",
                ]
                .into_iter()
                .map(|name| {
                    let mut column = Column::new(name, ColType::Text);
                    column.not_null = !["email", "phone"].contains(&name);
                    (name.into(), column)
                })
                .collect(),
            );
        }
        for (name, fields) in [
            (
                "lines",
                vec![
                    ("id", ColType::Integer),
                    ("name", ColType::Text),
                    ("product", ColType::Integer),
                    ("variation", ColType::Integer),
                    ("quantity", ColType::Integer),
                    ("subtotal", ColType::Text),
                    ("subtotalTax", ColType::Text),
                    ("total", ColType::Text),
                    ("totalTax", ColType::Text),
                    ("taxes", ColType::Json),
                ],
            ),
            (
                "shippingLines",
                vec![
                    ("id", ColType::Integer),
                    ("name", ColType::Text),
                    ("method_id", ColType::Text),
                    ("instance_id", ColType::Text),
                    ("total", ColType::Text),
                    ("total_tax", ColType::Text),
                    ("taxes", ColType::Json),
                ],
            ),
            (
                "taxLines",
                vec![
                    ("id", ColType::Integer),
                    ("name", ColType::Text),
                    ("rate_id", ColType::Integer),
                    ("label", ColType::Text),
                    ("compound", ColType::Boolean),
                    ("tax_total", ColType::Text),
                    ("shipping_tax_total", ColType::Text),
                ],
            ),
            (
                "feeLines",
                vec![
                    ("id", ColType::Integer),
                    ("name", ColType::Text),
                    ("total", ColType::Text),
                    ("total_tax", ColType::Text),
                    ("taxes", ColType::Json),
                ],
            ),
            (
                "couponLines",
                vec![
                    ("id", ColType::Integer),
                    ("name", ColType::Text),
                    ("code", ColType::Text),
                    ("discount", ColType::Text),
                    ("discount_tax", ColType::Text),
                ],
            ),
            (
                "refunds",
                vec![
                    ("id", ColType::Integer),
                    ("amount", ColType::Text),
                    ("reason", ColType::Text),
                    ("createdAt", ColType::Timestamp),
                ],
            ),
        ] {
            c.columns.get_mut(name).unwrap().fields = Some(
                fields
                    .into_iter()
                    .map(|(name, ty)| {
                        let mut column = Column::new(name, ty);
                        column.not_null = name != "variation";
                        (name.into(), column)
                    })
                    .collect(),
            );
        }
    } else {
        field(c, "name", ColType::Text, true, false, None);
        field(c, "slug", ColType::Slug, true, false, None).source = Some("name".into());
        field(
            c,
            "description",
            if kind.term() { ColType::Text } else { ColType::RichText },
            true,
            false,
            Some(json!("")),
        );
        c.content = Some("description".into());
        c.title = Some("name".into());
        c.slug = Some("slug".into());
        if kind.term() {
            if c.hierarchical {
                field(c, "parent", ColType::Integer, false, false, None);
            }
            field(c, "count", ColType::Integer, true, true, None);
        } else {
            for name in ["sku", "shortDescription"] {
                field(c, name, ColType::Text, false, false, None);
            }
            field(c, "price", ColType::Text, false, false, None).rules.pattern =
                Some((r"^\d+(?:\.\d+)?$".into(), String::new()));
            field(c, "status", ColType::Text, true, false, Some(json!("published"))).enum_values = Some(
                ["draft", "pending", "scheduled", "published", "private"]
                    .map(String::from)
                    .into(),
            );
            field(c, "images", ColType::MediaList, true, false, Some(json!([])));
            for name in ["virtual", "downloadable"] {
                field(c, name, ColType::Boolean, true, false, Some(json!(false)));
            }
            field(c, "downloads", ColType::Repeater, true, false, Some(json!([]))).fields = Some(
                ["id", "name", "file"]
                    .into_iter()
                    .map(|name| {
                        let mut col = Column::new(name, ColType::Text);
                        col.not_null = true;
                        if name == "file" {
                            col.access.insert("read".into(), Access::Role("admin".into()));
                        }
                        (name.into(), col)
                    })
                    .collect(),
            );
            field(c, "type", ColType::Text, true, true, None);
            field(c, "purchasable", ColType::Boolean, true, true, None);
            field(c, "availability", ColType::Text, true, true, None);
            field(c, "totalSales", ColType::Integer, true, true, None);
            // Sales volume is the merchant's: hidden from, and unfilterable by, other viewers.
            c.columns
                .get_mut("totalSales")
                .unwrap()
                .access
                .insert("read".into(), Access::Role("admin".into()));
            if flag("inventory")? {
                field(c, "stockQuantity", ColType::Integer, false, true, None);
            }
        }
        field(c, "url", ColType::Text, false, true, None);
    }
    Ok(())
}

pub fn relations(schema: &mut Schema) {
    for c in schema
        .collections
        .values_mut()
        .filter(|c| c.taxonomy.is_some() && c.uid && c.hierarchical)
    {
        if let Some(parent) = c.columns.get_mut("parent") {
            parent.references = Some(id_ref(&c.table, None));
        }
    }
    let table_of = |schema: &Schema, kind: &str| {
        schema
            .collections
            .values()
            .find(|c| c.commerce.as_deref() == Some(kind))
            .map(|c| c.table.clone())
    };
    let Some(product) = table_of(schema, "product") else {
        return;
    };
    let product_key = schema.collections[&product].key.clone();
    for (kind, name) in [("productCategory", "categories"), ("productTag", "tags")] {
        let Some(term) = table_of(schema, kind) else { continue };
        let join = term_join(&term);
        let c = schema.collections.get_mut(&product).unwrap();
        let mut col = Column::new(name, ColType::RefList);
        col.not_null = true;
        col.default = Some(DefaultKind::Value(json!([])));
        col.references = Some(id_ref(&term, Some(join.clone())));
        c.columns.insert(name.into(), col);
        c.relations
            .insert(name.into(), many_through(name, &term, &join, "owner_id", "target_id"));
        let c = schema.collections.get_mut(&term).unwrap();
        c.relations.insert(
            product_key.clone(),
            many_through(&product_key, &product, &join, "target_id", "owner_id"),
        );
    }
}

/// A reference to the `id` of a `collection` row, linked through `join` when it is a many-ref.
fn id_ref(collection: &str, join: Option<String>) -> Reference {
    Reference {
        collection: collection.into(),
        column: "id".into(),
        on_delete: None,
        on_update: None,
        join,
    }
}

/// The relation `name` to the `collection` rows linked through `join`, from its column `own` (naming
/// this side's row) to `other`.
fn many_through(name: &str, collection: &str, join: &str, own: &str, other: &str) -> Relation {
    Relation {
        name: name.into(),
        kind: RelKind::Many,
        collection: collection.into(),
        from: "id".into(),
        to: "id".into(),
        optional: false,
        through: Some((join.into(), own.into(), other.into())),
    }
}

/// A storefront checkout must be an editable native Page, with Woo's own block.
pub fn pages(schema: &Schema, span: Span) -> Result<()> {
    let (Some(store), Some(app)) = (&schema.store, &schema.app) else {
        return Ok(());
    };
    let checkout = store["checkout"].as_str().unwrap_or("/checkout").trim_end_matches('/');
    for route in &app.routes {
        let path = route.pattern.trim_end_matches('/');
        if route.prerender
            && (path == "/cart"
                || path == checkout
                || path.strip_prefix(checkout).is_some_and(|rest| rest.starts_with('/')))
        {
            return Err(Diag::new(
                span,
                "cart, checkout and receipt pages are private and cannot be prerendered",
            ));
        }
    }
    let Some(page) = app.content.values().find(|p| p.path.trim_end_matches('/') == checkout) else {
        return Err(Diag::new(
            span,
            format!("commerce checkout needs a page.md at {checkout}"),
        ));
    };
    if page.status() != "publish" || !has_checkout_block(&page.body) {
        return Err(Diag::new(
            span,
            "the checkout page must be public and contain Woo's native Checkout Block",
        ));
    }
    Ok(())
}

fn has_checkout_block(body: &str) -> bool {
    // CommonMark emits literal code separately from raw HTML, including in quoted fences.
    let mut html = String::new();
    for event in pulldown_cmark::Parser::new(body) {
        match event {
            pulldown_cmark::Event::Html(raw) | pulldown_cmark::Event::InlineHtml(raw) => html.push_str(&raw),
            _ => html.push('\n'),
        }
    }
    static COMMENTS: std::sync::LazyLock<regex::Regex> =
        std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)<!--(.*?)-->").unwrap());
    static DELIMITER: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
        regex::Regex::new(r"(?s)^\s+(/?)wp:([a-z][a-z0-9_-]*(?:/[a-z][a-z0-9_-]*)?)\s+(?:\{.*\}\s+)?(/?)$").unwrap()
    });
    // Woo 11.3 expands the legacy empty wrapper. Newer templates serialize checkout controls.
    static LEGACY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
        regex::Regex::new(
            r#"(?i)^<div class="(?:[a-z0-9_-]+ +)*wp-block-woocommerce-checkout(?: +[a-z0-9_-]+)*"></div>$"#,
        )
        .unwrap()
    });
    static WRAPPER: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
        regex::Regex::new(
            r#"(?i)<div\s+(?:[^<>]*?\s)?class\s*=\s*["'](?:[^"'<>]*\s)?wp-block-woocommerce-checkout(?:\s[^"'<>]*)?["']"#,
        )
        .unwrap()
    });
    static ACTION_TAG: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
        regex::Regex::new(r#"(?i)<div\s+[^<>]*?\bdata-block-name="woocommerce/checkout-actions-block"(?:\s|>)"#)
            .unwrap()
    });
    let mut open = Vec::new();
    let mut found = false;
    for comment in COMMENTS.captures_iter(&html) {
        let Some(token) = DELIMITER.captures(comment.get(1).unwrap().as_str()) else {
            continue;
        };
        let name = token.get(2).unwrap().as_str();
        let span = comment.get(0).unwrap();
        if &token[1] == "/" {
            let Some((opened, start, has_action)) = open.pop() else {
                return false;
            };
            if opened != name {
                return false;
            }
            if name == "woocommerce/checkout" {
                let content = &html[start..span.start()];
                let markup = COMMENTS.replace_all(content, "");
                found |= LEGACY.is_match(content.trim())
                    || (WRAPPER.is_match(&markup) && (has_action || ACTION_TAG.is_match(&markup)));
            }
        } else {
            if name == "woocommerce/checkout-actions-block"
                && let Some((_, _, has_action)) = open
                    .iter_mut()
                    .rev()
                    .find(|(parent, _, _)| *parent == "woocommerce/checkout")
            {
                *has_action = true;
            }
            if token[3].is_empty() {
                open.push((name, span.end(), false));
            }
        }
    }
    found && open.is_empty()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn checkout_requires_a_native_block_outside_code() {
        let block = r#"<!-- wp:woocommerce/checkout --><div class="wp-block-woocommerce-checkout"></div><!-- /wp:woocommerce/checkout -->"#;
        for invalid in [
            "<!-- wp:woocommerce/checkout /-->",
            "<!-- wp:woocommerce/checkout --><!-- wp:woocommerce/checkout-actions-block /--><!-- /wp:woocommerce/checkout -->",
            "<!-- wp:woocommerce/checkout -->   <!-- /wp:woocommerce/checkout -->",
            "<!-- wp:woocommerce/checkout --><div></div>",
            "<!-- wp:woocommerce/checkout --><div></div><!-- /wp:woocommerce/checkout -->",
            "<!-- wp:woocommerce/checkout --><!-- wp:paragraph /--><!-- /wp:woocommerce/checkout -->",
            &format!("<!-- /wp:group -->{block}"),
            &format!("<!-- wp:group -->{block}<!-- /wp:paragraph -->"),
        ] {
            assert!(!has_checkout_block(invalid), "{invalid}");
        }
        assert!(has_checkout_block(&format!(
            "<!-- wp:group -->{block}<!-- /wp:group -->"
        )));
        assert!(!has_checkout_block("<!-- wp:woocommerce/checkout broken -->"));
        assert!(!has_checkout_block(&format!("~~~html\n{block}\n~~~")));
        assert!(!has_checkout_block(&format!("> ```html\n> {block}\n> ```")));
        assert!(!has_checkout_block(&format!("`{block}`")));
    }

    #[test]
    fn shipping_amount_uses_ascii_digits() {
        assert!(money(&Json::from("15.00")));
        assert!(!money(&Json::from("١٥.٠٠")));
    }
}
