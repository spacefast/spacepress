<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$site  = wpSite(
	'admin-boot',
	array(
		'schema'    => array(
			'name'        => 'admin-boot',
			'collections' => array(
				'articles' => array(
					'primaryKey' => 'id',
					'title'      => 'title',
					'wp'         => array( 'postType' => 'sp_articles', 'metaPrefix' => 'sp_', 'fieldKeyPrefix' => 'sp_' ),
					'drafts'     => true,
					'api'        => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'columns'    => array(
						'id'          => array( 'type' => 'integer', 'autoIncrement' => true ),
						'title'       => array( 'type' => 'text', 'notNull' => true ),
						'status'      => array( 'type' => 'text', 'enum' => array( 'draft', 'published' ) ),
						'secretToken' => array( 'type' => 'text', 'hidden' => true ),
						'publishedAt' => array( 'type' => 'timestamp', 'system' => true ),
					),
					'access'     => array(
						'read'   => array( 'role' => 'anyone' ),
						'create' => array( 'role' => 'author' ),
						'update' => array( 'role' => 'author' ),
						'delete' => array( 'role' => 'admin' ),
					),
				),
			),
		),
		'muPlugins' => array( 'admin' => "<?php require_once $admin;" ),
	)
);

function loadedControllers(): array {
	return array_values( array_filter( get_declared_classes(), static fn ( string $class ) => str_starts_with( $class, 'SpacePress_Admin_REST_' ) ) );
}

eq( 'WordPress boots without loading admin REST controllers', loadedControllers(), array() );
eq(
	'core can instantiate the configured attachment controller before REST initializes',
	get_class( get_post_type_object( 'attachment' )->get_rest_controller() ),
	'SpacePress_Admin_REST_Attachments_Controller'
);
eq( 'requesting attachments loads only that controller', loadedControllers(), array( 'SpacePress_Admin_REST_Attachments_Controller' ) );

$routes = rest_get_server()->get_routes();
foreach ( array(
	'/wp/v2/editor/settings'           => 'SpacePress_Admin_REST_Editor_Controller',
	'/wp/v2/field-collections'         => 'SpacePress_Admin_REST_Field_Collections_Controller',
	'/spacepress-admin/v1/view-config' => 'SpacePress_Admin_REST_View_Config_Controller',
	'/wp/v2/plugins'                   => 'SpacePress_Admin_REST_Plugins_Controller',
	'/wp/v2/resolved-template'         => 'SpacePress_Admin_REST_Resolved_Template_Controller',
) as $path => $controller ) {
	eq( "$path uses its admin controller", get_class( $routes[ $path ][0]['callback'][0] ), $controller );
}
$theme_path        = '/wp/v2/themes/(?P<stylesheet>' . WP_REST_Themes_Controller::PATTERN . ')';
$theme_controllers = array_map( static fn ( $endpoint ) => get_class( $endpoint['callback'][0] ), $routes[ $theme_path ] );
eq( 'theme routes include the admin controller', in_array( 'SpacePress_Admin_REST_Themes_Controller', $theme_controllers, true ), true );

// No live-request .htaccess flushing or mod_rewrite_rules regex patching.
eq( 'no mod_rewrite_rules regex filter is registered', has_filter( 'mod_rewrite_rules', 'sp_admin_remove_qsa_flag' ), false );
eq( 'no wp_loaded live-request rewrite flush is registered', has_action( 'wp_loaded', 'sp_admin_persist_rewrite_rule' ), false );
global $wp_rewrite;
eq( 'admin rewrite rule uses standard index.php routing', $wp_rewrite->extra_rules_top[ SP_ADMIN_REWRITE_REGEX ] ?? null, 'index.php?sp_admin_route=$matches[1]' );
eq( 'admin rewrite rule adds no non_wp_rules .htaccess entry', isset( $wp_rewrite->non_wp_rules[ SP_ADMIN_REWRITE_REGEX ] ), false );
eq( 'sp_admin_route query var is registered', in_array( 'sp_admin_route', apply_filters( 'query_vars', array() ), true ), true );

