<?php

declare(strict_types=1);

/*
 * Cache policy and URL purges for sp/app/ pages over HTTP (tests/app_router.rs
 * `app_pages_cache_and_purge_by_what_they_read`): the app-router fixture with a must-use plugin
 * standing in for the host, recording each `sp_purge_urls` announcement. Prints JSON.
 *
 *   SP_WP_THEMES=1 php tests/php/app_cache.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'app-cache',
	array(
		'wpContent' => $argv[1],
		'identity'  => true,
		'users'     => array( 'chief' => 'editor' ),
		'muPlugins' => array(
			'host'        => <<<'PHP'
<?php
add_action('sp_purge_urls', static function (array $paths): void {
    $seen = get_option('test_purges', []);
    $seen[] = $paths;
    update_option('test_purges', $seen, false);
});
PHP,
			// Stand-ins for the page caches SpacePress purges by itself: Batcache's and VIP's purge functions,
			// and Jetpack Boost's public action. Each records the URLs it was asked to clear.
			'page-caches' => <<<'PHP'
<?php
function sp_test_cleared(string $cache, string $url): void
{
    $seen = get_option('test_cleared', []);
    $seen[] = "$cache $url";
    update_option('test_cleared', $seen, false);
}
// Batcache counts only while its drop-in runs: that is what sets $batcache.
$GLOBALS['batcache'] = new stdClass();
function batcache_clear_url($url) { sp_test_cleared('batcache', $url); }
// Batcache's opt-out, marked on the response so a test sees which answers it would drop.
function batcache_cancel(): void
{
    $GLOBALS['batcache']->cancel = true;
    if (!headers_sent()) {
        header('X-Test-Batcache: cancel');
    }
}
// A plugin that sets a cookie before a page renders (Polylang's language cookie, on `wp`).
add_action('wp', static function (): void {
    if (isset($_SERVER['HTTP_X_TEST_SET_COOKIE'])) {
        setcookie('test_cookie', '1');
    }
});
function wpvip_purge_edge_cache_for_url($url) { sp_test_cleared('vip', $url); }
function wpvip_purge_edge_cache_for_site() { sp_test_cleared('vip', '*'); }
add_action('jetpack_boost_clear_page_cache_url', static fn ($url) => sp_test_cleared('boost', $url));
add_action('jetpack_boost_clear_page_cache_home', static fn () => sp_test_cleared('boost', 'home'));
// The WP Cloud platform's edge purge actions, as an Atomic site registers them.
add_action('edge_cache_purge_uris', static function (array $urls): void {
    sp_test_cleared('edge', implode(' ', $urls));
});
add_action('edge_cache_purge_domain', static fn () => sp_test_cleared('edge', '*'));
PHP,
		),
	)
);
wp_set_current_user( 1 );
$hello = \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Hello',
		'slug'   => 'hello',
		'status' => 'published',
	),
	true
)[0];
$other = \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Other',
		'slug'   => 'other',
		'status' => 'published',
	),
	true
)[0];
$third = \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Third',
		'slug'   => 'third',
		'status' => 'published',
	),
	true
)[0];
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Draft',
		'slug'   => 'draft',
		'status' => 'draft',
	)
);
$site->actAs( null );
$site->startServer();
$url = $site->url();

function fetch( string $url, array $headers = array() ): array {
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
	curl_exec( $ch );
	$seen = array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'cache'   => $out['cache-control'][0] ?? null,
		'edge'    => $out['a8c-edge-cache'][0] ?? null,
		'expires' => $out['expires'][0] ?? null,
	);
	if ( isset( $out['location'][0] ) ) {
		$seen['location'] = $out['location'][0];
	}
	// Only where Batcache would drop the answer, so the page expectations stay as they were.
	return isset( $out['x-test-batcache'] ) ? $seen + array( 'batcache' => 'cancel' ) : $seen;
}
/** The window Batcache keeps a response for: its own regex over the header (advanced-cache.php, Batcache 1.5). */
function batcacheWindow( ?string $header ): ?int {
	return preg_match( '/^Cache-Control:.*max-?age=(\d+)/i', "Cache-Control: $header", $m ) ? (int) $m[1] : null;
}
$cookie = static function ( string $user ) use ( $site ): string {
	$id = $site->userId( $user );
	return 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( wp_generate_auth_cookie( $id, time() + 3600, 'logged_in' ) );
};

