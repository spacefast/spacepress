import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockNavigate = jest.fn();
let mockSearch: Record<string, unknown> = { page: 2 };

jest.mock('@wordpress/route', () => ({
	useNavigate: () => mockNavigate,
	useSearch: () => mockSearch,
	useParams: () => ({ collection: 'articles' }),
}));

jest.mock('@wordpress/api-fetch', () => ({
	__esModule: true,
	default: jest.fn(async (opts: { url?: string; path?: string }) => {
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
							columns: {
								id: { type: 'integer', autoIncrement: true },
								title: { type: 'text' },
								status: { type: 'text', enum: ['draft', 'published'] },
							},
							access: { read: 'anyone', create: 'editor', update: 'editor' },
						},
					},
					globals: {},
				},
			};
		}
		if (target.includes('/articles?')) {
			return {
				data: [{ id: 1, title: 'Hello', status: 'published' }],
			};
		}
		return {};
	}),
}));

jest.mock('@spacepress-admin/admin-toolkit', () => ({
	useEntityValidity: () => ({
		documentChanges: null,
		setDocumentChanges: jest.fn(),
	}),
	useRouter: () => ({
		buildLocation: ({ to }: { to: string }) => ({ href: to }),
	}),
}));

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

import { CollectionList } from './screens';

describe('schema screens CollectionTable', () => {
	beforeEach(() => {
		mockNavigate.mockClear();
		mockSearch = { page: 2 };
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
});
