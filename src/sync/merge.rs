//! Per-field three-way merge of sync records (design §5.4 step 3). Fields merge independently against
//! the base; maps merge member-wise; lists merge element-wise by `uid`/`id` (for object lists) or by
//! scalar value (for unique scalar lists), falling back to atomic conflict for ambiguous lists;
//! scalars are atomic. Bodies are merged by line on the server; this takes its answer as `body` input.

use serde_json::{Map, Value};
use std::collections::{HashMap, HashSet};

/// Where a field ended up after merging.
#[derive(Debug, PartialEq)]
pub enum Outcome {
    Merged(Map<String, Value>),
    /// JSON Pointers (`/fields/title`, `/fields/seo/metaTitle`) of the fields both sides changed differently.
    Conflict(Vec<String>),
}

/// Merge the `fields` of two records against their base. Absence and null are different values.
pub fn fields(base: &Map<String, Value>, ours: &Map<String, Value>, theirs: &Map<String, Value>) -> Outcome {
    let mut conflicts = Vec::new();
    let merged = map(base, ours, theirs, "/fields", &mut conflicts);
    if conflicts.is_empty() {
        Outcome::Merged(merged)
    } else {
        Outcome::Conflict(conflicts)
    }
}

fn escape_pointer(segment: &str) -> String {
    segment.replace('~', "~0").replace('/', "~1")
}

fn map(
    base: &Map<String, Value>,
    ours: &Map<String, Value>,
    theirs: &Map<String, Value>,
    at: &str,
    conflicts: &mut Vec<String>,
) -> Map<String, Value> {
    let mut keys: Vec<&String> = Vec::new();
    for key in theirs.keys().chain(ours.keys()).chain(base.keys()) {
        if !keys.contains(&key) {
            keys.push(key);
        }
    }
    let mut out = Map::new();
    for key in keys {
        let pointer = format!("{at}/{}", escape_pointer(key));
        if let Some(value) = value(base.get(key), ours.get(key), theirs.get(key), &pointer, conflicts) {
            out.insert(key.clone(), value);
        }
    }
    out
}

/// One value: None = absent in the result.
fn value(
    base: Option<&Value>,
    ours: Option<&Value>,
    theirs: Option<&Value>,
    at: &str,
    conflicts: &mut Vec<String>,
) -> Option<Value> {
    if ours == theirs {
        return ours.cloned();
    }
    if ours == base {
        return theirs.cloned();
    }
    if theirs == base {
        return ours.cloned();
    }
    if let (Some(Value::Object(b)), Some(Value::Object(o)), Some(Value::Object(t))) = (base, ours, theirs) {
        return Some(Value::Object(map(b, o, t, at, conflicts)));
    }
    if let (Some(Value::Array(b)), Some(Value::Array(o)), Some(Value::Array(t))) = (base, ours, theirs) {
        return Some(Value::Array(list(b, o, t, at, conflicts)));
    }
    conflicts.push(at.to_string());
    ours.cloned()
}

/// Element-level three-way merge for arrays:
/// 1. Keyed object lists (every element across base/ours/theirs is an object with a unique `uid` or `id`).
/// 2. Unique scalar lists (tags, slugs, ref IDs, numbers, booleans).
/// 3. Any other list (unkeyed objects, nested arrays, duplicate scalars) remains an atomic conflict.
fn list(base: &[Value], ours: &[Value], theirs: &[Value], at: &str, conflicts: &mut Vec<String>) -> Vec<Value> {
    if let Some(key_field) = detect_object_key(base, ours, theirs) {
        return merge_keyed_objects(base, ours, theirs, key_field, at, conflicts);
    }
    if is_unique_scalar_list(base) && is_unique_scalar_list(ours) && is_unique_scalar_list(theirs) {
        return merge_scalar_list(base, ours, theirs, at, conflicts);
    }
    conflicts.push(at.to_string());
    ours.to_vec()
}

fn item_key(v: &Value, field: &str) -> Option<String> {
    let obj = v.as_object()?;
    match obj.get(field)? {
        Value::String(s) if !s.is_empty() => Some(s.clone()),
        Value::Number(n) => Some(n.to_string()),
        _ => None,
    }
}

