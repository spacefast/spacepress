<?php

declare(strict_types=1);

/*
 * Asks a built project over HTTP and prints what it answered (tests/app_router.rs `ask`). Reads
 * [[path, header, method], ...] as JSON from standard input. `{id}` in a path asks for every stored post.
 * Prints "path header" => { status, headers, text: the page's first paragraph, canonical, body }.
 *
 *   SP_WP_THEMES=1 php tests/php/ask.php <wp-content dir> < requests.json
 */

require __DIR__ . '/wp.php';

$requests = json_decode( (string) stream_get_contents( STDIN ), true, 512, JSON_THROW_ON_ERROR );
$site     = wpSite( 'ask', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url  = $site->url();
$ask  = static function ( string $path, string $header, string $method ) use ( $url ): array {
	$r = wpHttp( $url . $path, $method, '' === $header ? array() : array( $header ), 'POST' === $method ? '' : null, 30, array( CURLOPT_PATH_AS_IS => true ) );
	preg_match( '#<(?:p|h1)\b[^>]*>(.*?)</(?:p|h1)>#s', $r['body'], $text );
	preg_match( '#rel="canonical" href="([^"]*)"#', $r['body'], $canonical );
	return array(
		'status'    => $r['status'],
		'headers'   => str_replace( $url, '', array_map( static fn ( array $lines ): string => implode( ' + ', $lines ), $r['headers'] ) ),
		'text'      => str_replace( $url, '', $text[1] ?? trim( substr( strip_tags( $r['body'] ), 0, 80 ) ) ),
		'canonical' => str_replace( $url, '', $canonical[1] ?? '' ),
		'body'      => $r['body'],
	);
};
$ask( '/', '', 'GET' ); // The first request stores the app's Pages.
global $wpdb;
$last = (int) $wpdb->get_var( "SELECT MAX(ID) FROM {$wpdb->posts}" );
$seen = array();
foreach ( $requests as [$path, $header, $method] ) {
	$ids   = str_contains( $path, '{id}' ) ? range( 1, $last ) : array( 0 );
	$found = array_map( static fn ( int $id ): array => $ask( str_replace( '{id}', (string) $id, $path ), $header, $method ), $ids );
	$first = $found[0];
	$first['body'] = implode( "\n", array_column( $found, 'body' ) );
	$seen[ trim( "$path $header" ) ] = $first;
}
echo json_encode( $seen, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE | JSON_FORCE_OBJECT ), "\n";
$site->destroy();
