import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';

export const route = {
	loader: async () => {
		await Promise.all( [
			resolveSelect( coreStore ).getEntityRecord( 'root', 'site' ),
			resolveSelect( coreStore ).getEntityRecords( 'postType', 'page', {
				per_page: -1,
			} ),
		] );
	},
};
