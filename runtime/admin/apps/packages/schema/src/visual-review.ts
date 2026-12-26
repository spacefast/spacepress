import { decodeHtmlEntities, isRow, label, stripHtml, text, type Collection, type Row } from './model';

function postText(spec: Collection, name: string) {
	return name === 'title' || (name === 'excerpt' && (spec.name === 'posts' || spec.name === 'pages'));
}

export function readValue(spec: Collection, name: string, value: unknown) {
	return typeof value === 'string' && postText(spec, name)
		? value.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : value;
}

export function storedValue(spec: Collection, name: string, value: unknown) {
	return typeof value === 'string' && postText(spec, name)
		? value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : value;
}

type Difference = { title: string; before: string; after: string };

// Keep the changed leaf visible even when the API compares an entire layout.
export function differences(spec: Collection, change: Row) {
	const result: Difference[] = [];
	const field = text(change.field) ?? '';
	const column = spec.columns[field];
	function visit(title: string, live: unknown, staged: unknown) {
		if (live === staged) return;
		if (Array.isArray(live) && Array.isArray(staged)) {
			for (let i = 0; i < Math.max(live.length, staged.length); i++) {
				const row = staged[i] ?? live[i];
				const layout = isRow(row) && text(row.layout);
				const kind = layout ? label(layout.replace(/^(marketing|portfolio)_/, '')) : field === 'gallery' ? 'Image' : 'Item';
				visit(title + ' · ' + kind + ' ' + (i + 1), live[i], staged[i]);
			}
			return;
		}
		if (isRow(live) && isRow(staged)) {
			for (const key of new Set([...Object.keys(live), ...Object.keys(staged)])) {
				visit(key === '$media' ? title : title + ' · ' + label(key), live[key], staged[key]);
			}
			return;
		}
		function describe(value: unknown): string {
			if (value == null || value === '') return 'Empty';
			if (Array.isArray(value)) return value.map(describe).join('\n');
			if (isRow(value)) return Object.entries(value).map(([k, v]) => label(k) + ' · ' + describe(v)).join('\n');
			return String(value);
		}
		const before = describe(live);
		const after = describe(staged);
		if (column?.type === 'richText' || /<!-- wp:/.test(before + after)) {
			const a = decodeHtmlEntities(stripHtml(before));
			const b = decodeHtmlEntities(stripHtml(after));
			// Preserve changes to destinations, images and formatting when text is identical.
			if (a && b && a !== b) {
				result.push({ title, before: a, after: b });
				return;
			}
		}
		result.push({ title, before, after });
	}
	visit(column?.label || label(field), readValue(spec, field, change.live), readValue(spec, field, change.staged));
	return result;
}
