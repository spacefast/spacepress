//! The compiler in memory: a loaded program and the previous snapshot in, every generated text out.
//! Nothing here reads or writes a project; `commands::build` does that around it for the CLI and
//! `wasm` hands it sources from a browser.

mod app;
pub(crate) use app::stem;
pub(crate) mod exports;
mod route_plan;
use crate::diag::{Diag, Span};
use crate::extract::Slot;
use crate::schema::{Access, DefaultKind, Owner};
use crate::{client, compile, diag, eval, extract, loader, migrate, schema, schema_php, wp_plugins};
use std::path::Path;

type HookFunctions = indexmap::IndexMap<(String, schema::HookKind), Vec<(Option<usize>, String)>>;

pub struct Built {
    pub plugins: Option<wp_plugins::Config>,
    /// Every file under `sp/_generated/client/`.
    pub client_files: Vec<(String, Vec<u8>)>,
    /// `sp/_generated/openapi.json`: the app's HTTP API, from the same schema as the client.
    pub openapi: serde_json::Value,
    pub schema: schema::Schema,
    pub functions_php: String,
    /// The TypeScript lines `functions_php` was compiled from.
    pub functions_map: compile::sourcemaps::LineMap,
    pub snapshot: serde_json::Value,
    /// New migration folders (`<id>/{ops.json,migration.sql}`); empty when the SQL schema did not change.
    pub migrations: Vec<migrate::MigrationEntry>,
    pub gen_ts: String,
    /// `sp/_generated/routes.d.ts`, when the app has `sp/app/` routes.
    pub routes_ts: Option<String>,
    /// Per-route `./$types.d.ts` declarations under `<dir>/_generated/types/`.
    pub route_type_files: Vec<(String, String)>,
    /// Project-relative frontend module and its contents, only before the first frontend build.
    pub unbuilt_frontend: Option<(String, String)>,
    /// Zero-server-code `<dir>/_generated/api.js` runtime bridge.
    pub api_js: String,
    /// Strongly typed `<dir>/_generated/api.d.ts` declarations matching `api_js`.
    pub api_d_ts: String,
    /// Destructive steps in the new migrations.
    pub warnings: Vec<String>,
    /// Declared WordPress plugins outside `wp_plugins/supported.json`; they still install.
    pub unsupported_plugins: Vec<String>,
    /// Places in the app's code, or its packages, that can fail when PHP runs.
    pub code_warnings: Vec<String>,
    /// CSS that browsers skip in the imported stylesheets, with its place.
    pub style_warnings: Vec<String>,
    pub hints: Vec<String>,
    /// Where `defineConfig({ style })` is written.
    pub(crate) style_span: Span,
    /// `sp/_generated/plugins.lock.json` as this build settled it (None without plugins or a lock).
    pub plugin_lock: Option<serde_json::Value>,
    /// The same file as this build read it.
    pub(crate) plugin_lock_read: Option<serde_json::Value>,
    /// What changed in the lock, one line each, for the command line.
    pub plugin_changes: Vec<String>,
    /// Each plugin's locked and inferred grant and read→send flows, for `spacepress check --json`.
    pub plugin_report: serde_json::Value,
    /// Abilities (and later hooks and functions) the compiled code uses from WordPress.
    pub wordpress_uses: Vec<compile::WordPressUse>,
    /// With `runtimeSchema`: which fields the project's source names (`sp/app/references.php`).
    pub references: Option<serde_json::Value>,
    /// `sp/_generated/theme.css`: Tailwind v4 tokens for `defineConfig({ style })` ([`crate::theme`]).
    pub theme_css: String,
    /// Resolved project directory layout (`defineConfig({ dir })`, default `"sp"`).
    pub layout: crate::layout::Layout,
    /// The target chosen by the loader for each browser component the type checker reads.
    #[cfg(feature = "typecheck")]
    pub browser_files: Vec<(std::path::PathBuf, crate::typecheck::BrowserRuntime)>,
}

/// The schema ledger, committed with the project: `snapshot.json` and the numbered SQL that
/// `Wp\Migrator` applies. Lives with the other generated files (spec §1).
pub const LEDGER: &str = "sp/_generated/migrations";

/// The refusal for a project whose ledger is still where it was before `_generated/`, rather than
/// a first build, which would plan every table again.
pub fn moved_ledger_for(layout: &crate::layout::Layout) -> Diag {
    let old = layout.old_ledger();
    let ledger = layout.migrations();
    let generated = layout.generated();
    Diag::new(Span::NONE, format!("{old}/ moved to {ledger}/")).help(format!(
        "move it with `mkdir -p {generated} && rmdir {ledger} 2>/dev/null; git mv {old} {ledger}`, then build again"
    ))
}

/// The previous migrations in the ledger, folded into the baseline schema state.
#[derive(Debug)]
pub struct Previous {
    /// Existing migration IDs from `<ledger>/<id>/ops.json` in sorted order.
    pub ids: Vec<String>,
    /// Folded schema state produced by replaying every committed `ops.json`.
    pub folded: migrate::FoldedState,
    /// Snapshot view of the folded state.
    pub snapshot: serde_json::Value,
    /// Refuse any plugin grant `sp/_generated/plugins.lock.json` doesn't already hold (CI, `--frozen`).
    pub frozen: bool,
}

impl Previous {
    /// A first build: empty baseline, no prior migrations.
    pub fn none() -> Self {
        let folded = migrate::FoldedState::empty();
        let snapshot = folded.to_snapshot();
        Previous {
            ids: Vec::new(),
            folded,
            snapshot,
            frozen: false,
        }
    }

    /// Reconstructs the baseline by folding every `(id, ops_json)` folder entry in sorted ID order.
    /// Incompatible parallel-branch edits fail here with a diagnostic naming both migration IDs.
    pub fn from_entries(entries: Vec<(String, serde_json::Value)>) -> Result<Self, Diag> {
        let folded = migrate::fold(&entries)?;
        let snapshot = folded.to_snapshot();
        let ids = folded.history.clone();
        Ok(Previous {
            ids,
            folded,
            snapshot,
            frozen: false,
        })
    }
}

#[derive(Clone, Copy)]
pub(crate) struct BuildOptions {
    /// Whether to emit formatted PHP, OpenAPI, declarations, theme CSS, and OG PNGs.
    /// Set to `false` for capture/check paths that only need diagnostics, schema, plugins, and snapshot/migration checks.
    pub emit: bool,
}

/// Compiles a loaded program. `project` names the app (its directory name becomes the plugin's);
/// `previous` is asked for the last build once the config has compiled, so a config error is reported
/// before a snapshot problem.
pub fn build(
    project: &Path,
    program: &loader::Program,
    previous: impl FnOnce() -> Result<Previous, Diag>,
) -> Result<Built, Vec<Diag>> {
    build_with_options(project, program, previous, BuildOptions { emit: true })
}

