import { Button } from '@spacepress-admin/design-system';
import { useMemo, useState, type RefObject } from 'react';
import { Icon } from '@wordpress/components';
import { store as blockStore } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { home, page as pageIcon } from '@wordpress/icons';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Page } from '../pages/workspace';
import { FacesOn } from '../together/people';
import type { Person } from '../together/use-people';
import { useStudio } from './context';
import { blockSections, drawnSections, type Named } from './names';
import { UnsavedDot } from './page-frame';

type Section = Named & { at: () => number };

const topOf = ( element: Element | null | undefined ) => element?.getBoundingClientRect().top ?? 0;

function useSections( body: HTMLElement | null, height: number | undefined ): Section[] {
	const blocks = useSelect( ( select ) => select( blockStore ).getBlocks(), [] );
	return useMemo( () => {
		if ( ! body ) return [];
		const part = ( selector: string, name: string ): Section[] => {
			const element = body.querySelector( `[data-sp-layout] ${ selector }` );
			return element ? [ { key: selector, name, at: () => topOf( element ) } ] : [];
		};
		const blockAt = ( id: string ) => body.querySelector( `[data-block="${ id }"]` );
		const drawn = blocks.length === 1 && blocks[ 0 ].name.startsWith( 'sp/' ) || !! body.querySelector( '.is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child' );
		return [
			...part( 'header[data-sp-part], [data-sp-part] header', __( 'Header', 'spacepress-admin' ) ),
			...( drawn && blocks.length === 1 && ! blocks[ 0 ].innerBlocks.length ? drawnSections( body.querySelector( '.sp-inline-preview, .sp-react-island-canvas' ) ) : blocks.flatMap( ( block ) => blockSections( block, blockAt ) ) )
				.map( ( section ): Section => ( { ...section, at: () => topOf( section.element ?? ( section.clientId ? blockAt( section.clientId ) : null ) ) } ) ),
			...part( 'footer[data-sp-part], [data-sp-part] footer', __( 'Footer', 'spacepress-admin' ) ),
		];
		// The height changes when the page is drawn again.
	}, [ body, blocks, height ] );
}

/** The pages, and the sections of the open one. */
export function Outline( { people, switcher, homePath, body, height, open, reveal, close, region }: {
	people: Person[];
	switcher: PageSwitcher;
	homePath?: string;
	body: HTMLElement | null;
	height?: number;
	open: ( page: Page, index: number ) => void;
	reveal: ( at: number ) => void;
	close: () => void;
	region: RefObject< HTMLElement >;
} ) {
	const { pages, key, unsaved, opening, more, loading, loadMore } = switcher;
	const { selectBlock, clearSelectedBlock } = useDispatch( blockStore );
	// The section that has the selected block, or is it.
	const selected = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		return id ? [ id, ...blocks.getBlockParents( id ) ].join( ' ' ) : '';
	}, [] ).split( ' ' );
	/** A part of a React page, which is no block of its own. */
	const [ last, setLast ] = useState( '' );
	const sections = useSections( body, height );
	const { setWhole } = useStudio();
	// Filter the outline only. Changing the board list would move the page under the editor.
	const [ query, setQuery ] = useState( '' );
	const needle = query.trim().toLocaleLowerCase();
	const matches = ( text: string ) => text.toLocaleLowerCase().includes( needle );
	const pageMatches = ( page: Page ) => matches( page.title ) || matches( page.path ?? '' );
	const matchingSections = sections.filter( ( section ) => matches( section.name ) );
	const shown = pages.map( ( page, index ) => ( { page, index } ) ).filter( ( { page } ) =>
		pageMatches( page ) || ( page.key === key && matchingSections.length > 0 ) );
	return (
		<nav ref={ region } className="studio-panel studio-outline" onKeyDown={ ( event ) => { if ( event.key === 'Escape' ) { event.stopPropagation(); close(); } } } aria-label={ __( 'Pages and sections', 'spacepress-admin' ) }>
			{ ( pages.length + sections.length > 6 || query || more ) && <div className="studio-find">
				<input type="search" aria-label={ __( 'Find pages and sections', 'spacepress-admin' ) } placeholder={ __( 'Find a page or section', 'spacepress-admin' ) }
					value={ query } onChange={ ( event ) => setQuery( event.target.value ) } />
			</div> }
			{ ! shown.length && ! loading && needle && <p role="status">{ __( 'No matches in these pages.', 'spacepress-admin' ) }</p> }
			<ul>
				{ shown.map( ( { page, index } ) => (
					<li key={ page.path ?? page.key }>
						<button type="button" aria-current={ page.key === key ? 'page' : undefined } aria-busy={ opening === page.key } onClick={ () => open( page, index ) }>
							<Icon icon={ page.path !== null && page.path === homePath ? home : pageIcon } size={ 16 } />
							<span>{ page.title }{ page.path && page.path !== '/' && <small aria-hidden="true">{ page.path }</small> }</span>
							<FacesOn people={ people } page={ page.key } />
							{ unsaved.has( page.key ) && <UnsavedDot /> }
						</button>
						{ page.key === key && sections.length > 0 && (
							<ul>
								{ ( pageMatches( page ) ? sections : matchingSections ).map( ( section ) => (
									<li key={ section.key }>
										<button type="button" aria-current={ ( section.clientId ? selected.includes( section.clientId ) : section.key === last ) ? 'true' : undefined } onClick={ () => {
											setWhole( 'all' );
											setLast( section.key );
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
			{ more && <Button variant="tint" type="button" className="studio-action" disabled={ loading } onClick={ loadMore }>{ __( 'Show more pages', 'spacepress-admin' ) }</Button> }
		</nav>
	);
}
