//! Collect render dependencies from the emitted function graph, after app exports have names.

use crate::compile::RouteEffects;
use crate::schema::{Access, CacheClass, RouteDependency, RoutePlan, Schema};
use std::collections::{BTreeSet, HashMap, HashSet};

/// Returns the pages whose paged `<CollectionLoop>` meets a `search.page` that is not a whole
/// number: the loop reads `?page=N`, and the page would read the same parameter as something else.
pub(super) fn build(
    schema: &mut Schema,
    effects: &RouteEffects,
    calls: &HashMap<String, HashSet<String>>,
) -> Vec<String> {
    let mut clashes = Vec::new();
    let Some(app) = &mut schema.app else { return clashes };
    for (path, file) in &mut app.files {
        if crate::app::is_image_template(path)
            && let Some(component) = file.component.as_deref()
        {
            let (deps, private, _) = analyze(
                vec![component],
                Vec::new(),
                effects,
                calls,
                &schema.collections,
                &schema.globals,
            );
            file.image_private = private;
            file.image_dependencies = deps.into_iter().collect();
        }
    }
    let auto_prebuild = schema.store.is_none() && schema.wp_hooks.is_empty() && schema.locales.is_none();
    for (route, special) in app
        .routes
        .iter_mut()
        .map(|route| (route, None))
        .chain(app.not_found.iter_mut().map(|route| (route, Some("not-found"))))
        .chain(app.not_found_in.values_mut().map(|route| (route, Some("not-found"))))
        .chain(app.login.iter_mut().map(|route| (route, Some("login"))))
    {
        let files = route
            .layouts
            .iter()
            .chain(route.page.iter())
            .filter_map(|f| app.files.get(f));
        let mut pending = Vec::new();
        let mut private = special == Some("login");
        let mut pure = route.page.is_some();
        for file in files {
            if let Some(guard) = &file.guard {
                private = true;
                if let crate::schema::Access::Fn(name) = guard {
                    pending.push(name.as_str());
                }
            }
            if let Some(name) = file.component.as_deref() {
                pending.push(name);
                pure &= effects.literal_markup.contains(name);
            }
            if let Some(name) = file.metadata.as_ref().and_then(|meta| meta["fn"].as_str()) {
                pure = false;
                pending.push(name);
            }
        }
        let page = route.page.as_ref().and_then(|page| app.files.get(page));
        let search = page.and_then(|page| page.search.as_ref());
        let mut data = Vec::new();
        if let Some((collection, bindings)) = &route.kind {
            data.push(RouteDependency::RouteItem {
                collection: collection.clone(),
                bindings: bindings.iter().cloned().collect(),
            });
            if schema.collections.get(collection).is_some_and(|spec| spec.hierarchical) {
                data.push(RouteDependency::Relation {
                    collection: collection.clone(),
                    field: "parent".into(),
                    target: collection.clone(),
                });
            }
        }
        let settled = is_settled(&pending, effects, calls);
        let (mut dependencies, reads_private, paged) =
            analyze(pending, data, effects, calls, &schema.collections, &schema.globals);
        private |= reads_private;
        if route.page.is_none() || special.is_some() {
            dependencies.insert(RouteDependency::opaque(special.unwrap_or("HTTP handler")));
        }
        if page.is_some_and(|page| page.kept.is_some()) {
            dependencies.insert(RouteDependency::opaque("kept"));
        }
        // Editor saves purge the fixed route directly. A prebuilt page would
        // bypass its runtime lookup and keep serving the original copy.
        let literal_markup = pure && search.is_none() && dependencies.is_empty() && route.is_literal();
        let immutable = literal_markup && !route.editable_tsx;
        let class = if private {
            CacheClass::RequestPrivate
        } else if immutable {
            CacheClass::Immutable
        } else if literal_markup {
            CacheClass::AnonymousPublic
        } else if dependencies.is_empty()
            || dependencies
                .iter()
                .any(|dep| matches!(dep, RouteDependency::Opaque { .. }))
        {
            CacheClass::Unknown
        } else {
            CacheClass::AnonymousPublic
        };
        // Keep the default shared window for data and unknown routes while runtime WordPress hooks
        // can still contribute to the response.
        let window = if private {
            0
        } else {
            page.and_then(|page| page.revalidate)
                .map_or(300, |seconds| seconds.min(300))
        };
        let dependencies = dependencies.into_iter().collect::<Vec<_>>();
        let fixed_purge = route.is_literal()
            && special.is_none()
            && matches!(class, CacheClass::Immutable | CacheClass::AnonymousPublic)
            && dependencies.iter().all(|dep| dep.purge_key().is_some());
        // Every visitor gets the same page, whenever it is rendered. An editor's text needs the render.
        // A static site has already chosen every page, and its export stores what the render gives.
        if settled
            && auto_prebuild
            && !route.prerender
            && special.is_none()
            && !private
            && dependencies.is_empty()
            && search.is_none()
            && route.is_literal()
            && !route.editable_tsx
            && route.page.as_deref().is_some_and(|file| file.ends_with(".tsx")) // WordPress holds a page.md.
            && page.is_some_and(|page| {
                page.component.is_some()
                    && page.prerender.is_none()
                    && page.revalidate.is_none()
                    && page.methods.is_empty()
            })
        {
            route.prerender = true;
            route.chosen = true;
        }
        if paged
            && search
                .and_then(|search| search.fields.get("page"))
                .is_some_and(|field| field.ty != crate::schema::ColType::Integer)
            && let Some(file) = &route.page
        {
            clashes.push(file.clone());
        }
        route.plan = Some(RoutePlan {
            class,
            window,
            dependencies,
            // A paged `<CollectionLoop>` reads `?page=N`: the page's own parameter, so its pages are
            // shared and purged like the first one.
            search: search
                .into_iter()
                .flat_map(|search| search.fields.keys().cloned())
                .chain(
                    (paged && !search.is_some_and(|search| search.fields.contains_key("page")))
                        .then(|| "page".to_string()),
                )
                .collect(),
            fixed_purge,
        });
    }
    if let Some(layout) = &mut app.page_layout {
        let files: Vec<_> = layout.layouts.iter().filter_map(|path| app.files.get(path)).collect();
        let pending = files
            .iter()
            .flat_map(|file| {
                let metadata = file.metadata.as_ref().and_then(|meta| meta["fn"].as_str());
                file.component.as_deref().into_iter().chain(metadata)
            })
            .collect();
        let (dependencies, reads_private, _) = analyze(
            pending,
            Vec::new(),
            effects,
            calls,
            &schema.collections,
            &schema.globals,
        );
        let private = reads_private || files.iter().any(|file| file.guard.is_some());
        layout.plan = Some(RoutePlan {
            // What the WordPress page inside the layouts reads is not known here.
            class: if private {
                CacheClass::RequestPrivate
            } else {
                CacheClass::Unknown
            },
            window: if private { 0 } else { 300 },
            dependencies: dependencies.into_iter().collect(),
            search: Vec::new(),
            fixed_purge: false,
        });
    }
    clashes
}

