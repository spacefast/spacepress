<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

/*
 * Making another build live again, over HTTP on a deployed site: what POST /live answers, the build
 * that is live, a page, and a root public file the web server reads without PHP. Two builds share this
 * checkout's runtime; a third carries a copy of it that is the series before, as an earlier release's
 * build does: it cannot read the schema of a build made after it. Files in the site directory
 * (`$during`) make something happen inside a switch.
 */

$repo   = dirname( __DIR__, 2 );
$copies = sys_get_temp_dir() . '/spacepress-switch-' . bin2hex( random_bytes( 4 ) );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $copies ) ) );
$plugin = "$copies/spacepress";
$root   = "$copies/store";
wpCopy( "$repo/runtime/spacepress-plugin", $plugin );
copy( "$repo/tests/fixtures/platform.json", "$plugin/requirements.json" );

$during  = <<<'PHP'
if ( str_contains( $_SERVER['REQUEST_URI'] ?? '', '/spacepress-deploy/v1/live' ) ) {
	$during = static fn ( string $what ): ?string => is_file( dirname( WP_CONTENT_DIR ) . "/during-$what" ) ? file_get_contents( dirname( WP_CONTENT_DIR ) . "/during-$what" ) : null;
	// The live option keeps its value: Site::makeLive() fails.
	add_filter( 'pre_update_option_sp_live_build', static fn ( $value, $old ) => null === $during( 'live' ) ? $value : $old, 10, 2 );
	// The nth write of the root links' record throws.
	add_filter( 'pre_update_option_sp_public_symlinks', static function ( $value ) use ( $during ) {
		static $writes = 0;
		if ( (string) ++$writes === $during( 'record' ) ) {
			throw new RuntimeException( 'record refused' );
		}
		return $value;
	} );
	// A visitor asks for a page once the old links are gone, before the switch.
	add_action( 'updated_option', static function ( $option ) use ( $during ): void {
		static $asked = false;
		if ( 'sp_public_symlinks' === $option && ! $asked && null !== $during( 'visit' ) ) {
			$asked = true;
			file_put_contents( dirname( WP_CONTENT_DIR ) . '/visited', (string) file_get_contents( home_url( '/' ) ) );
		}
	} );
	if ( null !== $during( 'purge' ) ) {
		add_action( 'sp_purge_urls', static fn () => null );
		add_filter( 'home_url', static function ( $url ) {
			static $thrown = false;
			if ( ! $thrown && did_action( 'update_option_sp_live_build' ) > 0 ) {
				$thrown = true;
				file_put_contents( dirname( WP_CONTENT_DIR ) . '/purge-threw', '1' );
				throw new RuntimeException( 'purge refused' );
			}
			return $url;
		} );
	}
}
PHP;
$wp      = wpSite(
	'switch-builds',
	array(
		'schema'    => array( 'collections' => array() ),
		'muPlugins' => array( 'deployed' => "<?php\ndefine( 'SP_STORE_DIR', " . var_export( $root, true ) . " );\nrequire " . var_export( "$plugin/spacepress.php", true ) . ";\n" . $during ),
	)
);
$current = \SpacePress\Schema::SERIES;
$before  = '1.0';
check( 'the earlier series is another one this runtime reads', $before !== $current && in_array( $before, \SpacePress\Schema::COMPATIBLE_SERIES, true ) );
$files = $wp->dir . '/public-root';

/** A runtime tree of $series in the store, laid out as src/emit.rs writes it: its revision. */
$runtime = static function ( string $series ) use ( $repo, $root, $current ): string {
	$dir = "$root/runtime/staged";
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
	$id = \SpacePressPlugin\Trees::digest( $dir );
	rename( $dir, "$root/runtime/$id" );

	return $id;
};

