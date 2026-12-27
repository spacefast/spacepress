<?php
/**
 * Contextual editing for the current page. Both the local bar and the hosted
 * launch resolve the public URL again as the signed-in WordPress user.
 *
 * @package SpacePress_Admin
 */

use SpacePress\Wp\Address;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Editing;
use SpacePress\Wp\FieldBindings;
use SpacePress\Wp\Rev;
use SpacePress\Wp\RevisionVersions;

/** Translate a browser pathname to the local path expected by editing-describe. */
function sp_admin_app_path( string $path ): ?string {
	$path = (string) wp_parse_url( $path, PHP_URL_PATH );
	$base = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
	if ( '' !== $base && $base !== $path && ! str_starts_with( $path, $base . '/' ) ) {
		return null;
	}
	return $path === $base ? '/' : substr( $path, strlen( $base ) );
}

/** The record editor chosen by the active app. */
function sp_admin_record_route( array $record ): string {
	return null === $record['collection']
		? '/types/' . rawurlencode( $record['postType'] ) . '/edit/' . $record['id']
		: '/collections/' . rawurlencode( $record['collection'] ) . '/' . $record['id'];
}

/** Query hints never grant access or supply styles. A stale launch opens the normal editor. */
function sp_admin_inplace_request(): ?array {
	$route = sp_admin_initial_route();
	$query = $route['query'];
	if ( '1' !== ( $query['inplace'] ?? null ) ) {
		return null;
	}
	$back = sp_admin_return_path_request();
	$path = null !== $back ? sp_admin_app_path( $back ) : null;
	if ( null === $path ) {
		return null;
	}
	$record = Editing::describe( $path )['current'];
	if ( empty( $record['inplace'] ) || sp_admin_record_route( $record ) !== $route['path'] ) {
		return null;
	}
	$index = $query['block'] ?? null;
	return array(
		'postId'   => (string) $record['id'],
		'postType' => $record['postType'],
		'block'    => is_string( $index ) && preg_match( '/^(0|[1-9][0-9]{0,5})$/D', $index ) ? (int) $index : null,
		'styles'   => AppRouter::instance()?->editing_styles( Address::of( $path ), $record['id'] ) ?? array(),
		'history'  => post_type_supports( $record['postType'], 'revisions' ),
	);
}

/**
 * The page switcher keeps unsaved edits of a page while another one is open. WordPress frees that page's
 * edit lock then, so a save names the copy its edits were made to, and an older one is refused.
 */
function sp_admin_check_base( $prepared, WP_REST_Request $request ) {
	$base = $request->get_param( 'sp_base' );
	$post = isset( $prepared->ID ) ? get_post( $prepared->ID ) : null;
	if ( null !== $base && $post instanceof WP_Post && Rev::page( $post ) !== $base ) {
		return new WP_Error( 'sp_stale_revision', __( 'This page has changed. Copy your edits, reload the page, then reapply them.', 'spacepress-admin' ), array( 'status' => 409 ) );
	}
	return $prepared;
}

/** The name of this copy, for the editor only. */
function sp_admin_name_base( WP_REST_Response $response, WP_Post $post, WP_REST_Request $request ): WP_REST_Response {
	if ( 'edit' === $request['context'] && isset( $response->data['content'] ) ) {
		$response->data['sp_base'] = Rev::page( $post );
	}
	return $response;
}

// A site can have an older runtime than its admin.
if ( is_callable( array( Rev::class, 'page' ) ) ) {
	add_filter( 'rest_pre_insert_page', 'sp_admin_check_base', 10, 2 );
	add_filter( 'rest_prepare_page', 'sp_admin_name_base', 10, 3 );
	add_filter( 'rest_prepare_' . EditableTsx::POST_TYPE, 'sp_admin_name_base', 10, 3 );
}

