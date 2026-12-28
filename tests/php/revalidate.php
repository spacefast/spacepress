<?php

declare(strict_types=1);

/*
 * A page's kept answer and `export const revalidate` on WordPress (tests/app_router.rs
 * `a_page_keeps_its_answer_and_refreshes_it_in_the_background`): tests/fixtures/revalidate with a
 * stand-in CMS whose answers this script writes, and a must-use plugin recording purges. WP-Cron runs
 * only when this script starts it, and time passes by moving the stored deadline.
 *
 *   SP_WP_THEMES=1 php tests/php/revalidate.php <wp-content dir> [wp-content dir of a build with another loader, and of the first one built again]
 */

if ( ( $argv[1] ?? '' ) === '--cms' ) {
	// The CMS: answers.json maps a path to [status, body], and every request is logged.
	$dir    = $argv[2];
	$tls    = array(
		'local_cert' => "$dir/cms.crt",
		'local_pk'   => "$dir/cms.key",
	);
	$server = stream_socket_server( 'tls://127.0.0.1:0', $code, $error, STREAM_SERVER_BIND | STREAM_SERVER_LISTEN, stream_context_create( array( 'ssl' => $tls ) ) );
	echo stream_socket_get_name( $server, false ), "\n";
	while ( true ) {
		$client = @stream_socket_accept( $server, -1 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A failed handshake is the client's to report.
		if ( ! $client ) {
			continue;
		}
		$head = '';
		do {
			$line  = (string) fgets( $client );
			$head .= $line;
		} while ( '' !== trim( $line ) );
		$path            = explode( ' ', $head )[1] ?? '';
		$token           = preg_match( '/^authorization: *(.*?)\r$/mi', $head, $m ) === 1 ? $m[1] : '';
		$answers         = json_decode( (string) file_get_contents( "$dir/answers.json" ), true );
		[$status, $body] = $answers[ $path ] ?? array( 200, array( 'kind' => 'notFound', 'text' => '', 'revalidate' => 60 ) );
		$body            = json_encode( $body );
		file_put_contents( "$dir/log", "$path $token\n", FILE_APPEND );
		if ( isset( $answers[ $path ][2] ) ) {
			usleep( $answers[ $path ][2] );
		}
		fwrite( $client, "HTTP/1.1 $status X\r\nContent-Type: application/json\r\nContent-Length: " . strlen( $body ) . "\r\nConnection: close\r\n\r\n$body" );
		fclose( $client );
	}
}

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$dir = sys_get_temp_dir() . '/sp-cms-' . bin2hex( random_bytes( 6 ) );
mkdir( $dir );
touch( "$dir/log" );
exec( 'openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=cms.test -addext subjectAltName=DNS:cms.test -keyout ' . escapeshellarg( "$dir/cms.key" ) . ' -out ' . escapeshellarg( "$dir/cms.crt" ) . ' 2>&1', $said, $failed );
if ( 0 !== $failed ) {
	throw new RuntimeException( "Could not create the CMS's certificate: " . implode( "\n", $said ) );
}
$cms = proc_open( array( PHP_BINARY, __FILE__, '--cms', $dir ), array( 1 => array( 'pipe', 'w' ) ), $pipes );
register_shutdown_function(
	static function () use ( $cms, $dir ): void {
		proc_terminate( $cms );
		array_map( 'unlink', glob( "$dir/*" ) );
		rmdir( $dir );
	}
);
$port = (int) substr( (string) strrchr( trim( (string) fgets( $pipes[1] ) ), ':' ), 1 );
putenv( 'CMS_TOKEN=secret-token' );
putenv( "CMS_PORT=$port" );
putenv( "CMS_CERT=$dir/cms.crt" );
$say    = static function ( array $answers ) use ( $dir ): void {
	file_put_contents( "$dir/answers.json", json_encode( $answers ) );
};
$props  = static fn ( string $text, int $revalidate = 60, string $kind = 'props' ): array => array( 200, array( 'kind' => $kind, 'text' => $text, 'revalidate' => $revalidate ) );
$asked  = static fn (): array => file( "$dir/log", FILE_IGNORE_NEW_LINES );
$site   = wpSite(
	'revalidate',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
add_filter( 'sp_fetch_resolve', static fn ( $answer, $host ) => 'cms.test' === $host ? array( '127.0.0.1' ) : $answer, 10, 2 );
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || 'cms.test' === $host, 10, 3 );
add_filter( 'http_request_args', static fn ( $args, $url ) => 'cms.test' === parse_url( $url, PHP_URL_HOST ) ? array( 'sslcertificates' => getenv( 'CMS_CERT' ) ) + $args : $args, 10, 2 );
// What the loader could tell a visitor by, as it asks the CMS.
add_filter( 'http_request_args', static function ( $args ) {
	if ( isset( $_SERVER['HTTP_X_LOG_VISITOR'] ) ) {
		update_option( 'test_loader', array( get_current_user_id(), array_filter( array_keys( $_COOKIE ), static fn ( $name ) => str_starts_with( (string) $name, 'wp-postpass_' ) ) ), false );
	}
	return $args;
} );
add_action( 'sp_purge_urls', static function ( array $paths ): void {
	update_option( 'test_purges', array_merge( (array) get_option( 'test_purges', array() ), $paths ), false );
} );
PHP,
		),
	)
);
putenv( 'SP_APP_STALE_WHILE_REVALIDATE=300' );
$site->startServer( 4 );
$url  = $site->url();
$get  = static function ( string $path, array $headers = array() ) use ( $url ): array {
	$r = wpHttp( $url . $path, headers: $headers );
	return array(
		'status' => $r['status'],
		'text'   => preg_match( '#<main><p>(.*?)</p></main>#s', $r['body'], $m ) === 1 ? $m[1] : null,
		'body'   => $r['body'],
		'cache'  => $r['headers']['cache-control'][0] ?? '',
		'edge'   => $r['headers']['a8c-edge-cache'][0] ?? '',
		'to'     => $r['headers']['location'][0] ?? null,
	);
};
$window = static fn ( array $r ): ?int => preg_match( '/s-maxage=(\d+)/', $r['cache'], $m ) === 1 ? (int) $m[1] : null;
$option = static function ( string $name ): mixed {
	wp_cache_delete( $name, 'options' );
	wp_cache_delete( 'alloptions', 'options' );
	wp_cache_delete( 'notoptions', 'options' );
	return get_option( $name );
};
/** The refreshes waiting in WP-Cron. */
$events = static function () use ( $option ): array {
	$found = array();
	foreach ( (array) $option( 'cron' ) as $hooks ) {
		foreach ( is_array( $hooks ) ? $hooks['sp_revalidate'] ?? array() : array() as $event ) {
			$found[] = $event['args'];
		}
	}
	return $found;
};
$cron   = static function () use ( $url ): void {
	delete_transient( 'doing_cron' );
	wpHttp( "$url/wp-cron.php" );
};
$names  = static fn (): array => $GLOBALS['wpdb']->get_col( $GLOBALS['wpdb']->prepare( "SELECT option_name FROM {$GLOBALS['wpdb']->options} WHERE option_name LIKE %s ORDER BY option_name", $GLOBALS['wpdb']->esc_like( 'sp_static_' ) . '%' ) );
/** The window of a kept answer has passed. */
$expire = static function ( string $name ) use ( $option ): void {
	update_option( $name, array( 'until' => time() - 1 ) + $option( $name ), false );
};
$home   = 'sp_static_' . md5( '/' );

