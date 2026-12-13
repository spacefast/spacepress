<?php

declare(strict_types=1);

define( 'SP_TEST_HTTP_SAPI', true );
define( 'SP_MANAGED_OPTIMIZE', true );

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$base_schema = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$wp          = wpSite(
	'ultra-perf',
	array(
		'schema'    => $base_schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
	)
);
$wp->app();

use SpacePress\App;
use SpacePress\Db;
use SpacePress\JsJobs;
use SpacePress\JsPromise;
use SpacePress\Render\Cache;
use SpacePress\Render\RoutePlan;
use SpacePress\Schema;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\ManagedOptimizer;
use SpacePress\Wp\NginxStatic;
use SpacePress\Wp\PageCaches;
use SpacePress\Wp\Plugin;

// ---------------------------------------------------------------------------
// 1. NginxStatic: path unwrapping, X-Accel safety, safe paths, mirror lifecycle
// ---------------------------------------------------------------------------

eq( 'unwrap /wp-content/uploads/c', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c' ), '/' );
eq( 'unwrap /wp-content/uploads/c/', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/' ), '/' );
eq( 'unwrap /wp-content/uploads/c/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/index.html' ), '/' );
eq( 'unwrap /wp-content/uploads/c/about/index.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/about/index.html' ), '/about/' );
eq( 'unwrap /wp-content/uploads/c/about.html', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/about.html' ), '/about' );
eq( 'unwrap /wp-content/uploads/c/articles/hello', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/c/articles/hello' ), '/articles/hello' );
eq( 'unwrap ignores ordinary app paths', NginxStatic::unwrapRewrittenPath( '/articles/hello' ), null );
eq( 'unwrap ignores sibling uploads path', NginxStatic::unwrapRewrittenPath( '/wp-content/uploads/custom/index.html' ), null );

// X-Accel-Redirect safety: Atomic drops CSP/ETag/nosniff/X-Robots-Tag and rewrites 18 extensions to 10y public.
eq( 'X-Accel rejects text/html even when public', NginxStatic::canUseXAccel( '/about', 'text/html; charset=utf-8', true ), false );
eq( 'X-Accel rejects XML', NginxStatic::canUseXAccel( '/feed.xml', 'application/xml', true ), false );
eq( 'X-Accel rejects SVG (+xml)', NginxStatic::canUseXAccel( '/logo.svg', 'image/svg+xml', true ), false );
eq( 'X-Accel allows public PNG', NginxStatic::canUseXAccel( '/img/hero.png', 'image/png', true ), true );
eq( 'X-Accel allows public PDF', NginxStatic::canUseXAccel( '/docs/whitepaper.pdf', 'application/pdf', true ), true );
eq( 'X-Accel allows private non-18-ext archive', NginxStatic::canUseXAccel( '/dl/export.zip', 'application/zip', false ), true );
foreach ( NginxStatic::PROVIDER_ASSET_EXTENSIONS as $ext ) {
	eq( "X-Accel rejects private .$ext (10y public rewrite trap)", NginxStatic::canUseXAccel( "/private/file.$ext", 'application/octet-stream', false ), false );
}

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

// Foreign non-symlink uploads/c/ must not be overwritten
mkdir( $mirror_tmp . '/c', 0755, true );
eq( 'activateBuild refuses non-symlink foreign c/ directory', NginxStatic::activateBuild( 'build-001' ), false );
rmdir( $mirror_tmp . '/c' );

eq( 'hasActiveMirror is false before activation', NginxStatic::hasActiveMirror(), false );
eq( 'activateBuild atomically links c -> v/build-001', NginxStatic::activateBuild( 'build-001' ), true );
eq( 'c symlink target is relative v/build-001', readlink( $mirror_tmp . '/c' ), 'v/build-001' );
eq( 'hasActiveMirror is true after activation', NginxStatic::hasActiveMirror(), true );

// Selective purge deletes only the invalidated page + .gz sibling
NginxStatic::purgePaths( array( '/about' ) );
check( 'purged /about/index.html removed', ! is_file( $mirror_tmp . '/v/build-001/about/index.html' ) );
check( 'purged /about/index.html.gz removed', ! is_file( $mirror_tmp . '/v/build-001/about/index.html.gz' ) );
check( 'unpurged root index.html remains', is_file( $mirror_tmp . '/v/build-001/index.html' ) );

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
// 3. RoutePlan dynamic item purgePatterns (fixed_purge without sp__app_reads)
// ---------------------------------------------------------------------------

$plan_schema = new Schema(
	array(
		'version'     => 5,
		'reserved'    => array(),
		'collections' => array(
			'articles' => array( 'slug' => 'articles' ),
		),
		'globals'     => array(),
		'app'         => array(
			'purgePatterns' => array(
				'articles' => array(
					array(
						'pattern'  => '/articles/:slug',
						'bindings' => array( 'slug' => 'slug' ),
					),
				),
			),
			'routes'        => array(
				array(
					'pattern' => '/articles/:slug',
					'plan'    => array(
						'cache'        => 'public',
						'window'       => 300,
						'fixedPurge'   => true,
						'dependencies' => array(
							array( 'type' => 'routeItem', 'collection' => 'articles' ),
						),
					),
				),
			),
		),
	)
);
$plan_plugin = new Plugin( $mirror_tmp, $mirror_tmp . '/plugin.php', $plan_schema );
$item_urls   = RoutePlan::itemUrls( $plan_plugin, 'articles', array( 'slug' => 'fast-php', 'id' => 7 ) );
check( 'RoutePlan::itemUrls resolves dynamic item URL from slug', count( $item_urls ) === 1 && str_ends_with( $item_urls[0], '/articles/fast-php/' ), $item_urls );
$item_plan = $plan_schema->app()['routes'][0]['plan'];
eq( 'RoutePlan::covers returns true for fixedPurge item route', RoutePlan::covers( $item_plan, '/articles/:slug', '/articles/fast-php/', array( 'articles' => array( 7 => true ) ), array() ), true );
eq( 'RoutePlan::covers returns false if unexpected collection read', RoutePlan::covers( $item_plan, '/articles/:slug', '/articles/fast-php/', array( 'articles' => array( 7 => true ), 'other' => array( 1 => true ) ), array() ), false );
$mixed_plan = $item_plan;
$mixed_plan['dependencies'][] = array( 'type' => 'global', 'name' => 'site' );
eq( 'RoutePlan::covers returns false for dynamic route with extra global dep', RoutePlan::covers( $mixed_plan, '/articles/:slug', '/articles/fast-php/', array( 'articles' => array( 7 => true ) ), array( 'global:site' ) ), false );

// ---------------------------------------------------------------------------
// 4. ManagedOptimizer: classification + capability-driven WP hook stripping
// ---------------------------------------------------------------------------

ManagedOptimizer::reset();
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['REQUEST_URI']    = '/articles/fast-php';
unset( $_SERVER['HTTP_AUTHORIZATION'], $_COOKIE['zi_session'], $_COOKIE['wordpress_logged_in_abc'] );
$_GET = array();
eq( 'isAnonymousFrontendGet true for clean GET /articles/fast-php', ManagedOptimizer::isAnonymousFrontendGet(), true );

ManagedOptimizer::reset();
$_SERVER['REQUEST_METHOD'] = 'POST';
eq( 'isAnonymousFrontendGet false for POST', ManagedOptimizer::isAnonymousFrontendGet(), false );

ManagedOptimizer::reset();
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['REQUEST_URI']    = '/wp-json/wp/v2/posts';
eq( 'isAnonymousFrontendGet false for /wp-json', ManagedOptimizer::isAnonymousFrontendGet(), false );

ManagedOptimizer::reset();
$_SERVER['REQUEST_URI']    = '/articles/fast-php';
$_COOKIE['zi_session']     = 'abc';
eq( 'isAnonymousFrontendGet false for zi_session cookie', ManagedOptimizer::isAnonymousFrontendGet(), false );
unset( $_COOKIE['zi_session'] );

ManagedOptimizer::reset();
$_GET['preview'] = 'true';
eq( 'isAnonymousFrontendGet false for ?preview=true', ManagedOptimizer::isAnonymousFrontendGet(), false );
$_GET = array();

// Verify hook stripping on an app with ownsFrontend=true, hasBlocks=false, hasThemeChrome=false, hasComments=false
ManagedOptimizer::reset();
$_SERVER['REQUEST_URI'] = '/about';
add_action( 'wp_head', 'wp_generator' );
add_action( 'wp_loaded', '_wp_cron' );
add_action( 'init', 'wp_widgets_init', 1 );
add_action( 'init', 'wp_sitemaps_get_server' );
add_action( 'init', '_register_core_block_patterns_and_categories' );
add_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
add_action( 'wp_head', 'wp_print_font_faces', 50 );
add_action( 'wp_head', 'feed_links', 2 );

$lean_schema = new Schema(
	array(
		'collections' => array(),
		'globals'     => array(),
		'app'         => array(
			'capabilities' => array(
				'ownsFrontend'   => true,
				'hasBlocks'      => false,
				'hasThemeChrome' => false,
				'hasComments'    => false,
				'hasFeeds'       => false,
				'hasWpHooks'     => false,
				'hasNativePosts' => false,
			),
		),
	)
);
ManagedOptimizer::apply( $lean_schema );
eq( 'ManagedOptimizer unhooks wp_generator', has_action( 'wp_head', 'wp_generator' ), false );
eq( 'ManagedOptimizer unhooks _wp_cron on frontend', has_action( 'wp_loaded', '_wp_cron' ), false );
eq( 'ManagedOptimizer unhooks wp_widgets_init', has_action( 'init', 'wp_widgets_init' ), false );
eq( 'ManagedOptimizer unhooks wp_sitemaps_get_server on /about', has_action( 'init', 'wp_sitemaps_get_server' ), false );
eq( 'ManagedOptimizer unhooks block patterns when !hasBlocks', has_action( 'init', '_register_core_block_patterns_and_categories' ), false );
eq( 'ManagedOptimizer unhooks global styles when !hasBlocks && !hasThemeChrome', has_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' ), false );
eq( 'ManagedOptimizer unhooks font faces when !hasBlocks && !hasThemeChrome', has_action( 'wp_head', 'wp_print_font_faces' ), false );
eq( 'ManagedOptimizer unhooks feed_links when !hasComments && !hasNativePosts', has_action( 'wp_head', 'feed_links' ), false );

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
eq( 'JsJobs::await unwraps fulfilled JsPromise synchronously', JsJobs::await( JsPromise::from( 42 ) ), 42 );

// ---------------------------------------------------------------------------
// 7. Db::withReadMemo() per-render deduplication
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
