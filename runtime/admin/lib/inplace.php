<?php
/**
 * Contextual editing for the current page. Both the local bar and the hosted
 * launch resolve the public URL again as the signed-in WordPress user.
 *
 * @package SpacePress_Admin
 */

use SpacePress\Wp\AppRouter;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Editing;
use SpacePress\Wp\FieldBindings;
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
		'styles'   => AppRouter::instance()?->editing_styles( $path, $record['id'] ) ?? array(),
		'history'  => post_type_supports( $record['postType'], 'revisions' ),
	);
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
				$styles = $router->editing_styles( $path, $id );
				$layout = $router->editing_layout( $path );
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

/**
 * Build a private, single-request marked preview payload for instant editing of an `sp_tsx_page`.
 * Runs strictly as the authenticated editor through the same REST preparation and `Blocks` marking
 * path as Gutenberg, so hidden or unrendered fields are never exposed.
 */
function sp_admin_instant_tsx_payload( int $id ): ?array {
	$post = get_post( $id );
	if ( ! $post instanceof WP_Post || EditableTsx::POST_TYPE !== $post->post_type || ! current_user_can( 'edit_post', $id ) ) {
		return null;
	}
	$req = new WP_REST_Request( 'GET', '/wp/v2/sp-tsx-pages/' . $id );
	$req->set_param( 'context', 'edit' );
	$res = rest_do_request( $req );
	if ( $res->is_error() ) {
		return null;
	}
	$body = $res->get_data();
	if ( ! is_array( $body ) ) {
		return null;
	}
	$raw    = is_string( $body['content']['raw'] ?? null ) ? $body['content']['raw'] : $post->post_content;
	$blocks = parse_blocks( $raw );
	$block  = $blocks[0] ?? null;
	$name   = is_array( $block ) && is_string( $block['blockName'] ?? null ) ? $block['blockName'] : null;
	if ( null === $name ) {
		return null;
	}
	$btype = WP_Block_Type_Registry::get_instance()->get_registered( $name );
	if ( ! $btype instanceof WP_Block_Type ) {
		return null;
	}
	$attrs  = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
	$shared = array();
	if ( ! empty( $body['tsxShared'] ) && is_array( $body['tsxShared'] ) ) {
		foreach ( $body['tsxShared'] as $rec ) {
			if ( is_array( $rec ) ) {
				foreach ( $rec as $rk => $rv ) {
					if ( str_starts_with( (string) $rk, 'c_' ) ) {
						$shared[ $rk ] = $rv;
					}
				}
			}
		}
	}
	$merged       = array_merge( $attrs, $shared );
	$schema_attrs = is_array( $btype->attributes ) ? $btype->attributes : array();
	$filtered     = array();
	foreach ( $schema_attrs as $ak => $adef ) {
		if ( array_key_exists( $ak, $merged ) ) {
			$filtered[ $ak ] = $merged[ $ak ];
		} elseif ( is_array( $adef ) && array_key_exists( 'default', $adef ) ) {
			$filtered[ $ak ] = $adef['default'];
		}
	}
	$rendered = \SpacePress\Content\Blocks::render_marked_preview( $name, $filtered, $id );
	if ( null === $rendered ) {
		return null;
	}
	$tsx_fields = is_array( $body['tsxFields'] ?? null ) ? $body['tsxFields'] : array();
	$spec       = EditableTsx::blocks()[ $name ] ?? array();
	$all_fields = ( is_array( $spec['fields'] ?? null ) ? $spec['fields'] : array() ) + $tsx_fields;
	$fields     = array();
	$values     = array();
	foreach ( $all_fields as $key => $field ) {
		if ( ! is_array( $field ) ) {
			continue;
		}
		$rec_id         = isset( $field['record'] ) && is_int( $field['record'] ) ? $field['record'] : null;
		$is_shared      = null !== $rec_id && ( ! empty( $field['sharedWith'] ) || ! empty( $field['sharedMore'] ) );
		$fields[ $key ] = array(
			'record' => $rec_id,
			'shared' => $is_shared,
			'label'  => is_string( $field['label'] ?? null ) ? $field['label'] : '',
		);
		if ( array_key_exists( $key, $filtered ) ) {
			$values[ $key ] = $filtered[ $key ];
		}
	}
	return array(
		'html'   => $rendered,
		'fields' => $fields,
		'values' => $values,
	);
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
					'path'    => array(
						'type'     => 'string',
						'required' => true,
					),
					'instant' => array(
						'type'    => 'string',
						'default' => '',
					),
				),
				'permission_callback' => static function ( WP_REST_Request $request ): bool {
					return null === \SpacePress\Wp\AgentScope::current() && ! empty( Editing::describe( $request['path'] )['editableTsx'] );
				},
				'callback'            => static function ( WP_REST_Request $request ) {
					$path   = $request['path'];
					$route  = AppRouter::instance()?->editable_tsx_route( $path );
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
					$route_path = sp_admin_record_route( $record );
					$instant    = null;
					if ( '1' === (string) $request->get_param( 'instant' ) ) {
						$instant = sp_admin_instant_tsx_payload( (int) $id );
					}
					$response = new WP_REST_Response(
						$record + array(
							'edit'          => sp_admin_url( $route_path ),
							'embedEdit'     => sp_admin_query_url( $route_path ),
							'instantScript' => plugins_url( 'sp/Content/client/instant-edit.js', \SpacePress\Wp\Runtime::file() ),
							'instant'       => $instant,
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
		$links['launch']        = rest_url( 'spacepress-admin/v1/edit-page' );
		$links['path']          = $path;
		$links['nonce']         = wp_create_nonce( 'wp_rest' );
		$links['instantScript'] = plugins_url( 'sp/Content/client/instant-edit.js', \SpacePress\Wp\Runtime::file() );
	} elseif ( null !== $record ) {
		$route_path         = sp_admin_record_route( $record );
		$links['edit']      = sp_admin_url( $route_path );
		$links['embedEdit'] = sp_admin_query_url( $route_path );
		$links['inplace']   = ! empty( $record['inplace'] );
		if ( ! empty( $record['inplace'] ) ) {
			$links['instantScript'] = plugins_url( 'sp/Content/client/instant-edit.js', \SpacePress\Wp\Runtime::file() );
		}
	} elseif ( current_user_can( 'edit_pages' ) && null !== $viewer && AppRouter::instance()?->edited_in_code( $path, $viewer ) ) {
		$links['note'] = EditableTsx::could_open( (string) AppRouter::instance()->route_id( $path ) )
			? __( 'This page is edited in code. To edit its text here, add “export const editable = true” to its page.tsx.' )
			: __( 'This page is edited in code' );
	}
	wp_send_json( $links );
}
