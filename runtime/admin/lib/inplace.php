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
		'prepare'  => '1' === ( $query['prepare'] ?? null ),
	);
}

/**
 * The editor of a page and the state it would load, for a bar that loads it before the click. Null
 * when loading it would create something: only a click may do that.
 *
 * @return array{edit: string, state: string}|null
 */
function sp_admin_prepared_edit( string $path ): ?array {
	$editing = Editing::describe( $path );
	$record  = $editing['current'];
	if ( empty( $record['inplace'] )
		|| ( ! empty( $editing['editableTsx'] ) && ! EditableTsx::opened( (string) AppRouter::instance()->editable_tsx_route( $path ) ) )
		// WordPress creates this post when the editor asks for the theme.
		|| ! isset( WP_Theme_JSON_Resolver::get_user_data_from_wp_global_styles( wp_get_theme() )['ID'] ) ) {
		return null;
	}
	$request = new WP_REST_Request( 'GET', rest_get_route_for_post( $record['id'] ) );
	$request->set_query_params( array( 'context' => 'edit' ) );
	$response = rest_do_request( $request );
	if ( 200 !== $response->get_status() ) {
		return null;
	}
	$data = $response->get_data();
	// Rendered HTML can hold ids that differ each time.
	unset( $data['content']['rendered'], $data['excerpt']['rendered'] );
	$user = wp_get_current_user();

	return array(
		'edit'  => sp_admin_url( sp_admin_record_route( $record ) ),
		'state' => hash(
			'sha256',
			(string) wp_json_encode(
				array(
					SP_ADMIN_VERSION,
					\SpacePress\Wp\Runtime::plugin()->buildHash(),
					$user->ID,
					$user->allcaps,
					get_user_meta( $user->ID, $GLOBALS['wpdb']->get_blog_prefix() . 'persisted_preferences', true ),
					$data,
					wp_get_post_autosave( $record['id'], $user->ID ) ?: null, // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Core answers false for none.
					sp_admin_referenced_posts( get_post( $record['id'] )->post_content ),
					EditableTsx::version(),
				)
			)
		),
	);
}

/**
 * The synced patterns and menus a document shows, which its editor also loads and saves.
 *
 * @return array<int, string>
 */
function sp_admin_referenced_posts( string $content ): array {
	$found = array();
	$queue = array( $content );
	while ( array() !== $queue ) {
		preg_match_all( '/"ref":\s*"?(\d+)/', array_pop( $queue ), $refs );
		foreach ( array_diff( array_map( 'intval', $refs[1] ), array_keys( $found ) ) as $id ) {
			$post         = get_post( $id );
			$found[ $id ] = null === $post ? '' : $post->post_modified_gmt . $post->post_title . $post->post_content;
			$queue[]      = $post->post_content ?? '';
		}
	}
	return $found;
}

/**
 * What the editor reads before it shows the document, in the order it asks. Each one that is missing
 * here is a request of its own, which starts WordPress again.
 *
 * @param array{postId: string, postType: string} $page
 * @return list<string|array{string, string}>
 */
function sp_admin_inplace_preloads( array $page ): array {
	$record = rest_get_route_for_post( (int) $page['postId'] );
	$styles = '/wp/v2/global-styles/' . WP_Theme_JSON_Resolver::get_user_global_styles_post_id();
	return array(
		'/wp/v2/types/' . $page['postType'] . '?context=edit',
		$record . '?context=edit&_embed=author',
		'/wp/v2/themes?context=edit&status=active',
		'/wp/v2/global-styles/themes/' . get_stylesheet() . '?context=view',
		array( $styles, 'OPTIONS' ),
		$styles . '?context=edit',
		'/spacepress-admin/v1/page-canvas/' . $page['postId'],
	);
}

/**
 * Reads them for the page. Reading a page can render it, which may queue its own scripts and styles.
 *
 * @param array{postId: string, postType: string} $page
 * @param array                                   $data What is preloaded already.
 */
