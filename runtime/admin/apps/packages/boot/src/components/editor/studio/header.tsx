import { useEffect, useRef, type ReactNode } from 'react';
import { Dropdown, Icon, MenuGroup, MenuItem, NavigableMenu, Popover } from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useSelect } from '@wordpress/data';
import { decodeEntities } from '@wordpress/html-entities';
import { __, sprintf } from '@wordpress/i18n';
import { arrowUp, chevronDown, drawerLeft, external, mobile, pages as pagesIcon, redo as redoIcon, seen, settings, share, undo as undoIcon } from '@wordpress/icons';
import { useNavigate } from '@wordpress/route';
import { OpenReviews } from '../pages/open-reviews';
import type { VersionState } from './use-versions';
import { Pill, Segments, Tool, monitor } from './ui';

const MENU = { placement: 'bottom-start', offset: 6, className: 'studio-menu' } as const;

function Menu( { label, children }: { label: string; children: ReactNode } ) {
	return <NavigableMenu role="menu" aria-label={ label }>{ children }</NavigableMenu>;
}

const labelOf = ( number: number ) => sprintf( /* translators: %d: version number. */ __( 'Version %d', 'spacepress-admin' ), number );

function VersionPill( { versions, liveUrl, narrow }: { versions: VersionState; liveUrl?: string; narrow: boolean } ) {
	const navigate = useNavigate();
	const { draft, live, unsaved, versions: rows } = versions;
	const number = draft?.number ?? live;
	const state = unsaved ? 'unsaved' : draft ? 'saved' : 'live';
	const label = {
		unsaved: __( 'Unsaved', 'spacepress-admin' ),
		saved: __( 'Saved privately', 'spacepress-admin' ),
		live: __( 'Live', 'spacepress-admin' ),
	}[ state ];
	const info = {
		unsaved: draft ? sprintf( /* translators: %d: version number. */ __( 'Changed since Version %d. Visitors see the live pages.', 'spacepress-admin' ), draft.number ) : __( 'Only you see these changes.', 'spacepress-admin' ),
		saved: sprintf( /* translators: %d: version number. */ __( 'Version %d is private. Visitors see the live pages.', 'spacepress-admin' ), number ?? 0 ),
		live: number ? sprintf( /* translators: %d: version number. */ __( 'Version %d is what visitors see.', 'spacepress-admin' ), number ) : __( 'This is what visitors see.', 'spacepress-admin' ),
	}[ state ];
	const viewLive = () => window.open( liveUrl, '_blank', 'noopener' );
	return (
		<Pill label={ __( 'Version', 'spacepress-admin' ) } className="studio-version">
			<Dropdown popoverProps={ { ...MENU, placement: 'bottom-end' } }
				renderToggle={ ( { isOpen, onToggle } ) => (
					<button type="button" className="studio-text" onClick={ onToggle } aria-haspopup="true" aria-expanded={ isOpen } aria-label={ `${ label }. ${ info }` }>
						<i className="studio-status" data-state={ state } /><span>{ narrow && state === 'saved' ? __( 'Private', 'spacepress-admin' ) : label }</span><Icon icon={ chevronDown } size={ 16 } />
					</button>
				) }
				renderContent={ ( { onClose } ) => (
					<Menu label={ __( 'Page versions', 'spacepress-admin' ) }>
						<MenuGroup label={ info }>
							{ rows.map( ( row ) => (
								<MenuItem key={ row.id } info={ [ row.number === live ? __( 'Live', 'spacepress-admin' ) : row.state === 'published' ? __( 'Published earlier', 'spacepress-admin' ) : __( 'Not published', 'spacepress-admin' ), row.author, new Date( row.createdAt ).toLocaleString( undefined, { dateStyle: 'medium', timeStyle: 'short' } ) ].filter( Boolean ).join( ', ' ) }
									onClick={ () => { onClose(); void navigate( { to: '/reviews/' + row.id } ); } }>{ labelOf( row.number ) }</MenuItem>
							) ) }
							{ narrow && liveUrl && <MenuItem icon={ external } iconPosition="left" onClick={ () => { onClose(); viewLive(); } }>{ __( 'View live page', 'spacepress-admin' ) }</MenuItem> }
							{ ! rows.length && <p className="studio-hint">{ __( 'Save a version to keep changes to several pages without showing them to visitors.', 'spacepress-admin' ) }</p> }
						</MenuGroup>
					</Menu>
				) } />
			{ liveUrl && ! narrow && <Tool icon={ seen } label={ __( 'View live page', 'spacepress-admin' ) } onClick={ viewLive } /> }
		</Pill>
	);
}

