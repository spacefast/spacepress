<?php

declare(strict_types=1);

/*
 * What a committed edit of a page's own text purges, on a page a cache keeps under more than one
 * query string (`/offers/?page=2`): the text of a `page.tsx` changed in the editor, and the WordPress
 * Page behind a `page.md`. The pages are rendered over HTTP and the assertions read the payload the
 * host's `sp_purge_urls` listener gets.
 */

putenv( 'SP_WP_THEMES=1' ); // the served site renders pages

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$file  = static fn ( string $component, array $more = array() ): array => $more + array(
	'component' => $component,
	'metadata'  => null,
	'guard'     => null,
	'signature' => null,
	'search'    => null,
	'methods'   => array(),
);
$route = static fn ( string $id, string $page, string $editing, array $plan, array $more = array() ): array => $more + array(
	'id'      => $id,
	'pattern' => "/$id",
	'page'    => $page,
	'handler' => null,
	'layouts' => array(),
	'error'   => null,
	'styles'  => array(),
	'kind'    => null,
	'editing' => $editing,
	'guards'  => array(),
	'plan'    => $plan + array(
		'class'        => 'anonymous-public',
		'window'       => 300,
		'dependencies' => array(),
		'search'       => array( 'page' ),
		'fixedPurge'   => false,
	),
);
$text  = static fn ( string $id, string $default ): array => array(
	'route'      => $id,
	'file'       => "app/$id/page.tsx",
	'path'       => "/$id",
	'block'      => 'sp-tsx/page-' . $id,
	'sourceHash' => hash( 'sha256', $id ),
	'fields'     => array(
		'heading_1' => array(
			'kind'    => 'text',
			'label'   => 'Heading',
			'default' => $default,
		),
	),
);
$site  = wpSite(
	'page-edit-purges',
	array(
		'schema'    => array(
			'name'        => 'shop',
			'collections' => array(),
			'app'         => array(
				'routes'      => array(
					$route( 'offers', 'app/offers/page.tsx', 'tsx', array() ),
					$route(
						'plain',
						'app/plain/page.tsx',
						'tsx',
						array(
							'search'     => array(),
							'fixedPurge' => true,
						)
					),
					$route( 'copy', 'app/copy/page.tsx', 'code', array( 'search' => array() ) ),
					$route( 'faq', 'app/faq/page.md', 'page', array(), array( 'contentKey' => '/faq' ) ),
					$route( 'links', 'app/links/page.tsx', 'tsx', array( 'search' => array() ) ),
					$route( 'go', 'app/go/page.tsx', 'code', array( 'search' => array() ) ),
				),
				'routeIndex'  => array(
					'literal'         => array(
						'/offers' => 0,
						'/plain'  => 1,
						'/copy'   => 2,
						'/faq'    => 3,
						'/links'  => 4,
						'/go'     => 5,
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
					'offers' => $text( 'offers', 'Spring offers' ),
					'plain'  => $text( 'plain', 'Plain text' ),
					'links'  => $text( 'links', '/spring' ),
				),
				'files'       => array(
					'app/offers/page.tsx' => $file(
						'offers_page',
						array(
							'search' => array(
								'page' => array(
									'type'    => 'integer',
									'notNull' => true,
									'default' => array( 'value' => 1 ),
								),
							),
						)
					),
					'app/plain/page.tsx'  => $file( 'plain_page' ),
					'app/copy/page.tsx'   => $file( 'copy_page' ),
					'app/links/page.tsx'  => $file( 'links_page' ),
					'app/go/page.tsx'     => $file( 'go_page' ),
					'app/faq/page.md'     => $file( 'faq_page', array( 'metadata' => array( 'fn' => 'faq_metadata' ) ) ),
				),
			),
		),
		'functions' => <<<'PHP'
use SpacePress\Html;
use SpacePress\Wp\ContentPages;
use SpacePress\Wp\EditableTsx;

function heading( string $route, string $literal ): Html {
	// Twice, as compiled markup reads a repeated field: the second read is memoized.
	$text = EditableTsx::text( $route, 'heading_1', $literal );
	return Html::raw( '<h1 title="' . Html::escape( $text ) . '">' . Html::text( EditableTsx::text( $route, 'heading_1', $literal ) ) . '</h1>' );
}
function offers_page(): Html { return heading( 'offers', 'Spring offers' ); }
function plain_page(): Html { return heading( 'plain', 'Plain text' ); }
function copy_page(): Html { return heading( 'plain', 'Plain text' ); }
function links_page(): Html { return heading( 'links', '/spring' ); }
function go_page(): never { \SpacePress\Render\Halt::redirect( EditableTsx::text( 'links', 'heading_1', '/spring' ), 301 ); }
function faq_page(): Html { return ContentPages::html( '/faq' ); }
function faq_metadata(): \SpacePress\JsObject { return ContentPages::metadata( '/faq', array() ); }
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
			'host'    => <<<'PHP'
<?php
add_action( 'sp_purge_urls', static function ( array $paths ): void {
	if ( $GLOBALS['test_purge_fails'] ?? false ) {
		throw new RuntimeException( 'Host purge failed' );
	}
	$GLOBALS['test_purges'][] = $paths;
} );
PHP,
		),
	)
);
$site->startServer();
$url = $site->url();

