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

// Native collection list preload path mirrors @spacepress-admin/schema list().
$preload_schema = array(
	'kinds' => array(
		'articles' => array(
			'primaryKey' => 'id',
			'title'      => 'title',
			'columns'    => array(
				'id'     => array( 'type' => 'integer' ),
				'title'  => array( 'type' => 'text' ),
				'status' => array( 'type' => 'enum', 'enum' => array( 'draft', 'published', 'scheduled' ) ),
			),
			'access'     => array( 'read' => 'anyone', 'update' => 'author' ),
		),
	),
);
$preload_native = array(
	'articles' => array(
		'postType' => 'sp_articles',
		'path'     => '/wp/v2/sp_articles',
		'terms'    => array(),
	),
);
eq(
	'collection preload builds full default query for native collection',
	sp_admin_collection_list_preload_path(
		array( 'path' => '/collections/articles', 'query' => array() ),
		$preload_native,
		array( 'articles' ),
		$preload_schema,
		'admin'
	),
	'/wp/v2/sp_articles?context=view&status=draft%2Cpublish%2Cfuture&per_page=20&page=1&orderby=id&order=desc'
);
eq(
	'collection preload omits draft statuses for subscriber',
	sp_admin_collection_list_preload_path(
		array( 'path' => '/collections/articles', 'query' => array( 'page' => '3', 'search' => 'news' ) ),
		$preload_native,
		array( 'articles' ),
		$preload_schema,
		'subscriber'
	),
	'/wp/v2/sp_articles?context=view&per_page=20&page=3&search=news&orderby=id&order=desc'
);
eq(
	'collection preload skips non-native or unreadable collections',
	array(
		sp_admin_collection_list_preload_path( array( 'path' => '/collections/articles', 'query' => array() ), $preload_native, array(), $preload_schema, 'admin' ),
		sp_admin_collection_list_preload_path( array( 'path' => '/collections/other', 'query' => array() ), $preload_native, array( 'other' ), $preload_schema, 'admin' ),
	),
	array( null, null )
);

// End-to-end render of admin.php for /collections/articles verifies inlined schema, preloaded list, and route modulepreload.
wp_set_current_user( 1 );
$site->plugin()->db()->insert( 'articles', array( 'title' => 'First Article', 'status' => 'published' ) );
require_once ABSPATH . 'wp-admin/includes/admin.php';
$_GET['page']           = 'spacepress-admin';
$_GET['p']              = '/collections/articles';
$_SERVER['REQUEST_URI'] = '/wp-admin/admin.php?page=spacepress-admin&p=%2Fcollections%2Farticles';
ob_start();
require dirname( __DIR__, 2 ) . '/runtime/admin/lib/pages/admin.php';
$admin_html = (string) ob_get_clean();

check( 'admin.php inlines viewer schema in window.spAdmin', str_contains( $admin_html, '"schema":{' ) && str_contains( $admin_html, '"articles":{' ) );
check( 'admin.php preloads initial native collection list with X-WP-Total', str_contains( $admin_html, '/wp/v2/sp_articles?context=view&status=draft%2Cpublish&per_page=20&page=1&orderby=id&order=desc' ) && str_contains( $admin_html, 'X-WP-Total' ) && str_contains( $admin_html, 'First Article' ) );
check( 'admin.php emits modulepreload for active collection-list route', preg_match( '#<link[^>]+rel="modulepreload"[^>]+routes/collection-list/content\.js#', $admin_html ) === 1 );
check( 'admin.php emits modulepreload for schema module on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/schema/index\.js#', $admin_html ) === 1 );
check( 'admin.php does not modulepreload dynamic-only ai-agent on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/ai-agent/index\.js#', $admin_html ) === 0 );
check( 'admin.php does not modulepreload dynamic-only lazy-editor on collection-list', preg_match( '#<link[^>]+rel="modulepreload"[^>]+packages/lazy-editor/index\.js#', $admin_html ) === 0 );

finish( 'admin_boot' );
