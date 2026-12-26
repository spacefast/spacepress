<?php

declare(strict_types=1);

/*
 * An earlier version goes live again: its `page.md` pages come back as its files have them, first who
 * may read them, then their titles and texts. Text that somebody changed on the site stays.
 *
 * Two builds of one app, loaded as a host loads managed builds (Loader::load, then initialize once per
 * build). The second opens two pages that the first keeps from visitors, closes one, rewrites one and
 * adds one.
 *
 *   php tests/php/content_restore.php <first build's wp-content dir> <second build's>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$tmp = sys_get_temp_dir() . '/sp-content-restore-' . bin2hex( random_bytes( 4 ) );
$dir = "$tmp/site";
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $tmp ) ) );
wpSiteDirs( $dir );
wpInstallSqlite( $dir );
$repo   = dirname( __DIR__, 2 );
$active = array( 'sqlite-database-integration' );
foreach ( array( 'action-scheduler', 'mcp-adapter', 'secure-custom-fields', 'two-factor' ) as $slug ) {
	wpCopy( "$argv[1]/plugins/$slug", "$dir/content/plugins/$slug" );
	$active[] = $slug;
}
$port = wpFreePort();
$url  = "http://127.0.0.1:$port";
file_put_contents(
	"$dir/site.json",
	json_encode(
		array(
			'core'     => wpCore(),
			'activate' => $active,
			'users'    => array( 'chief' => 'editor' ),
			'url'      => $url,
			'base'     => '',
		),
		JSON_THROW_ON_ERROR
	)
);
exec( wpPhpCommand() . ' ' . escapeshellarg( __DIR__ . '/wp.php' ) . ' install ' . escapeshellarg( $dir ) . ' 2>&1', $said, $code );
eq( 'the site installs', array( $code, 0 === $code ? '' : implode( "\n", $said ) ), array( 0, '' ) );

// ---- the store: this checkout's runtime, and the two apps
$store   = "$tmp/store";
$runtime = hash( 'sha256', 'content-restore-runtime' );
wpCopy( "$argv[1]/plugins/spacepress-runtime", "$store/runtime/$runtime/spacepress-runtime", array( 'sp' ) );
wpCopy( "$repo/runtime/SpacePress", "$store/runtime/$runtime/spacepress-runtime/sp" );
copy( "$repo/runtime/wp-plugin/spacepress-loader.php", "$store/runtime/$runtime/spacepress-loader.php" );
mkdir( "$store/build", 0777, true );
mkdir( "$store/ready", 0777, true );
$builds = array();
foreach ( array(
	'first'       => $argv[1],
	'second'      => $argv[2],
	'republished' => $argv[1],
) as $name => $from ) {
	$app = hash( 'sha256', "content-restore-$name" );
	wpCopy( "$from/plugins/spacepress-app-approuter", "$store/app/$app/plugins/spacepress-app-approuter" );
	$bytes           = json_encode(
		array(
			'format'   => 'spacepress.build.v1',
			'name'     => 'approuter',
			'runtime'  => $runtime,
			'app'      => $app,
			'identity' => false,
			'admin'    => false,
		),
		JSON_THROW_ON_ERROR
	);
	$builds[ $name ] = hash( 'sha256', $bytes );
	file_put_contents( "$store/build/{$builds[ $name ]}.json", $bytes );
}
// The host's choice of the live build, as a file; a child process names its own.
file_put_contents(
	"$dir/content/mu-plugins/host.php",
	'<?php
$store = ' . var_export( $store, true ) . ';
require_once ' . var_export( "$store/runtime/$runtime/spacepress-loader.php", true ) . ';
\SpacePress\Loader\Loader::load( $store, getenv( "SP_BUILD" ) ?: trim( (string) file_get_contents( "$store/live" ) ) );
'
);
file_put_contents(
	"$tmp/run.php",
	'<?php
declare( strict_types=1 );
require ' . var_export( __DIR__ . '/wp.php', true ) . ';
wpLoad( $argv[1] );
$store = $argv[2];
$build = getenv( "SP_BUILD" );
echo "\n", json_encode( ( static function () use ( $store, $build ) { ' . "return eval( (string) getenv( 'SP_CODE' ) );" . ' } )() ), "\n";
'
);
/** Runs PHP on the site, in a process that has $build loaded. */
$on = static function ( string $build, string $php ) use ( $tmp, $dir, $store, $builds ): mixed {
	$env = 'SP_BUILD=' . $builds[ $build ] . ' SP_CODE=' . escapeshellarg( $php );
	exec( "$env " . wpPhpCommand() . ' ' . escapeshellarg( "$tmp/run.php" ) . ' ' . escapeshellarg( $dir ) . ' ' . escapeshellarg( $store ) . ' 2>&1', $out, $code );
	if ( 0 !== $code ) {
		throw new RuntimeException( "The child exited $code:\n" . implode( "\n", $out ) . "\n" . @file_get_contents( "$dir/content/debug.log" ) );
	}
	return json_decode( (string) end( $out ), true );
};
$live = static function ( string $build ) use ( $store, $builds ): void {
	file_put_contents( "$store/live", $builds[ $build ] );
};
/** What a host does with a build that it initialized before and now makes live again. */
$again = static function ( string $build ) use ( $on, $live, $store, $builds ): void {
	$receipt = "$store/ready/{$builds[ $build ]}.json";
	$before  = (string) file_get_contents( $receipt );
	$closed  = $on( $build, 'return \SpacePress\Loader\Loader::restore( $store, $build, array( "phase" => "close" ) );' );
	$live( $build );
	$left    = $on( $build, 'return \SpacePress\Loader\Loader::restore( $store, $build );' );
	eq( "$build goes live again: nothing is left to do, and its receipt is as it was", array( $closed, $left, file_get_contents( $receipt ) === $before ), array( array(), array(), true ) );
};
$edit = static fn ( string $build, string $route, array $fields ): mixed => $on(
	$build,
	'$id = \SpacePress\Wp\ContentPages::pageId( ' . var_export( $route, true ) . ' );
	wp_set_current_user( get_user_by( "login", "chief" )->ID );
	return wp_update_post( array( "ID" => $id ) + ' . var_export( $fields, true ) . ' );'
);

