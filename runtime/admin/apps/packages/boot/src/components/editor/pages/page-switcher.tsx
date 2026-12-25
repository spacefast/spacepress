import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, Dropdown, MenuGroup, MenuItem, NavigableMenu, SearchControl } from '@wordpress/components';
import { PluginPreviewMenuItem } from '@wordpress/editor';
import apiFetch from '@wordpress/api-fetch';
import { useViewportMatch } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';
import { useNavigate } from '@wordpress/route';
import { chevronDown, pages as pagesIcon, seen, share } from '@wordpress/icons';
import { IconButton } from '@wordpress/ui';
import type { PageSwitcher } from './use-page-switcher';
import { ShareReview } from './share-review';
import { updateSession, useSession, type Page } from './workspace';

const SEARCHABLE = 8;

export function UnsavedDot() {
	return <span className="spacepress-unsaved-dot" role="img" aria-label={ __( 'Unsaved changes', 'spacepress-admin' ) } />;
}

export function pageAddress( { path, status }: Page ) {
	if ( path !== null ) return path;
	return status === 'future' ? __( 'Scheduled', 'spacepress-admin' ) : __( 'Draft', 'spacepress-admin' );
}

type OpenReview = { id: number; title: string; author: string; pages: number };

/** Changes that someone shared and nobody has published or closed. Read each time the menu opens. */
function OpenReviews( { close }: { close: () => void } ) {
	const navigate = useNavigate();
	const [ reviews, setReviews ] = useState< OpenReview[] >( [] );
	useEffect( () => {
		const controller = new AbortController();
		apiFetch< OpenReview[] >( { path: '/spacepress-admin/v1/reviews', signal: controller.signal } ).then(
			( found ) => { if ( Array.isArray( found ) ) setReviews( found ); },
			// A Space can run a runtime without reviews.
			() => {}
		);
		return () => controller.abort();
	}, [] );
	if ( ! reviews.length ) return null;
	return (
		<MenuGroup label={ __( 'Shared for review', 'spacepress-admin' ) }>
			{ reviews.map( ( { id, title, author } ) => (
				<MenuItem key={ id } info={ author } onClick={ () => { close(); void navigate( { to: '/reviews/' + id } ); } }>{ title }</MenuItem>
			) ) }
		</MenuGroup>
	);
}

function PageList( { switcher, close, children }: { switcher: PageSwitcher; close: () => void; children?: ReactNode } ) {
	const { pages, key, unsaved, open, more, loading, loadMore, search } = switcher;
	const [ query, setQuery ] = useState( '' );
	const [ searchable ] = useState( more || pages.length > SEARCHABLE );
	const latest = useRef( search );
	latest.current = search;
	useEffect( () => () => latest.current( '' ), [] );
	const wanted = query.trim().toLowerCase();
	const found = pages.filter( ( page ) => `${ page.title } ${ page.path ?? '' }`.toLowerCase().includes( wanted ) );
	return (
		<>
			{ searchable && (
				<SearchControl __nextHasNoMarginBottom label={ __( 'Search pages', 'spacepress-admin' ) } value={ query }
					onChange={ ( next ) => { setQuery( next ); search( next.trim() ); } } />
			) }
			<NavigableMenu role="menu" aria-label={ __( 'Pages', 'spacepress-admin' ) } className="components-dropdown-menu__menu spacepress-page-switcher__list">
				{ children }
				<MenuGroup>
					{ found.map( ( page ) => (
						<MenuItem key={ page.key } role="menuitemradio" isSelected={ page.key === key }
							info={ pageAddress( page ) } suffix={ unsaved.has( page.key ) && <UnsavedDot /> }
							onClick={ () => { close(); void open( page ); } }>
							{ page.title }
						</MenuItem>
					) ) }
				</MenuGroup>
				<OpenReviews close={ close } />
			</NavigableMenu>
			{ more && <Button variant="tertiary" isBusy={ loading } onClick={ loadMore }>{ __( 'Show more pages', 'spacepress-admin' ) }</Button> }
			{ found.length === 0 && ! loading && <p role="status">{ __( 'No matching pages.', 'spacepress-admin' ) }</p> }
		</>
	);
}

/** Pages one by one, or together on a canvas. */
export function PageSwitcherControls( { switcher, preview }: { switcher: PageSwitcher; preview: () => void } ) {
	const { canvas } = useSession();
	const { pages, unsaved, key, opening } = switcher;
	const [ sharing, setSharing ] = useState( false );
	// The bar has room for one page button on a phone. The other one moves into its menu.
	const small = useViewportMatch( 'mobile', '<' );
	const canvasLabel = canvas ? __( 'Edit one page', 'spacepress-admin' ) : __( 'Show all pages', 'spacepress-admin' );
	const toggleCanvas = () => updateSession( { canvas: ! canvas, zoom: null } );
	const elsewhere = pages.some( ( page ) => page.key !== key && unsaved.has( page.key ) );
	return (
		<>
			{ pages.length > 1 && (
				<>
					<Dropdown contentClassName="spacepress-page-switcher" popoverProps={ { placement: 'bottom-start' } }
						renderToggle={ ( { isOpen, onToggle } ) => (
							<Button size="compact" onClick={ onToggle } { ...( small ? { icon: pagesIcon, label: __( 'Pages', 'spacepress-admin' ) } : { icon: chevronDown, iconPosition: 'right' } ) }
								aria-haspopup="true" aria-expanded={ isOpen } isBusy={ opening !== null }>
								{ ! small && __( 'Pages', 'spacepress-admin' ) }
								{ elsewhere && <UnsavedDot /> }
							</Button>
						) }
						renderContent={ ( { onClose } ) => (
							<PageList switcher={ switcher } close={ onClose }>
								{ small && <MenuGroup><MenuItem onClick={ () => { onClose(); toggleCanvas(); } }>{ canvasLabel }</MenuItem></MenuGroup> }
							</PageList>
						) } />
					{ ! small && <IconButton variant="minimal" tone="neutral" icon={ pagesIcon } aria-pressed={ canvas }
						label={ canvasLabel } onClick={ toggleCanvas } /> }
				</>
			) }
			<PluginPreviewMenuItem icon={ seen } onClick={ preview }>{ __( 'Preview changes', 'spacepress-admin' ) }</PluginPreviewMenuItem>
			<PluginPreviewMenuItem icon={ share } disabled={ unsaved.size === 0 } onClick={ () => setSharing( true ) }>{ __( 'Share for review', 'spacepress-admin' ) }</PluginPreviewMenuItem>
			{ sharing && <ShareReview close={ () => setSharing( false ) } /> }
		</>
	);
}
