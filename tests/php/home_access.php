<?php

declare(strict_types=1);

/*
 * The home page while its access rule changes (tests/app_router.rs `a_home_page_keeps_answering_when_its_access_changes`):
 * builds of one app installed over each other on one WordPress site. Prints, for each build, what `/` answers
 * a signed-out visitor and a subscriber, WordPress's front page setting, and whether the sitemap lists `/`.
 * From the build named `posts page` on, the site has one, and the number of posts it lists is printed too. For
 * `no home page` it also prints what the posts page's plain address answers.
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
	if ( 'posts page' === $name ) {
		update_option( 'page_for_posts', wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'News', 'post_status' => 'publish' ) ) );
		foreach ( array( 'One', 'Two', 'Three' ) as $title ) {
			wp_insert_post( array( 'post_title' => "Entry $title", 'post_status' => 'publish' ) );
		}
	}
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
	$listed       = array_any(
		array( '/wp-sitemap-posts-page-1.xml', '/wp-sitemap-spacepress-app-pages-1.xml' ),
		static fn ( string $map ): bool => str_contains( wpHttp( $site->url() . $map )['body'], '<loc>' . $site->url() . '/</loc>' )
	);
	$out[ $name ] = array(
		'guest'   => array( $guest[0], $guest[1], null !== $guest[2] && str_contains( $guest[2], 'wp-login.php' ) ),
		'reader'  => array( $reader[0], $reader[1] ),
		'front'   => array( $option( 'show_on_front' ), 0 === $front ? null : (string) $site->scalar( 'SELECT post_status FROM {prefix}posts WHERE ID = ' . $front ) ),
		'sitemap' => $listed,
	);
	if ( (int) $option( 'page_for_posts' ) > 0 ) {
		$out[ $name ]['news'] = substr_count( wpHttp( $site->url() . '/news/' )['body'], '>Entry ' );
		if ( 'no home page' !== $name ) {
			continue;
		}
		$plain                = wpHttp( $site->url() . '/?page_id=' . $option( 'page_for_posts' ) );
		$out[ $name ]['plain'] = array( $plain['status'], str_replace( $site->url(), '', $plain['headers']['location'][0] ?? '' ) );
	}
	$site->stopServer();
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
