import { resolveSelect } from '@wordpress/data';
import { store as coreStore, type Post } from '@wordpress/core-data';
import { NAVIGATION_MENUS_QUERY, NAVIGATION_POST_TYPE } from './view-utils';

export const route = {
	canvas: async ( {
		search,
	}: {
		search: {
			ids?: string[];
			page?: number;
			search?: string;
		};
	} ) => {
		const navigationRecords = ( await resolveSelect(
			coreStore
		).getEntityRecords(
			'postType',
			NAVIGATION_POST_TYPE,
			NAVIGATION_MENUS_QUERY
		) ) as Post[] | null;
		const firstNavigation = navigationRecords?.[ 0 ];

		if ( ! firstNavigation ) {
			return { postType: NAVIGATION_POST_TYPE, isPreview: true };
		}

		return {
			postType: NAVIGATION_POST_TYPE,
			postId: search.ids
				? parseInt( search.ids[ 0 ] )
				: firstNavigation.id,
			isPreview: true,
		};
	},
	loader: async () => {
		await Promise.all( [
			// Preload navigation menus
			resolveSelect( coreStore ).getEntityRecords(
				'postType',
				NAVIGATION_POST_TYPE,
				NAVIGATION_MENUS_QUERY
			),
			resolveSelect( coreStore ).canUser( 'create', {
				kind: 'postType',
				name: NAVIGATION_POST_TYPE,
			} ),
			// Preload post type object (what usePostFields needs)
			resolveSelect( coreStore ).getPostType( NAVIGATION_POST_TYPE ),
			// Preload users data (what usePostFields needs for author field)
			resolveSelect( coreStore ).getEntityRecords( 'root', 'user', {
				per_page: -1,
			} ),
		] );
	},
};