/** A visitor's GET: the heading shown, and whether a shared cache may keep the answer. */
$get = static function ( string $path ) use ( $url ): array {
	$response = wpHttp( $url . $path );
	return array( $response['status'], preg_match( '~<h1[^>]*>(.*?)</h1>~', $response['body'], $m ) ? $m[1] : null, str_starts_with( $response['headers']['cache-control'][0] ?? '', 'public' ) );
};
/** The paths a write announced to the host, in its one call. */
$purged = static function ( callable $write ): array {
	\SpacePress\Wp\Purges::flush();
	$GLOBALS['test_purges'] = array();
	$write();
	\SpacePress\Wp\Purges::flush(); // the end of the request
	eq( 'the write is announced once', count( $GLOBALS['test_purges'] ), 1 );

	return $GLOBALS['test_purges'][0] ?? array();
};
$edit = static function ( string $route, string $heading ): int {
	$id                          = \SpacePress\Wp\EditableTsx::ensure_post( $route );
	$block                       = parse_blocks( get_post( $id )->post_content )[0];
	$block['attrs']['heading_1'] = $heading;
	$request                     = new WP_REST_Request( 'POST', "/wp/v2/sp-tsx-pages/$id" );
	$request->set_body_params( array( 'content' => serialize_block( $block ) ) );

	return rest_do_request( $request )->get_status();
};

wp_set_current_user( 1 );
foreach ( array( '/offers/', '/offers/?page=2', '/offers/?page=3', '/offers.md?page=2' ) as $path ) {
	$get( $path );
}
eq( 'a query variant of an unedited page is shared', $get( '/offers/?page=2' ), array( 200, 'Spring offers', true ) );
$paths = $purged( static fn () => eq( 'the first edit is saved', $edit( 'offers', 'Summer offers' ), 200 ) );
foreach ( array( '/offers/', '/offers.md', '/offers/?page=2', '/offers/?page=3', '/offers.md?page=2' ) as $path ) {
	check( "the first edit purges $path", in_array( $path, $paths, true ), $paths );
}
eq( 'the variant shows the edit', $get( '/offers/?page=2' ), array( 200, 'Summer offers', true ) );
check( 'a later edit purges the variant again', in_array( '/offers/?page=2', $purged( static fn () => $edit( 'offers', 'Autumn offers' ) ), true ) );

// A copy cached before the text was recorded has no row in the read index.
$site->exec( 'DELETE FROM {prefix}sp__app_reads' );
$paths = $purged( static fn () => $edit( 'offers', 'Winter offers' ) );
eq( 'the page itself is purged without a record', array_values( array_intersect( array( '/offers', '/offers/', '/offers.md' ), $paths ) ), array( '/offers', '/offers/', '/offers.md' ) );

