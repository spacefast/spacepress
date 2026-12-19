<?php
/**
 * One set of links for the server-rendered and interactive SpacePress home.
 *
 * @package SpacePress_Admin
 */

/** Shared by the PHP template and its interactive replacement. */
function sp_admin_home_labels(): array {
	return array(
		'content'     => __( 'Content', 'spacepress-admin' ),
		'recent'      => __( 'Recently Edited', 'spacepress-admin' ),
		'design'      => __( 'Design', 'spacepress-admin' ),
		'manage'      => __( 'Manage', 'spacepress-admin' ),
		'collections' => __( 'Collections', 'spacepress-admin' ),
		'create'      => __( 'Create', 'spacepress-admin' ),
		'empty'       => __( 'There are no tools available for your account.', 'spacepress-admin' ),
	);
}

/** Return a create shortcut only for a visible collection the viewer can write to. */
function sp_admin_collection_action( string $name, string $path, string $label, ?\SpacePress\Viewer $viewer ): ?array {
	$collection = \SpacePress\Wp\Runtime::plugin()->schema->collections()[ $name ] ?? null;
	if ( ! $collection || ! $viewer || ! empty( $collection['commerce'] ) || ! empty( $collection['auth'] ) || ! empty( $collection['ui']['hidden'] ) ) {
		return null;
	}
	$rule = \SpacePress\Access::collectionRules( $collection )['create'];
	// Data-dependent policies run when the record is submitted.
	if ( ! isset( $rule['fn'] ) && false === \SpacePress\Access::evaluate( $rule, $viewer, 'create' ) ) {
		return null;
	}
	$singular = $collection['ui']['singularLabel'] ?? $collection['singularLabel'] ?? null;
	if ( ! $singular ) {
		// Match the collection editor's singularLabel for multi-word titles.
		$words    = explode( ' ', trim( $label ) );
		$last     = end( $words );
		$singular = $label;
		if ( preg_match( '/[^aeiou]ies$/i', $last ) ) {
			$singular = substr( $label, 0, -3 ) . ( str_ends_with( $last, 'IES' ) ? 'Y' : 'y' );
		} elseif ( strlen( $last ) > 4 && preg_match( '/(ses|xes|zes|ches|shes)$/i', $last ) ) {
			$singular = substr( $label, 0, -2 );
		} elseif ( strlen( $last ) > 2 && preg_match( '/[^sui]s$/i', $last ) ) {
			$singular = substr( $label, 0, -1 );
		}
	}
	return array(
		'path'  => $path . '/-/new',
		/* translators: %s: Singular collection label. */
		'label' => sprintf( __( 'New %s', 'spacepress-admin' ), $singular ),
	);
}

/**
 * Use the final menu so plugins can remove links and SpacePress-owned post
 * types, hidden collections and disabled frontend features stay out of Home.
 *
 * @param array $menu Filtered menu entries for this viewer.
 * @return array
 */
function sp_admin_home_data( array $menu ) {
	$items   = array();
	$actions = array();
	$viewer  = false;
	foreach ( $menu as $entry ) {
		$path = $entry['to'] ?? '';
		if ( ! is_string( $path ) || empty( $entry['label'] ) ) {
			continue;
		}
		if ( preg_match( '#^/types/(post|page)(?:/list)?$#D', $path, $matches ) ) {
			$type = get_post_type_object( $matches[1] );
			if ( ! $type || ! current_user_can( $type->cap->edit_posts ) ) {
				continue;
			}
			$section = 'content';
			if ( current_user_can( $type->cap->create_posts ) ) {
				$target             = '/types/' . $type->name . '/new';
				$actions[ $target ] = array(
					'path'  => $target,
					/* translators: %s: Singular content type label. */
					'label' => sprintf( __( 'New %s', 'spacepress-admin' ), $type->labels->singular_name ),
				);
			}
		} elseif ( str_starts_with( $path, '/collections/' ) ) {
			$section = 'collections';
			if ( false === $viewer ) {
				$viewer = \SpacePress\Wp\CoreAccess::viewer();
			}
			$action = sp_admin_collection_action( rawurldecode( substr( $path, strlen( '/collections/' ) ) ), $path, $entry['label'], $viewer );
			if ( $action ) {
				$actions[ $action['path'] ] = $action;
			}
		} elseif ( '/media' === $path && current_user_can( 'upload_files' ) ) {
			$section = 'content';
		} elseif ( in_array( $path, array( '/design/styles', '/design/navigation' ), true ) ) {
			$section = 'design';
		} elseif ( str_starts_with( $path, '/globals/' ) || in_array( $path, array( '/settings/general', '/settings/reading', '/users' ), true ) ) {
			$section = 'manage';
		} else {
			continue;
		}
		$items[ $path ] = array(
			'path'    => $path,
			'label'   => (string) $entry['label'],
			'section' => $section,
		);
	}
	$has_posts = isset( $items['/types/post'] ) || isset( $items['/types/post/list'] );
	return array(
		'homeItems'   => $has_posts ? array_merge( array_values( $items ), sp_admin_recent_posts() ) : array_values( $items ),
		'homeActions' => array_values( $actions ),
	);
}