pub(crate) fn build_with_options(
    project: &Path,
    program: &loader::Program,
    previous: impl FnOnce() -> Result<Previous, Diag>,
    options: BuildOptions,
) -> Result<Built, Vec<Diag>> {
    let _types = crate::types::BuildTypes::enter();
    // A checkout from before `sp/_generated/` would have its locks ignored (and replaced) and an old
    // client loaded as app code.
    let root = program.modules[program.entry]
        .path
        .parent()
        .expect("the entry has a directory");
    if let Some((message, help)) = crate::layout::old_in_checkout_for(|p| program.fs.exists(p), root, &program.layout) {
        return Err(vec![
            Diag::new(Span::NONE, message).help(help).phase(diag::Code::Schema),
        ]);
    }
    let mut diagnostics: Vec<Diag> = Vec::new();
    let mut ev = eval::Evaluator::new(program);
    let config = ev.run();
    drain_eval(&mut ev, &mut diagnostics);
    let config = match config {
        Ok(config) => config,
        Err(d) => {
            diagnostics.push(d.phase(diag::Code::Evaluation));
            return Err(diagnostics);
        }
    };
    let config_span = module_start(program, program.entry);
    exports::register(program, &mut ev, &config, &mut diagnostics);
    let runtime_lock = match crate::runtime_schema::declare(program, &mut ev, &config) {
        Ok(lock) => lock,
        Err(d) => {
            diagnostics.push(d);
            return Err(diagnostics);
        }
    };
    let dir_name = project
        .file_name()
        .map(|n| extract::slugify_name(&n.to_string_lossy()))
        .unwrap_or_else(|| "app".into());
    let mut ext = match extract::extract(&config, &mut ev, config_span, &dir_name) {
        Ok(ext) => ext,
        Err(d) => {
            diagnostics.push(d.phase(diag::Code::Schema));
            return Err(diagnostics);
        }
    };
    // Hosts adapting an old capture record the original root as an alias. Resolve sync
    // directories after evaluation, including patterns supplied through constants or helpers.
    if loader::legacy_capture(&*program.fs, root) {
        for collection in ext.schema.collections.values_mut() {
            if let Some(sync) = &mut collection.sync
                && let Some(dir) = sync["dir"].as_str()
            {
                if dir == "tp" {
                    sync["dir"] = crate::layout::ROOT.into();
                } else if let Some(rest) = dir.strip_prefix("tp/") {
                    sync["dir"] = format!("{}/{rest}", crate::layout::ROOT).into();
                }
            }
        }
    }
    let blocks = components(program, &mut ev, &mut ext, &mut diagnostics);
    drain_eval(&mut ev, &mut diagnostics);
    app::materialize_builtins(program, &mut ext);
    if let Err(d) = app::apply_permalinks(&mut ext, config_span) {
        diagnostics.push(d.phase(diag::Code::Schema));
    }
    app::register(program, &mut ev, &mut ext, &blocks, &mut diagnostics);
    if let Err(d) = crate::content_page::register(program, &mut ext) {
        diagnostics.push(d.phase(diag::Code::Schema));
    }
    if let Err(d) = crate::commerce::pages(&ext.schema, config_span) {
        diagnostics.push(d.phase(diag::Code::Schema));
    }
    if let Err(d) = crate::runtime_schema::apply(runtime_lock.as_ref(), &mut ev, &mut ext) {
        diagnostics.push(d);
    }
    // Resolve field maps and handler annotations before admin screens, handlers and the client read inputs.
    // `BuildTypes::enter` above started this build with no cached column addresses.
    let (inputs, input_errors) = {
        let mut c = compile::Compiler::new(&ext.schema, &mut ev, &ext, program);
        c.infer_inputs(&ext.roots)
    };
    // Inference may cache JSON types by column address. Input application can move columns,
    // and the ability catalog is built before the main compiler resolves JSON types.
    crate::types::JSON_TYPES.with(|types| types.borrow_mut().clear());
    compile::apply_inputs(&mut ext.schema, inputs);
    diagnostics.extend(input_errors);
    // A typed input that couldn't be read has its error; checking its handler against an empty
    // input would only add a false one.
    let schema = &ext.schema;
    ext.roots.retain(|root| match &root.slot {
        Slot::ActionHandler { action } => {
            let a = &schema.actions[action];
            !a.typed_input || a.input_ty.is_some()
        }
        Slot::JobHandler { job } => {
            let j = &schema.jobs[job];
            !j.typed_input || j.input_ty.is_some()
        }
        _ => true,
    });
    if let Err(d) = extract::screens(&config, &mut ev, config_span, &mut ext) {
        diagnostics.push(d.phase(diag::Code::Schema));
    }
    drop(config);
    let roots = std::mem::take(&mut ext.roots);
    let action_results;
    let component_props;
    let islands;
    let react_islands;
    let wordpress_uses;
    let compile_hints;
    let compile_warnings;
    let queried;
    let route_effects;
    let route_calls;
    let lock = match read_lock(program) {
        Ok(lock) => lock,
        Err(d) => {
            diagnostics.push(d);
            return Err(diagnostics);
        }
    };
    let catalog = crate::wordpress::abilities::Catalog::new(&ext.schema, &lock);
    let legacy_theme = program.layout.rel("theme.json");
    if program.fs.exists(&program.root.join(&legacy_theme)) {
        ext.hints.push(format!(
            "{legacy_theme} no longer applies. Move its styles to CSS or defineConfig({{ style }})."
        ));
    }
    if let Err(d) = resolve_fonts(program, root, &mut ext, options.emit) {
        diagnostics.push(d);
    }
    // Each bundled family's metric-matched fallback goes right after it in the style's stacks, so
    // `--font-sans` and the rest swap without a layout shift.
    let fallbacks: Vec<String> = crate::fonts::fallback_faces(&ext.schema.bundled_fonts, ext.schema.style.as_ref())
        .into_iter()
        .map(|(family, _)| family)
        .collect();
    if let Some(style) = ext.schema.style.as_mut() {
        for stack in [&mut style.sans, &mut style.heading, &mut style.mono] {
            *stack = crate::fonts::with_fallbacks(stack, &fallbacks);
        }
    }
    if let Err(d) = resolve_meta(program, root, &mut ext, options.emit) {
        diagnostics.push(d);
    }
    if crate::app_plugin::guarded(&ext.schema) {
        for asset in program.assets.values() {
            if asset.emits_file()
                && ext.schema.assets.contains_key(&asset.file)
                && !crate::assets::for_pages(&asset.file, false)
            {
                diagnostics.push(
                    Diag::new(Span::NONE, crate::app_plugin::outside_the_rules(&asset.source))
                        .phase(diag::Code::Import),
                );
            }
        }
    }
    // The loader collects imports in a hash map. Their order in generated PHP affects
    // the app hash in every public asset URL, even when the files are unchanged.
    ext.schema.assets.sort_unstable_keys();
    ext.schema.assets_meta.sort_unstable_keys();
    // Each collection hook kind: its compiled functions, by owning plugin (None: the app).
    let mut hooks: HookFunctions = indexmap::IndexMap::new();
    let plugin_lock_rel = program.layout.plugins_lock();
    let plugin_lock = match read_plugin_lock(program, &project.join(&plugin_lock_rel), &plugin_lock_rel) {
        Ok(lock) => lock,
        Err(d) => {
            diagnostics.push(d);
            return Err(diagnostics);
        }
    };
    let previous_value;
    let page_only_calls: Vec<String>;
    let mut personal_actions = Vec::new();
    let mut blank_components = std::collections::BTreeSet::new();
    let (functions, source_files, slots, settled) = {
        let mut precision = compile::EffectPrecision::Fast;
        let (mut c, slots) = loop {
            let mut c = compile::Compiler::new(&ext.schema, &mut ev, &ext, program);
            c.abilities = catalog.clone();
            if let Err(d) = c.resolve_json_types() {
                diagnostics.push(d.phase(diag::Code::Compile));
            }
            match c.compile_roots_with_precision(&roots, precision) {
                Ok(slots) => break (c, slots),
                // Early widening can lose an untouched field's literal type. Retry once
                // with a fresh compiler so failed helpers and emitted PHP cannot leak.
                Err(_) if diagnostics.is_empty() && c.used_broad_typed_effects() => {
                    precision = compile::EffectPrecision::Precise;
                }
                Err(compile_errors) => {
                    diagnostics.extend(compile_errors);
                    return Err(diagnostics);
                }
            }
        };
        if !diagnostics.is_empty() {
            return Err(diagnostics);
        }
        action_results = std::mem::take(&mut c.action_results);
        component_props = std::mem::take(&mut c.component_props);
        islands = std::mem::take(&mut c.islands);
        react_islands = std::mem::take(&mut c.react_islands);
        wordpress_uses = std::mem::take(&mut c.wordpress_uses);
        queried = std::mem::take(&mut c.queried);
        compile_hints = std::mem::take(&mut c.hints);
        compile_warnings = std::mem::take(&mut c.warnings);
        for ((slot, name), root) in slots.iter().zip(&roots) {
            if let Slot::Hook { table, kind } = slot {
                hooks
                    .entry((table.clone(), *kind))
                    .or_default()
                    .push((root.plugin, name.clone()));
            }
        }
        // Plugins first, in `use` order, then the app's own hook.
        for ((table, kind), list) in &mut hooks {
            list.sort_by_key(|(plugin, _)| plugin.unwrap_or(usize::MAX));
            if list.len() > 1 {
                let names: Vec<String> = list.iter().map(|(_, n)| n.clone()).collect();
                let chain = c.chain(table, *kind, &names);
                *list = vec![(None, chain)];
            }
        }
        // The lock settles before anything is emitted, so a refused plugin generates nothing.
        let reach = |mut stack: Vec<String>| {
            let mut reached: std::collections::BTreeSet<_> = stack.iter().cloned().collect();
            while let Some(f) = stack.pop() {
                for callee in c.calls.get(&f).into_iter().flatten() {
                    if reached.insert(callee.clone()) {
                        stack.push(callee.clone());
                    }
                }
            }
            reached
        };
        let component = |root: &extract::Root| matches!(root.slot, Slot::Component { .. });
        let key = |root: &extract::Root| std::rc::Rc::as_ptr(&root.closure) as usize;
        let blank = c.blank_react_components(&roots.iter().filter(|r| component(r)).map(key).collect());
        if !blank.is_empty() {
            let reach_from = |keep: &dyn Fn(&extract::Root) -> bool| {
                let kept = slots.iter().zip(&roots).filter(|(_, root)| keep(root));
                reach(kept.map(|((_, name), _)| name.clone()).collect())
            };
            // Every component file's exports compile, used or not. Only a content block has no caller.
            let used = reach_from(&|root| !component(root) || ext.block_components.contains_key(&key(root)));
            // A client component may compile before an island and get nothing for it, wherever it is.
            let client = reach_from(&|root| {
                component(root) && program.modules[root.closure.func.module].is_interactivity_client()
            });
            let shown = blank
                .into_iter()
                .filter(|(name, _)| used.contains(*name) && !client.contains(*name));
            blank_components.extend(shown.map(|(_, hint)| hint));
        }
        let mut handlers = Vec::new();
        // Each action: its ability's name, and every function its handler reaches.
        let app = crate::wordpress::abilities::kebab(&ext.schema.name);
        let mut actions = Vec::new();
        for ((slot, name), root) in slots.iter().zip(&roots) {
            let action = match slot {
                Slot::ActionHandler { action } => Some(action),
                _ => None,
            };
            if root.plugin.is_none() && action.is_none() {
                continue;
            }
            let reached = reach(vec![name.clone()]);
            if let Some(plugin) = root.plugin {
                handlers.push((plugin, name.clone(), reached.clone()));
            }
            if let Some(action) = action {
                let ability = format!("{app}/{}", crate::wordpress::abilities::kebab(action));
                actions.push((action.clone(), ability, reached));
            }
        }
        // An action is personal when its code reads orders or calls an ability that needs the grant,
        // or calls an action that is. Repeated until nothing changes, so a chain of actions calling
        // actions is followed to its end.
        let mut personal_abilities = std::collections::BTreeSet::new();
        loop {
            let found: Vec<_> = actions
                .iter()
                .filter(|(_, ability, reached)| {
                    !personal_abilities.contains(ability)
                        && reached.iter().any(|f| {
                            c.personal.contains(f)
                                || c.ability_calls
                                    .get(f)
                                    .is_some_and(|called| called.iter().any(|a| personal_abilities.contains(a)))
                        })
                })
                .map(|(action, ability, _)| (action.clone(), ability.clone()))
                .collect();
            if found.is_empty() {
                break;
            }
            for (action, ability) in found {
                personal_abilities.insert(ability);
                personal_actions.push(action);
            }
        }
        let prev = previous().map_err(|d| vec![d])?;
        // A hint: the call can sit in a branch the action never takes, and earlier releases built it.
        page_only_calls = c
            .halts_outside_pages(&slots)
            .iter()
            .map(|d| diag::render_as_hint(d, root))
            .collect();
        let settled = crate::plugins::settle(&ext.uses, &c.uses, &handlers, plugin_lock.as_ref(), prev.frozen)
            .map_err(|d| vec![d.phase(diag::Code::Compile)])?;
        previous_value = prev;
        for ((_, hosts), function) in settled.hosts.iter().zip(&c.host_functions) {
            let value = match hosts {
                None => "null".to_string(),
                Some(hosts) => format!("[{}]", crate::schema_php::php_strs(hosts)),
            };
            c.output
                .push_str(&format!("/**\n * Return the plugin's permitted outbound HTTP hosts.\n *\n * @return string[]|null\n */\nfunction {function}(): ?array {{\n\treturn {value};\n}}\n\n"));
        }
        route_effects = std::mem::take(&mut c.route_effects);
        route_calls = std::mem::take(&mut c.calls);
        let source_files = c.source_files();
        (std::mem::take(&mut c.output), source_files, slots, settled)
    };
    ext.hints.extend(blank_components);
    ext.hints.extend(page_only_calls);
    drop(roots);
    drop(ev);
    let placed = |(span, text): (Span, String)| {
        let (file, line, column) = diag::position(span, root).unwrap_or_default();
        format!("{file}:{line}:{column}: {text}")
    };
    ext.hints.extend(compile_hints.into_iter().map(placed));
    let code_warnings = compile_warnings.into_iter().map(placed).collect();
    let mut schema = std::mem::take(&mut ext.schema);
    for ((table, kind), list) in hooks {
        let (_, name) = list.into_iter().next().expect("one hook per kind");
        schema
            .collections
            .get_mut(&table)
            .expect("collection")
            .hooks
            .insert(kind, name);
    }
    for action in personal_actions {
        schema.actions.get_mut(&action).expect("action").personal = true;
    }
    for (slot, name) in slots {
        match slot {
            Slot::Hook { .. } => {}
            Slot::Default { at } => schema.column_mut(&at).default = Some(DefaultKind::Fn(name)),
            Slot::OnUpdate { at } => schema.column_mut(&at).on_update = Some(DefaultKind::Fn(name)),
            Slot::Validate { at } => schema.column_mut(&at).rules.validate = Some(name),
            Slot::FieldAccess { at, op } => {
                schema.column_mut(&at).access.insert(op, Access::Fn(name));
            }
            Slot::JobHandler { job } => schema.jobs.get_mut(&job).expect("job").handler = name,
            Slot::WpHook { index } => schema.wp_hooks[index].handler = name,
            Slot::Component { name: component } => {
                schema.components.insert(component, name);
            }
            Slot::Email { file } => {
                schema.components.insert(file, name);
            }
            Slot::AppPage { .. }
            | Slot::AppMetadata { .. }
            | Slot::AppGuard { .. }
            | Slot::AppAccess { .. }
            | Slot::AppStaticParams { .. }
            | Slot::AppKept { .. }
            | Slot::AppProxy
            | Slot::AppHandler { .. } => {
                app::fill(&mut schema, &slot, &name);
            }
            Slot::ActionHandler { action } => schema.actions.get_mut(&action).expect("action").handler = name,
            Slot::Access { owner, op } => {
                let rule = Access::Fn(name);
                match owner {
                    Owner::Collection(t) => {
                        schema
                            .collections
                            .get_mut(&t)
                            .expect("collection")
                            .access
                            .insert(op, rule);
                    }
                    Owner::Global(g) => {
                        schema.globals.get_mut(&g).expect("global").access.insert(op, rule);
                    }
                    Owner::Action(a) => schema.actions.get_mut(&a).expect("action").access = rule,
                    Owner::FileBucket(f) => {
                        schema.files.get_mut(&f).expect("bucket").access.insert(op, rule);
                    }
                    Owner::Job(_) => unreachable!("jobs have no access rules"),
                }
            }
        }
    }
    // Generator B: each `"use client"` component's store module, content-hashed.
    for analysis in islands {
        let source = match analysis.store() {
            Ok(source) => source,
            Err(d) => {
                diagnostics.push(d.phase(diag::Code::Compile));
                continue;
            }
        };
        let stem = analysis
            .namespace
            .rsplit('/')
            .next()
            .unwrap_or("island")
            .to_ascii_lowercase();
        let (shipped, file) = if options.emit {
            // Named by the bytes the app plugin serves, which are immutable under that name.
            let shipped = crate::minify::store(&source);
            let file = format!("{stem}.{}.js", crate::short_hash(&shipped));
            (shipped, file)
        } else {
            (String::new(), format!("{stem}.js"))
        };
        let entry = match analysis.deferred_entry(&format!("@spacepress/islands/{file}")) {
            Ok(entry) => entry.map(|source| {
                if options.emit {
                    let js = crate::minify::store(&source);
                    (format!("{stem}-entry.{}.js", crate::short_hash(&js)), js)
                } else {
                    (format!("{stem}-entry.js"), String::new())
                }
            }),
            Err(d) => {
                diagnostics.push(d.phase(diag::Code::Compile));
                continue;
            }
        };
        schema.islands.insert(
            analysis.namespace.clone(),
            schema::Island {
                file,
                entry,
                source,
                shipped,
                actions: analysis.server_actions.iter().cloned().collect(),
                lazy_client: analysis.lazy_client(),
                uploads: (analysis.file_uploads.iter().cloned())
                    .chain(analysis.uploads.iter().map(|upload| upload.bucket.clone()))
                    .collect(),
                assets: analysis.assets.clone(),
                live: !analysis.live.is_empty(),
            },
        );
    }
    // Tier 3 React 19 islands: merge compiled namespaces with the manifest built by `@spacepress/frontend`.
    let mut react_island_by_component: std::collections::HashMap<String, String> = std::collections::HashMap::new();
    for (component, namespace, loading, router) in react_islands {
        react_island_by_component.insert(component, namespace.clone());
        let mut entry = program
            .react_islands_manifest
            .islands
            .get(&namespace)
            .cloned()
            .unwrap_or_default();
        if entry.loading.is_none() {
            entry.loading = loading;
        }
        entry.router = router;
        schema.react_islands.insert(namespace, entry);
    }
    schema.drawings.clone_from(&program.react_islands_manifest.drawings);
    // Components content may use as blocks, with their props as the block's attributes.
    let mut block_closures: std::collections::HashMap<(u32, u32, u32), String> = std::collections::HashMap::new();
    for BlockRoot {
        component,
        span,
        module,
        func_span,
        ..
    } in blocks
    {
        let props = component_props
            .get(&component)
            .cloned()
            .unwrap_or(crate::types::Ty::Obj(Default::default()));
        match crate::content_blocks::block(&schema.name, &component, &props, span) {
            Ok(mut block) => {
                block.react_island = react_island_by_component.get(&component).cloned();
                (block.styles, block.preloads) = crate::assets::styles_and_preloads(program, &[module]);
                // An island brings its own when it renders.
                block
                    .styles
                    .retain(|style| !style.starts_with(crate::schema::ISLAND_STYLES));
                if let Some(fspan) = func_span {
                    block_closures.insert(fspan, block.name.clone());
                }
                schema.blocks.push(block);
            }
            Err(d) => diagnostics.push(d.phase(diag::Code::Compile)),
        }
    }
    resolve_collection_templates(
        &mut schema,
        &ext.template_spans,
        &ext.template_closures,
        &block_closures,
        &mut diagnostics,
    );
    if let Some(app) = &schema.app
        && let Err(d) = self::app::viewer_calls(program, app, &wordpress_uses)
    {
        diagnostics.push(d.phase(diag::Code::Compile));
    }
    if !diagnostics.is_empty() {
        return Err(diagnostics);
    }
    if let Some(app) = &mut schema.app {
        crate::editable_tsx::components::settle(app, &route_effects.texts, &route_calls);
    }
    let clashes = route_plan::build(&mut schema, &route_effects, &route_calls);
    if !clashes.is_empty() {
        return Err(clashes
            .iter()
            .map(|file| self::app::paged_search_clash(program, file).phase(diag::Code::Compile))
            .collect());
    }
    drop(route_effects);
    drop(route_calls);
    schema.wp_views =
        !wordpress_uses.is_empty() && wordpress_uses.iter().any(|u| u.kind != compile::WordPressKind::Ability);
    // Hooks run in a fixed order per collection; sort for stable output.
    for c in schema.collections.values_mut() {
        c.hooks
            .sort_by_key(|k, _| schema::HookKind::ALL.iter().position(|h| h == k));
    }

    let (functions_php, functions_map) = if options.emit {
        let raw_functions_php = format!(
            "<?php\n/**\n * Backend functions compiled from TypeScript sources.\n *\n * Generated by `spacepress build` from spacepress.config.ts. Do not edit.\n *\n * @package SpacePress\n */\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\n{}",
            functions + &crate::content_page::functions_php(&schema)
        );
        let formatted_functions_php = crate::php_layout::format_without_alignment(&raw_functions_php);
        compile::sourcemaps::extract(&formatted_functions_php, source_files)
    } else {
        Default::default()
    };
    if let Some(app) = &mut schema.app {
        let revision = || crate::sha256_hex(functions_php.as_bytes());
        if app.files.keys().any(|file| crate::app::is_image_template(file)) {
            app.image_revision = Some(revision());
        }
        let built: Vec<_> = app
            .files
            .values()
            .filter_map(|file| Some(file.kept.as_ref()?.built))
            .collect();
        if !built.is_empty() {
            app.kept_revision = Some(crate::sha256_hex(format!("{built:?}{functions_php}").as_bytes()));
        }
    }
    let previous = previous_value;
    let snapshot = migrate::snapshot_with(&schema, &queried);
    for (stored, prev_def) in &previous.folded.tables {
        let successor = snapshot["tables"].get(stored);
        if let Some(next) = successor
            && prev_def["existingTable"] != next["existingTable"]
        {
            return Err(vec![
                Diag::new(
                    config_span,
                    format!("existingTable binding for `{stored}` cannot change after the first migration; move data explicitly before changing storage"),
                )
                .phase(diag::Code::Schema),
            ]);
        }
        if let Some(next) = successor
            && prev_def["editor"] == false
            && prev_def["auth"] != true
            && next["editor"] == true
        {
            let kind = ext
                .collections
                .iter()
                .find(|c| snapshot["tables"].get(c.table()) == Some(next));
            let key = kind.map_or(stored.as_str(), |c| schema.collections[c.table()].key.as_str());
            return Err(vec![
                Diag::new(
                    kind.map_or(config_span, |c| c.span),
                    format!("`{key}` is stored as a SQL table, and collection() is always WordPress posts"),
                )
                .help("declare it with table() again: its rows stay where they are and no migration is written")
                .phase(diag::Code::Schema),
            ]);
        }
        if let Some(commerce) = schema.collections.get(stored).and_then(|c| c.commerce.as_deref()) {
            let kind = ext.collections.iter().find(|c| c.table() == stored);
            return Err(vec![
                Diag::new(
                    kind.map_or(config_span, |c| c.span),
                    format!("`{stored}` is stored as a SQL table, and {commerce}() is always WooCommerce storage"),
                )
                .help("give the commerce kind another name, or retire the table in one deploy and add the commerce kind in the next")
                .phase(diag::Code::Schema),
            ]);
        }
    }
    let mut migrations = Vec::new();
    let mut warnings = Vec::new();
    // Where the kind, or its field stored in this column, is declared.
    let locate = |table: &str, column: Option<&str>| {
        let kind = ext
            .collections
            .iter()
            .find(|c| c.table() == table || migrate::meta_table_key(c.table()) == table);
        let field = |kind: &std::rc::Rc<crate::value::CollectionVal>| {
            kind.columns
                .iter()
                .find(|(name, b)| Some(b.storage_name.as_deref().unwrap_or(name)) == column)
                .map(|(_, b)| b.span)
        };
        kind.map_or(Span::NONE, |kind| field(kind).unwrap_or(kind.span))
    };
    if let Some((entry, notes)) =
        migrate::plan_forward_only_at(&previous.folded, &snapshot, &previous.ids, &locate).map_err(|d| vec![d])?
    {
        migrations.push(entry);
        warnings.extend(notes);
    }
    drop(previous);
    let unsupported_plugins = ext.plugins.as_ref().map(wp_plugins::unsupported).unwrap_or_default();
    // Always made: a check of a clean checkout returns the client its browser code imports.
    let client_files = client::files(&schema, &action_results);
    let Emitted {
        api_js,
        api_d_ts,
        openapi,
        gen_ts,
        routes_ts,
        route_type_files,
        references,
        theme_css,
    } = if options.emit {
        // Each action's Ability publishes its result type as an output schema (spec §3a).
        for (name, ty) in &action_results {
            if let Some(action) = schema.actions.get_mut(name) {
                action.output = crate::wordpress::abilities::ty_schema(ty);
            }
        }
        let api_js = client::api_js(&schema);
        let api_d_ts = client::api_d_ts(&schema);
        let openapi = crate::openapi::document(&schema);
        // Only a project that imports "php/wordpress" maps it in tsconfig, so only then is it augmented.
        let uses_wordpress = program.modules.iter().any(|m| {
            m.body
                .iter()
                .any(|s| matches!(s, crate::ir::Stmt::Import { source, .. } if source == loader::WORDPRESS_MODULE))
        });
        let mut gen_ts = schema_php::gen_ts(&schema);
        if uses_wordpress {
            gen_ts += &crate::wordpress::abilities::gen_ts(&catalog);
        }
        let routes_ts = crate::app::routes_d_ts(&program.app, &[]);
        let route_type_files = crate::app::route_type_files(&program.app, &program.layout);
        let references = schema
            .runtime_schema
            .is_some()
            .then(|| crate::runtime_schema::references_with_layout(&schema, &program.root, &program.layout));
        let theme_css = crate::theme::tokens(schema.style.as_ref());
        Emitted {
            api_js,
            api_d_ts,
            openapi,
            gen_ts,
            routes_ts,
            route_type_files,
            references,
            theme_css,
        }
    } else {
        Emitted::default()
    };
    Ok(Built {
        theme_css,
        layout: program.layout.clone(),
        #[cfg(feature = "typecheck")]
        browser_files: program
            .modules
            .iter()
            .filter(|m| m.is_browser_component())
            .map(|m| {
                // A workspace can hoist packages outside the project root.
                let path = m.path.strip_prefix(&program.root).unwrap_or(&m.path);
                let runtime = if m.react_island {
                    crate::typecheck::BrowserRuntime::React
                } else {
                    crate::typecheck::BrowserRuntime::Interactivity
                };
                (path.to_owned(), runtime)
            })
            .chain(program.browser_imports.entries.values().map(|file| {
                (
                    std::path::PathBuf::from(file),
                    crate::typecheck::BrowserRuntime::PageEntry,
                )
            }))
            .collect(),
        references,
        plugins: ext.plugins,
        unsupported_plugins,
        code_warnings,
        style_warnings: program
            .warnings
            .iter()
            .map(|(span, warning)| {
                let (file, line, column) = diag::position(*span, root).unwrap_or_default();
                format!("{file}:{line}:{column}: {warning}")
            })
            .collect(),
        client_files,
        api_js,
        api_d_ts,
        openapi,
        schema,
        functions_php,
        functions_map,
        snapshot,
        migrations,
        gen_ts,
        routes_ts,
        route_type_files,
        unbuilt_frontend: program.unbuilt_frontend.clone(),
        warnings,
        hints: ext.hints,
        style_span: ext.style_span,
        plugin_lock: settled.lock,
        plugin_lock_read: plugin_lock,
        plugin_changes: settled.changes,
        plugin_report: settled.report,
        wordpress_uses,
    })
}