$on( 'first', 'return \SpacePress\Loader\Loader::initialize( $store, $build );' );
$live( 'first' );
$server = proc_open(
	array( PHP_BINARY, '-d', 'memory_limit=512M', '-d', 'opcache.revalidate_freq=0', '-S', "127.0.0.1:$port", __DIR__ . '/wp-router.php' ),
	array( array( 'file', '/dev/null', 'r' ), array( 'file', "$tmp/server.log", 'w' ), array( 'file', "$tmp/server.log", 'a' ) ),
	$pipes,
	$dir,
	array( 'SP_WP_THEMES' => '1', 'SP_TEST_SITE' => $dir, 'SP_TEST_SERVER_PORT' => (string) $port ) + getenv()
);
register_shutdown_function( static fn () => proc_terminate( $server ) );
for ( $i = 0; $i < 100 && ! @fsockopen( '127.0.0.1', $port ); $i++ ) {
	usleep( 100000 );
}
/** What a signed-out visitor gets: the status and which of these texts, at the page and in WordPress's own lists. */
$sees = static function ( string $path, string ...$texts ) use ( $url ): array {
	$page  = wpHttp( $url . $path );
	$found = static fn ( string $body ): array => array_values( array_filter( $texts, static fn ( string $text ): bool => str_contains( $body, $text ) ) );
	return array( $page['status'], $found( $page['body'] ), $found( wpHttp( "$url/wp-json/wp/v2/pages?per_page=100" )['body'] ) );
};

$first = static function ( string $when ) use ( $sees ): void {
	eq( "$when: a draft of the first version is not there for visitors", $sees( '/plans/', 'Secret plans' ), array( 404, array(), array() ) );
	eq( "$when: a page behind the first version's guard asks to sign in", $sees( '/account/salaries/', 'Secret salaries' ), array( 302, array(), array() ) );
	eq( "$when: a page that the first version has is there", $sees( '/quiet/', 'For everyone in v1' ), array( 200, array( 'For everyone in v1' ), array( 'For everyone in v1' ) ) );
	eq( "$when: a page that only the second version has is not there", $sees( '/newest/', 'Only in the second version' ), array( 404, array(), array() ) );
	eq( "$when: a page has the first version's title and text", $sees( '/prices/', 'New price', 'New prices', 'Price list', 'Old prices' ), array( 200, array( 'Price list', 'Old prices' ), array( 'Price list', 'Old prices' ) ) );
};
$second = static function ( string $when ) use ( $sees ): void {
	eq( "$when: the second version's page is public", $sees( '/plans/', 'now public' ), array( 200, array( 'now public' ), array( 'now public' ) ) );
	eq( "$when: so is the page that left the guard", $sees( '/salaries/', 'Secret salaries, now public' ), array( 200, array( 'Secret salaries, now public' ), array( 'Secret salaries, now public' ) ) );
	eq( "$when: and the page it closed is not", $sees( '/quiet/', 'in v1', 'in v2' ), array( 404, array(), array() ) );
	eq( "$when: a page whose file it dropped stays, as an ordinary Page", $sees( '/retired/', 'Only in the first version' )[2], array( 'Only in the first version' ) );
	eq( "$when: its own new page is there", $sees( '/newest/', 'Only in the second version' ), array( 200, array( 'Only in the second version' ), array( 'Only in the second version' ) ) );
	eq( "$when: a page has its title and text", $sees( '/prices/', 'New price list', 'New prices', 'Old prices' ), array( 200, array( 'New price list', 'New prices' ), array( 'New price list', 'New prices' ) ) );
};

