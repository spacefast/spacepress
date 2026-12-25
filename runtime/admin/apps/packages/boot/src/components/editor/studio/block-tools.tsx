import { useEffect, useState } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { createBlock, getBlockType } from '@wordpress/blocks';
import { Dropdown, Icon, MenuGroup, MenuItem, NavigableMenu } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { button, image, plus, square, starEmpty } from '@wordpress/icons';
import { DragHandle, placed } from './drag';
import { blockName } from './names';
import { letterH, letterT } from './ui';

type Box = { x: number; y: number; width: number; height: number };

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
	// Counted from when the page shows it, which can take a while on a slow device.
	let until = performance.now() + 5000;
	let seen = false;
	let kept = 0;
	const stop = () => { kept = 3; };
	// Someone who has gone on to something else keeps it.
	window.addEventListener( 'pointerdown', stop, { capture: true, once: true } );
	doc.addEventListener( 'pointerdown', stop, { capture: true, once: true } );
	const turn = () => {
		const element = body.querySelector< HTMLElement >( `[data-block="${ clientId }"]` );
		const text = element?.isContentEditable ? element : element?.querySelector< HTMLElement >( '[contenteditable="true"]' );
		if ( text && ! seen ) {
			seen = true;
			until = performance.now() + 1200;
		}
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

/** Beside the selected block: add one below it, or drag it to another place. */
export function BlockTools( { body, index, height, docked = false }: { body: HTMLElement; index: number; height?: number; docked?: boolean } ) {
	const { clientId, root, name, movable, addable } = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		const free = !! id && blocks.getBlockEditingMode( id ) === 'default';
		const root = id ? blocks.getBlockRootClientId( id ) : null;
		return { clientId: id, root, name: id ? blocks.getBlockName( id ) : null, movable: free && blocks.canMoveBlock( id ), addable: free && blocks.hasInserterItems( root ?? undefined ) };
	}, [] );
	const box = useBox( body, docked ? null : clientId, height );
	if ( ! clientId || ( ! docked && ! box ) || ( ! movable && ! addable ) ) return null;
	const label = blockName( name, root === '' );
	return (
		<div role="toolbar" aria-label={ label } className="studio-block-tools" style={ box ? placed( index, box ) : undefined }>
			{ addable && <Dropdown popoverProps={ { placement: 'bottom-start', offset: 6, className: 'studio-menu' } }
				renderToggle={ ( { isOpen, onToggle } ) => <button type="button" aria-label={ __( 'Add below', 'spacepress-admin' ) } aria-haspopup="true" aria-expanded={ isOpen } onClick={ onToggle }><Icon icon={ plus } size={ 16 } /></button> }
				renderContent={ ( { onClose } ) => <AddMenu body={ body } clientId={ clientId } close={ onClose } /> } /> }
			{ movable && <DragHandle key={ clientId } body={ body } index={ index } clientId={ clientId } label={ label } /> }
		</div>
	);
}