// The build's answer comes first, although it is old, and one refresh is scheduled for it.
$say( array( '/home' => $props( 'one' ) ) );
$first = $get( '/' );
eq( 'the first request gets the build\'s answer', $first['text'], 'from the build' );
$get( '/' );
eq( 'requests schedule one refresh between them', array_column( $events(), 1 ), array( '/' ) );
[$build] = $events()[0];
eq( 'no request waits for the loader', $asked(), array() );
eq( 'shared caches keep an old answer for a second, and no longer while they fetch another', $first['cache'], 'public, max-age=0, s-maxage=1, must-revalidate' );
$twin = $get( '/index.md' );
eq( 'and so does its Markdown copy', array( $twin['cache'], $twin['edge'] ), array( $first['cache'], 'cache' ) );

// A page with a kept answer can list records under a read rule too: its copies leave with the answer,
// and go when a write changes the list.
wp_set_current_user( 1 );
$entry = static fn ( string $title, string $type, string $content = '' ): int => (int) wp_insert_post( array( 'post_type' => $type, 'post_status' => 'publish', 'post_title' => $title, 'post_content' => $content ) );
$entry( 'Entries', 'page', '<!-- wp:latest-posts {"postsToShow":50} /-->' );
$soon = $entry( 'Not yet', 'post' );
wp_set_current_user( 0 );
foreach ( array( '/listed/', '/listed.md' ) as $path ) {
	$copy = $get( $path );
	eq( "$path shows its kept answer and only the entries the rule allows", array( $copy['status'], str_contains( $copy['body'], 'from the build' ), str_contains( $copy['body'], 'Hello world!' ), str_contains( $copy['body'], 'Not yet' ) ), array( 200, true, true, false ) );
	eq( "$path is shared no longer than the answer", array( $copy['cache'], $copy['edge'] ), array( $first['cache'], 'cache' ) );
}
\SpacePress\Wp\Purges::flush(); // What the setup above queued.
delete_option( 'test_purges' );
wp_update_post( array( 'ID' => $soon, 'post_title' => 'Out now' ) );
\SpacePress\Wp\Purges::flush();
eq( 'an entry the rule starts to allow purges the page and its copy', array_values( array_intersect( array( '/listed/', '/listed.md' ), (array) $option( 'test_purges' ) ) ), array( '/listed/', '/listed.md' ) );
check( 'and the copy lists it', str_contains( $get( '/listed.md' )['body'], 'Out now' ) );
delete_option( 'test_purges' );
wp_unschedule_hook( 'sp_revalidate' );
$get( '/' );

