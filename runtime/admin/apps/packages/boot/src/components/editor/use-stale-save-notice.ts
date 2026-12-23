import { useEffect } from 'react';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';

const REFUSED: unknown[] = [ 'sp_stale_revision', 'source_conflict', 'invalid_tsx_page' ];

// Gutenberg tells the editor to try again after any failed save. These
// copies can never be saved as they are, so show the server's instructions in the same notice.
export function useStaleSaveNotice( postType: string, postId: string ) {
	const message = useSelect( ( select ) => {
		const error: unknown = select( coreStore ).getLastEntitySaveError( 'postType', postType, postId );
		if ( ! error || typeof error !== 'object' || ! ( 'code' in error ) || ! REFUSED.includes( error.code ) ) return null;
		const failed = select( noticesStore ).getNotices().find( ( notice ) => notice.id === 'editor-save' && notice.status === 'error' );
		return failed && 'message' in error && typeof error.message === 'string' && failed.content !== error.message ? error.message : null;
	}, [ postType, postId ] );
	const { createErrorNotice } = useDispatch( noticesStore );
	useEffect( () => {
		if ( message ) void createErrorNotice( message, { id: 'editor-save' } );
	}, [ message, createErrorNotice ] );
}
