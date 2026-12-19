import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { NAVIGATION_POST_TYPE } from '../design-navigation-list/view-utils';

export const route = {
	canvas: async ( {
		params,
	}: {
		params: {
			id: string;
		};
	} ) => {
		return {
			postType: NAVIGATION_POST_TYPE,
			postId: parseInt( params.id ),
			isPreview: true,
		};
	},
	loader: async ( {
		params,
	}: {
		params: {
			id: string;
		};
	} ) => {
		const navigationId = parseInt( params.id );
		await resolveSelect( coreStore ).getEntityRecord(
			'postType',
			NAVIGATION_POST_TYPE,
			navigationId
		);
	},
};
