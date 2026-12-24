<?php

declare(strict_types=1);

/*
 * A Markdown copy that a write overtakes (tests/compiler.rs `a_markdown_copy_a_write_overtakes_is_not_shared`
 * builds the app): while it renders, an editor hides a post it lists. No shared cache may keep it, because the
 * write either found no record of the copy or purged its address before the copy was there.
 *
 *   SP_WP_THEMES=1 php tests/php/markdown_overtaken.php <wp-content dir>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$plugin = <<<'PHP'
<?php
add_action( 'sp_purge_urls', static function (): void {} );
// The page's shortcode lets another request, an editor's, save the post named in the file.
add_shortcode( 'meanwhile', static function (): string {
	$file = WP_CONTENT_DIR . '/meanwhile';
	if ( is_file( $file ) ) {
		$url = file_get_contents( $file );
		unlink( $file );
		file_get_contents( $url );
	}
	return '';
} );
add_action( 'init', static function (): void {
	if ( isset( $_GET['retitle'] ) ) {
		wp_set_current_user( 1 );
		wp_update_post( array( 'ID' => (int) $_GET['retitle'], 'post_title' => $_GET['title'] ) );
		exit;
	}
}, 99 );
PHP;
$site   = wpSite( 'markdown-overtaken', array( 'wpContent' => $argv[1], 'muPlugins' => array( 'meanwhile' => $plugin ) ) );
wp_set_current_user( 1 );
global $wp_rewrite;
$wp_rewrite->set_permalink_structure( '/%postname%/' );
flush_rewrite_rules( false );
wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Latest', 'post_name' => 'latest', 'post_content' => '<!-- wp:latest-posts /--><!-- wp:shortcode -->[meanwhile]<!-- /wp:shortcode -->' ) );
$site->startServer( 3 );
$url     = $site->url();
$private = static fn ( array $answer ): bool => str_contains( $answer['headers']['cache-control'][0] ?? '', 'private' );
foreach ( array( 'a first copy' => false, 'one on record' => true ) as $what => $recorded ) {
	$id = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Shown entry' ) );
	$GLOBALS['wpdb']->query( "DELETE FROM {$GLOBALS['wpdb']->prefix}sp__app_reads" );
	if ( $recorded ) {
		wpHttp( "$url/latest.md" );
	}
	file_put_contents( WP_CONTENT_DIR . '/meanwhile', "$url/?retitle=$id&title=Hidden+by+app" );
	$overtaken = wpHttp( "$url/latest.md" );
	$next      = wpHttp( "$url/latest.md" );
	eq( "$what that a write overtook is private, and the next one is shared again", array( str_contains( $overtaken['body'], 'Shown entry' ), $private( $overtaken ), str_contains( $next['body'], 'Shown entry' ), $private( $next ) ), array( true, true, false, false ) );
	wp_delete_post( $id, true );
}

finish( 'markdown overtaken' );
