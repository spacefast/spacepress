import { act, render } from '@testing-library/react';
import { createRegistry, RegistryProvider } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { useStaleSaveNotice } from '../use-stale-save-notice';

const args = [ 'postType', 'sp_tsx_page', '7' ];
function Editor() {
	useStaleSaveNotice( ...args.slice( 1 ) );
	return null;
}

it.each( [
	[ 'sp_stale_revision', 'Copy your edits, reload the page.' ],
	[ 'source_conflict', 'Copy your edits, reload the page.' ],
	[ 'rest_cannot_edit', 'Try updating again.' ],
] )( 'explains a refused save: %s', async ( code, expected ) => {
	const registry = createRegistry();
	registry.register( coreStore );
	registry.register( noticesStore );
	registry.dispatch( coreStore ).addEntities( [ { kind: args[ 0 ], name: args[ 1 ], baseURL: '/wp/v2/sp-tsx-pages' } ] );
	render( <RegistryProvider value={ registry }><Editor /></RegistryProvider> );
	const error = { code, message: 'Copy your edits, reload the page.' };
	await act( async () => {
		registry.stores.core.store.dispatch( { type: 'SAVE_ENTITY_RECORD_FINISH', kind: args[ 0 ], name: args[ 1 ], recordId: args[ 2 ], error } );
		registry.dispatch( noticesStore ).createErrorNotice( 'Try updating again.', { id: 'editor-save' } );
	} );
	expect( registry.select( noticesStore ).getNotices().map( ( notice ) => notice.content ) ).toEqual( [ expected ] );
} );
