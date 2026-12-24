<?php

declare(strict_types=1);

/*
 * A write to a row that only a relation filter looked at purges the pages that filter ran on
 * (tests/app_router.rs `a_relation_filter_purges_its_page_when_the_related_row_changes`), and what
 * the app's query answers for each argument. Prints JSON.
 *
 *   SP_WP_THEMES=1 php tests/php/relation_purges.php <wp-content dir> <pages JSON> <query arguments JSON>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'relation-purges',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array(
			'host' => "<?php add_action('sp_purge_urls', static function (array \$paths): void { \$GLOBALS['test_purges'][] = \$paths; });",
		),
	)
);
wp_set_current_user( 1 );
$db     = \SpacePress\db();
$author = $db->insert(
	'authors',
	array(
		'name'   => 'Jane',
		'active' => true,
	),
	true
)[0]['id'];
$db->insert(
	'books',
	array(
		'name'   => 'Emma',
		'writer' => $author,
	),
	true
);
$db->insert( 'books', array( 'name' => 'Untitled' ), true );
$site->actAs( null );
$site->startServer();
$url = $site->url();

$out = array();
foreach ( json_decode( $argv[2], true ) as $path ) {
	$page                  = wpGet( $url . $path );
	$out['pages'][ $path ] = array( $page['status'], str_contains( $page['body'], 'Emma' ) );
}
foreach ( json_decode( $argv[3], true ) as $input ) {
	$answer           = wpHttp( "$url/wp-json/spacepress/v1/actions/pick", 'POST', array( 'Content-Type: application/json' ), (string) json_encode( $input ) );
	$out['answers'][] = array( $answer['status'], json_decode( $answer['body'], true )['data'] ?? $answer['body'] );
}

\SpacePress\Wp\Purges::flush(); // what setting up queued goes out first
$GLOBALS['test_purges'] = array();
wp_set_current_user( 1 );
$db->update( 'authors', array( 'active' => false ), array( 'id' => $author ) );
\SpacePress\Wp\Purges::flush();
$out['purged'] = array_merge( ...$GLOBALS['test_purges'] );

echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
$site->destroy();
