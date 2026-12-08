<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$site = wpSite( 'script-versions', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url  = $site->url();
$body = (string) file_get_contents( "$url/" );
$urls = array();
preg_match_all( '#src="([^"]+)"[^>]*type="module"|type="module"[^>]*src="([^"]+)"#', $body, $tags, PREG_SET_ORDER );
foreach ( $tags as $tag ) {
	$urls[] = html_entity_decode( '' !== $tag[1] ? $tag[1] : $tag[2] );
}
if ( preg_match( '#<script[^>]*type="importmap"[^>]*>(.*?)</script>#s', $body, $map ) ) {
	foreach ( json_decode( $map[1], true )['imports'] ?? array() as $target ) {
		$urls[] = $target;
	}
}
$out = array();
foreach ( $urls as $u ) {
	if ( ! preg_match( '#/plugins/(spacepress-[a-z0-9-]+)/(.*?)(?:\?(.*))?$#', $u, $m ) ) {
		continue;
	}
	parse_str( $m[3] ?? '', $query );
	$out[ basename( $m[2] ) ] = $query['ver'] ?? null;
}
ksort( $out );
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
$site->destroy();
