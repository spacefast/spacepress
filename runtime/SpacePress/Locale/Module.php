<?php

declare(strict_types=1);

namespace SpacePress\Locale;

use SpacePress\Extensions;

use function SpacePress\db;

final class Module {

	public static function register(): void {
		Extensions::beforeRead( Read::query( ... ), constraintSafe: true );
		Extensions::onRead( Read::read( ... ), constraintSafe: true, reads: static fn (): array => array() );
		Extensions::normalizeWrite( GroupSync::normalize( ... ) );
		Extensions::onWrite( GroupSync::write( ... ) );
		Extensions::onWritten( GroupSync::written( ... ) );
		if ( function_exists( 'add_action' ) ) {
			\SpacePress\Wp\Polylang::boot();
		}
	}

	public static function localized( string $collection ): bool {
		$schema = db()->schema();

		return $schema->locales() !== null && $schema->hasCollection( $collection ) && ( $schema->collection( $collection )['localized'] ?? false );
	}

	public static function polylang( string $collection ): bool {
		$store = db()->store();

		return $store instanceof \SpacePress\Wp\CompositeStore && $store->isPostBacked( $collection );
	}

	public static function synced( array $spec ): array {
		$out = array();
		foreach ( $spec['columns'] as $name => $col ) {
			$generated = isset( $col['onUpdate'] ) || isset( $col['default']['now'] ) || isset( $col['default']['fn'] ) || ( $col['autoIncrement'] ?? false );
			if ( $name !== $spec['primaryKey'] && ! ( $col['system'] ?? false ) && ! self::translated( $col )
				&& $name !== ( $spec['slug'] ?? null ) && ! $generated ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$out[] = (string) $name;
			}
		}

		return $out;
	}

	public static function translated( array $col ): bool {
		if ( $col['localized'] ?? false ) {
			return true;
		}
		foreach ( array( ...array_values( $col['fields'] ?? array() ), ...array_merge( array(), ...array_map( 'array_values', array_values( $col['layouts'] ?? array() ) ) ) ) as $sub ) {
			if ( self::translated( $sub ) ) {
				return true;
			}
		}

		return false;
	}

	public static function same( mixed $a, mixed $b ): bool {
		return \SpacePress\Js::jsonStringify( $a ) === \SpacePress\Js::jsonStringify( $b );
	}

	public static function members( array $row, string $pk ): array {
		$t = $row['translations'] ?? null;
		$t = is_object( $t ) ? (array) $t : ( is_array( $t ) ? $t : array() );

		return $t + ( null === $row['locale'] ? array() : array( $row['locale'] => $row[ $pk ] ) );
	}
}
