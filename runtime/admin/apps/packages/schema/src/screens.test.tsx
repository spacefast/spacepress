import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockNavigate = jest.fn();
let mockSearch: Record<string, unknown> = { page: 2 };
let mockSchemaColumns: Record<string, unknown> = {
	id: { type: 'integer', autoIncrement: true },
	title: { type: 'text' },
	status: { type: 'text', enum: ['draft', 'published'] },
};
let mockPostCount = 0;

jest.mock('@wordpress/route', () => ({
	useNavigate: () => mockNavigate,
	useSearch: () => mockSearch,
	useParams: () => ({ collection: 'articles' }),
}));

jest.mock('@wordpress/api-fetch', () => ({
	__esModule: true,
	default: jest.fn(
		async (opts: { url?: string; path?: string; method?: string; data?: Record<string, unknown> }) => {
			const target = opts.url ?? opts.path ?? '';
			if (target.endsWith('/spacepress/v1')) {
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
						globals: {},
					},
				};
			}
			if (target.endsWith('/articles') && opts.method === 'POST') {
				mockPostCount += 1;
				return {
					data: { id: 404, ...(opts.data ?? {}) },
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
		updateView: (nextView: { page?: number; search?: string }) => {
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
import { CollectionList, NewDocument } from './screens';

describe('schema screens', () => {
	beforeEach(() => {
		mockNavigate.mockReset();
		mockSearch = { page: 2 };
		mockPostCount = 0;
		mockSchemaColumns = {
			id: { type: 'integer', autoIncrement: true },
			title: { type: 'text' },
			status: { type: 'text', enum: ['draft', 'published'] },
		};
		resetSchemaCache();
		window.spAdmin = {
			native: {},
			api: '/wp-json/spacepress/v1',
			readable: ['articles'],
			role: 'admin',
		};
	});

	test('changing status tab from page 2 navigates once with page=1 and the new status', async () => {
		const user = userEvent.setup();
		render(<CollectionList />);

		await screen.findByRole('link', { name: 'Hello' });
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
	});

	test('NewDocument surfaces navigation failure after creation, disables duplicate POST, and provides a direct link to retry opening the created record', async () => {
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
		expect(openLink).toHaveAttribute('href', '/collections/articles/404');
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
});
