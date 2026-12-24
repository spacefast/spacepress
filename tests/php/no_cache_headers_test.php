<?php

declare(strict_types=1);

/*
 * A page whose code, shortcode or plugin asks for no caching stays private in every cache the runtime
 * talks to: its own `Cache-Control`, the edge's `A8C-Edge-Cache` and Batcache, over HTTP. WordPress
 * itself asks for no caching on an address it has no post for, which many app routes are: those, and
 * every other ordinary answer, stay shared.
 */

putenv( 'SP_WP_THEMES=1' ); // the served site renders pages

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$pages  = array( 'plain', 'asks', 'raw', 'shortcode', 'cookie' );
$routes = array();
$files  = array();
$index  = array();
foreach ( array( ...$pages, 'item' ) as $i => $name ) {
	$pattern  = 'item' === $name ? '/items/:slug' : "/$name";
	$routes[] = array(
		'id'        => $name,
		'pattern'   => $pattern,
		'page'      => "app/$name/page.tsx",
		'handler'   => null,
		'layouts'   => array(),
		'error'     => null,
		'styles'    => array(),
		'kind'      => null,
		'guards'    => array(),
		'prerender' => 'item' !== $name,
		'plan'      => array(
			'class'        => 'unknown',
			'window'       => 300,
			'dependencies' => array(),
			'search'       => array(),
			'fixedPurge'   => false,
		),
	);
	if ( 'item' !== $name ) {
		$index[ $pattern ] = $i;
	}
	$files[ "app/$name/page.tsx" ] = array(
		'component' => "{$name}_page",
		'metadata'  => null,
		'guard'     => null,
		'signature' => null,
		'search'    => null,
		'methods'   => array(),
	);
}
$routes[]                    = array(
	'id'      => 'data',
	'pattern' => '/data.json',
	'page'    => null,
	'handler' => 'app/data.json/route.ts',
	'layouts' => array(),
	'error'   => null,
	'styles'  => array(),
	'kind'    => null,
	'guards'  => array(),
);
$index['/data.json']         = count( $routes ) - 1;
$files['app/data.json/route.ts'] = array(
	'component'    => null,
	'metadata'     => null,
	'guard'        => null,
	'signature'    => null,
	'search'       => null,
	'methods'      => array( 'GET' => 'data_get' ),
	'handlerGuard' => array( 'allow' => true ),
);
$site = wpSite(
	'no-cache-headers',
	array(
		'posts'     => true,
		'schema'    => array(
			'name'        => 'shop',
			'collections' => array(),
			'reserved'    => array( 'wp-admin', 'wp-json' ),
			'app'         => array(
				'routes'      => $routes,
				'routeIndex'  => array(
					'literal'         => $index,
					'dynamic'         => array( 5 ),
					'dynamicSpecs'    => array(
						5 => array(
							'segments' => array( 'items', ':slug' ),
							'catchAll' => false,
							'minSegs'  => 2,
						),
					),
					'dynamicByPrefix' => array( 'items' => array( 5 ) ),
					'dynamicWildcard' => array(),
				),
				'purgeRoutes' => array(),
				'hasPrebuilt' => true,
				'reserved'    => array( 'wp-admin', 'wp-json' ),
				'files'       => $files,
			),
		),
		'functions' => <<<'PHP'
use SpacePress\Html;

function plain_page(): Html { return Html::raw( '<p>Hello</p>' ); }
function item_page(): Html { return Html::raw( '<p>Item</p>' ); }
function asks_page(): Html { \nocache_headers(); return Html::raw( '<p>Asks</p>' ); }
function raw_page(): Html { \header( 'Cache-Control: private' ); return Html::raw( '<p>Raw</p>' ); }
function shortcode_page(): Html { return Html::raw( \do_shortcode( '[asks]' ) ); }
function cookie_page(): Html { \setcookie( 'seen', '1' ); return Html::raw( '<p>Cookie</p>' ); }
function data_get(): array {
	$headers = array( 'Cache-Control' => \wp_unslash( $_SERVER['HTTP_X_TEST_POLICY'] ?? 'public, max-age=0, s-maxage=60' ) );
	return array( 'body' => '{}', 'headers' => $headers + ( isset( $_SERVER['HTTP_X_TEST_TAG'] ) ? array( 'ETag' => '"handler"' ) : array() ) );
}
PHP,
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
// The host's page caches: Batcache, marked on the response when told to drop it, and a purge listener.
$GLOBALS['batcache'] = (object) array( 'cancel' => false );
// As Batcache does: its buffer starts first, holds the whole answer, and stores what is there when it ends.
if ( isset( $_SERVER['HTTP_X_TEST_STORE'] ) || get_option( 'test_buffer' ) ) {
	ob_start( static function ( string $body ): string {
		file_put_contents( WP_CONTENT_DIR . '/stored.json', json_encode( $GLOBALS['batcache']->cancel ? null : preg_grep( '/^cache-control/i', headers_list() ) ) );
		if ( ! preg_grep( '#^content-type: text/markdown#i', headers_list() ) ) {
			return $body;
		}
		// The host's last word on Markdown, after every other buffer has ended.
		return match ( get_option( 'test_buffer' ) ) {
			'asks'     => nocache_headers() ?? $body,
			'private'  => header( 'Cache-Control: private, no-store, max-age=0' ) ?? $body,
			'empties'  => '',
			'replaces' => 'Partial',
			default    => $body,
		};
	} );
}
function batcache_clear_url( string $url ): void {}
function batcache_cancel(): void {
	$GLOBALS['batcache']->cancel = true;
	if ( ! headers_sent() ) {
		header( 'X-Test-Batcache: cancel' );
		if ( get_option( 'test_buffer' ) === 'cancels' && preg_grep( '#^content-type: text/markdown#i', headers_list() ) ) {
			test_once( static fn () => header( 'Cache-Control: no-store' ) );
		}
	}
}
add_filter( 'sp_nginx_static_mirror', '__return_true' );
add_shortcode( 'asks', static function (): string {
	nocache_headers();
	return '<p>Shortcode</p>';
} );
function test_once( callable $call ): void {
	if ( ! isset( $GLOBALS['test_once'] ) ) {
		$GLOBALS['test_once'] = true;
		$call();
	}
}
add_filter( 'wp_using_themes', static fn ( bool $use ): bool => $use && ! isset( $_SERVER['HTTP_X_TEST_NO_THEME'] ) );
// Plugins that act on one hook each: `X-Test-Plugin: <hook> <what>, <hook> <what>`.
foreach ( array( 'init', 'wp_loaded', 'nocache_headers', 'wp_headers', 'send_headers', 'wp', 'template_redirect', 'sp_app_rendered', 'sp_content_signal', 'rss2_head', 'wp_head', 'wp_body_open', 'wp_footer', 'shutdown' ) as $hook ) {
	add_filter( $hook, static function ( mixed $value = null ) use ( $hook ): mixed {
		$plugins = array();
		foreach ( explode( ', ', $_SERVER['HTTP_X_TEST_PLUGIN'] ?? get_option( 'test_plugin', '' ) ) as $plugin ) {
			[$on, $what]    = explode( ' ', "$plugin ", 2 );
			$plugins[ $on ] = rtrim( $what );
		}
		if ( ! isset( $plugins[ $hook ] ) ) {
			return $value;
		}
		match ( $plugins[ $hook ] ) {
			'asks'    => nocache_headers(),
			// What PHP's session_start() sends.
			'session' => header( 'Cache-Control: no-store, no-cache, must-revalidate' ),
			'public'  => header( 'Cache-Control: public, max-age=86400' ),
			// A name that only contains one of the three, one in a quoted value, and one with an argument.
			'named'   => header( 'Cache-Control: public, max-age=300, x-private=1, no-cache-hint' ),
			'quoted'  => header( 'Cache-Control: public, max-age=300, x-note="kept, private, for now"' ),
			'argument' => header( 'Cache-Control: public, max-age=300, no-cache="Set-Cookie"' ),
			// Only its Markdown asks, in the words the runtime uses itself.
			'twin'    => preg_grep( '#^content-type: text/markdown#i', headers_list() ) && header( 'Cache-Control: private, no-store, max-age=0' ),
			// Throws away what was printed, or prints it again.
			'cleans'  => ob_clean(),
			'replaces' => ob_clean() && print 'Partial',
			'closes and cleans' => ( static function (): void {
				\SpacePress\Render\Cache::guard( \SpacePress\Render\Cache::PRIVATE, false );
				ob_clean();
				echo 'Partial';
			} )(),
			'reprints' => ( static function (): void {
				$printed = ob_get_contents();
				ob_clean();
				echo $printed;
			} )(),
			'untidy'  => header( 'Cache-Control: max-age=0; private' ),
			'cookie'  => setcookie( 'seen', '1' ),
			'exits'   => exit,
			'throws'  => throw new RuntimeException( 'half a page' ),
			'flushes' => ob_flush(),
			// Another answer opened inside this one.
			'opens'   => \SpacePress\Render\Cache::guard( 'public, max-age=0, s-maxage=300', true ),
			'closes'  => \SpacePress\Render\Cache::guard( \SpacePress\Render\Cache::PRIVATE, false ),
			'filter'  => $value['Cache-Control'] = 'private',
			'shares'  => $value['cache-control'] = 'public, max-age=86400',
			'tags'    => $value['ETag'] = '"wordpress"',
			'edge'    => $value['a8c-edge-cache'] = 'cache',
			'both'    => $value = array( 'Cache-Control' => 'private', 'a8c-edge-cache' => 'cache' ) + $value,
			'prints'  => print 'printed at shutdown',
			// The same policy, written another way.
			'adds'    => $value['Cache-Control'] .= ', no-transform',
			'shuffles' => $value['Cache-Control'] = implode( ',', array_reverse( explode( ', ', strtoupper( $value['Cache-Control'] ) . ', no-cache' ) ) ),
			// Another policy.
			'drops'   => $value['Cache-Control'] = str_replace( ' no-store,', '', $value['Cache-Control'] ),
			// Inside the filter itself: once, or it would call itself for ever.
			'nested'  => test_once( 'nocache_headers' ),
			// WordPress's own value, computed and not sent, while it computes the same.
			'reads'   => test_once( 'wp_get_nocache_headers' ),
			// What a request before this one, in the same process, leaves behind.
			'before'  => ( static function (): void {
				nocache_headers();
				if ( ! \SpacePress\Render\Cache::asked() ) {
					throw new LogicException( 'the request before did not ask' );
				}
				do_action( 'shutdown' );
				header_remove();
			} )(),
		};
		return $value;
	}, 0 );
}
PHP,
		),
	)
);
wp_set_current_user( 1 );
wp_insert_post(
	array(
		'post_title'  => 'News',
		'post_status' => 'publish',
	)
);
// A WordPress Page with a password at an address the app serves.
$parent = wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_title'  => 'Items',
		'post_name'   => 'items',
		'post_status' => 'publish',
	)
);
wp_insert_post(
	array(
		'post_type'     => 'page',
		'post_parent'   => $parent,
		'post_title'    => 'Locked',
		'post_name'     => 'locked',
		'post_status'   => 'publish',
		'post_password' => 'pw',
	)
);
$site->actAs( null );
$site->startServer();
$url    = $site->url();
$answer = static function ( string $path, string $plugin = '', string ...$headers ) use ( $url ): array {
	$response = wpHttp( $url . $path, headers: '' === $plugin ? $headers : array( "X-Test-Plugin: $plugin", ...$headers ) );
	return array(
		$response['status'],
		implode( ' + ', $response['headers']['cache-control'] ?? array() ),
		$response['headers']['a8c-edge-cache'][0] ?? null,
		$response['headers']['x-test-batcache'][0] ?? 'keep',
	);
};
$shared  = 'public, max-age=0, s-maxage=300, must-revalidate';
$private = 'private, no-store, max-age=0';
$public  = array( 200, $shared, 'cache', 'keep' );
$kept    = array( 200, $private, 'no-cache', 'cancel' );

