<?php
/**
 * One set of links for the server-rendered and interactive SpacePress home.
 *
 * @package SpacePress_Admin
 */

/**
 * Use the final menu so plugins can remove links and SpacePress-owned post
 * types, hidden collections and disabled frontend features stay out of Home.
 *
 * @param array $menu Filtered menu entries for this viewer.
 * @return array
 */
function sp_admin_home_data( array $menu ) {
	$items = array();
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
		} elseif ( str_starts_with( $path, '/collections/' ) ) {
			$section = 'collections';
		} elseif ( '/media' === $path && current_user_can( 'upload_files' ) ) {
			$section = 'content';
		} elseif ( str_starts_with( $path, '/design/' ) || '/types/wp_template' === $path ) {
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
		'homeItems'     => $has_posts ? array_merge( array_values( $items ), sp_admin_recent_posts() ) : array_values( $items ),
		'canCreatePost' => $has_posts && current_user_can( get_post_type_object( 'post' )->cap->create_posts ),
	);
}

/**
 * Recent editable native posts. A SpacePress collection uses its own editor
 * and access rules instead, even when it happens to own the post type.
 *
 * @return array
 */
function sp_admin_recent_posts() {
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
	if ( ! current_user_can( 'edit_others_posts' ) ) {
		$args['author'] = get_current_user_id();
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
