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
		const drawn = blocks.length === 1 && blocks[ 0 ].name.startsWith( 'sp/' ) || !! body.querySelector( '.is-root-container > .sp-inline-block:only-child' );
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
	return (
		<nav ref={ region } className="studio-panel studio-outline" onKeyDown={ ( event ) => { if ( event.key === 'Escape' ) { event.stopPropagation(); close(); } } } aria-label={ __( 'Pages and sections', 'spacepress-admin' ) }>
			<ul>
				{ pages.map( ( page, index ) => (
					<li key={ page.path ?? page.key }>
						<button type="button" aria-current={ page.key === key ? 'page' : undefined } aria-busy={ opening === page.key } onClick={ () => open( page, index ) }>
							<Icon icon={ page.path !== null && page.path === homePath ? home : pageIcon } size={ 16 } />
							<span>{ page.title }</span>
							<FacesOn people={ people } page={ page.key } />
							{ unsaved.has( page.key ) && <UnsavedDot /> }
						</button>
						{ page.key === key && sections.length > 0 && (
							<ul>
								{ sections.map( ( section ) => (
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
			{ more && <button type="button" className="studio-action" disabled={ loading } onClick={ loadMore }>{ __( 'Show more pages', 'spacepress-admin' ) }</button> }
		</nav>
	);
}
