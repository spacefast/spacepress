import apiFetch from '@wordpress/api-fetch';
import { redirect } from '@wordpress/route';

type Launch = {
	params: { _splat?: string };
	preload?: boolean;
	context: { returnPath: string | null };
};

export const route = {
	beforeLoad: async ( { params, preload, context }: Launch ) => {
		// Only opening an editor should create a private revision history.
		if ( preload ) return;
		const record = await apiFetch< { postType: string; id: number; edit: string; inplace?: boolean } >( {
			path: '/spacepress-admin/v1/edit-page',
			method: 'POST',
			data: { path: '/' + ( params._splat ?? '' ) },
		} );
		// WordPress checks the return path against the record at boot. An in-app
		// redirect alone would leave the editor with the launch page's context.
		if ( context.returnPath && record.inplace && record.edit ) {
			const edit = new URL( record.edit, window.location.origin );
			if ( edit.origin === window.location.origin ) {
				edit.searchParams.set( 'return', context.returnPath );
				edit.searchParams.set( 'inplace', '1' );
				throw redirect( { href: edit.href, reloadDocument: true, replace: true } );
			}
		}
		throw redirect( {
			to: '/types/$type/edit/$id',
			params: { type: record.postType, id: String( record.id ) },
			replace: true,
		} );
	},
};