function sp_admin_preload_inplace( array $page, array $data ): array {
	global $post, $wp_scripts, $wp_styles, $wp_script_modules;
	$before = array( $post, clone wp_scripts(), clone wp_styles(), clone wp_script_modules() );
	$data   = array_reduce( sp_admin_inplace_preloads( $page ), 'rest_preload_api_request', $data );
	// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Put back, as block_editor_rest_api_preload() does.
	list( $post, $wp_scripts, $wp_styles, $wp_script_modules ) = $before;
	return $data;
}

/**
 * Ask for the editor's files while the admin's own scripts still load, and for each file as soon as
 * its name is known. The editor runs them in order, and would otherwise find them one by one.
 *
 * @param array{postId: string, postType: string} $page
 */
function sp_admin_print_inplace_requests( array $page ): void {
	// The same condition as editorPost() in packages/lazy-editor.
	$query    = str_starts_with( $page['postType'], 'sp_' ) ? array( 'post' => $page['postId'] ) : array();
	$requests = array();
	foreach ( array( 'assets', 'settings' ) as $name ) {
		$requests[ add_query_arg( $query, "/wp/v2/editor/$name" ) ] = add_query_arg( $query + array( '_locale' => 'user' ), rest_url( "wp/v2/editor/$name" ) );
	}
	$script = <<<'JS'
	window.spEditorRequests = Object.fromEntries( Object.entries( %s ).map( ( [ path, url ] ) => {
		const answer = fetch( url, { headers: { 'X-WP-Nonce': %s } } ).then( ( response ) => response.ok ? response.json() : undefined ).catch( () => undefined );
		answer.then( ( data ) => {
			for ( const [ kind, files ] of [ [ 'script', data?.scripts ], [ 'style', data?.styles ] ] ) {
				for ( const file of Object.values( files ?? {} ) ) {
					if ( ! file.src || ( file.media && file.media !== 'all' ) ) continue;
					const link = document.createElement( 'link' );
					link.rel = file.type === 'module' ? 'modulepreload' : 'preload';
					if ( file.type !== 'module' ) link.as = kind;
					link.href = file.src;
					document.head.append( link );
				}
			}
		} );
		return [ path, answer ];
	} ) );
	JS;
	wp_print_inline_script_tag( sprintf( $script, wp_json_encode( $requests, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES ), wp_json_encode( wp_create_nonce( 'wp_rest' ) ) ) );
	wp_add_inline_script(
		'wp-api-fetch',
		<<<'JS'
		wp.apiFetch.use( ( options, next ) => {
			const answer = ( options.method ?? 'GET' ) === 'GET' && window.spEditorRequests[ options.path ];
			if ( ! answer ) return next( options );
			// A later read of the same address asks the server again.
			delete window.spEditorRequests[ options.path ];
			return answer.then( ( data ) => data ?? next( options ) );
		} );
		JS,
		'after'
	);
}

/**
 * An editor that is loaded before anyone asks for it (`prepare=1`) only reads. Until the page around
 * it says that it is shown, everything else it sends waits.
 */
