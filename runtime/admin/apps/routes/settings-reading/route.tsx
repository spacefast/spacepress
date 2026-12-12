import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { settingsCanvas } from './canvas';

export const route = {
	loader: async () => {
		await Promise.all( [
			resolveSelect( coreStore ).getEntityRecord( 'root', 'site' ),
			resolveSelect( coreStore ).getEntityRecords( 'postType', 'page', {
				per_page: -1,
			} ),
		] );
	},
	canvas: settingsCanvas,
};
