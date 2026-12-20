<?php
declare(strict_types=1);
// Every PHP file SpacePress's own plugins ship (runtime/, embedded into the compiler) parses. `spacepress build`
// lints only the app plugin it generates: SpacePress's plugins are the same bytes for every build, so they
// are checked once here instead of in every build.
require __DIR__ . '/harness.php';
$root  = realpath( __DIR__ . '/../../runtime' );
$skip  = array( 'node_modules', 'apps', 'upstream-metadata', 'vendor', 'vendor-prefixed' );
$files = new RecursiveIteratorIterator(
	new RecursiveCallbackFilterIterator(
		new RecursiveDirectoryIterator( $root, FilesystemIterator::SKIP_DOTS ),
		static fn ( SplFileInfo $f ) => ! ( $f->isDir() && in_array( $f->getFilename(), $skip, true ) ),
	)
);
$paths = array();
foreach ( $files as $file ) {
	if ( $file->getExtension() !== 'php' ) {
		continue;
	}
	$paths[] = $file->getPathname();
}
$count = count( $paths );
$bad   = array();
// PHP 8.3+ lints many files in one invocation; a failing batch is then linted file by file to name the culprits.
$lint = static function ( array $chunk ): array {
	$out = array();
	exec( escapeshellarg( PHP_BINARY ) . ' -l ' . implode( ' ', array_map( 'escapeshellarg', $chunk ) ) . ' 2>&1', $out, $code );

	return array( $code, $out );
};
foreach ( array_chunk( $paths, PHP_VERSION_ID >= 80300 ? 200 : 1 ) as $chunk ) {
	[$code, $out] = $lint( $chunk );
	if ( 0 === $code ) {
		continue;
	}
	$before = count( $bad );
	foreach ( $chunk as $path ) {
		[$perCode, $per] = 1 === count( $chunk ) ? array( $code, $out ) : $lint( array( $path ) );
		if ( 0 !== $perCode ) {
			$bad[] = substr( $path, strlen( $root ) + 1 ) . ': ' . implode( ' ', $per );
		}
	}
	if ( count( $bad ) === $before ) {
		$bad[] = "batch php -l exited $code: " . implode( ' ', $out );
	}
}
check( "every runtime PHP file parses ($count files)", array() === $bad && $count > 100, $bad );
finish( 'runtime_lint' );