// ---- ordinary answers stay as they are ---------------------------------------------------------
eq( 'a plain page is shared', $answer( '/plain/' ), $public );
eq( 'so is a page at an address WordPress has no post for', $answer( '/items/one/' ), $public );
eq( 'a missing page is shared for a short time', $answer( '/no/such/page/' ), array( 404, 'public, max-age=0, s-maxage=60, must-revalidate', 'cache', 'cancel' ) );
eq( 'a redirect to the page\'s one address is shared', $answer( '/plain' ), array( 301, $shared, 'cache', 'cancel' ) );
eq( 'a feed carries no policy of its own', $answer( '/feed/' ), array( 200, '', null, 'keep' ) );
eq( 'nor does a Markdown twin', $answer( '/plain.md' ), array( 200, '', null, 'keep' ) );
eq( 'which has left before anything can throw it away', wpHttp( "$url/plain.md", headers: array( 'X-Test-Plugin: shutdown cleans' ) )['body'], wpHttp( "$url/plain.md" )['body'] );
eq( 'a route handler\'s own policy stands', $answer( '/data.json' ), array( 200, 'public, max-age=0, s-maxage=60', 'cache', 'keep' ) );

// ---- code that asks for no caching gets it -----------------------------------------------------
foreach ( array( '/asks/', '/raw/', '/shortcode/', '/cookie/' ) as $path ) {
	eq( "$path is private", $answer( $path ), $kept );
}
foreach ( array( 'init', 'wp', 'template_redirect', 'sp_app_rendered', 'wp_head', 'wp_footer' ) as $hook ) {
	foreach ( array( 'asks', 'session', 'cookie' ) as $what ) {
		eq( "a page is private after a plugin's $what on $hook", $answer( '/plain/', "$hook $what" ), $kept );
		eq( "and one WordPress has no post for, $what on $hook", $answer( '/items/one/', "$hook $what" ), $kept );
	}
}
// On an address WordPress has no post for, it sends the same headers itself, at the same moments.
foreach ( array( 'nocache_headers filter', 'nocache_headers drops', 'nocache_headers session', 'nocache_headers nested', 'wp_headers filter', 'wp_headers asks', 'wp_headers session' ) as $plugin ) {
	eq( "a page WordPress has no post for is private after $plugin", $answer( '/items/one/', $plugin ), $kept );
	eq( "and a missing page, $plugin", $answer( '/no/such/page/', $plugin ), array( 404, $private, 'no-cache', 'cancel' ) );
}
foreach ( array( 'adds', 'shuffles' ) as $what ) {
	eq( "it stays shared when a filter $what directives", $answer( '/items/one/', "nocache_headers $what" ), $public );
	eq( "and so does a missing page, $what", $answer( '/no/such/page/', "nocache_headers $what" ), array( 404, 'public, max-age=0, s-maxage=60, must-revalidate', 'cache', 'cancel' ) );
	eq( "but not when code asks through that filter, $what", $answer( '/items/one/', "nocache_headers $what, wp asks" ), $kept );
	eq( "an earlier request in the process does not count, $what", $answer( '/items/one/', "nocache_headers $what, init before" ), $public );
}
eq( 'reading the headers is not asking', $answer( '/items/one/', 'nocache_headers reads' ), $public );
eq( 'nor is what an earlier request in the process asked', $answer( '/items/one/', 'init before' ), $public );
$cookie = wpCookieHeader( wpLoginCookie( 1 ) );
eq( 'WordPress asks for a post with a password', $answer( '/items/locked/' ), $kept );
eq( 'a signed-in visitor\'s page is private', $answer( '/items/one/', '', $cookie ), $kept );
eq( 'and when a wp_headers filter asks', $answer( '/plain/', 'wp_headers filter' ), $kept );
eq( 'a plugin cannot make a private page public', $answer( '/asks/', 'template_redirect public' ), $kept );
eq( 'nor lengthen a public one', $answer( '/plain/', 'template_redirect public' ), $public );
eq( 'a missing page is private when a plugin asks', $answer( '/no/such/page/', 'wp asks' ), array( 404, $private, 'no-cache', 'cancel' ) );
eq( 'a redirect too', $answer( '/plain', 'wp asks' ), array( 301, $private, 'no-cache', 'cancel' ) );
eq( 'a feed too', $answer( '/feed/', 'wp asks' ), $kept );
eq( 'and one on a site that serves no theme', $answer( '/feed/', 'wp asks', 'X-Test-No-Theme: 1' ), $kept );
eq( 'which otherwise carries no policy of its own', $answer( '/feed/', '', 'X-Test-No-Theme: 1' ), array( 200, '', null, 'keep' ) );
eq( 'the twin of a page that asks too', $answer( '/asks.md' ), $kept );
eq( '/llms.txt too', $answer( '/llms.txt', 'init asks' ), $kept );
eq( 'and a route handler\'s public answer', $answer( '/data.json', 'init asks' ), $kept );

