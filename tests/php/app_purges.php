<?php

declare(strict_types=1);

/*
 * What one committed write announces (tests/app_router.rs `one_write_announces_its_purges_once`):
 * tests/fixtures/app-purges on WordPress with php -S, a must-use plugin standing in for the host and
 * recording each `sp_purge_urls` call. A kind with a `url` gets purges from two sources, the post
 * hooks (Wp\Purges) and the page cache's read index (Render\Cache); a write gives one call with both.
 * Prints JSON.
 *
 *   SP_WP_THEMES=1 php tests/php/app_purges.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'app-purges',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
add_action('sp_purge_urls', static function (array $paths): void {
    $GLOBALS['test_purges'][] = $paths;
    // Sent after the write committed: a request between the purge and the commit would cache the old page again.
    $GLOBALS['test_purged_in_transaction'][] = \SpacePress\Wp\Plugin::instance()->connection()->inTransaction();
});
PHP,
		),
	)
);
wp_set_current_user( 1 );
$hello = (int) \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Hello',
		'slug'   => 'hello',
		'status' => 'published',
	),
	true
)[0]['id'];
$site->actAs( null );
$site->startServer();
$url = $site->url();

global $wpdb;
$reads = "{$wpdb->prefix}sp__app_reads";
$stale = \SpacePress\Render\Prebuilt::ACTION;
/** What a write announced: every `sp_purge_urls` call, and how many rebuilds Prebuilt::stale queued. */
$announced = static function ( callable $write ) use ( $stale ): array {
	\SpacePress\Wp\Purges::flush(); // what setting up queued goes out first
	$GLOBALS['test_purges']                = array();
	$GLOBALS['test_purged_in_transaction'] = array();
	as_unschedule_all_actions( $stale );
	wp_set_current_user( 1 );
	try {
		$write();
	} catch ( \RuntimeException ) {
	}
	\SpacePress\Wp\Purges::flush(); // the end of the request, for a write outside a transaction
	wp_set_current_user( 0 );
	return array(
		'calls'          => $GLOBALS['test_purges'],
		'in transaction' => $GLOBALS['test_purged_in_transaction'],
		'rebuilds'       => count(
			as_get_scheduled_actions(
				array(
					'hook'     => $stale,
					'status'   => 'pending',
					'per_page' => -1,
				),
				'ids'
			)
		),
	);
};
$edit      = static fn ( string $title ) => static fn () => \SpacePress\db()->update( 'notes', array( 'title' => $title ), array( 'id' => $hello ) );

$out = array();
// Both spellings of the item's address, as a visitor may type either: the bare one redirects.
$slash            = wpGet( "$url/notes/hello/" );
$bare             = wpGet( "$url/notes/hello" );
$out['base']      = $url;
$out['spellings'] = array(
	'slash' => array( $slash['status'], $slash['location'] ),
	'bare'  => array( $bare['status'], $bare['location'] ),
);
wpGet( "$url/" );
wpGet( "$url/notes/hello.md" );
// Each recorded address once: the home page lists notes, so it holds a listing row and the note's.
$out['index']      = $wpdb->get_col( "SELECT DISTINCT url FROM $reads ORDER BY url" );
$out['home reads'] = $wpdb->get_col( "SELECT CASE WHEN item = '*' THEN '*' ELSE 'row' END FROM $reads WHERE url = '/' ORDER BY item" );

// One edit of a note an anonymous visitor's pages read: one call, each path once.
$out['edit'] = $announced( $edit( 'Hello again' ) );

// The same edit saved through WordPress (wp-admin, core REST): still one call.
$out['editor edit'] = $announced(
	static fn () => wp_update_post(
		array(
			'ID'         => $hello,
			'post_title' => 'Hello from the editor',
		)
	)
);

// A row recorded before addresses were stored canonically (the bare spelling): still purged.
$wpdb->query( "DELETE FROM $reads WHERE url = '/notes/hello/'" );
$wpdb->insert(
	$reads,
	array(
		'kind'   => 'notes',
		'item'   => (string) $hello,
		'url'    => '/notes/hello',
		'seenAt' => gmdate( 'Y-m-d\TH:i:s.000\Z' ),
	)
);
$out['old row'] = $announced( $edit( 'Hello once more' ) );

// A rolled-back write announces nothing.
$out['rolled back'] = $announced(
	static fn () => \SpacePress\db()->transaction(
		static function () use ( $hello ): void {
		\SpacePress\db()->update( 'notes', array( 'title' => 'Never' ), array( 'id' => $hello ) );
		throw new \RuntimeException( 'rollback' );
		}
	)
);

