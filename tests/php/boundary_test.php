<?php

declare(strict_types=1);

require __DIR__ . '/harness.php';

/** Direct process/engine calls, excluding methods with the same names (PDO::exec, etc.). */
/** @param string|list<mixed> $php PHP source, or its token_get_all() tokens */
function processCalls( string|array $php ): array {
	$tokens  = array_values(
		array_filter(
			is_string( $php ) ? token_get_all( $php ) : $php,
			static fn ( $t ) => ! is_array( $t )
			|| ! in_array( $t[0], array( T_WHITESPACE, T_COMMENT, T_DOC_COMMENT ), true )
		)
	);
	$calls   = array();
	$blocked = array( 'exec', 'shell_exec', 'system', 'passthru', 'popen', 'proc_open', 'pcntl_exec', 'dl' );
	foreach ( $tokens as $i => $token ) {
		if ( '`' === $token ) {
			$calls[] = 'backtick';
		}
		// `use function shell_exec as run;` makes `run(...)` a process call under another name.
		if ( is_array( $token ) && T_USE === $token[0] && is_array( $tokens[ $i + 1 ] ?? null ) && T_FUNCTION === $tokens[ $i + 1 ][0] ) {
			for ( $j = $i + 2; isset( $tokens[ $j ] ) && ';' !== $tokens[ $j ]; $j++ ) {
				$imported = $tokens[ $j ];
				$alias    = is_array( $tokens[ $j - 1 ] ) && T_AS === $tokens[ $j - 1 ][0];
				if ( is_array( $imported ) && ! $alias && in_array( $imported[0], array( T_STRING, T_NAME_FULLY_QUALIFIED ), true )
					&& in_array( $name = strtolower( ltrim( $imported[1], '\\' ) ), $blocked, true ) ) {
					$calls[] = 'use function ' . $name;
				}
			}
		}
		if ( ! is_array( $token ) || ! in_array( $token[0], array( T_STRING, T_NAME_FULLY_QUALIFIED ), true )
			|| ( $tokens[ $i + 1 ] ?? null ) !== '(' ) {
			continue;
		}
		$previous = $tokens[ $i - 1 ] ?? null;
		if ( is_array( $previous ) && in_array( $previous[0], array( T_OBJECT_OPERATOR, T_NULLSAFE_OBJECT_OPERATOR, T_DOUBLE_COLON, T_FUNCTION ), true ) ) {
			continue;
		}
		$name = strtolower( ltrim( $token[1], '\\' ) );
		if ( in_array( $name, $blocked, true ) ) {
			$calls[] = $name;
		}
	}

	return $calls;
}

eq(
	'process scanner ignores comments, strings, methods and declarations',
	processCalls(
		<<<'PHP'
<?php
// shell_exec('example');
$text = 'system("example")';
$db->exec('SELECT 1');
$obj?->passthru();
Thing::exec();
function passthru() {}
PHP
	),
	array()
);
eq(
	'process scanner finds global calls and command interpolation',
	processCalls(
		<<<'PHP'
<?php
\shell_exec('example');
PROC_OPEN('example', [], $pipes);
$out = `example`;
PHP
	),
	array( 'shell_exec', 'proc_open', 'backtick', 'backtick' )
);
eq(
	'process scanner finds imported and aliased process functions',
	processCalls(
		<<<'PHP'
<?php
use function shell_exec as run, \proc_open;
use function Vendor\Lib\system;
use function strlen as exec_free;
use Thing;
$fn = function () use ($x) {};
run('example');
PHP
	),
	array( 'use function shell_exec', 'use function proc_open' )
);

$root    = realpath( __DIR__ . '/../../runtime' );
// The offline WP-CLI runner and the host-configured image renderer each
// have one launch site. Keep every other process and engine call forbidden.
$runners = array( 'SpacePress/Deployment/Local.php', 'SpacePress/Render/ImageRenderer.php' );
$files   = new AppendIterator();
// The app plugin's own two PHP files are the compiler's templates.
foreach ( array( $root, dirname( $root ) . '/src/app_plugin' ) as $folder ) {
	$files->append( new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $folder, FilesystemIterator::SKIP_DOTS ) ) );
}
foreach ( $files as $file ) {
	if ( ! $file->isFile() || $file->getExtension() !== 'php' ) {
		continue;
	}
	$relative = str_replace( array( $root . '/', dirname( $root ) . '/' ), '', $file->getPathname() );
	$tokens   = token_get_all( file_get_contents( $file->getPathname() ) );
	eq( $relative . ' process boundary', processCalls( $tokens ), in_array( $relative, $runners, true ) ? array( 'proc_open' ) : array() );
	$engines = array_filter(
		$tokens,
		static fn ( $token ) => is_array( $token )
		&& in_array( $token[0], array( T_STRING, T_NAME_QUALIFIED, T_NAME_FULLY_QUALIFIED ), true )
		&& preg_match( '/^\\\\?(?:FFI|V8Js|V8\\\\Isolate|Wasmer|Wasmtime)(?:\\\\|$)/i', $token[1] )
	);
	eq( $relative . ' has no foreign engine bridge', array_values( $engines ), array() );
}
check( 'unused terminal diagnostics are absent', ! is_file( $root . '/SpacePress/vendor-prefixed/wp-php-toolkit/merge/functions.php' ) );
finish( 'boundary' );