// What another plugin sends later does not take the request back.
foreach ( array( 'wp_headers filter, send_headers public', 'send_headers asks, wp public', 'send_headers session, wp public', 'init asks, wp_loaded public', 'init session, wp_loaded public', 'wp_head asks, wp_footer public', 'wp_head session, wp_body_open public', 'wp_head session, wp_footer public', 'wp_body_open session, wp_footer public', 'template_redirect asks, wp_footer public', 'wp session, template_redirect public', 'template_redirect session, sp_app_rendered public', 'sp_app_rendered session, wp_head public' ) as $plugins ) {
	eq( "a page stays private after $plugins", $answer( '/plain/', $plugins ), $kept );
	eq( "and one WordPress has no post for, $plugins", $answer( '/items/one/', $plugins ), $kept );
}
// A page that is private already has the last word too, whoever made it private.
foreach ( array( '/asks/', '/raw/', '/shortcode/', '/cookie/', '/plain/?undeclared=1' ) as $path ) {
	foreach ( array( 'wp_head public', 'wp_footer public', 'wp_footer opens' ) as $plugin ) {
		eq( "$path stays private after $plugin", $answer( $path, $plugin ), $kept );
	}
}
eq( 'an answer opened inside a page can make it private', $answer( '/plain/', 'wp_footer closes' ), $kept );
eq( 'and no more public than it was', $answer( '/plain/', 'wp_footer opens' ), $public );
// A page that does not reach its end, or whose first part has left.
eq( 'a page cut short is not shared', $answer( '/plain/', 'wp_footer exits' ), $kept );
eq( 'nor one that fails half-way', array_slice( $answer( '/plain/', 'wp_footer throws' ), 1 ), array_slice( $kept, 1 ) );
eq( 'one printed again at the end still is', $answer( '/plain/', 'shutdown reprints' ), $public );
eq( 'nor one flushed before its end', $answer( '/plain/', 'wp_body_open flushes' ), $kept );
eq( 'whatever is sent after that', $answer( '/plain/', 'wp_body_open flushes, wp_footer public', 'X-Test-Store: 1' ), $kept );
// The feed's template runs hooks as well, with a theme and without one.
foreach ( array( 'rss2_head asks', 'rss2_head session', 'wp session, rss2_head public' ) as $plugin ) {
	eq( "a feed is private after $plugin", $answer( '/feed/', $plugin ), $kept );
	eq( "and without a theme, $plugin", $answer( '/feed/', $plugin, 'X-Test-No-Theme: 1' ), $kept );
}
// A reader that has the feed gets WordPress's 304, sent with its headers before anything else runs.
$feed = wpHttp( "$url/feed/" )['headers']['etag'][0] ?? '';
check( 'a feed has an ETag', '' !== $feed );
eq( 'its 304 leaves with what a filter returns', $answer( '/feed/', 'wp_headers shares', "If-None-Match: $feed" ), array( 304, 'public, max-age=86400', null, 'keep' ) );
foreach ( array( 'asks', 'session' ) as $what ) {
	eq( "and is private when code $what first", $answer( '/feed/', "init $what, wp_headers shares", "If-None-Match: $feed" ), array( 304, $private, 'no-cache', 'cancel' ) );
}
eq( 'the edge header of a filter gives way too', $answer( '/feed/', 'init asks, wp_headers edge', "If-None-Match: $feed" ), array( 304, $private, 'no-cache', 'cancel' ) );
eq( 'also beside a policy that is private already', $answer( '/feed/', 'wp_headers both', "If-None-Match: $feed" ), array( 304, 'private', 'no-cache', 'cancel' ) );
eq( 'and stays when nobody asked', $answer( '/feed/', 'wp_headers edge', "If-None-Match: $feed" ), array( 304, '', 'cache', 'keep' ) );
// A validator belongs to the shared page alone.
$conditional = static function ( string $plugin = '', ?string $tag = null ) use ( $url ): array {
	$response = wpHttp( "$url/plain/", headers: array( "X-Test-Plugin: $plugin", ...( null === $tag ? array() : array( "If-None-Match: $tag" ) ) ) );
	return array( $response['status'], $response['headers']['etag'][0] ?? null, $response['headers']['cache-control'][0] ?? null, '' === $response['body'] );
};
$tag = $conditional()[1];
check( 'a shared page has an ETag', is_string( $tag ), $tag );
eq( 'and answers it with an empty 304 no cache keeps', $conditional( '', $tag ), array( 304, $tag, $private, true ) );
eq( 'a page that turns private has none and is sent whole', $conditional( 'wp_footer asks', $tag ), array( 200, null, $private, false ) );
eq( 'a tag from wp_headers gives way to the page\'s own', $conditional( 'wp_headers tags' ), array( 200, $tag, $shared, false ) );
eq( 'which answers with a 304 as before', $conditional( 'wp_headers tags', $tag ), array( 304, $tag, $private, true ) );
eq( 'and the other names nothing', $conditional( 'wp_headers tags', '"wordpress"' )[0], 200 );
eq( 'a route handler keeps its own', wpHttp( "$url/data.json", headers: array( 'X-Test-Tag: 1', 'X-Test-Plugin: wp_headers tags' ) )['headers']['etag'], array( '"handler"' ) );
// What Batcache finds when its own buffer ends, after the page's.
$kept_by_batcache = static function ( string $path, string $plugin = '' ) use ( $answer, $site ): mixed {
	$answer( $path, $plugin, 'X-Test-Store: 1' );
	$found = json_decode( (string) file_get_contents( $site->content . '/stored.json' ), true );
	return null === $found ? null : array_values( $found );
};
eq( 'Batcache keeps a shared page with its policy', $kept_by_batcache( '/plain/' ), array( "Cache-Control: $shared" ) );
foreach ( array( 'wp_footer asks', 'wp_footer session', 'wp_footer exits', 'wp_head session, wp_footer public' ) as $plugin ) {
	eq( "and none after $plugin", $kept_by_batcache( '/plain/', $plugin ), null );
}
eq( 'nor a page that asked itself', $kept_by_batcache( '/asks/', 'wp_footer public' ), null );
eq( 'nor a feed whose template asked', $kept_by_batcache( '/feed/', 'rss2_head asks' ), null );
// HEAD prints no page, so it has no validator: what a plugin prints as the request ends is not the page.
$headed = static function ( string $plugin ) use ( $url ): array {
	$headers = wpHttp( "$url/plain/", 'HEAD', headers: array( "X-Test-Plugin: $plugin" ) )['headers'];
	return array( $headers['cache-control'] ?? null, $headers['a8c-edge-cache'] ?? null, $headers['x-test-batcache'] ?? null, $headers['etag'] ?? null );
};
foreach ( array( '', 'shutdown prints' ) as $plugin ) {
	eq( "HEAD is shared as GET is, without an ETag: $plugin", $headed( $plugin ), array( array( $shared ), array( 'cache' ), null, null ) );
}

