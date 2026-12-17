// Map the current record's bindable scalar fields to Gutenberg's normal entity edits.
// The source stores only a key. Query loops and other records are out of scope.
(function (wp, catalogue) {
	const { RichTextData } = wp.richText;
	const rich = new Set(['content', 'caption', 'text']);
	const inlineWritable = new Set(['text', 'url', 'email']);
	const urlCompatible = new Set(['url', 'text']);
	const dateCompatible = new Set(['date', 'text']);

	function current(select, context) {
		if (!context?.postId || !context.postType || context.query != null || context.queryId != null) return;
		const { postId, postType } = context;
		const editor = select('core/editor');
		if (postType !== editor?.getCurrentPostType() || String(postId) !== String(editor.getCurrentPostId())) return;
		if (!Object.hasOwn(catalogue, postType)) return;
		const core = select('core');
		const entity = ['postType', postType, postId];
		// In standalone WordPress, fail closed for previews if the SpacePress
		// editor's revision selector is unavailable. Never mix revisions and drafts.
		const preview = select('core/block-editor')?.getSettings()?.isPreviewMode;
		const revision = wp.hooks.applyFilters('spacepress.fieldBindingRevision', preview ? null : undefined, editor);
		const historical = revision !== undefined;
		const base = historical ? revision : core.getEntityRecord(...entity);
		if (!base?.meta) return;
		const fields = catalogue[postType];
		const fieldType = (key) => fields[key]?.type ?? 'text';
		const visible = (key) => typeof key === 'string' && Object.hasOwn(fields, key) && Object.hasOwn(base.meta, key);
		const compatible = (key, attribute) => {
			if (attribute === 'url') return urlCompatible.has(fieldType(key));
			if (attribute === 'datetime') return dateCompatible.has(fieldType(key));
			return true;
		};
		const writable = (key, attribute) => {
			if (historical || preview || !visible(key) || !fields[key].writable) return false;
			if (!inlineWritable.has(fieldType(key))) return false;
			if (attribute !== undefined && !compatible(key, attribute)) return false;
			return core.canUser('update', { kind: 'postType', name: postType, id: postId }) === true;
		};
		return { core, entity, fields, fieldType, visible, compatible, writable, base, historical };
	}

	wp.blocks.registerBlockBindingsSource({
		name: 'spacepress/field',
		getFieldsList({ select, context }) {
			const record = current(select, context);
			if (!record) return [];
			return Object.keys(record.fields).filter(record.visible).map((key) => ({
				label: record.fields[key].label, args: { key }, type: 'string',
			}));
		},
		getValues({ select, context, bindings }) {
			const record = current(select, context);
			if (!record) return {};
			const { core, entity, base } = record;
			const meta = record.historical ? base.meta : { ...base.meta, ...core.getEditedEntityRecord(...entity)?.meta };
			const values = {};
			for (const [attribute, { args }] of Object.entries(bindings)) {
				if (!record.visible(args?.key) || !record.compatible(args.key, attribute)) continue;
				const raw = meta[args.key];
				const value = raw == null ? '' : String(raw);
				values[attribute] = rich.has(attribute) ? RichTextData.fromPlainText(value).toHTMLString() : value;
			}
			return values;
		},
		canUserEditValue({ select, context, args, attribute, attributeName }) {
			return current(select, context)?.writable(args?.key, attribute ?? attributeName) ?? false;
		},
		setValues({ select, dispatch, context, bindings }) {
			const record = current(select, context);
			if (!record) return;
			const { core, entity } = record;
			const patch = {};
			for (const [attribute, { args, newValue }] of Object.entries(bindings)) {
				if (!record.writable(args?.key, attribute)) continue;
				const type = record.fieldType(args.key);
				let next;
				if (newValue == null) next = '';
				else if (newValue instanceof RichTextData) next = newValue.toPlainText();
				else if (typeof newValue === 'string') {
					next = rich.has(attribute) ? RichTextData.fromHTMLString(newValue).toPlainText() : newValue;
				} else {
					continue;
				}
				patch[args.key] = next === '' && (type === 'url' || type === 'email') ? null : next;
			}
			if (!Object.keys(patch).length) return;
			const pending = core.getEntityRecordEdits(...entity)?.meta;
			dispatch('core').editEntityRecord(...entity, { meta: { ...pending, ...patch } });
		},
	});
})(window.wp, window.spFieldBindings);
