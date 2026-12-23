import { useEffect } from 'react';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';

// Gutenberg tells the editor to try again after any failed save. A stale copy
// can never be saved, so show the server's instructions in the same notice.
export function useStaleSaveNotice( postType: string, postId: string ) {
	const message = useSelect( ( select ) => {
		const error: unknown = select( coreStore ).getLastEntitySaveError( 'postType', postType, postId );
		if ( ! error || typeof error !== 'object' || ! ( 'code' in error ) || error.code !== 'sp_stale_revision' ) return null;
		const failed = select( noticesStore ).getNotices().find( ( notice ) => notice.id === 'editor-save' && notice.status === 'error' );
		return failed && 'message' in error && typeof error.message === 'string' && failed.content !== error.message ? error.message : null;
	}, [ postType, postId ] );
	const { createErrorNotice } = useDispatch( noticesStore );
	useEffect( () => {
		if ( message ) void createErrorNotice( message, { id: 'editor-save' } );
	}, [ message, createErrorNotice ] );
}
