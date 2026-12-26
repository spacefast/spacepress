import { Button } from '@spacepress-admin/design-system';
import { useEffect, useRef, type ReactNode } from 'react';
import { Dropdown, Icon, MenuGroup, MenuItem, NavigableMenu, Popover } from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useSelect } from '@wordpress/data';
import { decodeEntities } from '@wordpress/html-entities';
import { __, sprintf } from '@wordpress/i18n';
import { arrowUp, chevronDown, drawerLeft, external, mobile, pages as pagesIcon, redo as redoIcon, seen, settings, share, undo as undoIcon } from '@wordpress/icons';
import { useDataWorkspace } from './data';
import { useNavigate } from '@wordpress/route';
import { OpenReviews } from '../pages/open-reviews';
import { coedited } from '../together/rooms';
import { NotesButton } from '../together/notes-panel';
import { PeopleMenu } from '../together/people';
import type { useFollow } from '../together/use-follow';
import type { Notes } from '../together/use-notes';
import type { Person } from '../together/use-people';
import type { Page } from '../pages/workspace';
import type { VersionState } from './use-versions';
import { Pill, Segments, Tool, monitor } from './ui';

const MENU = { placement: 'bottom-start', offset: 6, className: 'studio-menu' } as const;

function Menu( { label, children }: { label: string; children: ReactNode } ) {
	return <NavigableMenu role="menu" aria-label={ label }>{ children }</NavigableMenu>;
}

const labelOf = ( number: number ) => sprintf( /* translators: %d: version number. */ __( 'Version %d', 'spacepress-admin' ), number );

/** What a version is to other editors, and to visitors. Where people edit together, nothing typed is private to one. */
function sharedState( { draft, live, unsaved, versions: rows, hold, open }: VersionState ) {
	if ( hold === 'access' ) return { state: 'held', label: __( 'No access', 'spacepress-admin' ), info: __( 'You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.', 'spacepress-admin' ) };
	if ( hold === 'reconnecting' ) return { state: 'held', label: __( 'Reconnecting', 'spacepress-admin' ), info: __( 'Your changes are still here. They can be saved once the others have them.', 'spacepress-admin' ) };
	if ( hold === 'locked' ) return { state: 'held', label: __( 'Saving paused', 'spacepress-admin' ), info: __( 'This page cannot be saved now. Your changes are still here.', 'spacepress-admin' ) };
	if ( hold ) return { state: 'held', label: __( 'Syncing…', 'spacepress-admin' ), info: __( 'Getting the latest changes. Yours are still here.', 'spacepress-admin' ) };
	const by = draft && rows.find( ( { id } ) => id === draft.id );
	if ( unsaved ) return { state: 'unsaved', label: __( 'Unsaved', 'spacepress-admin' ), info: [
		draft && ( by ? sprintf( /* translators: 1: version number, 2: name. */ __( 'Changed since Version %1$d, saved by %2$s.', 'spacepress-admin' ), draft.number, by.author ) : sprintf( /* translators: %d: version number. */ __( 'Changed since Version %d.', 'spacepress-admin' ), draft.number ) ),
		open.some( coedited ) ? __( 'Editors can see these changes. Visitors see the published pages.', 'spacepress-admin' ) : __( 'Only you see these changes until you save a version.', 'spacepress-admin' ),
	].filter( Boolean ).join( ' ' ) };
	if ( draft ) return { state: 'saved', label: sprintf( /* translators: %d: version number. */ __( 'Unpublished · Version %d', 'spacepress-admin' ), draft.number ), info: [ by && sprintf( /* translators: 1: name, 2: time. */ __( 'Saved by %1$s, %2$s.', 'spacepress-admin' ), by.author, when( by.createdAt ) ), __( 'Editors can see it. Visitors see the published pages.', 'spacepress-admin' ) ].filter( Boolean ).join( ' ' ) };
	return { state: 'live', label: __( 'Published', 'spacepress-admin' ), info: live ? sprintf( /* translators: %d: version number. */ __( 'Version %d is what visitors see.', 'spacepress-admin' ), live ) : __( 'This is what visitors see.', 'spacepress-admin' ) };
}
const when = ( at: string ) => new Date( at ).toLocaleString( undefined, { dateStyle: 'medium', timeStyle: 'short' } );

/** The pages of a version, short enough for one row of the menu. */
function pagesIn( titles: string[] = [] ) {
	const more = titles.length - 2;
	// translators: 1: page titles, 2: how many more pages.
	return more > 1 ? sprintf( __( '%1$s and %2$d more', 'spacepress-admin' ), titles.slice( 0, 2 ).join( ', ' ), more ) : titles.join( ', ' );
}