$appPassword = \WP_Application_Passwords::create_new_application_password( $site->userId( 'chief' ), array( 'name' => 'cache test' ) )[0];
$out         = array(
	// Every page reads differently: home lists notes, /notes/hello reads one, /about reads nothing.
	'home'             => fetch( "$url/" ),
	'note'             => fetch( "$url/notes/hello/" ),
	'other note'       => fetch( "$url/notes/other/" ),
	'about'            => fetch( "$url/about/" ),
	'as editor'        => fetch( "$url/notes/hello/", array( $cookie( 'chief' ) ) ),
	'guarded'          => fetch( "$url/account/", array( $cookie( 'chief' ) ) ),
	'missing'          => fetch( "$url/notes/nope/" ),
	'missing draft'    => fetch( "$url/notes/draft/" ),
	'missing bare'     => fetch( "$url/notes/nope" ),
	'missing editor'   => fetch( "$url/notes/nope/", array( $cookie( 'chief' ) ) ),
	'missing cookie'   => fetch( "$url/notes/nope/", array( 'Cookie: zi_session=x' ) ),
	'missing setcookie'=> fetch( "$url/notes/nope/", array( 'X-Test-Set-Cookie: 1' ) ),
	'missing query'    => fetch( "$url/notes/nope/?junk=1" ),
	'unrouted'         => fetch( "$url/no/such/page/" ),
	'unrouted bare'    => fetch( "$url/no/such/page" ),
	// Parameterized route without a WordPress Page: WordPress's WP::handle_404() runs
	// nocache_headers() with an Expires: 1984 header; public responses must strip it.
	'docs deep'        => fetch( "$url/docs/a/b/" ),
	'docs bare'        => fetch( "$url/docs/a/b" ),
	// Canonical trailing-slash 301s: shared on edge (with Batcache cancelled) when anonymous,
	// unguarded, and query-free; strictly private when query-copying, signed in, or setting cookies.
	'note bare'        => fetch( "$url/notes/hello" ),
	'note bare utm'    => fetch( "$url/notes/hello?utm_source=x" ),
	'note bare editor' => fetch( "$url/notes/hello", array( $cookie( 'chief' ) ) ),
	'note bare cookie' => fetch( "$url/notes/hello", array( 'X-Test-Set-Cookie: 1' ) ),
	'notes bare query' => fetch( "$url/notes?page=2" ),
	'about bare'       => fetch( "$url/about" ),
	'about bare utm'   => fetch( "$url/about?utm_source=x" ),
	'account bare'     => fetch( "$url/account", array( $cookie( 'chief' ) ) ),
	// A cookie the render may answer for, though WordPress signs no one in: a comment author's saved
	// name and email, an unlocked password-protected post, an Identity session.
	'comment author'   => fetch( "$url/about/", array( 'Cookie: comment_author_' . COOKIEHASH . '=Ann' ) ),
	'post password'    => fetch( "$url/about/", array( 'Cookie: wp-postpass_' . COOKIEHASH . '=x' ) ),
	'identity session' => fetch( "$url/about/", array( 'Cookie: zi_session=x' ) ),
	'sets a cookie'    => fetch( "$url/about/", array( 'X-Test-Set-Cookie: 1' ) ),
	// Batcache keeps what any request without a WordPress cookie printed, whatever its Cache-Control:
	// SpacePress's API and Identity's answer for whoever asks, signed in by a header or by the
	// Identity cookie (which never sets the WordPress user for Identity's own API).
	'api anonymous'    => fetch( "$url/wp-json/spacepress/v1/me" ),
	'api app password' => fetch( "$url/wp-json/spacepress/v1/me", array( 'Authorization: Basic ' . base64_encode( "chief:$appPassword" ) ) ),
	'identity api'     => fetch( "$url/?rest_route=/spacepress-identity/v1/account", array( 'Cookie: zi_session=x' ) ),
);
// Every policy Cache::policy() hands out, as Batcache reads it: a shareable page is kept for its
// window (also a filtered one), anything else for none.
foreach ( array( array( 200, true, false ), array( 200, false, false ), array( 200, true, true ), array( 404, true, false ), array( 500, true, false ) ) as [$status, $anonymous, $guarded] ) {
	[$header, $shared] = \SpacePress\Render\Cache::policy( $status, $anonymous, $guarded );
	$out['batcache'][] = array( $status, $anonymous, $guarded, $shared, batcacheWindow( $header ) );
}
add_filter( 'sp_app_cache_window', static fn () => 60 );
$out['batcache'][] = array( 'window 60', batcacheWindow( \SpacePress\Render\Cache::policy( 200, true, false )[0] ) );
remove_all_filters( 'sp_app_cache_window' );
$out['batcache served'] = array_map(
	static fn ( string $key ) => batcacheWindow( $out[ $key ]['cache'] ),
	array(
		'home'          => 'home',
		'as editor'     => 'as editor',
		'missing'       => 'missing',
		'missing draft' => 'missing draft',
	)
);
// A count reads no rows, but what it answers changes with every write to the kind: the render
// that counts records the kind as listed, as a list would.
\SpacePress\Render\Reads::during( static fn () => \SpacePress\db()->count( 'notes' ), $counted );
$out['count reads'] = $counted;
// Dependency IDs keep the order and type of their first appearance across overlapping reads.
\SpacePress\Render\Reads::during(
	static function (): void {
		foreach ( array( array( 7, '7', '07' ), array( '7', 8, 7 ) ) as $ids ) {
			\SpacePress\Extensions::read( array_map( static fn ( $id ) => array( 'id' => $id ), $ids ), 'notes', null );
		}
	},
	$overlap
);
if ( $overlap !== array(
	'notes' => array(
		'ids'    => array( 7, '7', '07', 8 ),
		'listed' => true,
	),
) ) {
	throw new RuntimeException( 'Overlapping reads lost their primary key order or type.' );
}
// `//notes/other/` is the page `/notes/other/` to the router (AppRouter::requestPath), and a URL of
// its own to a cache that no purge names: answered privately, recorded under no page.
$out['double slash'] = fetch( "$url//notes/other/" );
global $wpdb;
$out['base']               = $url;
$out['double slash index'] = $wpdb->get_col( "SELECT DISTINCT url FROM {$wpdb->prefix}sp__app_reads WHERE url NOT IN ('/', '/notes/hello/', '/notes/other/', '/notes/third/') ORDER BY url" );
$out['index']              = array_map( static fn ( $r ) => "{$r['kind']} {$r['item']} {$r['url']}", $wpdb->get_results( "SELECT kind, item, url FROM {$wpdb->prefix}sp__app_reads ORDER BY url, kind, item", ARRAY_A ) );
// An edit to one note purges the URLs that read it and the ones that listed notes, nothing else.
\SpacePress\Wp\Purges::flush(); // what setting the site up wrote outside a transaction goes out first
delete_option( 'test_purges' );
delete_option( 'test_cleared' );
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'title' => 'Hello again' ), array( 'id' => (int) $hello['id'] ) );
wp_cache_delete( 'test_purges', 'options' );
$out['purged'] = get_option( 'test_purges', array() );
wp_cache_delete( 'test_cleared', 'options' );
$out['cleared'] = str_replace( $url, '', get_option( 'test_cleared', array() ) );
// A twin a page cache kept before its HTML page was ever rendered: fetched alone, then its row
// changes. The twin is a shared answer too, so its URL is purged with the page's.
$out['twin only']  = fetch( "$url/notes/third.md" );
$out['twin index'] = array_map( static fn ( $r ) => "{$r['kind']} " . ( $r['item'] === (string) $third['id'] ? 'third' : $r['item'] ) . " {$r['url']}", $wpdb->get_results( "SELECT kind, item, url FROM {$wpdb->prefix}sp__app_reads WHERE url LIKE '/notes/third%' ORDER BY url, kind, item", ARRAY_A ) );
delete_option( 'test_purges' );
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'title' => 'Third again' ), array( 'id' => (int) $third['id'] ) );
wp_cache_delete( 'test_purges', 'options' );
$out['twin purged'] = get_option( 'test_purges', array() );
// A whole-host purge bans the VIP site and reaches Boost's clear-all; Batcache has none.
delete_option( 'test_cleared' );
add_action( 'jetpack_boost_clear_page_cache_all', static fn () => sp_test_cleared( 'boost', '*' ) );
\SpacePress\Wp\PageCaches::purge( array( '/*' ) );
$out['cleared all'] = get_option( 'test_cleared', array() );
// More paths than VIP queues in one request: one site ban for VIP, each path still for the others.
delete_option( 'test_cleared' );
\SpacePress\Wp\PageCaches::purge( array_map( static fn ( int $n ): string => "/n/$n", range( 1, 101 ) ) );
$cleared             = get_option( 'test_cleared', array() );
$out['cleared many'] = array( count( array_filter( $cleared, static fn ( $c ) => str_starts_with( $c, 'vip ' ) ) ), in_array( 'vip *', $cleared, true ), count( array_filter( $cleared, static fn ( $c ) => str_starts_with( $c, 'batcache ' ) ) ) );
// Without the drop-in ($batcache unset), Batcache's manager plugin alone is not a page cache.
unset( $GLOBALS['batcache'] );
delete_option( 'test_cleared' );
\SpacePress\Wp\PageCaches::purge( array( '/about' ) );
$out['without batcache drop-in'] = str_replace( $url, '', get_option( 'test_cleared', array() ) );
// Batcache keeps any response to a request without a WordPress cookie, whatever its Cache-Control:
// a request signed in another way (an application password, a bearer token) cancels it, as soon as
// WordPress knows the user, and an anonymous one does not. The stand-in's flag.
$GLOBALS['batcache'] = new stdClass();
$cancelled           = array();
foreach ( array(
	'anonymous' => 0,
	'signed in' => 1,
) as $who => $id ) {
	$GLOBALS['batcache']->cancel = false;
	wp_set_current_user( $id );
	$cancelled[ $who ] = $GLOBALS['batcache']->cancel;
}
$out['batcache cancelled'] = $cancelled;
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