/// What a build writes beside the plugin, made only with [`BuildOptions::emit`] (see [`Built`]).
#[derive(Default)]
struct Emitted {
    api_js: String,
    api_d_ts: String,
    openapi: serde_json::Value,
    gen_ts: String,
    routes_ts: Option<String>,
    route_type_files: Vec<(String, String)>,
    references: Option<serde_json::Value>,
    theme_css: String,
}

/// Resolves registered `export const blocks` component references (imported closures or string
/// identifiers) inside every collection's starter `template` (including nested `innerBlocks`) to
/// their `"<app>/<kebab-name>"` block names.
fn resolve_collection_templates(
    schema: &mut schema::Schema,
    template_spans: &indexmap::IndexMap<String, Span>,
    template_closures: &std::collections::HashMap<String, crate::extract::TemplateClosure>,
    block_closures: &std::collections::HashMap<(u32, u32, u32), String>,
    diagnostics: &mut Vec<Diag>,
) {
    fn resolve_entries(
        entries: &mut [serde_json::Value],
        by_tag: &std::collections::HashMap<&str, Vec<(&str, &str)>>,
        template_closures: &std::collections::HashMap<String, crate::extract::TemplateClosure>,
        block_closures: &std::collections::HashMap<(u32, u32, u32), String>,
        span: Span,
        diagnostics: &mut Vec<Diag>,
    ) {
        for entry in entries {
            let Some(tuple) = entry.as_array_mut() else { continue };
            if let Some(name) = tuple.first().and_then(|v| v.as_str()).map(str::to_owned) {
                if let Some((_, fn_name, fspan, ref_span)) = template_closures.get(&name) {
                    if let Some(resolved) = block_closures.get(fspan) {
                        tuple[0] = serde_json::Value::String(resolved.clone());
                    } else {
                        let label = fn_name.as_deref().unwrap_or("component");
                        diagnostics.push(
                            Diag::new(
                                *ref_span,
                                format!("`template` references `{label}`, which is not registered in `export const blocks`"),
                            )
                            .help(format!(
                                "list `{label}` in `export const blocks = [\"{label}\"]` inside its `sp/components/*.tsx` file"
                            ))
                            .phase(diag::Code::Schema),
                        );
                    }
                } else if !name.contains('/') {
                    match by_tag.get(name.as_str()).map(Vec::as_slice) {
                        Some([(resolved, _)]) => {
                            tuple[0] = serde_json::Value::String((*resolved).to_string());
                        }
                        Some(matches) if matches.len() > 1 => {
                            let sources: Vec<&str> = matches.iter().map(|(_, comp)| *comp).collect();
                            diagnostics.push(
                                Diag::new(
                                    span,
                                    format!(
                                        "`template` component name `{name}` is ambiguous: registered by {}",
                                        sources.join(" and ")
                                    ),
                                )
                                .help("import the component directly into `template` or give each block a distinct export name")
                                .phase(diag::Code::Schema),
                            );
                        }
                        _ => {
                            diagnostics.push(
                                Diag::new(span, format!("`template` references unknown block component `{name}`"))
                                    .help(format!(
                                        "export `{name}` in `export const blocks = [\"{name}\"]` from a component in `sp/components/`, or use a namespaced block name like `core/paragraph`"
                                    ))
                                    .phase(diag::Code::Schema),
                            );
                        }
                    }
                }
            }
            if let Some(inner) = tuple.get_mut(2).and_then(|v| v.as_array_mut()) {
                resolve_entries(inner, by_tag, template_closures, block_closures, span, diagnostics);
            }
        }
    }

    let mut by_tag: std::collections::HashMap<&str, Vec<(&str, &str)>> = std::collections::HashMap::new();
    for b in &schema.blocks {
        by_tag
            .entry(b.tag.as_str())
            .or_default()
            .push((b.name.as_str(), b.component.as_str()));
    }
    for coll in schema.collections.values_mut() {
        let Some(entries) = coll.template.as_mut() else {
            continue;
        };
        let span = template_spans.get(&coll.table).copied().unwrap_or(Span::NONE);
        resolve_entries(entries, &by_tag, template_closures, block_closures, span, diagnostics);
    }
}

