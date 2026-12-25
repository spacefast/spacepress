import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { store as blockStore } from '@wordpress/block-editor';
import { createBlock, getBlockType } from '@wordpress/blocks';
import { Dropdown, Icon, MenuGroup, MenuItem, NavigableMenu } from '@wordpress/components';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { button, dragHandle, image, plus, square, starEmpty } from '@wordpress/icons';
import { destination, type BlockSelectors } from '../block-placement';
import { blockName } from './inspector';
import { letterH, letterT } from './ui';

type Box = { x: number; y: number; width: number; height: number };
const placed = ( index: number, box: Box ) => ( { '--i': index, '--bx': box.x, '--by': box.y, '--bw': box.width, '--bh': box.height } ) as CSSProperties;

const BASIC = [
	{ name: 'core/heading', label: () => __( 'Heading', 'spacepress-admin' ), icon: letterH, top: false },
	{ name: 'core/paragraph', label: () => __( 'Text', 'spacepress-admin' ), icon: letterT, top: false },
	{ name: 'core/button', label: () => __( 'Button', 'spacepress-admin' ), icon: button, top: false },
	{ name: 'core/image', label: () => __( 'Picture', 'spacepress-admin' ), icon: image, top: false },
	{ name: 'core/group', label: () => __( 'Section', 'spacepress-admin' ), icon: square, top: true },
	{ name: 'core/icon', label: () => __( 'Icon', 'spacepress-admin' ), icon: starEmpty, top: false },
];

/** Follows the place of a block on the page, in the page's own pixels. */
function useBox( body: HTMLElement, clientId: string | null | undefined, height: number | undefined ) {
	const [ box, setBox ] = useState< Box | null >( null );
	const version = useSelect( ( select ) => clientId ? select( blockStore ).getBlocks() : null, [ clientId ] );
	useEffect( () => {
		const element = clientId ? body.querySelector( `[data-block="${ clientId }"]` ) : null;
		if ( ! element ) return setBox( null );
		const read = () => {
			const { left, top, width, height } = element.getBoundingClientRect();
			setBox( ( last ) => last && last.x === left && last.y === top && last.width === width && last.height === height ? last : { x: left, y: top, width, height } );
		};
		read();
		// A moved block slides to its place.
		const later = setTimeout( read, 260 );
		const observer = new ( body.ownerDocument.defaultView ?? window ).ResizeObserver( read );
		observer.observe( element );
		return () => { clearTimeout( later ); observer.disconnect(); };
	}, [ body, clientId, height, version ] );
	return box;
}

/** Puts the caret in a block that was just added. The page draws it later, and the closing menu takes the focus back once. */
function startTyping( body: HTMLElement, clientId: string ) {
	const doc = body.ownerDocument;
	const until = performance.now() + 1200;
	let kept = 0;
	const stop = () => { kept = 3; };
	// Someone who has gone on to something else keeps it.
	window.addEventListener( 'pointerdown', stop, { capture: true, once: true } );
	doc.addEventListener( 'pointerdown', stop, { capture: true, once: true } );
	const turn = () => {
		const element = body.querySelector< HTMLElement >( `[data-block="${ clientId }"]` );
		const text = element?.isContentEditable ? element : element?.querySelector< HTMLElement >( '[contenteditable="true"]' );
		if ( text && document.activeElement === doc.defaultView?.frameElement && text.contains( doc.getSelection()?.anchorNode ?? null ) ) kept++;
		else if ( text && kept < 3 ) {
			kept = 0;
			doc.defaultView?.focus();
			text.focus( { preventScroll: true } );
			doc.getSelection()?.setBaseAndExtent( text, 0, text, 0 );
		}
		if ( kept < 3 && performance.now() < until ) requestAnimationFrame( turn );
		else {
			window.removeEventListener( 'pointerdown', stop, true );
			doc.removeEventListener( 'pointerdown', stop, true );
		}
	};
	requestAnimationFrame( turn );
}