// Deactivating SpacePress Admin removes its rewrite rule from the database without touching .htaccess.
sp_admin_activate();
$rules_after_activate = get_option( 'rewrite_rules' );
eq( 'activation stores admin rewrite rule', $rules_after_activate[ SP_ADMIN_REWRITE_REGEX ] ?? null, 'index.php?sp_admin_route=$matches[1]' );
sp_admin_deactivate();
$rules_after_deactivate = get_option( 'rewrite_rules' );
eq( 'deactivation removes admin rewrite rule from rewrite_rules', isset( $rules_after_deactivate[ SP_ADMIN_REWRITE_REGEX ] ), false );
eq( 'deactivation clears sp_admin_rewrite option', get_option( SP_ADMIN_REWRITE_OPTION ), false );

// Static build/index.php pre-discovery registers routes, widgets, and field collections without glob/json_decode.
global $wp_admin_bar;
require_once ABSPATH . WPINC . '/class-wp-admin-bar.php';
$wp_admin_bar = new WP_Admin_Bar();
$wp_admin_bar->initialize();
do_action( 'sp_admin_init' );
$registered_routes = sp_admin_get_admin_routes();
check( 'sp_admin_init registers pre-discovered routes', count( $registered_routes ) >= 20 );
eq( 'build/index.php pre-discovers built dashboard widgets', count( wp_plugin_build_apps_discover_dashboard_widgets() ), 3 );
check( 'sp_admin_init registers pre-discovered field collections', count( sp_admin_get_all_field_collections() ) >= 1 );

// Initial route parsing & route pattern matching (for initial <link rel="modulepreload">).
eq(
	'sp_admin_initial_route parses query-parameter form with nested query',
	sp_admin_initial_route( '/wp-admin/admin.php?page=spacepress-admin', '/collections/articles?page=2&status=draft&embed=1' ),
	array(
		'path'  => '/collections/articles',
		'query' => array(
			'page'   => '2',
			'status' => 'draft',
		),
	)
);
eq(
	'sp_admin_initial_route parses pretty /wp-admin/new/ URL',
	sp_admin_initial_route( '/wp-admin/new/collections/articles?search=hello&theme=dark', '' ),
	array(
		'path'  => '/collections/articles',
		'query' => array(
			'search' => 'hello',
		),
	)
);
eq(
	'sp_admin_initial_route strips mount prefix from p query parameter',
	sp_admin_initial_route( '/wp-admin/admin.php?page=spacepress-admin', '/wp-admin/new/collections/articles?page=2&embed=1' ),
	array(
		'path'  => '/collections/articles',
		'query' => array(
			'page' => '2',
		),
	)
);
eq(
	'sp_admin_initial_route normalizes bare mount path in p to root',
	sp_admin_initial_route( '/wp-admin/admin.php?page=spacepress-admin', '/wp-admin/new' ),
	array(
		'path'  => '/',
		'query' => array(),
	)
);
eq(
	'sp_admin_route_uses_schema matches only schema-consuming routes',
	array(
		sp_admin_route_uses_schema( '/' ),
		sp_admin_route_uses_schema( '/collections' ),
		sp_admin_route_uses_schema( '/collections/articles' ),
		sp_admin_route_uses_schema( '/globals' ),
		sp_admin_route_uses_schema( '/globals/site' ),
		sp_admin_route_uses_schema( '/settings/general' ),
		sp_admin_route_uses_schema( '/types/post' ),
		sp_admin_route_uses_schema( '/users' ),
	),
	array( true, true, true, true, true, false, false, false )
);
eq(
	'sp_admin_match_route matches collection list route',
	sp_admin_match_route( $registered_routes, '/collections/articles' )['content_module'] ?? null,
	'spacepress-admin-collection-list'
);
eq(
	'sp_admin_match_route matches collection new route',
	sp_admin_match_route( $registered_routes, '/collections/articles/-/new' )['content_module'] ?? null,
	'spacepress-admin-collection-new'
);
eq(
	'sp_admin_match_route prefers literal segment over wildcard param',
	sp_admin_match_route( $registered_routes, '/types/attachment/edit/42' )['path'] ?? null,
	'/types/attachment/edit/$id'
);

