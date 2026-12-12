import { useSyncExternalStore } from 'react';
import { isEmbedded } from './embed';

// Only a dashboard that offers its own navigation takes over the editor.
// Standalone, older dashboards and other embedders retain Gutenberg's menu.
type Host = { origin: string; compact: boolean };
let host: Host | undefined;
const listeners = new Set< () => void >();

function subscribe( listener: () => void ) {
	listeners.add( listener );
	return () => listeners.delete( listener );
}

export function useNavigationHost() {
	return useSyncExternalStore( subscribe, () => host );
}

export function requestNavigation( action: 'admin' | 'palette' ) {
	if ( host ) {
		window.parent.postMessage( { type: 'spacepress:navigate', action }, host.origin );
	}
}

export function reportEditor( active: boolean ) {
	if ( host ) {
		window.parent.postMessage( { type: 'spacepress:editor', active }, host.origin );
	}
}

export function connectNavigation( showEditorCommands: () => void ) {
	if ( ! isEmbedded() || window.parent === window ) return;
	const receive = ( event: MessageEvent< unknown > ) => {
		if ( event.source !== window.parent || ! event.origin || event.origin === 'null' ) return;
		const data = event.data;
		if ( ! data || typeof data !== 'object' || !( 'type' in data ) ) return;
		if ( data.type === 'spacepress:shell' && 'compact' in data && typeof data.compact === 'boolean' ) {
			host = { origin: event.origin, compact: data.compact };
			for ( const notify of listeners ) notify();
			window.parent.postMessage( { type: 'spacepress:shell-ready' }, event.origin );
		} else if ( data.type === 'spacepress:editor-commands' && host?.origin === event.origin ) {
			showEditorCommands();
		}
	};
	window.addEventListener( 'message', receive );
	return () => {
		window.removeEventListener( 'message', receive );
		host = undefined;
	};
}