// The text read is no reason to stop sharing the redirect to the page's one address.
foreach ( array( '/offers', '/plain' ) as $path ) {
	eq( "the redirect from $path stays shared", $get( $path ), array( 301, null, true ) );
}

// A page whose component another page renders: both show the text.
$get( '/copy/' );
$get( '/plain/' );
$get( '/offers/' );
eq( 'a page\'s own address, which every save names, needs no record of its text', $site->scalar( "SELECT COUNT(*) FROM {prefix}sp__app_reads WHERE `url` IN ('/plain/', '/offers/')" ), 0 );
$paths = $purged( static fn () => $edit( 'plain', 'New text' ) );
check( 'an edit purges the page and the page that renders it', in_array( '/plain/', $paths, true ) && in_array( '/copy/', $paths, true ), $paths );
eq( 'and the other page shows it', $get( '/copy/' ), array( 200, 'New text', true ) );

// A page.md page: its Page's title and content are on every variant.
foreach ( array( '/faq/', '/faq/?page=2', '/faq.md?page=2', '/offers/?page=2' ) as $path ) {
	$get( $path );
}
eq( 'a query variant of a page.md page is shared', $get( '/faq/?page=2' ), array( 200, 'Questions', true ) );
$faq  = \SpacePress\Wp\ContentPages::pageId( '/faq' );
$paths = $purged(
	static fn () => wp_update_post(
		array(
			'ID'         => $faq,
			'post_title' => 'Answers',
		)
	)
);
foreach ( array( '/faq/', '/faq/?page=2', '/faq.md?page=2' ) as $path ) {
	check( "saving the Page purges $path", in_array( $path, $paths, true ), $paths );
}
check( 'and no other page\'s variants', ! in_array( '/offers/?page=2', $paths, true ), $paths );
eq( 'the variant shows the new title', $get( '/faq/?page=2' ), array( 200, 'Answers', true ) );

// A copy an earlier runtime cached: its variant is on record, without the text it shows.
$get( '/offers/?page=2' );
$site->exec( "DELETE FROM {prefix}sp__app_reads WHERE `kind` LIKE 'option:%'" );
$paths = $purged( static fn () => $edit( 'offers', 'Early offers' ) );
check( 'an edit purges a variant recorded before text was', in_array( '/offers/?page=2', $paths, true ), $paths );

// A page that redirects to an address taken from another page's text.
$go = static function () use ( $url ): array {
	$response = wpHttp( "$url/go/" );
	return array( $response['status'], $response['headers']['location'][0] ?? null, str_starts_with( $response['headers']['cache-control'][0] ?? '', 'public' ) );
};
eq( 'the redirect to the edited address is shared', $go(), array( 301, "$url/spring", true ) );
$paths = $purged( static fn () => $edit( 'links', '/summer' ) );
check( 'changing the address purges the redirect', in_array( '/go/', $paths, true ), $paths );
eq( 'and it goes to the new one', $go(), array( 301, "$url/summer", true ) );

// A host purge that failed: saving the same text again purges.
$get( '/offers/?page=2' );
$GLOBALS['test_purge_fails'] = true;
eq( 'a failed host purge does not fail the save', $edit( 'offers', 'Late offers' ), 200 );
$GLOBALS['test_purge_fails'] = false;
$paths                       = $purged( static fn () => eq( 'the same text saves again', $edit( 'offers', 'Late offers' ), 200 ) );
check( 'and purges the variant', in_array( '/offers/?page=2', $paths, true ), $paths );

