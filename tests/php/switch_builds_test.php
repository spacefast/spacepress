<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

/*
 * Making another build live again, over HTTP on a deployed site: what POST /live answers, the build
 * that is live, a page, and a root public file the web server reads without PHP. Two builds share this
 * checkout's runtime; a third carries a copy of it that is the series before, as an earlier release's
 * build does: it cannot read the schema of a build made after it.
 */

$repo   = dirname( __DIR__, 2 );
$copies = sys_get_temp_dir() . '/spacepress-switch-' . bin2hex( random_bytes( 4 ) );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $copies ) ) );
$plugin = "$copies/spacepress";
$root   = "$copies/store";
wpCopy( "$repo/runtime/spacepress-plugin", $plugin );
copy( "$repo/tests/fixtures/platform.json", "$plugin/requirements.json" );

$wp      = wpSite(
	'switch-builds',
	array(
		'schema'    => array( 'collections' => array() ),
		'muPlugins' => array( 'deployed' => "<?php\ndefine( 'SP_STORE_DIR', " . var_export( $root, true ) . " );\nrequire " . var_export( "$plugin/spacepress.php", true ) . ";\n" ),
	)
);
$current = \SpacePress\Schema::SERIES;
$before  = '1.0';
check( 'the earlier series is another one this runtime reads', $before !== $current && in_array( $before, \SpacePress\Schema::COMPATIBLE_SERIES, true ) );
$files = $wp->dir . '/public-root';

/** A runtime tree of $series in the store, laid out as src/emit.rs writes it: its revision. */
$runtime = static function ( string $series ) use ( $repo, $root, $current ): string {
	$id  = hash( 'sha256', "runtime $series" );
	$dir = "$root/runtime/$id";
	mkdir( $dir, 0777, true );
	wpCopy( "$repo/runtime/SpacePress", "$dir/spacepress-runtime/sp" );
	file_put_contents( "$dir/spacepress-runtime/spacepress-runtime.php", wpTemplate( "$repo/runtime/wp-plugin/spacepress-runtime.php", array( 'schema' => array() ) ) );
	copy( "$repo/runtime/wp-plugin/spacepress-loader.php", "$dir/spacepress-loader.php" );
	if ( $series !== $current ) {
		$file   = "$dir/spacepress-runtime/sp/Schema.php";
		$source = (string) preg_replace(
			array( "/(const SERIES\s*= )'[^']+'/", '/(const COMPATIBLE_SERIES\s*= )array\([^)]*\)/' ),
			array( "$1'$series'", '$1array( self::SERIES )' ),
			(string) file_get_contents( $file ),
			-1,
			$changed
		);
		eq( "the $series runtime declares its series", $changed, 2 );
		file_put_contents( $file, $source );
	}

	return $id;
};

