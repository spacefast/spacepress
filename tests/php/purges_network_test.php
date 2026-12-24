<?php

declare(strict_types=1);

/*
 * Purges on a WordPress network: a request on one site edits a page of another (switch_to_blog()) and
 * switches back before its transaction commits. What the edit changed is looked up in the edited
 * site's read index and announced with that site current, so a page cache clears that site's URLs.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

use SpacePress\Render\Cache;
use SpacePress\Wp\ContentPages;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Purges;

$site = wpSite(
	'purges-network',
	array(
		'network'   => true,
		'schema'    => array(
			'name'        => 'shop',
			'collections' => array(),
			'app'         => array(
				'routes'      => array(
					array(
						'id'      => 'offers',
						'pattern' => '/offers',
						'page'    => 'app/offers/page.tsx',
						'handler' => null,
						'layouts' => array(),
						'error'   => null,
						'styles'  => array(),
						'kind'    => null,
						'editing' => 'tsx',
						'guards'  => array(),
					),
					array(
						'id'         => 'faq',
						'pattern'    => '/faq',
						'page'       => 'app/faq/page.md',
						'handler'    => null,
						'layouts'    => array(),
						'error'      => null,
						'styles'     => array(),
						'kind'       => null,
						'editing'    => 'page',
						'contentKey' => '/faq',
						'guards'     => array(),
					),
				),
				'routeIndex'  => array(
					'literal'         => array(
						'/offers' => 0,
						'/faq'    => 1,
					),
					'dynamic'         => array(),
					'dynamicSpecs'    => array(),
					'dynamicByPrefix' => array(),
					'dynamicWildcard' => array(),
				),
				'purgeRoutes' => array(),
				'reserved'    => array( 'wp-admin', 'wp-json' ),
				'content'     => array(
					'/faq' => array(
						'path'        => '/faq',
						'slug'        => 'faq',
						'title'       => 'Questions',
						'description' => null,
						'status'      => 'publish',
						'digest'      => hash( 'sha256', 'faq' ),
					),
				),
				'editableTsx' => array(
					'offers' => array(
						'route'      => 'offers',
						'file'       => 'app/offers/page.tsx',
						'path'       => '/offers',
						'block'      => 'sp-tsx/page-offers',
						'sourceHash' => hash( 'sha256', 'offers' ),
						'fields'     => array(
							'heading_1' => array(
								'kind'    => 'text',
								'label'   => 'Heading',
								'default' => 'Spring offers',
							),
						),
					),
				),
				'files'       => array(
					'app/offers/page.tsx' => array(
						'component' => 'offers_page',
						'metadata'  => null,
						'guard'     => null,
						'signature' => null,
						'search'    => null,
						'methods'   => array(),
					),
					'app/faq/page.md'     => array(
						'component' => 'faq_page',
						'metadata'  => null,
						'guard'     => null,
						'signature' => null,
						'search'    => null,
						'methods'   => array(),
					),
				),
			),
		),
		'functions' => <<<'PHP'
function offers_page(): \SpacePress\Html { return \SpacePress\Html::raw( '<h1>Offers</h1>' ); }
function faq_page(): \SpacePress\Html { return \SpacePress\Wp\ContentPages::html( '/faq' ); }
PHP,
		'muPlugins' => array(
			// The build's page.md bodies, which the fixture builder does not write.
			'content' => <<<'PHP'
<?php
$content = WP_PLUGIN_DIR . '/spacepress-app-shop/sp/app/content.php';
if ( is_dir( dirname( $content ) ) && ! is_file( $content ) ) {
	file_put_contents( $content, "<?php return array( '/faq' => 'Answers' );" );
}
PHP,
		),
	)
);
wp_set_current_user( 1 );
$first  = home_url();
$second = wp_insert_site(
	array(
		'domain'     => 'second.example.test',
		'path'       => '/',
		'network_id' => 1,
		'user_id'    => 1,
	)
);
check( 'the network has a second site', is_int( $second ) && is_multisite(), $second );
// A network names itself in each new site's first post, which is still nobody's.
switch_to_blog( $second );
\SpacePress\Wp\BuiltIns::decide( \SpacePress\Wp\Plugin::instance()->schema, false );
$decided = get_option( 'sp_shop_builtins' );
check( "a new network site's own first post counts as none", array( false, true ) === array( $decided['posts'] ?? null, $decided['sample'] ?? null ), array( $decided, get_post( 1 )?->post_content ) );
update_network_option( 1, 'site_name', 'Renamed network' );
check( 'also once the network has another name', \SpacePress\Wp\Editing::untouched_starter_post( get_post( 1 ) ) );
restore_current_blog();

$calls = array();
add_action(
	'sp_purge_urls',
	static function ( array $paths ) use ( &$calls ): void {
		$calls[ home_url() ][] = $paths;
	}
);
$option = 'option:sp_shop_tsx_' . hash( 'sha256', 'offers' );
$ids    = array();
$faqs   = array();
// Each site's page, and one page of its own that shows the same text.
foreach ( array(
	1       => '/first-only/',
	$second => '/second-only/',
) as $blog => $path ) {
	switch_to_blog( $blog );
	update_option( 'permalink_structure', '/%postname%/' );
	$GLOBALS['wp_rewrite']->init();
	\SpacePress\Wp\Runtime::applySystemTables();
	$site->plugin()->app();
	$ids[ $blog ] = EditableTsx::ensure_post( 'offers' );
	if ( $second === $blog ) {
		// Takes a high ID, so the first site's are free here.
		wp_insert_post(
			array(
				'import_id'  => 1000,
				'post_title' => 'Draft',
			)
		);
	}
	ContentPages::install();
	$faqs[ $blog ] = ContentPages::pageId( '/faq' );
	check( "site $blog records a page that shows the text", Cache::record( $path, array(), array( $option ) ) );
	check( "site $blog records a query variant of its page.md page", Cache::record( '/faq/?page=2', array(), array( 'option:other' ), array( 'page' ) ) );
	restore_current_blog();
}
check( 'each site has its own page document', is_int( $ids[1] ) && is_int( $ids[ $second ] ), $ids );

/** Edits $blog's page and switches back, as a plugin running on the first site does. */
$edit = static function ( int $blog, string $heading ) use ( $ids ): void {
	switch_to_blog( $blog );
	try {
		$block                       = parse_blocks( get_post( $ids[ $blog ] )->post_content )[0];
		$block['attrs']['heading_1'] = $heading;
		$saved                       = wp_update_post(
			wp_slash(
				array(
					'ID'           => $ids[ $blog ],
					'post_content' => serialize_block( $block ),
				)
			),
			true
		);
		eq( "the page of site $blog is saved", $saved, $ids[ $blog ] );
	} finally {
		restore_current_blog();
	}
};
$write = static function ( callable $fn ) use ( &$calls, $site ): array {
	Purges::flush();
	$calls = array();
	// As a REST save does: what fails after the commit is logged, and the callbacks after it run.
	$site->connection()->isolatingAfterCommit( static function (): void {}, static fn () => $site->connection()->transaction( $fn ) );

	return $calls;
};
$home = 'http://second.example.test';
$here = array( get_current_blog_id(), ms_is_switched() );

