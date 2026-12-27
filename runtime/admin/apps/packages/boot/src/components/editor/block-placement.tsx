import { useEffect, useState } from 'react';
import { speak } from '@wordpress/a11y';
import { BlockTitle, store as blockStore } from '@wordpress/block-editor';
import { DropdownMenu, MenuGroup, MenuItem } from '@wordpress/components';
import { useDispatch, useSelect, type CurriedSelectorsOf } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { arrowDown, arrowUp, group, moveTo } from '@wordpress/icons';

type Position = 'before' | 'inside' | 'after';
export type BlockSelectors = CurriedSelectorsOf< typeof blockStore >;

// Never cross an entity boundary (for example into a synced pattern).
function movable( blocks: BlockSelectors, id: string ) {
	return blocks.getBlockRootClientId( id ) !== null &&
		blocks.getBlockEditingMode( id ) === 'default' &&
		! blocks.getBlockParents( id ).some( ( parent ) => blocks.areInnerBlocksControlled( parent ) ) &&
		blocks.canMoveBlock( id );
}

/** Where a block would go beside or inside another one, or null where it may not. */
export function destination( blocks: BlockSelectors, target: string, source: string | null, position: Position ) {
	const root = position === 'inside' ? target : blocks.getBlockRootClientId( target );
	if ( root === null || blocks.getBlockEditingMode( target ) !== 'default' ||
		blocks.getBlockEditingMode( root ) !== 'default' ||
		[ root, ...blocks.getBlockParents( root ) ].some( ( id ) => id && blocks.areInnerBlocksControlled( id ) ) ) {
		return null;
	}
	const marker = position === 'inside'
		? blocks.getBlockOrder( target ).length
		: blocks.getBlockIndex( target ) + Number( position === 'after' );
	if ( ! source ) {
		return blocks.hasInserterItems( root ) ? { root, marker, index: marker } : null;
	}
	if ( source === target || blocks.getBlockParents( target ).includes( source ) || ! movable( blocks, source ) ) return null;
	const from = blocks.getBlockRootClientId( source );
	if ( from !== root ) {
		if ( ! blocks.canRemoveBlock( source ) || ! blocks.canInsertBlocks( [ source ], root ) ) return null;
		return { root, marker, index: marker };
	}
	// Gutenberg's insertion line uses the current order. Its move action takes
	// an index in the list after the source has been taken out.
	const start = blocks.getBlockIndex( source );
	const index = marker > start ? marker - 1 : marker;
	return index === start ? null : { root, marker, index };
}

function PlacementItem( { target, source, position, finish }: {
	target: string;
	source: string | null;
	position: Position;
	finish: () => void;
} ) {
	const blocks = useSelect( blockStore );
	const { hideInsertionPoint, showInsertionPoint, moveBlocksToPosition, selectBlock } = useDispatch( blockStore );
	const { setIsInserterOpened } = useDispatch( editorStore );
	const point = useSelect( ( select ) => destination( select( blockStore ), target, source, position ), [ target, source, position ] );
	if ( ! point ) return null;

	function place() {
		// The document may have changed while the menu was open.
		const next = destination( blocks, target, source, position );
		if ( ! next ) return;
		finish();
		if ( source ) {
			void moveBlocksToPosition( [ source ], blocks.getBlockRootClientId( source ), next.root, next.index );
			void selectBlock( source );
			speak( __( 'Block moved.', 'spacepress-admin' ) );
		} else {
			void setIsInserterOpened( { rootClientId: next.root, insertionIndex: next.index } );
		}
	}

	const preview = () => void showInsertionPoint( point.root, point.marker );
	const clear = () => void hideInsertionPoint();
	const labels = {
		before: source ? __( 'Move before', 'spacepress-admin' ) : __( 'Insert before', 'spacepress-admin' ),
		inside: source ? __( 'Move inside', 'spacepress-admin' ) : __( 'Insert inside', 'spacepress-admin' ),
		after: source ? __( 'Move after', 'spacepress-admin' ) : __( 'Insert after', 'spacepress-admin' ),
	};
	return (
		<MenuItem icon={ { before: arrowUp, inside: group, after: arrowDown }[ position ] }
			onFocus={ preview } onBlur={ clear } onMouseEnter={ preview } onMouseLeave={ clear } onClick={ place }>
			{ labels[ position ] }
		</MenuItem>
	);
}