$first( 'at first' );
$on( 'second', 'return \SpacePress\Loader\Loader::initialize( $store, $build );' );
$live( 'second' );
$second( 'after the second version' );
$refused = $on(
	'second',
	'try { \SpacePress\Loader\Loader::restore( $store, ' . var_export( $builds['first'], true ) . ', array( "phase" => "close" ) ); return false; } catch ( \LogicException ) { return true; }'
);
eq( 'a request that mounted the live build cannot close pages for a different build', $refused, true );
$second( 'after refusing to close on the wrong build' );
$again( 'first' );
$first( 'the first version again' );
$again( 'second' );
$second( 'the second version again' );

// ---- the switch to the first version fails after it closed its pages: the second one is still live
$titles = static fn (): array => array_values( array_filter( array( 'Secret plans', 'Secret salaries', 'Old prices', 'New prices', 'For everyone in v1', 'Only in the second version' ), static fn ( string $text ): bool => str_contains( wpHttp( "$url/wp-json/wp/v2/pages?per_page=100" )['body'], $text ) ) );
$on( 'first', 'return \SpacePress\Loader\Loader::restore( $store, $build, array( "phase" => "close" ) );' );
eq( 'closing takes away only what the first version keeps from visitors, and opens or rewrites nothing', $titles(), array( 'New prices' ) );
$on( 'second', 'return \SpacePress\Loader\Loader::restore( $store, $build );' );
$second( 'the second version after a failed switch' );

// ---- the first version's files published once more: a new build, which a host initializes
$on( 'republished', 'return \SpacePress\Loader\Loader::initialize( $store, $build );' );
$live( 'republished' );
$first( 'the first version published again' );
$again( 'second' );
$second( 'the second version after that' );

// ---- text that somebody changed on the site stays; who may read the page still follows the version.
$edit( 'second', '/prices', array( 'post_content' => '<!-- wp:paragraph --><p>Prices by the editor.</p><!-- /wp:paragraph -->' ) );
$edit( 'second', '/plans', array( 'post_content' => '<!-- wp:paragraph --><p>Secret plans by the editor.</p><!-- /wp:paragraph -->' ) );
$again( 'first' );
eq( 'an edited text stays', $sees( '/prices/', 'Prices by the editor', 'Old prices' ), array( 200, array( 'Prices by the editor' ), array( 'Prices by the editor' ) ) );
eq( 'an edited page is closed again', $sees( '/plans/', 'Secret plans' ), array( 404, array(), array() ) );
eq( 'a second restore changes nothing', $on( 'first', '$id = \SpacePress\Wp\ContentPages::pageId( "/plans" ); $was = array( get_option( "sp_approuter_content" ), get_post( $id )->post_modified ); \SpacePress\Loader\Loader::restore( $store, $build ); clean_post_cache( $id ); return $was === array( get_option( "sp_approuter_content" ), get_post( $id )->post_modified );' ), true );
eq( 'and keeps its edited text', str_contains( (string) $on( 'first', 'return get_post( \SpacePress\Wp\ContentPages::pageId( "/plans" ) )->post_content;' ), 'by the editor' ), true );

$again( 'second' );
eq( 'the version that showed the edited page shows it again', $sees( '/plans/', 'Secret plans by the editor' ), array( 200, array( 'Secret plans by the editor' ), array( 'Secret plans by the editor' ) ) );

// ---- somebody closed a page on the site, or gave it a password: no version opens it
$edit( 'second', '/plans', array( 'post_status' => 'draft' ) );
$edit( 'second', '/salaries', array( 'post_password' => 'open sesame' ) );
$again( 'first' );
$again( 'second' );
eq( 'a page that somebody closed stays closed', $sees( '/plans/', 'Secret plans' ), array( 404, array(), array() ) );

finish( 'content restore' );
