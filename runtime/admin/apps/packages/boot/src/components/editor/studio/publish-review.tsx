import { Button, Modal, Notice, Spinner } from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import { ReviewItems, useReview } from '@spacepress-admin/admin-toolkit';
import type { VersionState } from './use-versions';

/** Everything that would go live, as the server keeps it. Only the button here publishes, and only this version. */
export function PublishReview( { id, versions, close, look }: { id: number; versions: VersionState; close: () => void; look: ( link: string ) => void } ) {
	const { review, error, busy, unconfirmed, blocked, read, act } = useReview( String( id ) );
	const shown = review && ! unconfirmed ? review : null;
	const ready = shown?.state === 'ready';
	// The version stays as it was saved. Whatever came since waits for the next one.
	const newer = versions.shared && versions.draft && versions.draft.id !== id && versions.versions.find( ( version ) => version.id === versions.draft!.id );
	const notes = shown?.items.filter( ( item ) => item.notes ) ?? [];
	const title = review ? sprintf( /* translators: %s: name of a version. */ __( 'Publish %s?', 'spacepress-admin' ), review.title ) : __( 'Review & publish', 'spacepress-admin' );
	return (
		<Modal title={ title } className="studio-publish" onRequestClose={ () => { if ( ! versions.busy ) close(); } } isDismissible={ ! versions.busy }>
			{ error && <Notice status="error" isDismissible={ false } actions={ review || busy ? [] : [ { label: __( 'Try again', 'spacepress-admin' ), onClick: () => void read() } ] }>{ error }</Notice> }
			{ unconfirmed && ! busy && <Notice status="warning" isDismissible={ false } actions={ [ { label: __( 'Check again', 'spacepress-admin' ), onClick: () => void read() } ] }>{ __( 'It is not known yet whether these changes are published. Check again before doing anything else.', 'spacepress-admin' ) }</Notice> }
			{ shown?.outdated && <Notice status="warning" isDismissible={ false }>{ __( 'The code of this Space changed since this version was saved. Close this and save a new version.', 'spacepress-admin' ) }</Notice> }
			{ shown && ! ready && <p>{ shown.state === 'published' ? __( 'This version is already published.', 'spacepress-admin' ) : __( 'This version was closed without publishing.', 'spacepress-admin' ) }</p> }
			{ ! review && busy && <Spinner /> }
			{ review && ( ready || unconfirmed ) && <>
				<p className="studio-publish__lead">{ __( 'Visitors still see the live pages. All of this goes live together.', 'spacepress-admin' ) }</p>
				{ versions.shared && review.author && <p className="studio-publish__lead">{ sprintf( /* translators: 1: name, 2: time. */ __( 'Saved by %1$s, %2$s.', 'spacepress-admin' ), review.author, new Date( review.createdAt ).toLocaleString( undefined, { dateStyle: 'medium', timeStyle: 'short' } ) ) }</p> }
				{ versions.shared && ( newer || versions.unsaved ) && ready && (
					<Notice status="info" isDismissible={ false } actions={ versions.hold ? [] : [ { label: __( 'Review the newer changes', 'spacepress-admin' ), onClick: () => void versions.review() } ] }>
						{ newer ? sprintf( /* translators: 1: name, 2: version number. */ __( '%1$s saved Version %2$d since. It is not part of this one.', 'spacepress-admin' ), newer.author, newer.number ) : __( 'These pages were edited since. The later changes are not part of this version.', 'spacepress-admin' ) }
					</Notice>
				) }
				{ notes.length > 0 && ready && (
					<Notice status="warning" isDismissible={ false }>{ notes.map( ( { title: page, notes: open = 0 } ) => sprintf( /* translators: 1: page title, 2: number of notes. */ _n( '%1$s has %2$d open note.', '%1$s has %2$d open notes.', open, 'spacepress-admin' ), page, open ) ).join( ' ' ) } { __( 'Visitors never see notes.', 'spacepress-admin' ) }</Notice>
				) }
				<ReviewItems items={ review.items } busy={ busy } open={ ( link ) => { close(); look( link ); } } />
			</> }
			<footer>
				<Button variant="tertiary" disabled={ !! versions.busy } onClick={ close }>{ __( 'Keep editing', 'spacepress-admin' ) }</Button>
				{ ready && <Button variant="primary" accessibleWhenDisabled isBusy={ versions.busy === 'publish' } disabled={ busy || blocked || !! versions.hold }
					onClick={ () => void act( 'publish', async () => { await versions.publish( id ); close(); } ) }>{ versions.busy === 'publish' ? __( 'Publishing', 'spacepress-admin' ) : __( 'Publish', 'spacepress-admin' ) }</Button> }
			</footer>
		</Modal>
	);
}
