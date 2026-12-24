<?php

declare(strict_types=1);

/*
 * Serves a `spacepress build` artifact on WordPress-on-SQLite with the theme front end on, for a browser
 * test (tests/app_router.rs `client_components_hydrate_in_the_browser`). Prints one JSON line
 * ({url}) and serves until killed. SP_WP_SCRIPT_DEBUG=1 is passed through to the server.
 *
 * With a seed records directory (what a hosted compile writes for synced files), the site is
 * seeded from it first, as a publish seeds it.
 *
 * SP_WP_IDENTITY=1 activates spacepress-identity too. SP_WP_POSTS=1: the site had posts before the app.
 *
 *   SP_WP_THEMES=1 php tests/php/serve_built.php <wp-content dir> [seed records dir]
 */

require __DIR__ . '/wp.php';

// SP_SERVE_MU names a must-use plugin a browser test needs on the server (its test hooks).
$mu   = getenv( 'SP_SERVE_MU' );
$site = wpSite( 'serve-built', array( 'wpContent' => $argv[1], 'identity' => getenv( 'SP_WP_IDENTITY' ) === '1', 'posts' => getenv( 'SP_WP_POSTS' ) === '1' ) + ( is_string( $mu ) && is_file( $mu ) ? array( 'muPlugins' => array( 'test' => (string) file_get_contents( $mu ) ) ) : array() ) );
if ( isset( $argv[2] ) ) {
	\SpacePress\Sync\Seed::run( \SpacePress\Wp\Runtime::plugin(), $argv[2] );
}
// WordPress requests its own site during a page load (Action Scheduler's queue, which prerenders
// pages over HTTP): with one worker that request waits for itself until it times out.
$site->startServer( 4 );
echo json_encode( array( 'url' => $site->url() ) ), "\n";
wpServeUntilKilled( $site );
