<?php

declare(strict_types=1);

/*
 * Prebuilt pages next to server-rendered ones (tests/app_router.rs `prebuilt_pages_serve_before_wordpress_and_rebuild_after_writes`):
 * tests/fixtures/app-prebuilt, built by `spacepress build`, on WordPress-on-SQLite served by php -S with
 * the theme front end on. Action Scheduler runs in this process, as WP-Cron would run it. Prints JSON.
 *
 *   SP_WP_THEMES=1 php tests/php/app_prebuilt.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'app-prebuilt',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'chief' => 'editor' ),
		'muPlugins' => array(
			'gate' => <<<'PHP'
<?php
if ( isset( $_SERVER['HTTP_X_TEST_GATE'] ) ) {
	add_filter( 'sp_prebuilt_serve', '__return_false' );
}
if ( isset( $_SERVER['HTTP_X_TEST_FAILED_PREBUILD'] ) ) {
	add_filter( 'pre_http_request', static fn () => new WP_Error( 'offline', 'Loopback unavailable' ) );
	add_action( 'wp_loaded', static fn () => ActionScheduler_QueueRunner::instance()->run( 'SpacePress tests' ) );
}
add_filter( 'sp_private_dir', static fn (): string => dirname( WP_CONTENT_DIR ) . '/private' );
// Batcache's opt-out, marked on the response.
function batcache_cancel(): void {
	headers_sent() || header( 'X-Test-Batcache: cancel' );
}
add_action( 'template_redirect', static fn () => 'sign in' === ( $_SERVER['HTTP_X_TEST_FEED'] ?? '' ) && wp_set_current_user( 1 ) );
add_shortcode(
	'paper',
	static function (): string {
		$test = $_SERVER['HTTP_X_TEST_FEED'] ?? '';
		'cookie before' === $test && setcookie( 'visitor', '1' );
		'policy before' === $test && header( 'Cache-Control: public, max-age=86400' );
		$link = '<a href="' . esc_url( \SpacePress\Media\Files::getOrNull( 'papers', 1 )->p['url'] ) . '">Paper</a>';
		'cookie after' === $test && setcookie( 'visitor', '1' );
		'policy after' === $test && header( 'Cache-Control: public, max-age=86400' );
		'error' === $test && status_header( 500 );
		if ( 'exit' === $test ) {
			echo $link;
			exit;
		}
		return $link;
	}
);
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
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Secret',
		'slug'   => 'secret',
		'status' => 'draft',
	)
);
$post = get_permalink( wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Letter', 'post_name' => 'a-letter', 'post_content' => '[paper]' ) ) );
foreach ( array( 'letters' => '[paper]', 'plain' => 'Nothing private.' ) as $tag => $content ) {
	wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => $tag, 'post_content' => $content, 'tags_input' => array( $tag ) ) );
}
$site->startServer();
$url  = $site->url();
$file = tempnam( sys_get_temp_dir(), 'paper' );
file_put_contents( $file, 'A private paper.' );
\SpacePress\Media\Files::upload( 'papers', $file, 'paper.txt', new \SpacePress\Viewer( array( 'id' => 1, 'role' => 'admin' ) ) );
$site->actAs( null );

// The end of the request that wrote: WordPress post writes outside a transaction announce what they
// changed at shutdown (SpacePress\Wp\Purges), which this long-running test process never reaches.
$written = static fn () => \SpacePress\Wp\Purges::flush();

function fetch( string $url, array $headers = array() ): array {
	// The path as written: curl would otherwise resolve `/./` and `/../` before sending.
	$r = wpHttp( $url, headers: $headers, curl: array( CURLOPT_PATH_AS_IS => true ) );
	return array(
		'status'   => $r['status'],
		'prebuilt' => isset( $r['headers']['x-spacepress-prebuilt'] ),
		'cache'    => $r['headers']['cache-control'][0] ?? null,
		'type'     => $r['headers']['content-type'][0] ?? null,
		'body'     => $r['body'],
	);
}

$drain  = static function (): int {
	$ran = 0;
	for ( $i = 0; $i < 10 && as_has_scheduled_action( \SpacePress\Render\Prebuilt::ACTION, null, 'spacepress' ); $i++ ) {
		$ran += ActionScheduler_QueueRunner::instance()->run( 'SpacePress tests' );
	}
	return $ran;
};
$cookie = static fn ( string $user ): string => wpCookieHeader( wpLoginCookie( $site->userId( $user ) ) );
$text   = static fn ( array $r, string $class ): ?string => preg_match( '#class="' . $class . '"[^>]*>(.*?)</#s', $r['body'], $m ) === 1 ? $m[1] : null;

// What setting the site up changed (the hidden Pages of static routes) is announced before measuring.
$written();
$out = array();
// What to build, as an editor lists it (spacepress export uses the same answer).
[$status, $list]        = $site->call( 'GET', '/prerender', as: 'chief' );
$out['list']            = array( $status, array_column( $list['urls'] ?? array(), 'path' ) );
$out['list anonymous']  = $site->call( 'GET', '/prerender' )[0];
$out['list subscriber'] = $site->call( 'GET', '/prerender', as: 'subscriber' )[0];

// Before the prebuild has run, every page renders per request.
$out['before'] = fetch( "$url/about/" )['prebuilt'];
// Init schedules the build once; Action Scheduler runs it.
$out['scheduled'] = as_has_scheduled_action( \SpacePress\Render\Prebuilt::ACTION, null, 'spacepress' );
$out['ran']       = $drain() > 0;
$dir              = \SpacePress\Render\Prebuilt::dir();
$out['files']     = array_values(
	array_map(
		static fn ( string $f ): string => substr( $f, strlen( $dir ) + 1 ),
		array_filter(
			iterator_to_array( new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $dir, FilesystemIterator::SKIP_DOTS ) ), false ),
			static fn ( $f ) => $f->isFile(),
		)
	)
);
sort( $out['files'] );

$about           = fetch( "$url/about/" );
$out['about']    = array( $about['status'], $about['prebuilt'], $about['cache'], $text( $about, 'about' ) !== null, str_contains( $about['body'], '<title>About · Prebuilt</title>' ) );
$twin            = fetch( "$url/about.md" );
$out['about.md'] = array( $twin['status'], $twin['prebuilt'], $twin['type'], $twin['body'] );
$out['note']     = array( fetch( "$url/notes/hello/" )['prebuilt'], $text( fetch( "$url/notes/hello/" ), 'note' ) );
$out['tag']      = array( fetch( "$url/tags/lab%20notes/" )['prebuilt'], $text( fetch( "$url/tags/lab%20notes/" ), 'tag' ) );
// A private file's link works for five minutes: no file holds one, and shared copies go well before that.
$signed = static function ( string $address ): array {
	$r = wpHttp( $address );
	preg_match( '#https?://[^\s"()<>]+/files/papers/1/download[^\s"()<>]+#', $r['body'], $link );
	// The time left counts from when the link was signed, so a slow render has less of it.
	$short = preg_match( '/^public, max-age=0, s-maxage=(\d+), must-revalidate$/', $r['headers']['cache-control'][0] ?? '', $window ) === 1 && $window[1] <= 60;
	return array( $r['status'], isset( $r['headers']['x-spacepress-prebuilt'] ), wpHttp( html_entity_decode( $link[0] ?? $address ) )['body'], $short, $r['headers']['a8c-edge-cache'][0] ?? null );
};
$out['signed links'] = array_map( $signed, array( "$url/paper/", "$url/paper.md", "$url/letter/", "$url/letter.md", $post, rtrim( $post, '/' ) . '.md' ) );
// A WordPress feed with such a link is not shared, whatever else its code does. One without it keeps WordPress's own headers.
$feed = static function ( string $address, string $test = '' ): array {
	$r = wpHttp( $address, headers: array( "X-Test-Feed: $test" ) );
	preg_match( '#https?://[^\s"()<>]+/files/papers/1/download[^\s"()<>]+#', $r['body'], $link );
	return array( $r['status'], isset( $link[0] ) ? wpHttp( html_entity_decode( $link[0] ) )['body'] : str_contains( $r['body'], 'Nothing private.' ), $r['headers']['cache-control'] ?? null, $r['headers']['a8c-edge-cache'] ?? null, isset( $r['headers']['x-test-batcache'] ) );
};
$out['signed feeds'] = array( 'tag' => $feed( "$url/tag/letters/feed/" ) );
foreach ( array( '', 'cookie before', 'cookie after', 'sign in', 'policy before', 'policy after', 'exit', 'error' ) as $test ) {
	$out['signed feeds'][ $test ] = $feed( "$url/feed/", $test );
}
$out['plain feed'] = $feed( "$url/tag/plain/feed/" );
// Not prebuilt: per request, as before.
$out['home'] = fetch( "$url/" )['prebuilt'];
$out['live'] = fetch( "$url/live/" )['prebuilt'];
// A draft is never listed, so never written; it stays a 404 for visitors.
$out['draft'] = array( fetch( "$url/notes/secret/" )['status'], fetch( "$url/notes/secret/" )['prebuilt'] );
// A signed-in visitor, a query string, and a POST all fall through to WordPress.
$out['signed in'] = fetch( "$url/about/", array( $cookie( 'chief' ) ) )['prebuilt'];
$out['query']     = fetch( "$url/about/?utm=x" )['prebuilt'];
// A link's tracking tags alone (`utm_*`, `fbclid`) are the page itself: its file answers.
$out['tagged'] = array( fetch( "$url/about/?utm_source=x&fbclid=1" )['prebuilt'], fetch( "$url/about.md?utm_source=x" )['prebuilt'], fetch( "$url/about/?gad_source=1&gclid=a" )['prebuilt'] );
// A prerender header that isn't this site's is an ordinary request.
$out['forged'] = fetch( "$url/notes/hello/", array( 'X-SpacePress-Prerender: ' . str_repeat( '0', 64 ), $cookie( 'chief' ) ) )['prebuilt'];

// On-demand regeneration: an edit deletes the note's files at once, so the next visitor gets the
// new title from WordPress; the action then writes the new files.
// Two committed edits before the worker runs need just one pending rebuild.
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'title' => 'Intermediate' ), array( 'id' => (int) $hello['id'] ) );
$written();
\SpacePress\db()->update( 'notes', array( 'title' => 'Hello again' ), array( 'id' => (int) $hello['id'] ) );
$written();
$site->actAs( null );
$pending = static fn (): array => as_get_scheduled_actions(
	array(
		'hook'   => \SpacePress\Render\Prebuilt::ACTION,
		'group'  => 'spacepress',
		'status' => ActionScheduler_Store::STATUS_PENDING,
	),
	'ids'
);
$out['queued edits'] = count( $pending() );
$after              = fetch( "$url/notes/hello/" );
$out['after write'] = array( $after['prebuilt'], $text( $after, 'note' ) );
$out['about kept']  = fetch( "$url/about/" )['prebuilt'];
// Invalidate the same batch just after it writes its files but before the action completes.
// Suppressing this follow-up would leave the note without a prebuilt page.
$during = static function ( array $paths ) use ( &$during, &$out, $pending ): void {
	remove_action( \SpacePress\Render\Prebuilt::ACTION, $during, 11 );
	\SpacePress\Render\Prebuilt::stale( $paths );
	$out['queued during rebuild'] = count( $pending() );
};
add_action( \SpacePress\Render\Prebuilt::ACTION, $during, 11 );
$drain();
$rebuilt        = fetch( "$url/notes/hello/" );
$out['rebuilt'] = array( $rebuilt['prebuilt'], $text( $rebuilt, 'note' ) );
// Order does not change a batch, but the case of a route parameter can.
\SpacePress\Render\Prebuilt::stale( array( '/tags/Field', '/about' ) );
\SpacePress\Render\Prebuilt::stale( array( '/about', '/tags/Field' ) );
\SpacePress\Render\Prebuilt::stale( array( '/tags/field', '/about' ) );
$out['distinct batches'] = count( $pending() );
$drain();
$out['lowercase rebuilt'] = fetch( "$url/tags/field/" )['prebuilt'];

// Let the previous job finish during the next purge, before PageCaches removes the mirror.
// A new job must replace the just-purged HTML even though the earlier one succeeded.
add_filter( 'sp_nginx_static_mirror', '__return_true' );
\SpacePress\Render\Prebuilt::build();
\SpacePress\Wp\NginxStatic::purgePaths( array( '/about/' ) );
$mirror = \SpacePress\Wp\NginxStatic::mirrorRoot() . '/c/about/index.html';
$cached_about = static fn (): bool => is_file( $mirror ) && str_contains( file_get_contents( $mirror ), 'Written once.' );
\SpacePress\Render\Prebuilt::stale( array( '/about' ) );
$finish = static function () use ( $drain, $cached_about, &$out ): void {
	$drain();
	$out['mirror before purge'] = $cached_about();
};
add_action( 'sp_purge_urls', $finish, 1, 0 );
add_action( 'sp_purge_urls', array( \SpacePress\Wp\PageCaches::class, 'purge' ) );
\SpacePress\Wp\Purges::announce( array( '/about/' ) );
$written();
remove_action( 'sp_purge_urls', $finish, 1 );
remove_action( 'sp_purge_urls', array( \SpacePress\Wp\PageCaches::class, 'purge' ) );
$out['mirror purged'] = ! is_file( $mirror );
$drain();
$out['mirror restored'] = $cached_about();
$private = stat( $dir . '/about.html' );
$public  = stat( $mirror );
$out['shared HTML'] = array( $private['dev'] === $public['dev'], $private['ino'] === $public['ino'] );
remove_filter( 'sp_nginx_static_mirror', '__return_true' );

// A note published later gets its file from the same action, and unpublishing removes it.
wp_set_current_user( 1 );
$late = \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Late',
		'slug'   => 'late',
		'status' => 'published',
	),
	true
)[0];
$written();
$site->actAs( null );
$drain();
$out['published later'] = fetch( "$url/notes/late/" )['prebuilt'];
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'status' => 'draft' ), array( 'id' => (int) $late['id'] ) );
$written();
$site->actAs( null );
$out['unpublished'] = array( fetch( "$url/notes/late/" )['status'], fetch( "$url/notes/late/" )['prebuilt'] );
$drain();
$out['unpublished after rebuild'] = array( fetch( "$url/notes/late/" )['status'], fetch( "$url/notes/late/" )['prebuilt'] );


// A field stored outside the core post fields: the page read the item, so the write still names it.
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'summary' => 'Fresh summary' ), array( 'id' => (int) $hello['id'] ) );
$written();
$site->actAs( null );
$out['meta field'] = array( fetch( "$url/notes/hello/" )['prebuilt'], $text( fetch( "$url/notes/hello/" ), 'summary' ) );
$drain();
$out['meta field rebuilt'] = array( fetch( "$url/notes/hello/" )['prebuilt'], $text( fetch( "$url/notes/hello/" ), 'summary' ) );
// A site-wide setting no content write announces: every file goes, and the next build has it.
update_option( 'blogname', 'Renamed' );
\SpacePress\Wp\Purges::flush();
$out['renamed'] = array( fetch( "$url/about/" )['prebuilt'], fetch( "$url/notes/hello/" )['prebuilt'] );
do_action( 'init' );
$drain();
$out['renamed rebuilt'] = fetch( "$url/about/" )['prebuilt'];
// A file past MAX_AGE is not served; the next full build replaces it.
$file = \SpacePress\Render\Prebuilt::dir() . '/about.html';
touch( $file, time() - \SpacePress\Render\Prebuilt::MAX_AGE - 10 );
clearstatcache();
$out['too old'] = fetch( "$url/about/" )['prebuilt'];
// `/index` is not the home page.
$out['index'] = fetch( "$url/index" )['prebuilt'];
// A gate vetoes an otherwise available file, without changing the plugin inventory.
$out['gated'] = fetch( "$url/notes/hello/", array( 'X-Test-Gate: 1' ) )['prebuilt'];
// Adding a must-use plugin selects another build. Removing it immediately restores the
// existing files, even when both directory changes share the same timestamp.
$plugin = $site->content . '/mu-plugins/temporary.php';
file_put_contents( $plugin, '<?php // An additional must-use plugin.' );
$added = fetch( "$url/tags/field/" );
unlink( $plugin );
$removed = fetch( "$url/tags/field/" );
if ( 200 !== $added['status'] || $added['prebuilt'] || ! $removed['prebuilt'] ) {
	throw new RuntimeException( 'Changing the must-use plugin list did not select the matching prebuilt files.' );
}
// An expired or reused-past-expiry token is an ordinary request.
$expired = \SpacePress\Render\Prebuilt::token( '/live/', time() - 5 );
// An expired token is no prerender: the ordinary page, at its one address.
$live                 = fetch( "$url/live/", array( 'X-SpacePress-Prerender: ' . $expired ) );
$out['expired token'] = $live['cache'];
// The same token, unexpired, for the same path: a prerender, so the expiry is what refused it above.
$out['unexpired token'] = fetch( "$url/live/", array( 'X-SpacePress-Prerender: ' . \SpacePress\Render\Prebuilt::token( '/live/' ) ) )['cache'];
$fresh                  = fetch( "$url/live", array( 'X-SpacePress-Prerender: ' . \SpacePress\Render\Prebuilt::token( '/live' ) ) );
$out['fresh token']     = $fresh['cache'];
// A value staticParams no longer lists loses its file at the next build.
update_option( 'prebuilt_drop', 'lab notes' );
\SpacePress\Render\Prebuilt::stale( array( '/tags/lab%20notes' ) );
$drain();
$out['dropped value'] = array( is_file( \SpacePress\Render\Prebuilt::dir() . '/tags/lab%20notes.html' ), fetch( "$url/tags/field/" )['prebuilt'] );

// Another spelling of a prebuilt path is not its URL: `/%61bout` renders per request.
$out['encoded spelling'] = fetch( "$url/%61bout" )['prebuilt'];
// A coming-soon site serves no file, whatever plugin does the hiding.
update_option( 'wpcom_public_coming_soon', 1 );
do_action( 'init' );
$drain();
$out['coming soon'] = fetch( "$url/notes/hello/" )['prebuilt'];
delete_option( 'wpcom_public_coming_soon' );
// A whole-site purge before any file exists is not an error.
\SpacePress\Render\Prebuilt::forget();
\SpacePress\Render\Prebuilt::stale( array( '/*' ) );
$out['purge all, no files'] = true;
// A render older than a write that named its path is dropped, even inside one batch.
do_action( 'init' );
$drain();
$before = fetch( "$url/about/" )['prebuilt'];
\SpacePress\Render\Prebuilt::stale( array( '/about' ) );
$started     = microtime( true ) - 5; // as if the render began before the write
$write       = new ReflectionMethod( \SpacePress\Render\Prebuilt::class, 'write' );
$raced       = $write->invoke( null, \SpacePress\Render\Prebuilt::dir() . '/about.html', 'old', '/about', $started );
$out['race'] = array( $before, $raced, is_file( \SpacePress\Render\Prebuilt::dir() . '/about.html' ) );

// `Accept: text/markdown` on a prebuilt HTML URL is never answered with the HTML file: the file lane
// steps aside and the request reaches WordPress. (A host's engine lane answers it with Markdown
// through MarkdownTwins::negotiate(); this harness has none, so here the router renders the HTML.)
// The `.md` URL is served from its file.
do_action( 'init' );
$drain();
$negotiated             = fetch( "$url/about/", array( 'Accept: text/markdown' ) );
$out['accept markdown'] = array( $negotiated['prebuilt'], fetch( "$url/about.md" )['prebuilt'] );
// More spellings that aren't a prebuilt page's URL: an empty segment, a `.` segment, `/.md`.
$out['spellings'] = array( fetch( "$url/notes//hello" )['prebuilt'], fetch( "$url/./about" )['prebuilt'], fetch( "$url/.md" )['prebuilt'], fetch( "$url/about/.md" )['prebuilt'], fetch( "$url/about//.md" )['prebuilt'] );
// The bare spelling of a prebuilt page is never its file: the router redirects it to the page's address.
$bareAbout         = fetch( "$url/about" );
$out['bare about'] = array( $bareAbout['status'], $bareAbout['prebuilt'] );
// A render that began before a forget() writes no file, and a full build that began before it
// records nothing, so the next request schedules the build again.
do_action( 'init' );
$drain();
$started = microtime( true ) - 5;
\SpacePress\Render\Prebuilt::forget();
$out['forget race'] = array( $write->invoke( null, \SpacePress\Render\Prebuilt::dir() . '/about.html', 'old', '/about', $started ), is_file( \SpacePress\Render\Prebuilt::dir() . '/about.html' ) );

// A prebuilt path longer than the read index holds (Cache::MAX_URL): the render can't be recorded,
// so no write would mark a file stale. Neither the page nor its twin becomes a file.
wp_set_current_user( 1 );
$long = str_repeat( 'a', 190 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Long',
		'slug'   => $long,
		'status' => 'published',
	),
	true
);
\SpacePress\Wp\Purges::flush();
$site->actAs( null );
do_action( 'init' );
$drain();
$longPage            = fetch( "$url/notes/$long/" );
$longTwin            = fetch( "$url/notes/$long.md" );
$out['long address'] = array(
	is_file( \SpacePress\Render\Prebuilt::dir() . "/notes/$long.html" ),
	is_file( \SpacePress\Render\Prebuilt::dir() . "/notes/$long.md" ),
	$longPage['status'],
	$longPage['prebuilt'],
	$longTwin['status'],
	$longTwin['prebuilt'],
);

// A loose deployment can replace only a public module and its map, with the same size and mtime.
// Its prebuilt HTML must still stop sending the old digest in a script URL.
wp_mkdir_p( $dir );
file_put_contents( $dir . '/about.html', $about['body'] );
$cached  = fetch( "$url/about/" );
$appRoot = \SpacePress\Wp\Runtime::plugin()->dir;
$asset   = $appRoot . '/public/about-module.mjs';
$map     = $appRoot . '/sp/app/public-files.json';
$prior   = substr( hash_file( 'sha256', $asset ), 0, 12 );
$script  = str_replace( 'version = 1', 'version = 2', (string) file_get_contents( $asset ) );
$next    = substr( hash( 'sha256', $script ), 0, 12 );
$mtime   = filemtime( $map );
$mapSize = filesize( $map );
// The previous build is fresh, but its schedule must not suppress a build for the new asset map.
$buildPending = static fn () => as_has_scheduled_action( \SpacePress\Render\Prebuilt::ACTION, array( array() ), 'spacepress' );
$before       = $buildPending();
file_put_contents( $asset, $script );
file_put_contents( $map, str_replace( $prior, $next, (string) file_get_contents( $map ) ) );
touch( $map, $mtime );
clearstatcache();
$updated                      = fetch( "$url/about/" );
$out['new build scheduled']   = array( $before, $buildPending() );
$out['public script updated'] = array(
	$cached['prebuilt'],
	str_contains( $cached['body'], 'spv=' . $prior ),
	filesize( $map ) === $mapSize && filemtime( $map ) === $mtime,
	$updated['status'],
	$updated['prebuilt'],
	str_contains( $updated['body'], 'spv=' . $next ),
);

// The HTTP server now runs the new build. Fail its scheduled loopback, then finish a
// stale job in this process, which still runs the previous build against the same DB.
$failed  = fetch( "$url/live/", array( 'X-Test-Failed-Prebuild: 1' ) );
$drained = ! $buildPending();
wp_cache_flush();
add_filter( 'pre_http_request', static fn () => new WP_Error( 'offline', 'Loopback unavailable' ) );
do_action( \SpacePress\Render\Prebuilt::ACTION, array( '/about' ) );
$retry                     = fetch( "$url/live/" );
$out['overlapping builds'] = array( $failed['status'], $drained, $retry['status'], $buildPending() );
// WordPress should load only the new build's schedule on subsequent requests.
wp_cache_flush();
$current = 'sp_prebuilt_' . substr( get_option( 'sp_prebuilt_id' )['id'], 0, 16 );
$loaded  = preg_grep( '/^sp_prebuilt_[0-9a-f]{16}$/', array_keys( wp_load_alloptions() ) );
$out['autoloaded schedule'] = array_values( $loaded ) === array( $current );

// A render resuming during the purge still needs the freshly updated marker,
// even when a new path takes the history over its limit.
$marks = array( '/about' => microtime( true ) - 10 );
for ( $i = 1; $i < 500; ++$i ) {
	$marks[ '/older/' . $i ] = $marks['/about'];
}
update_option( 'sp_prebuilt_stale', $marks, false );
\SpacePress\Render\Prebuilt::stale(
	array( '/about', '/notes/hello' ),
	static function () use ( &$out, $marks ): void {
		$updated = get_option( 'sp_prebuilt_stale' );
		$out['refreshed marks retained'] = array(
			count( $updated ),
			( $updated['/about'] ?? 0 ) > $marks['/about'],
			isset( $updated['/notes/hello'] ),
			isset( $updated['/older/1'] ),
		);
	}
);

// The previous /older/1 marker was evicted. Even an old in-flight render
// whose URL no longer has a history entry cannot restore that page.
$out['evicted render'] = $write->invoke( null, \SpacePress\Render\Prebuilt::dir() . '/older/1.html', 'old', '/older/1', $marks['/about'] - 1 );

// A cold mirror needs the final Action Scheduler batch before it can serve the site.
// Use the HTTP filter for the many pages here. The earlier cases exercise the loopback.
add_filter(
	'pre_http_request',
	static fn ( $result, $args, $url ) => array(
		'response' => array( 'code' => 200 ),
		'headers'  => array( 'x-spacepress-prerendered' => '1' ),
		'body'     => str_repeat( $url, 24 ),
	),
	99,
	3
);
wp_set_current_user( 1 );
$rows = array();
for ( $i = 1; $i <= \SpacePress\Render\Prebuilt::BATCH; ++$i ) {
	$rows[] = array( 'title' => "Page $i", 'slug' => "page-$i", 'status' => 'published' );
}
// Together these addresses are longer than Action Scheduler lets one action's arguments be.
for ( $i = 1; $i <= \SpacePress\Render\Prebuilt::BATCH; ++$i ) {
	$rows[] = array( 'title' => "Long $i", 'slug' => str_repeat( 'long-', 32 ) . $i, 'status' => 'published' );
}
$added = \SpacePress\db()->insert( 'notes', $rows, true );
\SpacePress\Wp\Purges::flush();
$site->actAs( null );
$drain();
$cold = $site->content . '/multi-batch';
add_filter( 'sp_nginx_static_dir', static fn () => $cold );
add_filter( 'sp_nginx_static_mirror', '__return_true' );
\SpacePress\Render\Prebuilt::build();
$out['before last batch'] = is_link( "$cold/c" );
\SpacePress\Wp\NginxStatic::revoke();
$drain();
$out['revoked batch'] = is_link( "$cold/c" );
\SpacePress\Render\Prebuilt::build();
// Withdraw an article already staged in the first batch, before the next one activates it.
$staged = glob( "$cold/v/*/notes/long-*/index.html" );
$slug   = basename( dirname( $staged[1] ) );
$ids    = array_column( $added, 'id', 'slug' );
wp_set_current_user( 1 );
\SpacePress\db()->update( 'notes', array( 'status' => 'draft' ), array( 'id' => (int) $ids[ $slug ] ) );
$site->actAs( null );
\SpacePress\Render\Prebuilt::stale( array( "/notes/$slug/" ) );
$out['staged withdrawal'] = array( is_file( $staged[1] ), is_file( $staged[1] . '.gz' ) );
// A page that a later batch would build is dropped meanwhile, and nothing announces it. Its files are
// from an earlier build.
$field = \SpacePress\Render\Prebuilt::dir() . '/tags/field';
wp_mkdir_p( dirname( $field ) );
file_put_contents( "$field.html", 'Built before.' );
file_put_contents( "$field.md", 'Built before.' );
update_option( 'prebuilt_drop', 'field, lab notes' );
$drain();
$out['dropped between batches'] = array( is_file( "$field.html" ), is_file( "$field.md" ) );
$out['withdrawn after activation'] = array( is_file( "$cold/c/notes/$slug/index.html" ), is_file( "$cold/c/notes/$slug/index.html.gz" ) );
$out['after last batch'] = array(
	is_file( "$cold/c/notes/page-1/index.html" ),
	is_file( "$cold/c/about/index.html" ),
);
$link = lstat( "$cold/c" );
\SpacePress\Wp\NginxStatic::purgePaths( array( '/about' ) );
\SpacePress\Render\Prebuilt::build( array( '/about' ) );
clearstatcache();
$out['targeted batch'] = array(
	is_file( "$cold/c/about/index.html" ),
	$link['ino'] === lstat( "$cold/c" )['ino'],
);
// Delay public publication until after invalidation and a newer render.
$prior = microtime( true ) - 1;
\SpacePress\Render\Prebuilt::stale( array( '/about' ) );
\SpacePress\Render\Prebuilt::build( array( '/about' ) );
$build = basename( readlink( "$cold/c" ) );
$out['late publication'] = array(
	\SpacePress\Wp\NginxStatic::writePage( \SpacePress\Wp\Runtime::plugin(), $build, '/about', 'old', null, null, $prior ),
	file_get_contents( "$cold/c/about/index.html" ) === file_get_contents( \SpacePress\Render\Prebuilt::dir() . '/about.html' ),
);
// The host may rotate the public generation without changing the app build.
do_action( 'init' );
$out['warm generation'] = $buildPending();
$next_generation = $site->content . '/new-generation';
add_filter( 'sp_nginx_static_dir', static fn () => $next_generation, 20 );
do_action( 'init' );
$drain();
$out['new generation'] = is_file( "$next_generation/c/about/index.html" );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