/** Resolve each editor independently, including navigation within the admin app. */
function sp_admin_page_canvas( WP_REST_Request $request ): WP_REST_Response {
	$id      = (int) $request['id'];
	$type    = get_post_type( $id );
	$version = post_type_supports( $type, 'revisions' ) ? RevisionVersions::current() : null;
	if ( null !== $version && '1' === $request->get_param( 'history' ) ) {
		$response = new WP_REST_Response( RevisionVersions::recent( get_post( $id ) ) );
		$response->header( 'Cache-Control', 'private, no-store' );
		return $response;
	}
	$router = AppRouter::instance();
	$path   = null;
	if ( 'page' === $type ) {
		$path = $router?->page_layout_path( $id );
	} elseif ( EditableTsx::POST_TYPE === $type ) {
		$path = EditableTsx::route_path_for_post( $id );
	}
	$collection = null === $path ? CoreAccess::collection( $type ) : null;
	if ( 'page' !== $type && null === $collection && null === $path ) {
		$permalink = get_permalink( $id );
		$path      = $permalink ? sp_admin_app_path( $permalink ) : null;
		$record    = null === $path ? null : Editing::describe( $path )['current'];
		if ( empty( $record['inplace'] ) || $record['id'] !== $id ) {
			$path = null;
		}
	}
	$layout = null;
	$styles = array();
	if ( null !== $router ) {
		try {
			if ( null !== $collection || ( 'page' === $type && null === $path ) ) {
				$canvas = null !== $collection ? $router->item_canvas( get_post( $id ), $collection ) : $router->native_page_canvas( get_post( $id ) );
				$styles = $canvas['styles'] ?? array();
				$layout = $canvas['layout'] ?? null;
			} elseif ( null !== $path ) {
				$styles = $router->editing_styles( Address::of( $path ), $id );
				$layout = $router->editing_layout( Address::of( $path ) );
			}
		} catch ( Throwable ) {
			// A layout can depend on a front-end request. The document is still editable.
			$layout = null;
		}
	}
	$creating = 'auto-draft' === get_post_status( $id );
	$response = new WP_REST_Response(
		array(
			'versionId'   => $version,
			'postId'      => (string) $id,
			'postType'    => $type,
			'layout'      => $layout,
			'imageFields' => FieldBindings::image_fields( $type, $creating ),
			'styles'      => $styles,
			'canCopyPage' => 'page' === $type && sp_admin_can_copy_page( $id ),
		)
	);
	$response->header( 'Cache-Control', 'private, no-store' );
	return $response;
}

add_action(
	'rest_api_init',
	static function () {
		// Discovery is a read. Only an explicit launch creates the private revision history.
		register_rest_route(
			'spacepress-admin/v1',
			'/edit-page',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'args'                => array(
					'path' => array(
						'type'     => 'string',
						'required' => true,
					),
				),
				'permission_callback' => static function ( WP_REST_Request $request ): bool {
					return null === \SpacePress\Wp\AgentScope::current() && ! empty( Editing::describe( $request['path'] )['editableTsx'] );
				},
				'callback'            => static function ( WP_REST_Request $request ) {
					$path   = $request['path'];
					$route  = AppRouter::instance()?->editable_tsx_route( Address::of( $path ) );
					try {
						$id = null === $route ? null : EditableTsx::ensure_post( $route );
					} catch ( \SpacePress\HttpError $error ) {
						// phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- HttpError exposes errorCode.
						return new WP_Error( $error->errorCode, $error->getMessage(), array( 'status' => $error->status ) );
					}
					$record = Editing::describe( $path )['current'];
					if ( null === $id || ( $record['id'] ?? null ) !== $id || EditableTsx::POST_TYPE !== $record['postType'] ) {
						return new WP_Error( 'page_unavailable', __( 'This page could not be opened for editing.' ), array( 'status' => 409 ) );
					}
					return new WP_REST_Response( $record + array( 'edit' => sp_admin_url( sp_admin_record_route( $record ) ) ) );
				},
			)
		);
		// WordPress lists its own Pages. React pages have no post until someone opens them, and a
		// visitor never sees the pages WordPress installs until they are edited.
		register_rest_route(
			'spacepress-admin/v1',
			'/pages',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'permission_callback' => static fn (): bool => is_user_logged_in() && current_user_can( 'edit_pages' ) && null === \SpacePress\Wp\AgentScope::current(),
				'callback'            => static function (): WP_REST_Response {
					$response = new WP_REST_Response(
						array(
							'react'  => EditableTsx::editable_pages(),
							'unused' => array_values( array_filter( array( 2, 3 ), static fn ( int $id ): bool => Editing::untouched_starter_page( get_post( $id ) ) ) ),
						)
					);
					$response->header( 'Cache-Control', 'private, no-store' );
					return $response;
				},
			)
		);
		register_rest_route(
			'spacepress-admin/v1',
			'/page-canvas/(?P<id>[1-9][0-9]*)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => 'sp_admin_page_canvas',
				'permission_callback' => static function ( WP_REST_Request $request ): bool {
					$id = (int) $request['id'];
					return is_user_logged_in() && current_user_can( 'read_post', $id ) && current_user_can( 'edit_post', $id )
						&& post_type_supports( get_post_type( $id ), 'editor' ) && null === \SpacePress\Wp\AgentScope::current();
				},
			)
		);
	}
);

