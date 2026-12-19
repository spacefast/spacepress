import { loadView } from '@spacepress-admin/views';
import { viewToQuery } from '@spacepress-admin/admin-toolkit';
import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import type { View } from '@spacepress-admin/dataviews';
import type { Type } from '@wordpress/core-data';

const DEFAULT_VIEW: View = {
	type: 'table' as const,
	sort: {
		field: 'date',
		direction: 'desc' as const,
	},
	fields: [ 'title', 'author', 'status', 'date' ],
};

export function getDefaultView(
	postType: Type | undefined,
	slug?: string
): View {
	if ( postType?.views && slug ) {
		const viewItem = postType.views.find( ( view ) => view.slug === slug );
		if ( viewItem?.view ) {
			return viewItem.view;
		}
	}

	const defaultView = {
		...( postType?.default_view ?? DEFAULT_VIEW ),
		showLevels: postType?.hierarchical,
	};

	return defaultView;
}

export async function ensureView(
	type: string,
	slug?: string,
	search?: { page?: number; search?: string }
) {
	const postTypeObject = await resolveSelect( coreStore ).getPostType( type );
	const defaultView = getDefaultView( postTypeObject, slug );
	return loadView( {
		kind: 'postType',
		name: type,
		slug: slug ?? 'all',
		defaultView,
		queryParams: search,
	} );
}

/**
 * `wp_template` has no server-side search, so its list loads every record and
 * DataViews filters, sorts and paginates them locally.
 */
export function isClientSidePostType( postType: string ) {
	return postType === 'wp_template';
}

/**
 * The records query for a post list. The route loader preloads this exact
 * query, so the stage must request the same one.
 */
export function postListQuery( view: View, postType: string ) {
	return {
		...viewToQuery( view, postType ),
		...( isClientSidePostType( postType ) ? { per_page: -1 } : {} ),
	};
}