$seen = $write( static fn () => $edit( $second, 'Summer offers' ) );
eq( 'an edit of the other site is announced there once', count( $seen[ $home ] ?? array() ), 1 );
$paths = $seen[ $home ][0] ?? array();
check( 'with the page and the page that shows its text', in_array( '/offers/', $paths, true ) && in_array( '/second-only/', $paths, true ), $seen );
$mine = array_merge( array(), ...( $seen[ $first ] ?? array() ) );
check( 'and none of the looked-up pages on the first', ! in_array( '/second-only/', $mine, true ) && ! in_array( '/first-only/', $mine, true ), $seen );

$seen = $write(
	static function () use ( $edit, $second ): void {
		$edit( 1, 'Here' );
		$edit( $second, 'There' );
	}
);
check( 'edits of both sites each reach their own pages', in_array( '/first-only/', $seen[ $first ][0] ?? array(), true ) && in_array( '/second-only/', $seen[ $home ][0] ?? array(), true ), $seen );
check( 'and only those', ! in_array( '/second-only/', $seen[ $first ][0] ?? array(), true ) && ! in_array( '/first-only/', $seen[ $home ][0] ?? array(), true ), $seen );

// The WordPress Page behind a page.md has its own ID on each site.
check( 'the sites store the page.md page under different IDs', is_int( $faqs[1] ) && is_int( $faqs[ $second ] ) && $faqs[1] !== $faqs[ $second ], $faqs );
$on    = static function ( int $blog, callable $fn ): mixed {
	switch_to_blog( $blog );
	try {
		return $fn();
	} finally {
		restore_current_blog();
	}
};
$title = static fn ( int $blog, int $id, string $title ): mixed => $on(
	$blog,
	static fn () => wp_update_post(
		array(
			'ID'         => $id,
			'post_title' => $title,
		)
	)
);
$seen  = $write( static fn () => eq( 'the first site\'s Page is saved', $title( 1, $faqs[1], 'First answers' ), $faqs[1] ) );
check( 'a Page saved on the first site purges its variant there', in_array( '/faq/?page=2', $seen[ $first ][0] ?? array(), true ), $seen );
eq( 'and nothing on the other', $seen[ $home ] ?? array(), array() );
$seen = $write( static fn () => eq( 'the other site\'s Page is saved', $title( $second, $faqs[ $second ], 'Second answers' ), $faqs[ $second ] ) );
check( 'a Page saved on the other site purges its variant there', in_array( '/faq/?page=2', $seen[ $home ][0] ?? array(), true ), $seen );
check( 'and not on the first', ! in_array( '/faq/?page=2', array_merge( array(), ...( $seen[ $first ] ?? array() ) ), true ), $seen );