/// The start of `module`'s file, for a diagnostic about the module as a whole.
pub(crate) fn module_start(program: &loader::Program, module: usize) -> Span {
    Span {
        file: program.modules[module].file,
        start: 0,
        end: 0,
    }
}

/// Moves the evaluator's collected diagnostics into `diagnostics`, as evaluation errors.
pub(super) fn drain_eval(ev: &mut eval::Evaluator, diagnostics: &mut Vec<Diag>) {
    diagnostics.extend(
        ev.take_diagnostics()
            .into_iter()
            .map(|d| d.phase(diag::Code::Evaluation)),
    );
}

/// Runs `module` for its exports. When it throws, the evaluator's diagnostics and the error go
/// to `diagnostics` and there are no exports; on success the caller drains them when it chooses.
pub(super) fn run_module(
    ev: &mut eval::Evaluator,
    module: usize,
    diagnostics: &mut Vec<Diag>,
) -> Option<indexmap::IndexMap<String, crate::value::Value>> {
    match ev.run_module(module) {
        Ok(exports) => Some(exports),
        Err(d) => {
            drain_eval(ev, diagnostics);
            diagnostics.push(d.phase(diag::Code::Evaluation));
            None
        }
    }
}

/// A compiled component root for the export `export` of the component file at `path`; the PHP
/// function name comes from both, so it stays stable while neither changes.
fn component_root(path: &str, export: &str, closure: &std::rc::Rc<crate::value::Closure>) -> extract::Root {
    let stem = path.trim_end_matches(".tsx");
    extract::Root {
        closure: closure.clone(),
        slot: Slot::Component {
            name: format!("{path}#{export}"),
        },
        name: format!("component__{}__{export}", extract::slugify_name(stem).replace('-', "_")),
        plugin: None,
    }
}

