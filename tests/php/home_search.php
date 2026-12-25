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
// A plugin's post type, whose name WordPress turns into `post_type` and `name` as well.
file_put_contents( "$site->content/mu-plugins/book.php", "<?php add_action( 'init', static function (): void { register_post_type( 'book', array( 'public' => true ) ); } );" );
$post = wp_insert_post(
	array(
		'post_title'  => 'Native',
		'post_name'   => 'native',
		'post_status' => 'publish',
		'tags_input'  => array( 'a' ),
	)
);
wp_insert_post(
	array(
		'post_title'  => 'Untagged',
		'post_status' => 'publish',
	)
);
$site->startServer();
$url    = $site->url();
$reader = 'Cookie: ' . $site->loginCookie( 'reader' );
$get    = static fn ( string $query, bool $signed_in = true ): array => wpHttp( "$url/$query", 'GET', $signed_in ? array( $reader ) : array() );
$seen   = static function ( string $query, bool $signed_in = true ) use ( $get ): string {
	$r = $get( $query, $signed_in );
	return 1 === preg_match( '/home tag=(\S+) page=(\S+) p=(\S+) book=(\S+)/', strip_tags( $r['body'] ), $m ) ? "home $m[1] $m[2] $m[3] $m[4]" : (string) $r['status'];
};
$titles = static function ( string $query ) use ( $get ): string {
	preg_match_all( '/<item>\s*<title>([^<]*)/', $get( $query )['body'], $m );
	return implode( ',', $m[1] );
};

echo json_encode(
	array(
		'plain'         => $seen( '' ),
		'tag'           => $seen( '?tag=a' ),
		'page'          => $seen( '?page=2' ),
		'both'          => $seen( '?tag=a&page=2' ),
		'post name'     => $seen( "?p=$post" ),
		'type name'     => $seen( '?book=dune' ),
		'other name'    => $seen( '?tag=a&utm_source=x' ),
		// The page's own access rule still decides who sees it.
		'signed out'    => $seen( '?tag=a', false ),
		// One name the page doesn't declare makes the whole request WordPress's.
		'author'        => $seen( '?author=999' ),
		'tag + author'  => $seen( '?tag=a&author=999' ),
		'feed'          => $titles( '?feed=rss2&tag=a' ),
		'whole feed'    => $titles( '?feed=rss2' ),
		'rest'          => json_decode( $get( '?rest_route=/wp/v2/types/post' )['body'], true )['slug'] ?? null,
		'double slash'  => $titles( '/?tag=a&feed=rss2' ),
		// The same, below a subdirectory.
		'deep slashes'  => \SpacePress\Wp\AppRouter::wordPressHomeQuery( \SpacePress\Wp\Address::from( '///blog/?feed=rss2' ) ) ? 'wordpress' : 'app',
		'rest in body'  => json_decode( wpHttp( "$url/?tag=a", 'POST', array( 'Content-Type: application/x-www-form-urlencoded' ), 'rest_route=/wp/v2/no-such-route' )['body'], true )['code'] ?? null,
		'rest and name' => json_decode( $get( '?rest_route=/wp/v2/types/post&tag=a' )['body'], true )['slug'] ?? null,
	),
	JSON_UNESCAPED_SLASHES
), "\n";
$site->destroy();
