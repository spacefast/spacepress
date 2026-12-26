import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Dialog } from '@spacepress-admin/design-system';
import { useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { ScreenBody } from '@spacepress-admin/screens';
import { useRouteHref } from '@spacepress-admin/schema';
import { store as adminStore } from '../../../store';
import type { MenuItem } from '../../../store/types';
import { useStudio } from './context';

function destination( { id, to }: MenuItem ) {
	if ( /^\/screens\/[a-z0-9][a-z0-9-]*$/.test( to ) ) return id === 'screen-' + to.slice( '/screens/'.length );
	if ( /^\/collections\/[a-zA-Z0-9_-]+$/.test( to ) ) return id === 'collection-' + to.slice( '/collections/'.length );
	return to === '/media' || /^\/types\/(post|product|shop_order)(\/list)?$/.test( to );
}

function WorkspaceDialog( { title, close, children }: { title: string; close: () => void; children: ReactNode } ) {
	return (
		<Dialog.Root title={ title } open onOpenChange={ ( open ) => { if ( ! open ) close(); } }>
			<Dialog.Popup size="large" className="studio-workspace">
				<Dialog.Header>
					<Dialog.Heading />
					<Dialog.CloseIcon />
				</Dialog.Header>
				{ children }
			</Dialog.Popup>
		</Dialog.Root>
	);
}

// Keep the page editor mounted. The embedded admin owns record drafts, validation and publishing.
function Records( { title, path, close }: { title: string; path: string; close: () => void } ) {
	const href = useRouteHref();
	const url = new URL( href( path ), window.location.href );
	url.searchParams.set( 'embed', '1' );
	const frame = useRef< HTMLIFrameElement >( null );
	const dirty = useRef( false );
	function leave() {
		if ( ! dirty.current || window.confirm( __( 'Discard unsaved changes to this record?', 'spacepress-admin' ) ) ) close();
	}
	useEffect( () => {
		function message( event: MessageEvent ) {
			if ( event.origin !== window.location.origin || event.source !== frame.current?.contentWindow ) return;
			if ( event.data?.type === 'spacepress:dirty' && typeof event.data.dirty === 'boolean' ) dirty.current = event.data.dirty;
			if ( event.data?.type === 'spacepress:close-editor' ) leave();
		}
		window.addEventListener( 'message', message );
		return () => window.removeEventListener( 'message', message );
	} );
	return (
		<WorkspaceDialog title={ title } close={ leave }>
			{ url.origin === window.location.origin && <iframe ref={ frame } title={ title } src={ url.href } style={ { display: 'block', width: '100%', height: '68dvh', border: 0 } } /> }
		</WorkspaceDialog>
	);
}

export function useDataWorkspace( editing: boolean ) {
	const { body } = useStudio();
	const menu = useSelect( ( select ) => select( adminStore ).getMenuItems(), [] );
	const items = useMemo( () => menu.filter( destination ), [ menu ] );
	const [ selected, select ] = useState< { id: string; record?: string } | null >( null );
	const current = items.find( ( item ) => item.id === selected?.id );
	useEffect( () => {
		if ( ! body || ! editing || selected ) return;
		function activate( event: MouseEvent | KeyboardEvent ) {
			if ( 'key' in event && ( event.isComposing || ! [ 'Enter', ' ' ].includes( event.key ) ) ) return;
			const node = event.target;
			if ( ! node || ! ( 'closest' in node ) || typeof node.closest !== 'function' ) return;
			const card = node.closest( '[data-sp-collection][data-sp-record]' );
			if ( ! card || node.closest( '[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable=true]' ) ) return;
			const { spCollection, spRecord } = card.dataset;
			if ( ! /^[1-9][0-9]*$/.test( spRecord ) ) return;
			const entry = items.find( ( item ) => item.to === '/collections/' + spCollection );
			if ( ! entry ) return;
			event.preventDefault();
			event.stopPropagation();
			select( { id: entry.id, record: spRecord } );
		}
		body.addEventListener( 'click', activate, true );
		body.addEventListener( 'keydown', activate, true );
		return () => {
			body.removeEventListener( 'click', activate, true );
			body.removeEventListener( 'keydown', activate, true );
		};
	}, [ body, editing, items, selected ] );
	function close() {
		select( null );
		window.dispatchEvent( new Event( 'sp:records-changed' ) );
	}
	const dialog = current && ( current.to.startsWith( '/screens/' ) ? (
		<WorkspaceDialog title={ current.label } close={ close }>
			<ScreenBody key={ current.id } id={ current.to.slice( '/screens/'.length ) } host="spacepress-admin" placement="canvas"
				frame={ ( definition, content ) => <div className="spacepress-admin-screen-page">
					{ definition?.description && <p>{ definition.description }</p> }
					{ content }
				</div> } />
		</WorkspaceDialog>
	) : <Records title={ current.label } path={ current.to + ( selected?.record ? '/' + selected.record : '' ) } close={ close } /> );
	return { items, open: ( item: MenuItem ) => select( { id: item.id } ), dialog };
}
