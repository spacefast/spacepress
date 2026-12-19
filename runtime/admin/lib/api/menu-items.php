<?php
/**
 * SpacePress Admin SPA
 *
 * This file provides the API for registering admin menu items in the SpacePress Admin SPA.
 *
 * @package SpacePress_Admin
 */

// Global storage for menu items.
global $sp_admin_menu_items, $sp_admin_meta_menu_items;
$sp_admin_menu_items      = array();
$sp_admin_meta_menu_items = array();

/**
 * Build a menu item from registration arguments.
 *
 * @param string $id            Menu item id.
 * @param array  $args          Arguments documented on sp_admin_register_menu_item().
 * @param bool   $with_sections Whether to keep `section` and `section_label`. Switching keeps neither.
 * @return array
 */
function sp_admin_build_menu_item( $id, $args, $with_sections = true ) {
	$args = wp_parse_args(
		$args,
		array(
			'to'            => '',
			'label'         => '',
			'icon'          => null,
			'badge'         => null,
			'parent'        => null,
			'parent_type'   => null,
			'position'      => null,
			'section'       => null,
			'section_label' => null,
		)
	);

	$menu_item = array(
		'id'          => $id,
		'to'          => $args['to'],
		'label'       => $args['label'],
		'parent_type' => $args['parent_type'],
		'position'    => $args['position'],
	);

	if ( ! empty( $args['icon'] ) ) {
		$menu_item['icon'] = $args['icon'];
	}

	if ( null !== $args['badge'] ) {
		$menu_item['badge'] = $args['badge'];
	}

	if ( ! empty( $args['parent'] ) ) {
		$menu_item['parent'] = $args['parent'];
	}

	if ( $with_sections && ! empty( $args['section'] ) ) {
		$menu_item['section'] = $args['section'];
	}

	if ( $with_sections && ! empty( $args['section_label'] ) ) {
		$menu_item['sectionLabel'] = $args['section_label'];
	}

	return $menu_item;
}

/**
 * Register a menu item for the SpacePress Admin SPA.
 *
 * @since 1.0.0
 *
 * @param string $id The unique identifier for the menu item.
 * @param array  $args {
 *     Menu item arguments.
 *
 *     @type string      $to The route path this menu item links to (e.g., '/settings/general').
 *     @type string      $label The label for the menu item (e.g., 'General Settings').
 *     @type string|null $icon Optional. The icon identifier for the menu item.
 *     @type string|int|null $badge Optional. The badge content to display next to the menu item.
 *     @type string|null $parent Optional. The unique ID of the parent menu item, if this is a sub-menu item.
 *     @type string      $parent_type Optional. How parent items with children should behave: 'drilldown' or 'dropdown'. Defaults to 'drilldown'.
 *     @type int|null    $position Optional. The position/order of the menu item. Lower numbers appear first. Defaults to null (appears as they are registered).
 * }
 * @param bool   $is_meta Optional. Whether this is a meta menu item (default: false). Meta items are displayed in the footer or header of the sidebar.
 */
function sp_admin_register_menu_item( $id, $args, $is_meta = false ) {
	global $sp_admin_menu_items, $sp_admin_meta_menu_items;

	$menu_item = sp_admin_build_menu_item( $id, $args );
	if ( empty( $menu_item['to'] ) && empty( $menu_item['parent_type'] ) ) {
		_doing_it_wrong( __FUNCTION__, 'Menu item must have both "to" or "parent_type" arguments.', '1.0.0' );
		return;
	}

	if ( $is_meta ) {
		$sp_admin_meta_menu_items[] = $menu_item;
	} else {
		$sp_admin_menu_items[] = $menu_item;
	}
}

/**
 * Deregister a menu item from the SpacePress Admin SPA.
 *
 * @since 1.0.0
 *
 * @param string $id The unique identifier of the menu item to remove.
 * @param bool   $is_meta Optional. Whether this is a meta menu item (default: false).
 * @return bool True if the menu item was found and removed, false otherwise.
 */