$cron();
$fresh = $get( '/' );
eq( 'the refresh asks the CMS once, with its secret', $asked(), array( '/home Bearer secret-token' ) );
eq( 'the new answer is shown', $fresh['text'], 'one' );
check( 'shared caches keep it no longer than its window', $window( $fresh ) > 0 && $window( $fresh ) <= 60, $fresh['cache'] );
check( 'the refresh purges the page', in_array( '/', (array) $option( 'test_purges' ), true ) );
eq( 'nothing more is scheduled while it is fresh', $events(), array() );
check( 'the secret is not on the page', ! str_contains( $first['body'] . $fresh['body'], 'secret-token' ) );
check( 'nor is it stored', ! str_contains( serialize( $option( $home ) ), 'secret-token' ) );
check( 'the stored answer is not autoloaded', ! isset( wp_load_alloptions( true )[ $home ] ) );

// Old answer while a newer one loads.
$say( array( '/home' => $props( 'two' ) ) );
eq( 'a fresh answer stays', $get( '/' )['text'], 'one' );
$expire( $home );
eq( 'an old answer is shown while it is refreshed', $get( '/' )['text'], 'one' );
$cron();
eq( 'then the new one', $get( '/' )['text'], 'two' );

// A failure keeps it.
$say( array( '/home' => array( 500, array() ) ) );
$expire( $home );
$get( '/' );
$cron();
$kept = $get( '/' );
eq( 'a failed refresh keeps the last answer', array( $kept['status'], $kept['text'] ), array( 200, 'two' ) );
$retry = $option( $home )['until'] - time();
check( 'and is tried again within half a minute', $retry > 0 && $retry <= 30, $retry );

// An answer that didn't change purges nothing.
update_option( 'test_purges', array(), false );
$say( array( '/home' => $props( 'two' ) ) );
$expire( $home );
$get( '/' );
$cron();
eq( 'the same answer purges nothing', $option( 'test_purges' ), array() );

// One refresh at a time.
$expire( $home );
$get( '/' );
$count      = count( $asked() );
$connection = \SpacePress\Wp\Runtime::plugin()->connection();
$connection->locked( $connection->siteLockName( 'sp:revalidate:', '/' ), 0, $cron );
eq( 'a second refresh leaves it to the one that is running', count( $asked() ), $count );

// notFound and redirect take effect, and can be taken back.
foreach ( array( 'redirect' => 307, 'notFound' => 404, 'props' => 200 ) as $kind => $status ) {
	$say( array( '/home' => $props( '/short/', 60, $kind ) ) );
	$expire( $home );
	$get( '/' );
	$cron();
	eq( "$kind from a refresh takes effect", $get( '/' )['status'], $status );
}
$say( array( '/home' => $props( 'for ever', 0 ) ) );
$expire( $home );
$get( '/' );
$cron();
eq( 'an answer without revalidate stays for ever', array( $get( '/' )['text'], $option( $home )['until'] ), array( 'for ever', null ) );