// Content-hashed asset filename guard matches Vite/hex hashes and rejects unhashed names.
eq(
	'PublicFiles::is_content_hashed_asset distinguishes hashed and unhashed filenames',
	array(
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app-a1b2c3d4.css' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-assets/main-Bx7kP9_2.js' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-islands/assets/drawer.a1b2c3d4.js' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app.css' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-assets/my-custom-component.js' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app-darkmode.css' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app-MainView.js' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app-abc123.css' ),
		\SpacePress\Wp\PublicFiles::is_content_hashed_asset( 'spacepress-styles/assets/app-a1b2c3d4.html' ),
	),
	array( true, true, true, false, false, false, false, false, false )
);

// Lightweight Kinds::describe_admin skips diagnostic extensions and DB writes while stripping hidden columns.
delete_option( 'sp_runtime_site_id' );
$admin_schema = \SpacePress\Wp\Kinds::describe_admin( $site->plugin() );
eq( 'Kinds::describe_admin omits runtime diagnostics and site payload', array_keys( $admin_schema ), array( 'name', 'kinds', 'globals' ) );
eq( 'Kinds::describe_admin strips hidden columns', isset( $admin_schema['kinds']['articles']['columns']['secretToken'] ), false );
eq( 'Kinds::describe_admin does not mint sp_runtime_site_id option via INSERT IGNORE', get_option( 'sp_runtime_site_id' ), false );

// End-to-end render of admin.php for /collections/articles verifies lightweight inlined schema, no stale collection preload, and route modulepreload.
wp_set_current_user( 1 );
$site->plugin()->db()->insert( 'articles', array( 'title' => 'First Article', 'status' => 'published' ) );
require_once ABSPATH . 'wp-admin/includes/admin.php';
$_GET['page']           = 'spacepress-admin';
$_GET['p']              = '/wp-admin/new/collections/articles';
$_SERVER['REQUEST_URI'] = '/wp-admin/admin.php?page=spacepress-admin&p=%2Fwp-admin%2Fnew%2Fcollections%2Farticles';
ob_start();
require dirname( __DIR__, 2 ) . '/runtime/admin/lib/pages/admin.php';
$admin_html = (string) ob_get_clean();

check( 'admin.php inlines lightweight viewer schema in window.spAdmin', str_contains( $admin_html, '"schema":{' ) && str_contains( $admin_html, '"articles":{' ) && ! str_contains( $admin_html, '"secretToken"' ) );
check( 'admin.php does not run diagnostic describe() or mint sp_runtime_site_id on render', ! str_contains( $admin_html, '"pendingMigrations"' ) && false === get_option( 'sp_runtime_site_id' ) );
check( 'admin.php does not speculatively preload collection list rows in createPreloadingMiddleware', ! str_contains( $admin_html, '/wp/v2/sp_articles?context=view' ) && ! str_contains( $admin_html, 'First Article' ) );
check( 'admin.php emits modulepreload for active collection-list route', preg_match( '#<link[^>]+rel="modulepreload"[^>]+routes/collection-list/content\.js#', $admin_html ) === 1 );
check( 'admin.php emits modulepreload for schema module on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/schema/index\.js#', $admin_html ) === 1 );
check( 'admin.php does not modulepreload dynamic-only ai-agent on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/ai-agent/index\.js#', $admin_html ) === 0 );
check( 'admin.php does not modulepreload dynamic-only lazy-editor on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/lazy-editor/index\.js#', $admin_html ) === 0 );

finish( 'admin_boot' );
