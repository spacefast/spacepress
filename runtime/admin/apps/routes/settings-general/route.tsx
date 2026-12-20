import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';

export const route = {
	loader: async () => {
		await resolveSelect( coreStore ).getEntityRecord( 'root', 'site' );
	},
};
