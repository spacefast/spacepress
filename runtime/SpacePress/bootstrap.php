<?php

declare(strict_types=1);

namespace SpacePress;

$__sp_classmap = is_file( __DIR__ . '/classmap.php' ) ? require __DIR__ . '/classmap.php' : array();

spl_autoload_register(
	static function ( string $class ) use ( $__sp_classmap ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		if ( isset( $__sp_classmap[ $class ] ) ) {
			require_once $__sp_classmap[ $class ];

			return;
		}
		if ( str_starts_with( $class, 'SpacePress\\Vendor\\' ) || str_starts_with( $class, 'SpacePress_Vendor_' ) ) {
			static $vendor = null;
			$vendor      ??= require __DIR__ . '/vendor-prefixed/autoload.php';
			$vendor->loadClass( $class );

			return;
		}
		if ( str_starts_with( $class, 'SpacePress\\' ) ) {
			$file = __DIR__ . '/' . str_replace( '\\', '/', substr( $class, strlen( 'SpacePress\\' ) ) ) . '.php';
			if ( is_file( $file ) ) {
				require $file;
			}
		}
	}
);
unset( $__sp_classmap );

if ( ! function_exists( __NAMESPACE__ . '\\db' ) ) {
	/** Returns the active SpacePress database instance (autoloads Db.php on first use). */
	function db(): Db {
		return Db::instance();
	}
}

Features::register();