// A Page of the other site that has the ID of the first site's page.md Page.
$same = $on(
	$second,
	static fn () => wp_insert_post(
		array(
			'import_id'   => $faqs[1],
			'post_type'   => 'page',
			'post_status' => 'publish',
			'post_title'  => 'Contact',
		)
	)
);
eq( 'the other site has a Page with that ID', $same, $faqs[1] );
$seen = $write( static fn () => $title( $second, $same, 'Contact us' ) );
check( 'saving it does not purge the page.md page', ! in_array( '/faq/?page=2', array_merge( ...array_merge( array(), ...array_values( $seen ) ) ), true ), $seen );

// The other site's read index can't be read: that site is purged whole, this one is not.
$table = $GLOBALS['wpdb']->get_blog_prefix( $second ) . 'sp__app_reads';
\SpacePress\Wp\Connection::$observer = static function ( string $sql ) use ( $table ): void {
	if ( str_contains( $sql, $table ) ) {
		throw new \SpacePress\Wp\DbError( 'read index unavailable' );
	}
};
$seen                                = $write( static fn () => $edit( $second, 'Unreadable' ) );
\SpacePress\Wp\Connection::$observer = null;
eq( 'a failed lookup purges the other site whole', $seen[ $home ] ?? null, array( array( '/*' ) ) );
check( 'and not the first', ! in_array( '/*', array_merge( array(), ...( $seen[ $first ] ?? array() ) ), true ), $seen );

// A plugin's switch_blog listener throws once the edit has committed.
$throws = static function ( int $to, int $from, string $context ) use ( $site, $second ): void {
	if ( $second === $to && 'switch' === $context && ! $site->connection()->inTransaction() ) {
		throw new RuntimeException( 'switch listener failed' );
	}
};
$after  = null;
add_action( 'switch_blog', $throws, 10, 3 );
$seen = $write(
	static function () use ( $edit, $second, $site, &$after ): void {
		$edit( $second, 'Listener fails' );
		$edit( 1, 'Still here' );
		$site->connection()->afterCommit(
			static function () use ( &$after ): void {
				$after = get_current_blog_id();
			}
		);
	}
);
remove_action( 'switch_blog', $throws );
eq( 'a failing switch leaves the request on its own site', array( get_current_blog_id(), ms_is_switched() ), $here );
eq( 'later commit callbacks run there', $after, 1 );
check( 'the other site\'s pages are still purged', in_array( '/second-only/', $seen[ $home ][0] ?? array(), true ), $seen );
check( 'and this site\'s', in_array( '/first-only/', $seen[ $first ][0] ?? array(), true ), $seen );
switch_to_blog( $second );
eq( 'the edit stands', EditableTsx::text( 'offers', 'heading_1', 'Spring offers' ), 'Listener fails' );
restore_current_blog();

// The image cache keeps counters in each site's own tables. An ordinary post on a site that has none,
// or that is deleted before the request ends, is still announced on the site the request is on.
\SpacePress\Render\ImageCache::register();
foreach ( array( 'without tables', 'deleted before the announcement' ) as $n => $case ) {
	$bare = wp_insert_site(
		array(
			'domain'     => "bare$n.example.test",
			'path'       => '/',
			'network_id' => 1,
			'user_id'    => 1,
		)
	);
	Purges::flush();
	$calls  = array();
	$posted = $on(
		$bare,
		static fn () => wp_insert_post(
			array(
				'post_status' => 'publish',
				'post_title'  => 'Bare',
				'post_name'   => 'bare',
			)
		)
	);
	check( "a post is saved on a site $case", is_int( $posted ) && $posted > 0, $posted );
	if ( 1 === $n ) {
		wp_delete_site( $bare );
	}
	$error = null;
	try {
		Purges::flush(); // the end of the request
	} catch ( Throwable $thrown ) {
		$error = $thrown::class . ': ' . $thrown->getMessage();
	}
	eq( 'announcing it does not fail', $error, null );
	check( 'the first site\'s listeners hear of it', in_array( '/llms.txt', $calls[ $first ][0] ?? array(), true ), $calls );
}

// The edited site's SpacePress tables cannot be used after the commit.
$gone                                = $GLOBALS['wpdb']->get_blog_prefix( $second ) . 'sp_';
\SpacePress\Wp\Connection::$observer = static function ( string $sql ) use ( $gone, $site ): void {
	if ( str_contains( $sql, $gone ) && ! $site->connection()->inTransaction() ) {
		throw new \SpacePress\Wp\DbError( 'no such table' );
	}
};
$seen                                = $write(
	static function () use ( $edit, $second ): void {
		$edit( $second, 'Unserved' );
		$edit( 1, 'Served' );
	}
);
\SpacePress\Wp\Connection::$observer = null;
eq( 'a site whose counters cannot be written is purged whole', $seen[ $home ] ?? null, array( array( '/*' ) ) );
check( 'a site that cannot be served does not stop the first site\'s purge', in_array( '/first-only/', $seen[ $first ][0] ?? array(), true ), $seen );

finish( 'purges_network_test' );
