<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$site = wpSite( 'route-ids', array( 'wpContent' => $argv[1] ) );
$site->actAs( null );
$pages = static function (): array {
	\SpacePress\Wp\RoutePages::instance()?->reconcile();

	$out = array();
	foreach ( get_posts(
		array(
			'post_type'        => 'page',
			'post_status'      => array( 'publish', 'private', 'draft', 'trash' ),
			'numberposts'      => -1,
			'orderby'          => 'ID',
			'order'            => 'ASC',
			'suppress_filters' => true,
		)
	) as $post ) {
		$route = get_post_meta( $post->ID, '_sp_route', true );
		if ( '' !== $route ) {
			$out[ $post->post_title ] = array(
				'id'     => $post->ID,
				'status' => $post->post_status,
				'link'   => wp_make_link_relative( get_permalink( $post ) ),
			);
		}
	}
	ksort( $out );
	return $out;
};
$site->startServer();
$url = $site->url();
$get = static fn ( string $path ): int => (int) ( function () use ( $url, $path ) {
$ch = curl_init( $url . $path );
curl_setopt_array( $ch, array( CURLOPT_RETURNTRANSFER => true ) );
curl_exec( $ch );
return curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );
} )();
$out          = array( 'first served' => array( $get( '/about/' ), $get( '/colophon/' ) ) );
$out['first'] = $pages();
$app          = glob( $site->dir . '/content/plugins/spacepress-app-*' )[0];
$site->stopServer();
exec( 'rm -rf ' . escapeshellarg( $app ) );
wpCopy( $argv[2] . '/plugins/' . basename( $app ), $app );
$site->startServer();
$url                  = $site->url();
$out['second served'] = array( $get( '/company/about/' ), $get( '/company/colophon/' ), $get( '/about/' ), $get( '/colophon/' ) );
$out['second'] = $pages();
foreach ( $out['second'] as $title => $page ) {
	$ch = curl_init( $url . '/?page_id=' . $page['id'] );
	curl_setopt_array( $ch, array( CURLOPT_RETURNTRANSFER => true ) );
	curl_exec( $ch );
	$out['second'][ $title ]['link'] = wp_make_link_relative( (string) curl_getinfo( $ch, CURLINFO_REDIRECT_URL ) );
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