/// Keep the exporting module: a barrel can import styles that the defining module does not.
struct BlockRoot {
    component: String,
    tag: String,
    module: usize,
    span: Span,
    func_span: Option<(u32, u32, u32)>,
    closure: std::rc::Rc<crate::value::Closure>,
}

/// Every function exported from a `sp/components/` file under a capitalized name becomes a
/// compiled component, called with one props object (docs/decisions/2026-11-08-tsx-to-php.md).
/// The capital is React's own rule for what a JSX tag can name; other exports are helpers and are
/// ignored, as in any module.
///
/// Markdown pages select their blocks by tag. An explicit `export const blocks`
/// is authoritative for the file and takes precedence over other matching names.
/// Registers component and email template roots and returns the content blocks. A file that
/// fails is reported in `diagnostics` and skipped; the other files' roots are still registered.
fn components(
    program: &loader::Program,
    ev: &mut eval::Evaluator,
    ext: &mut extract::Extracted,
    diagnostics: &mut Vec<Diag>,
) -> Vec<BlockRoot> {
    use crate::value::Value;
    let mut blocks = Vec::new();
    let tags = crate::content_blocks::page_tags(program);
    let mut candidates = Vec::new();
    // `"use client"` components compile first: a server component that renders one, in a file
    // that sorts before it, then calls its compiled body instead of compiling it as a plain helper.
    let mut client_roots = Vec::new();
    let mut server_roots = Vec::new();
    for (path, module) in &program.components {
        let Some(exports) = run_module(ev, *module, diagnostics) else {
            continue;
        };
        let span = module_start(program, *module);
        if let Some(listed) = exports.get("blocks") {
            let names = match listed {
                Value::Array(a) => a
                    .borrow()
                    .iter()
                    .map(|v| match v {
                        Value::Str(s) => Ok(s.to_string()),
                        _ => Err(()),
                    })
                    .collect::<Result<Vec<_>, _>>()
                    .ok(),
                _ => None,
            };
            if names.is_none() {
                diagnostics.push(
                    Diag::new(span, "`blocks` is a list of this file's component names")
                        .help("write `export const blocks = [\"Callout\"]`")
                        .phase(diag::Code::Schema),
                );
            }
            for name in names.into_iter().flatten() {
                let Some(Value::Closure(closure)) = exports
                    .get(&name)
                    .filter(|_| name.starts_with(|c: char| c.is_ascii_uppercase()))
                else {
                    diagnostics.push(
                        Diag::new(
                            span,
                            format!("`blocks` names `{name}`, which {path} doesn't export as a component"),
                        )
                        .help("list components this file exports, by their capitalized name")
                        .phase(diag::Code::Schema),
                    );
                    continue;
                };
                let func_span = Some((closure.func.span.file, closure.func.span.start, closure.func.span.end));
                blocks.push(BlockRoot {
                    component: format!("{path}#{name}"),
                    tag: name,
                    module: *module,
                    span,
                    func_span,
                    closure: closure.clone(),
                });
            }
        }
        for (export, value) in &exports {
            let Value::Closure(closure) = value else { continue };
            let mut name = export.as_str();
            // An unreferenced default export is not a new compilation root.
            if name == "default" {
                let Some(display) = closure.func.name.as_deref() else {
                    continue;
                };
                if !tags.contains(display) || exports.contains_key(display) || exports.contains_key("blocks") {
                    continue;
                }
                name = display;
            }
            if !name.starts_with(|c: char| c.is_ascii_uppercase()) {
                continue;
            }
            if tags.contains(name) && !exports.contains_key("blocks") && closure.func.module == *module {
                candidates.push((name.to_owned(), path, closure.clone()));
            }
            let roots = if program.modules[*module].is_browser_component() {
                &mut client_roots
            } else {
                &mut server_roots
            };
            roots.push(component_root(path, name, closure));
        }
    }
    let explicit: std::collections::HashSet<_> = blocks.iter().map(|block| block.tag.clone()).collect();
    let mut owners = std::collections::HashMap::new();
    for (tag, path, closure) in candidates {
        let func = &closure.func;
        if explicit.contains(&tag) {
            continue;
        }
        if let Some(other) = owners.insert(tag.clone(), path) {
            diagnostics.push(
                Diag::new(func.span, format!("<{tag}> could refer to {other} or {path}"))
                    .help(format!(
                        "export const blocks = [\"{tag}\"] from the file that owns the block"
                    ))
                    .phase(diag::Code::Schema),
            );
            continue;
        }
        if func.params.len() > 1 || func.params.first().is_some_and(|p| p.ann.is_none() || p.rest) {
            diagnostics.push(
                Diag::new(
                    func.span,
                    format!("<{tag}> needs a typed props object to use it in page.md"),
                )
                .help("annotate the component's props with the fields the editor can change")
                .phase(diag::Code::Schema),
            );
            continue;
        }
        blocks.push(BlockRoot {
            component: format!("{path}#{tag}"),
            tag,
            module: func.module,
            span: func.span,
            func_span: Some((func.span.file, func.span.start, func.span.end)),
            closure,
        });
    }
    for block in &blocks {
        let block_name = format!("{}/{}", ext.schema.name, crate::content_blocks::kebab(&block.tag));
        ext.block_components.insert(
            std::rc::Rc::as_ptr(&block.closure) as usize,
            (block_name, block.component.clone()),
        );
    }
    // A `"use client"` component an installed package exports compiles too, though no file in
    // sp/components/ re-exports it: a page may import it from the package directly.
    let listed: std::collections::HashSet<usize> = program.components.iter().map(|(_, m)| *m).collect();
    let span_key = |f: &crate::ir::Func| (f.span.file, f.span.start, f.span.end);
    let mut compiled: std::collections::HashSet<_> = client_roots
        .iter()
        .chain(&server_roots)
        .map(|r| span_key(&r.closure.func))
        .collect();
    // Only installed packages: a `"use client"` route file in sp/app/ is a page, not an island.
    let app = crate::plugins::package_root(program, &program.modules[program.entry].path);
    for module in program.modules.iter().filter(|m| {
        m.is_browser_component()
            && !listed.contains(&m.id)
            && crate::plugins::package_root(program, &m.path).is_some_and(|root| Some(&root) != app.as_ref())
    }) {
        let Some(exports) = run_module(ev, module.id, diagnostics) else {
            continue;
        };
        // Named by package, not by where it's installed: a hoisted package sits outside the project.
        let path = crate::plugins::package_path(program, &module.path).unwrap_or_else(|| {
            module
                .path
                .strip_prefix(&program.root)
                .unwrap_or(&module.path)
                .to_string_lossy()
                .replace('\\', "/")
        });
        for (export, value) in &exports {
            let Value::Closure(closure) = value else { continue };
            // A default export is a component when its function has a component's name. A barrel
            // and the module it re-exports hold the same closure: it compiles once.
            let component = export.starts_with(|c: char| c.is_ascii_uppercase())
                || (export == "default"
                    && closure
                        .func
                        .name
                        .as_deref()
                        .is_some_and(|n| n.starts_with(|c: char| c.is_ascii_uppercase())));
            if !component || !compiled.insert(span_key(&closure.func)) {
                continue;
            }
            client_roots.push(component_root(&path, export, closure));
        }
    }
    // Templates compile before the handlers that render them, so `mail.render()` finds their props.
    let mut email_roots = Vec::new();
    for (path, module) in &program.emails {
        let Some(exports) = run_module(ev, *module, diagnostics) else {
            continue;
        };
        let span = module_start(program, *module);
        let Some(Value::Closure(closure)) = exports.get("default") else {
            diagnostics.push(
                Diag::new(span, format!("{path} needs a default component"))
                    .help("write `export default function Welcome(props: WelcomeProps) { ... }`")
                    .phase(diag::Code::Schema),
            );
            continue;
        };
        if closure.func.is_async || closure.func.params.len() > 1 {
            diagnostics.push(
                Diag::new(
                    span,
                    "an email template is a synchronous server component with one props object",
                )
                .phase(diag::Code::Schema),
            );
            continue;
        }
        let stem = path.trim_end_matches(".tsx");
        email_roots.push(extract::Root {
            closure: closure.clone(),
            slot: Slot::Email { file: path.clone() },
            name: extract::slugify_name(stem).replace('-', "_"),
            plugin: None,
        });
    }
    ext.roots.splice(0..0, email_roots);
    ext.roots.extend(client_roots);
    ext.roots.extend(server_roots);
    blocks
}