/** An initialized build of $series whose page and /version.txt say $label, with /$label.txt beside them. */
$build = static function ( string $label, string $series, string $runtime ) use ( $root ): string {
	$app   = "$root/app/staged/plugins/spacepress-app-twin";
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
	file_put_contents( "$root/app/staged/manifest.json", json_encode( array( 'format' => 'spacepress.hosted.v1', 'requires' => array() ) ) );
	$id = \SpacePressPlugin\Trees::digest( "$root/app/staged" );
	rename( "$root/app/staged", "$root/app/$id" );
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
$wp->startServer( 3 ); // one serves the visitor of a switch another is making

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

/** What a refused switch must leave as it was. */
$state = static fn (): array => array(
	'live'    => $live(),
	'history' => $stored( \SpacePressPlugin\Site::HISTORY ),
	'files'   => array_map( $disk, array( 'version.txt', 'first.txt', 'second.txt', 'earlier.txt', 'nested/index.html' ) ),
	'page'    => $get( '/' ),
);
/** The site with the $from build live, linked and visited. */
$from  = static function ( string $label ) use ( $switch, $builds, $live, $state ): array {
	$label === $live() || $switch( $builds[ $label ] );
	$state();

	return $state();
};
$during = static fn ( string $what, string $how = '' ) => file_put_contents( "$wp->dir/during-$what", $how );
$over   = static function () use ( $wp ): void {
	array_map( 'unlink', glob( "$wp->dir/during-*" ) );
};
/** $build cannot be made live, and nothing on the site changes. */
$refuses = static function ( string $what, string $label ) use ( $switch, $builds, $state ): void {
	$before = $state();
	$answer = $switch( $builds[ $label ] );
	eq( "$what refuses the switch", $answer, array( 409, 'sp_unknown_build' ) );
	eq( "$what leaves the live build, its history, files and page", $state(), $before );
};

// A target with a changed or missing file: found by its tree's digest, whichever version reads it.
foreach ( array(
	'of the same series'  => array( 'first', 'second' ),
	'of a later series'   => array( 'earlier', 'second' ),
	'of an earlier series' => array( 'second', 'earlier' ),
) as $which => [$running, $target] ) {
	$from( $running );
	$tree   = \SpacePressPlugin\Site::manifest( $builds[ $target ] );
	$schema = \SpacePressPlugin\Site::appPlugin( $root, $tree ) . '/sp/app/schema.php';
	$whole  = (string) file_get_contents( $schema );
	foreach ( array(
		'another schema form' => str_replace( "'version' => 5", "'version' => 4", $whole ),
		'an unknown series'   => (string) preg_replace( "/'runtime' => '[^']+'/", "'runtime' => '7.7'", $whole ),
		'a schema cut short'  => substr( $whole, 0, 60 ),
	) as $what => $changed ) {
		check( "$what is a change", $changed !== $whole );
		file_put_contents( $schema, $changed );
		$refuses( "a build $which with $what", $target );
	}
	unlink( $schema );
	$refuses( "a build $which without its schema", $target );
	file_put_contents( $schema, $whole );
	$code = "$root/runtime/{$tree['runtime']}/spacepress-runtime/sp/Html.php";
	$kept = (string) file_get_contents( $code );
	file_put_contents( $code, '<?php' );
	if ( $tree['runtime'] !== \SpacePressPlugin\Site::manifest( $builds[ $running ] )['runtime'] ) {
		$refuses( "a build $which with a damaged runtime", $target );
	}
	file_put_contents( $code, $kept );
}

// A link that can't be removed: the ones removed before it are put back.
foreach ( array( 'second', 'first' ) as $target ) {
	$from( 'earlier' );
	chmod( "$files/nested", 0555 );
	$refuses( "a root file that can't be removed, for $target,", $target );
	chmod( "$files/nested", 0755 );
}
chmod( $files, 0555 );
$refuses( 'a read-only document root', 'first' );
chmod( $files, 0755 );

// A record that can't be written, and a switch that can't be: the same. The live build's next request
// checks its links again, so one that wasn't put back is linked then.
$during( 'record', '1' );
$refuses( "a record of the links that can't be written", 'first' );
$over();
$during( 'live' );
$refuses( "a live build that can't be written", 'first' );
$switch( $builds['first'] );
unlink( "$files/version.txt" );
$get( '/' );
eq( 'the running build links its files again on the next request', $disk( 'version.txt' ), 'earlier' );
$over();

// A page asked for between the removal of the old links and the switch links nothing of the old build.
foreach ( array( 'first', 'second' ) as $target ) {
	$from( 'earlier' );
	$during( 'visit' );
	eq( "a switch to $target with a visitor in it succeeds", $switch( $builds[ $target ] ), array( 200, $target ) );
	$over();
	check( 'the visitor got the old page', str_contains( (string) @file_get_contents( "$wp->dir/visited" ), 'page earlier' ) );
	@unlink( "$wp->dir/visited" );
	eq( 'no file of the old build is left in the root', array( $disk( 'version.txt' ), $disk( 'earlier.txt' ), $disk( 'nested/index.html' ) ), array( null, null, null ) );
	eq( 'and the first root file asked for is the new build\'s', $get( '/version.txt' ), array( 200, $target ) );
}

// The same when nobody asked for a page since the switch before: the record is still the build before's.
foreach ( array( 'second', 'earlier' ) as $target ) {
	$from( 'earlier' );
	$switch( $builds['first'] );
	$during( 'visit' );
	eq( "a second switch, to $target, with the first visitor in it succeeds", $switch( $builds[ $target ] ), array( 200, $target ) );
	$over();
	check( 'that visitor got the page of the build between', str_contains( (string) @file_get_contents( "$wp->dir/visited" ), 'page first' ) );
	@unlink( "$wp->dir/visited" );
	check( 'no file of the build between is left in the root', null === $disk( 'first.txt' ) && 'first' !== $disk( 'version.txt' ), $disk( 'version.txt' ) );
	eq( 'the root file is the new build\'s', $get( '/version.txt' ), array( 200, $target ) );
}

// Once the build is live nothing is an error: the links are made on the next request instead.
$from( 'first' );
$during( 'record', '2' );
eq( 'links that fail after the switch leave it made', array( $switch( $builds['second'] ), $live() ), array( array( 200, 'second' ), 'second' ) );
$over();
eq( 'the next request has them', array( $get( '/' ), $disk( 'version.txt' ), $disk( 'first.txt' ) ), array( array( 200, 'page second' ), 'second', null ) );
$during( 'purge' );
eq( 'a purge that fails after the switch leaves it made', array( $switch( $builds['first'] ), $live(), $disk( 'version.txt' ) ), array( array( 200, 'first' ), 'first', 'first' ) );
check( 'the purge did fail', is_file( "$wp->dir/purge-threw" ) );
$over();

// A live build that no longer mounts can be switched away from, and its root files go with it.
$from( 'earlier' );
$broken = "$root/runtime/" . \SpacePressPlugin\Site::manifest( $builds['earlier'] )['runtime'] . '/spacepress-loader.php';
$whole  = (string) file_get_contents( $broken );
file_put_contents( $broken, "<?php throw new RuntimeException( 'broken' );" );
eq( 'a build that does not mount can be left', array( $switch( $builds['first'] ), $live() ), array( array( 200, 'first' ), 'first' ) );
eq( 'without its root files', array( $disk( 'version.txt' ), $disk( 'earlier.txt' ) ), array( null, null ) );
eq( 'and the next request has the new ones', array( $get( '/version.txt' ), $disk( 'version.txt' ) ), array( array( 200, 'first' ), 'first' ) );
file_put_contents( $broken, $whole );

// Selecting the live build again keeps its files.
eq( 'the live build can be selected again', array( $switch( $builds['first'] ), $disk( 'version.txt' ) ), array( array( 200, 'first' ), 'first' ) );

// A link the owner put where one of ours was, and one beside it: both stay, and neither is recorded.
file_put_contents( "$wp->dir/owner.txt", 'the owner\'s' );
foreach ( array( 'first', 'second' ) as $target ) {
	$from( 'earlier' );
	foreach ( array( 'earlier.txt', 'version.txt', 'own.txt' ) as $name ) {
		@unlink( "$files/$name" );
		symlink( "$wp->dir/owner.txt", "$files/$name" );
	}
	eq( "a switch to $target beside the owner's links succeeds", $switch( $builds[ $target ] ), array( 200, $target ) );
	$get( '/' );
	eq( "the owner's links stay", array( $disk( 'earlier.txt' ), $disk( 'version.txt' ), $disk( 'own.txt' ), $disk( "$target.txt" ) ), array( 'the owner\'s', 'the owner\'s', 'the owner\'s', $target ) );
	eq( 'and are not recorded', array_values( array_intersect( array( 'earlier.txt', 'version.txt', 'own.txt' ), $stored( 'sp_public_symlinks' )['links'] ) ), array() );
	array_map( static fn ( string $name ) => unlink( "$files/$name" ), array( 'earlier.txt', 'version.txt', 'own.txt' ) );
}

finish( 'switch_builds' );
