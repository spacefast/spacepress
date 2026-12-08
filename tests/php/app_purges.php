<?php

declare(strict_types=1);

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

function fetch( string $url ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status'   => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'location' => curl_getinfo( $ch, CURLINFO_REDIRECT_URL ) ?: null,
		'body'     => $body,
	);
}

global $wpdb;
$reads = "{$wpdb->prefix}sp__app_reads";
$stale = \SpacePress\Render\Prebuilt::ACTION;
$announced = static function ( callable $write ) use ( $stale ): array {
	\SpacePress\Wp\Purges::flush();
	$GLOBALS['test_purges']                = array();
	$GLOBALS['test_purged_in_transaction'] = array();
	as_unschedule_all_actions( $stale );
	wp_set_current_user( 1 );
	try {
		$write();
	} catch ( \RuntimeException ) {
	}
	\SpacePress\Wp\Purges::flush();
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
$slash            = fetch( "$url/notes/hello/" );
$bare             = fetch( "$url/notes/hello" );
$out['base']      = $url;
$out['spellings'] = array(
	'slash' => array( $slash['status'], $slash['location'] ),
	'bare'  => array( $bare['status'], $bare['location'] ),
);
fetch( "$url/" );
fetch( "$url/notes/hello.md" );
$out['index']      = $wpdb->get_col( "SELECT DISTINCT url FROM $reads ORDER BY url" );
$out['home reads'] = $wpdb->get_col( "SELECT CASE WHEN item = '*' THEN '*' ELSE 'row' END FROM $reads WHERE url = '/' ORDER BY item" );

$out['edit'] = $announced( $edit( 'Hello again' ) );

$out['editor edit'] = $announced(
	static fn () => wp_update_post(
		array(
			'ID'         => $hello,
			'post_title' => 'Hello from the editor',
		)
	)
);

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

$out['rolled back'] = $announced(
	static fn () => \SpacePress\db()->transaction(
		static function () use ( $hello ): void {
		\SpacePress\db()->update( 'notes', array( 'title' => 'Never' ), array( 'id' => $hello ) );
		throw new \RuntimeException( 'rollback' );
		}
	)
);

$own    = count( $out['edit']['calls'][0] ?? array() );
$listed = intdiv( \SpacePress\Wp\Purges::PURGE_LIMIT - $own, 2 ) + 1;
for ( $i = 0; $i < $listed; $i++ ) {
	$wpdb->insert(
		$reads,
		array(
			'kind'   => 'notes',
			'item'   => '*',
			'url'    => "/many/$i/",
			'seenAt' => gmdate( 'Y-m-d\TH:i:s.000\Z' ),
		)
	);
}
$out['limit'] = array(
	'index alone' => 2 * $listed <= \SpacePress\Wp\Purges::PURGE_LIMIT,
	'union over'  => $own + 2 * $listed > \SpacePress\Wp\Purges::PURGE_LIMIT,
) + $announced( $edit( 'Hello at last' ) );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