function AddMenu( { body, clientId, close }: { body: HTMLElement; clientId: string; close: () => void } ) {
	const blocks = useSelect( blockStore );
	const { insertBlock } = useDispatch( blockStore );
	const root = blocks.getBlockRootClientId( clientId ) ?? '';
	const allowed = ( name: string ) => !! getBlockType( name ) && blocks.canInsertBlockType( name === 'core/button' && blocks.getBlockName( root ) !== 'core/buttons' ? 'core/buttons' : name, root );
	// Made for the page itself, not for a place inside another section.
	const components = root ? [] : Object.keys( window.spContentBlocks ?? {} ).filter( allowed );
	function add( name: string ) {
		close();
		const spec = window.spContentBlocks?.[ name ];
		const made = name === 'core/button' && blocks.getBlockName( root ) !== 'core/buttons' ? createBlock( 'core/buttons', {}, [ createBlock( 'core/button' ) ] )
			: name === 'core/group' ? createBlock( name, { layout: { type: 'default' } }, [ createBlock( 'core/heading' ), createBlock( 'core/paragraph' ) ] )
			: createBlock( name, spec && window.spInline?.empty( { ...spec, kind: 'object' } ) );
		void insertBlock( made, blocks.getBlockIndex( clientId ) + 1, root, true, 0 );
		startTyping( body, made.innerBlocks[ 0 ]?.clientId ?? made.clientId );
	}
	return (
		<NavigableMenu role="menu" aria-label={ __( 'Add below', 'spacepress-admin' ) }>
			<MenuGroup>{ BASIC.filter( ( { name, top } ) => allowed( name ) && ( ! top || ! root ) ).map( ( { name, label, icon } ) => <MenuItem key={ name } icon={ icon } iconPosition="left" onClick={ () => add( name ) }>{ label() }</MenuItem> ) }</MenuGroup>
			{ components.length > 0 && <MenuGroup label={ __( 'Sections of this Space', 'spacepress-admin' ) }>{ components.map( ( name ) => <MenuItem key={ name } onClick={ () => add( name ) }>{ blockName( name ) }</MenuItem> ) }</MenuGroup> }
		</NavigableMenu>
	);
}

type Drop = { target: string; position: 'before' | 'inside' | 'after' };

/**
 * Where a held block would land. Gutenberg finds the place. Beside a block it would make a row of the
 * two, which nobody asks for who drags a section up from its left edge, so there it goes above or below.
 */
function dropAt( blocks: BlockSelectors, body: HTMLElement, source: string, y: number ): Drop | null {
	const boxOf = ( id: string ) => body.querySelector( `[data-block="${ id }"]` )?.getBoundingClientRect();
	const name = blocks.getBlockName( source ) ?? '';
	// A section of the page stays one: it lands between the others, never inside the one under the pointer.
	if ( blocks.getBlockRootClientId( source ) === '' && ( name === 'core/group' || Object.hasOwn( window.spContentBlocks ?? {}, name ) ) ) {
		const order = blocks.getBlockOrder();
		const next = order.find( ( id ) => { const box = boxOf( id ); return box && y < box.top + box.height / 2; } );
		const drop: Drop = next ? { target: next, position: 'before' } : { target: order[ order.length - 1 ], position: 'after' };
		return destination( blocks, drop.target, source, drop.position ) ? drop : null;
	}
	if ( ! blocks.isBlockInsertionPointVisible() ) return null;
	const { rootClientId = '', index = 0, operation } = blocks.getBlockInsertionPoint() as { rootClientId?: string; index?: number; operation?: string };
	const order = blocks.getBlockOrder( rootClientId );
	const box = operation === 'group' ? boxOf( order[ index ] ) : undefined;
	const drop: Drop = ! order.length ? { target: rootClientId, position: 'inside' }
		: box ? { target: order[ index ], position: y < box.top + box.height / 2 ? 'before' : 'after' }
			: order[ index ] ? { target: order[ index ], position: 'before' } : { target: order[ order.length - 1 ], position: 'after' };
	return drop.target && destination( blocks, drop.target, source, drop.position ) ? drop : null;
}

function DropLine( { body, index, drop }: { body: HTMLElement; index: number; drop: Drop } ) {
	const box = body.querySelector( `[data-block="${ drop.target }"]` )?.getBoundingClientRect();
	if ( ! box ) return null;
	const y = drop.position === 'before' ? box.top - 6 : drop.position === 'after' ? box.bottom + 6 : box.top + box.height / 2;
	return <div className="studio-drop" style={ placed( index, { x: box.left, y: Math.max( 2, y ), width: box.width, height: 0 } ) } />;
}