function sp_admin_print_prepared_guard(): void {
	wp_print_inline_script_tag(
		<<<'JS'
		if ( window.parent !== window ) {
			let released = false;
			const reads = ( method, url ) => /^(GET|HEAD|OPTIONS)$/i.test( method )
				// WordPress creates a menu when this one is read.
				? ! /navigation-fallback/.test( url )
				: /wp(\/|%2F)v2\1block-renderer\1/i.test( url );
			window.spPrepared = new Promise( ( resolve ) => {
				window.addEventListener( 'message', function show( event ) {
					if ( event.source !== window.parent || event.data?.type !== 'spacepress:show' ) return;
					window.removeEventListener( 'message', show );
					released = true;
					resolve( Number.isInteger( event.data.block ) ? event.data.block : null );
				} );
			} );
			const send = window.fetch;
			window.fetch = ( input, init ) => {
				const request = input instanceof Request ? input : null;
				if ( released || reads( init?.method ?? request?.method ?? 'GET', request?.url ?? String( input ) ) ) return send( input, init );
				const signal = init?.signal ?? request?.signal;
				return new Promise( ( resolve, reject ) => {
					signal?.addEventListener( 'abort', () => reject( signal.reason ), { once: true } );
					window.spPrepared.then( () => send( input, init ).then( resolve, reject ) );
				} );
			};
			const { open: openRequest, send: sendRequest } = XMLHttpRequest.prototype;
			const waits = new WeakSet();
			XMLHttpRequest.prototype.open = function ( method, url, ...rest ) {
				waits[ reads( method, String( url ) ) ? 'delete' : 'add' ]( this );
				return openRequest.call( this, method, url, ...rest );
			};
			XMLHttpRequest.prototype.send = function ( body ) {
				if ( released || ! waits.has( this ) ) return sendRequest.call( this, body );
				window.spPrepared.then( () => sendRequest.call( this, body ) );
			};
			const beacon = navigator.sendBeacon.bind( navigator );
			navigator.sendBeacon = ( ...args ) => {
				if ( released ) return beacon( ...args );
				window.spPrepared.then( () => beacon( ...args ) );
				return true;
			};
			// Gutenberg also keeps view options in this browser, where its other editors read them.
			const store = Storage.prototype.setItem;
			const stored = new Map();
			Storage.prototype.setItem = function ( key, value ) {
				if ( released || this !== window.localStorage ) return store.call( this, key, value );
				stored.set( key, value );
			};
			window.spPrepared.then( () => stored.forEach( ( value, key ) => store.call( window.localStorage, key, value ) ) );
			// A lost script leaves the editor blank, and a module that failed to preload is not asked for again.
			// The click then loads the editor anew.
			const lost = ( event ) => {
				window.spPreparedLost ||= event.type === 'unhandledrejection' || Boolean( event.target?.matches?.( 'script, link[rel="modulepreload"]' ) );
			};
			window.addEventListener( 'error', lost, true );
			window.addEventListener( 'unhandledrejection', lost );
			// Nobody has seen this document, so it never keeps the page from closing.
			window.addEventListener( 'beforeunload', ( event ) => {
				if ( ! released ) event.stopImmediatePropagation();
			}, true );
			// The page may have shown the frame before this document could hear it.
			window.parent.postMessage( { type: 'spacepress:prepared' }, window.location.origin );
		}
		JS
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

add_action(
	'rest_api_init',
	static function () {
		$edit_page_args = array(
			'path' => array(
				'type'     => 'string',
				'required' => true,
			),
		);
		// Discovery is a read. Only an explicit launch creates the private revision history.
		register_rest_route(
			'spacepress-admin/v1',
			'/edit-page',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'args'                => $edit_page_args,
				'permission_callback' => static fn (): bool => is_user_logged_in() && null === \SpacePress\Wp\AgentScope::current(),
				'callback'            => static function ( WP_REST_Request $request ): WP_REST_Response {
					$response = new WP_REST_Response( sp_admin_prepared_edit( $request['path'] ) );
					$response->header( 'Cache-Control', 'private, no-store' );
					return $response;
				},
			)
		);
		register_rest_route(
			'spacepress-admin/v1',
			'/edit-page',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'args'                => $edit_page_args,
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
					return new WP_REST_Response( $record + array( 'edit' => sp_admin_url( sp_admin_record_route( $record ) ) ) );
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
	} elseif ( null !== $record ) {
		$links['edit']    = sp_admin_url( sp_admin_record_route( $record ) );
		$links['inplace'] = ! empty( $record['inplace'] );
	} elseif ( current_user_can( 'edit_pages' ) && null !== $viewer && AppRouter::instance()?->edited_in_code( $path, $viewer ) ) {
		$links['note'] = EditableTsx::could_open( (string) AppRouter::instance()->route_id( $path ) )
			? __( 'This page is edited in code. To edit its text here, add “export const editable = true” to its page.tsx.' )
			: __( 'This page is edited in code' );
	}
	if ( isset( $links['launch'] ) || ! empty( $links['inplace'] ) ) {
		$links['path']    = $path;
		$links['nonce']   = wp_create_nonce( 'wp_rest' );
		$links['lookup']  = add_query_arg( 'path', rawurlencode( $path ), rest_url( 'spacepress-admin/v1/edit-page' ) );
		$links['prepare'] = add_query_arg( 'ver', SP_ADMIN_VERSION, SP_ADMIN_PLUGIN_URL . 'prepare-editor.js' );
	}
	wp_send_json( $links );
}
