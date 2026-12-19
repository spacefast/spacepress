import { useNavigate } from '@wordpress/route';
import { useCommandLoader, store as commandsStore } from '@wordpress/commands';
import { useMemo, useLayoutEffect, useRef } from '@wordpress/element';
import { __, _x, sprintf } from '@wordpress/i18n';
import { connectNavigation, requestNavigation, useNavigationHost } from '../../host-navigation';
import { useRegistry, useSelect } from '@wordpress/data';
import { wrapIcon } from '../items';
import { store as spAdminStore } from '../../store';

type CommandCallbackArgs = { close: () => void };

function useNavigateLoader() {
	const navigate = useNavigate();
	const items = useSelect(
		( select ) => select( spAdminStore ).getMenuItems(),
		[]
	);
	// Include all items in the command palette.
	// For parent items, navigate to their first child.
	// Exclude parent items that don't have any non-parent children.
	const commands = useMemo( () => {
		// The first item with each id, and the first non-parent child of each parent, in menu order.
		const byId = new Map< string, ( typeof items )[ number ] >();
		const firstLeafChild = new Map< string, ( typeof items )[ number ] >();
		for ( const item of items ) {
			if ( ! byId.has( item.id ) ) byId.set( item.id, item );
			if ( item.parent && ! item.parent_type && ! firstLeafChild.has( item.parent ) ) {
				firstLeafChild.set( item.parent, item );
			}
		}
		const getParentLabels = ( currentItem: ( typeof items )[ number ] ): string[] => {
			const parentItem = currentItem.parent ? byId.get( currentItem.parent ) : undefined;
			return parentItem
				? getParentLabels( parentItem ).concat( [ currentItem.label ] )
				: [ currentItem.label ];
		};
		const separator =
			' ' +
			_x( '›', 'Hierarchical separator for navigation items', 'spacepress-admin' ) +
			' ';

		return items
			// Include non-parent items, and parent items only if they have non-parent children.
			.filter( ( item ) => ! item.parent_type || firstLeafChild.has( item.id ) )
			.map( ( item ) => ( {
				name: `spacepress-admin/navigate-${ item.id }`,
				label: sprintf(
					/* translators: %s: Name of the navigation item with hierarchical path */
					__( 'Go to %s', 'spacepress-admin' ),
					getParentLabels( item ).join( separator )
				),
				icon: wrapIcon( item.icon ) ?? undefined,
				callback: ( { close }: CommandCallbackArgs ) => {
					const firstChild = item.parent_type ? firstLeafChild.get( item.id ) : undefined;
					const target = firstChild ? firstChild.to : item.to;
					if ( /^https?:\/\//i.test( target ) || target.startsWith( '//' ) ) {
						window.location.assign( target );
					} else {
						navigate( { to: target } );
					}
					close();
				},
			} ) );
	}, [ items, navigate ] );

	return { commands };
}

export function useCommands() {
	useCommandLoader( {
		name: 'spacepress-admin/navigate',
		hook: useNavigateLoader,
	} );
	return null;
}

// Observe the command store so both the document bar and Gutenberg's own
// shortcut use the host palette. Gutenberg still owns inline link shortcuts.
export function useHostCommands() {
	const registry = useRegistry();
	const host = useNavigationHost();
	const local = useRef( false );
	useLayoutEffect( () => connectNavigation( () => {
		local.current = true;
		registry.dispatch( commandsStore ).open();
	} ), [ registry ] );

	useLayoutEffect( () => {
		if ( ! host ) return;
		return registry.subscribe( () => {
			if ( ! registry.select( commandsStore ).isOpen() ) {
				local.current = false;
			} else if ( ! local.current ) {
				registry.dispatch( commandsStore ).close();
				requestNavigation( 'palette' );
			}
		}, commandsStore );
	}, [ host, registry ] );
}
