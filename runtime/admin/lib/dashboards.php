<?php
/**
 * Composable dashboards and widgets for SpacePress Admin.
 *
 * Replaces upstream stub demonstration widgets with real SpacePress widgets and registers
 * declarative `adminWidget()` and `adminDashboard()` exports from the active app.
 *
 * @package SpacePress_Admin
 */

global $sp_admin_declarative_widgets, $sp_admin_dashboards;
$sp_admin_declarative_widgets = array();
$sp_admin_dashboards          = array();

/**
 * Register a declarative widget (`adminWidget()`).
 *
 * @param string $id   Kebab-case widget id.
 * @param array  $args Widget declaration.
 */
function sp_admin_register_declarative_widget( $id, $args ) {
	global $sp_admin_declarative_widgets;
	if ( ! is_string( $id ) || '' === $id || ! is_array( $args ) ) {
		return;
	}
	$sp_admin_declarative_widgets[ $id ] = array_merge(
		array(
			'id'         => $id,
			'type'       => 'sp-widget/' . $id,
			'title'      => $id,
			'capability' => 'manage_options',
			'display'    => 'summary',
		),
		$args
	);
}

/**
 * Register a custom dashboard (`adminDashboard()`).
 *
 * @param string $id   Kebab-case dashboard id.
 * @param array  $args Dashboard declaration.
 */
function sp_admin_register_dashboard( $id, $args ) {
	global $sp_admin_dashboards;
	if ( ! is_string( $id ) || '' === $id || ! is_array( $args ) ) {
		return;
	}
	$sp_admin_dashboards[ $id ] = array_merge(
		array(
			'id'          => $id,
			'title'       => $id,
			'description' => '',
			'capability'  => 'manage_options',
			'home'        => false,
			'menu'        => array(),
			'widgets'     => array(),
		),
		$args,
		array( 'id' => $id )
	);
}

/**
 * Collect declarative widgets and dashboards once per request.
 */
function sp_admin_collect_dashboards() {
	static $collected = false;
	if ( ! $collected && did_action( 'init' ) ) {
		$collected = true;
		do_action( 'sp_admin_dashboards' );
	}
}

/**
 * The entries the current user may view, by each entry's `capability`.
 *
 * @param array $items Declared widgets or dashboards.
 * @return array<int, array>
 */
function sp_admin_viewable( array $items ) {
	return array_values(
		array_filter(
			$items,
			static fn ( $item ) => current_user_can( (string) ( $item['capability'] ?? 'manage_options' ) )
		)
	);
}

/**
 * Declarative widgets the current user may view.
 *
 * @return array<int, array>
 */
function sp_admin_get_declarative_widgets() {
	global $sp_admin_declarative_widgets;
	sp_admin_collect_dashboards();
	return sp_admin_viewable( $sp_admin_declarative_widgets );
}

/**
 * Custom dashboards the current user may view.
 *
 * @return array<int, array>
 */
function sp_admin_get_dashboards() {
	global $sp_admin_dashboards;
	sp_admin_collect_dashboards();
	return sp_admin_viewable( $sp_admin_dashboards );
}

/**
 * Remove upstream example/stub demonstration widgets (`core-weather`, `core-quick-stats`,
 * `core-recent-posts`) from the active widget list so only real SpacePress & custom widgets appear.
 */
add_filter(
	'sp_admin_registered_widgets',
	static function ( $widgets ) {
		$stubs = array( 'core-weather', 'core-quick-stats', 'core-recent-posts', 'core/weather', 'core/quick-stats', 'core/recent-posts' );
		return array_values(
			array_filter(
				(array) $widgets,
				static fn ( $w ) => ! in_array( (string) ( $w['name'] ?? '' ), $stubs, true )
			)
		);
	},
	20
);

/**
 * Build the default Home (`/`) dashboard widget layout from the active app's capabilities and schema.
 * An `adminDashboard({ home: true })` declaration overrides this default when the viewer may open it.
 */
add_filter(
	'sp_admin_dashboard_widgets',
	static function ( $committed ) {
		if ( is_array( $committed ) && ! empty( $committed ) ) {
			return $committed;
		}
		foreach ( sp_admin_get_dashboards() as $dashboard ) {
			if ( ! empty( $dashboard['home'] ) && ! empty( $dashboard['widgets'] ) ) {
				return $dashboard['widgets'];
			}
		}

		$layout = array();
		$widget = static function ( $uid, $type ) use ( &$layout ) {
			$layout[] = array(
				'uid'    => $uid,
				'type'   => $type,
				'width'  => 2,
				'height' => 2,
				'order'  => count( $layout ),
			);
		};

		$can_edit = current_user_can( 'edit_posts' );
		$plugin   = class_exists( '\\SpacePress\\Wp\\Runtime' ) ? \SpacePress\Wp\Runtime::plugin() : null;

		// Editors always see content; only other viewers need the readable collections walk.
		if ( $can_edit || ( function_exists( 'sp_admin_navigation' ) && ! empty( sp_admin_navigation() ) ) ) {
			$widget( 'sp-default-content-overview', 'sp/content-overview' );
			$widget( 'sp-default-recent-activity', 'sp/recent-activity' );
		}

		if ( $can_edit ) {
			$widget( 'sp-default-drafts-queue', 'sp/drafts-queue' );
		}

		if ( $plugin && $plugin->schema->commerce() !== null && current_user_can( 'manage_options' ) ) {
			$widget( 'sp-default-store-pulse', 'sp/store-pulse' );
		}

		if ( current_user_can( 'manage_options' ) ) {
			$widget( 'sp-default-app-status', 'sp/app-status' );
		}

		return $layout;
	},
	10
);

/**
 * Register custom non-home dashboards in the sidebar under `Home`.
 */
add_action(
	'sp_admin_init',
	static function () {
		$pos = 20;
		foreach ( sp_admin_get_dashboards() as $dashboard ) {
			if ( ! empty( $dashboard['home'] ) || false === ( $dashboard['menu'] ?? array() ) ) {
				continue;
			}
			$menu = is_array( $dashboard['menu'] ?? null ) ? $dashboard['menu'] : array();
			sp_admin_register_menu_item(
				'dashboard-' . $dashboard['id'],
				array(
					'to'       => '/dashboards/' . rawurlencode( $dashboard['id'] ),
					'label'    => (string) $dashboard['title'],
					'icon'     => $menu['icon'] ?? 'chartBar',
					'section'  => $menu['section'] ?? 'home',
					'position' => $pos++,
				)
			);
		}
	},
	12
);
