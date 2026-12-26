import { SpacepressAdminClient, type AdminTransport } from '@spacepress/admin-ui';
import { columns, type Collection } from './model';
import { fieldRef, visualRecord } from './visual-record';
import { differences, readValue, storedValue } from './visual-review';

const spec: Collection = {
	name: 'pages', primaryKey: 'id', kindType: 'post', label: 'Pages', access: {},
	columns: columns({
		title: { type: 'text' }, status: { type: 'text' }, content: { type: 'richText' },
		emdashContent: { type: 'blocks', label: 'Content' }, gallery: { type: 'json' },
		notes: { type: 'text', access: { read: 'editor' } },
	}),
};
const ref = { collection: 'pages', id: '2', field: 'title' };
const row = { id: 2, title: 'North &amp; South', emdashContent: [{ layout: 'marketing_hero', headline: 'Welcome' }] };
const draft = { row, _rev: 'first' };

function client(request: AdminTransport['request']) {
	return new SpacepressAdminClient({
		transport: { request }, role: 'editor',
		parsedSchema: { collections: { pages: spec }, globals: {} },
	});
}

const ok = (data: unknown) => ({ status: 200, headers: {}, body: { data } });

test('only real record identifiers and complete section references can select a field', () => {
	for (const invalid of [{ id: '0' }, { id: '2/staged' }, { collection: '../pages' }, { field: 'constructor' },
		{ index: 0 }, { layout: 'hero', index: -1 }, { id: '9007199254740992' }]) {
		expect(fieldRef({ ...ref, ...invalid })).toBeUndefined();
	}
	expect(fieldRef({ ...ref, action: 'publish' })).toEqual(ref);
});

test('the frame cannot select private columns or publish state', async () => {
	const admin = client(async () => { throw new Error('Unexpected request'); });
	for (const field of ['status', 'notes', 'unknown']) {
		await expect(visualRecord(admin, { ...ref, field }).open()).rejects.toThrow('read-only');
	}
});

test('section selection checks the saved layout and resolves the native content name collision', async () => {
	const admin = client(async () => ok(draft));
	const section = { ...ref, field: 'content', index: 0, layout: 'marketing_hero' };
	expect((await visualRecord(admin, section).open()).name).toBe('emdashContent');
	const reordered = await visualRecord(admin, { ...section, layout: 'other' }).open();
	expect(reordered.ref).toEqual({ collection: 'pages', field: 'content', id: '2' });
	expect(reordered.staged).toBe(true);
});

test('stale reviews, scheduled publications and conflicting saves preserve the existing draft', async () => {
	const record = visualRecord(client(async request => {
		if (request.path.endsWith('/compare')) return ok({ _rev: 'newer', changes: [] });
		if (request.method === 'PATCH') {
			expect(request.body).toEqual({ title: 'New', _rev: 'first' });
			return { status: 409, headers: {}, body: { code: 'stale_revision' } };
		}
		return ok(draft);
	}), ref);
	const selection = await record.open();
	await expect(record.review(selection.revision)).rejects.toThrow('draft changed');
	await expect(record.save(selection, 'New')).rejects.toThrow('Someone changed');
	expect(selection.row).toEqual(row);
	const scheduled = visualRecord(client(async () => ok({ ...draft, promoteAt: '2027-01-02' })), ref);
	await expect(scheduled.open()).rejects.toThrow('scheduled');
});

test('review compares a changed section and image field without unrelated media or siblings', () => {
	const staged = [{ layout: 'marketing_hero', headline: 'Hello' }];
	expect(differences(spec, { field: 'emdashContent', live: row.emdashContent, staged }))
		.toEqual([{ title: 'Content · Hero 1 · Headline', before: 'Welcome', after: 'Hello' }]);
	const gallery = (alt: string) => [{ $media: { alt, src: '/unchanged' } }];
	expect(differences(spec, { field: 'gallery', live: gallery('A'), staged: gallery('B') }))
		.toEqual([{ title: 'Gallery · Image 1 · Alt', before: 'A', after: 'B' }]);
});

test('WordPress plain text decodes once while custom metadata is left alone', () => {
	const title = 'North & South <East> &amp;';
	const stored = storedValue(spec, 'title', title);
	expect(stored).toBe('North &amp; South &lt;East&gt; &amp;amp;');
	expect(readValue(spec, 'title', stored)).toBe(title);
	expect(readValue({ ...spec, name: 'projects' }, 'excerpt', stored)).toBe(stored);
});
