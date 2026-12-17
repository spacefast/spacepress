<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$wp = wpSite(
	'managed-cards',
	array(
		'wpContent' => $argv[1],
		'base'      => '/blog',
		'muPlugins' => array(
			'host' => <<<'PLUGIN'
<?php
define( 'SP_IMAGE_BINARY', getenv( 'SP_TEST_RENDERER' ) );
add_filter( 'sp_private_dir', static fn () => dirname( WP_CONTENT_DIR ) . '/private' );
if ( isset( $_SERVER['HTTP_X_OFFLINE'] ) ) {
	add_filter( 'sp_render_image', '__return_false' );
}
PLUGIN,
		),
	)
);
$wp->startServer();
$fetch = static function ( string $path, bool $offline = false ) use ( $wp ): array {
	$request = curl_init( $wp->url() . $path );
	curl_setopt( $request, CURLOPT_RETURNTRANSFER, true );
	curl_setopt( $request, CURLOPT_TIMEOUT, 15 );
	if ( $offline ) {
		curl_setopt( $request, CURLOPT_HTTPHEADER, array( 'X-Offline: yes' ) );
	}
	$body = curl_exec( $request );
	return array( curl_getinfo( $request, CURLINFO_RESPONSE_CODE ), $body );
};
$image = '/__sp/og/notes/hello/image';
$head = $fetch( '/notes/hello/' )[1];
check( 'inherited card URL includes the home subdirectory', str_contains( $head, $wp->url() . $image ) );
check( 'native renderer has known image type', str_contains( $head, 'property="og:image:type" content="image/png"' ) );
$filtered = $fetch( '/notes/filtered/', true )[1];
check( 'unknown renderer metadata keeps only the address', str_contains( $filtered, $wp->url() . '/__sp/og/notes/filtered/image' ) && ! str_contains( $filtered, 'property="og:image:' ) );
$custom = '/cards/custom/image';
check( 'custom image URL in metadata', str_contains( $fetch( '/news/custom/' )[1], $wp->url() . $custom ) );
check( 'custom image wins over a public file', str_starts_with( $fetch( $custom )[1], "\x89PNG\r\n\x1a\n" ) );
check( 'no link shadows the managed route', ! is_link( $wp->dir . '/public-root' . $custom ) );
check( 'no directory shadows the managed route', ! is_dir( $wp->dir . '/public-root/cards/nested/image' ) );
eq( 'public children remain reachable', $fetch( '/cards/nested/image/notes.txt' ), array( 200, 'public notes' ) );
eq( 'custom card served warm', $fetch( $custom, true )[0], 200 );
eq( 'no alternative card address', $fetch( '/__sp/og/news/custom/image' )[0], 404 );
eq( 'encoded slug', $fetch( '/cards/caf%C3%A9/image' )[0], 200 );
$manual = $fetch( '/notes/manual/' )[1];
check( 'explicit page image overrides the inherited template', str_contains( $manual, '/custom.png' ) && ! str_contains( $manual, '/__sp/og/' ) );
eq( 'missing source', $fetch( '/__sp/og/notes/missing/image' )[0], 404 );
eq( 'guarded source', $fetch( '/__sp/og/notes/private/image' )[0], 404 );
[$status, $png] = $fetch( $image );
eq( 'card rendered', $status, 200 );
check( 'native renderer returned a PNG', str_starts_with( $png, "\x89PNG\r\n\x1a\n" ) );
[$index_status, $index_png] = $fetch( '/__sp/og/notes/image' );
eq( 'index card rendered', $index_status, 200 );
check( 'the inherited card receives the slug', $index_png !== $png );
check( 'missing slug uses the fallback', $fetch( '/__sp/og/notes/all/image' ) === array( 200, $index_png ) );
check( 'warm card bypasses the renderer', $fetch( $image, true ) === array( 200, $png ) );
update_option( 'cardtest_notice', 'New notice' );
\SpacePress\Wp\Purges::flush();
eq( 'a write to a card-only option evicts the card', $fetch( $image, true )[0], 503 );
[$status, $next] = $fetch( $image );
eq( 'card regenerated', $status, 200 );
check( 'new option is visible', $next !== $png );
finish( 'managed_cards' );
