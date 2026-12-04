import { StrictMode } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockNavigate = jest.fn();
const mockUpdateView = jest.fn();
let mockSearch: Record<string, unknown> = { page: 2 };
let mockParams: Record<string, string> = { collection: 'articles', slug: '1', name: 'site' };
let mockSchemaColumns: Record<string, unknown> = {
	id: { type: 'integer', autoIncrement: true },
	title: { type: 'text' },
	status: { type: 'text', enum: ['draft', 'published'] },
};
let mockSchemaGlobals: Record<string, unknown> = {
	site: {
		label: 'Site Settings',
		fields: { tagline: { type: 'text' } },
		access: { update: 'editor' },
	},
	branding: {
		label: 'Branding',
		fields: { accent: { type: 'text' } },
		access: { update: 'editor' },
	},
};
let mockPostCount = 0;
let mockSchemaFetchCount = 0;

jest.mock('@wordpress/route', () => ({
	useNavigate: () => mockNavigate,
	useSearch: () => mockSearch,
	useParams: () => mockParams,
}));

jest.mock('@wordpress/api-fetch', () => ({
	__esModule: true,
	default: jest.fn(
		async (opts: { url?: string; path?: string; method?: string; data?: Record<string, unknown> }) => {
			const target = opts.url ?? opts.path ?? '';
			if (target.endsWith('/spacepress/v1')) {
				mockSchemaFetchCount += 1;
				return {
					data: {
						kinds: {
							articles: {
								type: 'table',
								label: 'Articles',
								primaryKey: 'id',
								title: 'title',
								columns: mockSchemaColumns,
								access: { read: 'anyone', create: 'editor', update: 'editor' },
							},
						},
						globals: mockSchemaGlobals,
					},
				};
			}
			if (target.endsWith('/site')) {
				return { data: { tagline: 'Fast' } };
			}
			if (target.endsWith('/branding')) {
				return { data: { accent: '#1efe57' } };
			}
			if (target.endsWith('/articles') && opts.method === 'POST') {
				mockPostCount += 1;
				return {
					data: { id: 404, ...(opts.data ?? {}) },
				};
			}
			if (target.endsWith('/articles/1')) {
				return {
					data: { id: 1, title: 'Record One', status: 'published' },
				};
			}
			if (target.endsWith('/articles/2')) {
				return {
					data: { id: 2, title: 'Record Two', status: 'draft', subtitle: 'New schema field' },
				};
			}
			if (target.includes('/articles?')) {
				return {
					data: [{ id: 1, title: 'Hello', status: 'published', subtitle: 'Fresh field' }],
				};
			}
			return {};
		}
	),
}));

jest.mock('@spacepress-admin/admin-toolkit', () => {
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	const React = require('react') as typeof import('react');
	return {
		useEntityValidity: () => {
			const [documentChanges, setDocumentChanges] = React.useState<unknown>(null);
			return { documentChanges, setDocumentChanges };
		},
		useRouter: () => ({
			buildLocation: ({ to }: { to: string }) => ({ href: to }),
			history: {
				createHref: (href: string) =>
					`/wp-admin/admin.php?page=spacepress-admin&p=${encodeURIComponent(href)}&embed=1`,
			},
		}),
	};
});

jest.mock('@spacepress-admin/views', () => ({
	useView: (config: {
		defaultView: Record<string, unknown>;
		queryParams?: { page?: number; search?: string };
		onChangeQueryParams?: (next: { page: number; search: string }) => void;
	}) => ({
		view: {
			...config.defaultView,
			page: config.queryParams?.page ?? 1,
			search: config.queryParams?.search ?? '',
		},
		isModified: false,
		updateView: (nextView: { page?: number; search?: string; perPage?: number }) => {
			mockUpdateView(nextView);
			const nextPage = Number(nextView.page ?? 1);
			const nextSearch = nextView.search ?? '';
			if (
				config.onChangeQueryParams &&
				(nextPage !== (config.queryParams?.page ?? 1) ||
					nextSearch !== (config.queryParams?.search ?? ''))
			) {
				config.onChangeQueryParams({ page: nextPage, search: nextSearch });
			}
		},
		resetToDefault: jest.fn(),
	}),
}));

jest.mock('@spacepress/admin-ui/styles.css', () => ({}));
jest.mock('./style.scss', () => ({}));