function SavePill( { versions, homeUrl }: { versions: VersionState; homeUrl?: string } ) {
	const { undo, redo } = useDispatch( coreStore );
	const { hasUndo, hasRedo } = useSelect( ( select ) => ( { hasUndo: select( coreStore ).hasUndo(), hasRedo: select( coreStore ).hasRedo() } ), [] );
	const { unsaved, busy, draft, announced, save, review, dismiss } = versions;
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
				<div className="studio-split" data-state={ busy || unsaved || draft ? 'on' : announced ? 'live' : undefined }>
					<button type="button" aria-busy={ !! busy } disabled={ !! busy || ( ! unsaved && ! draft && ! announced ) }
						// A second click of a double-click must not go on to the next step.
						onClick={ ( event ) => { if ( event.detail < 2 ) { if ( unsaved ) void save(); else if ( draft ) void review(); else openLive(); } } }>{ label }</button>
					<Dropdown popoverProps={ { ...MENU, placement: 'bottom-end' } }
						renderToggle={ ( { isOpen, onToggle } ) => (
							<button type="button" aria-label={ __( 'More ways to save', 'spacepress-admin' ) } aria-haspopup="true" aria-expanded={ isOpen } disabled={ !! busy } onClick={ onToggle }><Icon icon={ chevronDown } size={ 16 } /></button>
						) }
						renderContent={ ( { onClose } ) => (
							<Menu label={ __( 'More ways to save', 'spacepress-admin' ) }>
								<MenuItem icon={ arrowUp } iconPosition="left" disabled={ ! unsaved && ! draft } onClick={ () => { onClose(); void review(); } }>{ unsaved ? __( 'Save and review to publish', 'spacepress-admin' ) : __( 'Review & publish', 'spacepress-admin' ) }</MenuItem>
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
					<button ref={ open } type="button" className="studio-action" onClick={ openLive }>{ __( 'Open', 'spacepress-admin' ) }</button>
				</Popover>
			) }
		</div>
	);
}

export function Header( { back, previewing, setPreviewing, phone, setPhone, outline, setOutline, all, setAll, many, narrow, versions, liveUrl, shareable, share: openShare, openTools }: {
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
} ) {
	const site = useSelect( ( select ) => select( coreStore ).getEntityRecord( 'root', '__unstableBase', undefined as never ) as { name?: string; home?: string } | undefined, [] );
	const name = decodeEntities( site?.name ?? '' ) || __( 'Pages', 'spacepress-admin' );
	return (
		<header className="studio-header" role="region" aria-label={ __( 'Page tools', 'spacepress-admin' ) }>
			<Pill label={ __( 'Space', 'spacepress-admin' ) } className="studio-space">
				{ back }
				<Dropdown popoverProps={ MENU }
					renderToggle={ ( { isOpen, onToggle } ) => (
						<button type="button" className="studio-text" onClick={ onToggle } aria-haspopup="true" aria-expanded={ isOpen }><span>{ name }</span><Icon icon={ chevronDown } size={ 16 } /></button>
					) }
					renderContent={ ( { onClose } ) => {
						const then = ( run: () => void ) => () => { onClose(); run(); };
						return (
							<Menu label={ name }>
								<MenuGroup>
									{ many && <MenuItem icon={ pagesIcon } iconPosition="left" onClick={ then( () => setAll( ! all ) ) }>{ all ? __( 'Edit one page', 'spacepress-admin' ) : __( 'Show all pages', 'spacepress-admin' ) }</MenuItem> }
									<MenuItem icon={ share } iconPosition="left" disabled={ ! shareable } onClick={ then( openShare ) }>{ __( 'Share for review', 'spacepress-admin' ) }</MenuItem>
									<MenuItem icon={ settings } iconPosition="left" onClick={ then( openTools ) }>{ __( 'Editing tools', 'spacepress-admin' ) }</MenuItem>
								</MenuGroup>
								<OpenReviews close={ onClose } />
							</Menu>
						);
					} } />
				<Tool icon={ drawerLeft } label={ __( 'Pages and sections', 'spacepress-admin' ) } pressed={ outline } data-studio-outline disabled={ previewing } onClick={ () => setOutline( ! outline ) } />
			</Pill>
			<div className="studio-modes">
				<Pill label={ __( 'Mode', 'spacepress-admin' ) }>
					<Segments label={ __( 'Mode', 'spacepress-admin' ) } value={ previewing ? 'preview' : 'edit' } onChange={ ( mode ) => setPreviewing( mode === 'preview' ) }
						options={ [ { value: 'edit', label: __( 'Edit', 'spacepress-admin' ), content: __( 'Edit', 'spacepress-admin' ) }, { value: 'preview', label: __( 'Preview', 'spacepress-admin' ), content: __( 'Preview', 'spacepress-admin' ) } ] } />
				</Pill>
				<Pill label={ __( 'Screen size', 'spacepress-admin' ) } className="studio-sizes">
					<Tool icon={ monitor } label={ __( 'Desktop', 'spacepress-admin' ) } pressed={ ! phone } onClick={ () => setPhone( false ) } />
					<Tool icon={ mobile } label={ __( 'Phone', 'spacepress-admin' ) } pressed={ phone } onClick={ () => setPhone( true ) } />
				</Pill>
			</div>
			<span className="studio-space-between" />
			{ versions.supported && <VersionPill versions={ versions } liveUrl={ liveUrl } narrow={ narrow } /> }
			<SavePill versions={ versions } homeUrl={ site?.home } />
		</header>
	);
}