/// A compiler input that may be absent (a lock, `theme.json`), read through the project root so it
/// stays inside the project. `None` when nothing is at `path`.
pub(crate) fn read_optional(program: &loader::Program, path: &Path) -> std::io::Result<Option<String>> {
    if !program.fs.exists(path) {
        return Ok(None);
    }
    program.project.read_to_string(&*program.fs, path).map(Some)
}

/// The committed plugin grant, read like the other compiler inputs; absent until the first build.
fn read_plugin_lock(program: &loader::Program, path: &Path, lock_rel: &str) -> Result<Option<serde_json::Value>, Diag> {
    let bad = |e: String| Diag::new(Span::NONE, format!("{lock_rel}: {e}")).code(diag::Code::PluginCapability);
    let Some(text) = read_optional(program, path).map_err(|e| bad(e.to_string()))? else {
        return Ok(None);
    };
    serde_json::from_str(&text).map(Some).map_err(|e| bad(e.to_string()))
}

/// `<dir>/_generated/abilities.json` beside the program's `spacepress.config.ts`, through the program's file system,
/// so a hosted source bundle (rooted at its own module directory, whatever `project` names) and the
/// browser read the same lock the command line does. Absent means no locked abilities.
fn read_lock(program: &loader::Program) -> Result<Vec<crate::wordpress::abilities::Locked>, Diag> {
    let lock_rel = program.layout.abilities_lock();
    let text = read_optional(program, &program.root.join(&lock_rel))
        .map_err(|e| Diag::new(Span::NONE, format!("can't read {lock_rel}: {e}")))?;
    let Some(text) = text else {
        return Ok(Vec::new());
    };
    crate::wordpress::abilities::parse_lock(&text).map_err(|m| Diag::new(Span::NONE, m).phase(diag::Code::Import))
}

/// `defineConfig({ meta })`'s images, read beside `spacepress.config.ts` through the program's files
/// (so the CLI, the browser and a host see the same ones), and the conventional favicon and Open
/// Graph files when it leaves those out. Project images outside `public/` become app assets.
fn resolve_meta(program: &loader::Program, root: &Path, ext: &mut extract::Extracted, emit: bool) -> Result<(), Diag> {
    #[cfg(not(feature = "og"))]
    let _ = emit;
    let (config, span) = ext.meta.take().unwrap_or((crate::meta::Config::default(), Span::NONE));
    let dir = program.layout.rel("");
    let read = &|rel: &str| -> Option<Vec<u8>> {
        let path = root.join(rel);
        program
            .fs
            .is_file(&path)
            .then(|| program.project.read(&*program.fs, &path).ok())
            .flatten()
    };
    #[cfg_attr(not(feature = "og"), allow(unused_mut))]
    let mut meta = config
        .resolve(&dir, read)
        .map_err(|e| Diag::new(span, e).phase(diag::Code::Schema))?;
    // Explicit configuration wins over file discovery. A WASM source capture must
    // also record the custom template for the host's native renderer.
    #[cfg(not(feature = "og"))]
    if config.og_image.is_none() {
        let _ = crate::meta::card_sources(&dir).iter().find_map(|path| read(path));
    }
    #[cfg(feature = "og")]
    if config.og_image.is_none() {
        let style = ext
            .schema
            .style
            .clone()
            .unwrap_or_else(|| crate::style::Config::default().resolve());
        let source = |rel: &str| read(rel).and_then(|bytes| String::from_utf8(bytes).ok());
        if emit {
            let custom_fonts: Vec<crate::og::CustomFont<'_>> = crate::fonts::card_candidates(&ext.schema.bundled_fonts)
                .filter_map(|font| {
                    let bytes = ext.schema.assets.get(&font.file)?.as_slice();
                    let weight = font
                        .weight
                        .as_deref()
                        .and_then(|w| (!w.contains(' ')).then(|| w.parse::<f32>().ok()).flatten());
                    Some(crate::og::CustomFont {
                        family: Some(font.family.as_str()),
                        weight,
                        style: Some(font.style.as_str()),
                        bytes,
                    })
                })
                .collect();
            if let Some(png) = crate::og::card_with_fonts(&meta, &style, &dir, &custom_fonts, source)
                .map_err(|e| Diag::new(span, e).phase(diag::Code::Schema))?
            {
                let file = format!("meta-og-{}.png", crate::short_hash(&png));
                meta.og_image = Some(crate::meta::Image::Asset { file, bytes: png });
            }
        } else {
            crate::og::validate_card(&meta, &style, &dir, source)
                .map_err(|e| Diag::new(span, e).phase(diag::Code::Schema))?;
        }
    }
    if meta.is_empty() {
        return Ok(());
    }
    for (file, bytes) in meta.assets() {
        let ext_name = file.rsplit_once('.').map_or("", |(_, e)| e);
        if let Some(info) = crate::assets::probe_image(ext_name, bytes) {
            ext.schema.assets_meta.insert(file.to_string(), info);
        }
        ext.schema.assets.insert(file.to_string(), bytes.to_vec());
    }
    ext.schema.meta = Some(meta);
    Ok(())
}

/// Resolves local font files (`style.fonts.bundle`) plus any WordPress.com CDN families
/// declared in `style.fonts.bundle` into `schema.assets` and `schema.bundled_fonts`.
fn resolve_fonts(program: &loader::Program, root: &Path, ext: &mut extract::Extracted, emit: bool) -> Result<(), Diag> {
    let config_specs = ext
        .schema
        .style
        .as_ref()
        .map(|s| s.font_bundle.clone())
        .unwrap_or_default();
    if config_specs.is_empty() {
        return Ok(());
    }
    let mut resolved = Vec::new();
    let mut total_bytes = 0usize;
    for spec in &config_specs {
        let crate::style::FontSourceSpec::File {
            src,
            weight,
            unicode_range,
        } = &spec.source
        else {
            continue;
        };
        let path = root.join(src);
        let bytes = program.project.read(&*program.fs, &path).map_err(|e| {
            Diag::new(ext.style_span, format!("bundled font `{src}` couldn't be read: {e}")).phase(diag::Code::Schema)
        })?;
        if bytes.is_empty() || bytes.len() > crate::fonts::MAX_FONT_FILE_BYTES {
            return Err(Diag::new(
                ext.style_span,
                format!("bundled font `{src}` is empty or exceeds the 4 MiB per-file limit"),
            )
            .phase(diag::Code::Schema));
        }
        total_bytes += bytes.len();
        if total_bytes > crate::fonts::MAX_TOTAL_FONT_BYTES {
            return Err(over_font_budget());
        }
        let ext_name = src
            .rsplit_once('.')
            .map(|(_, e)| e.to_ascii_lowercase())
            .unwrap_or_else(|| "woff2".into());
        resolved.push(crate::fonts::ResolvedFontFace {
            family: spec.family.clone(),
            weight: weight.clone(),
            style: spec.style.clone(),
            unicode_range: unicode_range.clone(),
            ext: ext_name,
            bytes,
            preload: spec.preload,
        });
    }
    #[cfg(feature = "cli")]
    if emit {
        let wpcom = crate::fonts::fetch_wpcom_fonts(&config_specs)
            .map_err(|e| Diag::new(ext.style_span, e).phase(diag::Code::Schema))?;
        for face in wpcom {
            total_bytes += face.bytes.len();
            if total_bytes > crate::fonts::MAX_TOTAL_FONT_BYTES {
                return Err(over_font_budget());
            }
            resolved.push(face);
        }
    }
    #[cfg(not(feature = "cli"))]
    if emit
        && let Some(d) = ext
            .schema
            .style
            .as_ref()
            .and_then(|style| cdn_font(style, ext.style_span))
    {
        return Err(d);
    }

    for face in resolved {
        let (file, hash) = crate::fonts::asset_filename(&face.family, &face.bytes, &face.ext);
        // Its family's fallback face is sized from these. A face that doesn't parse still ships.
        let metrics = match crate::fonts::metrics::read(&face.bytes) {
            Ok(metrics) => Some(metrics),
            Err(why) => {
                let hint = format!(
                    "bundled font `{}` ({file}) has no fallback face: {why}; the page may shift when it loads",
                    face.family
                );
                if !ext.hints.contains(&hint) {
                    ext.hints.push(hint);
                }
                None
            }
        };
        ext.schema.assets.entry(file.clone()).or_insert(face.bytes);
        let entry = crate::fonts::BundledFont {
            family: face.family,
            weight: face.weight,
            style: face.style,
            unicode_range: face.unicode_range,
            file,
            hash,
            preload: face.preload,
            metrics,
        };
        match ext.schema.bundled_fonts.iter_mut().find(|f| {
            f.file == entry.file
                && f.family == entry.family
                && f.weight == entry.weight
                && f.style == entry.style
                && f.unicode_range == entry.unicode_range
        }) {
            // Preload a duplicate face when either entry requests it.
            Some(existing) => existing.preload |= entry.preload,
            None => ext.schema.bundled_fonts.push(entry),
        }
    }
    Ok(())
}