// A path the build didn't list is loaded on its first request, and kept.
$say( array( '/posts/a' => $props( 'post a' ) ) );
$count = count( $asked() );
eq( 'an unlisted path is loaded at once', $get( '/posts/a/' )['text'], 'post a' );
$get( '/posts/a/' );
eq( 'and only once', count( $asked() ) - $count, 1 );
$slot = static fn ( string $path ): string => 'sp_static_u' . ( crc32( $path ) % \SpacePress\Render\Revalidate::SLOTS );
$say( array( '/posts/a' => $props( 'post a, again' ) ) );
$expire( $slot( '/posts/a' ) );
eq( 'it is refreshed like the others', $get( '/posts/a/' )['text'], 'post a' );
$cron();
eq( 'in the background', $get( '/posts/a/' )['text'], 'post a, again' );
$say( array( '/posts/broken' => array( 500, array() ) ) );
$count = count( $asked() );
eq( 'a path that never loaded is an error, not an empty page', array( $get( '/posts/broken/' )['status'], $get( '/posts/broken/' )['status'] ), array( 500, 500 ) );
eq( 'and the CMS isn\'t asked again for each visit', count( $asked() ) - $count, 1 );
$broken = 'sp_static_n' . ( crc32( '/posts/broken' ) % \SpacePress\Render\Revalidate::SLOTS );
$left   = $option( $broken )['until'] - time();
check( 'for a few seconds', $left > 0 && $left <= 10, $left );
$say( array( '/posts/broken' => $props( 'mended' ) ) );
$expire( $broken );
eq( 'after which it can load', $get( '/posts/broken/' )['text'], 'mended' );

$say( array( '/posts/caf%C3%A9' => $props( 'coffee' ) ) );
eq( 'an address with other letters loads', $get( '/posts/caf%C3%A9/' )['text'], 'coffee' );
$say( array( '/posts/caf%C3%A9' => $props( 'more coffee' ) ) );
update_option( 'test_purges', array(), false );
$expire( $slot( '/posts/café' ) );
$get( '/posts/caf%C3%A9/' );
$cron();
eq( 'and refreshes', $get( '/posts/caf%C3%A9/' )['text'], 'more coffee' );
check( 'and is purged as browsers write it', in_array( '/posts/caf%C3%A9/', (array) $option( 'test_purges' ), true ), $option( 'test_purges' ) );

$count = count( $asked() );
eq( 'a loader whose address is not set on the site fails, and asks nobody', array( $get( '/posts/unset/' )['status'], count( $asked() ) - $count ), array( 500, 0 ) );

// A signed-in visitor's request loads what everyone gets, and the page stays theirs.
$member = array( wpCookieHeader( wpLoginCookie( $site->userId( 'subscriber' ) ) ) );
$said   = static fn ( array $r ): array => explode( ': ', html_entity_decode( (string) $r['text'] ), 2 );
$say( array( '/mine/1' => $props( 'for all' ) ) );
[$who, $answer] = $said( $get( '/mine/1/', array( $member[0] . '; wp-postpass_' . COOKIEHASH . '=secret', 'X-Log-Visitor: 1' ) ) );
eq( 'the loader sees no user and no unlocked post', $option( 'test_loader' ), array( 0, array() ) );
eq( 'nor what other code of the app left in a module it shares', json_decode( $answer, true )['seen'], 'nobody' );
eq( 'the page is the visitor\'s while its answer loads', $who, 'a member' );
$mine = $get( '/mine/1/' );
eq( 'everyone gets the same answer', $said( $mine ), array( 'nobody', $answer ) );
$slow = $get( '/slow/' );
check( 'a slow page is shared only until its answer is old', $window( $slow ) > 0 && $window( $slow ) <= 58, $slow['cache'] );
check( 'and not while caches fetch another', ! str_contains( $slow['cache'], 'stale-while-revalidate' ), $slow['cache'] );
check( 'which other pages still allow', str_contains( $get( '/short/' )['cache'], 'stale-while-revalidate=300' ) );

// A page a signed-out visitor may not open is not run for a refresh.
$log   = static fn (): int => substr_count( (string) file_get_contents( WP_CONTENT_DIR . '/debug.log' ), '/members keeps its last data' );
$count = count( $asked() );
for ( $n = 0; $n < 3; $n++ ) {
	eq( 'a member sees the build\'s answer', $get( '/members/', $member )['text'], 'from the build' );
	$cron();
}
eq( 'its loader never runs', count( $asked() ) - $count, 0 );
eq( 'the log says so once, as the next try has to wait', $log(), 1 );
$retry = $option( 'sp_static_' . md5( '/members' ) )['until'] - time();
check( 'for up to half a minute', $retry > 0 && $retry <= 30, $retry );