// Keep the dev toolbar out of exported pages, production and embedded previews.
// The cacheable document contains only the address of a private, read-only lookup.
if ( defined( 'SP_DEV_BAR' ) && SP_DEV_BAR ) {
	add_action(
		'wp_enqueue_scripts',
		static function () {
			if ( isset( $_SERVER['HTTP_X_SPACEPRESS_EXPORT'] ) || isset( $_SERVER['HTTP_X_SPACEPRESS_PRERENDER'] ) || is_preview() ) {
				return;
			}
			wp_enqueue_script( 'spacepress-dev-bar', SP_ADMIN_PLUGIN_URL . 'dev-bar.js', array(), SP_ADMIN_VERSION, true );
			wp_add_inline_script( 'spacepress-dev-bar', 'window.spDevBarUrl = ' . wp_json_encode( admin_url( 'admin-ajax.php?action=sp_dev_bar' ), JSON_HEX_TAG ) . ';', 'before' );
		}
	);
	add_action( 'wp_ajax_sp_dev_bar', 'sp_admin_dev_bar' );
	add_action( 'wp_ajax_nopriv_sp_dev_bar', 'sp_admin_dev_bar' );
}

/** Ask again after client navigation. Never embed a user's destination in a cached page. */
function sp_admin_dev_bar() {
	nocache_headers();
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended, WordPress.Security.ValidatedSanitizedInput -- read-only, local path validated before discovery.
	$back = is_string( $_GET['path'] ?? null ) ? sp_admin_sanitize_return_path( wp_unslash( $_GET['path'] ) ) : null;
	$path = null !== $back ? sp_admin_app_path( $back ) : null;
	if ( null === $path ) {
		wp_send_json( null, 400 );
	}
	if ( ! is_user_logged_in() ) {
		wp_send_json( array( 'login' => wp_login_url( home_url( $path ) ) ) );
	}
	$editing = Editing::describe( $path );
	$viewer  = CoreAccess::viewer();
	$record  = $editing['current'];
	$links   = array();
	if ( $editing['destinations'] ) {
		$links['admin'] = sp_admin_url();
	}
	if ( ! empty( $editing['editableTsx'] ) ) {
		$links['launch'] = rest_url( 'spacepress-admin/v1/edit-page' );
		$links['path']   = $path;
		$links['nonce']  = wp_create_nonce( 'wp_rest' );
	} elseif ( null !== $record ) {
		$links['edit']    = sp_admin_url( sp_admin_record_route( $record ) );
		$links['inplace'] = ! empty( $record['inplace'] );
	} elseif ( current_user_can( 'edit_pages' ) && null !== $viewer && AppRouter::instance()?->edited_in_code( Address::of( $path ), $viewer ) ) {
		$links['note'] = EditableTsx::could_open( (string) AppRouter::instance()->route_id( Address::of( $path ) ) )
			? __( 'This page is edited in code. To edit its text here, add “export const editable = true” to its page.tsx.' )
			: __( 'This page is edited in code' );
	}
	wp_send_json( $links );
}
