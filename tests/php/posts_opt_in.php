<?php

declare(strict_types=1);

/*
 * A site has WordPress posts only while its app uses them (SpacePress\Wp\NativePosts::start), over HTTP.
 * Prints one JSON object: label => observed (tests/app_router.rs `posts_are_opt_in`).
 *
 *   SP_WP_THEMES=1 php tests/php/posts_opt_in.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite( 'posts-opt-in', array( 'wpContent' => $argv[1], 'fresh' => true ) );
$out  = array( 'sample' => get_post_status( 1 ) );
// As a plugin writes one.
wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'By a plugin', 'post_name' => 'by-a-plugin' ) );
$site->actAs( null );
$site->startServer();
foreach ( array( '/by-a-plugin/', '/wp-json/wp/v2/posts', '/wp-json/spacepress/v1/posts' ) as $path ) {
	$out['status'][ $path ] = wpHttp( $site->url() . $path )['status'];
}
foreach ( array( '/feed/', '/?s=plugin', '/llms.txt', '/category/uncategorized/', '/wp-json/wp/v2/search?search=plugin' ) as $path ) {
	$out['shows'][ $path ] = str_contains( wpHttp( $site->url() . $path )['body'], 'By a plugin' );
}
echo json_encode( $out, JSON_THROW_ON_ERROR ), "\n";