// The prebuilt pages and their Nginx copies: the note's, and one that reads nothing.
add_filter( 'sp_nginx_static_mirror', '__return_true' );
add_action( 'sp_purge_urls', array( \SpacePress\Wp\PageCaches::class, 'purge' ), 10, 2 );
$copies = static function (): array {
	clearstatcache();
	$dir    = \SpacePress\Render\Prebuilt::dir();
	$mirror = \SpacePress\Wp\NginxStatic::mirrorRoot() . '/c';
	return array(
		'about' => array( is_file( "$dir/about.html" ), is_file( "$mirror/about/index.html" ) ),
		'note'  => array( is_file( "$dir/notes/hello.html" ), is_file( "$mirror/notes/hello/index.html" ) ),
	);
};
\SpacePress\Render\Prebuilt::build();
$out['built'] = $copies();

// Over the limit across both sources (neither alone over it): one whole-host purge, and only the
// prebuilt pages the write changed go.
$own    = count( $out['edit']['calls'][0] ?? array() );
$listed = intdiv( \SpacePress\Wp\Purges::PURGE_LIMIT - $own, 2 ) + 1; // each listed page: its address and its twin
$seenAt = gmdate( 'Y-m-d\TH:i:s.000\Z' );
$wpdb->query(
	$wpdb->prepare(
		"INSERT INTO `$reads` (`kind`, `item`, `url`, `seenAt`) VALUES " . implode( ', ', array_fill( 0, $listed, '(%s, %s, %s, %s)' ) ),
		...array_merge( ...array_map( static fn ( int $i ): array => array( 'notes', '*', "/many/$i/", $seenAt ), range( 0, $listed - 1 ) ) )
	)
);
$out['limit'] = array(
	'index alone' => 2 * $listed <= \SpacePress\Wp\Purges::PURGE_LIMIT,
	'union over'  => $own + 2 * $listed > \SpacePress\Wp\Purges::PURGE_LIMIT,
) + $announced( $edit( 'Hello at last' ) ) + $copies();

// The note's page comes last among more recorded URLs than the edge limit: it is still found.
$record = static function ( int $rows, string $url = '/many/%d/' ) use ( $wpdb, $reads, $seenAt ): void {
	foreach ( array_chunk( range( 1, $rows ), 500 ) as $chunk ) {
		$wpdb->query(
			$wpdb->prepare(
				"INSERT IGNORE INTO `$reads` (`kind`, `item`, `url`, `seenAt`) VALUES " . implode( ', ', array_fill( 0, count( $chunk ), '(%s, %s, %s, %s)' ) ),
				...array_merge( ...array_map( static fn ( int $i ): array => array( 'notes', '*', sprintf( $url, $i ), $seenAt ), $chunk ) )
			)
		);
	}
};
\SpacePress\Render\Prebuilt::build();
$wpdb->insert( $reads, array( 'kind' => 'notes', 'item' => '*', 'url' => '/notes/zeta/', 'seenAt' => $seenAt ) );
$record( 2 * \SpacePress\Wp\Purges::PURGE_LIMIT );
$out['index over'] = $announced( $edit( 'Hello from many' ) ) + $copies();
$marks             = get_option( 'sp_prebuilt_stale' );
$out['last found'] = isset( $marks['/notes/zeta'] );

// More recorded URLs than one lookup reads: which pages changed is unknown, so all of them go.
\SpacePress\Render\Prebuilt::build();
$record( \SpacePress\Wp\Purges::PREBUILT_LIMIT + 1 );
$out['too many'] = $announced( $edit( 'Hello from everywhere' ) ) + $copies();
$wpdb->query( "DELETE FROM $reads WHERE url LIKE '/many/%'" );

// More changed prebuilt pages than are remembered by name: one full build, not a queue of small ones.
\SpacePress\Render\Prebuilt::build();
$record( 501, '/notes/n%d/' );
$out['many prebuilt'] = $announced( $edit( 'Hello from every note' ) ) + $copies();
$wpdb->query( "DELETE FROM $reads WHERE url LIKE '/notes/n%'" );
remove_filter( 'sp_nginx_static_mirror', '__return_true' );
remove_action( 'sp_purge_urls', array( \SpacePress\Wp\PageCaches::class, 'purge' ) );

// A page first recorded after the write read its rows, before its commit: purged too.
$out['recorded meanwhile'] = $announced(
	static fn () => \SpacePress\db()->transaction(
		static function () use ( $edit, $wpdb, $reads, $hello, $seenAt ): void {
			$edit( 'Hello meanwhile' )();
			$wpdb->insert( $reads, array( 'kind' => 'notes', 'item' => (string) $hello, 'url' => '/meanwhile/', 'seenAt' => $seenAt ) );
		}
	)
);

// An index that can't be read: the write stands, and everything is purged. Last, as the table is gone then.
$wpdb->query( "DROP TABLE $reads" );
$out['unreadable']       = $announced( $edit( 'Hello without an index' ) );
$out['unreadable title'] = get_post( $hello )->post_title;

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