// The read index cannot be read: the edit stands, and the whole host is purged instead.
\SpacePress\Wp\Connection::$observer = static function ( string $sql ): void {
	if ( str_contains( $sql, 'sp__app_reads' ) ) {
		throw new \SpacePress\Wp\DbError( 'read index unavailable' );
	}
};
$paths = $purged( static fn () => eq( 'an unreadable read index does not fail the save', $edit( 'offers', 'Final offers' ), 200 ) );
eq( 'the edit purges the whole host', $paths, array( '/*' ) );
$paths = $purged( static fn () => eq( 'nor a save of the Page behind a page.md', wp_update_post( array( 'ID' => $faq, 'post_title' => 'Replies' ) ), $faq ) );
eq( 'which purges the whole host too', $paths, array( '/*' ) );
\SpacePress\Wp\Connection::$observer = null;
eq( 'the edit is live', $get( '/offers/' )[1], 'Final offers' );

// A save whose text could not be stored announces nothing.
$refuse = static fn ( mixed $value, string $option, mixed $old ): mixed => str_contains( $option, '_tsx_' ) ? $old : $value;
add_filter( 'pre_update_option', $refuse, 10, 3 );
$GLOBALS['test_purges'] = array();
eq( 'a refused option update fails the save', $edit( 'offers', 'Lost offers' ), 500 );
\SpacePress\Wp\Purges::flush();
remove_filter( 'pre_update_option', $refuse );
eq( 'and purges nothing', $GLOBALS['test_purges'], array() );

// Batcache has no whole-site clear: an edit shown on too many pages to name still clears the page itself.
$cleared = array();
function batcache_clear_url( string $url ): void {
	$GLOBALS['cleared'][] = $url;
}
$GLOBALS['batcache'] = new stdClass();
$listener            = array( \SpacePress\Wp\PageCaches::class, 'purge' );
add_action( 'sp_purge_urls', $listener );
$option = 'option:sp_shop_tsx_' . hash( 'sha256', 'offers' );
// Batcache keys a page without its query: its variants are one copy, and count once.
foreach ( range( 1, 120 ) as $n ) {
	$site->exec( "INSERT INTO {prefix}sp__app_reads (`kind`, `item`, `url`, `seenAt`) VALUES ('kind', '*', ?, ?)", array( "/offers/?page=$n", gmdate( 'Y-m-d\TH:i:s.000\Z' ) ) );
}
foreach ( range( 1, 101 ) as $n ) {
	$site->exec( "INSERT INTO {prefix}sp__app_reads (`kind`, `item`, `url`, `seenAt`) VALUES (?, '*', ?, ?)", array( $option, "/shows/$n/", gmdate( 'Y-m-d\TH:i:s.000\Z' ) ) );
}
$paths = $purged( static fn () => $edit( 'offers', 'Shown everywhere' ) );
eq( 'the host is told to purge everything', $paths, array( '/*' ) );
eq( 'Batcache clears the edited page and its twin', array_values( array_intersect( array( "$url/offers/", "$url/offers.md" ), $cleared ) ), array( "$url/offers/", "$url/offers.md" ) );
check( 'and pages that show the text', array() === array_diff( array( "$url/shows/1/", "$url/shows/90/" ), $cleared ), $cleared );
eq( 'each once', count( array_unique( $cleared ) ), count( $cleared ) );
check( 'but no more than one announcement may name', count( $cleared ) <= \SpacePress\Wp\Purges::PURGE_LIMIT, count( $cleared ) );

// The same when the read index can't be read.
$cleared = array();
\SpacePress\Wp\Connection::$observer = static function ( string $sql ): void {
	if ( str_contains( $sql, 'sp__app_reads' ) ) {
		throw new \SpacePress\Wp\DbError( 'read index unavailable' );
	}
};
$purged( static fn () => $edit( 'offers', 'Index unreadable' ) );
\SpacePress\Wp\Connection::$observer = null;
check( 'Batcache clears the edited page when its readers are unknown', in_array( "$url/offers/", $cleared, true ), $cleared );
remove_action( 'sp_purge_urls', $listener );
unset( $GLOBALS['batcache'] );

finish( 'page_edit_purges_test' );
