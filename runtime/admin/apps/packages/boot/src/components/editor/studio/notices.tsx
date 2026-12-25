import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { closeSmall } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';
import { Tool } from './ui';

type Notice = { id: string; type: string; status: string; content: string; isDismissible?: boolean; actions?: { label: string; url?: string; onClick?: () => void }[] };

/** What Gutenberg says above its canvas, which has no room here. */
export function Notices() {
	const notices = useSelect( ( select ) => select( noticesStore ).getNotices() as Notice[], [] ).filter( ( { type } ) => type !== 'snackbar' )
		// One question about lost changes is enough. The studio's own is about every page.
		.filter( ( { id }, _index, all ) => id !== 'wpEditorAutosaveRestore' || ! all.some( ( other ) => other.id === 'studio-recovery' ) );
	const { removeNotice } = useDispatch( noticesStore );
	if ( ! notices.length ) return null;
	return (
		<div className="studio-notices">
			{ notices.map( ( { id, status, content, actions, isDismissible } ) => (
				<div key={ id } role={ status === 'error' ? 'alert' : 'status' } data-status={ status }>
					<p>{ content }</p>
					{ actions?.map( ( { label, url, onClick } ) => url ? <a key={ label } className="studio-action" href={ url }>{ label }</a> : <button key={ label } type="button" className="studio-action" onClick={ onClick }>{ label }</button> ) }
					{ isDismissible !== false && <Tool icon={ closeSmall } label={ __( 'Dismiss', 'spacepress-admin' ) } onClick={ () => void removeNotice( id ) } /> }
				</div>
			) ) }
		</div>
	);
}