/// FieldAccess evaluates read rules recursively through groups, repeaters and every block layout.
fn field_read_policies<'a>(fields: &'a indexmap::IndexMap<String, crate::schema::Column>, pending: &mut Vec<&'a str>) {
    for field in fields.values() {
        if let Some(Access::Fn(name)) = field.access.get("read") {
            pending.push(name);
        }
        for nested in field
            .fields
            .iter()
            .chain(field.layouts.iter().flat_map(|layouts| layouts.values()))
        {
            field_read_policies(nested, pending);
        }
    }
}

/// Whether nothing these functions run reads data, shows text an editor can change on another page, or
/// can answer differently the next time.
fn is_settled(roots: &[&str], effects: &RouteEffects, calls: &HashMap<String, HashSet<String>>) -> bool {
    let mut pending = roots.to_vec();
    let mut seen = HashSet::new();
    while let Some(name) = pending.pop() {
        if !seen.insert(name) {
            continue;
        }
        if effects.varies.contains(name)
            || effects.private.contains(name)
            || effects.texts.get(name).is_some_and(|found| !found.is_empty())
            || effects.dependencies.get(name).is_some_and(|found| !found.is_empty())
        {
            return false;
        }
        let next = [calls.get(name), effects.shares.get(name)];
        pending.extend(next.into_iter().flatten().flatten().map(String::as_str));
    }
    true
}

/// Follow the same helper calls and read policies for each independent render.
fn analyze<'a>(
    mut pending: Vec<&'a str>,
    mut data: Vec<RouteDependency>,
    effects: &RouteEffects,
    calls: &'a HashMap<String, HashSet<String>>,
    collections: &'a indexmap::IndexMap<String, crate::schema::Collection>,
    globals: &'a indexmap::IndexMap<String, crate::schema::Global>,
) -> (BTreeSet<RouteDependency>, bool, bool) {
    let mut seen = HashSet::new();
    let mut seen_data = HashSet::new();
    let mut dependencies = BTreeSet::new();
    let mut private = false;
    let mut paged = false;
    loop {
        if let Some(name) = pending.pop() {
            if seen.insert(name) {
                data.extend(effects.dependencies.get(name).into_iter().flatten().cloned());
                pending.extend(calls.get(name).into_iter().flatten().map(String::as_str));
                private |= effects.private.contains(name);
                paged |= effects.paged.contains(name);
            }
            continue;
        }
        let Some(dep) = data.pop() else { break };
        let key = match &dep {
            RouteDependency::List { collection }
            | RouteDependency::Count { collection }
            | RouteDependency::Search { collection }
            | RouteDependency::Row { collection }
            | RouteDependency::RouteItem { collection, .. } => Some((false, collection.as_str())),
            RouteDependency::Relation { target, .. } => Some((false, target.as_str())),
            RouteDependency::Global { name, .. } => Some((true, name.as_str())),
            _ => None,
        };
        if let Some((global, key)) = key
            && seen_data.insert((global, key.to_string()))
        {
            let rules = if global {
                globals.get(key).map(|spec| (&spec.access, &spec.fields))
            } else {
                collections.get(key).map(|spec| (&spec.access, &spec.columns))
            };
            if let Some((rules, fields)) = rules {
                if let Some(Access::Fn(name)) = rules.get("read") {
                    pending.push(name);
                }
                field_read_policies(fields, &mut pending);
            }
        }
        dependencies.insert(dep);
    }
    (dependencies, private, paged)
}