fn list_has_unique_object_keys(items: &[Value], field: &str) -> bool {
    let mut seen = HashSet::with_capacity(items.len());
    for item in items {
        let Some(k) = item_key(item, field) else {
            return false;
        };
        if !seen.insert(k) {
            return false;
        }
    }
    true
}

fn detect_object_key(base: &[Value], ours: &[Value], theirs: &[Value]) -> Option<&'static str> {
    if base.is_empty() && ours.is_empty() && theirs.is_empty() {
        return None;
    }
    ["uid", "id"].into_iter().find(|&field| {
        list_has_unique_object_keys(base, field)
            && list_has_unique_object_keys(ours, field)
            && list_has_unique_object_keys(theirs, field)
    })
}

fn is_scalar(v: &Value) -> bool {
    matches!(v, Value::Null | Value::Bool(_) | Value::Number(_) | Value::String(_))
}

fn scalar_key(v: &Value) -> String {
    match v {
        Value::Null => "n:".into(),
        Value::Bool(b) => format!("b:{b}"),
        Value::Number(n) => format!("num:{n}"),
        Value::String(s) => format!("s:{s}"),
        _ => unreachable!("scalar_key called on non-scalar"),
    }
}

fn is_unique_scalar_list(items: &[Value]) -> bool {
    let mut seen = HashSet::with_capacity(items.len());
    for item in items {
        if !is_scalar(item) || !seen.insert(scalar_key(item)) {
            return false;
        }
    }
    true
}

/// Computes merged ordering for elements identified by string keys, preserving neighbor-anchored
/// additions (so prepending on one side and appending on the other merge cleanly).
fn merge_key_order(
    base_keys: &[String],
    ours_keys: &[String],
    theirs_keys: &[String],
    surviving_base: &HashSet<String>,
    at: &str,
    conflicts: &mut Vec<String>,
) -> Vec<String> {
    let b_common: Vec<&String> = base_keys.iter().filter(|k| surviving_base.contains(*k)).collect();
    let o_common: Vec<&String> = ours_keys.iter().filter(|k| surviving_base.contains(*k)).collect();
    let t_common: Vec<&String> = theirs_keys.iter().filter(|k| surviving_base.contains(*k)).collect();

    let backbone: Vec<String> = if o_common == t_common {
        o_common.into_iter().cloned().collect()
    } else if o_common == b_common {
        t_common.into_iter().cloned().collect()
    } else if t_common == b_common {
        o_common.into_iter().cloned().collect()
    } else {
        conflicts.push(at.to_string());
        o_common.into_iter().cloned().collect()
    };

    // Group additions from each side by the surviving base key immediately preceding them
    // (`None` = before the first surviving base element).
    let collect_additions = |keys: &[String]| -> (Vec<String>, HashMap<String, Vec<String>>) {
        let mut leading = Vec::new();
        let mut after: HashMap<String, Vec<String>> = HashMap::new();
        let mut anchor: Option<&String> = None;
        for k in keys {
            if surviving_base.contains(k) {
                anchor = Some(k);
            } else if !base_keys.contains(k) {
                match anchor {
                    None => leading.push(k.clone()),
                    Some(prev) => after.entry(prev.clone()).or_default().push(k.clone()),
                }
            }
        }
        (leading, after)
    };

    let (o_lead, o_after) = collect_additions(ours_keys);
    let (t_lead, t_after) = collect_additions(theirs_keys);

    let mut out = Vec::new();
    let mut emitted = HashSet::new();
    let mut push = |k: &String| {
        if emitted.insert(k.clone()) {
            out.push(k.clone());
        }
    };
    for k in &o_lead {
        push(k);
    }
    for k in &t_lead {
        push(k);
    }
    for k in &backbone {
        push(k);
        if let Some(items) = o_after.get(k) {
            for a in items {
                push(a);
            }
        }
        if let Some(items) = t_after.get(k) {
            for a in items {
                push(a);
            }
        }
    }
    out
}

fn index_by_object_key<'a>(items: &'a [Value], field: &str) -> (Vec<String>, HashMap<String, &'a Value>) {
    let mut keys = Vec::with_capacity(items.len());
    let mut map = HashMap::with_capacity(items.len());
    for item in items {
        let k = item_key(item, field).expect("validated object key");
        keys.push(k.clone());
        map.insert(k, item);
    }
    (keys, map)
}