import { resetSchemaCache } from './api';
import { CollectionList, GlobalDocument, NewDocument, PlainDocument } from './screens';

describe('schema screens', () => {
	beforeEach(() => {
		mockNavigate.mockReset();
		mockUpdateView.mockReset();
		mockSearch = { page: 2 };
		mockParams = { collection: 'articles', slug: '1', name: 'site' };
		mockPostCount = 0;
		mockSchemaFetchCount = 0;
		mockSchemaColumns = {
			id: { type: 'integer', autoIncrement: true },
			title: { type: 'text' },
			status: { type: 'text', enum: ['draft', 'published'] },
		};
		mockSchemaGlobals = {
			site: {
				label: 'Site Settings',
				fields: { tagline: { type: 'text' } },
				access: { update: 'editor' },
			},
			branding: {
				label: 'Branding',
				fields: { accent: { type: 'text' } },
				access: { update: 'editor' },
			},
		};
		resetSchemaCache();
		window.spAdmin = {
			native: {},
			api: '/wp-json/spacepress/v1',
			readable: ['articles'],
			role: 'admin',
		};
	});

	test('changing status tab from page 2 navigates once with page=1 and row links preserve history URL format', async () => {
		const user = userEvent.setup();
		render(<CollectionList />);

		const rowLink = await screen.findByRole('link', { name: 'Hello' });
		expect(rowLink).toHaveAttribute(
			'href',
			'/wp-admin/admin.php?page=spacepress-admin&p=%2Fcollections%2Farticles%2F1&embed=1'
		);

		await user.click(screen.getByRole('tab', { name: 'Published' }));

		expect(mockNavigate).toHaveBeenCalledTimes(1);
		expect(mockNavigate).toHaveBeenCalledWith({
			to: '/collections/articles',
			search: {
				page: 1,
				search: undefined,
				status: 'published',
			},
		});

		await user.click(screen.getByRole('button', { name: 'View options' }));
		const popover = screen.getByRole('dialog', { name: 'View options' });
		await user.click(within(popover).getByRole('radio', { name: '50' }));
		expect(mockUpdateView).toHaveBeenCalledWith(expect.objectContaining({ perPage: 50 }));
	});

	test('NewDocument surfaces navigation failure after creation with history-formatted retry link and disables duplicate POST', async () => {
		mockNavigate.mockRejectedValueOnce(new Error('Router blocked'));
		mockNavigate.mockResolvedValueOnce(undefined);

		const user = userEvent.setup();
		render(<NewDocument />);

		const titleInput = await screen.findByRole('textbox', { name: 'Title' });
		await user.type(titleInput, 'Created Once');
		const createBtn = screen.getByRole('button', { name: 'Create Article' });
		await user.click(createBtn);

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent(/Record created, but navigation failed: Router blocked/);
		expect(mockPostCount).toBe(1);
		expect(createBtn).toBeDisabled();

		const openLink = screen.getByRole('link', { name: 'Open created record' });
		expect(openLink).toHaveAttribute(
			'href',
			'/wp-admin/admin.php?page=spacepress-admin&p=%2Fcollections%2Farticles%2F404&embed=1'
		);
		await user.click(openLink);

		await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(2));
		expect(mockNavigate).toHaveBeenLastCalledWith({
			to: '/collections/articles/404',
		});
		expect(mockPostCount).toBe(1);
	});

	test('reopening a collection screen after a schema change observes new fields without a page reload', async () => {
		const first = render(<NewDocument />);
		expect(await screen.findByRole('textbox', { name: 'Title' })).toBeInTheDocument();
		expect(screen.queryByRole('textbox', { name: 'Subtitle' })).not.toBeInTheDocument();
		first.unmount();

		// Simulate a backend schema update without replacing window.spAdmin or reloading the page.
		mockSchemaColumns = {
			...mockSchemaColumns,
			subtitle: { type: 'text' },
		};

		render(<NewDocument />);
		expect(await screen.findByRole('textbox', { name: 'Subtitle' })).toBeInTheDocument();
	});

	test('PlainDocument reloads collection spec when switching directly between records in the same collection', async () => {
		const { rerender } = render(<PlainDocument />);
		expect(await screen.findByRole('textbox', { name: 'Title' })).toHaveValue('Record One');
		expect(screen.queryByRole('textbox', { name: 'Subtitle' })).not.toBeInTheDocument();

		// Backend schema gains a new field before switching directly from record 1 to record 2.
		mockSchemaColumns = {
			...mockSchemaColumns,
			subtitle: { type: 'text' },
		};
		mockParams = { collection: 'articles', slug: '2' };
		rerender(<PlainDocument />);

		expect(await screen.findByRole('textbox', { name: 'Subtitle' })).toHaveValue(
			'New schema field'
		);
		expect(screen.getByRole('textbox', { name: 'Title' })).toHaveValue('Record Two');
	});

	test('initial screen boot consumes inlined window.spAdmin.schema without fetching, then subsequent navigation fetches fresh schema', async () => {
		window.spAdmin = {
			native: {},
			api: '/wp-json/spacepress/v1',
			readable: ['articles'],
			role: 'admin',
			schema: {
				kinds: {
					articles: {
						type: 'table',
						label: 'Articles',
						primaryKey: 'id',
						title: 'title',
						columns: mockSchemaColumns,
						access: { read: 'anyone', create: 'editor', update: 'editor' },
					},
				},
				globals: {},
			},
		};

		const first = render(<NewDocument />);
		expect(await screen.findByRole('textbox', { name: 'Title' })).toBeInTheDocument();
		expect(mockSchemaFetchCount).toBe(0);
		first.unmount();

		// Subsequent navigation fetches fresh schema from API and sees new fields.
		mockSchemaColumns = {
			...mockSchemaColumns,
			subtitle: { type: 'text' },
		};
		render(<NewDocument />);
		expect(await screen.findByRole('textbox', { name: 'Subtitle' })).toBeInTheDocument();
		expect(mockSchemaFetchCount).toBe(1);
	});

	test('StrictMode initial boot consumes inlined schema with 0 schema fetches, then refreshes on navigation', async () => {
		window.spAdmin = {
			native: {},
			api: '/wp-json/spacepress/v1',
			readable: ['articles'],
			role: 'admin',
			schema: {
				kinds: {
					articles: {
						type: 'table',
						label: 'Articles',
						primaryKey: 'id',
						title: 'title',
						columns: mockSchemaColumns,
						access: { read: 'anyone', create: 'editor', update: 'editor' },
					},
				},
				globals: mockSchemaGlobals,
			},
		};

		const { rerender } = render(
			<StrictMode>
				<PlainDocument />
			</StrictMode>
		);
		expect(await screen.findByRole('textbox', { name: 'Title' })).toHaveValue('Record One');
		expect(mockSchemaFetchCount).toBe(0);

		// Navigating directly to record 2 after a server schema change triggers 1 fresh schema fetch.
		mockSchemaColumns = {
			...mockSchemaColumns,
			subtitle: { type: 'text' },
		};
		mockParams = { collection: 'articles', slug: '2', name: 'site' };
		rerender(
			<StrictMode>
				<PlainDocument />
			</StrictMode>
		);
		expect(await screen.findByRole('textbox', { name: 'Subtitle' })).toHaveValue(
			'New schema field'
		);
		expect(mockSchemaFetchCount).toBe(1);
	});

	test('GlobalDocument refreshes schema when navigating directly from global A to global B', async () => {
		window.spAdmin = {
			native: {},
			api: '/wp-json/spacepress/v1',
			readable: ['articles'],
			role: 'admin',
			schema: {
				kinds: {},
				globals: mockSchemaGlobals,
			},
		};

		mockParams = { collection: 'articles', slug: '1', name: 'site' };
		const { rerender } = render(
			<StrictMode>
				<GlobalDocument />
			</StrictMode>
		);
		expect(await screen.findByRole('heading', { name: 'Site Settings' })).toBeInTheDocument();
		expect(mockSchemaFetchCount).toBe(0);

		// Server schema updates global B's label before navigating directly from global A -> global B.
		mockSchemaGlobals = {
			...mockSchemaGlobals,
			branding: {
				label: 'Brand Identity v2',
				fields: { accent: { type: 'text' } },
				access: { update: 'editor' },
			},
		};
		mockParams = { collection: 'articles', slug: '1', name: 'branding' };
		rerender(
			<StrictMode>
				<GlobalDocument />
			</StrictMode>
		);
		expect(
			await screen.findByRole('heading', { name: 'Brand Identity v2' })
		).toBeInTheDocument();
		expect(mockSchemaFetchCount).toBe(1);
	});
});