function VersionPill( { versions, liveUrl, narrow, chat, children }: { versions: VersionState; liveUrl?: string; narrow: boolean; chat: () => void; children?: ReactNode } ) {
	const navigate = useNavigate();
	const { draft, live, unsaved, versions: rows } = versions;
	const number = draft?.number ?? live;
	const mine = !! draft && rows.find( ( { id } ) => id === draft.id )?.mine;
	const kind = unsaved ? 'unsaved' : draft ? 'saved' : 'live';
	const alone = {
		unsaved: __( 'Unsaved', 'spacepress-admin' ),
		saved: __( 'Unpublished', 'spacepress-admin' ),
		live: __( 'Live', 'spacepress-admin' ),
	}[ kind ];
	const about = {
		unsaved: draft ? sprintf( /* translators: %d: version number. */ __( 'Changed since Version %d. Visitors see the live pages.', 'spacepress-admin' ), draft.number ) : __( 'Only you see these changes.', 'spacepress-admin' ),
		saved: sprintf( /* translators: %d: version number. */ __( 'Version %d has been saved. Visitors see the live pages.', 'spacepress-admin' ), number ?? 0 ),
		live: number ? sprintf( /* translators: %d: version number. */ __( 'Version %d is what visitors see.', 'spacepress-admin' ), number ) : __( 'This is what visitors see.', 'spacepress-admin' ),
	}[ kind ];
	const { state, label, info } = versions.shared || versions.hold === 'access' ? sharedState( versions ) : { state: kind, label: alone, info: about };
	const viewLive = () => window.open( liveUrl, '_blank', 'noopener' );
	return (
		<Pill label={ __( 'Version', 'spacepress-admin' ) } className="studio-version">
			<Dropdown popoverProps={ { ...MENU, placement: 'bottom-end' } }
				renderToggle={ ( { isOpen, onToggle } ) => (
					<Button variant="ghost" type="button" className="studio-text" onClick={ onToggle } aria-haspopup="true" aria-expanded={ isOpen } aria-label={ `${ label }. ${ info }` }>
						<i className="studio-status" data-state={ state } /><span>{ narrow && state === 'saved' ? labelOf( number ?? 0 ) : label }</span><Icon icon={ chevronDown } size={ 16 } />
					</Button>
				) }
				renderContent={ ( { onClose } ) => (
					<Menu label={ __( 'Page versions', 'spacepress-admin' ) }>
						<MenuGroup label={ info }>
							{ rows.map( ( row ) => (
								<MenuItem key={ row.id } info={ [ row.number === live ? __( 'Live', 'spacepress-admin' ) : row.state === 'published' ? __( 'Published earlier', 'spacepress-admin' ) : __( 'Not published', 'spacepress-admin' ), row.author, when( row.createdAt ), versions.shared && pagesIn( row.pages ) ].filter( Boolean ).join( ', ' ) }
									onClick={ () => { onClose(); void navigate( { to: '/reviews/' + row.id } ); } }>{ labelOf( row.number ) }</MenuItem>
							) ) }
							{ mine && <MenuItem onClick={ () => { onClose(); chat(); } }>{ __( 'Choose pages for a chat', 'spacepress-admin' ) }</MenuItem> }
							{ narrow && liveUrl && <MenuItem icon={ external } iconPosition="left" onClick={ () => { onClose(); viewLive(); } }>{ __( 'View live page', 'spacepress-admin' ) }</MenuItem> }
							{ ! rows.length && <p className="studio-hint">{ __( 'Save a version to keep changes to several pages without showing them to visitors.', 'spacepress-admin' ) }</p> }
						</MenuGroup>
					</Menu>
				) } />
			{ children }
			{ liveUrl && ! narrow && <Tool icon={ seen } label={ __( 'View live page', 'spacepress-admin' ) } onClick={ viewLive } /> }
		</Pill>
	);
}

