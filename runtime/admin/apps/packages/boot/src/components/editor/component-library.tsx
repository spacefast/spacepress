import type { ContentField } from '@spacepress/admin-ui';
import { useMemo, useState } from 'react';
import { BlockPreview, store as blockStore } from '@wordpress/block-editor';
import { getBlockLabel, __experimentalGetBlockLabel, cloneSanitizedBlock, createBlock, getBlockType, hasBlockSupport, type Block } from '@wordpress/blocks';
import { useRefEffect } from '@wordpress/compose';
import { mountCanvasStyles, onCanvasLoad } from './site-layout';
import { Button, Modal, SearchControl } from '@wordpress/components';
import { useDispatch, useSelect, type CurriedSelectorsOf } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { grid } from '@wordpress/icons';
import { IconButton } from '@wordpress/ui';

type Component = { reactIsland?: string; fields: Record< string, unknown >; required: string[] };

declare global {
	interface Window {
		spContentBlocks?: Record< string, Component >;
		spReactBlocks?: Record< string, { renderHtml?: ( props: Record< string, unknown >, children: boolean ) => string } >;
		spInline?: {
			get: ( value: unknown, path: string ) => unknown;
			field: ( fields: Record< string, ContentField >, path: string ) => ContentField | undefined;
			add: ( items: unknown[], value: unknown, index?: number ) => unknown[];
			move: ( items: unknown[], index: number, by: number ) => unknown[];
			remove: ( items: unknown[], index: number ) => unknown[];
			empty: ( field: { kind: 'object' } & Component ) => Record< string, unknown >;
			/** The field with the description of the picture at a path. */
			alt?: ( fields: Record< string, unknown >, path: string ) => string | null;
		};
	}
}

type Selectors = CurriedSelectorsOf< typeof blockStore >;

function available( blocks: Selectors, id: string ) {
	return blocks.getBlockEditingMode( id ) === 'default' && ! blocks.areInnerBlocksControlled( id );
}

// Never turn part of a synced entity, a disabled section or a single-use block
// into an independent example. The normal inserter rules still apply at the target.
function reusable( blocks: Selectors, block: Block ): boolean {
	return block.isValid && available( blocks, block.clientId ) &&
		hasBlockSupport( block.name, 'multiple', true ) &&
		block.innerBlocks.every( ( child ) => reusable( blocks, child ) );
}

function choices( blocks: Selectors, names: string[] ) {
	const { rootClientId: root = '' } = blocks.getBlockInsertionPoint();
	if ( root && ! [ root, ...blocks.getBlockParents( root ) ].every( ( id ) => available( blocks, id ) ) ) return {};
	const unused = new Set( names.filter( ( name ) =>
		hasBlockSupport( name, 'inserter', true ) && blocks.canInsertBlockType( name, root ) &&
		( hasBlockSupport( name, 'multiple', true ) || ! blocks.getGlobalBlockCount( name ) )
	) );
	const entries: Record< string, Block | null > = {};
	for ( const id of blocks.getBlocksByName( names ) ) {
		const block = blocks.getBlock( id );
		if ( block && unused.has( block.name ) && reusable( blocks, block ) &&
			blocks.getBlockParents( id ).every( ( parent ) => available( blocks, parent ) ) ) {
			entries[ block.name ] = block;
			unused.delete( block.name );
		}
	}
	for ( const name of unused ) entries[ name ] = null;
	return entries;
}

function example( name: string, block: Block | null ) {
	if ( block ) return block;
	const spec = window.spContentBlocks?.[ name ];
	const defaults = spec && window.spInline?.empty( { ...spec, kind: 'object' } );
	return createBlock( name, defaults );
}

type PreviewStyles = { layout?: string | null; styles: string[] };

export function ComponentLibrary( props: PreviewStyles ) {
	const [ open, setOpen ] = useState( false );
	// The content-blocks script sets the global once, before the editor mounts.
	// A stable list keeps the dialog's block scan tied to block-store changes only.
	const [ names ] = useState( () => Object.keys( window.spContentBlocks ?? {} ) );
	if ( ! names.length ) return null;
	return (
		<>
			<IconButton variant="minimal" tone="neutral" icon={ grid }
				label={ __( 'Component library', 'spacepress-admin' ) } onClick={ () => setOpen( true ) } />
			{ open && <LibraryDialog names={ names } { ...props } close={ () => setOpen( false ) } /> }
		</>
	);
}

function LibraryDialog( { names, layout, styles, close }: PreviewStyles & { names: string[]; close: () => void } ) {
	const [ query, setQuery ] = useState( '' );
	const [ selected, setSelected ] = useState< string >();
	const blocks = useSelect( blockStore );
	const { insertBlocks } = useDispatch( blockStore );
	const entries = useSelect( ( select ) => choices( select( blockStore ), names ), [ names ] );
	const matches = Object.entries( entries ).flatMap( ( [ name, block ] ) => {
		const type = getBlockType( name );
		if ( ! type ) return [];
		const label = block && ( getBlockLabel ?? __experimentalGetBlockLabel )( type, block.attributes, 'list-view' );
		const title = type.title;
		return [ title, label ].join( ' ' ).toLowerCase().includes( query.trim().toLowerCase() )
			? [ { name, title, label, block } ] : [];
	} );
	const active = matches.find( ( item ) => item.name === selected ) ?? matches[ 0 ];
	// A single native preview keeps the cost of opening large decks bounded.
	const preview = useMemo( () => active && example( active.name, active.block ), [ active?.name, active?.block ] );
	const previewRef = useRefEffect( ( root: HTMLElement ) =>
		onCanvasLoad( root, '.block-editor-block-preview__content iframe', ( body ) =>
			mountCanvasStyles( body, layout, styles, true )
		), [ layout, styles ] );

	function insert() {
		// Locks and the selected destination can change while the dialog is open.
		const current = choices( blocks, names );
		if ( ! active || ! Object.hasOwn( current, active.name ) ) return;
		const { index, rootClientId } = blocks.getBlockInsertionPoint();
		const item = example( active.name, current[ active.name ] );
		close();
		void insertBlocks( [ cloneSanitizedBlock( item ) ], index, rootClientId, true, null );
	}

	return (
		<Modal title={ __( 'Component library', 'spacepress-admin' ) } size="large"
			onRequestClose={ close } focusOnMount="firstInputElement">
			<div className="spacepress-components">
				<div className="spacepress-components__browse">
					<SearchControl label={ __( 'Search components', 'spacepress-admin' ) } value={ query } onChange={ setQuery } />
					<div className="spacepress-components__list">
						{ matches.map( ( { name, title, label } ) => (
							<button type="button" key={ name } aria-pressed={ active.name === name }
								onClick={ () => setSelected( name ) }>
								{ title }
								{ label && label !== title && <span>{ label }</span> }
							</button>
						) ) }
					</div>
				</div>
				{ preview ? (
					<div className="spacepress-components__detail">
						<div ref={ previewRef } className="spacepress-components__preview" aria-hidden="true">
							<BlockPreview key={ active.name } blocks={ preview } />
						</div>
						<Button variant="primary" onClick={ insert }>
							{ sprintf( /* translators: %s: component name */ __( 'Insert %s', 'spacepress-admin' ), active.title ) }
						</Button>
					</div>
				) : <p role="status">{ query
					? __( 'No matching components.', 'spacepress-admin' )
					: __( 'No components can be inserted here.', 'spacepress-admin' ) }</p> }
			</div>
		</Modal>
	);
}
