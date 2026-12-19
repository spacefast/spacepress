import type { View } from '@spacepress-admin/dataviews';

export const NAVIGATION_POST_TYPE = 'wp_navigation';

/** The menus query of the list; the route loader preloads the same query. */
export const NAVIGATION_MENUS_QUERY = {
	per_page: 100,
	status: [ 'publish', 'draft' ],
	order: 'desc',
	orderby: 'date',
};

export const DEFAULT_VIEW: View = {
	type: 'list' as const,
	sort: {
		field: 'date',
		direction: 'desc' as const,
	},
	titleField: 'title',
};
