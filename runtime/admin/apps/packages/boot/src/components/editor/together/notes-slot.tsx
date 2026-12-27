import { useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Slot } from '@wordpress/components';
import { store as blockStore } from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';
import { store as preferencesStore } from '@wordpress/preferences';
import { useStudio } from '../studio/context';

/**
 * Where Gutenberg's sidebar is drawn. Its own place is inside the canvas, which the studio scales with the
 * page. The one that registers last is used, and Gutenberg never registers again, so this stays once it was
 * needed and moves its element: into the studio's panel, or back to where Gutenberg has it.
 */
export function NotesSlot() {
	const { on, notesRoom, body } = useStudio();
	const [ element ] = useState( () => {
		const made = document.createElement( 'div' );
		made.className = 'studio-sidebar-room';
		return made;
	} );
	const [ needed, setNeeded ] = useState( false );
	useEffect( () => { if ( notesRoom ) setNeeded( true ); }, [ notesRoom ] );
	// Gutenberg's place comes and goes with these.
	const again = useSelect( ( select ) => [ select( blockStore ).getSettings().isPreviewMode, select( preferencesStore ).get( 'core', 'distractionFree' ) ].map( Boolean ).join(), [] );
	useLayoutEffect( () => {
		if ( ! needed ) return;
		const home = notesRoom ?? ( on ? null : body?.ownerDocument.defaultView?.frameElement?.closest( '.interface-interface-skeleton' )?.querySelector( '.interface-interface-skeleton__sidebar' ) );
		if ( home ) home.append( element );
		else element.remove();
	}, [ needed, notesRoom, on, body, element, again ] );
	useEffect( () => () => element.remove(), [ element ] );
	return needed ? createPortal( <Slot key={ again } name="ComplementaryArea/core" />, element ) : null;
}