/** An initialized build of $series whose page and /version.txt say $label, with /$label.txt beside them. */
$build = static function ( string $label, string $series, string $runtime ) use ( $root ): string {
	$id    = hash( 'sha256', "app $label" );
	$app   = "$root/app/$id/plugins/spacepress-app-twin";
	$files = array(
		'version.txt'       => $label,
		"$label.txt"        => $label,
		'nested/index.html' => "nested $label",
	);
	foreach ( $files as $file => $body ) {
		wp_mkdir_p( dirname( "$app/public/$file" ) );
		file_put_contents( "$app/public/$file", $body );
	}
	wp_mkdir_p( "$app/sp/app/migrations" );
	file_put_contents( "$app/sp/app/public-files.json", json_encode( array_map( static fn ( string $body ): string => substr( hash( 'sha256', $body ), 0, 12 ), $files ) ) );
	file_put_contents( "$app/sp/app/functions.php", "<?php\n\nnamespace SpacePressApp;\n\nfunction page() {\n\treturn \\SpacePress\\Html::raw( '<h1>page $label</h1>' );\n}\n" );
	$schema = array(
		'version'     => 5,
		'runtime'     => $series,
		'name'        => 'twin',
		'admin'       => false,
		'reserved'    => array( 'wp-admin', 'wp-json', 'wp-content' ),
		'site'        => array( 'uidPrefix' => 'zr_' ),
		'locales'     => null,
		'media'       => array( 'sizes' => array() ),
		'auth'        => array(
			'collection' => null,
			'guests'     => true,
			'accessTtl'  => 300,
			'refreshTtl' => 2592000,
		),
		'files'       => array(),
		'jobs'        => array(),
		'webhooks'    => array(),
		'collections' => array(),
		'globals'     => array(),
		'actions'     => array(),
		'app'         => array(
			'hasPrebuilt' => false,
			'routes'      => array(
				array(
					'id'      => '/',
					'pattern' => '/',
					'page'    => 'app/page.tsx',
					'handler' => null,
					'layouts' => array(),
					'error'   => null,
					'styles'  => array(),
					'kind'    => null,
					'guards'  => array(),
				),
			),
			'notFound'    => null,
			'pageLayout'  => null,
			'routeIndex'  => array(
				'literal'         => array( '/' => 0 ),
				'dynamic'         => array(),
				'dynamicSpecs'    => array(),
				'dynamicByPrefix' => array(),
				'dynamicWildcard' => array(),
			),
			'reserved'    => array( 'wp-admin', 'wp-json', 'wp-content' ),
			'files'       => array(
				'app/page.tsx' => array(
					'component' => 'page',
					'metadata'  => null,
					'guard'     => null,
					'signature' => null,
					'search'    => null,
					'methods'   => array(),
				),
			),
		),
	);
	file_put_contents( "$app/sp/app/schema.php", '<?php return ' . var_export( $schema, true ) . ';' );
	file_put_contents( "$root/app/$id/manifest.json", json_encode( array( 'format' => 'spacepress.hosted.v1', 'requires' => array() ) ) );
	$bytes = (string) json_encode(
		array(
			'format'   => 'spacepress.build.v1',
			'name'     => 'twin',
			'compiler' => "$series.0",
			'runtime'  => $runtime,
			'app'      => $id,
			'identity' => false,
			'admin'    => false,
		)
	);
	$name  = hash( 'sha256', $bytes );
	wp_mkdir_p( "$root/build" );
	wp_mkdir_p( "$root/ready" );
	file_put_contents( "$root/build/$name.json", $bytes );
	file_put_contents( "$root/ready/$name.json", '{}' );

	return $name;
};

$shared = $runtime( $current );
$builds = array(
	'first'   => $build( 'first', $current, $shared ),
	'second'  => $build( 'second', $current, $shared ),
	'earlier' => $build( 'earlier', $before, $runtime( $before ) ),
);
$labels = array_flip( $builds );

// A deployed site: the live build is mounted from the store, and no SpacePress plugin is active.
update_option( 'active_plugins', array_values( array_filter( get_option( 'active_plugins' ), static fn ( string $file ): bool => ! str_starts_with( $file, 'spacepress-' ) ) ) );
delete_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION );
update_option( \SpacePressPlugin\Site::LIVE, $builds['first'], true );
\SpacePressPlugin\Trees::mirror_build( $root, \SpacePressPlugin\Site::assets(), \SpacePressPlugin\Site::manifest( $builds['first'] ) );
$password = wpAppPassword( $wp->userId( 'admin' ), 'admin' );
putenv( 'SP_WP_THEMES=1' );
$wp->startServer();

/** An option as the site's own requests left it, past this process's cache. */
$stored = static function ( string $option ): mixed {
	global $wpdb;

	return maybe_unserialize( $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM $wpdb->options WHERE option_name = %s", $option ) ) );
};
$live   = static fn (): string => $labels[ $stored( \SpacePressPlugin\Site::LIVE ) ];
/** What the web server finds at a root path without PHP, or null. */
$disk = static function ( string $file ) use ( $files ): ?string {
	clearstatcache( true );

	return is_file( "$files/$file" ) ? file_get_contents( "$files/$file" ) : null;
};
/** [status, body] of a GET, following the site's own redirects as a browser does. */
$get  = static function ( string $path ) use ( $wp ): array {
	$curl = curl_init( $wp->url() . $path );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_FOLLOWLOCATION => true,
			CURLOPT_MAXREDIRS      => 3,
			CURLOPT_TIMEOUT        => 60,
		)
	);
	$body = (string) curl_exec( $curl );

	return array( curl_getinfo( $curl, CURLINFO_RESPONSE_CODE ), preg_match( '#<h1>(page \w+)</h1>#', $body, $match ) === 1 ? $match[1] : substr( $body, 0, 80 ) );
};
/** [status, live build or problem code] of POST /live. */
$switch = static function ( string $build ) use ( $wp, $password, $labels ): array {
	$curl = curl_init( $wp->url() . '/wp-json/spacepress-deploy/v1/live' );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_USERPWD        => $password,
			CURLOPT_HTTPHEADER     => array( 'Content-Type: application/json' ),
			CURLOPT_POSTFIELDS     => json_encode( array( 'build' => $build ) ),
		)
	);
	$body = json_decode( (string) curl_exec( $curl ), true );

	return array( curl_getinfo( $curl, CURLINFO_RESPONSE_CODE ), $labels[ $body['live'] ?? '' ] ?? $body['code'] ?? $body );
};