function SavePill( { versions, homeUrl }: { versions: VersionState; homeUrl?: string } ) {
	const { undo, redo } = useDispatch( coreStore );
	const { hasUndo, hasRedo } = useSelect( ( select ) => ( { hasUndo: select( coreStore ).hasUndo(), hasRedo: select( coreStore ).hasRedo() } ), [] );
	const { unsaved, busy, draft, announced, save, review, dismiss } = versions;
	const held = !! versions.hold;
	const pill = useRef< HTMLDivElement >( null );
	const open = useRef< HTMLButtonElement >( null );
	useEffect( () => { if ( announced ) open.current?.focus( { preventScroll: true } ); }, [ announced ] );
	const label = busy === 'save' ? __( 'Saving', 'spacepress-admin' ) : busy === 'publish' ? __( 'Publishing', 'spacepress-admin' )
		: unsaved ? __( 'Save Version', 'spacepress-admin' ) : draft ? __( 'Review & publish', 'spacepress-admin' )
			: announced ? __( 'Live', 'spacepress-admin' ) : __( 'Save Version', 'spacepress-admin' );
	const openLive = () => homeUrl && window.open( homeUrl, '_blank', 'noopener' );
	return (
		<div ref={ pill } className="studio-save">
			<Pill label={ __( 'Changes', 'spacepress-admin' ) }>
				<Tool icon={ undoIcon } label={ __( 'Undo', 'spacepress-admin' ) } disabled={ ! hasUndo } onClick={ () => void undo() } />
				<Tool icon={ redoIcon } label={ __( 'Redo', 'spacepress-admin' ) } disabled={ ! hasRedo } onClick={ () => void redo() } />
				<span className="studio-rule" />
				<div className="studio-split" data-state={ held && ! busy ? undefined : busy || unsaved || draft ? 'on' : announced ? 'live' : undefined }>
					<Button variant={ unsaved || draft ? 'default' : 'tint' } type="button" aria-busy={ !! busy } disabled={ !! busy || ( held && ( unsaved || !! draft ) ) || ( ! unsaved && ! draft && ! announced ) }
						// A second click of a double-click must not go on to the next step.
						onClick={ ( event ) => { if ( event.detail < 2 ) { if ( unsaved ) void save(); else if ( draft ) void review(); else openLive(); } } }>{ label }</Button>
					<Dropdown popoverProps={ { ...MENU, placement: 'bottom-end' } }
						renderToggle={ ( { isOpen, onToggle } ) => (
							<Button variant="ghost" type="button" aria-label={ __( 'More ways to save', 'spacepress-admin' ) } aria-haspopup="true" aria-expanded={ isOpen } disabled={ !! busy } onClick={ onToggle }><Icon icon={ chevronDown } size={ 16 } /></Button>
						) }
						renderContent={ ( { onClose } ) => (
							<Menu label={ __( 'More ways to save', 'spacepress-admin' ) }>
								<MenuItem icon={ arrowUp } iconPosition="left" disabled={ held || ( ! unsaved && ! draft ) } onClick={ () => { onClose(); void review(); } }>{ unsaved ? __( 'Save and review to publish', 'spacepress-admin' ) : __( 'Review & publish', 'spacepress-admin' ) }</MenuItem>
								<MenuItem icon={ external } iconPosition="left" disabled={ ! homeUrl } onClick={ () => { onClose(); openLive(); } }>{ __( 'Open Live Space', 'spacepress-admin' ) }</MenuItem>
							</Menu>
						) } />
				</div>
			</Pill>
			{ announced && (
				<Popover anchor={ pill.current } placement="bottom-end" offset={ 6 } className="studio-live" onClose={ dismiss } focusOnMount={ false }>
					<div role="status">
						<strong>{ sprintf( /* translators: %d: version number. */ __( 'Version %d is live', 'spacepress-admin' ), announced.number ) }</strong>
						<p>{ announced.hidden.length ? sprintf( /* translators: %s: page titles. */ __( 'Visitors cannot open these, because they are not public: %s', 'spacepress-admin' ), announced.hidden.join( ', ' ) ) : __( 'This is what visitors see.', 'spacepress-admin' ) }</p>
					</div>
					<Button variant="ghost" ref={ open } type="button" className="studio-action" onClick={ openLive }>{ __( 'Open', 'spacepress-admin' ) }</Button>
				</Popover>
			) }
		</div>
	);
}

