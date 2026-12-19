import { useEffect, useState } from 'react';
import { useMatches } from '@spacepress-admin/admin-toolkit';
import { useSelect } from '@wordpress/data';
import { store as spAdminStore } from '../../store';
import {
	findDrilldownParent,
	findDropdownParent,
	findClosestMenuItem,
	findSubmenuParent,
} from './path-matching';
import type { FlatMenuItem } from '../../store/types';

const getParentId = (
	currentMenuItem: FlatMenuItem | null,
	menuItems: FlatMenuItem[]
) => {
	if ( ! currentMenuItem ) {
		return undefined;
	}

	if ( currentMenuItem.parent_type === 'drilldown' ) {
		return findDrilldownParent( currentMenuItem.id, menuItems );
	}

	return findSubmenuParent( currentMenuItem.id, menuItems );
};

/** The sidebar level and open dropdown for the menu item closest to `path`. */
const resolveParents = ( path: string, menuItems: FlatMenuItem[] ) => {
	const item = findClosestMenuItem( path, menuItems );
	return [
		getParentId( item, menuItems ),
		findDropdownParent( item?.id, menuItems ),
	] as const;
};

/**
 * The `useSidebarParent` hook returns the ID of the parent menu item
 * to render in the sidebar based on the current route.
 *
 * - It finds the closest matching menu item when exact path matches fail
 * - It allows the user to navigate in the sidebar (local state) without changing the URL.
 * - If the URL changes, it will update the parent ID to ensure the correct drilldown level is displayed.
 *
 * @return The ID of the parent menu item to render in the sidebar.
 */
export function useSidebarParent() {
	const matches = useMatches();
	const menuItems = useSelect(
		( select ) => select( spAdminStore ).getMenuItems(),
		[]
	);

	const matchPath = matches[ matches.length - 1 ]?.pathname ?? '';

	// Lazy initializers: the lookups only matter for the first render.
	const [ parentId, setParentId ] = useState< string | undefined >(
		() => resolveParents( matchPath, menuItems )[ 0 ]
	);
	const [ parentDropdownId, setParentDropdownId ] = useState<
		string | undefined
	>( () => resolveParents( matchPath, menuItems )[ 1 ] );

	// Effect to update parent IDs when URL or menu items change
	useEffect( () => {
		const [ updatedParentId, updatedDropdownParent ] = resolveParents(
			matchPath,
			menuItems
		);
		setParentId( updatedParentId );
		setParentDropdownId( updatedDropdownParent );
	}, [ matchPath, menuItems ] );

	return [
		parentId,
		setParentId,
		parentDropdownId,
		setParentDropdownId,
	] as const;
}