/**
 * Recent editable native posts. A SpacePress collection uses its own editor
 * and access rules instead, even when it happens to own the post type.
 *
 * @return array
 */
function sp_admin_recent_posts() {
	$user_id         = get_current_user_id();
	$can_edit_others = current_user_can( 'edit_others_posts' );
	$last_changed    = wp_cache_get_last_changed( 'posts' );
	$user            = wp_get_current_user();
	$caps_hash       = md5( (string) wp_json_encode( $user instanceof WP_User ? $user->allcaps : array() ) );
	$cache_key       = "recent_posts:{$last_changed}:{$user_id}:" . ( $can_edit_others ? '1' : '0' ) . ":{$caps_hash}";
	$cached          = wp_cache_get( $cache_key, 'sp_admin_home', false, $found );
	if ( $found && is_array( $cached ) ) {
		return $cached;
	}

	$args = array(
		'post_type'              => 'post',
		'post_status'            => array( 'publish', 'draft', 'pending', 'private', 'future' ),
		'numberposts'            => 5,
		'suppress_filters'       => false,
		'orderby'                => array(
			'modified' => 'DESC',
			'ID'       => 'DESC',
		),
		'update_post_meta_cache' => false,
		'update_post_term_cache' => false,
	);
	if ( ! $can_edit_others ) {
		$args['author'] = $user_id;
	}
	$items = array();
	foreach ( get_posts( $args ) as $post ) {
		if ( current_user_can( 'edit_post', $post->ID ) && current_user_can( 'read_post', $post->ID ) ) {
			$items[] = array(
				'path'    => '/types/post/edit/' . $post->ID,
				'label'   => '' !== trim( $post->post_title ) ? $post->post_title : __( 'Untitled', 'spacepress-admin' ),
				'section' => 'recent',
			);
		}
	}
	wp_cache_set( $cache_key, $items, 'sp_admin_home', 300 );
	return $items;
}

/**
 * Render the same layout, sections and links as the shared React component.
 * The build emits a PHP template with escaped URL and text slots. The existing
 * React root replaces this content when the router is ready.
 *
 * @param array $bootstrap Schema and home data shared with the client.
 * @param array $context   Admin boot context.
 */
function sp_admin_render_home( array $bootstrap, array $context ) {
	$sections = array();
	foreach ( $bootstrap['homeItems'] as $item ) {
		$sections[ $item['section'] ][] = $item;
	}
	$query = array();
	if ( ! empty( $context['embed'] ) ) {
		$query['embed'] = '1';
	}
	if ( ! empty( $context['theme'] ) ) {
		$query['theme'] = rawurlencode( $context['theme'] );
	}
	if ( empty( $context['embed'] ) && ! empty( $context['return_path'] ) ) {
		$query['return'] = rawurlencode( $context['return_path'] );
	}
	$href = static fn ( $path ) => add_query_arg( $query, sp_admin_url( $path ) );
	require SP_ADMIN_PLUGIN_DIR . 'build/home.php';
}
