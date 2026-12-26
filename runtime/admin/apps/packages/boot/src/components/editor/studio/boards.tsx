import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { DropdownMenu, Icon, MenuGroup, MenuItem } from '@wordpress/components';
import { useCopyToClipboard } from '@wordpress/compose';
import { useDispatch } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { external, home, link as linkIcon, moreVertical, play, settings } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Page } from '../pages/workspace';
import { FacesOn } from '../together/people';
import type { Person } from '../together/use-people';
import { useStudio } from './context';
import { PageFrame, UnsavedDot, type PageCopy } from './page-frame';
import { followHeight, WINDOW } from './canvas-frame';
import type { Stage } from './use-stage';
import { Tool } from './ui';

const at = ( index: number, height: number ) => ( { '--i': index, '--h': height } ) as CSSProperties;

/** What can be done with a whole page. */
function PageTools( { page, preview, openTools }: { page: Page; preview: () => void; openTools?: () => void } ) {
	const { createSuccessNotice } = useDispatch( noticesStore );
	const address = page.path === null ? '' : page.link;
	const copy = useCopyToClipboard< HTMLButtonElement >( address, () => void createSuccessNotice( __( 'Copied the page’s address.', 'spacepress-admin' ), { type: 'snackbar' } ) );
	return (
		<div className="studio-board__tools">
			<Tool icon={ play } size={ 16 } label={ sprintf( /* translators: %s: page title. */ __( 'Preview %s', 'spacepress-admin' ), page.title ) } onClick={ preview } />
			{ address && <Tool ref={ copy } icon={ linkIcon } size={ 16 } label={ sprintf( /* translators: %s: page title. */ __( 'Copy the address of %s', 'spacepress-admin' ), page.title ) } /> }
			<DropdownMenu icon={ moreVertical } label={ sprintf( /* translators: %s: page title. */ __( 'More for %s', 'spacepress-admin' ), page.title ) }
				toggleProps={ { size: 'small', className: 'studio-tool' } } popoverProps={ { className: 'studio-menu', placement: 'bottom-end' } }>
				{ ( { onClose } ) => (
					<MenuGroup>
						{ address && <MenuItem icon={ external } iconPosition="left" onClick={ () => { onClose(); window.open( page.link, '_blank', 'noopener' ); } }>{ __( 'Open live page', 'spacepress-admin' ) }</MenuItem> }
						<MenuItem icon={ play } iconPosition="left" onClick={ () => { onClose(); preview(); } }>{ __( 'Preview', 'spacepress-admin' ) }</MenuItem>
						{ openTools && <MenuItem icon={ settings } iconPosition="left" onClick={ () => { onClose(); openTools(); } }>{ __( 'Page settings', 'spacepress-admin' ) }</MenuItem> }
					</MenuGroup>
				) }
			</DropdownMenu>
		</div>
	);
}

type BoardProps = {
	page: Page;
	index: number;
	copy: PageCopy;
	home: boolean;
	width: number;
	/** The editor stands here, at this height once it shows the page. */
	active: boolean;
	editorHeight?: number;
	editable: boolean;
	unsaved: boolean;
	people: Person[];
	onHeight: ( key: string, height: number ) => void;
	open: ( at: number ) => void;
	preview: () => void;
	openTools?: () => void;
};

function Board( { page, index, copy, home: isHome, width, active, editorHeight, editable, unsaved, people, onHeight, open, preview, openTools }: BoardProps ) {
	const { body } = useStudio();
	const [ measured, setMeasured ] = useState( WINDOW );
	const stop = useRef< () => void >( undefined );
	useEffect( () => () => stop.current?.(), [] );
	const height = editorHeight ?? measured;
	useEffect( () => onHeight( page.key, height ), [ onHeight, page.key, height ] );
	return (
		<section className="studio-board" data-active={ active || undefined } style={ at( index, height ) } aria-label={ page.title }>
			<header aria-current={ active ? 'page' : undefined }>
				{ isHome && <Icon icon={ home } size={ 15 } /> }
				<span className="studio-board__name" title={ page.title }>{ ! editable && page.path && ! isHome ? page.path : page.title }</span>
				{ unsaved && <UnsavedDot /> }
				<FacesOn people={ people } page={ page.key } />
				{ page.path === null && <span className="studio-board__status">{ page.status === 'future' ? __( 'Scheduled', 'spacepress-admin' ) : __( 'Draft', 'spacepress-admin' ) }</span> }
				{ editable && <PageTools page={ page } preview={ preview } openTools={ active ? openTools : undefined } /> }
			</header>
			<div className="studio-board__sheet">
				{ /* Stays under the editor, so the page is there when the editor comes and goes. */ }
				<PageFrame page={ page } copy={ copy } editorBody={ active ? body : null } inert="true" aria-hidden style={ { width, height: measured } }
					onLoad={ ( frame ) => { stop.current?.(); stop.current = followHeight( frame, setMeasured ); } } />
				{ ( ! active || ! editable ) && (
					<button type="button" onClick={ ( event ) => { const box = event.currentTarget.getBoundingClientRect(); open( event.detail ? ( event.clientY - box.top ) / box.height * height : 0 ); } }
						aria-label={ sprintf( /* translators: %s: page title. */ __( 'Edit %s', 'spacepress-admin' ), page.title ) } />
				) }
			</div>
		</section>
	);
}

/** The pages beside each other, or the open one alone. */
export function Boards( { switcher, homePath, stage, all, width, live, editorHeight, copyOf, people, onHeight, open, preview, openTools }: {
	switcher: PageSwitcher;
	homePath?: string;
	stage: Stage;
	all: boolean;
	width: number;
	/** Whether the editor shows the open page, so that the copy under it is out of sight. */
	live: boolean;
	editorHeight?: number;
	copyOf: ( page: Page ) => PageCopy;
	people: Person[];
	onHeight: ( key: string, height: number ) => void;
	open: ( page: Page, index: number, at: number ) => void;
	preview: ( page: Page ) => void;
	openTools: () => void;
} ) {
	const { pages, key, unsaved } = switcher;
	// The copy under the editor need not follow every key. It is right again when the editor leaves.
	const last = useRef( new Map< string, PageCopy >() );
	const shown = ( page: Page ) => {
		if ( ! live || page.key !== key || ! last.current.has( page.key ) ) last.current.set( page.key, copyOf( page ) );
		return last.current.get( page.key ) ?? null;
	};
	return <>
		{ pages.map( ( page, index ) => ( all || page.key === key ) && (
			<Board key={ page.key } page={ page } index={ all ? index : 0 } copy={ shown( page ) } home={ page.path !== null && page.path === homePath } width={ width } active={ page.key === key }
				editorHeight={ page.key === key ? editorHeight : undefined } editable={ stage.editable } unsaved={ unsaved.has( page.key ) } people={ people }
				onHeight={ onHeight } open={ ( place ) => open( page, index, place ) } preview={ () => preview( page ) } openTools={ openTools } />
		) ) }
	</>;
}
