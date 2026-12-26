import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { privateApis as editorPrivateApis } from '@wordpress/editor';
import { useMediaQuery, useViewportMatch } from '@wordpress/compose';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { addFilter, removeFilter } from '@wordpress/hooks';
import { __, sprintf } from '@wordpress/i18n';
import { lineSolid, pages as pagesIcon, plus } from '@wordpress/icons';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { ShareReview } from '../pages/share-review';
import { slashed } from '../pages/use-pages';
import { usePageSwitcher } from '../pages/use-page-switcher';
import { onSaveAll, snapshotOf, updateSession, useSession, visits, type Page } from '../pages/workspace';
import { Back } from './back';
import { BlockTools } from './block-tools';
import { Boards } from './boards';
import { useCanvasFrame } from './canvas-frame';
import { ChatPages } from '../together/chat-pages';
import { NotesPanel } from '../together/notes-panel';
import { Pointers } from '../together/pointers';
import { useFollow } from '../together/use-follow';
import { NOTES, useNotes } from '../together/use-notes';
import { inkOn, usePeople } from '../together/use-people';
import { usePointer } from '../together/use-pointer';
import { store as spAdminStore } from '../../../store';
import { StudioContext, type Canvas, type Chosen, type Whole } from './context';
import { Header } from './header';
import { Inspector } from './inspector';
import { Notices } from './notices';
import { Outline } from './outline';
import type { PageCopy } from './page-frame';
import { placeAt, topOf, type Place } from './place';
import { Preview } from './preview';
import { PublishReview } from './publish-review';
import { useRecovery } from './recovery';
import { Tool } from './ui';
import { useClear } from './use-clear';
import { useEarly } from './use-early';
import { DESKTOP, GAP, PHONE, TOP, useStage } from './use-stage';
import { useVersions } from './use-versions';
import { useVisits } from './use-visits';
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
	const small = useViewportMatch( 'medium', '<' );
	const narrow = useMediaQuery( '(max-width: 1000px)' );
	const { canvas: all } = useSession();
	const [ canvas, setCanvas ] = useState< Canvas | null >( null );
	const mounted = canvas?.postType === postType && canvas.postId === postId ? canvas : null;
	const body = mounted?.body ?? null;
	const switcher = usePageSwitcher( { postType, postId }, body, !! mounted?.layout, isPreview, entityEditorPath );
	const news = useRef< () => void >( () => {} );
	const presence = usePeople( { on: switcher.enabled, postType, postId, onVersions: useCallback( () => news.current(), [] ) } );
	const { people } = presence;
	const versions = useVersions( switcher.enabled, { page: { postType, postId }, access: presence.access, others: people.length > 0 } );
	const { sync } = versions;
	news.current = () => void sync().catch( () => {} );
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

	// Screen size controls are hidden on phones. Always fit a phone there,
	// then restore the chosen device when the controls are available again.
	const [ devicePhone, setPhone ] = useState( false );
	const phone = small || devicePhone;
	const [ outline, setOutline ] = useState( false );
	const [ previewing, setPreviewing ] = useState< Page | null >( null );
	const [ sharing, setSharing ] = useState( false );
	const [ choosing, setChoosing ] = useState( false );
	const [ notesRoom, setNotesRoom ] = useState< HTMLElement | null >( null );
	const [ field, setField ] = useState< Chosen | null >( null );
	const [ whole, setWhole ] = useState< Whole >( null );
	/** A page alone has moved aside for the settings of a block. */
	const [ aside, setAside ] = useState( false );
	const width = phone ? PHONE : DESKTOP;
	const stage = useStage( { count: Math.max( 1, pages.length ), width, all, outline: outline && ! previewing, narrow, aside }, on && ! previewing, body );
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
		if ( ! on || ! sidebar || sidebar === NOTES ) return;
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
		if ( ! small ) setTimeout( () => void enableComplementaryArea( 'core', area ) );
	};
	const { reload, save } = versions;
	useRecovery( { ready: on && versions.ready, build: versions.build, draft: versions.draft, collect: versions.collect } );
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
	const { zoom, stage: area, show, land } = stage;
	useEffect( () => {
		const root = body?.ownerDocument.documentElement;
		root?.style.setProperty( '--studio-line', 1.5 / zoom + 'px' );
	}, [ body, zoom ] );

	// Undo, Back and links can open another page too. Bring it into view as the outline does.
	const shown = useRef( key );
	/** Where to arrive on a page that is on its way to the canvas. */
	const arrival = useRef< { key: string; place: Place } | null >( null );
	useLayoutEffect( () => {
		if ( shown.current === key || ! listed ) return;
		shown.current = key;
		if ( on ) show( index, arrival.current?.key === key || all ? undefined : visits.get( key )?.place.y, true );
	}, [ key, index, listed, on, show, all ] );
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
	const { remember, reselect } = useVisits( { on, live, page: key, body, stage } );
	const [ still, setStill ] = useState( false );
	const makeRoom = useCallback( () => {
		if ( all || narrow || aside ) return false;
		setAside( true );
		return true;
	}, [ all, narrow, aside ] );
	const { hush, revealField } = useClear( { on: live && stage.editable && ! previewing, stage: area, body, narrow, makeRoom } );
	const chosen = useSelect( ( select ) => !! select( blockStore ).getSelectedBlockClientId(), [] );
	// The page goes back to the middle once nothing is chosen, and not while someone chooses the next thing.
	useEffect( () => {
		if ( chosen || ! aside ) return;
		const timer = setTimeout( () => setAside( false ), 600 );
		return () => clearTimeout( timer );
	}, [ chosen, aside ] );

	// A page comes back at the part someone left, with what was selected there.
	const settled = useRef< string | null >( null );
	useLayoutEffect( () => {
		if ( ! live || ! body ) {
			settled.current = null;
			return;
		}
		if ( settled.current === key ) return;
		settled.current = key;
		const asked = arrival.current?.key === key ? arrival.current.place : undefined;
		arrival.current = null;
		const visit = visits.get( key );
		if ( asked ) {
			revealed.current ??= key;
			hush();
			land( index, topOf( body.ownerDocument, asked ) );
			return;
		}
		if ( ! visit || all ) return;
		hush();
		land( index, topOf( body.ownerDocument, visit.place ) );
		reselect( visit );
	}, [ live, body, key, index, all, still, land, reselect, hush ] );
	useEarly( { on: on && stage.editable && ! previewing, live, page: key, stage: area, body } );
	const editing = live && stage.editable && ! previewing;
	// Never infer a field from the rendered text. The selection, or the only block
	// on a page, identifies the component whose InspectorControls own these values.
	const component = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const ids = blocks.getBlockOrder();
		const id = blocks.getSelectedBlockClientId() ?? ( ids.length === 1 ? ids[ 0 ] : null );
		const name = id && blocks.getBlockName( id );
		const spec = name && window.spContentBlocks?.[ name ];
		return spec && Object.keys( spec.fields ).length ? id : null;
	}, [] );
	const [ dataBlock, setDataBlock ] = useState< string | null >( null );
	const me = useSelect( ( select ) => ( select( coreStore ).getCurrentUser() as { id?: number } | undefined )?.id, [] );
	const notes = useNotes( { on: on && ! previewing, postType, postId, body: live ? body : null } );
	const data = !! dataBlock && dataBlock === component && chosen && editing && ! notes.open;
	useEffect( () => { if ( ! data ) setDataBlock( null ); }, [ data ] );
	const setData = ( next: boolean ) => {
		if ( next === data ) return;
		// Switching between the canvas and Fields starts a new undo step on the same document.
		void registry.dispatch( blockStore ).__unstableMarkLastChangeAsPersistent();
		if ( next && component ) {
			setOutline( false );
			setWhole( null );
			if ( ! chosen ) void registry.dispatch( blockStore ).selectBlock( component, null );
			setDataBlock( component );
		} else {
			setDataBlock( null );
			revealField();
		}
	};
	const closeFields = () => {
		setData( false );
		document.querySelector< HTMLElement >( '[data-studio-fields]' )?.focus( { preventScroll: true } );
	};
	const comments = useSelect( ( select ) => !! select( spAdminStore ).getDashboardContext()?.page_comments, [] );
	const near = people.some( ( person ) => person.here );
	usePointer( { on: editing && near, page: key, body, stage: area } );
	const follow = useFollow( { people: on && ! previewing ? people : [], me, switcher, body: live ? body : null, live, stage, index } );
	const open = ( page: Page, at: number, place?: number ) => {
		remember();
		// One page alone opens where it was left. In the row, someone points at the place.
		show( at, place );
		if ( narrow ) setOutline( false );
		if ( page.key === key ) return;
		shown.current = page.id === null || ! all ? shown.current : page.key;
		void switcher.open( page );
	};
	const setAll = ( next: boolean ) => {
		capture();
		remember();
		const place = live && body && stage.editable ? placeAt( body.ownerDocument, stage.at() ) : visits.get( key )?.place;
		stage.reset();
		updateSession( { canvas: next } );
		// The row starts with all of it in view. One page starts where someone was.
		if ( ! next && place ) {
			arrival.current = { key, place };
			settled.current = null;
			setStill( ( now ) => ! now );
		}
	};
	const preview = ( page: Page | undefined ) => {
		if ( ! page ) return;
		capture();
		remember();
		start.current = page.key === key && live && body ? placeAt( body.ownerDocument, stage.at() ) : visits.get( page.key )?.place ?? null;
		setPreviewing( page );
	};
	const start = useRef< Place | null >( null );
	const inPreview = useRef< ( () => { page: Page; place: Place | null } ) | null >( null );
	/** Edits what the preview shows, at the same part of the page. */
	const editPreviewed = () => {
		const at = inPreview.current?.();
		setPreviewing( null );
		if ( ! at ) return;
		const { page, place } = at;
		if ( page.key === key ) {
			if ( place && body ) land( index, topOf( body.ownerDocument, place ) );
			hush();
			return;
		}
		if ( place ) arrival.current = { key: page.key, place };
		void switcher.open( page );
	};
	/** Shows a page of the version that is about to be published. */
	const look = ( link: string ) => {
		const path = new URL( link, window.location.origin ).pathname;
		preview( pages.find( ( page ) => page.path !== null && slashed( page.path ) === slashed( path ) ) ?? current );
	};

	/** Zooms at what is selected, so that it does not leave the window. */
	const zoomBy = ( by: 1 | -1 ) => {
		const id = registry.select( blockStore ).getSelectedBlockClientId();
		const element = live && body?.ownerDocument.defaultView?.frameElement;
		const selected = id && body?.querySelector( `[data-block="${ id }"]` );
		const block = selected && ( selected.querySelector( '[data-studio-chosen]' ) ?? selected ).getBoundingClientRect();
		const box = area?.getBoundingClientRect();
		if ( ! element || ! block || ! box ) return stage.step( by );
		const outer = element.getBoundingClientRect();
		const point = { x: outer.left - box.left + ( block.left + block.width / 2 ) * zoom, y: outer.top - box.top + ( block.top + Math.min( block.height, 80 ) / 2 ) * zoom };
		stage.step( by, point.x > 0 && point.x < box.width && point.y > 0 && point.y < box.height ? point : undefined );
	};
	const outlineRegion = useRef< HTMLElement >( null );
	const closeOutline = () => {
		setOutline( false );
		document.querySelector< HTMLElement >( '[data-studio-outline]' )?.focus();
	};
	// On a phone the list covers the page. A press beside it closes it, as it does a menu.
	useEffect( () => {
		if ( ! outline || ! narrow ) return;
		outlineRegion.current?.querySelector< HTMLElement >( '[aria-current]' )?.focus( { preventScroll: true } );
		const away = ( event: Event ) => {
			const target = event.target as Element;
			if ( ! outlineRegion.current?.contains( target ) && ! target.closest?.( '[data-studio-outline]' ) ) setOutline( false );
		};
		const doc = body?.ownerDocument;
		document.addEventListener( 'pointerdown', away, true );
		doc?.addEventListener( 'pointerdown', away, true );
		return () => {
			document.removeEventListener( 'pointerdown', away, true );
			doc?.removeEventListener( 'pointerdown', away, true );
		};
	}, [ outline, narrow, body ] );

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
	const host = useMemo( () => ( { on, available, body, data, links, report, showStudio, setField, whole, setWhole, notesRoom: on ? notesRoom : null } ), [ on, available, body, data, links, report, showStudio, whole, notesRoom ] );
	return (
		<StudioContext.Provider value={ host }>
			<div className={ on ? 'studio' : 'studio-off' } data-narrow={ narrow || undefined } data-fields={ data || undefined } data-previewing={ previewing ? '' : undefined }
				style={ { '--top': TOP + 'px', '--w': width, '--gap': GAP, '--count': all ? Math.max( 1, pages.length ) : 1, '--tall': tallest, '--tail': stage.tail + 'px' } as CSSProperties }>
				{ on && <Header data={ data } setData={ editing && component && ! notes.open ? setData : undefined } back={ <Back postType={ postType } /> } previewing={ !! previewing } setPreviewing={ ( next ) => { if ( next === !! previewing ) return; if ( next ) preview( current ); else editPreviewed(); } }
					phone={ phone } setPhone={ setPhone } outline={ outline } setOutline={ setOutline } all={ all } setAll={ setAll } many={ pages.length > 1 } narrow={ narrow } versions={ versions }
					liveUrl={ current && current.path !== null ? current.link : undefined } shareable={ versions.unsaved && ! versions.hold } share={ () => setSharing( true ) }
					people={ people } pages={ pages } follow={ follow } notes={ notes } chat={ () => setChoosing( true ) }
					openTools={ () => openTools( registry.select( blockStore ).getSelectedBlockClientId() ? 'edit-post/block' : 'edit-post/document' ) } /> }
				<div ref={ stage.setStage } className={ on ? 'studio-stage' : 'studio-off' } inert={ on && ( previewing || data ) ? 'true' : undefined } onPointerDown={ on ? pan : undefined }>
					<div className={ on ? 'studio-row-of-pages' : 'studio-off' }>
						{ on && <Boards switcher={ switcher } homePath={ homePath } stage={ stage } all={ all } width={ width } live={ live } editorHeight={ live ? frame.height : undefined } copyOf={ copyOf } people={ people }
							onHeight={ onHeight } open={ open } preview={ preview } openTools={ () => openTools( 'edit-post/document' ) } /> }
						<div className={ on ? 'studio-editor' : 'studio-off' } data-live={ live || undefined } inert={ on && ! editing ? 'true' : undefined }
							style={ on ? { '--i': all ? index : 0, '--h': frame.height ?? 640 } as CSSProperties : undefined }>
							{ ( ! switcher.enabled || versions.ready ) && children }
						</div>
						{ editing && body && ! narrow && ! field && <BlockTools body={ body } index={ all ? index : 0 } height={ frame.height } /> }
					</div>
				</div>
				{ on && outline && ! previewing && ! data && <Outline people={ people } switcher={ switcher } homePath={ homePath } body={ live ? body : null } height={ frame.height } region={ outlineRegion } close={ closeOutline } open={ open } reveal={ ( at ) => {
					show( index, at );
					// On a phone the list covers what it just showed.
					if ( narrow ) setOutline( false );
				} } /> }
				{ on && ! previewing && live && body && area && near && <Pointers page={ key } body={ body } stage={ area } me={ me } /> }
				{ on && ! previewing && <NotesPanel notes={ notes } room={ setNotesRoom } comments={ comments && current && current.path !== null ? current.link + '#spacefastPanel=comments' : null } /> }
				{ on && follow.following && <div className="studio-following" role="status" style={ { '--person': follow.following.color, '--person-ink': inkOn( follow.following.color ) } as CSSProperties }><button type="button" onClick={ () => follow.follow( null ) }>{ sprintf( /* translators: %s: name. */ __( 'Following %s. Stop', 'spacepress-admin' ), follow.following.name ) }</button></div> }
				{ editing && body && ! notes.open && <Inspector closeFields={ closeFields } index={ all ? index : 0 } body={ body } height={ frame.height } locked={ !! mounted?.locked } field={ field } narrow={ narrow } /> }
				{ on && previewing && <Preview key={ previewing.key } switcher={ switcher } start={ previewing } from={ start.current } shown={ inPreview } phone={ phone } copyOf={ copyOf } exit={ () => setPreviewing( null ) } /> }
				{ on && ! previewing && ! data && (
					<div role="group" aria-label={ __( 'Zoom', 'spacepress-admin' ) } className="studio-pill studio-zoom">
						<Tool icon={ lineSolid } label={ __( 'Zoom out', 'spacepress-admin' ) } onClick={ () => zoomBy( -1 ) } />
						<button type="button" className="studio-text" aria-label={ __( 'Fit to the window', 'spacepress-admin' ) } onClick={ stage.fit }>{ Math.round( zoom * 100 ) }%</button>
						<Tool icon={ plus } label={ __( 'Zoom in', 'spacepress-admin' ) } onClick={ () => zoomBy( 1 ) } />
						{
							/* On phones the Space menu already switches pages. Keep the centre of the page clear for taps. */
							( ! small || all ) && pages.length > 1 && <Tool icon={ pagesIcon } label={ all ? __( 'Edit one page', 'spacepress-admin' ) : __( 'Show all pages', 'spacepress-admin' ) } pressed={ all } onClick={ () => setAll( ! all ) } />
						}
					</div>
				) }
				{ on && <Notices versions={ versions } /> }
				{ on && versions.reviewing !== null && <PublishReview key={ versions.reviewing.id } id={ versions.reviewing.id } versions={ versions } close={ versions.closeReview } look={ look } /> }
				{ choosing && <ChatPages versions={ versions } close={ () => setChoosing( false ) } /> }
				{ sharing && <ShareReview close={ () => setSharing( false ) } /> }
			</div>
		</StudioContext.Provider>
	);
}