/// The refusal of a family named without a file, which only a build with network access can download.
pub(crate) fn cdn_font(style: &crate::style::Resolved, span: Span) -> Option<Diag> {
    let family = &style
        .font_bundle
        .iter()
        .find(|s| matches!(s.source, crate::style::FontSourceSpec::WpCom { .. }))?
        .family;
    Some(
        Diag::new(
            span,
            format!("`style.fonts.bundle` names \"{family}\" without a file, and a hosted build can't download fonts"),
        )
        .help(format!(
            "add the font file to the project and write `{{ family: \"{family}\", src: \"./fonts/<file>.woff2\" }}`"
        ))
        .phase(diag::Code::Schema),
    )
}

fn over_font_budget() -> Diag {
    Diag::new(
        Span::NONE,
        format!(
            "bundled fonts exceed the {} MiB budget; bundle WOFF2 files, fewer weights, or a variable font",
            crate::fonts::MAX_TOTAL_FONT_BYTES / (1024 * 1024)
        ),
    )
    .phase(diag::Code::Schema)
}

impl Built {
    /// The client's files as text, by name, for a host that writes them itself.
    pub(crate) fn client_text(&self) -> std::collections::BTreeMap<String, String> {
        self.client_files
            .iter()
            .map(|(name, bytes)| (name.clone(), String::from_utf8_lossy(bytes).into_owned()))
            .collect()
    }

    /// The site's active palette from `defineConfig({ style })`.
    pub fn light_palette(&self) -> crate::style::Colors {
        self.schema
            .style
            .as_ref()
            .map(|style| crate::theme::base_colors(style).clone())
            .unwrap_or_default()
    }

    /// One line for the command line: what was built.
    pub fn summary(&self) -> String {
        let s = &self.schema;
        format!(
            "{} collections, {} tables, {} user projections, {}{}{}{} hooks, {} actions",
            s.collections.values().filter(|c| c.editor).count(),
            s.collections
                .values()
                .filter(|c| !c.editor && !c.auth && c.taxonomy.is_none() && c.commerce.is_none())
                .count(),
            s.collections.values().filter(|c| c.auth).count(),
            match s.collections.values().filter(|c| c.taxonomy.is_some()).count() {
                0 => String::new(),
                n => format!("{n} taxonomies, "),
            },
            match s
                .collections
                .values()
                .filter(|c| c.commerce.is_some() && c.taxonomy.is_none())
                .count()
            {
                0 => String::new(),
                n => format!("{n} commerce kinds, "),
            },
            match s.globals.len() {
                0 => String::new(),
                1 => "1 deprecated global, ".into(),
                n => format!("{n} deprecated globals, "),
            },
            s.collections.values().map(|c| c.hooks.len()).sum::<usize>(),
            s.actions.len()
        )
    }
}

#[cfg(test)]
mod tests {
    use super::Previous;
    use serde_json::json;

    #[test]
    fn folds_committed_ops_entries_in_sorted_id_order() {
        let m1 = (
            "20261121180000_7k9m2x_init".to_string(),
            json!({
                "version": 1,
                "id": "20261121180000_7k9m2x_init",
                "ops": [{
                    "op": "createTable",
                    "table": "notes",
                    "def": { "editor": false, "drafts": false, "columns": {
                        "id": { "type": "integer", "notNull": true, "primaryKey": true, "autoIncrement": true, "unique": false, "max": null, "default": null, "references": null }
                    }}
                }]
            }),
        );
        let m2 = (
            "20261121180100_3p4q5r_add_notes_body".to_string(),
            json!({
                "version": 1,
                "id": "20261121180100_3p4q5r_add_notes_body",
                "ops": [{
                    "op": "addColumn",
                    "table": "notes",
                    "column": "body",
                    "def": { "type": "text", "notNull": false, "primaryKey": false, "autoIncrement": false, "unique": false, "max": null, "default": null, "references": null }
                }]
            }),
        );
        // Out-of-order input still folds chronologically by sortable ID.
        let prev = Previous::from_entries(vec![m2, m1]).unwrap();
        assert_eq!(
            prev.ids,
            vec!["20261121180000_7k9m2x_init", "20261121180100_3p4q5r_add_notes_body"]
        );
        assert!(prev.folded.tables["notes"]["columns"]["body"].is_object());
    }

    #[test]
    fn unsupported_ops_version_is_refused() {
        let err = Previous::from_entries(vec![(
            "20261121180000_7k9m2x_init".to_string(),
            json!({ "version": 99, "ops": [] }),
        )])
        .unwrap_err();
        assert!(err.message.contains("unsupported version 99"), "{}", err.message);
    }

    fn build_mem(files: &[(&str, &str)]) -> Result<super::Built, Vec<crate::diag::Diag>> {
        let mut map = std::collections::BTreeMap::new();
        for (path, content) in files {
            map.insert(std::path::PathBuf::from(format!("/app/{path}")), (*content).to_string());
        }
        let fs = std::rc::Rc::new(crate::wasm::Memory::new(map));
        let program = crate::loader::load_from(fs, std::path::Path::new("/app/spacepress.config.ts"))?;
        super::build(std::path::Path::new("/app"), &program, || Ok(Previous::none()))
    }

    #[test]
    fn collection_template_resolves_core_blocks_tuples_and_component_blocks() {
        let built = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/Callout.tsx",
                r#"export const blocks = ["Callout"];
export function Callout({ tone, children }: { tone?: "info" | "warning"; children?: JSX.Element }) {
  return <aside data-tone={tone ?? "info"}>{children}</aside>;
}
"#,
            ),
            (
                "sp/schema.ts",
                r#"import { collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: [
    ["core/heading", { level: 2, placeholder: "Overview" }],
    "core/paragraph",
    "Callout",
    ["Callout", { tone: "warning" }, ["core/paragraph", ["core/list", { ordered: true }]]],
    ["core/group", undefined, [["Callout", { tone: "info" }]]],
    "core/footnotes",
  ],
  templateLock: "insert",
});
export const notes = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: ["core/paragraph"],
  templateLock: false,
});
"#,
            ),
        ])
        .expect("build succeeds");

        let articles = &built.schema.collections["articles"];
        assert_eq!(
            articles.template.as_ref().unwrap(),
            &vec![
                json!(["core/heading", { "level": 2, "placeholder": "Overview" }]),
                json!(["core/paragraph"]),
                json!(["handbook/callout"]),
                json!([
                    "handbook/callout",
                    { "tone": "warning" },
                    [["core/paragraph"], ["core/list", { "ordered": true }]]
                ]),
                json!(["core/group", {}, [["handbook/callout", { "tone": "info" }]]]),
                json!(["core/footnotes"]),
            ]
        );
        assert_eq!(articles.template_lock, Some(crate::schema::TemplateLock::Insert));
        assert_eq!(
            built.schema.collections["notes"].template_lock,
            Some(crate::schema::TemplateLock::None)
        );

        let php = crate::schema_php::render(&built.schema);
        assert!(php.contains("'template' => [['core/heading'"), "{php}");
        assert!(php.contains("'handbook/callout'"), "{php}");
        assert!(php.contains("(object) []"), "empty attrs must emit (object) []: {php}");
        assert!(php.contains("'templateLock' => 'insert',"), "{php}");
        assert!(php.contains("'templateLock' => false,"), "{php}");
    }

    #[test]
    fn collection_template_supports_imported_component_closures_and_native_posts() {
        let built = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/QuickAnswer.tsx",
                r#"export const blocks = ["QuickAnswer"];
export function QuickAnswer({ heading }: { heading?: string }) {
  return <section>{heading}</section>;
}
export function UnlistedHelper() {
  return <div />;
}
"#,
            ),
            (
                "sp/components/Callout.tsx",
                r#"export const blocks = ["Callout"];
export function Callout({ tone, children }: { tone?: "info" | "warning"; children?: JSX.Element }) {
  return <aside data-tone={tone ?? "info"}>{children}</aside>;
}
"#,
            ),
            (
                "sp/schema.ts",
                r#"import { collection, extend, f } from "spacepress";
import { QuickAnswer } from "./components/QuickAnswer";
import { Callout } from "./components/Callout";

export const guides = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: [
    QuickAnswer,
    [Callout, { tone: "info" }, [QuickAnswer, "core/paragraph"]],
    ["core/group", {}, [QuickAnswer]],
  ],
  templateLock: "contentOnly",
});

