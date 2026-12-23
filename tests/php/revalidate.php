<?php

declare(strict_types=1);

/*
 * `revalidated()` and `export const revalidate` on WordPress (tests/app_router.rs
 * `a_page_keeps_its_answer_and_refreshes_it_in_the_background`): tests/fixtures/revalidate with a
 * stand-in CMS whose answers this script writes, and a must-use plugin recording purges. WP-Cron runs
 * only when this script starts it, and time passes by moving the stored deadline.
 *
 *   SP_WP_THEMES=1 php tests/php/revalidate.php <wp-content dir>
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
add_action( 'sp_purge_urls', static function ( array $paths ): void {
	update_option( 'test_purges', array_merge( (array) get_option( 'test_purges', array() ), $paths ), false );
} );
PHP,
		),
	)
);
$site->startServer();
$url  = $site->url();
$get  = static function ( string $path, array $headers = array() ) use ( $url ): array {
	$r = wpHttp( $url . $path, headers: $headers );
	return array(
		'status' => $r['status'],
		'text'   => preg_match( '#<main><p>(.*?)</p></main>#s', $r['body'], $m ) === 1 ? $m[1] : null,
		'body'   => $r['body'],
		'cache'  => $r['headers']['cache-control'][0] ?? '',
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
eq( 'requests schedule one refresh between them', $events(), array( array( $home, '/' ) ) );
eq( 'no request waits for the loader', $asked(), array() );
eq( 'shared caches keep an old answer for a second', $window( $first ), 1 );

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
$connection->locked( $connection->siteLockName( 'sp:revalidate:', $home ), 0, $cron );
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
eq( 'a path that never loaded is an error, not an empty page', $get( '/posts/broken/' )['status'], 500 );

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

// A signed-in visitor's request loads what everyone gets.
$member = array( wpCookieHeader( wpLoginCookie( $site->userId( 'subscriber' ) ) ) );
$user   = static fn ( array $r ): mixed => json_decode( html_entity_decode( (string) $r['text'] ), true )['user'] ?? null;
eq( 'the loader runs signed out, whoever asks first', array( $user( $get( '/me/1/', $member ) ), $user( $get( '/me/1/' ) ) ), array( 0, 0 ) );
$both = $get( '/both/', $member )['text'];
eq( 'nor do two loaders at once see who asked', substr_count( html_entity_decode( (string) $both ), '"user":0' ), 2 );
check( 'and the page still knows its visitor', str_ends_with( (string) $both, 'true' ), $both );
$left = $window( $get( '/slow/' ) );
check( 'a slow page is shared only until its answer is old', $left > 0 && $left <= 58, $left );

// A page that sends signed-out visitors away can't be refreshed, and says so.
eq( 'a member sees the build\'s answer', $get( '/members/', $member )['text'], 'from the build' );
$cron();
check( 'the log says why it stays', str_contains( (string) file_get_contents( WP_CONTENT_DIR . '/debug.log' ), '/members keeps its last data, because the page stopped before loading it' ) );

// WordPress reads its cron events on every request, so only so many wait.
for ( $n = 0; $n < \SpacePress\Render\Revalidate::WAITING; $n++ ) {
	wp_schedule_single_event( time() + 3600, 'sp_revalidate', array( "sp_static_wait$n", '/' ) );
}
$waiting = count( $events() );
$say( array( '/home' => $props( 'again' ) ) );
$expire( $home );
$get( '/' );
eq( 'no more refreshes are scheduled than may wait', count( $events() ), $waiting );
wp_unschedule_hook( 'sp_revalidate' );
$get( '/' );
eq( 'and a later visit schedules it', $events(), array( array( $home, '/' ) ) );
$cron();

// What visitors can store is bounded.
$before = $names();
eq( 'a made-up path is not found', $get( '/posts/none/' )['status'], 404 );
eq( 'and stores nothing', $names(), $before );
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

// Another build's answer counts for nothing.
update_option( $home, array( 'build' => 999, 'answer' => json_encode( array( 'kind' => 'props', 'text' => 'old build' ) ) ) + $option( $home ), false );
eq( 'an answer from another build is dropped', $get( '/' )['text'], 'from the build' );

eq( '`export const revalidate` limits the shared window', $window( $get( '/short/' ) ), 20 );

finish( 'Revalidate' );