// Whole directive names count, whatever their argument.
foreach ( array( 'named', 'quoted' ) as $what ) {
	eq( "a page stays shared after a $what policy", $answer( '/plain/', "template_redirect $what" ), $public );
}
foreach ( array( 'argument', 'untidy' ) as $what ) {
	eq( "a page is private after an $what policy", $answer( '/plain/', "template_redirect $what" ), $kept );
	eq( "and when it comes while the page prints, $what", $answer( '/plain/', "wp_footer $what" ), $kept );
}
$policy = 'public, max-age=60, x-private=1';
eq( 'a route handler\'s own names are its own', $answer( '/data.json', '', "X-Test-Policy: $policy" ), array( 200, $policy, 'cache', 'keep' ) );
$policy = 'public, max-age=60, no-cache="Set-Cookie"';
eq( 'and it can ask with an argument', $answer( '/data.json', '', "X-Test-Policy: $policy" ), array( 200, $policy, 'no-cache', 'cancel' ) );

// The read index holds the pages a shared cache may keep, and no other.
$recorded = $GLOBALS['wpdb']->get_col( "SELECT DISTINCT url FROM {$GLOBALS['wpdb']->prefix}sp__app_reads" );
eq( 'a page that asks is not recorded', array_values( array_intersect( array( '/asks/', '/raw/', '/shortcode/', '/asks.md' ), $recorded ) ), array() );

