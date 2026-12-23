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
				),
				'routeIndex'  => array(
					'literal'         => array( '/offers' => 0 ),
					'dynamic'         => array(),
					'dynamicSpecs'    => array(),
					'dynamicByPrefix' => array(),
					'dynamicWildcard' => array(),
				),
				'purgeRoutes' => array(),
				'reserved'    => array( 'wp-admin', 'wp-json' ),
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
				),
			),
		),
		'functions' => "function offers_page(): \\SpacePress\\Html { return \\SpacePress\\Html::raw( '<h1>Offers</h1>' ); }",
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

$calls = array();
add_action(
	'sp_purge_urls',
	static function ( array $paths ) use ( &$calls ): void {
		$calls[ home_url() ][] = $paths;
	}
);
$option = 'option:sp_shop_tsx_' . hash( 'sha256', 'offers' );
$ids    = array();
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
	check( "site $blog records a page that shows the text", Cache::record( $path, array(), array( $option ) ) );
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
check( 'and leaves the first site alone', ! in_array( '/*', array_merge( array(), ...( $seen[ $first ] ?? array() ) ), true ), $seen );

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

finish( 'purges_network_test' );
