<?php

declare(strict_types=1);

define( 'SP_TEST_HTTP_SAPI', true );

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$base_schema = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$site        = wpSite(
	'ultra-perf',
	array(
		'schema'    => $base_schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
	)
);
$site->app();

use SpacePress\App;
use SpacePress\Db;
use SpacePress\JsJobs;
use SpacePress\JsPromise;
use SpacePress\Render\Cache;
use SpacePress\Render\RoutePlan;
use SpacePress\Schema;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\NginxStatic;
use SpacePress\Wp\PageCaches;
use SpacePress\Wp\Plugin;

// ---------------------------------------------------------------------------
// 0. Seamless WordPress feature preservation (oEmbed autodiscovery, discovery
//    metadata, REST, styles, fonts, blocks, widgets, sitemaps, author privacy)
//    Run against the real booted `$wp` site before any synthetic Plugin fixtures.
// ---------------------------------------------------------------------------

$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['REQUEST_URI']    = '/about';
unset( $_SERVER['HTTP_AUTHORIZATION'], $_COOKIE['zi_session'], $_COOKIE['wordpress_logged_in_abc'] );
$_GET = array();
wp_set_current_user( 0 );

// All native WP features remain registered and intact for anonymous visitors.
eq( 'oEmbed autodiscovery stays enabled', apply_filters( 'embed_oembed_discover', true ), true );
check( 'wp_oembed_add_discovery_links remains registered', has_action( 'wp_head', 'wp_oembed_add_discovery_links' ) !== false );
check( 'wp_oembed_add_host_js remains registered', has_action( 'wp_head', 'wp_oembed_add_host_js' ) !== false );
check( 'rest_output_link_wp_head remains registered', has_action( 'wp_head', 'rest_output_link_wp_head' ) !== false );
check( 'rest_output_link_header remains registered', has_action( 'template_redirect', 'rest_output_link_header' ) !== false );
check( 'wp_oembed_register_route remains registered', has_action( 'rest_api_init', 'wp_oembed_register_route' ) !== false );
check( 'wp_sitemaps_get_server remains registered', has_action( 'init', 'wp_sitemaps_get_server' ) !== false );
check( 'wp_widgets_init remains registered', has_action( 'init', 'wp_widgets_init' ) !== false );
check( 'wp_enqueue_global_styles remains registered', has_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' ) !== false );
check( 'wp_print_font_faces remains registered', has_action( 'wp_head', 'wp_print_font_faces' ) !== false );
check( 'feed_links remains registered', has_action( 'wp_head', 'feed_links' ) !== false );

// Anonymous visitor rendering a newly published post with an uncached discovery-only oEmbed URL
// (no rebuild, no author opt-in, no dummy hooks).
$embed_post_id = wp_insert_post(
	array(
		'post_title'   => 'Runtime Discovered Embed Post',
		'post_status'  => 'publish',
		'post_type'    => 'post',
		'post_author'  => 1,
		'post_content' => "Intro paragraph.\n\nhttps://embeds.example.test/cards/demo-42\n",
	),
	true
);
check( 'created runtime post for discovery-only oEmbed test', is_int( $embed_post_id ) && $embed_post_id > 0 );
$allow_test_host = static function ( array $args ): array {
	$args['reject_unsafe_urls'] = false;
	return $args;
};
$embed_http_stub = static function ( mixed $pre, array $args, string $url ): mixed {
	if ( 'https://embeds.example.test/cards/demo-42' === $url ) {
		return array(
			'headers'  => array( 'content-type' => 'text/html; charset=utf-8' ),
			'body'     => '<!doctype html><html><head><link rel="alternate" type="application/json+oembed" href="https://embeds.example.test/oembed.json?url=demo-42" /></head><body>Demo</body></html>',
			'response' => array(
				'code'    => 200,
				'message' => 'OK',
			),
		);
	}
	if ( str_starts_with( $url, 'https://embeds.example.test/oembed.json' ) ) {
		return array(
			'headers'  => array( 'content-type' => 'application/json; charset=utf-8' ),
			'body'     => wp_json_encode(
				array(
					'version'       => '1.0',
					'type'          => 'rich',
					'provider_name' => 'Demo',
					'html'          => '<blockquote class="wp-embedded-content"><a href="https://embeds.example.test/cards/demo-42">Live Discovered Embed 42</a></blockquote><iframe class="wp-embedded-content" sandbox="allow-scripts" security="restricted" src="https://embeds.example.test/cards/demo-42/embed/" width="600" height="300"></iframe>',
					'width'         => 600,
					'height'        => 300,
				)
			),
			'response' => array(
				'code'    => 200,
				'message' => 'OK',
			),
		);
	}
	return $pre;
};
add_filter( 'http_request_args', $allow_test_host );
add_filter( 'pre_http_request', $embed_http_stub, 10, 3 );
$embed_post      = get_post( $embed_post_id );
$GLOBALS['post'] = $embed_post;
setup_postdata( $embed_post );
wp_set_current_user( 0 );
$rendered_embed_html = apply_filters( 'the_content', (string) $embed_post->post_content );
remove_filter( 'pre_http_request', $embed_http_stub, 10 );
remove_filter( 'http_request_args', $allow_test_host );
check(
	'anonymous visitor renders uncached discovery-only oEmbed via the_content without rebuild',
	str_contains( $rendered_embed_html, 'Live Discovered Embed 42' )
		&& str_contains( $rendered_embed_html, 'wp-embedded-content' )
		&& str_contains( $rendered_embed_html, 'wp-embed' ),
	$rendered_embed_html
);

// Public post oEmbed discovery links + REST /oembed/1.0/embed endpoint + Hardening author privacy.
$prev_wp_query                    = $GLOBALS['wp_query'] ?? null;
$GLOBALS['wp_query']              = new WP_Query( array( 'p' => $embed_post_id ) );
$GLOBALS['wp_query']->is_singular = true;
ob_start();
wp_oembed_add_discovery_links();
$discovery_links     = (string) ob_get_clean();
$GLOBALS['wp_query'] = $prev_wp_query;
check(
	'public post emits oEmbed JSON discovery link in <head>',
	str_contains( $discovery_links, 'type="application/json+oembed"' ) && str_contains( $discovery_links, 'oembed' ),
	$discovery_links
);

$oembed_req = new WP_REST_Request( 'GET', '/oembed/1.0/embed' );
$oembed_req->set_param( 'url', get_permalink( $embed_post_id ) );
$oembed_res  = rest_do_request( $oembed_req );
$oembed_data = $oembed_res->get_data();
eq( 'anonymous /oembed/1.0/embed returns HTTP 200 for public post', $oembed_res->get_status(), 200 );
eq( 'oEmbed response includes post title', $oembed_data['title'] ?? null, 'Runtime Discovered Embed Post' );
eq( 'oEmbed author_name masked to site name under SpacePress author privacy', $oembed_data['author_name'] ?? null, get_bloginfo( 'name' ) );
eq( 'oEmbed author_url masked to home URL under SpacePress author privacy', $oembed_data['author_url'] ?? null, get_home_url() );
wp_reset_postdata();
wp_delete_post( $embed_post_id, true );

// ---------------------------------------------------------------------------
// 1. NginxStatic: path unwrapping, safe paths, mirror lifecycle
// ---------------------------------------------------------------------------

eq( 'unwrap /wp-content/uploads/c', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c' ), '/' );
eq( 'unwrap /wp-content/uploads/c/', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/' ), '/' );
eq( 'unwrap /wp-content/uploads/c/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/index.html' ), '/' );
eq( 'unwrap /wp-content/uploads/sp/c/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/sp/c/index.html' ), '/' );
eq( 'unwrap /wp-content/uploads/sp/c/about/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/sp/c/about/index.html' ), '/about/' );
eq( 'unwrap /wp-content/uploads/c/about/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/about/index.html' ), '/about/' );
eq( 'unwrap /wp-content/uploads/c/about.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/about.html' ), '/about' );
eq( 'unwrap /wp-content/uploads/c/articles/hello', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/articles/hello' ), '/articles/hello' );
eq( 'unwrap ignores ordinary app paths', NginxStatic::unwrapRewrittenPath( '/articles/hello' ), null );
eq( 'unwrap ignores sibling uploads path', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/custom/index.html' ), null );

eq( 'safe relative path accepts normal page', NginxStatic::isSafeRelativePath( 'about/index.html' ), true );
eq( 'safe relative path accepts .well-known', NginxStatic::isSafeRelativePath( '.well-known/acme-challenge/abc' ), true );
eq( 'safe relative path rejects traversal', NginxStatic::isSafeRelativePath( '../wp-config.php' ), false );
eq( 'safe relative path rejects hidden dotfile', NginxStatic::isSafeRelativePath( '.env' ), false );
eq( 'safe relative path rejects .php', NginxStatic::isSafeRelativePath( 'shell.php' ), false );
eq( 'safe relative path rejects .phtml', NginxStatic::isSafeRelativePath( 'shell.phtml' ), false );

$mirror_tmp = sys_get_temp_dir() . '/sp-nginx-test-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
mkdir( $mirror_tmp, 0755, true );
$mirror_filter = static fn (): string => $mirror_tmp;
add_filter( 'sp_nginx_static_dir', $mirror_filter );

$enable_mirror = static fn (): bool => true;
$disable_mirror = static fn (): bool => false;

// Privacy/coming-soon gates
update_option( 'blog_public', 1 );
delete_option( 'wpcom_public_coming_soon' );
delete_option( 'wpcom_coming_soon' );
putenv( 'AT_PRIVACY_MODEL=' );

eq( 'allowsPublicMirror is false by default', NginxStatic::allowsPublicMirror(), false );
add_filter( 'sp_nginx_static_mirror', $enable_mirror );
eq( 'allowsPublicMirror is true when enabled on public site', NginxStatic::allowsPublicMirror(), true );

update_option( 'blog_public', -1 );
eq( 'allowsPublicMirror blocks private site (blog_public=-1)', NginxStatic::allowsPublicMirror(), false );
update_option( 'blog_public', 1 );

update_option( 'wpcom_public_coming_soon', 1 );
eq( 'allowsPublicMirror blocks coming-soon site', NginxStatic::allowsPublicMirror(), false );
delete_option( 'wpcom_public_coming_soon' );

putenv( 'AT_PRIVACY_MODEL=wp_uploads' );
eq( 'allowsPublicMirror blocks AT_PRIVACY_MODEL=wp_uploads', NginxStatic::allowsPublicMirror(), false );
putenv( 'AT_PRIVACY_MODEL=public' );
eq( 'allowsPublicMirror allows AT_PRIVACY_MODEL=public', NginxStatic::allowsPublicMirror(), true );
putenv( 'AT_PRIVACY_MODEL=' );

// Foreign directory without ownership marker must be refused
$foreign_v = $mirror_tmp . '/v';
mkdir( $foreign_v, 0755, true );
$dummy_schema = new Schema( array( 'version' => 5, 'reserved' => array(), 'collections' => array(), 'globals' => array(), 'app' => array() ) );
$dummy_plugin = new Plugin( $mirror_tmp, $mirror_tmp . '/plugin.php', $dummy_schema );
eq( 'writePage refuses foreign unowned v/ directory', NginxStatic::writePage( $dummy_plugin, 'b1', '/about', '<html><body>hi</body></html>' ), false );
rmdir( $foreign_v );

// Build ID traversal (`..`, `.`, dots) must be strictly refused (C1)
eq( 'writePage refuses .. build ID traversal', NginxStatic::writePage( $dummy_plugin, '..', '/pwn', '<html>x</html>' ), false );
eq( 'writePage refuses dotted build ID', NginxStatic::writePage( $dummy_plugin, 'v1.0', '/about', '<html>x</html>' ), false );
eq( 'activateBuild refuses .. build ID traversal', NginxStatic::activateBuild( '..' ), false );

// Full write -> gzip sibling -> atomic symlink -> selective purge -> kill-switch revoke
$big_html = '<!doctype html><html><head><meta charset="utf-8"><title>About</title></head><body>' . str_repeat( '<p>SpacePress enterprise static page content.</p>', 30 ) . '</body></html>';
eq( 'writePage writes root page', NginxStatic::writePage( $dummy_plugin, 'build-001', '/', $big_html ), true );
eq( 'writePage writes nested page', NginxStatic::writePage( $dummy_plugin, 'build-001', '/about', $big_html ), true );
check( 'ownership marker created in v/', is_file( $mirror_tmp . '/v/' . NginxStatic::OWNERSHIP_MARKER ) );
check( 'root index.html exists', is_file( $mirror_tmp . '/v/build-001/index.html' ) );
check( 'root index.html.gz sibling exists', is_file( $mirror_tmp . '/v/build-001/index.html.gz' ) );
check( 'about/index.html exists', is_file( $mirror_tmp . '/v/build-001/about/index.html' ) );

// A withdrawal between batches must reach a staged build even before c exists.
NginxStatic::writePage( $dummy_plugin, 'build-001', '/withdrawn', $big_html );
$staged = $mirror_tmp . '/v/build-001/withdrawn/index.html';
check( 'first batch staged both representations', is_file( $staged ) && is_file( "$staged.gz" ) );
NginxStatic::purgePaths( array( '/withdrawn/' ) );
check( 'cold purge withdraws staged plain and compressed pages', ! is_file( $staged ) && ! is_file( "$staged.gz" ) );

// Foreign non-symlink uploads/c/ must not be overwritten
mkdir( $mirror_tmp . '/c', 0755, true );
eq( 'activateBuild refuses non-symlink foreign c/ directory', NginxStatic::activateBuild( 'build-001' ), false );
rmdir( $mirror_tmp . '/c' );

eq( 'hasActiveMirror is false before activation', NginxStatic::hasActiveMirror(), false );
eq( 'activateBuild atomically links c -> v/build-001', NginxStatic::activateBuild( 'build-001' ), true );
eq( 'c symlink target is relative v/build-001', readlink( $mirror_tmp . '/c' ), 'v/build-001' );
eq( 'hasActiveMirror is true after activation', NginxStatic::hasActiveMirror(), true );

check( 'activating a later batch keeps only listed pages', ! is_file( $mirror_tmp . '/c/withdrawn/index.html' ) && is_file( $mirror_tmp . '/c/about/index.html' ) );
NginxStatic::writePage( $dummy_plugin, 'next', '/about', $big_html );
NginxStatic::writePage( $dummy_plugin, 'next', '/keep', $big_html );

// Selective purge deletes only the invalidated page + .gz sibling
NginxStatic::purgePaths( array( '/about' ) );
check( 'purged /about/index.html removed', ! is_file( $mirror_tmp . '/v/build-001/about/index.html' ) );
check( 'purged /about/index.html.gz removed', ! is_file( $mirror_tmp . '/v/build-001/about/index.html.gz' ) );
check( 'purge covers the pending build beside an active one', ! is_file( $mirror_tmp . '/v/next/about/index.html' ) && ! is_file( $mirror_tmp . '/v/next/about/index.html.gz' ) );
check( 'another staged page survives the purge', is_file( $mirror_tmp . '/v/next/keep/index.html' ) );
check( 'unpurged root index.html remains', is_file( $mirror_tmp . '/v/build-001/index.html' ) );

// A prebuilt page shares one inode with Nginx. Each render replaces that inode by rename.
$source = $mirror_tmp . '/prebuilt.html';
$public = $mirror_tmp . '/c/about/index.html';
$publish = static fn ( string $html ): bool => NginxStatic::writePage( $dummy_plugin, 'build-001', '/about', $html, $source );
file_put_contents( $source, $big_html );
eq( 'link a prebuilt page', $publish( $big_html ), true );
eq( 'linked HTML is a regular file', is_link( $public ), false );
eq( 'public and private pages share bytes', fileinode( $public ), fileinode( $source ) );
eq( 'gzip is derived from the published HTML', gzdecode( file_get_contents( "$public.gz" ) ), $big_html );
eq( 'replaying the same inode succeeds', $publish( $big_html ), true );
clearstatcache();
eq( 'replay leaves exactly two directory entries', stat( $source )['nlink'], 2 );
$replacement = str_replace( 'About', 'Today', $big_html );
file_put_contents( "$source.next", $replacement );
rename( "$source.next", $source );
eq( 'private replacement leaves the old public response intact', file_get_contents( $public ), $big_html );
eq( 'a superseded writer cannot publish another render before it is ready', $publish( $big_html ), false );
eq( 'superseded HTML is withdrawn', is_file( $public ), false );
eq( 'superseded gzip is withdrawn', is_file( "$public.gz" ), false );
eq( 'publish the replacement inode', $publish( $replacement ), true );
eq( 'an older writer cannot publish another render', $publish( $big_html ), false );
eq( 'new HTML survives an older writer', file_get_contents( $public ), $replacement );
eq( 'new gzip survives an older writer', gzdecode( file_get_contents( "$public.gz" ) ), $replacement );
$gate = static fn ( bool $allow, string $path ): bool => $allow && '/about' !== $path;
add_filter( 'sp_prebuilt_serve', $gate, 10, 2 );
eq( 'a gated path cannot publish even with a public homepage', $publish( $replacement ), false );
eq( 'a path veto withdraws its HTML', is_file( $public ), false );
eq( 'a path veto withdraws its compressed HTML', is_file( "$public.gz" ), false );
eq( 'the private prebuild survives', file_get_contents( $source ), $replacement );
remove_filter( 'sp_prebuilt_serve', $gate );
eq( 'the public path can be published again', $publish( $replacement ), true );
unlink( $source );
symlink( $mirror_tmp . '/v/build-001/index.html', $source );
eq( 'symlinked prebuild fails closed', $publish( $big_html ), false );
eq( 'link failure withdraws old HTML', is_file( $public ), false );
eq( 'link failure withdraws old gzip', is_file( "$public.gz" ), false );
unlink( $source );

$root_gate = static fn ( bool $allow, string $path ): bool => $allow && '/' !== $path;
add_filter( 'sp_prebuilt_serve', $root_gate, 10, 2 );
eq( 'the homepage gate refuses a new root page', NginxStatic::writePage( $dummy_plugin, 'build-001', '/', $big_html ), false );
eq( 'a homepage veto withdraws its HTML', is_file( $mirror_tmp . '/c/index.html' ), false );
eq( 'a homepage veto withdraws its gzip', is_file( $mirror_tmp . '/c/index.html.gz' ), false );
remove_filter( 'sp_prebuilt_serve', $root_gate );

// Whole-site purge /* triggers atomic revoke()
NginxStatic::purgePaths( array( '/*' ) );
eq( '/* purge unlinks c symlink (kill-switch)', is_link( $mirror_tmp . '/c' ), false );
eq( 'hasActiveMirror is false after revoke', NginxStatic::hasActiveMirror(), false );

remove_filter( 'sp_nginx_static_mirror', $enable_mirror );
remove_filter( 'sp_nginx_static_dir', $mirror_filter );

// ---------------------------------------------------------------------------
// 2. Render\Cache & Batcache regex compatibility + PageCaches vary/cancel
// ---------------------------------------------------------------------------

$_SERVER['REQUEST_METHOD'] = 'GET';
unset( $_COOKIE['zi_session'], $_COOKIE['__Host-zi_session'] );
[$default_cc, $default_share] = Cache::policy( 200, true, false, 300 );
eq( 'default GET public Cache-Control unchanged', $default_cc, 'public, max-age=0, s-maxage=300, must-revalidate' );
eq( 'default GET public shareable', $default_share, true );

// Non-GET must never be shared
$_SERVER['REQUEST_METHOD'] = 'POST';
[$post_cc, $post_share] = Cache::policy( 200, true, false, 300 );
eq( 'POST never receives public cache headers', $post_cc, Cache::PRIVATE );
eq( 'POST not shareable', $post_share, false );
$_SERVER['REQUEST_METHOD'] = 'GET';

// SWR ordering must preserve Batcache greedy regex `/^Cache-Control:.*max-?age=(\d+)/i`
$swr_filter = static fn (): int => 60;
add_filter( 'sp_app_stale_while_revalidate', $swr_filter );
[$swr_cc, $swr_share] = Cache::policy( 200, true, false, 300 );
remove_filter( 'sp_app_stale_while_revalidate', $swr_filter );
eq( 'SWR placed before s-maxage', $swr_cc, 'public, max-age=0, stale-while-revalidate=60, s-maxage=300, must-revalidate' );
eq( 'SWR still shareable', $swr_share, true );
$batcache_match = array();
preg_match( '/^Cache-Control:.*max-?age=(\d+)/i', 'Cache-Control: ' . $swr_cc, $batcache_match );
eq( 'Batcache greedy max-age regex still extracts s-maxage=300', (int) ( $batcache_match[1] ?? 0 ), 300 );

// Automatic WP Cloud edge SWR default (when `edge_cache_purge_uris` is active) + env/filter overrides
$edge_purge_noop = static function (): void {};
add_action( 'edge_cache_purge_uris', $edge_purge_noop );
[$wpcloud_swr_cc] = Cache::policy( 200, true, false, 300 );
eq( 'WP Cloud edge host enables default stale-while-revalidate=60', $wpcloud_swr_cc, 'public, max-age=0, stale-while-revalidate=60, s-maxage=300, must-revalidate' );
[$wpcloud_short_cc] = Cache::policy( 200, true, false, 30 );
eq( 'WP Cloud default SWR clamps to short window', $wpcloud_short_cc, 'public, max-age=0, stale-while-revalidate=30, s-maxage=30, must-revalidate' );
$disable_swr = static fn (): int => 0;
add_filter( 'sp_app_stale_while_revalidate', $disable_swr );
[$wpcloud_off_cc] = Cache::policy( 200, true, false, 300 );
remove_filter( 'sp_app_stale_while_revalidate', $disable_swr );
eq( 'sp_app_stale_while_revalidate filter=0 disables WP Cloud default SWR', $wpcloud_off_cc, 'public, max-age=0, s-maxage=300, must-revalidate' );
remove_action( 'edge_cache_purge_uris', $edge_purge_noop );

putenv( 'SP_APP_STALE_WHILE_REVALIDATE=45' );
[$env_swr_cc] = Cache::policy( 200, true, false, 300 );
putenv( 'SP_APP_STALE_WHILE_REVALIDATE' );
eq( 'SP_APP_STALE_WHILE_REVALIDATE env configures default SWR', $env_swr_cc, 'public, max-age=0, stale-while-revalidate=45, s-maxage=300, must-revalidate' );

// Shareable 404 policy: short edge TTL only for anonymous, unguarded GET/HEAD
$_SERVER['REQUEST_METHOD'] = 'GET';
eq( 'not_found_policy anonymous unguarded GET returns short public TTL', Cache::not_found_policy( true, false ), Cache::NOT_FOUND );
$_SERVER['REQUEST_METHOD'] = 'HEAD';
eq( 'not_found_policy anonymous unguarded HEAD returns short public TTL', Cache::not_found_policy( true, false ), Cache::NOT_FOUND );
$_SERVER['REQUEST_METHOD'] = 'POST';
eq( 'not_found_policy POST stays private', Cache::not_found_policy( true, false ), Cache::PRIVATE );
$_SERVER['REQUEST_METHOD'] = 'GET';
eq( 'not_found_policy authenticated stays private', Cache::not_found_policy( false, false ), Cache::PRIVATE );
eq( 'not_found_policy guarded stays private', Cache::not_found_policy( true, true ), Cache::PRIVATE );

// Identity cookie cancels Batcache early & vary_cache_on_function registers once
$batcache_cancelled = 0;
$batcache_vary_fns  = array();
if ( ! function_exists( 'batcache_cancel' ) ) {
	function batcache_cancel(): void {
		$GLOBALS['__test_batcache_cancelled'] = ( $GLOBALS['__test_batcache_cancelled'] ?? 0 ) + 1;
	}
}
if ( ! function_exists( 'vary_cache_on_function' ) ) {
	function vary_cache_on_function( string $fn ): void {
		$GLOBALS['__test_batcache_vary'][] = $fn;
	}
}
$GLOBALS['__test_batcache_cancelled'] = 0;
$GLOBALS['__test_batcache_vary']      = array();
$_COOKIE['zi_session']                = 'tok-123';
PageCaches::register();
PageCaches::register(); // second call must not duplicate vary_cache_on_function
eq( 'zi_session triggers immediate batcache_cancel()', $GLOBALS['__test_batcache_cancelled'], 2 );
eq( 'vary_cache_on_function registered once (idempotent)', count( $GLOBALS['__test_batcache_vary'] ), 1 );
$vary_code = $GLOBALS['__test_batcache_vary'][0];
$_SERVER['HTTP_ACCEPT'] = 'text/markdown';
$_COOKIE['pll_language'] = 'fr';
$key_md_id = eval( $vary_code );
unset( $_COOKIE['zi_session'] );
$_SERVER['HTTP_ACCEPT'] = 'text/html';
$key_html_fr = eval( $vary_code );
$_COOKIE['pll_language'] = str_repeat( 'x', 80 ); // cache-flooding DoS attempt
$key_dos = eval( $vary_code );
unset( $_COOKIE['pll_language'] );
$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer secret-token';
$key_auth = eval( $vary_code );
unset( $_SERVER['HTTP_AUTHORIZATION'] );
$key_html_en = eval( $vary_code );
eq( 'Batcache vary key distinguishes md+fr+id', $key_md_id, 'md:fr::id:' );
eq( 'Batcache vary key distinguishes html+fr+anon', $key_html_fr, 'html:fr:::' );
eq( 'Batcache vary key clamps oversized attacker pll_language to other', $key_dos, 'html:other:::' );
eq( 'Batcache vary key distinguishes Authorization header', $key_auth, 'html::::auth' );
eq( 'Batcache vary key distinguishes html+default+anon', $key_html_en, 'html::::' );

// ---------------------------------------------------------------------------
// 3. NginxStatic shrink (.html.gz cleanup) and pruneBuild()
// ---------------------------------------------------------------------------

add_filter( 'sp_nginx_static_dir', $mirror_filter );
add_filter( 'sp_nginx_static_mirror', $enable_mirror );
eq( 'writePage writes large page with .gz', NginxStatic::writePage( $dummy_plugin, 'build-002', '/shrink', $big_html ), true );
check( 'shrink/index.html.gz exists when large', is_file( $mirror_tmp . '/v/build-002/shrink/index.html.gz' ) );
eq( 'writePage shrinks page below 512B', NginxStatic::writePage( $dummy_plugin, 'build-002', '/shrink', '<html><body>tiny</body></html>' ), true );
check( 'stale shrink/index.html.gz removed on shrink', ! is_file( $mirror_tmp . '/v/build-002/shrink/index.html.gz' ) );
eq( 'writePage writes keep page for pruneBuild', NginxStatic::writePage( $dummy_plugin, 'build-002', '/keep', $big_html ), true );
NginxStatic::pruneBuild( 'build-002', array( '/keep' ) );
check( 'pruneBuild keeps listed /keep/index.html', is_file( $mirror_tmp . '/v/build-002/keep/index.html' ) );
check( 'pruneBuild removes unlisted /shrink/index.html', ! is_file( $mirror_tmp . '/v/build-002/shrink/index.html' ) );

// Publication fence: a concurrent revoke() between build start and activateBuild() blocks stale activation
$fence_before = NginxStatic::fenceToken();
eq( 'writePage writes fenced build-003', NginxStatic::writePage( $dummy_plugin, 'build-003', '/', $big_html ), true );
eq( 'revoke() succeeds and bumps fence token', NginxStatic::revoke(), true );
eq( 'a revoked batch cannot write another public page', NginxStatic::writePage( $dummy_plugin, 'build-003', '/late', $big_html, null, $fence_before ), false );
eq( 'a revoked page has no public file', is_file( $mirror_tmp . '/v/build-003/late/index.html' ), false );
check( 'fenceToken incremented by revoke()', NginxStatic::fenceToken() > $fence_before );
eq( 'activateBuild refuses stale fence token after concurrent revoke()', NginxStatic::activateBuild( 'build-003', $fence_before, $dummy_plugin ), false );
eq( 'uploads/c stays unlinked after blocked stale activation', NginxStatic::hasActiveMirror(), false );

// Matching fence activates build-003 AND sweeps old build-001/build-002 directories
$fresh_fence = NginxStatic::fenceToken();
eq( 'activateBuild succeeds with current fence token', NginxStatic::activateBuild( 'build-003', $fresh_fence, $dummy_plugin ), true );
eq( 'uploads/c points to v/build-003', readlink( $mirror_tmp . '/c' ), 'v/build-003' );
check( 'old v/build-001 directory swept after activation', ! is_dir( $mirror_tmp . '/v/build-001' ) );
check( 'old v/build-002 directory swept after activation', ! is_dir( $mirror_tmp . '/v/build-002' ) );
check( 'active v/build-003 directory kept', is_dir( $mirror_tmp . '/v/build-003' ) );

// sp_prebuilt_serve veto blocks allowsPublicMirror() and activateBuild()
$veto = static fn (): bool => false;
add_filter( 'sp_prebuilt_serve', $veto );
eq( 'sp_prebuilt_serve veto disables allowsPublicMirror', NginxStatic::allowsPublicMirror( $dummy_plugin ), false );
eq( 'activateBuild refuses activation when sp_prebuilt_serve vetoes', NginxStatic::activateBuild( 'build-003', NginxStatic::fenceToken(), $dummy_plugin ), false );
remove_filter( 'sp_prebuilt_serve', $veto );

// Immediate revocation hook on blog_public transition
NginxStatic::register();
update_option( 'blog_public', -1 );
eq( 'update_option(blog_public, -1) immediately revokes uploads/c symlink', NginxStatic::hasActiveMirror(), false );
update_option( 'blog_public', 1 );

remove_filter( 'sp_nginx_static_mirror', $enable_mirror );
remove_filter( 'sp_nginx_static_dir', $mirror_filter );

// ---------------------------------------------------------------------------
// 5. AppRouter O(1) prefix-bucketed route matching
// ---------------------------------------------------------------------------

$routes = array(
	array( 'pattern' => '/', 'page' => 'p_home', 'layouts' => array(), 'params' => array() ),
	array( 'pattern' => '/about', 'page' => 'p_about', 'layouts' => array(), 'params' => array() ),
	array( 'pattern' => '/articles/:slug', 'page' => 'p_article', 'layouts' => array(), 'params' => array( 'slug' ) ),
	array( 'pattern' => '/docs/:section/:slug', 'page' => 'p_doc', 'layouts' => array(), 'params' => array( 'section', 'slug' ) ),
	array( 'pattern' => '/files/*path', 'page' => 'p_files', 'layouts' => array(), 'params' => array( 'path' ) ),
	array( 'pattern' => '/:tenant/settings', 'page' => 'p_tenant', 'layouts' => array(), 'params' => array( 'tenant' ) ),
);
$route_index = array(
	'literal'         => array( '/' => 0, '/about' => 1 ),
	'dynamic'         => array( 2, 3, 4, 5 ),
	'dynamicSpecs'    => array(
		2 => array( 'segments' => array( 'articles', ':slug' ), 'catchAll' => false, 'minSegs' => 2 ),
		3 => array( 'segments' => array( 'docs', ':section', ':slug' ), 'catchAll' => false, 'minSegs' => 3 ),
		4 => array( 'segments' => array( 'files', '*path' ), 'catchAll' => true, 'minSegs' => 1 ),
		5 => array( 'segments' => array( ':tenant', 'settings' ), 'catchAll' => false, 'minSegs' => 2 ),
	),
	'dynamicByPrefix' => array(
		'articles' => array( 2, 5 ),
		'docs'     => array( 3, 5 ),
		'files'    => array( 4, 5 ),
	),
	'dynamicWildcard' => array( 5 ),
);
$m_home = AppRouter::match( $routes, '/', $route_index );
eq( 'O(1) static match /', $m_home['route']['page'] ?? null, 'p_home' );
$m_art = AppRouter::match( $routes, '/articles/edge-caching', $route_index );
eq( 'O(1) prefix-bucket match /articles/:slug', $m_art['route']['page'] ?? null, 'p_article' );
eq( 'O(1) prefix-bucket param slug', $m_art['params']['slug'] ?? null, 'edge-caching' );
$m_doc = AppRouter::match( $routes, '/docs/runtime/batcache', $route_index );
eq( 'O(1) nested prefix-bucket match /docs/:section/:slug', $m_doc['route']['page'] ?? null, 'p_doc' );
eq( 'O(1) nested params', $m_doc['params'] ?? null, array( 'section' => 'runtime', 'slug' => 'batcache' ) );
$m_files = AppRouter::match( $routes, '/files/a/b/c.pdf', $route_index );
eq( 'O(1) catch-all match /files/*path', $m_files['route']['page'] ?? null, 'p_files' );
eq( 'O(1) catch-all param', $m_files['params']['path'] ?? null, array( 'a', 'b', 'c.pdf' ) );
$m_wild = AppRouter::match( $routes, '/acme/settings', $route_index );
eq( 'wildcard dynamic match /:tenant/settings', $m_wild['route']['page'] ?? null, 'p_tenant' );
eq( 'wildcard param tenant', $m_wild['params']['tenant'] ?? null, 'acme' );
eq( 'unknown route returns null', AppRouter::match( $routes, '/nonexistent/path/here', $route_index ), null );

// ---------------------------------------------------------------------------
// 6. JsJobs::sync() and zero-allocation JsJobs::await()
// ---------------------------------------------------------------------------

eq( 'JsJobs::sync passes through value directly', JsJobs::sync( array( 'ok' => true ) ), array( 'ok' => true ) );
eq( 'JsJobs::sync unwraps JsPromise outside Fiber', JsJobs::sync( JsPromise::from( 99 ) ), 99 );
eq( 'JsJobs::await passes through non-promise synchronously', JsJobs::await( array( 'fast' => true ) ), array( 'fast' => true ) );
eq( 'JsJobs::await unwraps fulfilled JsPromise synchronously', JsJobs::await( JsPromise::from( 42 ) ), 42 );

// ---------------------------------------------------------------------------
// 7. Db::withReadMemo() per-render deduplication & trusted-vs-anonymous viewer isolation
// ---------------------------------------------------------------------------

$sql_log = array();
\SpacePress\Wp\Connection::$observer = static function ( string $sql ) use ( &$sql_log ): void {
	$sql_log[] = $sql;
};
$db = \SpacePress\db();
Db::withReadMemo(
	static function () use ( $db, &$sql_log ): void {
		$sql_log = array();
		$first   = $db->count( 'posts', array() );
		$n1      = count( $sql_log );
		$second  = $db->count( 'posts', array() );
		$n2      = count( $sql_log );
		eq( 'Db::withReadMemo returns identical count on repeat read', $second, $first );
		eq( 'Db::withReadMemo executes zero extra SQL on repeat read', $n2, $n1 );
		// Trusted (null viewer) and anonymous (new Viewer(null)) MUST NOT share memo entries!
		$anon = new \SpacePress\Viewer( null );
		$db->count( 'posts', array(), $anon );
		$n3 = count( $sql_log );
		check( 'Db::withReadMemo separates trusted null viewer from anonymous Viewer(null)', $n3 > $n2 );
		// Nested scope invalidation via clearReadCache() must not be undone when nested scope exits!
		Db::withReadMemo(
			static function (): void {
				Db::clearReadCache();
			}
		);
		$db->count( 'posts', array() );
		check( 'Nested withReadMemo does not restore cleared outer memo entries', count( $sql_log ) > $n3 );
	}
);
\SpacePress\Wp\Connection::$observer = null;

// Clean up temp dir
$it = new RecursiveIteratorIterator(
	new RecursiveDirectoryIterator( $mirror_tmp, FilesystemIterator::SKIP_DOTS ),
	RecursiveIteratorIterator::CHILD_FIRST
);
foreach ( $it as $f ) {
	if ( $f->isLink() || $f->isFile() ) {
		@unlink( $f->getPathname() );
	} elseif ( $f->isDir() ) {
		@rmdir( $f->getPathname() );
	}
}
@rmdir( $mirror_tmp );

finish( 'ultra_perf' );
