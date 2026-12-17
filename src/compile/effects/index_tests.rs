use super::*;

fn span(id: u32) -> Span {
    Span {
        file: 0,
        start: id,
        end: id + 1,
    }
}

fn field(name: &str) -> Step {
    Step::Field(name.into())
}

fn make_local(binding: Span, view: Vec<Step>, ty: Ty, constraint: Ty) -> Local {
    Local {
        php: format!("$v_{}", binding.start),
        ty,
        constraint,
        mutable: true,
        binding,
        view,
        native_parameter: None,
        initialized: true,
        self_closure: None,
        is_sync_closure: false,
    }
}

fn obj(fields: Vec<(&str, Ty, bool)>) -> Ty {
    Ty::Obj(
        fields
            .into_iter()
            .map(|(k, t, opt)| (k.to_string(), (t, opt)))
            .collect(),
    )
}

fn obj_lit(fields: Vec<(&str, Ty, bool)>) -> Ty {
    Ty::ObjLiteral(
        fields
            .into_iter()
            .map(|(k, t, opt)| (k.to_string(), (t, opt)))
            .collect(),
    )
}

#[test]
fn an_event_updates_all_views_in_scope_and_records_writes_outside_it() {
    let (event, binding, shadow, dynamic, absent) = (span(1), span(10), span(20), span(30), span(40));
    let mut effects = Effects::default();
    let count = intern(&mut effects.places, Place::new(binding).at(field("count")));
    let items = intern(
        &mut effects.places,
        Place::new(binding).at(field("items")).at(Step::Resize),
    );
    let dyn_write = intern(&mut effects.places, Place::new(dynamic));
    let other = intern(&mut effects.places, Place::new(absent));
    effects.write_events.insert(event, vec![count, items, dyn_write, other]);
    effects.events.insert(event, vec![count]);
    effects.bindings = BindingIndex::new(&effects.places);

    let array = Ty::NonEmptyArray(Box::new(Ty::Str));
    let root = obj(vec![("count", Ty::NumLit(1.0), false), ("items", array.clone(), false)]);
    let mut scopes = [
        HashMap::from([
            ("root".into(), make_local(binding, vec![], root.clone(), root)),
            (
                "count".into(),
                make_local(binding, vec![field("count")], Ty::NumLit(1.0), Ty::NumLit(1.0)),
            ),
            ("dynamic".into(), make_local(dynamic, vec![], Ty::Dynamic, Ty::Str)),
        ]),
        HashMap::from([
            (
                "root".into(),
                make_local(shadow, vec![], Ty::StrLit("keep".into()), Ty::Str),
            ),
            (
                "items".into(),
                make_local(binding, vec![field("items")], array.clone(), array),
            ),
        ]),
    ];
    let mut written = Vec::new();
    effects.apply_local_effects(event, &mut scopes, &mut written);
    let resized = Ty::Array(Box::new(Ty::Str));
    assert_eq!(
        scopes[0]["root"].ty,
        obj(vec![("count", Ty::Num, false), ("items", resized.clone(), false)])
    );
    assert_eq!(scopes[0]["count"].ty, Ty::Num);
    assert_eq!(scopes[0]["dynamic"].ty, Ty::Dynamic);
    assert_eq!(scopes[1]["root"].ty, Ty::StrLit("keep".into()));
    assert_eq!(scopes[1]["items"].ty, resized);
    for id in [binding, dynamic, absent] {
        assert!(effects.was_written(&written, id));
    }
    assert!(!effects.was_written(&written, shadow));

    // Reuse the index with a different set of active bindings and a fresh function.
    let mut empty = Vec::new();
    effects.apply_local_effects(event, &mut [], &mut empty);
    assert_eq!(written, empty);
}

#[test]
fn loop_and_capture_writes_keep_solver_order_and_widen_only_after_restoration() {
    let (event, binding, other) = (span(1), span(10), span(20));
    let mut effects = Effects::default();
    let first = intern(
        &mut effects.places,
        Place::new(binding).at(field("x")).at(Step::DynamicValue),
    );
    let unrelated = intern(&mut effects.places, Place::new(other).at(Step::DynamicValue));
    let last = intern(&mut effects.places, Place::new(binding));
    let ids = vec![first, unrelated, last];
    effects.loop_writes.insert(event, ids.clone());
    effects.capture_writes.insert(event, ids);
    effects.numeric.entry(binding).or_default().insert(vec![field("n")]);
    effects.bindings = BindingIndex::new(&effects.places);

    let declared = obj(vec![("n", Ty::NumLit(5.0), false), ("x", Ty::Str, true)]);
    let narrowed = obj_lit(vec![("x", Ty::StrLit("text".into()), false)]);
    let mut scopes = [HashMap::from([(
        "o".into(),
        make_local(binding, vec![], narrowed.clone(), declared.clone()),
    )])];
    effects.invalidate_loop(event, &mut scopes);
    let Ty::Obj(fields) = &scopes[0]["o"].ty else {
        panic!("expected an object")
    };
    assert_eq!(fields.keys().map(String::as_str).collect::<Vec<_>>(), ["n", "x"]);
    assert_eq!(fields["n"], (Ty::NumLit(5.0), false));
    assert_eq!(fields["x"], (Ty::Dynamic, true));
    assert_eq!(
        effects.capture_type(event, binding, &[], &narrowed, &declared),
        obj(vec![("n", Ty::Num, false), ("x", Ty::Dynamic, true)]),
    );
}

