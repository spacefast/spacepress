import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { privateApis as editorPrivateApis } from '@wordpress/editor';
import { useViewportMatch } from '@wordpress/compose';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { addFilter, removeFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import { lineSolid, pages as pagesIcon, plus } from '@wordpress/icons';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { ShareReview } from '../pages/share-review';
import { usePageSwitcher } from '../pages/use-page-switcher';
import { onSaveAll, snapshotOf, updateSession, useSession, type Page } from '../pages/workspace';
import { Back } from './back';
import { BlockTools } from './block-tools';
import { Boards } from './boards';
import { useCanvasFrame } from './canvas-frame';
import { StudioContext, type Canvas } from './context';
import { Header } from './header';
import { Inspector } from './inspector';
import { Notices } from './notices';
import { Outline } from './outline';
import type { PageCopy } from './page-frame';
import { Preview } from './preview';
import { Tool } from './ui';
import { DESKTOP, GAP, PHONE, TOP, useStage } from './use-stage';
import { useVersions } from './use-versions';
import './style.scss';

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs
const { interfaceStore } = unlock( editorPrivateApis );
type Sidebar = { getActiveComplementaryArea: ( scope: string ) => string | null | undefined };
type SidebarActions = { enableComplementaryArea: ( scope: string, area: string ) => void; disableComplementaryArea: ( scope: string ) => void };

/**
 * The pages of the site around Gutenberg's own editor. The editor keeps its place in the tree and stands
 * where the open page is, so its document, selection and undo history are Gutenberg's own.
 */
export function Studio( { postType, postId, isPreview, entityEditorPath, children }: {
	postType: string;
	postId: string;
	isPreview: boolean;
	entityEditorPath: ( postType: string, postId: string ) => string;
	children: ReactNode;
} ) {
	const registry = useRegistry();
	const narrow = useViewportMatch( 'medium', '<' );
	const { canvas: all } = useSession();
	const [ canvas, setCanvas ] = useState< Canvas | null >( null );
	const mounted = canvas?.postType === postType && canvas.postId === postId ? canvas : null;
	const body = mounted?.body ?? null;
	const switcher = usePageSwitcher( { postType, postId }, body, !! mounted?.layout, isPreview, entityEditorPath );
	const versions = useVersions( switcher.enabled );
	// A page that was never saved has nothing for a version to be compared with. Gutenberg creates it.
	const creating = useSelect( ( select ) => {
		const record = switcher.enabled && select( coreStore ).getEntityRecord( 'postType', postType, postId ) as { status?: string } | undefined;
		return !! record && record.status === 'auto-draft';
	}, [ switcher.enabled, postType, postId ] );
	const available = switcher.enabled && versions.supported && ! creating;
	const [ tools, setTools ] = useState< boolean | null >( null );
	// Its first save does not change the tools under someone's hands.
	useEffect( () => { if ( creating ) setTools( true ); }, [ creating ] );
	const on = available && ! ( tools ?? !! mounted?.deck );
	const { pages, key, capture } = switcher;
	const at = pages.findIndex( ( page ) => page.key === key );
	const index = Math.max( 0, at );
	// A React page gets its document when someone first opens it, a moment before the list knows it.
	const listed = at >= 0;
	const current = pages.find( ( page ) => page.key === key );

	const [ phone, setPhone ] = useState( narrow );
	const [ outline, setOutline ] = useState( false );
	const [ previewing, setPreviewing ] = useState< Page | null >( null );
	const [ sharing, setSharing ] = useState( false );
	const [ field, setField ] = useState< string | null >( null );
	const [ whole, setWhole ] = useState( false );
	const width = phone ? PHONE : DESKTOP;
	const stage = useStage( { count: Math.max( 1, pages.length ), width, all, outline: outline && ! previewing, narrow } );
	const frame = useCanvasFrame( body, key, !! mounted?.layout, on );
	const [ heights, setHeights ] = useState< Record< string, number > >( {} );
	const onHeight = useCallback( ( page: string, height: number ) => setHeights( ( now ) => now[ page ] === height ? now : { ...now, [ page ]: height } ), [] );
	const tallest = Math.max( ...( all ? pages : pages.filter( ( page ) => page.key === key ) ).map( ( page ) => heights[ page.key ] ?? 0 ), 0 );

	const homePath = useSelect( ( select ) => {
		const base = select( coreStore ).getEntityRecord( 'root', '__unstableBase', undefined as never ) as { home?: string } | undefined;
		return base?.home ? new URL( base.home ).pathname.replace( /\/*$/, '/' ) : undefined;
	}, [] );

	const { draft } = versions;
	const versionShown = draft && ! draft.outdated && ! draft.items.some( ( { stale } ) => stale ) ? draft.id : null;
	const copyOf = ( page: Page ): PageCopy => {
		const html = switcher.unsaved.has( page.key ) ? snapshotOf( page.key ) : undefined;
		return html ? { html } : versionShown ? { version: versionShown } : null;
	};

	// The inspector shows a list item's fields and the chosen picture, so neither opens a box on the page.
	useLayoutEffect( () => {
		if ( ! on ) return;
		addFilter( 'spacepress.blockPanel', 'spacepress/studio', () => ! narrow );
		addFilter( 'spacepress.pictureInPanel', 'spacepress/studio', () => true );
		return () => {
			removeFilter( 'spacepress.blockPanel', 'spacepress/studio' );
			removeFilter( 'spacepress.pictureInPanel', 'spacepress/studio' );
		};
	}, [ on, narrow ] );
	// A block's fields have one place, which is the last sidebar that asks. Gutenberg opens its own each
	// time an editor mounts, and gets it back when the studio closes.
	const sidebar = useSelect( ( select ) => ( select( interfaceStore ) as unknown as Sidebar ).getActiveComplementaryArea( 'core' ), [] );
	const closed = useRef< string | null >( null );
	useLayoutEffect( () => {
		if ( ! on || ! sidebar ) return;
		closed.current = sidebar;
		( registry.dispatch( interfaceStore ) as unknown as SidebarActions ).disableComplementaryArea( 'core' );
	}, [ on, sidebar, registry ] );
	useEffect( () => {
		if ( ! on ) return;
		return () => {
			if ( closed.current ) ( registry.dispatch( interfaceStore ) as unknown as SidebarActions ).enableComplementaryArea( 'core', closed.current );
			closed.current = null;
		};
	}, [ on, registry ] );
	const { enableComplementaryArea } = useDispatch( interfaceStore );
	/** Gutenberg's own tools, at the selected block or at the page's settings. */
	const openTools = ( area: 'edit-post/block' | 'edit-post/document' ) => {
		setPreviewing( null );
		setTools( true );
		if ( ! narrow ) setTimeout( () => void enableComplementaryArea( 'core', area ) );
	};
	const { reload, save } = versions;
	const showStudio = useCallback( () => {
		setTools( false );
		// A page can have been saved with Gutenberg's own button.
		void reload();
	}, [ reload ] );

	// Gutenberg saves for visitors with this shortcut. Here it keeps a version.
	useEffect( () => {
		if ( ! on ) return;
		const doc = body?.ownerDocument;
		const press = ( event: KeyboardEvent ) => {
			if ( event.key.toLowerCase() !== 's' || ! ( event.metaKey || event.ctrlKey ) || event.shiftKey || event.altKey ) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			void save();
		};
		window.addEventListener( 'keydown', press, true );
		doc?.defaultView?.addEventListener( 'keydown', press, true );
		return () => {
			window.removeEventListener( 'keydown', press, true );
			doc?.defaultView?.removeEventListener( 'keydown', press, true );
		};
	}, [ on, body, save ] );
	useEffect( () => on ? onSaveAll( save ) : undefined, [ on, save ] );

	// Lines keep their width on the screen at every zoom.
	const { zoom, stage: area, wheel, show } = stage;
	useEffect( () => {
		const root = body?.ownerDocument.documentElement;
		root?.style.setProperty( '--studio-line', 1.5 / zoom + 'px' );
	}, [ body, zoom ] );
	useEffect( () => {
		if ( ! on || ! area ) return;
		const outside = ( event: WheelEvent ) => wheel( event );
		const element = body?.ownerDocument.defaultView?.frameElement;
		const inside = ( event: WheelEvent ) => wheel( event, element );
		area.addEventListener( 'wheel', outside, { passive: false } );
		body?.ownerDocument.addEventListener( 'wheel', inside, { passive: false } );
		return () => {
			area.removeEventListener( 'wheel', outside );
			body?.ownerDocument.removeEventListener( 'wheel', inside );
		};
	}, [ on, area, body, wheel ] );

	// Undo, Back and links can open another page too. Bring it into view as the outline does.
	const shown = useRef( key );
	useLayoutEffect( () => {
		if ( shown.current === key || ! listed ) return;
		shown.current = key;
		if ( on ) show( index );
	}, [ key, index, listed, on, show ] );
	// The editor can be opened at a block, as from Edit beside it on the page.
	const revealed = useRef< string | null >( null );
	const live = on && frame.ready && frame.height !== undefined && ( listed || ! all );
	// Entering from the admin or browser history can leave the router's snapshot above the iframe.
	// As soon as this page accepts input, a click must land in the actual document.
	useLayoutEffect( () => {
		if ( ! live || ! ( 'activeViewTransition' in document ) ) return;
		const transition = document.activeViewTransition;
		if ( transition instanceof ViewTransition ) transition.skipTransition();
	}, [ live, key ] );
	useEffect( () => {
		if ( ! live || ! body || revealed.current ) return;
		revealed.current = key;
		const blocks = registry.select( blockStore );
		const id = blocks.getSelectedBlockClientId();
		const element = id && blocks.getBlockOrder().length > 1 ? body.querySelector( `[data-block="${ id }"]` ) : null;
		if ( element ) show( index, element.getBoundingClientRect().top );
	}, [ live, body, key, index, registry, show ] );
	const open = ( page: Page, at: number, place?: number ) => {
		show( at, place );
		if ( page.key === key ) return;
		shown.current = page.id === null ? shown.current : page.key;
		void switcher.open( page );
	};
	const setAll = ( next: boolean ) => {
		capture();
		stage.reset();
		updateSession( { canvas: next } );
	};
	const preview = ( page: Page | undefined ) => {
		if ( ! page ) return;
		capture();
		setPreviewing( page );
	};

	/** Drags the empty workspace. */
	const pan = ( event: React.PointerEvent< HTMLElement > ) => {
		if ( event.button !== 0 || event.pointerType === 'touch' || ! area || ( event.target !== event.currentTarget && event.target !== event.currentTarget.firstElementChild ) ) return;
		void registry.dispatch( blockStore ).clearSelectedBlock();
		const { clientX, clientY } = event;
		const { scrollLeft, scrollTop } = area;
		const move = ( next: PointerEvent ) => area.scrollTo( scrollLeft - next.clientX + clientX, scrollTop - next.clientY + clientY );
		const end = () => { area.removeAttribute( 'data-panning' ); window.removeEventListener( 'pointermove', move ); window.removeEventListener( 'pointerup', end ); };
		area.setAttribute( 'data-panning', '' );
		window.addEventListener( 'pointermove', move );
		window.addEventListener( 'pointerup', end );
	};

	const report = useCallback( ( next: Canvas ) => setCanvas( next ), [] );
	const links = useMemo( () => pages.flatMap( ( page ) => page.path === null ? [] : [ page.link ] ), [ pages ] );
	const host = useMemo( () => ( { on, available, body, links, report, showStudio, setField, whole, setWhole } ), [ on, available, body, links, report, showStudio, whole ] );
	const editing = live && stage.editable && ! previewing;
	return (
		<StudioContext.Provider value={ host }>
			<div className={ on ? 'studio' : 'studio-off' } data-narrow={ narrow || undefined } data-previewing={ previewing ? '' : undefined }
				style={ { '--top': TOP + 'px', '--w': width, '--gap': GAP, '--count': all ? Math.max( 1, pages.length ) : 1, '--tall': tallest, '--tail': stage.tail + 'px' } as CSSProperties }>
				{ on && <Header back={ <Back postType={ postType } /> } previewing={ !! previewing } setPreviewing={ ( next ) => next ? preview( current ) : setPreviewing( null ) }
					phone={ phone } setPhone={ setPhone } outline={ outline } setOutline={ setOutline } all={ all } setAll={ setAll } many={ pages.length > 1 } versions={ versions }
					liveUrl={ current && current.path !== null ? current.link : undefined } shareable={ versions.unsaved } share={ () => setSharing( true ) }
					openTools={ () => openTools( registry.select( blockStore ).getSelectedBlockClientId() ? 'edit-post/block' : 'edit-post/document' ) } /> }
				<div ref={ stage.setStage } className={ on ? 'studio-stage' : 'studio-off' } inert={ on && previewing ? 'true' : undefined } onPointerDown={ on ? pan : undefined }>
					<div className={ on ? 'studio-row-of-pages' : 'studio-off' }>
						{ on && <Boards switcher={ switcher } homePath={ homePath } stage={ stage } all={ all } width={ width } live={ live } editorHeight={ live ? frame.height : undefined } copyOf={ copyOf }
							onHeight={ onHeight } open={ open } preview={ preview } openTools={ () => openTools( 'edit-post/document' ) } /> }
						<div className={ on ? 'studio-editor' : 'studio-off' } data-live={ live || undefined } inert={ on && ! editing ? 'true' : undefined }
							style={ on ? { '--i': all ? index : 0, '--h': frame.height ?? 640 } as CSSProperties : undefined }>
							{ ( ! switcher.enabled || versions.ready ) && children }
						</div>
						{ editing && body && <BlockTools body={ body } index={ all ? index : 0 } height={ frame.height } /> }
					</div>
				</div>
				{ on && outline && ! previewing && <Outline switcher={ switcher } homePath={ homePath } body={ live ? body : null } height={ frame.height } open={ open } reveal={ ( at ) => {
					show( index, at );
					// On a phone the list covers what it just showed.
					if ( narrow ) setOutline( false );
				} } /> }
				{ editing && body && <Inspector body={ body } height={ frame.height } locked={ !! mounted?.locked } field={ field } narrow={ narrow } /> }
				{ on && previewing && <Preview key={ previewing.key } switcher={ switcher } start={ previewing } phone={ phone } copyOf={ copyOf } exit={ () => setPreviewing( null ) } /> }
				{ on && ! previewing && (
					<div role="group" aria-label={ __( 'Zoom', 'spacepress-admin' ) } className="studio-pill studio-zoom">
						<Tool icon={ lineSolid } label={ __( 'Zoom out', 'spacepress-admin' ) } onClick={ () => stage.step( -1 ) } />
						<button type="button" className="studio-text" aria-label={ __( 'Fit to the window', 'spacepress-admin' ) } onClick={ stage.fit }>{ Math.round( zoom * 100 ) }%</button>
						<Tool icon={ plus } label={ __( 'Zoom in', 'spacepress-admin' ) } onClick={ () => stage.step( 1 ) } />
						{ pages.length > 1 && <Tool icon={ pagesIcon } label={ all ? __( 'Edit one page', 'spacepress-admin' ) : __( 'Show all pages', 'spacepress-admin' ) } pressed={ all } onClick={ () => setAll( ! all ) } /> }
					</div>
				) }
				{ on && <Notices /> }
				{ sharing && <ShareReview close={ () => setSharing( false ) } /> }
			</div>
		</StudioContext.Provider>
	);
}
