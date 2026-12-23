<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

/*
 * Making another build live again, over HTTP on a deployed site: `later`, on this checkout's runtime,
 * and `earlier`, on a copy that is the series before and can't read the schema of `later`.
 */

$repo   = dirname( __DIR__, 2 );
$copies = sys_get_temp_dir() . '/spacepress-switch-' . bin2hex( random_bytes( 4 ) );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $copies ) ) );
$root = "$copies/store";
wpCopy( "$repo/runtime/spacepress-plugin", "$copies/spacepress" );
copy( "$repo/tests/fixtures/platform.json", "$copies/spacepress/requirements.json" );

// A `during-<what>` file in the site directory makes something happen inside a switch.
$during = <<<'PHP'
if ( str_contains( $_SERVER['REQUEST_URI'] ?? '', '/spacepress-deploy/v1/live' ) ) {
	$during = static fn ( string $what ): bool => is_file( dirname( WP_CONTENT_DIR ) . "/during-$what" );
	$fail   = static fn ( string $what ) => file_put_contents( dirname( WP_CONTENT_DIR ) . "/did-$what", '1' ) && throw new RuntimeException( "$what refused" );
	// Site::makeLive() fails: the option keeps its value.
	$during( 'live' ) && add_filter( 'pre_update_option_sp_live_build', static fn ( $value, $old ) => $old, 10, 2 );
	$during( 'sync' ) && add_filter( 'pre_update_option_sp_public_symlinks', static fn () => $fail( 'sync' ) );
	if ( $during( 'purge' ) ) {
		add_action( 'sp_purge_urls', static fn () => null );
		add_filter( 'home_url', static fn ( $url ) => did_action( 'update_option_sp_live_build' ) > 0 && ! is_file( dirname( WP_CONTENT_DIR ) . '/did-purge' ) ? $fail( 'purge' ) : $url );
	}
	// A visitor asks for a root file while the switch is being written.
	$during( 'visit' ) && add_action( 'update_option_sp_deployments', static fn () => file_put_contents( dirname( WP_CONTENT_DIR ) . '/did-visit', (string) file_get_contents( WP_HOME . '/version.txt' ) ) );
}
PHP;
$route  = array( 'id' => '/', 'pattern' => '/', 'page' => 'app/page.tsx', 'handler' => null, 'layouts' => array(), 'error' => null, 'styles' => array(), 'kind' => null, 'guards' => array() );
$page   = array( 'component' => 'page', 'metadata' => null, 'guard' => null, 'signature' => null, 'search' => null, 'methods' => array() );
$wp     = wpSite(
	'switch-builds',
	array(
		'schema'    => array(
			'name'        => 'twin',
			'collections' => array(),
			'reserved'    => array( 'wp-admin', 'wp-json', 'wp-content' ),
			'app'         => array(
				'hasPrebuilt' => false,
				'routes'      => array( $route ),
				'notFound'    => null,
				'pageLayout'  => null,
				'routeIndex'  => array( 'literal' => array( '/' => 0 ), 'dynamic' => array(), 'dynamicSpecs' => array(), 'dynamicByPrefix' => array(), 'dynamicWildcard' => array() ),
				'files'       => array( 'app/page.tsx' => $page ),
			),
		),
		'functions' => 'function page() { return \SpacePress\Html::raw( "<h1>page LABEL</h1>" ); }',
		'muPlugins' => array( 'deployed' => "<?php\ndefine( 'SP_STORE_DIR', " . var_export( $root, true ) . " );\nrequire " . var_export( "$copies/spacepress/spacepress.php", true ) . ";\n$during" ),
	)
);
$current = \SpacePress\Schema::SERIES;
$before  = '1.0';
$files   = "$wp->dir/public-root";
/** Names a staged tree by its digest, as an upload is stored. */
$store = static function ( string $kind ) use ( $root ): string {
	$id = \SpacePressPlugin\Trees::digest( "$root/$kind/staged" );
	rename( "$root/$kind/staged", "$root/$kind/$id" );

	return $id;
};
/** A runtime tree of $series, laid out as src/emit.rs writes it. */
$runtime = static function ( string $series ) use ( $repo, $root, $current, $store ): string {
	$dir = "$root/runtime/staged";
	wpCopy( "$repo/runtime/SpacePress", "$dir/spacepress-runtime/sp" );
	file_put_contents( "$dir/spacepress-runtime/spacepress-runtime.php", wpTemplate( "$repo/runtime/wp-plugin/spacepress-runtime.php", array( 'schema' => array() ) ) );
	copy( "$repo/runtime/wp-plugin/spacepress-loader.php", "$dir/spacepress-loader.php" );
	$schema = "$dir/spacepress-runtime/sp/Schema.php";
	$series === $current || file_put_contents( $schema, preg_replace( '/(const COMPATIBLE_SERIES\s*=).*/', "$1 array( self::SERIES );", str_replace( "= '$current';", "= '$series';", (string) file_get_contents( $schema ) ) ) );

	return $store( 'runtime' );
};
/** A ready build of $series whose page and /version.txt say $label, and which alone has /$label.txt. */
$build = static function ( string $label, string $series, string $runtime ) use ( $root, $wp, $store ): string {
	$app = "$root/app/staged/plugins/spacepress-app-twin";
	wpCopy( "$wp->content/plugins/spacepress-app-twin", $app );
	file_put_contents( "$app/sp/app/functions.php", str_replace( 'LABEL', $label, (string) file_get_contents( "$app/sp/app/functions.php" ) ) );
	file_put_contents( "$app/sp/app/schema.php", '<?php return ' . var_export( array( 'runtime' => $series ) + ( require "$app/sp/app/schema.php" ), true ) . ';' );
	wp_mkdir_p( "$app/public" );
	foreach ( array( 'version.txt', "$label.txt" ) as $file ) {
		file_put_contents( "$app/public/$file", $label );
		$public[ $file ] = substr( hash( 'sha256', $label ), 0, 12 );
	}
	file_put_contents( "$app/sp/app/public-files.json", json_encode( $public ) );
	file_put_contents( "$root/app/staged/manifest.json", '{"format":"spacepress.hosted.v1"}' );
	$bytes = json_encode( array( 'format' => 'spacepress.build.v1', 'name' => 'twin', 'runtime' => $runtime, 'app' => $store( 'app' ), 'identity' => false, 'admin' => false ) );
	$id    = hash( 'sha256', $bytes );
	foreach ( array( 'build' => $bytes, 'ready' => '{}' ) as $dir => $body ) {
		wp_mkdir_p( "$root/$dir" );
		file_put_contents( "$root/$dir/$id.json", $body );
	}

	return $id;
};
$builds = array(
	'later'   => $build( 'later', $current, $runtime( $current ) ),
	'earlier' => $build( 'earlier', $before, $runtime( $before ) ),
);
$labels = array_flip( $builds );

