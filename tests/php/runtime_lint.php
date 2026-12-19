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
if ( PHP_VERSION_ID >= 80300 && $count > 0 ) {
	// PHP 8.3+ lints multiple files in one invocation; fall back to per-file checks only on failure.
	foreach ( array_chunk( $paths, 200 ) as $chunk ) {
		$out = array();
		exec( escapeshellarg( PHP_BINARY ) . ' -l ' . implode( ' ', array_map( 'escapeshellarg', $chunk ) ) . ' 2>&1', $out, $code );
		if ( 0 !== $code ) {
			$before = count( $bad );
			foreach ( $chunk as $path ) {
				$per = array();
				exec( escapeshellarg( PHP_BINARY ) . ' -l ' . escapeshellarg( $path ) . ' 2>&1', $per, $perCode );
				if ( 0 !== $perCode ) {
					$bad[] = substr( $path, strlen( $root ) + 1 ) . ': ' . implode( ' ', $per );
				}
			}
			if ( count( $bad ) === $before ) {
				$bad[] = "batch php -l exited $code: " . implode( ' ', $out );
			}
		}
	}
} else {
	foreach ( $paths as $path ) {
		$out = array();
		exec( escapeshellarg( PHP_BINARY ) . ' -l ' . escapeshellarg( $path ) . ' 2>&1', $out, $code );
		if ( 0 !== $code ) {
			$bad[] = substr( $path, strlen( $root ) + 1 ) . ': ' . implode( ' ', $out );
		}
	}
}
check( "every runtime PHP file parses ($count files)", array() === $bad && $count > 100, $bad );
finish( 'runtime_lint' );
