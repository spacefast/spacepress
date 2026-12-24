<?php

declare(strict_types=1);

/*
 * Which of WordPress's own kinds a site offers (SpacePress\Wp\BuiltIns), over HTTP on a build of an app
 * (tests/app_router.rs `posts_are_opt_in`). Prints one JSON object: label => observed.
 *
 *   SP_WP_THEMES=1 php tests/php/builtins.php <wp-content dir> <off|declared>
 */

require __DIR__ . '/wp.php';

// A plugin's own feed, a search service with 250 matches, and a post type that shares WordPress's categories.
$plugin = <<<'MU'
<?php
add_action( 'init', static function (): void {
	register_post_type( 'odd', array( 'taxonomies' => '' ) );
	add_feed( 'products', static function (): void { echo 'PRODUCTS'; } );
	if ( get_option( 'test_recipes' ) ) { register_post_type( 'recipe', array( 'public' => true, 'show_in_rest' => true, 'taxonomies' => array( 'category' ) ) ); }
} );
add_filter( 'posts_pre_query', static function ( $posts, $query ) {
	if ( 'service' !== $query->get( 's' ) ) { return $posts; }
	update_option( 'test_asked', 1 + (int) get_option( 'test_asked' ), false );
	$query->found_posts = 250;
	$query->max_num_pages = 25;
	return array( get_post( 2 ) );
}, 10, 2 );
// As a host whose cache is ready only once `init` is done.
add_action( 'init', static fn () => add_action( 'sp_purge_urls', static fn ( array $paths ) => update_option( 'test_purged', $paths, false ) ), PHP_INT_MAX );
add_action( 'wp', static function (): void {
	if ( is_search() ) { header( 'X-Found: ' . $GLOBALS['wp_query']->found_posts ); }
} );
MU;
$site   = wpSite( 'builtins', array( 'wpContent' => $argv[1], 'muPlugins' => array( 'test' => $plugin ) ) );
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
	// Signed out, the installer's post can't be read by naming it either.
	'by name'   => array( $get( '/wp-json/wp/v2/posts/1' )['status'], $json( $get( '/wp-json/wp/v2/posts?include=1' ) )[0]['id'] ?? null ),
	'hint'      => $json( $get( '/wp-json/spacepress/v1/posts' ) )['detail'] ?? null,
	'row'       => get_post( 1 )->post_title,
);

if ( 'off' === $argv[2] ) {
	$page            = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'About', 'post_name' => 'about' ) );
	$out['page']     = array_map( static fn ( string $q ): int => $get( "/about/$q" )['status'], array( '', '?tag=x', '?cat=1' ) );
	$out['feeds']    = array( str_contains( $get( '/?feed=products' )['body'], 'PRODUCTS' ), $get( '/?feed=rss2' )['status'] );
	$search          = $get( '/?s=service' );
	$out['search']   = array( $search['headers']['x-found'][0] ?? null, (int) get_option( 'test_asked' ) );
	// Another post type keeps the categories it uses. Tags, which nothing else uses, stay off.
	update_option( 'test_recipes', 1 );
	$recipe          = wp_insert_post( array( 'post_type' => 'recipe', 'post_status' => 'publish', 'post_title' => 'Soup', 'post_category' => array( 1 ) ) );
	$out['shared']   = array_map( static fn ( string $path ): int => $get( $path )['status'], array( '/wp-json/wp/v2/categories', '/wp-json/spacepress/v1/categories', '/wp-json/wp/v2/tags', '/wp-json/wp/v2/posts', '/category/uncategorized/' ) );
	delete_option( 'test_recipes' );
	// A site that ran the app before this version: its next request asks, and migrates nothing.
	$ledger          = (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->prefix}sp__migrations" );
	$kept            = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Old post', 'post_name' => 'old-post' ) );
	$fresh_option    = static function () use ( $option ): mixed { wp_cache_flush(); return get_option( $option ); };
	delete_option( $option );
	delete_option( \SpacePress\Wp\InstallMarker::OPTION );
	delete_option( 'test_purged' );
	$get( '/' );
	$out['purged']   = in_array( '/*', (array) get_option( 'test_purged' ), true );
	$out['upgraded'] = array( $fresh_option(), $get( '/old-post/' )['status'], (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->prefix}sp__migrations" ) === $ledger );
	wp_delete_post( $kept, true );
	$deploy( false );
	// A host prepares a build that declares posts, and gives it a post, while this one is live.
	$raw                                 = $schema->raw();
	$raw['collections']['posts']         = array( 'native' => true, 'wp' => array( 'postType' => 'post' ) );
	$next                                = new \SpacePress\Schema( $raw );
	\SpacePress\Wp\BuiltIns::decide( $next, true );
	$prepared                            = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Not live yet', 'post_name' => 'not-live-yet' ) );
	\SpacePress\Wp\BuiltIns::ask_again( $next );
	$out['prepared']                     = array( $next->has_native_posts(), get_option( $option ), $get( '/not-live-yet/' )['status'], $deploy( true, true )['posts'] );
	wp_delete_post( $prepared, true );
	$deploy( false );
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
	// A host went back to this build from one without posts: what is written now is not hidden later.
	update_option( $option, array( 'api' => true, 'sample' => true, 'posts' => false ) );
	$written          = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'draft', 'post_title' => 'Written after a rollback' ) );
	$out['rollback']  = get_option( $option );
	wp_delete_post( $written, true );
	// A post that sync gave a file is the project's.
	add_post_meta( 1, \SpacePress\Wp\WpPostStore::UID_META, 'zr_0123456789abcdef0123' );
	$out['synced']    = count( \SpacePress\Sync\Module::find( 'posts', array(), new \SpacePress\Viewer( array( 'id' => 1, 'role' => 'administrator' ) ) ) );
	delete_post_meta( 1, \SpacePress\Wp\WpPostStore::UID_META );
	wp_update_post( array( 'ID' => 1, 'post_title' => 'Hello world!', 'post_content' => 'Rewritten.' ) );
	$out['saved'] = $seen();
}

echo json_encode( $out, JSON_THROW_ON_ERROR ), "\n";
