import { useCallback, useEffect } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { useRegistry } from '@wordpress/data';
import { onPageSwitch, visits, type Visit } from '../pages/workspace';
import { placeAt } from './place';
import type { Stage } from './use-stage';

/** Remembers the part of each page someone worked on, and what was selected there. */
export function useVisits( { on, live, page, body, stage }: { on: boolean; live: boolean; page: string; body: HTMLElement | null; stage: Stage } ) {
	const registry = useRegistry();
	const { at } = stage;
	const remember = useCallback( () => {
		// While pages are small, nobody works at a place on one of them.
		if ( ! on || ! live || ! body || ! stage.editable ) return;
		const blocks = registry.select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		const start = blocks.getSelectionStart();
		const end = blocks.getSelectionEnd();
		const visit: Visit = { place: placeAt( body.ownerDocument, at() ) };
		if ( id ) {
			visit.block = {
				name: blocks.getBlockName( id ) ?? '',
				path: [ ...blocks.getBlockParents( id ), id ].map( ( step ) => blocks.getBlockIndex( step ) ),
				...( start.clientId === id && end.clientId === id && start.attributeKey && start.attributeKey === end.attributeKey && start.offset !== undefined && end.offset !== undefined
					&& { text: { key: start.attributeKey, start: start.offset, end: end.offset } } ),
			};
		}
		visits.set( page, visit );
	}, [ on, live, body, stage.editable, at, registry, page ] );
	useEffect( () => on ? onPageSwitch( remember ) : undefined, [ on, remember ] );

	/** Selects what was selected, if it is still there. A page that was opened again has new block IDs. */
	const reselect = useCallback( ( { block }: Visit ) => {
		const blocks = registry.select( blockStore );
		if ( ! block || blocks.getSelectedBlockClientId() ) return;
		let id = '';
		for ( const index of block.path ) id = blocks.getBlockOrder( id )[ index ] ?? 'gone';
		if ( blocks.getBlockName( id ) !== block.name ) return;
		const { selectBlock, selectionChange } = registry.dispatch( blockStore );
		if ( block.text ) void selectionChange( id, block.text.key, block.text.start, block.text.end );
		else void selectBlock( id, null );
	}, [ registry ] );
	return { remember, reselect };
}
