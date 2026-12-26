import { Button } from '@spacepress-admin/design-system';
import { useLayoutEffect } from 'react';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { closeSmall } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';
import { siteConfig } from '../../../site';
import { Tool } from './ui';
import type { VersionState } from './use-versions';

type Notice = { id: string; type: string; status: string; content: string; isDismissible?: boolean; actions?: { label: string; url?: string; onClick?: () => void }[] };

/** What Gutenberg says above its canvas, which has no room here. */
export function Notices( { versions }: { versions: VersionState } ) {
	const notices = useSelect( ( select ) => select( noticesStore ).getNotices() as Notice[], [] ).filter( ( { type } ) => type !== 'snackbar' )
		// One question about lost changes is enough. The studio's own is about every page.
		.filter( ( { id }, _index, all ) => id !== 'wpEditorAutosaveRestore' || ! all.some( ( other ) => other.id === 'studio-recovery' ) );
	const { removeNotice } = useDispatch( noticesStore );
	const registry = useRegistry();
	// Gutenberg says over the page who came, left or saved. The faces and the version say it at the top.
	useLayoutEffect( () => {
		const clear = () => {
			for ( const { id } of registry.select( noticesStore ).getNotices() ) if ( id.startsWith( 'collab-' ) ) void registry.dispatch( noticesStore ).removeNotice( id );
		};
		clear();
		return registry.subscribe( clear, noticesStore );
	}, [ registry ] );
	const { conflict, hold, settleConflict, unsaved } = versions;
	const away = hold === 'access' || ( hold === 'reconnecting' && unsaved );
	if ( ! notices.length && ! conflict && ! away ) return null;
	return (
		<div className="studio-notices">
			{ away && <div role="status" data-status="warning"><p>{ hold === 'access' ? __( 'You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.', 'spacepress-admin' ) : __( 'Reconnecting. Your changes are still here.', 'spacepress-admin' ) }</p></div> }
			{ conflict && (
				<div role="alert" data-status="warning">
					<p>{ sprintf( /* translators: 1: name, 2: version number, 3: page titles. */ __( '%1$s saved Version %2$d, which changes %3$s. You have changed it too.', 'spacepress-admin' ), conflict.version.author, conflict.version.number, conflict.pages ) }</p>
					<a className="studio-action" href={ siteConfig().mountPath + '/reviews/' + conflict.version.id } target="_blank" rel="noreferrer">{ __( 'Compare', 'spacepress-admin' ) }</a>
					<Button variant="tint" type="button" className="studio-action" onClick={ () => settleConflict( 'ours' ) }>{ __( 'Keep mine', 'spacepress-admin' ) }</Button>
					<Button variant="tint" type="button" className="studio-action" onClick={ () => settleConflict( 'theirs' ) }>{ __( 'Use theirs', 'spacepress-admin' ) }</Button>
				</div>
			) }
			{ notices.map( ( { id, status, content, actions, isDismissible } ) => (
				<div key={ id } role={ status === 'error' ? 'alert' : 'status' } data-status={ status }>
					<p>{ content }</p>
					{ actions?.map( ( { label, url, onClick } ) => url ? <a key={ label } className="studio-action" href={ url }>{ label }</a> : <Button variant="tint" key={ label } type="button" className="studio-action" onClick={ onClick }>{ label }</Button> ) }
					{ isDismissible !== false && <Tool icon={ closeSmall } label={ __( 'Dismiss', 'spacepress-admin' ) } onClick={ () => void removeNotice( id ) } /> }
				</div>
			) ) }
		</div>
	);
}