fn index_scalars(items: &[Value]) -> (Vec<String>, HashMap<String, &Value>) {
    let mut keys = Vec::with_capacity(items.len());
    let mut map = HashMap::with_capacity(items.len());
    for item in items {
        let k = scalar_key(item);
        keys.push(k.clone());
        map.insert(k, item);
    }
    (keys, map)
}

fn merge_keyed_objects(
    base: &[Value],
    ours: &[Value],
    theirs: &[Value],
    key_field: &str,
    at: &str,
    conflicts: &mut Vec<String>,
) -> Vec<Value> {
    let (b_keys, b_map) = index_by_object_key(base, key_field);
    let (o_keys, o_map) = index_by_object_key(ours, key_field);
    let (t_keys, t_map) = index_by_object_key(theirs, key_field);

    // Base keys present in both sides determine clean relative ordering; base keys modified on one
    // side and deleted on the other must still be visited so `value()` records their conflict.
    let mut both_present = HashSet::new();
    let mut conflict_deleted = Vec::new();
    for k in &b_keys {
        let b = b_map.get(k).copied();
        let o = o_map.get(k).copied();
        let t = t_map.get(k).copied();
        let deleted = (o.is_none() && t.is_none()) || (o.is_none() && t == b) || (t.is_none() && o == b);
        if deleted {
            continue;
        }
        if o.is_some() && t.is_some() {
            both_present.insert(k.clone());
        } else {
            conflict_deleted.push(k.clone());
        }
    }

    let ordered = merge_key_order(&b_keys, &o_keys, &t_keys, &both_present, at, conflicts);
    let mut out = Vec::with_capacity(ordered.len() + conflict_deleted.len());
    for k in ordered {
        let b = b_map.get(&k).copied();
        let o = o_map.get(&k).copied();
        let t = t_map.get(&k).copied();
        let pointer = format!("{at}/{}", escape_pointer(&k));
        if let Some(merged) = value(b, o, t, &pointer, conflicts) {
            out.push(merged);
        }
    }
    for k in conflict_deleted {
        let b = b_map.get(&k).copied();
        let o = o_map.get(&k).copied();
        let t = t_map.get(&k).copied();
        let pointer = format!("{at}/{}", escape_pointer(&k));
        if let Some(merged) = value(b, o, t, &pointer, conflicts) {
            out.push(merged);
        }
    }
    out
}