// A list of the site's pages is not a visit to them.
$expire( $home );
wp_unschedule_hook( 'sp_revalidate' );
eq( '/llms.txt schedules nothing', array( $get( '/llms.txt' )['status'], $events() ), array( 200, array() ) );
$get( '/index.md' );
eq( 'a visit to a page\'s Markdown copy does', array_column( $events(), 1 ), array( '/' ) );

// An event does nothing unless its address still has an answer of its build.
wp_unschedule_hook( 'sp_revalidate' );
$say( array( '/home' => $props( 'again' ), '/posts/a' => $props( 'post a' ) ) );
$expire( $slot( '/posts/a' ) );
$count = count( $asked() );
foreach ( array( array( 'another build', '/' ), array( $build, '/posts/never-asked' ), array( $build, '/short' ), array( $build, '/nowhere' ) ) as $args ) {
	wp_schedule_single_event( time() - 1, 'sp_revalidate', $args );
}
$cron();
eq( 'an event for another build, address or page loads nothing', count( $asked() ) - $count, 0 );
wp_schedule_single_event( time() - 1, 'sp_revalidate', array( $build, '/posts/a' ) );
$cron();
eq( 'and one that still fits does', count( $asked() ) - $count, 1 );

// WordPress reads its cron events on every request, so only so many wait.
for ( $n = 0; $n < \SpacePress\Render\Revalidate::WAITING; $n++ ) {
	wp_schedule_single_event( time() + 3600, 'sp_revalidate', array( $build, "/wait/$n" ) );
}
$waiting = count( $events() );
$say( array( '/home' => $props( 'again' ) ) );
$expire( $home );
$get( '/' );
eq( 'no more refreshes are scheduled than may wait', count( $events() ), $waiting );
wp_unschedule_hook( 'sp_revalidate' );
$get( '/' );
eq( 'and a later visit schedules it', $events(), array( array( $build, '/' ) ) );
$cron();

// What visitors can store is bounded.
$before = $names();
$count  = count( $asked() );
$made   = array();
for ( $n = 0; $n < 4; $n++ ) {
	$made[] = $get( '/posts/none/' )['status'];
}
eq( 'a made-up path is not found, and the CMS hears of it once', array( $made, count( $asked() ) - $count ), array( array( 404, 404, 404, 404 ), 1 ) );
$none = 'sp_static_n' . ( crc32( '/posts/none' ) % \SpacePress\Render\Revalidate::SLOTS );
eq( 'it is remembered apart from the answers', $names(), ( static function ( array $all ) { sort( $all ); return $all; } )( array( ...$before, $none ) ) );
$left = $option( $none )['until'] - time();
check( 'for a minute at most', $left > 0 && $left <= 60, $left );
$say( array( '/posts/none' => $props( 'here now' ) ) );
$expire( $none );
eq( 'and then looked for again', $get( '/posts/none/' )['text'], 'here now' );
$before = $names();
$say( array( '/posts/big' => $props( str_repeat( 'x', 200000 ) ) ) );
eq( 'a large answer is shown', strlen( (string) $get( '/posts/big/' )['text'] ), 200000 );
eq( 'and not stored', $names(), $before );
$paths = array();
for ( $n = 0; count( $paths ) < 2; $n++ ) {
	if ( $slot( "/posts/s$n" ) === $slot( '/posts/s0' ) ) {
		$paths[] = "/posts/s$n";
	}
}
$say( array( $paths[0] => $props( 'left' ), $paths[1] => $props( 'right' ) ) );
eq( 'two paths can share a slot and each gets its own answer', array( $get( "$paths[0]/" )['text'], $get( "$paths[1]/" )['text'], $get( "$paths[0]/" )['text'] ), array( 'left', 'right', 'left' ) );
eq( 'in one option', count( $names() ), count( $before ) + 1 );

// Simultaneous first visits make one request.
$say( array( '/posts/busy' => array( ...$props( 'busy' ), 700000 ) ) );
$count = count( $asked() );
$all   = curl_multi_init();
$each  = array();
for ( $n = 0; $n < 3; $n++ ) {
	$each[ $n ] = curl_init( "$url/posts/busy/" );
	curl_setopt_array( $each[ $n ], array( CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 60 ) );
	curl_multi_add_handle( $all, $each[ $n ] );
}
do {
	curl_multi_exec( $all, $running );
	curl_multi_select( $all, 0.1 );
} while ( $running );
eq( 'simultaneous first visits all get the answer', array_map( static fn ( $c ) => str_contains( (string) curl_multi_getcontent( $c ), '<p>busy</p>' ), $each ), array( true, true, true ) );
eq( 'from one request', count( $asked() ) - $count, 1 );