/** Drags the selected block: its name follows the pointer, and a line shows where it will land. */
function DragHandle( { body, index, clientId, label }: { body: HTMLElement; index: number; clientId: string; label: string } ) {
	const registry = useRegistry();
	const blocks = useSelect( blockStore );
	const { startDraggingBlocks, stopDraggingBlocks, hideInsertionPoint, moveBlocksToPosition, selectBlock } = useDispatch( blockStore );
	const [ held, setHeld ] = useState( false );
	const [ drop, setDrop ] = useState< Drop | null >( null );
	const chip = useRef< HTMLDivElement >( null );
	const landing = useRef< Drop | null >( null );
	useEffect( () => {
		if ( ! held ) return;
		const stage = document.querySelector( '.studio-stage' );
		const canvas = body.ownerDocument;
		const frame = canvas.defaultView?.frameElement;
		let speed = 0;
		let turn = requestAnimationFrame( function scroll() {
			if ( speed ) stage?.scrollBy( 0, speed );
			turn = requestAnimationFrame( scroll );
		} );
		const over = ( event: DragEvent, inside: boolean ) => {
			let { clientX: x, clientY: y } = event;
			if ( inside && frame ) {
				const box = frame.getBoundingClientRect();
				const scale = box.width / ( frame as HTMLElement ).offsetWidth;
				const next = dropAt( blocks, body, clientId, y );
				if ( next?.target !== landing.current?.target || next?.position !== landing.current?.position ) setDrop( next );
				landing.current = next;
				x = box.left + x * scale;
				y = box.top + y * scale;
			}
			if ( chip.current ) chip.current.style.transform = `translate(${ x }px, ${ y }px)`;
			// Pages scroll while a block is held near the top or the bottom.
			const { top = 0, bottom = 0 } = stage?.getBoundingClientRect() ?? {};
			speed = y < top + 70 ? -9 : y > bottom - 50 ? 9 : 0;
		};
		const land = ( event: DragEvent ) => {
			event.preventDefault();
			event.stopImmediatePropagation();
			const at = landing.current;
			const place = at && destination( blocks, at.target, clientId, at.position );
			finish();
			if ( ! place ) return;
			void moveBlocksToPosition( [ clientId ], blocks.getBlockRootClientId( clientId ) ?? '', place.root, place.index );
			void selectBlock( clientId, null );
		};
		const finish = () => {
			registry.batch( () => { void stopDraggingBlocks(); void hideInsertionPoint(); } );
			setHeld( false );
			setDrop( null );
			landing.current = null;
		};
		// Gutenberg sends the canvas's events again from its frame, already in this window's coordinates.
		const overPage = ( event: DragEvent ) => over( event, true );
		const overStudio = ( event: DragEvent ) => { if ( event.target !== frame ) over( event, false ); };
		canvas.addEventListener( 'dragover', overPage, true );
		window.addEventListener( 'dragover', overStudio, true );
		canvas.addEventListener( 'drop', land, true );
		window.addEventListener( 'dragend', finish );
		return () => {
			cancelAnimationFrame( turn );
			canvas.removeEventListener( 'dragover', overPage, true );
			window.removeEventListener( 'dragover', overStudio, true );
			canvas.removeEventListener( 'drop', land, true );
			window.removeEventListener( 'dragend', finish );
		};
	}, [ held, body, blocks, clientId, registry, stopDraggingBlocks, hideInsertionPoint, moveBlocksToPosition, selectBlock ] );
	function start( event: React.DragEvent ) {
		event.dataTransfer.setData( 'wp-blocks', JSON.stringify( { type: 'block', srcClientIds: [ clientId ], srcRootClientId: blocks.getBlockRootClientId( clientId ) ?? '' } ) );
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setDragImage( new Image(), 0, 0 );
		// Hiding the handle in the same frame would end the drag.
		requestAnimationFrame( () => { void startDraggingBlocks( [ clientId ] ); setHeld( true ); } );
	}
	return (
		<>
			<button type="button" draggable aria-label={ __( 'Drag to move', 'spacepress-admin' ) } onDragStart={ start }><Icon icon={ dragHandle } size={ 16 } /></button>
			{ held && createPortal( <div ref={ chip } className="studio-chip">{ label }</div>, document.querySelector( '.studio' ) ?? document.body ) }
			{ drop && createPortal( <DropLine body={ body } index={ index } drop={ drop } />, document.querySelector( '.studio-row-of-pages' ) ?? document.body ) }
		</>
	);
}

/** Beside the selected block: add one below it, or drag it to another place. */
export function BlockTools( { body, index, height }: { body: HTMLElement; index: number; height?: number } ) {
	const { clientId, root, name, movable, addable } = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		const free = !! id && blocks.getBlockEditingMode( id ) === 'default';
		const root = id ? blocks.getBlockRootClientId( id ) : null;
		return { clientId: id, root, name: id ? blocks.getBlockName( id ) : null, movable: free && blocks.canMoveBlock( id ), addable: free && blocks.hasInserterItems( root ?? undefined ) };
	}, [] );
	const box = useBox( body, clientId, height );
	if ( ! clientId || ! box || ( ! movable && ! addable ) ) return null;
	const label = blockName( name, root === '' );
	return (
		<div role="toolbar" aria-label={ label } className="studio-block-tools" style={ placed( index, box ) }>
			{ addable && <Dropdown popoverProps={ { placement: 'bottom-start', offset: 6, className: 'studio-menu' } }
				renderToggle={ ( { isOpen, onToggle } ) => <button type="button" aria-label={ __( 'Add below', 'spacepress-admin' ) } aria-haspopup="true" aria-expanded={ isOpen } onClick={ onToggle }><Icon icon={ plus } size={ 16 } /></button> }
				renderContent={ ( { onClose } ) => <AddMenu body={ body } clientId={ clientId } close={ onClose } /> } /> }
			{ movable && <DragHandle key={ clientId } body={ body } index={ index } clientId={ clientId } label={ label } /> }
		</div>
	);
}