export function Header( { data, setData, back, previewing, setPreviewing, phone, setPhone, outline, setOutline, all, setAll, many, narrow, versions, liveUrl, shareable, share: openShare, openTools, people, pages, follow, notes, chat }: {
	data: boolean;
	setData?: ( next: boolean ) => void;
	back: ReactNode;
	previewing: boolean;
	setPreviewing: ( on: boolean ) => void;
	phone: boolean;
	setPhone: ( on: boolean ) => void;
	outline: boolean;
	setOutline: ( on: boolean ) => void;
	all: boolean;
	setAll: ( on: boolean ) => void;
	/** Whether the site has more than one page. */
	many: boolean;
	narrow: boolean;
	versions: VersionState;
	liveUrl?: string;
	shareable: boolean;
	share: () => void;
	openTools: () => void;
	people: Person[];
	pages: Page[];
	follow: ReturnType< typeof useFollow >;
	notes: Notes;
	chat: () => void;
} ) {
	const site = useSelect( ( select ) => select( coreStore ).getEntityRecord( 'root', '__unstableBase', undefined as never ) as { name?: string; home?: string } | undefined, [] );
	const { items, open, dialog } = useDataWorkspace( ! previewing && ! data && ! all );
	const name = decodeEntities( site?.name ?? '' ) || __( 'Pages', 'spacepress-admin' );
	return (
		<header className="studio-header" role="region" aria-label={ __( 'Space Canvas', 'spacepress-admin' ) }>
			<Pill label={ __( 'Space', 'spacepress-admin' ) } className="studio-space">
				{ back }
				<Dropdown popoverProps={ MENU }
					renderToggle={ ( { isOpen, onToggle } ) => (
						<Button variant="ghost" type="button" className="studio-text" onClick={ onToggle } aria-haspopup="true" aria-expanded={ isOpen } aria-label={ name }><span>{ name }</span><Icon icon={ chevronDown } size={ 16 } /></Button>
					) }
					renderContent={ ( { onClose } ) => {
						const then = ( run: () => void ) => () => { onClose(); run(); };
						return (
							<Menu label={ name }>
								<MenuGroup label={ __( 'Space Canvas', 'spacepress-admin' ) }>
									{ many && <MenuItem icon={ pagesIcon } iconPosition="left" onClick={ then( () => setAll( ! all ) ) }>{ all ? __( 'Edit one page', 'spacepress-admin' ) : __( 'Show all pages', 'spacepress-admin' ) }</MenuItem> }
									<MenuItem icon={ share } iconPosition="left" disabled={ ! shareable } onClick={ then( openShare ) }>{ __( 'Share for review', 'spacepress-admin' ) }</MenuItem>
									<MenuItem icon={ settings } iconPosition="left" onClick={ then( openTools ) }>{ __( 'Editing tools', 'spacepress-admin' ) }</MenuItem>
								</MenuGroup>
								{ items.length > 0 && <MenuGroup label={ __( 'Data', 'spacepress-admin' ) }>
									{ items.map( ( item ) => <MenuItem key={ item.id } onClick={ then( () => open( item ) ) }>{ item.label }</MenuItem> ) }
								</MenuGroup> }
								<OpenReviews close={ onClose } />
							</Menu>
						);
					} } />
				<Tool icon={ drawerLeft } label={ __( 'Pages and sections', 'spacepress-admin' ) } pressed={ outline } data-studio-outline disabled={ previewing || data } onClick={ () => setOutline( ! outline ) } />
				{ setData && <Button variant="ghost" type="button" className="studio-text" data-studio-fields aria-expanded={ data } onClick={ () => setData( ! data ) }>{ __( 'Fields', 'spacepress-admin' ) }</Button> }
			</Pill>
			<div className="studio-modes">
				<Pill label={ __( 'Mode', 'spacepress-admin' ) }>
					<Segments label={ __( 'Mode', 'spacepress-admin' ) } value={ previewing ? 'preview' : 'edit' } onChange={ ( mode ) => {
						setData?.( false );
						setPreviewing( mode === 'preview' );
					} }
						options={ [ { value: 'edit', label: __( 'Edit', 'spacepress-admin' ), content: __( 'Edit', 'spacepress-admin' ) }, { value: 'preview', label: __( 'Preview', 'spacepress-admin' ), content: __( 'Preview', 'spacepress-admin' ) } ] } />
				</Pill>
				<Pill label={ __( 'Screen size', 'spacepress-admin' ) } className="studio-sizes">
					<Tool icon={ monitor } label={ __( 'Desktop', 'spacepress-admin' ) } pressed={ ! phone } onClick={ () => setPhone( false ) } />
					<Tool icon={ mobile } label={ __( 'Phone', 'spacepress-admin' ) } pressed={ phone } onClick={ () => setPhone( true ) } />
				</Pill>
			</div>
			<span className="studio-space-between" />
			{ versions.supported && <VersionPill versions={ versions } liveUrl={ liveUrl } narrow={ narrow } chat={ chat }>
				<PeopleMenu people={ people } pages={ pages } following={ follow.following?.user ?? null } go={ follow.go } follow={ follow.follow } />
				{ ! previewing && ! data && <NotesButton notes={ notes } /> }
			</VersionPill> }
			{ dialog }
			<SavePill versions={ versions } homeUrl={ site?.home } />
		</header>
	);
}