// A deployed site: the live build is mounted from the store, and no SpacePress plugin is active.
update_option( 'active_plugins', array_values( array_filter( get_option( 'active_plugins' ), static fn ( string $file ): bool => ! str_starts_with( $file, 'spacepress-' ) ) ) );
delete_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION );
update_option( \SpacePressPlugin\Site::LIVE, $builds['later'], true );
\SpacePressPlugin\Trees::mirror_build( $root, \SpacePressPlugin\Site::assets(), \SpacePressPlugin\Site::manifest( $builds['later'] ) );
$password = wpAppPassword( $wp->userId( 'admin' ), 'admin' );
putenv( 'SP_WP_THEMES=1' );
$wp->startServer();

/** An option as the site's own requests left it, past this process's cache. */
$stored = static function ( string $option ): mixed {
	global $wpdb;

	return maybe_unserialize( $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM $wpdb->options WHERE option_name = %s", $option ) ) );
};
$get    = static function ( string $path ) use ( $wp ): array {
	$r = wpHttp( $wp->url() . $path, 'GET', array(), curl: array( CURLOPT_FOLLOWLOCATION => true ) );

	return array( $r['status'], preg_match( '#<h1>(page \w+)</h1>#', $r['body'], $match ) === 1 ? $match[1] : substr( $r['body'], 0, 60 ) );
};
/** [status, live build or problem code] of POST /live, with $what happening inside the switch. */
$switch = static function ( string $label, string $what = 'nothing' ) use ( $wp, $password, $builds, $labels ): array {
	touch( "$wp->dir/during-$what" );
	$r    = wpHttp( $wp->url() . '/wp-json/spacepress-deploy/v1/live', 'POST', array( 'Content-Type: application/json' ), curl: array( CURLOPT_USERPWD => $password, CURLOPT_POSTFIELDS => json_encode( array( 'build' => $builds[ $label ] ) ) ) );
	$body = json_decode( $r['body'], true );
	unlink( "$wp->dir/during-$what" );

	return array( $r['status'], $labels[ $body['live'] ?? '' ] ?? $body['code'] ?? $body );
};
/** The site as visitors have it. The root file is read first: a page request could repair it. */
$site = static fn (): array => array(
	'file'    => $get( '/version.txt' ),
	'live'    => $labels[ $stored( \SpacePressPlugin\Site::LIVE ) ],
	'history' => count( (array) $stored( \SpacePressPlugin\Site::HISTORY ) ),
	'page'    => $get( '/' ),
);
$serves = static fn ( string $label, int $history ): array => array( 'file' => array( 200, $label ), 'live' => $label, 'history' => $history, 'page' => array( 200, "page $label" ) );
// The later runtime reads both schemas, so it links the other build's files itself.
$get( '/' );
eq( 'a sync that fails after the switch leaves it made', array( $switch( 'earlier', 'sync' ), is_file( "$wp->dir/did-sync" ) ), array( array( 200, 'earlier' ), true ) );
$get( '/' );
eq( 'the next request links the files', $site(), $serves( 'earlier', 1 ) );

// The earlier runtime can't read the target: the digests alone tell a damaged one.
foreach ( array(
	'app'     => 'plugins/spacepress-app-twin/sp/app/schema.php',
	'runtime' => 'spacepress-runtime/sp/Html.php',
) as $kind => $file ) {
	$file  = "$root/$kind/" . \SpacePressPlugin\Site::manifest( $builds['later'] )[ $kind ] . "/$file";
	$whole = (string) file_get_contents( $file );
	file_put_contents( $file, "$whole\n" );
	eq( "a build with a damaged $kind tree is refused, and nothing changes", array( $switch( 'later' ), $site() ), array( array( 409, 'sp_unknown_build' ), $serves( 'earlier', 1 ) ) );
	file_put_contents( $file, $whole );
}

// A switch that can't be written. The owner has pointed a recorded name at another of the build's files.
$own = (string) readlink( "$files/version.txt" );
unlink( "$files/earlier.txt" );
symlink( $own, "$files/earlier.txt" );
eq( 'a switch that fails is refused, and the root file is served at once', array( $switch( 'later', 'live' ), $site() ), array( array( 409, 'sp_unknown_build' ), $serves( 'earlier', 1 ) ) );
eq( 'the owner\'s link survives it', readlink( "$files/earlier.txt" ), $own );

// The later runtime links its files on its first request, which may be for one of them.
eq( 'a purge that fails after the switch leaves it made', array( $switch( 'later', 'purge' ), is_file( "$wp->dir/did-purge" ) ), array( array( 200, 'later' ), true ) );
eq( 'a file only the later build has can be the first request', $get( '/later.txt' ), array( 200, 'later' ) );
eq( 'its files and page are served from then on', $site(), $serves( 'later', 2 ) );

// Last, with a second worker for the visitor.
$wp->stopServer();
$wp->startServer( 2 );
eq( 'a visitor during a switch gets the root file', array( $switch( 'earlier', 'visit' ), (string) @file_get_contents( "$wp->dir/did-visit" ) ), array( array( 200, 'earlier' ), 'later' ) );

finish( 'switch_builds' );
