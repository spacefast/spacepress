<?php

declare(strict_types=1);

/*
 * The home page while its access rule changes (tests/app_router.rs `a_home_page_keeps_answering_when_its_access_changes`):
 * builds of one app installed over each other on one WordPress site. Prints, for each build, what `/` answers
 * a signed-out visitor and a subscriber, and WordPress's front page setting.
 *
 *   SP_WP_THEMES=1 php tests/php/home_access.php <name>=<wp-content> ...
 */

require __DIR__ . '/wp.php';

$builds = array();
foreach ( array_slice( $argv, 1 ) as $arg ) {
	[$name, $dir]    = explode( '=', $arg, 2 );
	$builds[ $name ] = $dir;
}
$site   = wpSite(
	'home-access',
	array(
		'wpContent' => reset( $builds ),
		'users'     => array( 'reader' => 'subscriber' ),
	)
);
$cookie = 'Cookie: ' . $site->loginCookie( 'reader' );
$app    = glob( $site->dir . '/content/plugins/spacepress-app-*' )[0];
$out    = array();
foreach ( $builds as $name => $dir ) {
	exec( 'rm -rf ' . escapeshellarg( $app ) );
	wpCopy( $dir . '/plugins/' . basename( $app ), $app );
	$site->startServer();
	$get          = static function ( string $path, array $headers = array() ) use ( $site ): array {
		$r = wpHttp( $site->url() . $path, headers: $headers );
		return array( $r['status'], str_contains( $r['body'], '<p>The home page</p>' ), $r['headers']['location'][0] ?? null );
	};
	$guest        = $get( '/' );
	$reader       = $get( '/', array( $cookie ) );
	$option       = static fn ( string $key ): string => (string) $site->scalar( "SELECT option_value FROM {prefix}options WHERE option_name = '$key'" );
	$front        = (int) $option( 'page_on_front' );
	$out[ $name ] = array(
		'guest'   => array( $guest[0], $guest[1], null !== $guest[2] && str_contains( $guest[2], 'wp-login.php' ) ),
		'reader'  => array( $reader[0], $reader[1] ),
		'front'   => array( $option( 'show_on_front' ), 0 === $front ? null : (string) $site->scalar( 'SELECT post_status FROM {prefix}posts WHERE ID = ' . $front ) ),
	);
	$site->stopServer();
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
