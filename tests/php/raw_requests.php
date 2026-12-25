<?php

declare(strict_types=1);

/*
 * Sends requests byte for byte, also ones no HTTP client writes (tests/app_router.rs `a_proxy_decides_about_the_address_that_is_shown`).
 * Reads [request, ...] as JSON from standard input. `@host` is the site's host and `{id}` the post at /plan/. Prints for
 * each one [status, Location, whether something secret is in the answer, the page's first paragraph].
 *
 *   SP_WP_THEMES=1 php tests/php/raw_requests.php <wp-content dir> < requests.json
 */

require __DIR__ . '/wp.php';

$requests = json_decode( (string) stream_get_contents( STDIN ), true, 512, JSON_THROW_ON_ERROR );
$site     = wpSite( 'raw-requests', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url  = $site->url();
$host = substr( $url, strlen( 'http://' ) );
wpHttp( "$url/", 'GET' ); // The first request stores the app's Pages.
wp_set_current_user( 1 );
$id  = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_title'   => 'Hushed plan',
		'post_name'    => 'plan',
		'post_status'  => 'publish',
		'post_content' => 'hushed words',
	)
);
$out = array();
foreach ( $requests as $request ) {
	$socket = stream_socket_client( "tcp://$host", $code, $message, 5 );
	stream_set_timeout( $socket, 20 );
	fwrite( $socket, str_replace( array( '@host', '{id}' ), array( $host, (string) $id ), $request ) );
	[$head, $body] = array_pad( explode( "\r\n\r\n", (string) stream_get_contents( $socket ), 2 ), 2, '' );
	fclose( $socket );
	preg_match( '/^location: (.*?)\r?$/im', $head, $location );
	preg_match( '#<p\b[^>]*>(.*?)</p>#s', $body, $text );
	$out[] = array( (int) substr( $head, 9, 3 ), str_replace( $url, '', $location[1] ?? '' ), false !== stripos( $body . ( $location[1] ?? '' ), 'hushed' ), $text[1] ?? '' );
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE ), "\n";
$site->destroy();