eq( 'the site serves the first build', $get( '/' ), array( 200, 'page first' ) );
eq( 'and its root file', array( $disk( 'version.txt' ), $get( '/version.txt' ) ), array( 'first', array( 200, 'first' ) ) );

// The same series: the running runtime links the other build's files before it answers.
eq( 'a build of the same series is made live', $switch( $builds['second'] ), array( 200, 'second' ) );
eq( 'it is the live build', $live(), 'second' );
eq( 'its root files are linked at once', array( $disk( 'version.txt' ), $disk( 'second.txt' ), $disk( 'first.txt' ) ), array( 'second', 'second', null ) );
eq( 'its page is served', $get( '/' ), array( 200, 'page second' ) );

// To an earlier series, which the running runtime reads: the same.
eq( 'a build of an earlier series is made live', $switch( $builds['earlier'] ), array( 200, 'earlier' ) );
eq( 'the earlier build is the live one', $live(), 'earlier' );
eq( 'the earlier root files are linked at once', array( $disk( 'version.txt' ), $disk( 'earlier.txt' ), $disk( 'second.txt' ) ), array( 'earlier', 'earlier', null ) );
eq( 'the earlier page is served', $get( '/' ), array( 200, 'page earlier' ) );

// Back to the later series, which the earlier runtime cannot read: it takes its own links away.
eq( 'a build of a later series is made live', $switch( $builds['first'] ), array( 200, 'first' ) );
eq( 'the later build is the live one', $live(), 'first' );
eq( 'the switch is recorded once', array_map( static fn ( array $entry ): string => $labels[ $entry['build'] ], $stored( \SpacePressPlugin\Site::HISTORY ) ), array( 'second', 'earlier', 'first' ) );
eq( 'no root file of the earlier build is served', array( $disk( 'version.txt' ), $disk( 'earlier.txt' ), $disk( 'nested/index.html' ) ), array( null, null, null ) );
eq( 'a root file asked for before any page is the later build\'s', $get( '/version.txt?v=1' ), array( 200, 'first' ) );
eq( 'the later root files are linked by then', array( $disk( 'version.txt' ), $disk( 'first.txt' ), $disk( 'nested/index.html' ) ), array( 'first', 'first', 'nested first' ) );
eq( 'the later page is served', $get( '/' ), array( 200, 'page first' ) );
eq( 'a file only the earlier build has is gone', $get( '/earlier.txt' )[0], 404 );

// The same with a directory's index asked for first.
$switch( $builds['earlier'] );
$get( '/' );
$switch( $builds['first'] );
eq( 'a root directory asked for before any page is the later build\'s', $get( '/nested/' ), array( 200, 'nested first' ) );

// A schema that cannot be loaded refuses the switch before it, whatever the series.
$damage = static function ( string $label, string $schema ) use ( $root, $builds ): callable {
	$file  = \SpacePressPlugin\Site::appPlugin( $root, \SpacePressPlugin\Site::manifest( $builds[ $label ] ) ) . '/sp/app/schema.php';
	$whole = (string) file_get_contents( $file );
	file_put_contents( $file, $schema );

	return static fn () => file_put_contents( $file, $whole );
};
$history = $stored( \SpacePressPlugin\Site::HISTORY );
foreach ( array(
	'is cut short'                 => "<?php return array( 'version' => 5,",
	'returns nothing'              => '<?php return null;',
	'names no series'              => "<?php return array( 'version' => 5 );",
	'is of an unknown schema form' => "<?php return array( 'version' => 4, 'runtime' => '$current' );",
) as $what => $schema ) {
	$restore = $damage( 'second', $schema );
	eq( "a schema that $what refuses the switch", $switch( $builds['second'] ), array( 409, 'sp_unknown_build' ) );
	$restore();
	eq( "a schema that $what leaves the live build, its history and its files", array( $live(), $stored( \SpacePressPlugin\Site::HISTORY ), $disk( 'version.txt' ) ), array( 'first', $history, 'first' ) );
}
$switch( $builds['earlier'] );
$restore = $damage( 'first', "<?php return array( 'version' => 5," );
eq( 'a damaged schema of a later series refuses the switch too', array( $switch( $builds['first'] ), $live(), $disk( 'version.txt' ) ), array( array( 409, 'sp_unknown_build' ), 'earlier', 'earlier' ) );
$restore();

finish( 'switch_builds' );
