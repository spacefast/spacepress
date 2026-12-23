<?php

declare(strict_types=1);

require __DIR__ . '/harness.php';
require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';

$vendor_files = static fn (): array => array_values(
	array_filter(
		get_included_files(),
		static fn ( string $file ): bool => str_contains( $file, '/vendor-prefixed/' )
	)
);
eq( 'boot does not load optional dependencies', $vendor_files(), array() );
eq( 'boot defers Db.php to the autoloader', class_exists( \SpacePress\Db::class, false ), false );
eq( 'SpacePress\\db function is registered at boot', function_exists( 'SpacePress\\db' ), true );
eq( 'foreign class lookup has no effect', class_exists( 'UnrelatedPlugin\\Absent' ), false );
eq( 'foreign lookup does not initialize the bundled loader', $vendor_files(), array() );
$merge = new \SpacePress\Vendor\WordPress\Merge\MergeStrategy(
	new \SpacePress\Vendor\WordPress\Merge\Diff\LineDiffer(),
	new \SpacePress\Vendor\WordPress\Merge\Merge\LineMerger(),
);
check( 'the first vendor class initializes the bundle', $vendor_files() !== array() );
eq( 'scoped dependencies load through Composer', $merge->merge( "a\nb\n", "A\nb\n", "a\nB\n" )->get_merged_content(), "A\nB\n\n" );
// WordPress core provides these; the bundle must not carry private copies of them.
eq(
	'the bundle defines no WordPress HTML API or block parser',
	array_values(
		array_filter(
			array( 'WP_HTML_Tag_Processor', 'WP_HTML_Processor', 'WP_Block_Parser' ),
			static fn ( string $class ): bool => class_exists( 'SpacePress_Vendor_' . $class )
		)
	),
	array()
);
$s3 = new \SpacePress\Vendor\AsyncAws\S3\S3Client(
	array(
		'region'          => 'us-east-1',
		'accessKeyId'     => 'test',
		'accessKeySecret' => 'test',
	)
);
eq( 'the optional S3 client initializes through the same loader', $s3->getConfiguration()->get( 'region' ), 'us-east-1' );
eq( 'unknown scoped classes are ordinary misses', class_exists( 'SpacePress\\Vendor\\Absent' ), false );
eq( 'unknown global classes are ordinary misses', class_exists( 'SpacePress_Vendor_Absent' ), false );
eq( 'SpacePress\\Sync\\SeedRefused autoloads through the runtime autoloader', class_exists( \SpacePress\Sync\SeedRefused::class ), true );
eq( 'SpacePress\\Content\\Document autoloads through the runtime autoloader', class_exists( \SpacePress\Content\Document::class ), true );
eq( 'SpacePress\\Wp\\LiveMarkdown autoloads through the runtime autoloader', class_exists( \SpacePress\Wp\LiveMarkdown::class ), true );
eq( 'SpacePress\\Attestation autoloads through the runtime autoloader', class_exists( \SpacePress\Attestation::class ), true );
$files = $vendor_files();
class_exists( 'SpacePress\\Vendor\\AbsentAgain' );
eq( 'misses do not reload vendor function files', $vendor_files(), $files );
// On a PHP older than the minimum, a plugin whose files were replaced says so and loads nothing else:
// each is run alone in a folder, where loading any other file would fail.
foreach ( array( 'identity/spacepress-identity.php', 'wp-plugin/spacepress-runtime.php', 'spacepress-plugin/spacepress.php' ) as $plugin ) {
	$source = (string) file_get_contents( __DIR__ . '/../../runtime/' . $plugin );
	$file   = tempnam( sys_get_temp_dir(), 'sp-old-php' );
	file_put_contents( $file, strtr( $source, array( "PHP_VERSION, '8.5'" => "PHP_VERSION, '99.0'", '{{phpVersion}}' => '99.0' ) ) );
	$code = 'define( "ABSPATH", "/" ); function esc_html( $s ) { return $s; } function add_action( $hook, $fn ) { echo $hook, " "; $fn(); } require $argv[1]; echo "\nrest of the site";';
	exec( escapeshellarg( PHP_BINARY ) . ' -r ' . escapeshellarg( $code ) . ' ' . escapeshellarg( $file ) . ' 2>&1', $printed, $exit );
	unlink( $file );
	check( "$plugin only shows a notice on an older PHP", 0 === $exit && 2 === count( $printed ) && str_starts_with( $printed[0], 'admin_notices ' ) && str_contains( $printed[0], 'is not running. This site has PHP ' . PHP_VERSION ) && 'rest of the site' === $printed[1], $printed );
	$printed = array();
}
finish( 'autoload' );
