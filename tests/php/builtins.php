<?php

declare(strict_types=1);

/*
 * Which of WordPress's own kinds a site offers (SpacePress\Wp\BuiltIns), over HTTP on a build of an app
 * (tests/app_router.rs `posts_are_opt_in`). Prints one JSON object: label => observed.
 *
 *   SP_WP_THEMES=1 php tests/php/builtins.php <wp-content dir> <off|declared>
 */

require __DIR__ . '/wp.php';

$site   = wpSite( 'builtins', array( 'wpContent' => $argv[1] ) );
$schema = \SpacePress\Wp\Plugin::instance()->schema;
$option = 'sp_' . $schema->name() . '_builtins';
$site->actAs( null );
$site->startServer( 1 );
$url  = $site->url();
$auth = static fn ( string $user ): array => array( 'Authorization: Basic ' . base64_encode( $site->appPassword( $user ) ) );
$get  = static fn ( string $path, array $headers = array() ): array => wpHttp( $url . $path, 'GET', $headers );
$json = static fn ( array $r ): mixed => json_decode( $r['body'], true );

/** Everywhere a site could show posts, as a visitor sees it. */
$seen = static function () use ( $get, $json ): array {
	$has = static fn ( string $path ): bool => str_contains( $get( $path )['body'], 'Hello world!' ) || str_contains( $get( $path )['body'], 'hello-world' );
	return array(
		'status'   => array_map(
			static fn ( string $path ): int => $get( $path )['status'],
			array(
				'post'     => '/hello-world/',
				'by id'    => '/?p=1',
				'embed'    => '/hello-world/embed/',
				'feed'     => '/feed/',
				'category' => '/category/uncategorized/',
				'rest'     => '/wp-json/wp/v2/posts',
				'posts'    => '/wp-json/spacepress/v1/posts',
				'terms'    => '/wp-json/spacepress/v1/categories',
				'users'    => '/wp-json/spacepress/v1/users',
				'menus'    => '/wp-json/spacepress/v1/menus',
				'pages'    => '/wp-json/spacepress/v1/pages',
				'me'       => '/wp-json/spacepress/v1/me',
				'home'     => '/',
			)
		),
		'mentions' => array_keys(
			array_filter(
				array(
					'feed'          => $has( '/feed/' ),
					'comments feed' => $has( '/comments/feed/' ),
					'llms'          => $has( '/llms.txt' ),
					'export'        => $has( '/markdown-export.json' ),
					'search'        => $has( '/wp-json/wp/v2/search?search=Hello' ),
					'comments'      => array() !== $json( $get( '/wp-json/wp/v2/comments' ) ),
					'posts sitemap' => $has( '/wp-sitemap-posts-post-1.xml' ),
					'kind sitemap'  => $has( '/wp-sitemap-spacepress-posts-1.xml' ),
					'page'          => $has( '/' ),
				)
			)
		),
		'openapi'  => array_values( array_intersect( array( '/posts', '/categories', '/tags', '/users', '/menus', '/pages', '/me' ), array_keys( $json( $get( '/wp-json/spacepress/v1/openapi.json' ) )['paths'] ) ) ),
	);
};
/** What a deploy decides, on a site in this state. */
$deploy = static function ( bool $existing, bool $again = false ) use ( $schema, $option ): array {
	if ( ! $again ) {
		delete_option( $option );
	}
	\SpacePress\Wp\BuiltIns::decide( $schema, $existing );
	return get_option( $option );
};
$menu   = static function () use ( $site ): array {
	wp_set_current_user( 1 );
	$found = array_column( \SpacePress\Wp\Editing::describe( '/' )['destinations'], 'id' );
	$site->actAs( null );
	return array_values( array_intersect( array( 'post', 'users' ), $found ) );
};

$out = array(
	'installed' => get_option( $option ),
	'fresh'     => $seen(),
	'menu'      => $menu(),
	'editor'    => array(
		'list' => array_column( (array) $json( $get( '/wp-json/wp/v2/posts?context=edit', $auth( 'editor' ) ) ), 'id' ),
		'item' => $get( '/wp-json/wp/v2/posts/1?context=edit', $auth( 'editor' ) )['status'],
	),
	'hint'      => $json( $get( '/wp-json/spacepress/v1/posts' ) )['detail'] ?? null,
	'row'       => get_post( 1 )->post_title,
);

if ( 'off' === $argv[2] ) {
	// A plugin writes a post: the blog stays off, at the next deploy too.
	$plugin          = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'By a plugin', 'post_name' => 'by-a-plugin' ) );
	$out['later']    = array( $deploy( false, true )['posts'], $get( '/by-a-plugin/' )['status'] );
	$out['reported'] = array(
		\SpacePress\Wp\BuiltIns::report( $schema ),
		( static function () use ( $schema, $site ): array {
			wp_set_current_user( 1 );
			$report = \SpacePress\Wp\BuiltIns::report( $schema );
			$site->actAs( null );
			return $report;
		} )(),
	);
	// The same site, had the app met it with that post: posts stay on, without the installer's own.
	$out['kept']      = $deploy( true );
	$out['kept seen'] = $seen();
	$out['kept post'] = array( $get( '/by-a-plugin/' )['status'], str_contains( $get( '/feed/' )['body'], 'By a plugin' ) );
	$out['kept menu'] = $menu();
	wp_delete_post( $plugin, true );
	// Each other state of a site the app meets.
	$out['untouched'] = $deploy( true );
	foreach ( array( 'draft', 'private', 'trash' ) as $status ) {
		$id                      = wp_insert_post( array( 'post_type' => 'post', 'post_status' => $status, 'post_title' => 'Work' ) );
		$out['states'][ $status ] = $deploy( true )['posts'];
		wp_delete_post( $id, true );
	}
	wp_trash_post( 1 );
	$out['states']['sample in trash'] = $deploy( true )['posts'];
	wp_untrash_post( 1 );
	wp_update_post( array( 'ID' => 1, 'post_status' => 'publish', 'post_title' => 'Mine now' ) );
	$out['states']['sample edited'] = $deploy( true );
} else {
	wp_update_post( array( 'ID' => 1, 'post_title' => 'Hello world!', 'post_content' => 'Rewritten.' ) );
	$out['saved'] = $seen();
}

echo json_encode( $out, JSON_THROW_ON_ERROR ), "\n";