fn merge_scalar_list(
    base: &[Value],
    ours: &[Value],
    theirs: &[Value],
    at: &str,
    conflicts: &mut Vec<String>,
) -> Vec<Value> {
    let (b_keys, b_map) = index_scalars(base);
    let (o_keys, o_map) = index_scalars(ours);
    let (t_keys, t_map) = index_scalars(theirs);

    let mut surviving_base = HashSet::new();
    for k in &b_keys {
        if o_map.contains_key(k) && t_map.contains_key(k) {
            surviving_base.insert(k.clone());
        }
    }

    let ordered = merge_key_order(&b_keys, &o_keys, &t_keys, &surviving_base, at, conflicts);
    let mut out = Vec::with_capacity(ordered.len());
    for k in ordered {
        if let Some(v) = o_map.get(&k).or_else(|| t_map.get(&k)).or_else(|| b_map.get(&k)) {
            out.push((*v).clone());
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn obj(v: Value) -> Map<String, Value> {
        v.as_object().unwrap().clone()
    }

    fn merge(base: Value, ours: Value, theirs: Value) -> Outcome {
        fields(&obj(base), &obj(ours), &obj(theirs))
    }

    #[test]
    fn one_side_changed_takes_that_side() {
        assert_eq!(
            merge(
                json!({"title": "a", "tags": ["x"]}),
                json!({"title": "b", "tags": ["x"]}),
                json!({"title": "a", "tags": ["y"]})
            ),
            Outcome::Merged(obj(json!({"title": "b", "tags": ["y"]})))
        );
    }

    #[test]
    fn both_changed_to_the_same_value_agree() {
        assert_eq!(
            merge(json!({"t": 1}), json!({"t": 2}), json!({"t": 2})),
            Outcome::Merged(obj(json!({"t": 2})))
        );
    }

    #[test]
    fn a_scalar_changed_differently_conflicts() {
        assert_eq!(
            merge(
                json!({"t": "a", "u": 1}),
                json!({"t": "b", "u": 1}),
                json!({"t": "c", "u": 2})
            ),
            Outcome::Conflict(vec!["/fields/t".into()])
        );
    }

    #[test]
    fn maps_merge_member_wise() {
        assert_eq!(
            merge(
                json!({"seo": {"a": 1, "b": 1}}),
                json!({"seo": {"a": 2, "b": 1}}),
                json!({"seo": {"a": 1, "b": 3}})
            ),
            Outcome::Merged(obj(json!({"seo": {"a": 2, "b": 3}})))
        );
        assert_eq!(
            merge(
                json!({"seo": {"a/b": 1}}),
                json!({"seo": {"a/b": 2}}),
                json!({"seo": {"a/b": 3}})
            ),
            Outcome::Conflict(vec!["/fields/seo/a~1b".into()])
        );
    }

    #[test]
    fn scalar_lists_merge_element_wise() {
        assert_eq!(
            merge(json!({"l": [1, 2]}), json!({"l": [1, 2, 3]}), json!({"l": [0, 1, 2]})),
            Outcome::Merged(obj(json!({"l": [0, 1, 2, 3]})))
        );
        assert_eq!(
            merge(
                json!({"tags": ["a", "b", "c"]}),
                json!({"tags": ["a", "c", "d"]}),
                json!({"tags": ["a", "b", "c", "e"]})
            ),
            Outcome::Merged(obj(json!({"tags": ["a", "c", "d", "e"]})))
        );
        // Conflicting reorders of the same surviving base elements conflict cleanly.
        assert_eq!(
            merge(
                json!({"tags": ["a", "b", "c"]}),
                json!({"tags": ["b", "a", "c"]}),
                json!({"tags": ["c", "b", "a"]})
            ),
            Outcome::Conflict(vec!["/fields/tags".into()])
        );
    }

    #[test]
    fn keyed_object_lists_merge_by_uid_and_id() {
        // Independent field edits on the same item + independent additions + deletion all merge.
        assert_eq!(
            merge(
                json!({"items": [{"uid": "u1", "name": "One", "count": 1}, {"uid": "u2", "name": "Two"}]}),
                json!({"items": [{"uid": "u1", "name": "One!", "count": 1}, {"uid": "u3", "name": "Three"}]}),
                json!({"items": [{"uid": "u1", "name": "One", "count": 2}, {"uid": "u2", "name": "Two"}, {"uid": "u4", "name": "Four"}]})
            ),
            Outcome::Merged(obj(json!({"items": [
                {"uid": "u1", "name": "One!", "count": 2},
                {"uid": "u3", "name": "Three"},
                {"uid": "u4", "name": "Four"}
            ]})))
        );
        // Same field on the same id edited differently conflicts with a pinpoint JSON pointer.
        assert_eq!(
            merge(
                json!({"items": [{"id": 1, "name": "A"}]}),
                json!({"items": [{"id": 1, "name": "B"}]}),
                json!({"items": [{"id": 1, "name": "C"}]})
            ),
            Outcome::Conflict(vec!["/fields/items/1/name".into()])
        );
        // Modify vs delete on the same item conflicts at the item pointer.
        assert_eq!(
            merge(
                json!({"items": [{"id": 1, "name": "A"}]}),
                json!({"items": [{"id": 1, "name": "B"}]}),
                json!({"items": []})
            ),
            Outcome::Conflict(vec!["/fields/items/1".into()])
        );
    }

    #[test]
    fn unkeyed_object_lists_remain_atomic_conflicts() {
        assert_eq!(
            merge(
                json!({"blocks": [{"text": "a"}]}),
                json!({"blocks": [{"text": "b"}]}),
                json!({"blocks": [{"text": "c"}]})
            ),
            Outcome::Conflict(vec!["/fields/blocks".into()])
        );
    }

    #[test]
    fn null_and_absent_differ() {
        assert_eq!(
            merge(json!({"e": "x"}), json!({"e": null}), json!({})),
            Outcome::Conflict(vec!["/fields/e".into()])
        );
        assert_eq!(
            merge(json!({"e": "x"}), json!({"e": null}), json!({"e": "x"})),
            Outcome::Merged(obj(json!({"e": null})))
        );
    }
}
