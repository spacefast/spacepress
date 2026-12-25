import { useMemo } from 'react';
import { Icon } from '@wordpress/components';
import { getBlockType, type Block } from '@wordpress/blocks';
import { store as blockStore } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { home, page as pageIcon } from '@wordpress/icons';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Page } from '../pages/workspace';
import { useStudio } from './context';
import { UnsavedDot } from './page-frame';

type Section = { key: string; name: string; at: () => number; clientId?: string };

const plain = ( value: unknown ) => {
	const text = String( value ?? '' ).replace( /<[^>]*>/g, ' ' ).replace( /\s+/g, ' ' ).trim();
	return text ? new DOMParser().parseFromString( text, 'text/html' ).body.textContent : '';
};
const topOf = ( element: Element | null ) => element?.getBoundingClientRect().top ?? 0;

/** The words a visitor would call a block by: its heading, or its first text. */
function nameOf( block: Block ): string {
	const { attributes, innerBlocks, name } = block;
	const own = [ attributes.title, attributes.heading, attributes.headline ].map( plain ).find( Boolean );
	if ( own ) return own;
	const inside = ( test: ( block: Block ) => boolean, blocks: Block[] ): Block | undefined => {
		for ( const inner of blocks ) {
			const found = test( inner ) ? inner : inside( test, inner.innerBlocks );
			if ( found ) return found;
		}
	};
	const heading = name === 'core/heading' ? block : inside( ( inner ) => inner.name === 'core/heading', innerBlocks );
	const first = heading ?? inside( ( inner ) => !! plain( inner.attributes.content ?? inner.attributes.text ), [ block ] );
	return plain( first?.attributes.content ?? first?.attributes.text ) || getBlockType( name )?.title || __( 'Section', 'spacepress-admin' );
}

const HEADING = 'h1, h2, h3, h4';

/** A React page is one block. Its sections are the elements a visitor sees below each other. */
function drawnSections( body: HTMLElement ): Section[] {
	let root: Element | null = body.querySelector( '.sp-inline-preview, .sp-react-island-canvas' );
	while ( root?.children.length === 1 && ! /^h\d$/.test( root.children[ 0 ].localName ) ) root = root.children[ 0 ];
	const listed = Array.from( root?.children ?? [] ).filter( ( element ) => element.getBoundingClientRect().height > 0 );
	const headed = listed.filter( ( element ) => element.matches( HEADING ) || element.querySelector( HEADING ) );
	return ( headed.length ? headed : listed ).flatMap( ( element, index ) => {
		const name = plain( ( element.matches( HEADING ) ? element : element.querySelector( HEADING ) ?? element.querySelector( '[data-sp-edit]' ) ?? element ).textContent );
		return name ? [ { key: 'drawn' + index, name, at: () => topOf( element ) } ] : [];
	} );
}

function useSections( body: HTMLElement | null, height: number | undefined ): Section[] {
	const blocks = useSelect( ( select ) => select( blockStore ).getBlocks(), [] );
	return useMemo( () => {
		if ( ! body ) return [];
		const part = ( selector: string, name: string ): Section[] => {
			const element = body.querySelector( `[data-sp-layout] ${ selector }` );
			return element ? [ { key: selector, name, at: () => topOf( element ) } ] : [];
		};
		const drawn = blocks.length === 1 && blocks[ 0 ].name.startsWith( 'sp/' ) || !! body.querySelector( '.is-root-container > .sp-inline-block:only-child' );
		return [
			...part( 'header[data-sp-part], [data-sp-part] header', __( 'Header', 'spacepress-admin' ) ),
			...( drawn && blocks.length === 1 && ! blocks[ 0 ].innerBlocks.length ? drawnSections( body ) : blocks.map( ( block ): Section => ( {
				key: block.clientId, clientId: block.clientId, name: nameOf( block ),
				at: () => topOf( body.querySelector( `[data-block="${ block.clientId }"]` ) ),
			} ) ) ),
			...part( 'footer[data-sp-part], [data-sp-part] footer', __( 'Footer', 'spacepress-admin' ) ),
		];
		// The height changes when the page is drawn again.
	}, [ body, blocks, height ] );
}

/** The pages, and the sections of the open one. */
export function Outline( { switcher, homePath, body, height, open, reveal }: {
	switcher: PageSwitcher;
	homePath?: string;
	body: HTMLElement | null;
	height?: number;
	open: ( page: Page, index: number ) => void;
	reveal: ( at: number ) => void;
} ) {
	const { pages, key, unsaved, opening, more, loading, loadMore } = switcher;
	const { selectBlock, clearSelectedBlock } = useDispatch( blockStore );
	const selected = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		return id && blocks.getBlockHierarchyRootClientId( id );
	}, [] );
	const sections = useSections( body, height );
	const { setWhole } = useStudio();
	return (
		<nav className="studio-panel studio-outline" aria-label={ __( 'Pages and sections', 'spacepress-admin' ) }>
			<ul>
				{ pages.map( ( page, index ) => (
					<li key={ page.path ?? page.key }>
						<button type="button" aria-current={ page.key === key ? 'page' : undefined } aria-busy={ opening === page.key } onClick={ () => open( page, index ) }>
							<Icon icon={ page.path !== null && page.path === homePath ? home : pageIcon } size={ 16 } />
							<span>{ page.title }</span>
							{ unsaved.has( page.key ) && <UnsavedDot /> }
						</button>
						{ page.key === key && sections.length > 0 && (
							<ul>
								{ sections.map( ( section ) => (
									<li key={ section.key }>
										<button type="button" aria-current={ section.clientId && section.clientId === selected ? 'true' : undefined } onClick={ () => {
											setWhole( true );
											if ( section.clientId ) void selectBlock( section.clientId, null );
											else void clearSelectedBlock();
											reveal( section.at() );
										} }>{ section.name }</button>
									</li>
								) ) }
							</ul>
						) }
					</li>
				) ) }
			</ul>
			{ more && <button type="button" className="studio-action" disabled={ loading } onClick={ loadMore }>{ __( 'Show more pages', 'spacepress-admin' ) }</button> }
		</nav>
	);
}
