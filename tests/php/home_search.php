<?php

declare(strict_types=1);

/*
 * The front page's own query names over HTTP (tests/app_router.rs
 * `the_front_page_owns_the_query_names_it_declares`). Prints label => what answered.
 *
 *   SP_WP_THEMES=1 php tests/php/home_search.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'home-search',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'reader' => 'subscriber' ),
	)
);
wp_set_current_user( 1 );
$post = wp_insert_post(
	array(
		'post_title'  => 'Native',
		'post_name'   => 'native',
		'post_status' => 'publish',
	)
);
$site->startServer();
$url    = $site->url();
$reader = 'Cookie: ' . $site->loginCookie( 'reader' );
$seen   = static function ( string $query, bool $signed_in = true ) use ( $url, $reader ): string {
	$r = wpHttp( "$url/$query", 'GET', $signed_in ? array( $reader ) : array() );
	return 1 === preg_match( '/home tag=(\S+) page=(\S+)/', strip_tags( $r['body'] ), $m ) ? "home $m[1] $m[2]" : (string) $r['status'];
};

echo json_encode(
	array(
		'plain'      => $seen( '' ),
		'tag'        => $seen( '?tag=a' ),
		'page'       => $seen( '?page=2' ),
		'both'       => $seen( '?tag=a&page=2' ),
		// The page's own access rule still decides who sees it.
		'signed out' => $seen( '?tag=a', false ),
		// Names the page doesn't declare are WordPress's.
		'post'       => $seen( "?p=$post" ),
		'author'     => $seen( '?author=999' ),
		'tag + post' => $seen( "?tag=a&p=$post" ),
	),
	JSON_UNESCAPED_SLASHES
), "\n";
$site->destroy();