#[test]
fn a_parameter_write_preserves_siblings_and_widens_mutated_tuple_positions() {
    let mut effects = Effects::default();
    let binding = span(10);
    let paths = effects.incoming_writes.entry(binding).or_default();
    paths.insert(vec![field("items"), Step::Resize]);
    paths.insert(vec![field("pair"), Step::Index]);
    paths.insert(vec![field("lit")]);
    effects
        .incoming
        .entry(binding)
        .or_default()
        .insert(vec![field("count")]);
    let ty = obj(vec![
        ("items", Ty::NonEmptyArray(Box::new(Ty::Str)), false),
        ("pair", Ty::Tuple(vec![Ty::Str, Ty::Num]), false),
        ("lit", obj_lit(vec![("a", Ty::Str, false)]), false),
        ("count", Ty::NumLit(1.0), false),
        ("untouched", Ty::StrLit("x".into()), false),
    ]);
    let expected = obj(vec![
        ("items", Ty::Array(Box::new(Ty::Str)), false),
        ("pair", Ty::Array(Box::new(Ty::union([Ty::Str, Ty::Num]))), false),
        ("lit", obj(vec![("a", Ty::Str, false)]), false),
        ("count", Ty::Num, false),
        ("untouched", Ty::StrLit("x".into()), false),
    ]);
    assert_eq!(effects.parameter_type(binding, &ty), expected);
}

#[test]
fn class_origins_follow_new_edges_and_late_writes_in_both_directions() {
    let mut graph = Graph {
        max_depth: 2,
        ..Graph::default()
    };
    let mut cursors = Vec::new();
    let (a, b, c, owner) = (span(1), span(2), span(3), span(4));
    let class = ClassOrigin::Class(span(5));
    let instance = ClassOrigin::Instance(span(5));
    graph.copies.insert((Place::new(a), Place::new(b), owner));
    graph.class_origins.entry(a).or_default().insert((vec![], class));
    graph.link_class_origins(&mut cursors);
    assert!(!graph.class_origins.contains_key(&b));

    graph.reachable.insert(owner);
    graph.link_class_origins(&mut cursors);
    assert!(graph.class_origins[&b].contains(&(vec![], class)));

    graph.copies.insert((Place::new(b), Place::new(c), owner));
    graph
        .class_origins
        .entry(b)
        .or_default()
        .insert((vec![field("item")], instance));
    graph.link_class_origins(&mut cursors);
    assert!(graph.class_origins[&c].contains(&(vec![], class)));
    for binding in [a, c] {
        assert!(graph.class_origins[&binding].contains(&(vec![field("item")], instance)));
    }
}

#[test]
fn disconnected_aliases_keep_independent_widening_limits() {
    let mut solved = Solved::default();
    for (base, count) in [(0, LARGE_COMPONENT_ABOVE), (1000, LARGE_COMPONENT_ABOVE + 1)] {
        for index in 1..count as u32 {
            let from = Place::new(span(base + index - 1));
            let to = Place::new(span(base + index));
            solved
                .aliases
                .entry(from.binding)
                .or_default()
                .push((from.clone(), to.clone()));
            solved.aliases.entry(to.binding).or_default().push((to, from));
        }
    }
    solved.index_large_aliases();
    assert_eq!(solved.large_aliases.len(), LARGE_COMPONENT_ABOVE + 1);
    assert!(solved.large_aliases.iter().all(|binding| binding.start >= 1000));
}

#[test]
fn call_summaries_keep_hidden_writes_but_expose_only_caller_visible_places() {
    let (owner, callee, other, event) = (span(1), span(2), span(3), span(4));
    let (parameter, argument, local, hidden, captured, global) =
        (span(5), span(6), span(7), span(8), span(9), span(10));
    let mut graph = Graph {
        max_depth: 4,
        ..Graph::default()
    };
    graph.bindings.extend([
        (parameter, callee),
        (argument, owner),
        (local, callee),
        (hidden, other),
        (captured, other),
    ]);
    graph.captured.insert(captured);
    graph.external.insert(hidden);
    graph.functions.insert(callee, vec![Place::new(parameter)]);
    graph.calls.push(Call {
        receiver: None,
        callee: Place::new(callee),
        construction: None,
        args: vec![Some(Place::new(argument))],
        spreads: IndexSet::new(),
        result: Place::new(event),
        owner,
        span: event,
        prior: IndexSet::new(),
    });

    let mut solved = Solved::default();
    let field_write = |binding| Place::new(binding).at(field("value"));
    graph.record(EffectSet::FunctionWrites, callee, Place::new(parameter));
    graph.record(EffectSet::FunctionWrites, callee, field_write(local));
    graph.record(EffectSet::FunctionWrites, callee, field_write(hidden));
    graph.call_summaries(&mut solved, &[(0, callee)]);
    assert!(solved.external_touched.contains(&event));
    assert!(graph.write_events[&event].order.is_empty());

    // A later pass may project a new place, or reach a capture via a return-slot bridge.
    let bridge = Place::new(captured).at(Step::Result);
    for place in [
        field_write(parameter),
        field_write(global),
        bridge.clone(),
        field_write(captured),
    ] {
        graph.record(EffectSet::FunctionWrites, callee, place.clone());
        graph.record(EffectSet::FunctionNumeric, callee, place);
    }
    graph.call_summaries(&mut solved, &[(0, callee)]);
    let places = |ids: &IdSet| {
        ids.order
            .iter()
            .map(|&id| graph.places[id as usize].clone())
            .collect::<Vec<_>>()
    };
    let visible = vec![field_write(argument), field_write(global), field_write(captured)];
    assert_eq!(places(&graph.events[&event]), visible);
    assert_eq!(places(&graph.write_events[&event]), visible);
    assert_eq!(
        places(&graph.function_writes[&owner]),
        vec![
            field_write(hidden),
            field_write(argument),
            field_write(global),
            bridge,
            field_write(captured)
        ]
    );
}
