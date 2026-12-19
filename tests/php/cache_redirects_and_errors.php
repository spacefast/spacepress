<?php

declare(strict_types=1);

/*
 * End-to-end HTTP checks for:
 * 1. Canonical trailing-slash 301s (immutable, non-immutable, guarded, query-bearing, auth, cookies)
 * 2. Programmatic redirects (301/308 vs 302/307, guarded, query-bearing, auth, cookies)
 * 3. Custom `not-found.tsx` 404 caching (public vs guarded root layout vs draft/auth/cookie/query)
 * 4. Stripping stale WordPress `Expires: Wed, 11 Jan 1984 05:00:00 GMT` on public responses
 * 5. Safe `AppRouter::failed()` error layout rendering (passing matched params + root-layout fallback)
 *
 *   SP_WP_THEMES=1 php tests/php/cache_redirects_and_errors.php <public wp-content> <guarded-notfound wp-content>
 */

require __DIR__ . '/wp.php';

function fetch_response( string $url, array $headers = array() ): array {
	$ch  = curl_init( $url );
	$out = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]                       = explode( ':', $line, 2 );
					$out[ strtolower( trim( $name ) ) ][] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status'   => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'cache'    => $out['cache-control'][0] ?? null,
		'edge'     => $out['a8c-edge-cache'][0] ?? null,
		'expires'  => $out['expires'][0] ?? null,
		'location' => $out['location'][0] ?? null,
		'batcache' => isset( $out['x-test-batcache'] ) ? 'cancel' : null,
		'body'     => $body,
	);
}

$mu_plugins = array(
	'page-caches' => <<<'PHP'
<?php
$GLOBALS['batcache'] = new stdClass();
function batcache_clear_url( $url ): void {}
function batcache_cancel(): void {
	$GLOBALS['batcache']->cancel = true;
	if ( ! headers_sent() ) {
		header( 'X-Test-Batcache: cancel' );
	}
}
add_action( 'edge_cache_purge_uris', static function ( array $urls ): void {} );
add_action( 'wp', static function (): void {
	if ( isset( $_SERVER['HTTP_X_TEST_SET_COOKIE'] ) ) {
		setcookie( 'test_cookie', '1' );
	}
} );
add_filter( 'wp_redirect', static function ( string $location ): string {
	if ( isset( $_SERVER['HTTP_X_TEST_FILTER_REDIRECT_QUERY'] ) ) {
		return $location . '?filtered=1';
	}
	return $location;
} );
add_filter( 'wp_redirect_status', static function ( int $status ): int {
	if ( isset( $_SERVER['HTTP_X_TEST_FILTER_REDIRECT_302'] ) ) {
		return 302;
	}
	return $status;
} );
PHP,
);

// ---- 1. Public app with custom not-found.tsx, error.tsx, dynamic layouts, and redirects ----
$site = wpSite(
	'cache-redirects',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'chief' => 'editor' ),
		'muPlugins' => $mu_plugins,
	)
);
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'items',
	array(
		'title'  => 'Published Item',
		'slug'   => 'published-item',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'items',
	array(
		'title'  => 'Draft Item',
		'slug'   => 'draft-item',
		'status' => 'draft',
	)
);
$site->actAs( null );
$site->startServer();
$url          = $site->url();
$editor_id    = $site->userId( 'chief' );
$editor_hdr   = 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( wp_generate_auth_cookie( $editor_id, time() + 3600, 'logged_in' ) );
$summary      = static fn ( array $r ): array => array(
	'status'   => $r['status'],
	'cache'    => $r['cache'],
	'edge'     => $r['edge'],
	'expires'  => $r['expires'],
	'location' => $r['location'],
	'batcache' => $r['batcache'],
);

$guide_error        = fetch_response( "$url/guides/install/" );
$layout_crash_error = fetch_response( "$url/crash-layout/install/" );
$not_found_item     = fetch_response( "$url/items/no-such-item/" );
$not_found_unrouted = fetch_response( "$url/completely/missing/" );