function SelectionItem( { id, index, choose }: { id: string; index?: number; choose: ( id: string ) => void } ) {
	const { toggleBlockHighlight, hideInsertionPoint } = useDispatch( blockStore );
	const enabled = useSelect( ( select ) => select( blockStore ).getBlockEditingMode( id ) !== 'disabled', [ id ] );
	useEffect( () => () => { void toggleBlockHighlight( id, false ); }, [ id, toggleBlockHighlight ] );
	if ( ! enabled ) return null;
	function preview() {
		void hideInsertionPoint();
		void toggleBlockHighlight( id, true );
	}
	const clear = () => void toggleBlockHighlight( id, false );
	return (
		<MenuItem onClick={ () => choose( id ) }
			onFocus={ preview } onBlur={ clear } onMouseEnter={ preview } onMouseLeave={ clear }>
			{ index === undefined ? __( 'Parent', 'spacepress-admin' ) + ' · ' : `${ index + 1 }. ` }
			<BlockTitle clientId={ id } maximumLength={ 32 } context="list-view" />
		</MenuItem>
	);
}

export function BlockPlacement() {
	const [ source, setSource ] = useState< string | null >( null );
	const [ open, setOpen ] = useState( false );
	const { selectBlock, hideInsertionPoint } = useDispatch( blockStore );
	const { setIsListViewOpened, setIsInserterOpened } = useDispatch( editorStore );
	const inserting = useSelect( ( select ) => select( editorStore ).isInserterOpened(), [] );
	const { target, parent, children, canMove, validSource } = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const id: string | null = blocks.getSelectedBlockClientId();
		const enabled = ( child: string ) => blocks.getBlockEditingMode( child ) !== 'disabled';
		const selected = id && enabled( id ) ? id : null;
		return {
			target: selected,
			parent: selected && blocks.getBlockParents( selected, true ).find( enabled ),
			children: selected && open && ! blocks.areInnerBlocksControlled( selected ) ? blocks.getBlockOrder( selected ) : null,
			canMove: open && selected && movable( blocks, selected ),
			validSource: ! source || movable( blocks, source ),
		};
	}, [ source, open ] );
	useEffect( () => {
		if ( ! validSource ) setSource( null );
		else if ( source && target && target !== source ) setOpen( true );
	}, [ source, target, validSource ] );

	function close() {
		void hideInsertionPoint();
		setOpen( false );
	}
	function finish() {
		setSource( null );
		close();
	}
	function choose( id: string ) {
		close();
		void selectBlock( id );
	}
	return (
		<DropdownMenu
			label={ source ? __( 'Place block', 'spacepress-admin' ) : __( 'Block placement', 'spacepress-admin' ) }
			text={ source ? __( 'Place', 'spacepress-admin' ) : undefined }
			icon={ moveTo }
			toggleProps={ { isPressed: !! source, size: 'compact' } }
			open={ open }
			onToggle={ ( next ) => {
				if ( ! next ) return close();
				if ( inserting ) void setIsInserterOpened( false );
				setOpen( true );
			} }
		>
			{ () => (
				<>
					{ target && target !== source && (
						<MenuGroup>
							{ ( [ 'before', 'inside', 'after' ] as const ).map( ( position ) => (
								<PlacementItem key={ position } target={ target } source={ source } position={ position } finish={ finish } />
							) ) }
							{ ! source && canMove && (
								<MenuItem icon={ moveTo }
									info={ __( 'Choose a destination on the page or in List View.', 'spacepress-admin' ) }
									onClick={ () => {
										close();
										setSource( target );
										speak( __( 'Select a destination block on the page or in List View.', 'spacepress-admin' ) );
									} }>
									{ __( 'Move block…', 'spacepress-admin' ) }
								</MenuItem>
							) }
						</MenuGroup>
					) }
					{ source && (
						<MenuItem onClick={ () => { finish(); void selectBlock( source ); } }>
							{ __( 'Cancel move', 'spacepress-admin' ) }
						</MenuItem>
					) }
					<MenuGroup label={ __( 'Select', 'spacepress-admin' ) }>
						{ parent && <SelectionItem id={ parent } choose={ choose } /> }
						{ children?.map( ( child: string, index: number ) => (
							<SelectionItem key={ child } id={ child } index={ index } choose={ choose } />
						) ) }
						<MenuItem onClick={ () => { close(); void setIsListViewOpened( true ); } }>
							{ __( 'Open List View', 'spacepress-admin' ) }
						</MenuItem>
					</MenuGroup>
				</>
			) }
		</DropdownMenu>
	);
}
