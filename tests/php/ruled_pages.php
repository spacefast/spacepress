<?php

declare(strict_types=1);

/*
 * Prebuilt pages of an app with a proxy (tests/app_router.rs `a_rewrite_never_ends_up_in_a_prebuilt_file`). Prints the
 * files the build stored, and what each address answered.
 *
 *   SP_WP_THEMES=1 php tests/php/ruled_pages.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite( 'ruled-pages', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url = $site->url();
wpHttp( "$url/", 'GET' );
add_filter( 'sp_prebuild_url', static fn ( string $address ): string => preg_replace( '#^https?://[^/]+#', $url, $address ) );
\SpacePress\Render\Prebuilt::build();
$files = array_map( basename( ... ), glob( \SpacePress\Render\Prebuilt::dir() . '/*' ) );
sort( $files );
$out = array( 'files' => $files );
foreach ( array( '/saved', '/saved?gclid=1', '/kept' ) as $path ) {
	foreach ( array( '', 'pass=yes' ) as $cookie ) {
		$r = wpHttp( $url . $path, 'GET', '' === $cookie ? array() : array( "Cookie: $cookie" ) );
		preg_match( '#<p\b[^>]*>(.*?)</p>#s', $r['body'], $text );
		$out[ trim( "$path $cookie" ) ] = array( $text[1] ?? '', $r['headers']['cache-control'][0] ?? '', isset( $r['headers']['x-spacepress-prebuilt'] ) );
	}
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
$site->destroy();
