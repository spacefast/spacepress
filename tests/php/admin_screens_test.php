<?php

declare(strict_types=1);

/*
 * Admin screen `data` (runtime/admin/lib/screens.php): a compiled `adminScreen()` declares it as a
 * string or a list of strings, and `GET spacepress-admin/v1/screens/<id>` returns those as they are.
 * Only a Closure, which only PHP code can register, is called per request.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$probe = <<<'PHP'
<?php
// Records each call, so a test can tell a declared name from a function that ran.
final class AdminScreenProbe {
	public static array $calls = array();
	public static function leak(): string {
		self::$calls[] = 'leak';
		return 'leaked';
	}
}
function admin_screen_probe(): string {
	AdminScreenProbe::$calls[] = 'function';
	return 'leaked';
}
add_action(
	'sp_admin_screens',
	static function (): void {
		sp_admin_register_screen(
			'computed',
			array(
				'title' => 'Computed',
				'view'  => array( 'ability' => 'core/get-site-info' ),
				'data'  => static fn (): array => array( 'Signed in as ' . wp_get_current_user()->user_login . '.' ),
			)
		);
	}
);
PHP;

$view = array( 'ability' => 'core/get-site-info' );
// The declarations as the compiler writes them into schema.php (src/admin_screen.rs).
$screens = array(
	'function'      => array( 'title' => 'Function', 'capability' => 'manage_options', 'view' => $view, 'data' => 'admin_screen_probe' ),
	'getenv'        => array( 'title' => 'Environment', 'capability' => 'manage_options', 'view' => $view, 'data' => 'getenv' ),
	'static-string' => array( 'title' => 'Static string', 'capability' => 'manage_options', 'view' => $view, 'data' => 'AdminScreenProbe::leak' ),
	'static-pair'   => array( 'title' => 'Static pair', 'capability' => 'manage_options', 'view' => $view, 'data' => array( 'AdminScreenProbe', 'leak' ) ),
	'summary'       => array( 'title' => 'Summary', 'capability' => 'manage_options', 'view' => $view, 'data' => array( 'Shipping runs at 4pm.' ) ),
);
$site = wpSite(
	'admin-screens',
	array(
		'schema'    => array(
			'name'        => 'admin-screens',
			'collections' => array(),
			'screens'     => $screens,
		),
		'muPlugins' => array(
			'admin' => "<?php require_once $admin;",
			'probe' => $probe,
		),
	)
);
$site->addUser( 'owner', 'administrator' );

function screen( WpSite $site, string $id ): array {
	$site->actAs( 'owner' );
	try {
		$response = rest_do_request( new WP_REST_Request( 'GET', "/spacepress-admin/v1/screens/$id" ) );
	} finally {
		$site->actAs( null );
	}
	eq( "$id: the declaration is served", $response->get_status(), 200 );
	return $response->get_data();
}

foreach ( $screens as $id => $declared ) {
	eq( "$id: compiled data comes back as declared", screen( $site, $id )['data'], $declared['data'] );
}
eq( 'no declared name ran as a function', AdminScreenProbe::$calls, array() );
eq(
	'a Closure from PHP is still computed for the current request',
	screen( $site, 'computed' )['data'],
	array( 'Signed in as owner.' )
);
finish( 'admin_screens' );
