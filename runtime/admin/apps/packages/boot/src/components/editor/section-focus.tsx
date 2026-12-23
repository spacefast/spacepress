import { useLayoutEffect, useState } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { getBlockType, hasBlockSupport } from '@wordpress/blocks';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { chevronLeft, chevronRight, fullscreen, plusCircle } from '@wordpress/icons';
import { IconButton } from '@wordpress/ui';

// Key events can target the iframe body. Find the RichText field and block
// from the caret, leaving selection deletion and IME input to Gutenberg.
function blockAtEdge( doc: Document, backwards: boolean ) {
	const selection = doc.getSelection();
	if ( ! selection?.isCollapsed || ! selection.anchorNode ) return;
	const anchor = selection.anchorNode;
	const field = ( anchor.nodeType === Node.ELEMENT_NODE ? anchor as Element : anchor.parentElement )
		?.closest( '.block-editor-rich-text__editable' );
	if ( ! field ) return;
	const edge = doc.createRange();
	edge.selectNodeContents( field );
	if ( backwards ) edge.setEnd( anchor, selection.anchorOffset );
	else edge.setStart( anchor, selection.anchorOffset );
	// Ignore Gutenberg's empty-field padding, but count inline objects and soft breaks.
	if ( edge.toString().replaceAll( '\uFEFF', '' ) ) return;
	const objects = field.querySelectorAll( 'img, br[data-rich-text-line-break], [contenteditable="false"]' );
	if ( Array.from( objects ).some( ( node ) => edge.intersectsNode( node ) ) ) return;
	return field.closest( '[data-block]' )?.getAttribute( 'data-block' );
}

// Focus is a view of Gutenberg's existing document. Keep the entire tree
// mounted so List View, nested selections and undo keep their client IDs.
export function SectionFocus( { body, deck, initial, design }: {
	design: boolean;
	body: HTMLElement;
	deck: boolean;
	initial: number | null;
} ) {
	const [ override, setOverride ] = useState< boolean | null >( null );
	const [ last, setLast ] = useState< string | null >( null );
	const blocks = useSelect( blockStore );
	const { selectBlock, duplicateBlocks, mergeBlocks } = useDispatch( blockStore );
	const { setIsListViewOpened } = useDispatch( editorStore );
	const { order, current, multiple, canDuplicate, listOpen } = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const ids: string[] = blocks.getBlockOrder();
		const selected = blocks.getSelectedBlockClientId();
		const root = selected && blocks.getBlockHierarchyRootClientId( selected );
		const id = [ root, last, ids[ initial ?? 0 ], ids[ 0 ] ].find( ( value ) => value != null && ids.includes( value ) );
		const name = id && blocks.getBlockName( id );
		return {
			order: ids,
			current: id,
			multiple: blocks.hasMultiSelection(),
			canDuplicate: name && blocks.getBlockEditingMode( id ) === 'default' &&
				hasBlockSupport( name, 'multiple', true ) && blocks.canInsertBlockType( name, '' ),
			listOpen: select( editorStore ).isListViewOpened(),
		};
	}, [ last, initial ] );
	const focused = ( override ?? deck ) && ! multiple;
	useLayoutEffect( () => {
		if ( current ) setLast( current );
	}, [ current ] );
	useLayoutEffect( () => {
		if ( ! focused || ! current ) return;
		const doc = body.ownerDocument;
		const style = doc.createElement( 'style' );
		const active = '[data-block="' + CSS.escape( current ) + '"]';
		style.textContent = `
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${ active }) > [data-block]:not(${ active }) { display: none !important }
			.is-root-container > ${ active } { margin-block: 0 !important }
		`;
		if ( deck ) {
			style.textContent += `
				body.editor-styles-wrapper:has( .is-root-container > ${ active } ),
				.is-root-container:has(> ${ active }) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${ active } { max-width: none !important; width: 100% }
				.is-root-container:has(> ${ active }) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${ active } > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`;
		}
		doc.head.append( style );
		body.dataset.spFocus = deck ? 'deck' : 'section';
		const preventHiddenMerge = ( event: KeyboardEvent ) => {
			if ( event.defaultPrevented || event.isComposing || ( event.key !== 'Backspace' && event.key !== 'Delete' ) ) return;
			const backwards = event.key === 'Backspace';
			const direction = backwards ? -1 : 1;
			if ( ! blocks.getAdjacentBlockClientId( current, direction ) ) return;
			const id = blockAtEdge( doc, backwards );
			if ( ! id || ( id !== current && blocks.getBlockRootClientId( id ) !== current ) ) return;
			// Only the section itself or a direct child can merge across its
			// boundary. A visible sibling can be textless (image, separator).
			const sibling = id !== current && blocks.getAdjacentBlockClientId( id, direction );
			if ( sibling && backwards ) return;
			event.preventDefault();
			// Forward Delete tries the parent's next sibling first. Target
			// the visible pair instead, respecting locks and non-mergeable fields.
			const name = blocks.getBlockName( id );
			if ( sibling && name && blocks.canRemoveBlock( id ) && blocks.canRemoveBlock( sibling ) &&
				getBlockType( name )?.merge ) {
				void mergeBlocks( id, sibling );
			}
		};
		body.addEventListener( 'keydown', preventHiddenMerge, true );
		doc.scrollingElement?.scrollTo( 0, 0 );
		return () => {
			body.removeEventListener( 'keydown', preventHiddenMerge, true );
			style.remove();
			delete body.dataset.spFocus;
			body.querySelector( '.is-root-container > ' + active )?.scrollIntoView( { block: 'center' } );
		};
	}, [ body, current, focused, deck, blocks, mergeBlocks ] );

	if ( ! current || ( order.length < 2 && ! focused && ! deck ) ) return null;
	const index = order.indexOf( current );
	return (
		<div className="spacepress-section-focus">
			<IconButton variant="minimal" tone="neutral" icon={ fullscreen }
				label={ deck ? __( 'Focus slide', 'spacepress-admin' ) : __( 'Focus section', 'spacepress-admin' ) }
				aria-pressed={ focused } disabled={ multiple }
				onClick={ () => setOverride( ! focused ) } />
			{ focused && <>
				<IconButton variant="minimal" tone="neutral" icon={ chevronLeft }
					label={ deck ? __( 'Previous slide', 'spacepress-admin' ) : __( 'Previous section', 'spacepress-admin' ) }
					disabled={ index === 0 } onClick={ () => void selectBlock( order[ index - 1 ], null ) } />
				<button type="button" className="spacepress-section-focus__position"
					aria-label={ __( 'Toggle List View', 'spacepress-admin' ) } aria-pressed={ listOpen }
					onClick={ () => void setIsListViewOpened( ! listOpen ) }>
					<span aria-live="polite">{ index + 1 } / { order.length }</span>
				</button>
				<IconButton variant="minimal" tone="neutral" icon={ chevronRight }
					label={ deck ? __( 'Next slide', 'spacepress-admin' ) : __( 'Next section', 'spacepress-admin' ) }
					disabled={ index === order.length - 1 } onClick={ () => void selectBlock( order[ index + 1 ], null ) } />
				{ design && canDuplicate && <IconButton variant="minimal" tone="neutral" icon={ plusCircle }
					label={ deck ? __( 'Duplicate slide', 'spacepress-admin' ) : __( 'Duplicate section', 'spacepress-admin' ) }
					onClick={ () => void duplicateBlocks( [ current ] ) } /> }
			</> }
		</div>
	);
}
