import { useNavigate } from '@wordpress/route';
// @ts-expect-error Commands package is not typed yet.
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
	const commands = useMemo(
		() =>
			items
				.filter( ( item ) => {
					// Include non-parent items
					if ( ! item.parent_type ) {
						return true;
					}
					// Include parent items only if they have non-parent children
					return items.some(
						( child ) =>
							child.parent === item.id && ! child.parent_type
					);
				} )
				.map( ( item ) => {
					const getParentLabels = (
						currentItem: typeof item
					): string[] => {
						if ( ! currentItem.parent ) {
							return [ currentItem.label ];
						}

						const parentItem = items.find(
							( parent ) => parent.id === currentItem.parent
						);
						if ( ! parentItem ) {
							return [ currentItem.label ];
						}

						return getParentLabels( parentItem ).concat( [
							currentItem.label,
						] );
					};

					const parentLabels = getParentLabels( item );

					return {
						name: `spacepress-admin/navigate-${ item.id }`,
						label: sprintf(
							/* translators: %s: Name of the navigation item with hierarchical path */
							__( 'Go to %s', 'spacepress-admin' ),
							parentLabels.join(
								' ' +
									_x(
										'›',
										'Hierarchical separator for navigation items',
										'spacepress-admin'
									) +
									' '
							)
						),
						icon: wrapIcon( item.icon ),
						callback: ( { close }: CommandCallbackArgs ) => {
							const firstChild = item.parent_type
								? items.find(
										( child ) =>
											child.parent === item.id &&
											! child.parent_type
								  )
								: undefined;
							const target = firstChild ? firstChild.to : item.to;
							if ( /^https?:\/\//i.test( target ) || target.startsWith( '//' ) ) {
								window.location.assign( target );
							} else {
								navigate( { to: target } );
							}
							close();
						},
					};
				} ),
		[ items, navigate ]
	);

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
