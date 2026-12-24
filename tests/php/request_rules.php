<?php

declare(strict_types=1);

/*
 * The config's headers, redirects, rewrites and trailingSlash over HTTP (tests/app_router.rs
 * `request_rules_answer_as_nextjs_does`). Reads [[path, headers], ...] as JSON from standard input and
 * prints "path headers" => [status, location, X-Slug, X-Frame-Options, Cache-Control's first word, text].
 *
 *   SP_WP_THEMES=1 php tests/php/request_rules.php <wp-content dir> < requests.json
 */

require __DIR__ . '/wp.php';

$requests = json_decode( (string) stream_get_contents( STDIN ), true, 512, JSON_THROW_ON_ERROR );
$site     = wpSite( 'request-rules', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url  = $site->url();
$seen = array();
foreach ( $requests as [$path, $headers] ) {
	$r    = wpHttp( $url . $path, 'GET', $headers, null, 30, array( CURLOPT_PATH_AS_IS => true ) );
	$head = static fn ( string $name ): ?string => isset( $r['headers'][ $name ] ) ? implode( ' + ', $r['headers'][ $name ] ) : null;
	preg_match( '#<(?:p|h1)>(.*?)</(?:p|h1)>#s', $r['body'], $text );
	preg_match( '#rel="canonical" href="([^"]*)"#', $r['body'], $canonical );
	$seen[ trim( $path . ' ' . implode( ' ', $headers ) ) ] = array(
		$r['status'],
		$head( 'location' ),
		$head( 'x-slug' ),
		$head( 'x-frame-options' ),
		explode( ',', (string) $head( 'cache-control' ) )[0],
		str_replace( $url, '', $text[1] ?? trim( substr( strip_tags( $r['body'] ), 0, 60 ) ) ),
		str_replace( $url, '', $canonical[1] ?? '' ),
	);
}
$seen['lists'] = '';
foreach ( array( '/llms.txt', '/wp-sitemap.xml', '/wp-sitemap-spacepress-app-pages-1.xml', '/markdown-export.json', '/wp-json/wp/v2/search?search=hidden', '/wp-json/wp/v2/pages?search=hidden' ) as $list ) {
	$seen['lists'] .= wpHttp( $url . $list )['body'];
}
echo json_encode( $seen, JSON_UNESCAPED_SLASHES ), "\n";
$site->destroy();
