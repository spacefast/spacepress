import apiFetch from '@wordpress/api-fetch';
import { store as coreStore } from '@wordpress/core-data';
import { createRegistry } from '@wordpress/data';
import { uploadAttachment } from './index';

test('a direct upload refreshes a previously empty media picker without reopening the editor', async () => {
	const registry = createRegistry();
	registry.register(coreStore);
	await registry.dispatch(coreStore).addEntities([
		{ kind: 'postType', name: 'attachment', baseURL: '/wp/v2/media' },
	]);
	const attachment = { id: 12, source_url: '/uploads/photo.jpg', alt_text: 'Landscape' };
	// Only a refreshed query can return this representation, distinct from context=edit.
	const listed = { ...attachment, alt_text: 'Landscape in the library' };
	let uploaded = false;
	apiFetch.setFetchHandler(async ({ url, path, method }) => {
		const request = new URL(path ?? url ?? '', 'https://example.test');
		if (request.pathname === '/wp-json/spacepress/v1/media' && method === 'POST') {
			uploaded = true;
			return { data: { id: attachment.id } };
		}
		if (uploaded && request.pathname === '/wp/v2/media/12' && request.searchParams.get('context') === 'edit') return attachment;
		if (request.pathname === '/wp/v2/media') return uploaded ? [listed] : [];
		throw new Error('Unexpected request: ' + (path ?? url));
	});
	const openPicker = () => registry.resolveSelect(coreStore).getEntityRecords(
		'postType', 'attachment', { per_page: 50, page: 1, status: 'inherit' }
	);
	try {
		expect(await openPicker()).toEqual([]);
		const file = new File(['image'], 'photo.jpg', { type: 'image/jpeg' });
		expect(await uploadAttachment(registry, file)).toEqual(attachment);
		expect(await openPicker()).toEqual([listed]);
	} finally {
		apiFetch.setFetchHandler(apiFetch.defaultFetchHandler);
	}
});