$say( array( '/posts/a%20b' => $props( 'spaced' ) ) );
eq( 'an address with a space reaches the CMS', $get( '/posts/a%20b/' )['text'], 'spaced' );
$get( '/posts/a%5Cb/' );
$last = $asked();
eq( 'the loader\'s address reaches the CMS as written', end( $last ), '/posts/a%5Cb Bearer secret-token' );

// One lock that can't be taken doesn't stop the run's other events.
$expire( $home );
$say( array( '/home' => $props( 'after all' ) ) );
wp_schedule_single_event( time() - 5, 'sp_revalidate', array( $build, '/posts/a' ) );
wp_schedule_single_event( time() - 1, 'sp_revalidate', array( $build, '/' ) );
$expire( $slot( '/posts/a' ) );
$plugin = WPMU_PLUGIN_DIR . '/broken.php';
file_put_contents(
	$plugin,
	<<<'PHP'
<?php
add_action( 'sp_revalidate', static function ( $build, $path ): void {
	\SpacePress\Wp\Connection::$observer = '/posts/a' !== $path ? null : static function ( string $sql ): void {
		if ( str_contains( $sql, 'sp__locks' ) ) {
			throw new \RuntimeException( 'the locks are broken' );
		}
	};
}, 1, 2 );
PHP
);
$cron();
unlink( $plugin );
eq( 'a lock that fails stops its own refresh only', $get( '/' )['text'], 'after all' );
check( 'and is logged', str_contains( (string) file_get_contents( WP_CONTENT_DIR . '/debug.log' ), 'could not refresh /posts/a' ) );

// Another build's answer counts for nothing, whatever it says of itself.
update_option( $home, array( 'build' => 'another', 'until' => null ) + $option( $home ), false );
eq( 'an answer from another build is dropped', $get( '/' )['text'], 'from the build' );
if ( isset( $argv[2] ) ) {
	// A deploy with another loader. Its page would read the old answer wrongly, and that one never gets old.
	$say( array( '/posts/a' => $props( 'old shape', 0 ) ) );
	delete_option( $slot( '/posts/a' ) );
	eq( 'an answer kept for ever', $get( '/posts/a/' )['text'], 'old shape' );
	$install = static function ( string $content ): void {
		$from = glob( "$content/plugins/spacepress-app-*/sp/app" )[0];
		$to   = glob( WP_PLUGIN_DIR . '/spacepress-app-*/sp/app' )[0];
		foreach ( array( 'functions.php', 'functions.map.php', 'schema.php' ) as $part ) {
			copy( "$from/$part", "$to/$part" );
		}
	};
	$code    = static fn (): string => (string) file_get_contents( glob( WP_PLUGIN_DIR . '/spacepress-app-*/sp/app/functions.php' )[0] );
	$before  = $code();
	$install( $argv[3] );
	eq( 'the same app built again has the same code', $code(), $before );
	$say( array( '/posts/a' => $props( 'changed since', 0 ) ) );
	eq( 'and drops it too', $get( '/posts/a/' )['text'], 'changed since' );
	$install( $argv[2] );
	$say( array( '/posts/a' => $props( 'new shape', 0 ) ) );
	eq( 'is gone once a new build changes the loader', $get( '/posts/a/' )['text'], 'second build: new shape' );
}

eq( '`export const revalidate` limits the shared window', $window( $get( '/short/' ) ), 20 );

// Uninstalling the app, with the uninstall.php the build shipped, takes the kept answers with it.
check( 'answers are kept before the uninstall', array() !== $names() );
// An app named `static` has options that start the same way.
$others = array( 'sp_static_runtime_schema', 'sp_static_tsx_' . hash( 'sha256', '1' ) );
foreach ( $others as $other ) {
	update_option( $other, 'theirs', false );
}
define( 'WP_UNINSTALL_PLUGIN', 'spacepress-app-revalidate' );
( static fn () => require glob( WP_PLUGIN_DIR . '/spacepress-app-*/uninstall.php' )[0] )();
eq( 'the uninstall removes them, and nothing of another app', $names(), $others );

finish( 'Revalidate' );
