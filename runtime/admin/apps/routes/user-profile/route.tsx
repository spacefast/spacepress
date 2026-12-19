import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import {
	preloadFieldCollections,
	loadViewConfig,
} from '@spacepress-admin/core-data-next';
import { isInviteUser } from '../user/utils';

export const route = {
	loader: async ( { params }: { params: { userId: string } } ) => {
		const userId = Number( params.userId );

		// For invite users, preload the users list where invites are merged via REST API
		// For regular users, load the individual entity record
		await Promise.all( [
			isInviteUser( userId )
				? resolveSelect( coreStore ).getEntityRecords( 'root', 'user' )
				: resolveSelect( coreStore ).getEntityRecord(
						'root',
						'user',
						params.userId
				  ),
			preloadFieldCollections( 'root', 'user' ),
			loadViewConfig( 'root', 'user' ),
		] );
	},
};
