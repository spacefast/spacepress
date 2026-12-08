<?php

declare(strict_types=1);

namespace SpacePress\Render;

final class Reads {

	private static ?array $current = null;
	private static array $also  = array();
	private static bool $hooked = false;
	private static ?string $exact = null;
	private static ?string $named = null;

	public static function recording(): bool {
		return null !== self::$current;
	}

	public static function exact( string $collection, bool $exact, callable $read ): array {
		$previous    = self::$exact;
		self::$exact = $exact ? $collection : null;
		try {
			return $read();
		} finally {
			self::$exact = $previous;
		}
	}

	public static function named( string $collection, callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$previous    = self::$named;
		self::$named = $collection;
		try {
			return $fn();
		} finally {
			self::$named = $previous;
		}
	}

	public static function global( string $name ): void {
		if ( null !== self::$current ) {
			self::$also[ 'global:' . $name ] = true;
		}
	}

	public static function option( string $name ): void {
		if ( null !== self::$current ) {
			self::$also[ 'option:' . $name ] = true;
		}
	}

	public static function listed( string $collection ): void {
		if ( null !== self::$current ) {
			self::$current[ $collection ]         ??= array(
				'ids'    => array(),
				'listed' => false,
			);
			self::$current[ $collection ]['listed'] = true;
		}
	}

	public static function replay( array $reads, array $also ): void {
		if ( null === self::$current ) {
			return;
		}
		foreach ( $reads as $collection => $source ) {
			self::$current[ $collection ] ??= array(
				'ids'    => array(),
				'listed' => false,
			);
			$entry                          = &self::$current[ $collection ];
			$entry['listed']                = $entry['listed'] || $source['listed'];
			foreach ( $source['ids'] as $id ) {
				$entry['ids'][ is_int( $id ) ? $id : ':' . $id ] = $id;
			}
			unset( $entry );
		}
		foreach ( $also as $dep ) {
			self::$also[ $dep ] = true;
		}
	}

	public static function during( callable $fn, ?array &$reads = null, ?array &$also = null ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		if ( ! self::$hooked ) {
			self::$hooked = true;
			\SpacePress\Extensions::onRead(
				static function ( array $rows, string $collection ): array {
					if ( null !== self::$current ) {
						self::$current[ $collection ] ??= array(
							'ids'    => array(),
							'listed' => false,
						);
						$entry                          = &self::$current[ $collection ];
						$entry['listed']                = $entry['listed'] || ( self::$exact !== $collection && self::$named !== $collection );
						$pk                             = \SpacePress\Db::instance()->schema()->collection( $collection )['primaryKey'] ?? 'id';
						foreach ( $rows as $row ) {
							if ( isset( $row[ $pk ] ) ) {
								$id = $row[ $pk ];
								// PHP converts numeric string keys to integers. Preserve strict ID identity.
								$entry['ids'][ is_int( $id ) ? $id : ':' . $id ] = $id;
							}
						}
					}
					return $rows;
				},
				true,
				static fn (): array => array()
			);
		}
		$previous      = array( self::$current, self::$also );
		self::$current = array();
		self::$also    = array();
		try {
			return $fn();
		} finally {
			$reads                        = self::$current;
			$also                         = array_keys( self::$also );
			[self::$current, self::$also] = $previous;
			foreach ( $reads as &$entry ) {
				$entry['ids'] = array_values( $entry['ids'] );
			}
			unset( $entry );
		}
	}
}
