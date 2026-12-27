import { Button } from '@spacepress-admin/design-system';
import { useState } from 'react';
import { privateApis as blockEditorPrivateApis, store as blockStore } from '@wordpress/block-editor';
import { Icon } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { closeSmall, comment, external } from '@wordpress/icons';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { Segments, Tool } from '../studio/ui';
import type { Notes } from './use-notes';

type Slot = { Slot: React.ComponentType< { fillProps: { clientId: string; clientIds: string[]; onClose: () => void } } > };
const { NoteIconSlotFill } = unlock( blockEditorPrivateApis ) as { NoteIconSlotFill?: Slot };

/** Gutenberg's own “Add note”, for the selected words or block. It is in the menu of the toolbar that the studio does not show. */
export function AddNote() {
	const ids = useSelect( ( select ) => select( blockStore ).getSelectedBlockClientIds().join( ' ' ), [] );
	if ( ! ids || ! NoteIconSlotFill ) return null;
	// WordPress 7.2 asks for one block, and the Gutenberg plugin for all of them.
	const clientIds = ids.split( ' ' );
	return <div className="studio-add-note" role="presentation" onMouseDown={ ( event ) => event.preventDefault() }><NoteIconSlotFill.Slot fillProps={ { clientId: clientIds[ 0 ], clientIds, onClose: () => {} } } /></div>;
}

export function NotesButton( { notes }: { notes: Notes } ) {
	if ( ! notes.supported ) return null;
	return (
		<Tool icon={ comment } className="studio-notes-button" pressed={ notes.open } onClick={ () => notes.setOpen( ! notes.open ) }
			label={ notes.waiting ? sprintf( /* translators: %d: number of notes. */ _n( 'Notes, %d open', 'Notes, %d open', notes.waiting, 'spacepress-admin' ), notes.waiting ) : __( 'Notes', 'spacepress-admin' ) }>
			{ notes.waiting > 0 && <small>{ notes.waiting }</small> }
		</Tool>
	);
}

/**
 * Gutenberg's list of notes, which is drawn in `room`. Comments on the
 * published page are another conversation, with other people. They stay where they are.
 */
export function NotesPanel( { notes, comments, room }: { notes: Notes; comments: string | null; room: ( element: HTMLElement | null ) => void } ) {
	const [ kind, setKind ] = useState< 'notes' | 'comments' >( 'notes' );
	if ( ! notes.open ) return null;
	return (
		<aside className="studio-panel studio-notes" aria-label={ __( 'Notes and comments', 'spacepress-admin' ) }>
			<header>
				{ comments ? <Segments label={ __( 'Show', 'spacepress-admin' ) } value={ kind } onChange={ setKind } options={ [
					{ value: 'notes', label: __( 'Editor notes', 'spacepress-admin' ), content: __( 'Editor notes', 'spacepress-admin' ) },
					{ value: 'comments', label: __( 'Page comments', 'spacepress-admin' ), content: __( 'Page comments', 'spacepress-admin' ) },
				] } /> : <strong>{ __( 'Editor notes', 'spacepress-admin' ) }</strong> }
				<Tool icon={ closeSmall } label={ __( 'Close notes', 'spacepress-admin' ) } onClick={ () => notes.setOpen( false ) } />
			</header>
			{ kind === 'comments' && comments ? (
				<div className="studio-notes__comments">
					<p>{ __( 'Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.', 'spacepress-admin' ) }</p>
					<a className="studio-action" href={ comments } target="_blank" rel="noopener noreferrer"><Icon icon={ external } size={ 16 } />{ __( 'Open page comments', 'spacepress-admin' ) }</a>
				</div>
			) : <>
				<p className="studio-hint">{ __( 'Only people who can edit this page see these.', 'spacepress-admin' ) }</p>
				{ notes.place === 'lost' && (
					<div className="studio-ask" role="status">
						<p>{ __( 'Needs a new location. What this note was about is no longer on the page.', 'spacepress-admin' ) }{ notes.label ? ` “${ notes.label }”` : '' }</p>
						<div><Button variant="tint" type="button" className="studio-action" disabled={ ! notes.reattach } onClick={ () => void notes.reattach?.() }>{ notes.reattach ? __( 'Attach to what is selected', 'spacepress-admin' ) : __( 'Select something on the page', 'spacepress-admin' ) }</Button></div>
					</div>
				) }
				{ notes.react && notes.place === 'here' && notes.label && <p className="studio-hint">{ sprintf( /* translators: %s: part of a page. */ __( 'About: %s', 'spacepress-admin' ), notes.label ) }</p> }
				{ notes.react && notes.place === 'page' && <p className="studio-hint">{ __( 'About the whole page.', 'spacepress-admin' ) }</p> }
				<AddNote />
				{ ! notes.total && <p className="studio-hint">{ __( 'No notes yet. Select a block or some words, then add one.', 'spacepress-admin' ) }</p> }
				<div ref={ room } className="studio-notes__room" />
			</> }
		</aside>
	);
}
