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
if ( ! isset( $_SERVER['HTTP_X_OFFLINE'] ) ) {
	define( 'SP_IMAGE_BINARY', getenv( 'SP_TEST_RENDERER' ) );
}
add_filter( 'sp_private_dir', static fn () => dirname( WP_CONTENT_DIR ) . '/private' );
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
check( 'the native card advertises its dimensions', str_contains( $head, 'property="og:image:width" content="1200"' ) && str_contains( $head, 'property="og:image:height" content="630"' ) );
[$offline_status, $offline_head] = $fetch( '/notes/offline/', true );
eq( 'sites without a renderer still serve the page', $offline_status, 200 );
check( 'offline pages omit the dynamic card URL', ! str_contains( $offline_head, '/__sp/og/' ) );
$news = '/__sp/og/news/custom/image';
check( 'route card URL in metadata', str_contains( $fetch( '/news/custom/' )[1], $wp->url() . $news ) );
check( 'route card returns PNG', str_starts_with( $fetch( $news )[1], "\x89PNG\r\n\x1a\n" ) );
eq( 'route card served warm', $fetch( $news, true )[0], 200 );
eq( 'encoded slug', $fetch( '/__sp/og/news/caf%C3%A9/image' )[0], 200 );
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
