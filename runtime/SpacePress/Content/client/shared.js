// Text a React page takes from component files (SpacePress\Wp\ComponentTexts). A file that several
// pages show is a "Shared content" record of its own, edited beside the page as Gutenberg edits a
// synced pattern: its changes are edits of that entity, so they share the page's undo history and
// get their own entry in the save panel. Text only this page shows is an attribute of its block.
(function (wp) {
	const TYPE = 'sp_tsx_text';
	const PATH = /^\/?wp\/v2\/sp-tsx-text(?:\/(\d+))?(?=[/?]|$)/;
	const { useEffect, useMemo, useRef } = wp.element;
	const { dispatch, resolveSelect, select, useSelect } = wp.data;
	const { __, _n, sprintf } = wp.i18n;
	/** Pages opened since this document loaded. Another page can have saved their shared text since. */
	const opened = new Set();
	/**
	 * The copy that the edits of each record were made to (`rev`): the one read before the first, then
	 * the one each save left. Undo and redo bring edits back without edit(), and another page can have
	 * read a colleague's text since, which a save of those edits must not replace. After an edit of that
	 * newer text, `old` is the copy before it, and `known` has every value edited since: another value
	 * comes from further back. `page` is the page they were made on, which the server checks them
	 * against. Another page can be open by the time they are saved.
	 */
	const bases = new Map();

	// The server gives a record's text only as a page shows it, and saves only the copy that was read.
	wp.apiFetch.use((options, next) => {
		const match = PATH.exec(options.path ?? '');
		// A saved version names the copy and the page of the texts it keeps itself.
		if (!match || (options.data?.sp_review && options.data._rev && options.data.sp_page)) return next(options);
		const page = pageOf(Number(match[1]));
		if (!page) return next(options);
		const method = (options.method ?? 'GET').toUpperCase();
		if (method === 'GET') return next({ ...options, path: wp.url.addQueryArgs(options.path, { sp_page: page }) });
		if (!match[1] || !['POST', 'PUT', 'PATCH'].includes(method)) return next(options);
		const id = Number(match[1]);
		return next({ ...options, data: { ...options.data, _rev: started(id), sp_page: page } }).then((saved) => {
			if (bases.has(id)) bases.get(id).rev = saved._rev;
			return saved;
		});
	});

	const openPage = () => select('core/editor')?.getCurrentPostId();

	function pageOf(id) {
		return (bases.has(id) && select('core').hasEditsForEntityRecord('postType', TYPE, id) && bases.get(id).page) || openPage();
	}

	function started(id) {
		const { _rev } = select('core').getEntityRecord('postType', TYPE, id) ?? {};
		const base = bases.get(id);
		if (!base || !select('core').hasEditsForEntityRecord('postType', TYPE, id)) return _rev;
		const edits = Object.entries(select('core').getEntityRecordNonTransientEdits('postType', TYPE, id));
		return !base.old || edits.every((edit) => base.known.has(JSON.stringify(edit))) ? base.rev : base.old;
	}

	function receive(records) {
		dispatch('core').receiveEntityRecords('postType', TYPE, records);
		for (const { id } of records) dispatch('core').finishResolution('getEntityRecord', ['postType', TYPE, id]);
	}

	/** Changes a record without saving it. */
	function edit(record, values, options) {
		const rev = started(record);
		const base = bases.get(record);
		if (!base || base.rev !== rev) bases.set(record, { rev, old: base && (base.old ?? base.rev), known: new Set(), page: openPage() });
		const now = select('core').getEditedEntityRecord('postType', TYPE, record);
		for (const [key, value] of Object.entries(values)) for (const known of [now[key], value]) bases.get(record).known.add(JSON.stringify([key, known]));
		dispatch('core').editEntityRecord('postType', TYPE, record, values, options);
	}

	/** Where else a change shows, or a change to some of these texts. */
	function reach(pages, sharedMore, some) {
		const count = pages.length;
		const where =
			count && some ? (
				sharedMore ? sprintf(_n('Some of it is on %d other page and more', 'Some of it is on %d other pages and more', count), count)
				: count === 1 ? sprintf(__('Some of it is on %s'), pages[0])
				: sprintf(__('Some of it is on %d other pages'), count))
			: !count ? (sharedMore ? __('Also on other pages') : __('Only on this page'))
			: sharedMore ? sprintf(_n('Also on %d other page and more', 'Also on %d other pages and more', count), count)
			: count === 1 ? sprintf(__('Also on %s'), pages[0])
			: sprintf(__('Also on %d other pages'), count);
		return { where, pages, alone: !count && !sharedMore };
	}

	/** What the editor says about each shared text: its record, its name and pages, and those of all its record's texts here. */
	function describe(fields) {
		const all = new Map();
		for (const { record, sharedWith = [], sharedMore } of fields) {
			const { pages = sharedWith, more, some } = all.get(record) ?? {};
			const union = [...new Set([...pages, ...sharedWith])].sort();
			all.set(record, { pages: union, more: more || sharedMore, some: some || union.length > pages.length || union.length > sharedWith.length });
		}
		return ({ record: id, sharedName: name, sharedWith = [], sharedMore }) =>
			({ id, name, ...reach(sharedWith, sharedMore), all: reach(all.get(id).pages, all.get(id).more, all.get(id).some) });
	}

	/** A revision on the canvas is not the text that would be saved. */
	function historical() {
		const preview = select('core/block-editor')?.getSettings()?.isPreviewMode;
		return wp.hooks.applyFilters('spacepress.fieldBindingRevision', preview ? null : undefined, select('core/editor')) !== undefined;
	}

	/** The block's spec, values and setter with the component text this page shows its editor. */
	function useComponentText(spec, attributes, setAttributes) {
		const page = useSelect((read) => {
			const editor = read('core/editor');
			return editor?.getCurrentPostType() === 'sp_tsx_page' ? read('core').getEntityRecord('postType', 'sp_tsx_page', editor.getCurrentPostId()) : null;
		}, []);
		const id = page?.id;
		useEffect(() => {
			if (!page?.tsxShared?.length) return;
			if (!opened.has(id)) {
				opened.add(id);
				receive(page.tsxShared);
				return;
			}
			const include = page.tsxShared.map((record) => record.id);
			wp.apiFetch({ path: wp.url.addQueryArgs('/wp/v2/sp-tsx-text', { context: 'edit', status: 'private', per_page: 100, include }) }).then(receive, () =>
				dispatch('core/notices').createWarningNotice(__('Shared content on this page may have changed. Reload the page before you edit it.'), { id: 'sp-shared-content' })
			);
		}, [id]);
		useEffect(() => {
			const warn = (key, text) => dispatch('core/notices').createWarningNotice(text, { id: 'sp-older-edits-' + key });
			if (page?.tsxOlder?.page) warn('page', __('Earlier edits of this page may be missing, for example because the site was copied. Look for them in the page’s revisions.'));
			for (const name of page?.tsxOlder?.shared ?? []) warn(name, sprintf(__('Earlier edits of %s may be missing, for example because the site was copied. Look for them in its history.'), name));
		}, [id]);

		const records = useSelect((read) => (page?.tsxShared ?? []).map((given) =>
			read('core').hasEntityRecord('postType', TYPE, given.id) ? read('core').getEditedEntityRecord('postType', TYPE, given.id) : given
		), [page]);
		const merged = useMemo(() => {
			const values = Object.assign({}, ...records);
			const known = Object.entries(page?.tsxFields ?? {}).filter(([key, field]) => Object.hasOwn(field.record ? values : attributes, key));
			const held = page?.tsxHeld ?? [];
			if (!known.length) return { spec: { ...spec, held }, values: {} };
			const shared = describe(known.map(([, field]) => field).filter((field) => field.record));
			const fields = { ...spec.fields, ...Object.fromEntries(known.map(([key, field]) => [key, field.record ? { ...field, shared: shared(field) } : field])) };
			return {
				spec: { ...spec, held, fields, required: Object.keys(fields), sections: page.tsxSections ?? spec.sections },
				values: Object.fromEntries(known.filter(([, field]) => field.record).map(([key]) => [key, values[key]])),
			};
		}, [spec, page, attributes, ...records]);

		const last = useRef({});
		function change(next) {
			const own = {};
			const edits = new Map();
			for (const [key, value] of Object.entries(next)) {
				const { record } = merged.spec.fields[key] ?? {};
				if (record) edits.set(record, { ...edits.get(record), [key]: value });
				else own[key] = value;
			}
			if (Object.keys(own).length) setAttributes(own);
			if (!edits.size || historical()) return;
			// Typing in one field is one step to undo, as it is in a block.
			const now = Date.now();
			const keys = Object.keys(next).join();
			// So is a picture that changes together with its description.
			const isCached = now - last.current.at < (last.current.keys === keys ? 1000 : 20);
			last.current = { keys, at: now };
			for (const [record, values] of edits) edit(record, values, { isCached });
		}

		return { spec: merged.spec, attributes: { ...attributes, ...merged.values }, setAttributes: change };
	}

	/** A save made elsewhere, as when several pages are published at once, left this copy. */
	function became(id, rev) {
		if (bases.has(id)) Object.assign(bases.get(id), { rev, old: undefined });
	}

	/** What someone needs to bring back the edits of a record after a reload. */
	function origin(id) {
		return { rev: started(id), page: pageOf(id) };
	}

	/** Brings back edits that a tab lost, made on `page` to the copy `rev`. Says no once the text is another copy. */
	async function restore(id, page, rev, values, options) {
		const given = (await resolveSelect('core').getEntityRecord('postType', 'sp_tsx_page', page))?.tsxShared?.find((record) => record.id === id);
		if (!given || given._rev !== rev) return false;
		if (!select('core').hasEntityRecord('postType', TYPE, id)) receive([given]);
		bases.set(id, { rev, old: undefined, known: new Set(), page });
		dispatch('core').editEntityRecord('postType', TYPE, id, values, options);
		return true;
	}

	window.spComponentText = { useComponentText, edit, became, origin, restore, page: (id) => bases.get(id)?.page };
})(window.wp);
