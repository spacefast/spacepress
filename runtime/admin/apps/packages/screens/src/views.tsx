import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import { Button } from '@spacepress-admin/design-system';
import type { Item } from './model';

const placements = [ 'page', 'canvas', 'widget' ] as const;
export type Placement = typeof placements[ number ];

/** A renderer receives the host's data and commands. The server owns the query and permissions. */
type Commands = {
	placement: 'widget';
	actions: readonly [];
	run?: never;
} | {
	placement: 'page' | 'canvas';
	actions: readonly { id: string; label: string; destructive?: boolean }[];
	run: ( actionId: string, row: Item ) => void;
};

export type ViewProps = Commands & {
	rows: readonly Item[];
	refresh: () => void;
	busy: boolean;
	children: ReactNode;
};

type ViewComponent = ComponentType< ViewProps >;
const views = new Map< string, ViewComponent >();
const listeners = new Set< () => void >();
function subscribe( notify: () => void ) {
	listeners.add( notify );
	return () => { listeners.delete( notify ); };
}

/** A trusted admin module contributes one React component to any or all hosts of an existing view. */
export function registerView( id: string, render: ViewComponent, hosts: readonly Placement[] = placements ) {
	if ( ! /^[a-z0-9][a-z0-9-]*$/.test( id ) || ! hosts.length || hosts.some( ( host ) => ! placements.includes( host ) ) ) throw new Error( 'Specify a screen id and at least one placement.' );
	const keys = hosts.map( ( place ) => place + '/' + id );
	const duplicate = keys.find( ( key ) => views.has( key ) );
	if ( duplicate ) throw new Error( 'A view is already registered for ' + duplicate );
	for ( const key of keys ) views.set( key, render );
	for ( const notify of listeners ) notify();
	let disposed = false;
	return () => {
		if ( disposed ) return;
		disposed = true;
		for ( const key of keys ) views.delete( key );
		for ( const notify of listeners ) notify();
	};
}

export function useViewComponent( id: string, placement: Placement ) {
	return useSyncExternalStore( subscribe, () => views.get( placement + '/' + id ) );
}

/** Combine a compact summary with controls that wrap on a narrow board or a phone. */
export function ViewHeader( { title, children }: { title: ReactNode; children?: ReactNode } ) {
	return <div className="spacepress-admin-view-header">
		<strong>{ title }</strong>
		{ children }
	</div>;
}

/** Render a declared command with the host's validation, confirmation and refresh behavior. */
export function ViewAction( { view, action, row, children }: { view: ViewProps; action: string; row: Item; children?: ReactNode } ) {
	if ( view.placement === 'widget' || ! view.rows.includes( row ) ) return null;
	const command = view.actions.find( ( entry ) => entry.id === action );
	if ( ! command ) return null;
	return <Button variant={ command.destructive ? 'destructive' : 'default' } disabled={ view.busy }
		onClick={ () => view.run( action, row ) }>
		{ children ?? command.label }
	</Button>;
}