// ---- prebuilt pages ------------------------------------------------------------------------------
$prebuilt = static fn ( string $path ): array => array( isset( wpHttp( $url . $path )['headers']['x-spacepress-prebuilt'] ), $answer( $path ) );
$stored   = static function (): array {
	$names = array_map( static fn ( string $file ): string => basename( $file, '.html' ), glob( \SpacePress\Render\Prebuilt::dir() . '/*.html' ) ?: array() );
	sort( $names );
	return $names;
};
\SpacePress\Render\Prebuilt::build();
eq( 'only a page nobody asked about is stored', $stored(), array( 'plain' ) );
eq( 'and served from its file', $prebuilt( '/plain/' ), array( true, $public ) );
eq( 'the others render per request', $prebuilt( '/asks/' ), array( false, $kept ) );
// Serving the file runs filters too.
foreach ( array( 'asks', 'session', 'cookie' ) as $what ) {
	check( "the file is served when a filter $what", isset( wpHttp( "$url/plain/", headers: array( "X-Test-Plugin: sp_content_signal $what" ) )['headers']['x-spacepress-prebuilt'] ) );
	eq( "and is private, $what", $answer( '/plain/', "sp_content_signal $what" ), $kept );
}
$c = \SpacePress\Wp\NginxStatic::mirrorRoot() . '/c';
check( 'the web server\'s copy holds the page', is_file( "$c/plain/index.html" ) );
check( 'and none of the others', ! is_dir( "$c/asks" ) && ! is_dir( "$c/raw" ) && ! is_dir( "$c/shortcode" ) && ! is_dir( "$c/cookie" ) );
// A plugin that starts to ask: the stored copy goes at the next build, whichever hook it asks on.
foreach ( array( 'init', 'wp', 'template_redirect', 'sp_app_rendered', 'wp_head', 'wp_footer' ) as $hook ) {
	foreach ( array( 'asks', 'session' ) as $what ) {
		update_option( 'test_plugin', "$hook $what" );
		\SpacePress\Render\Prebuilt::build();
		eq( "nothing is stored when a plugin's $what runs on $hook", array( $stored(), is_file( "$c/plain/index.html" ) ), array( array(), false ) );
		delete_option( 'test_plugin' );
		\SpacePress\Render\Prebuilt::build();
		eq( 'and the page is again after it stops', $stored(), array( 'plain' ) );
	}
}
foreach ( array( 'init asks, wp_loaded public', 'send_headers asks, wp public', 'wp_head asks, wp_footer public', 'wp_head session, wp_footer public', 'wp_footer exits' ) as $plugins ) {
	update_option( 'test_plugin', $plugins );
	\SpacePress\Render\Prebuilt::build();
	eq( "nothing is stored after $plugins", $stored(), array() );
}
delete_option( 'test_plugin' );
// Behind a page cache's buffer, which holds the headers until the request ends, the Markdown is stored too.
$twins = static fn (): array => array_map( 'basename', glob( \SpacePress\Render\Prebuilt::dir() . '/*.md' ) ?: array() );
update_option( 'test_buffer', '1' );
\SpacePress\Render\Prebuilt::build();
eq( 'a page and its Markdown are stored behind a buffer', array( $stored(), $twins() ), array( array( 'plain' ), array( 'plain.md' ) ) );
update_option( 'test_plugin', 'shutdown twin' );
\SpacePress\Render\Prebuilt::build();
eq( 'but not Markdown that asks at the end', array( $stored(), $twins() ), array( array( 'plain' ), array() ) );
update_option( 'test_plugin', 'shutdown reprints' );
\SpacePress\Render\Prebuilt::build();
eq( 'Markdown printed again at the end is stored', array( $stored(), $twins() ), array( array( 'plain' ), array( 'plain.md' ) ) );
delete_option( 'test_plugin' );
foreach ( array( 'asks', 'private', 'cancels', 'empties', 'replaces' ) as $host ) {
	update_option( 'test_buffer', $host );
	\SpacePress\Render\Prebuilt::build();
	eq( "nor when the host $host as its buffer ends", array( $stored(), $twins() ), array( array( 'plain' ), array() ) );
}
foreach ( array( '1', '' ) as $buffer ) {
	update_option( 'test_buffer', $buffer );
	foreach ( array( 'cleans', 'replaces', 'closes and cleans' ) as $what ) {
		update_option( 'test_plugin', "shutdown $what" );
		\SpacePress\Render\Prebuilt::build();
		$file = \SpacePress\Render\Prebuilt::dir() . '/plain.md';
		check( "Markdown is stored with its document or not at all when a plugin $what at the end", ! is_file( $file ) || str_contains( (string) file_get_contents( $file ), 'Hello' ) );
	}
}
delete_option( 'test_plugin' );
check( 'which is served whole after that', str_contains( wpHttp( "$url/plain.md" )['body'], 'Hello' ) );
delete_option( 'test_buffer' );
\SpacePress\Render\Prebuilt::build();
eq( 'nor without one is it left out', $twins(), array( 'plain.md' ) );
// Two jobs overlap: a plugin starts to ask while the first holds its answer, and the second is refused.
$queued  = static fn (): int => count( as_get_scheduled_actions( array( 'hook' => \SpacePress\Render\Prebuilt::ACTION, 'per_page' => -1 ), 'ids' ) );
$before  = $queued();
$overlap = static function ( mixed $response ) use ( &$overlap ): mixed {
	remove_filter( 'http_response', $overlap );
	update_option( 'test_plugin', 'wp asks' );
	\SpacePress\Render\Prebuilt::build( array( '/plain' ) );
	return $response;
};
add_filter( 'http_response', $overlap );
\SpacePress\Render\Prebuilt::build( array( '/plain' ) );
eq( 'the first job does not store what it rendered before', array( $stored(), is_file( "$c/plain/index.html" ) ), array( array(), false ) );
eq( 'and the refusal queues no other', $queued(), $before );
delete_option( 'test_plugin' );
\SpacePress\Render\Prebuilt::build();
eq( 'the next build stores the page again', $stored(), array( 'plain' ) );
// Copies an earlier runtime stored are not served once the runtime is updated.
file_put_contents( \SpacePress\Render\Prebuilt::dir() . '/asks.html', '<p>Stored before</p>' );
check( 'an earlier runtime serves its stored copy', $prebuilt( '/asks/' )[0] );
$runtime = $site->content . '/plugins/spacepress-runtime/spacepress-runtime.php';
$source  = (string) file_get_contents( $runtime );
$updated = str_replace( "'SP_RUNTIME_HASH', 'tests'", "'SP_RUNTIME_HASH', 'updated'", $source );
check( 'the runtime is updated', $updated !== $source );
file_put_contents( $runtime, $updated );
eq( 'the updated one renders the page instead', $prebuilt( '/asks/' ), array( false, $kept ) );

finish( 'no_cache_headers_test' );
