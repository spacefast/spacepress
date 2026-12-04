import apiFetch from '@wordpress/api-fetch';
import { resetSchemaCache, schema } from './api';

jest.mock('@wordpress/api-fetch', () => jest.fn());

const mockedApiFetch = apiFetch as unknown as jest.Mock;

const describedPayload = {
	name: 'demo',
	kinds: {
		articles: {
			type: 'post',
			label: 'Articles',
			primaryKey: 'id',
			title: 'title',
			columns: {
				id: { type: 'integer', autoIncrement: true },
				title: { type: 'text', notNull: true },
			},
			access: { read: 'anyone' },
		},
		settings: {
			type: 'builtin',
			route: '/wp/v2/settings',
		},
	},
	globals: {},
};

beforeEach(() => {
	resetSchemaCache();
	mockedApiFetch.mockReset();
	window.spAdmin = {
		native: {},
		readable: ['articles'],
		role: 'admin',
		api: '/wp-json/spacepress/v1',
	};
});

test('schema() reads inlined window.spAdmin.schema without calling apiFetch', async () => {
	window.spAdmin = {
		native: {},
		readable: ['articles'],
		role: 'admin',
		api: '/wp-json/spacepress/v1',
		schema: describedPayload,
	};

	const first = await schema();
	const second = await schema();

	expect(mockedApiFetch).not.toHaveBeenCalled();
	expect(first).toBe(second);
	expect(Object.keys(first.collections)).toEqual(['articles']);
});

test('schema() memoizes in-flight and resolved apiFetch calls', async () => {
	let resolveFetch!: (value: unknown) => void;
	mockedApiFetch.mockImplementationOnce(
		() =>
			new Promise((resolve) => {
				resolveFetch = resolve;
			})
	);

	const p1 = schema();
	const p2 = schema();
	expect(p1).toBe(p2);
	expect(mockedApiFetch).toHaveBeenCalledTimes(1);

	resolveFetch({ data: describedPayload });
	const [s1, s2] = await Promise.all([p1, p2]);
	expect(s1).toBe(s2);
	expect(Object.keys(s1.collections)).toEqual(['articles']);

	const s3 = await schema();
	expect(s3).toBe(s1);
	expect(mockedApiFetch).toHaveBeenCalledTimes(1);
});

test('schema() clears cache on rejection so transient errors retry', async () => {
	mockedApiFetch
		.mockRejectedValueOnce(new Error('Network down'))
		.mockResolvedValueOnce({ data: describedPayload });

	await expect(schema()).rejects.toThrow('Network down');

	const recovered = await schema();
	expect(mockedApiFetch).toHaveBeenCalledTimes(2);
	expect(Object.keys(recovered.collections)).toEqual(['articles']);
});

test('resetSchemaCache() bypasses the initial page-load inline schema and fetches fresh from API', async () => {
	window.spAdmin = {
		native: {},
		readable: ['articles'],
		role: 'admin',
		api: '/wp-json/spacepress/v1',
		schema: describedPayload,
	};

	const initial = await schema();
	expect(mockedApiFetch).not.toHaveBeenCalled();
	expect(Object.keys(initial.collections)).toEqual(['articles']);

	const updatedPayload = {
		...describedPayload,
		kinds: {
			...describedPayload.kinds,
			notes: {
				type: 'table',
				label: 'Notes',
				primaryKey: 'id',
				columns: {
					id: { type: 'integer', autoIncrement: true },
				},
				access: { read: 'anyone' },
			},
		},
	};
	mockedApiFetch.mockResolvedValueOnce({ data: updatedPayload });

	resetSchemaCache();
	const refreshed = await schema();

	expect(mockedApiFetch).toHaveBeenCalledTimes(1);
	expect(Object.keys(refreshed.collections)).toEqual(['articles', 'notes']);
});
