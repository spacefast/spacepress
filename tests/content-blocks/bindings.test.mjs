import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bindingsPath = path.resolve(__dirname, '../../runtime/SpacePress/Content/client/bindings.js');
const bindingsSource = fs.readFileSync(bindingsPath, 'utf8');

class RichTextData {
	constructor(text) {
		this.text = text;
	}
	toPlainText() {
		return this.text;
	}
	toHTMLString() {
		return this.text
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;');
	}
	static fromPlainText(text) {
		if (typeof text !== 'string') {
			throw new TypeError(`RichTextData.fromPlainText expected string, got ${typeof text}`);
		}
		return new RichTextData(text);
	}
	static fromHTMLString(html) {
		return new RichTextData(
			html
				.replace(/<[^>]+>/g, '')
				.replace(/&lt;/g, '<')
				.replace(/&gt;/g, '>')
				.replace(/&amp;/g, '&'),
		);
	}
}

function loadSource(catalogue) {
	let registered;
	const win = {
		wp: {
			richText: { RichTextData },
			hooks: { applyFilters: (_hook, value) => value },
			blocks: {
				registerBlockBindingsSource(def) {
					registered = def;
				},
			},
		},
		spFieldBindings: catalogue,
	};
	new Function('window', bindingsSource)(win);
	return registered;
}

function makeEditor(baseMeta, canUpdate = true) {
	const edits = {};
	const base = { meta: baseMeta };
	const select = (store) => {
		if (store === 'core/editor') {
			return { getCurrentPostType: () => 'sp_briefs', getCurrentPostId: () => 5 };
		}
		if (store === 'core/block-editor') {
			return { getSettings: () => ({ isPreviewMode: false }) };
		}
		return {
			getEntityRecord: () => base,
			getEditedEntityRecord: () => ({ meta: { ...base.meta, ...edits.meta } }),
			getEntityRecordEdits: () => edits,
			canUser: () => canUpdate,
		};
	};
	const dispatch = () => ({
		editEntityRecord: (_kind, _name, _id, patch) => {
			edits.meta = patch.meta;
		},
	});
	return {
		context: { postType: 'sp_briefs', postId: 5 },
		select,
		dispatch,
		edits,
	};
}

test('scalar field types read, stringify, and enforce attribute compatibility', () => {
	const source = loadSource({
		sp_briefs: {
			summary: { label: 'Summary', type: 'text', writable: true },
			sourceUrl: { label: 'Source URL', type: 'url', writable: true },
			contact: { label: 'Contact', type: 'email', writable: true },
			publishedDate: { label: 'Published', type: 'date', writable: false },
			readMinutes: { label: 'Minutes', type: 'integer', writable: false },
			rating: { label: 'Rating', type: 'number', writable: false },
			level: { label: 'Level', type: 'enum', writable: false },
			legacy: { label: 'Legacy', writable: true },
		},
	});
	const api = makeEditor({
		summary: 'Clean & <b>escaped</b>',
		sourceUrl: 'https://example.com/guide',
		contact: 'team@example.com',
		publishedDate: '2026-12-17',
		readMinutes: 12,
		rating: 4.5,
		level: 'advanced',
		legacy: 'Backcompat',
	});

	assert.deepEqual(
		source.getValues({
			...api,
			bindings: {
				content: { args: { key: 'readMinutes' } },
				text: { args: { key: 'rating' } },
				url: { args: { key: 'sourceUrl' } },
				datetime: { args: { key: 'publishedDate' } },
				title: { args: { key: 'level' } },
				caption: { args: { key: 'summary' } },
			},
		}),
		{
			content: '12',
			text: '4.5',
			url: 'https://example.com/guide',
			datetime: '2026-12-17',
			title: 'advanced',
			caption: 'Clean &amp; &lt;b&gt;escaped&lt;/b&gt;',
		},
	);

	// Incompatible attributes are omitted (numbers cannot bind to url or datetime).
	assert.deepEqual(
		source.getValues({
			...api,
			bindings: {
				url: { args: { key: 'readMinutes' } },
				datetime: { args: { key: 'rating' } },
			},
		}),
		{},
	);

	// Writable checks respect type, attribute compatibility, and legacy entries without `type`.
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'summary' }, attribute: 'content' }), true);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'sourceUrl' }, attribute: 'url' }), true);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'contact' }, attribute: 'content' }), true);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'contact' }, attribute: 'url' }), false);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'legacy' } }), true);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'publishedDate' }, attribute: 'datetime' }), false);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'readMinutes' }, attribute: 'content' }), false);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'rating' }, attribute: 'content' }), false);
	assert.equal(source.canUserEditValue({ ...api, args: { key: 'level' }, attribute: 'content' }), false);
});

test('setValues handles null/undefined unlinking for url, email, and text fields', () => {
	const source = loadSource({
		sp_briefs: {
			summary: { label: 'Summary', type: 'text', writable: true },
			sourceUrl: { label: 'Source URL', type: 'url', writable: true },
			contact: { label: 'Contact', type: 'email', writable: true },
			readMinutes: { label: 'Minutes', type: 'integer', writable: false },
		},
	});
	const api = makeEditor({
		summary: 'Hello',
		sourceUrl: 'https://example.com',
		contact: 'team@example.com',
		readMinutes: 12,
	});

	// Updating url + ignoring non-writable integer field.
	source.setValues({
		...api,
		bindings: {
			url: { args: { key: 'sourceUrl' }, newValue: 'https://updated.example.com' },
			content: { args: { key: 'readMinutes' }, newValue: '99' },
		},
	});
	assert.deepEqual(api.edits.meta, { sourceUrl: 'https://updated.example.com' });

	// Unlinking a button URL passes undefined -> clears url field to null.
	source.setValues({
		...api,
		bindings: {
			url: { args: { key: 'sourceUrl' }, newValue: undefined },
		},
	});
	assert.deepEqual(api.edits.meta, { sourceUrl: null });

	// Clearing an email via null -> clears email field to null.
	source.setValues({
		...api,
		bindings: {
			content: { args: { key: 'contact' }, newValue: null },
		},
	});
	assert.deepEqual(api.edits.meta, { sourceUrl: null, contact: null });

	// Clearing a text field via undefined -> clears text field to empty string ''.
	source.setValues({
		...api,
		bindings: {
			content: { args: { key: 'summary' }, newValue: undefined },
		},
	});
	assert.deepEqual(api.edits.meta, { sourceUrl: null, contact: null, summary: '' });
});