function sp_admin_deregister_menu_item( $id, $is_meta = false ) {
	global $sp_admin_menu_items, $sp_admin_meta_menu_items;

	if ( $is_meta ) {
		$menu_items = &$sp_admin_meta_menu_items;
	} else {
		$menu_items = &$sp_admin_menu_items;
	}

	$index = sp_admin_find_menu_item_index( $menu_items, $id );
	if ( false === $index ) {
		return false;
	}
	unset( $menu_items[ $index ] );
	// Re-index the array to avoid gaps.
	$menu_items = array_values( $menu_items );
	return true;
}

/**
 * Switch/replace a menu item with another one in the SpacePress Admin SPA.
 *
 * This function removes an existing menu item and replaces it with a new one.
 * Useful for customizing existing menu items while maintaining their position.
 *
 * @since 1.0.0
 *
 * @param string $old_id The unique identifier of the menu item to replace.
 * @param string $new_id The unique identifier for the replacement menu item.
 * @param array  $new_args {
 *     Menu item arguments for the replacement.
 *
 *     @type string          $to The route path this menu item links to (e.g., '/settings/general').
 *     @type string          $label The label for the menu item (e.g., 'General Settings').
 *     @type string|null     $icon Optional. The icon identifier for the menu item.
 *     @type string|int|null $badge Optional. The badge content to display next to the menu item.
 *     @type string|null     $parent Optional. The unique ID of the parent menu item, if this is a sub-menu item.
 *     @type string          $parent_type Optional. How parent items with children should behave: 'drilldown' or 'dropdown'. Defaults to 'drilldown'.
 *     @type int|null        $position Optional. The position/order of the menu item. Lower numbers appear first. Defaults to null (appears as they are registered).
 * }
 * @param bool   $is_meta Optional. Whether this is a meta menu item (default: false).
 * @return bool True if the menu item was found and replaced, false otherwise.
 */
function sp_admin_switch_menu_item( $old_id, $new_id, $new_args, $is_meta = false ) {
	global $sp_admin_menu_items, $sp_admin_meta_menu_items;

	if ( $is_meta ) {
		$menu_items = &$sp_admin_meta_menu_items;
	} else {
		$menu_items = &$sp_admin_menu_items;
	}

	$position = sp_admin_find_menu_item_index( $menu_items, $old_id );
	if ( false === $position ) {
		return false;
	}

	// Replace the old menu item with the new one at the same position.
	$menu_items[ $position ] = sp_admin_build_menu_item( $new_id, $new_args, false );

	return true;
}

/**
 * The key of the menu item with an id, or false when there is none.
 *
 * @param array  $menu_items Menu items.
 * @param string $id         Menu item id.
 * @return int|string|false
 */
function sp_admin_find_menu_item_index( array $menu_items, $id ) {
	foreach ( $menu_items as $index => $menu_item ) {
		if ( isset( $menu_item['id'] ) && $menu_item['id'] === $id ) {
			return $index;
		}
	}
	return false;
}

/**
 * Sort menu items by position; items without a position go to the end.
 *
 * @param array $menu_items Menu items.
 * @return array
 */
function sp_admin_sort_menu_items( array $menu_items ) {
	usort(
		$menu_items,
		static fn ( $a, $b ) => ( $a['position'] ?? PHP_INT_MAX ) <=> ( $b['position'] ?? PHP_INT_MAX )
	);
	return $menu_items;
}

/**
 * Get all registered admin menu items.
 *
 * @return array Array of registered admin menu items, sorted by position.
 */
function sp_admin_get_admin_menu_items() {
	global $sp_admin_menu_items;

	$sorted_items = sp_admin_sort_menu_items( $sp_admin_menu_items );

	/**
	 * Filter the menu items before they are passed to JavaScript.
	 *
	 * Allows plugins to modify menu items (e.g., change routes, labels, etc.)
	 * before they are sent to the client.
	 *
	 * @since 1.0.0
	 *
	 * @param array $sorted_items The sorted menu items array.
	 */
	return apply_filters( 'sp_admin_get_admin_menu_items', $sorted_items );
}

/**
 * Get all registered admin meta menu items.
 *
 * @return array Array of registered admin meta menu items, sorted by position.
 */
function sp_admin_get_admin_meta_menu_items() {
	global $sp_admin_meta_menu_items;

	return sp_admin_sort_menu_items( $sp_admin_meta_menu_items );
}
