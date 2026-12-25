import { useEffect, useState } from 'react';
import { unlock } from '@spacepress-admin/admin-toolkit';
import apiFetch from '@wordpress/api-fetch';
import { DropdownMenu, MenuGroup, MenuItem, Notice, Spinner } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __, sprintf } from '@wordpress/i18n';
import { backup, cloud } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';

type Revision = { id: number; date: string; versionId?: string | null };
/** A revision of shared content, with the texts this page shows. One from other code has none. */
type SharedRevision = Revision & { textGone?: boolean } & { [ text: `c_${ string }` ]: unknown };

declare global {
	interface Window {
		spComponentText?: {
			edit: ( record: number, texts: Record< string, unknown > ) => void;
			/** The page on which a shared text was last changed. */
			page?: ( record: number ) => number | undefined;
			/** Names the copy that a save made elsewhere left of a record. */
			became?: ( record: number, rev: string ) => void;
			/** The copy that the edits of a record were made to, and the page they were made on. */
			origin?: ( record: number ) => { rev?: string; page?: number };
			/** Brings back edits that a tab lost, if the record is still the copy they were made to. */
			restore?: ( record: number, page: number, rev: string | null, texts: Record< string, unknown >, options: object ) => Promise< boolean >;
		};
	}
}

const buildOf = ( { versionId }: Revision ) =>
	versionId ? sprintf( __( 'Build %s', 'spacepress-admin' ), versionId ) : __( 'Build unknown', 'spacepress-admin' );
const pathOfPage = ( id: string ) => '/spacepress-admin/v1/page-canvas/' + id + '?history=1';
const pathOfShared = ( id: number ) => '/wp/v2/sp-tsx-text/' + id + '/revisions?context=edit&per_page=10';
const textsOf = ( revision: SharedRevision ) => Object.entries( revision ).filter( ( [ key ] ) => key.startsWith( 'c_' ) );

export function RevisionVersions( { postId, current }: { postId: string; current: string } ) {
	const disabled = useSelect( ( select ) => {
		const settings = select( editorStore ).getEditorSettings();
		return 'disableVisualRevisions' in settings && !! settings.disableVisualRevisions;
	}, [] );
	const { setCurrentRevisionId } = unlock( useDispatch( editorStore ) );
	return (
		<DropdownMenu icon={ cloud } label={ __( 'Spacefast version history', 'spacepress-admin' ) }>
			{ ( { onClose } ) => (
				<MenuGroup label={ sprintf( __( 'Current build %s', 'spacepress-admin' ), current ) }>
					<RecentRevisions< Revision > path={ pathOfPage( postId ) } infoOf={ buildOf } isDisabled={ () => disabled }
						onChoose={ ( { id } ) => { onClose(); setCurrentRevisionId( id ); } } />
				</MenuGroup>
			) }
		</DropdownMenu>
	);
}

/** Restoring a revision whose component text is gone brings back the rest of the page only. Say so before someone does. The editor shows none of its own notices beside a revision. */
export function RevisionTextNotice() {
	const gone = useSelect( ( select ) => {
		const { getCurrentRevision } = unlock( select( editorStore ) ) as { getCurrentRevision: () => { content?: { raw?: string } } | null | undefined };
		// A quote in a text is escaped, so this only finds the attribute.
		return getCurrentRevision()?.content?.raw?.includes( '"_spGone":true' ) ?? false;
	}, [] );
	return gone && (
		<Notice className="spacepress-admin-revision-text" status="warning" isDismissible={ false }>
			{ __( 'Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.', 'spacepress-admin' ) }
		</Notice>
	);
}

/** Shared content has its own revisions. Choosing one shows its text on the page as an edit that can be undone or saved. */
export function SharedVersions( { id, name }: { id: number; name: string } ) {
	const { createInfoNotice } = useDispatch( noticesStore );
	const isEarlierCode = ( revision: SharedRevision ) => ! textsOf( revision ).length;
	function choose( revision: SharedRevision ) {
		window.spComponentText!.edit( id, Object.fromEntries( textsOf( revision ) ) );
		void createInfoNotice(
			/* translators: 1: Name of shared content, 2: Date. */
			sprintf( __( '%1$s now has its text from %2$s. Save to keep it.', 'spacepress-admin' ), name, new Date( revision.date ).toLocaleString() ),
			{ id: 'sp-shared-version', type: 'snackbar' }
		);
	}
	return (
		<DropdownMenu icon={ backup } label={ sprintf( __( 'History of %s', 'spacepress-admin' ), name ) } toggleProps={ { size: 'small' } }>
			{ ( { onClose } ) => (
				<MenuGroup label={ __( 'Bring back text from', 'spacepress-admin' ) }>
					<RecentRevisions< SharedRevision > path={ pathOfShared( id ) } isDisabled={ isEarlierCode }
						infoOf={ ( revision ) => revision.textGone ? __( 'Its text is no longer stored', 'spacepress-admin' ) : isEarlierCode( revision ) ? __( 'Made for earlier code', 'spacepress-admin' ) : revision.versionId ? buildOf( revision ) : undefined }
						onChoose={ ( revision ) => { onClose(); choose( revision ); } } />
				</MenuGroup>
			) }
		</DropdownMenu>
	);
}

// Load on open so a save in this session immediately shows its serving build.
function RecentRevisions< Item extends Revision >( { path, infoOf, isDisabled, onChoose }: {
	path: string;
	infoOf: ( revision: Item ) => string | undefined;
	isDisabled: ( revision: Item ) => boolean;
	onChoose: ( revision: Item ) => void;
} ) {
	const [ revisions, setRevisions ] = useState< Item[] | null >( null );
	const [ failed, setFailed ] = useState( false );
	useEffect( () => {
		const controller = new AbortController();
		void apiFetch< Item[] >( { path, signal: controller.signal } ).then( ( rows ) => {
			if ( controller.signal.aborted ) return;
			if ( Array.isArray( rows ) ) setRevisions( rows );
			else setFailed( true );
		} ).catch( () => {
			if ( ! controller.signal.aborted ) setFailed( true );
		} );
		return () => controller.abort();
	}, [ path ] );
	if ( failed ) return <MenuItem disabled>{ __( 'Could not load revisions.', 'spacepress-admin' ) }</MenuItem>;
	if ( ! revisions ) return <Spinner />;
	if ( ! revisions.length ) return <MenuItem disabled>{ __( 'No saved revisions yet.', 'spacepress-admin' ) }</MenuItem>;
	return <>{ revisions.map( ( revision ) => (
		<MenuItem key={ revision.id } disabled={ isDisabled( revision ) } info={ infoOf( revision ) } onClick={ () => onChoose( revision ) }>
			{ new Date( revision.date ).toLocaleString() }
		</MenuItem>
	) ) }</>;
}
