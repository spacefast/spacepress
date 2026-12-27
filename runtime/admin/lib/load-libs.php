<?php
/**
 * SpacePress Admin load Libraries.
 *
 * This file loads all the libraries and registration needed for SpacePress Admin.
 * Loaded for the admin page and for REST requests alike.
 *
 * @package SpacePress_Admin
 */

define( 'SP_ADMIN_PLUGIN_DIR', plugin_dir_path( __DIR__ ) );
define( 'SP_ADMIN_PLUGIN_URL', plugin_dir_url( __DIR__ ) );

// Registration APIs.
require_once __DIR__ . '/api/dashboard-context.php';
require_once __DIR__ . '/api/dashboard-widgets.php';
require_once __DIR__ . '/api/dashboard-layout.php';
require_once __DIR__ . '/api/field-collections.php';
require_once __DIR__ . '/api/view-config.php';
require_once __DIR__ . '/view-configs.php';
require_once __DIR__ . '/api/menu-items.php';
require_once __DIR__ . '/api/init-modules.php';
require_once __DIR__ . '/api/routes.php';

// Core and plugins can request a controller before REST initializes (for example, for attachments).
spl_autoload_register(
	static function ( $class ) {
		static $files = array(
			'spacepress_admin_rest_attachments_controller' => 'class-spacepress-admin-rest-attachments-controller.php',
			'spacepress_admin_rest_field_collections_controller' => 'class-spacepress-admin-rest-field-collections-controller.php',
			'spacepress_admin_rest_view_config_controller' => 'class-spacepress-admin-rest-view-config-controller.php',
			'spacepress_admin_rest_editor_controller'      => 'class-spacepress-admin-rest-editor-controller.php',
			'spacepress_admin_rest_plugins_controller'     => 'class-spacepress-admin-rest-plugins-controller.php',
		);
		$key          = strtolower( $class );
		if ( isset( $files[ $key ] ) ) {
			require_once __DIR__ . '/rest-api/' . $files[ $key ];
		}
	}
);

add_action(
	'rest_api_init',
	static function () {
		( new SpacePress_Admin_REST_Field_Collections_Controller() )->register_routes();
		( new SpacePress_Admin_REST_View_Config_Controller() )->register_routes();
		( new SpacePress_Admin_REST_Editor_Controller() )->register_routes();
	}
);
require_once __DIR__ . '/rest-api/core-rest-api-overrides.php';

add_action(
	'rest_api_init',
	static function () {
		( new SpacePress_Admin_REST_Plugins_Controller() )->register_routes();
	}
);
require_once __DIR__ . '/rest-api/plugins-rest-api-overrides.php';

/*
 * The front end loads one stylesheet for each core block a page uses. The editor needs them all, so
 * that asked for over 300 files. WordPress decides this before `init` and only exempts wp-admin
 * pages, so these two REST requests are recognized by their address.
 */
add_filter(
	'should_load_separate_core_block_assets',
	static function ( $separate ) {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended,WordPress.Security.ValidatedSanitizedInput -- Compared, never stored or printed.
		$route = $_GET['rest_route'] ?? wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH );
		return $separate && ! ( is_string( $route ) && preg_match( '~/wp/v2/editor/(?:assets|settings)/?$~', $route ) );
	},
	100
);

// Core Entities overrides.
require_once __DIR__ . '/post.php';
require_once __DIR__ . '/taxonomies.php';
require_once __DIR__ . '/taxonomy-hierarchy.php';
require_once __DIR__ . '/site-preview.php';

// i18n support in SpacePress Admin.
require_once __DIR__ . '/i18n.php';

// Users: app users and Space members on wp_users, their account actions, and embed mode.
require_once __DIR__ . '/users.php';
require_once __DIR__ . '/inplace.php';
require_once __DIR__ . '/new-from-page.php';
require_once __DIR__ . '/reviews.php';
require_once __DIR__ . '/together.php';

// Classic wp-admin pages framed in SpacePress Admin (/classic/<slug>), and developer mode.
require_once __DIR__ . '/classic-route.php';

// Default SpacePress Admin menu registration.
require_once __DIR__ . '/spacepress-admin-menu.php';
require_once __DIR__ . '/menu.php';
require_once __DIR__ . '/home.php';

// Screens declared once for both admins.
require_once __DIR__ . '/screens.php';

// Composable dashboards and declarative widgets.
require_once __DIR__ . '/dashboards.php';

/**
 * Load the generated build entry point (`build/index.php`) on demand.
 * Its callbacks register admin routes, modules, widgets, and field collections on `sp_admin_init`
 * (or when a classic screen or field-collections caller needs them), avoiding parsing the build
 * manifest and 68 field definition files on frontend SSR and non-admin REST requests.
 */
function sp_admin_load_build_index() {
	static $loaded = false;
	if ( $loaded ) {
		return;
	}
	$loaded = true;
	if ( is_file( __DIR__ . '/../build/index.php' ) ) {
		require_once __DIR__ . '/../build/index.php';
		// Field collections are loaded lazily on demand in field-collections.php; remove the
		// eager rest_api_init hook and route sp_admin_init through the idempotent loader.
		remove_action( 'rest_api_init', 'wp_plugin_build_apps_register_field_collections', 20 );
		remove_action( 'sp_admin_init', 'wp_plugin_build_apps_register_field_collections', 20 );
		add_action( 'sp_admin_init', 'sp_admin_ensure_field_collections', 20 );
	}
}
add_action( 'sp_admin_init', 'sp_admin_load_build_index', 1 );

/**
 * The boot module's asset file from the committed module build: the classic scripts it needs
 * and its version.
 *
 * @return array{dependencies: string[], version: string}
 */
function sp_admin_boot_asset() {
	$file = SP_ADMIN_PLUGIN_DIR . 'build/packages/boot/index.asset.php';
	return is_file( $file )
		? include $file
		: array(
			'dependencies' => array(),
			'version'      => SP_ADMIN_VERSION,
		);
}
