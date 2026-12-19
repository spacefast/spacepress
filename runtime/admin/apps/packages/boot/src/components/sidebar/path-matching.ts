import type { FlatMenuItem } from '../../store/types';

// Normalize paths by removing trailing slashes and ensuring leading slash
const normalizePath = ( path: string ) => {
	const normalized = path.startsWith( '/' ) ? path : '/' + path;
	return normalized.endsWith( '/' ) && normalized.length > 1
		? normalized.slice( 0, -1 )
		: normalized;
};

/**
 * Checks if a menu path is a valid parent path of the current path.
 * A valid parent path must be a complete path prefix, not just share segments.
 *
 * @param currentPath       Current page path
 * @param normalizedCurrent `currentPath` after normalizePath
 * @param menuPath          Menu item path to check as potential parent
 * @return True if menuPath is a parent of currentPath
 */
const isValidParentPath = (
	currentPath: string,
	normalizedCurrent: string,
	menuPath: string
): boolean => {
	if ( ! menuPath || menuPath === currentPath ) {
		return false;
	}

	const normalizedMenu = normalizePath( menuPath );

	// Menu path must be shorter and current path must start with menu path + '/'
	return (
		normalizedCurrent.startsWith( normalizedMenu ) &&
		( normalizedCurrent[ normalizedMenu.length ] === '/' ||
			normalizedMenu === '/' )
	);
};

/**
 * Finds the menu item that is the closest parent of the current path.
 * Only considers menu items that have a 'to' path defined and are valid parents.
 *
 * @param currentPath Current page path
 * @param menuItems   Array of all menu items
 * @return Menu item that is the closest parent, or null if no valid parent found
 */
export const findClosestMenuItem = (
	currentPath: string,
	menuItems: FlatMenuItem[]
): FlatMenuItem | null => {
	const exactMatch = menuItems.find( ( item ) => item.to === currentPath );
	if ( exactMatch ) {
		return exactMatch;
	}

	const normalizedCurrent = normalizePath( currentPath );
	let bestMatch: FlatMenuItem | null = null;
	let bestPathLength = 0;

	for ( const item of menuItems ) {
		if ( ! item.to ) {
			continue;
		}

		// Only consider items that are valid parents of the current path
		if ( isValidParentPath( currentPath, normalizedCurrent, item.to ) ) {
			// Prefer the longest parent path (most specific)
			if ( item.to.length > bestPathLength ) {
				bestMatch = item;
				bestPathLength = item.to.length;
			}
		}
	}

	return bestMatch;
};

const findItem = ( id: string | undefined, menuItems: FlatMenuItem[] ) =>
	id ? menuItems.find( ( item ) => item.id === id ) : undefined;

/**
 * Finds the drilldown parent of a menu item by traversing up the menu tree.
 *
 * @param id        The ID of the menu item to find the drilldown parent for
 * @param menuItems Array of all menu items
 * @return The ID of the drilldown parent, or undefined if none found
 */
export const findDrilldownParent = (
	id: string | undefined,
	menuItems: FlatMenuItem[]
): string | undefined => {
	const parentItem = findItem( findItem( id, menuItems )?.parent, menuItems );
	if ( ! parentItem ) {
		return undefined;
	}

	return parentItem.parent_type === 'drilldown'
		? parentItem.id
		: findDrilldownParent( parentItem.id, menuItems );
};

/**
 * Finds the dropdown parent of a menu item.
 *
 * @param id        The ID of the menu item to find the dropdown parent for
 * @param menuItems Array of all menu items
 * @return The ID of the dropdown parent, or undefined if none found
 */
export const findDropdownParent = (
	id: string | undefined,
	menuItems: FlatMenuItem[]
): string | undefined => {
	const parentItem = findItem( findItem( id, menuItems )?.parent, menuItems );
	return parentItem?.parent_type === 'dropdown' ? parentItem.id : undefined;
};

/**
 * Finds the submenu parent of a menu item by traversing up the menu tree.
 *
 * @param id        The ID of the menu item to find the submenu parent for
 * @param menuItems Array of all menu items
 * @return The ID of the submenu parent, or undefined if none found
 */
export const findSubmenuParent = (
	id: string | undefined,
	menuItems: FlatMenuItem[]
): string | undefined => {
	const currentItem = findItem( id, menuItems );
	if ( ! currentItem ) {
		return undefined;
	}

	if ( currentItem.parent_type === 'submenu' ) {
		return currentItem.id;
	}

	return findSubmenuParent(
		findItem( currentItem.parent, menuItems )?.id,
		menuItems
	);
};