export const posts = extend("posts", {
  template: [[QuickAnswer, { heading: "TL;DR" }], "core/paragraph"],
  templateLock: "insert",
});
"#,
            ),
        ])
        .expect("build with imported component closures succeeds");

        assert_eq!(
            built.schema.collections["guides"].template.as_ref().unwrap(),
            &vec![
                json!(["handbook/quick-answer"]),
                json!([
                    "handbook/callout",
                    { "tone": "info" },
                    [["handbook/quick-answer"], ["core/paragraph"]]
                ]),
                json!(["core/group", {}, [["handbook/quick-answer"]]]),
            ]
        );
        assert_eq!(
            built.schema.collections["guides"].template_lock,
            Some(crate::schema::TemplateLock::ContentOnly)
        );
        assert_eq!(
            built.schema.collections["posts"].template.as_ref().unwrap(),
            &vec![
                json!(["handbook/quick-answer", { "heading": "TL;DR" }]),
                json!(["core/paragraph"]),
            ]
        );
        assert_eq!(
            built.schema.collections["posts"].template_lock,
            Some(crate::schema::TemplateLock::Insert)
        );

        let unlisted = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/QuickAnswer.tsx",
                r#"export const blocks = ["QuickAnswer"];
export function QuickAnswer() { return <section />; }
export function UnlistedHelper() { return <div />; }
"#,
            ),
            (
                "sp/schema.ts",
                r#"import { collection, f } from "spacepress";
import { UnlistedHelper } from "./components/QuickAnswer";
export const guides = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: [UnlistedHelper],
});
"#,
            ),
        ])
        .err()
        .expect("must reject imported component not listed in export const blocks");
        assert!(
            unlisted.iter().any(|d| d
                .message
                .contains("`UnlistedHelper`, which is not registered in `export const blocks`")),
            "{unlisted:?}"
        );

        let ambiguous = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, collection, f } from "spacepress";
export const guides = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: ["Banner"],
});
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/A.tsx",
                r#"export const blocks = ["Banner"];
export function Banner() { return <div />; }
"#,
            ),
            (
                "sp/components/B.tsx",
                r#"export const blocks = ["Banner"];
export function Banner() { return <section />; }
"#,
            ),
        ])
        .err()
        .expect("must reject ambiguous duplicate block tag");
        assert!(
            ambiguous
                .iter()
                .any(|d| d.message.contains("`template` component name `Banner` is ambiguous")),
            "{ambiguous:?}"
        );
    }

    #[test]
    fn collection_template_rejects_invalid_lock_and_unknown_components() {
        let bad_lock = build_mem(&[(
            "spacepress.config.ts",
            r#"import { defineConfig, collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: ["core/paragraph"],
  templateLock: "strict" as any,
});
export default defineConfig({ name: "handbook" });
"#,
        )])
        .err()
        .expect("must reject invalid templateLock");
        assert!(
            bad_lock.iter().any(|d| d
                .message
                .contains("`templateLock` must be \"all\", \"insert\", \"contentOnly\", or false")),
            "{bad_lock:?}"
        );

        let unknown_component = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: ["core/paragraph", ["MissingWidget", { title: "Hi" }]],
});
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/Callout.tsx",
                r#"export const blocks = ["Callout"];
export function Callout() { return <div />; }
"#,
            ),
        ])
        .err()
        .expect("must reject unknown component block ref");
        assert!(
            unknown_component.iter().any(|d| d
                .message
                .contains("`template` references unknown block component `MissingWidget`")),
            "{unknown_component:?}"
        );

        let unexported_component = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  template: ["InternalCard"],
});
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "sp/components/InternalCard.tsx",
                r#"export function InternalCard() { return <div />; }
"#,
            ),
        ])
        .err()
        .expect("must reject component not listed in export const blocks");
        assert!(
            unexported_component.iter().any(|d| d
                .message
                .contains("`template` references unknown block component `InternalCard`")),
            "{unexported_component:?}"
        );

        let on_table = build_mem(&[(
            "spacepress.config.ts",
            r#"import { defineConfig, table, f } from "spacepress";
export const logs = table({ message: f.text() }, { template: ["core/paragraph"] as any });
export default defineConfig({ name: "handbook" });
"#,
        )])
        .err()
        .expect("must reject template on table()");
        assert!(
            on_table
                .iter()
                .any(|d| d.message.contains("only collection() kinds support `template`")),
            "{on_table:?}"
        );
    }

    #[test]
    fn collection_seed_option_compiles_to_seed_manifest_and_rejects_seed_plus_sync() {
        let built = build_mem(&[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, collection, extend, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  content: f.richText().optional(),
}, {
  seed: "content/articles/*.md",
});
export const releases = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  content: f.richText().optional(),
}, {
  seed: { path: "content/releases/*.md", format: "md" },
});
export const notes = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  content: f.richText().optional(),
}, {
  sync: "content/notes/*.md",
});
export const posts = extend("posts", {
  seed: "content/posts/*.md",
});
export default defineConfig({ name: "handbook" });
"#,
            ),
            (
                "content/articles/welcome.md",
                "---\ntitle: Welcome\nslug: welcome\n---\n\nHello world.\n",
            ),
        ])
        .expect("build with seed succeeds");

        assert!(built.schema.ships_seed());
        let articles = &built.schema.collections["articles"];
        assert!(articles.uid);
        assert!(articles.seed_only);
        assert!(!built.schema.collections["notes"].seed_only);
        assert_eq!(
            articles.sync,
            Some(json!({ "dir": "content/articles", "format": "md" }))
        );
        assert_eq!(
            built.schema.collections["releases"].sync,
            Some(json!({ "dir": "content/releases", "format": "md" }))
        );
        assert_eq!(
            built.schema.collections["posts"].sync,
            Some(json!({ "dir": "content/posts", "format": "md" }))
        );

        let php = crate::schema_php::render(&built.schema);
        assert!(php.contains("'seedOnly' => true,"), "{php}");
        // OpenAPI emits /sync/notes (sync:) but NOT /sync/articles (seedOnly).
        assert!(built.openapi["paths"].get("/sync/notes").is_some());
        assert!(built.openapi["paths"].get("/sync/articles").is_none());

        // Compile shipped seed records: must seed `articles` (seed:) and MUST NOT force-seed `notes` (sync:) when schema.seed is false.
        let mut map = std::collections::BTreeMap::new();
        map.insert(
            std::path::PathBuf::from("/app/content/articles/welcome.md"),
            "---\ntitle: Welcome\nslug: welcome\n---\n\nHello world.\n".to_string(),
        );
        map.insert(
            std::path::PathBuf::from("/app/content/notes/local.md"),
            "---\ntitle: Unrelated Sync\nslug: local\n---\n\nNot seeded.\n".to_string(),
        );
        let mem = crate::wasm::Memory::new(map);
        let seeds = crate::bundle::shipped_seed_records(&mem, std::path::Path::new("/app"), &built.schema, true)
            .expect("shipped_seed_records");
        assert!(
            seeds.iter().all(|(name, _)| name != "notes"),
            "unrelated sync: collection must not be force-seeded when seed: false: {seeds:?}"
        );
        let article_seed = seeds
            .iter()
            .find(|(name, _)| name == "articles")
            .expect("articles seed present");
        let records = article_seed.1["records"].as_array().unwrap();
        assert_eq!(records.len(), 1);
        assert!(
            records[0]["uid"].as_str().is_some_and(|u| u.starts_with("zr_")),
            "{}",
            records[0]
        );
        assert_eq!(records[0]["fields"]["title"], "Welcome");
        assert_eq!(records[0]["fields"]["slug"], "welcome");
        assert_eq!(records[0]["path"], "content/articles/welcome.md");
        assert!(records[0]["body"].as_str().unwrap().contains("Hello world."));

        let both = build_mem(&[(
            "spacepress.config.ts",
            r#"import { defineConfig, collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  sync: "content/articles/*.md",
  seed: "content/articles/*.md",
});
export default defineConfig({ name: "handbook" });
"#,
        )])
        .err()
        .expect("must reject both seed and sync");
        assert!(
            both.iter()
                .any(|d| d.message.contains("cannot specify both `seed` and `sync`")),
            "{both:?}"
        );

        let mismatch = build_mem(&[(
            "spacepress.config.ts",
            r#"import { defineConfig, collection, f } from "spacepress";
export const articles = collection({
  title: f.text(),
  content: f.richText().optional(),
}, {
  seed: { path: "content/articles/*.md", format: "json" },
});
export default defineConfig({ name: "handbook" });
"#,
        )])
        .err()
        .expect("must reject mismatched seed.format");
        assert!(
            mismatch
                .iter()
                .any(|d| d.message.contains("does not match `seed.path`")),
            "{mismatch:?}"
        );
    }
}
