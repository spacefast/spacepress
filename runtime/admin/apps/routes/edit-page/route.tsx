import apiFetch from '@wordpress/api-fetch';
import { redirect } from '@wordpress/route';

export const route = {
	beforeLoad: async ( { params, preload }: { params: { _splat?: string }; preload?: boolean } ) => {
		// Only opening an editor should create a private revision history.
		if ( preload ) return;
		const record = await apiFetch< { postType: string; id: number } >( {
			path: '/spacepress-admin/v1/edit-page',
			method: 'POST',
			data: { path: '/' + ( params._splat ?? '' ) },
		} );
		throw redirect( {
			to: '/types/$type/edit/$id',
			params: { type: record.postType, id: String( record.id ) },
			replace: true,
		} );
	},
};