$out = array(
	'base' => $url,
	'canonical' => array(
		'immutable'        => $summary( fetch_response( "$url/static" ) ),
		'immutable_utm'    => $summary( fetch_response( "$url/static?utm_source=x" ) ),
		'dynamic'          => $summary( fetch_response( "$url/docs/getting-started" ) ),
		'dynamic_utm'      => $summary( fetch_response( "$url/docs/getting-started?utm_source=x" ) ),
		'dynamic_query'    => $summary( fetch_response( "$url/docs/getting-started?ref=1" ) ),
		'dynamic_editor'   => $summary( fetch_response( "$url/docs/getting-started", array( $editor_hdr ) ) ),
		'dynamic_cookie'   => $summary( fetch_response( "$url/docs/getting-started", array( 'X-Test-Set-Cookie: 1' ) ) ),
		'guarded_anon'     => $summary( fetch_response( "$url/guest" ) ),
		'db_item'          => $summary( fetch_response( "$url/items/published-item" ) ),
		'filtered_query'   => $summary( fetch_response( "$url/static", array( 'X-Test-Filter-Redirect-Query: 1' ) ) ),
		'filtered_302'     => $summary( fetch_response( "$url/docs/getting-started", array( 'X-Test-Filter-Redirect-302: 1' ) ) ),
	),
	'programmatic' => array(
		'move_301'              => $summary( fetch_response( "$url/move-301/" ) ),
		'move_308'              => $summary( fetch_response( "$url/move-308/" ) ),
		'move_302'              => $summary( fetch_response( "$url/move-302/" ) ),
		'move_307'              => $summary( fetch_response( "$url/move-307/" ) ),
		'move_301_utm'          => $summary( fetch_response( "$url/move-301/?utm_source=x" ) ),
		'move_301_query'        => $summary( fetch_response( "$url/move-301/?ref=1" ) ),
		'move_301_dest_q'       => $summary( fetch_response( "$url/move-301-query/" ) ),
		'move_301_editor'       => $summary( fetch_response( "$url/move-301/", array( $editor_hdr ) ) ),
		'move_301_setcookie'    => $summary( fetch_response( "$url/move-301/", array( 'X-Test-Set-Cookie: 1' ) ) ),
		'move_301_guarded'      => $summary( fetch_response( "$url/guarded-move-301/" ) ),
		'move_301_filtered_302' => $summary( fetch_response( "$url/move-301/", array( 'X-Test-Filter-Redirect-302: 1' ) ) ),
	),
	'not_found' => array(
		'item_miss'        => $summary( $not_found_item ) + array( 'custom' => str_contains( $not_found_item['body'], 'Custom Not Found' ) ),
		'item_draft'       => $summary( fetch_response( "$url/items/draft-item/" ) ),
		'item_bare'        => $summary( fetch_response( "$url/items/no-such-item" ) ),
		'item_editor'      => $summary( fetch_response( "$url/items/no-such-item/", array( $editor_hdr ) ) ),
		'item_setcookie'   => $summary( fetch_response( "$url/items/no-such-item/", array( 'X-Test-Set-Cookie: 1' ) ) ),
		'item_query'       => $summary( fetch_response( "$url/items/no-such-item/?junk=1" ) ),
		'unrouted'         => $summary( $not_found_unrouted ) + array( 'custom' => str_contains( $not_found_unrouted['body'], 'Custom Not Found' ) ),
		'unrouted_bare'    => $summary( fetch_response( "$url/completely/missing" ) ),
		'guarded_notfound' => $summary( fetch_response( "$url/guarded-miss/" ) ),
	),
	'expires' => array(
		'docs_200'        => $summary( fetch_response( "$url/docs/getting-started/" ) ),
		'docs_200_editor' => $summary( fetch_response( "$url/docs/getting-started/", array( $editor_hdr ) ) ),
	),
	'errors' => array(
		'dynamic_layout_params' => array(
			'status'        => $guide_error['status'],
			'cache'         => $guide_error['cache'],
			'edge'          => $guide_error['edge'],
			'batcache'      => $guide_error['batcache'],
			'has_layout'    => str_contains( $guide_error['body'], 'GUIDE-LAYOUT:INSTALL' ),
			'has_error_ui'  => str_contains( $guide_error['body'], 'Custom Error Page' ),
			'has_fallback'  => str_contains( $guide_error['body'], 'Something went wrong.' ),
		),
		'crashing_nested_layout' => array(
			'status'        => $layout_crash_error['status'],
			'cache'         => $layout_crash_error['cache'],
			'edge'          => $layout_crash_error['edge'],
			'batcache'      => $layout_crash_error['batcache'],
			'has_root'      => str_contains( $layout_crash_error['body'], 'ROOT-SHELL' ),
			'has_error_ui'  => str_contains( $layout_crash_error['body'], 'Custom Error Page' ),
			'has_fallback'  => str_contains( $layout_crash_error['body'], 'Something went wrong.' ),
		),
	),
);
$site->destroy();

// ---- 2. App whose root layout is guarded: custom not-found.tsx MUST stay strictly private ----
$guarded_site = wpSite(
	'guarded-notfound',
	array(
		'wpContent' => $argv[2],
		'muPlugins' => $mu_plugins,
	)
);
$guarded_site->actAs( null );
$guarded_site->startServer();
$gurl = $guarded_site->url();

$guarded_unrouted = fetch_response( "$gurl/no-such-path/" );
$guarded_item     = fetch_response( "$gurl/items/missing-slug/" );
$out['guarded_root_not_found'] = array(
	'unrouted'  => $summary( $guarded_unrouted ) + array( 'custom' => str_contains( $guarded_unrouted['body'], 'Guarded Not Found' ) ),
	'item_miss' => $summary( $guarded_item ) + array( 'custom' => str_contains( $guarded_item['body'], 'Guarded Not Found' ) ),
);
$guarded_site->destroy();

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
