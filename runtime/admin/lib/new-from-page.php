<?php
/**
 * Copy the saved document into a new native WordPress Page.
 *
 * @package SpacePress_Admin
 */

use SpacePress\Wp\AgentScope;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\ContentPages;
use SpacePress\Wp\CoreAccess;

/** Recheck access on every request. Collection-backed pages have their own creation rules. */
function sp_admin_can_copy_page( int $id ): bool {
	$source = get_post( $id );
	if ( ! is_user_logged_in() || null !== AgentScope::current() || ! $source instanceof WP_Post
		|| 'page' !== $source->post_type || ! in_array( $source->post_status, array( 'publish', 'draft' ), true )
		|| '' !== $source->post_password || ! current_user_can( 'read_post', $id ) || ! current_user_can( 'edit_post', $id )
		|| ! current_user_can( get_post_type_object( 'page' )->cap->create_posts ) || null !== CoreAccess::collection( 'page' )
		|| ! method_exists( AppRouter::class, 'page_layout_key' ) ) {
		return false;
	}
	// Guarded app documents must never become public just by copying their blocks.
	return ! metadata_exists( 'post', $id, ContentPages::META ) || null !== AppRouter::instance()?->page_layout_path( $id );
}

/** Keep the document, never the source Page's identity, publication state or other metadata. */
function sp_admin_copy_page( WP_REST_Request $request ): WP_REST_Response|WP_Error {
	$source   = get_post( (int) $request['id'] );
	$title    = trim( wp_strip_all_tags( $request['title'] ) );
	$provided = trim( $request['slug'] );
	$slug     = sanitize_title( '' === $provided ? $title : $provided );
	if ( '' === $title || '' === $slug ) {
		return new WP_Error( 'invalid_page', __( 'Enter a page title and a valid slug.', 'spacepress-admin' ), array( 'status' => 400 ) );
	}
	global $wpdb, $wp_rewrite;
	$router          = AppRouter::instance();
	$feeds           = is_array( $wp_rewrite->feeds ?? null ) ? $wp_rewrite->feeds : array();
	$pagination_base = is_string( $wp_rewrite->pagination_base ?? null ) ? $wp_rewrite->pagination_base : 'page';
	$quoted          = preg_quote( $pagination_base, '@' );
	$slug_reserved   = in_array( $slug, $feeds, true )
		|| 'embed' === $slug
		|| 1 === preg_match( "@^({$quoted})?\d+$@", $slug )
		|| (bool) apply_filters( 'wp_unique_post_slug_is_bad_hierarchical_slug', false, $slug, 'page', 0 );
	$slug_taken      = $slug_reserved || null !== $wpdb->get_var(
		$wpdb->prepare(
			"SELECT ID FROM {$wpdb->posts} WHERE post_name = %s AND post_type IN ('page', 'attachment') AND post_parent = 0 AND post_status <> 'trash' LIMIT 1",
			$slug
		)
	);
	if ( ( null !== $router && ! $router->allows_native_page( '/' . $slug ) ) || $slug_taken ) {
		return new WP_Error( 'page_slug_taken', __( 'This address is already in use. Choose another slug.', 'spacepress-admin' ), array( 'status' => 409 ) );
	}

	$fields   = array(
		'post_type'    => 'page',
		'post_status'  => 'draft',
		'post_title'   => $title,
		'post_name'    => $slug,
		'post_content' => $source->post_content,
		'post_excerpt' => $source->post_excerpt,
	);
	$layout   = $router?->page_layout_key( $source->ID );
	$template = get_page_template_slug( $source );
	if ( null !== $layout ) {
		$fields['meta_input'] = array( AppRouter::PAGE_LAYOUT => $layout );
	} elseif ( $template && isset( wp_get_theme()->get_page_templates( $source )[ $template ] ) ) {
		$fields['page_template'] = $template;
	}
	$id = wp_insert_post( wp_slash( $fields ), true );
	if ( is_wp_error( $id ) ) {
		return $id;
	}
	return new WP_REST_Response(
		array(
			'id'   => $id,
			'edit' => sp_admin_query_url( '/types/page/edit/' . $id ),
		),
		201
	);
}

add_action(
	'rest_api_init',
	static function () {
		register_rest_route(
			'spacepress-admin/v1',
			'/pages/(?P<id>[1-9][0-9]*)/copy',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'permission_callback' => static fn ( WP_REST_Request $request ): bool => sp_admin_can_copy_page( (int) $request['id'] ),
				'callback'            => 'sp_admin_copy_page',
				'args'                => array(
					'title' => array(
						'type'     => 'string',
						'required' => true,
					),
					'slug'  => array(
						'type'    => 'string',
						'default' => '',
					),
				),
			)
		);
	}
);
