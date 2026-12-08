<?php

declare(strict_types=1);

namespace SpacePress\Realtime;

use SpacePress\Extensions;
use SpacePress\Js;

use function SpacePress\db;

final class Module {

	public const ACTION = 'sp_realtime_changes';
	public const MAX_IDS = 100;
	public const MAX_ID_LENGTH = 191;
	public const MAX_COLLECTIONS = 64;

	private static array $publishers = array();
	private static array $pending = array();
	private static bool $armed    = false;

	public static function register(): void {
		Extensions::onWritten( self::written( ... ) );
	}

	public static function publish( Publisher $publisher ): void {
		self::$publishers[] = $publisher;
	}

	public static function enabled(): bool {
		return array() !== self::$publishers || ( function_exists( 'has_action' ) && has_action( self::ACTION ) !== false );
	}

	public static function written( string $op, string $collection, array $row, ?array $previous ): void {
		if ( ! self::enabled() ) {
			return;
		}
		$spec = db()->schema()->collections()[ $collection ] ?? null;
		if ( null === $spec ) {
			return;
		}
		$pk                  = $spec['primaryKey'] ?? 'id';
		$id                  = $row[ $pk ] ?? $previous[ $pk ] ?? null;
		$entry               = &self::$pending[ $collection ];
		$entry             ??= array(
			'ops'      => array(),
			'ids'      => array(),
			'overflow' => false,
		);
		$entry['ops'][ $op ] = true;
		if ( is_string( $id ) && strlen( $id ) > self::MAX_ID_LENGTH ) {
			$entry['overflow'] = true;
			$entry['ids']      = array();
		}
		if ( ! $entry['overflow'] && ( is_int( $id ) || is_string( $id ) ) ) {
			$entry['ids'][ (string) $id ] = $id;
			if ( count( $entry['ids'] ) > self::MAX_IDS ) {
				$entry['overflow'] = true;
				$entry['ids']      = array();
			}
		}
		unset( $entry );
		self::arm();
	}

	private static function arm(): void {
		if ( ! self::$armed ) {
			self::$armed = true;
			$store       = db()->store();
			$connection = $store instanceof \SpacePress\Wp\CompositeStore ? $store->db : ( method_exists( $store, 'onRollback' ) ? $store : null );
			$connection?->onRollback(
				static function (): void {
					self::$pending = array();
					self::$armed   = false;
				}
			);
			Extensions::afterCommit( self::flush( ... ) );
		}
	}

	public static function changed( string $key, string $op ): void {
		foreach ( db()->schema()->collections() as $table => $spec ) {
			if ( $key === (string) $table || $key === (string) ( $spec['key'] ?? $table ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				throw new \LogicException( "'$key' is an app collection: its writes are announced by written()" );
			}
		}
		$store = db()->store();
		if ( $store instanceof \SpacePress\Wp\CompositeStore ) {
			\SpacePress\Live\Versions::touch( $store->db, $key, false );
		}
		if ( ! self::enabled() ) {
			return;
		}
		$entry               = &self::$pending[ $key ];
		$entry             ??= array(
			'ops'      => array(),
			'ids'      => array(),
			'overflow' => false,
		);
		$entry['ops'][ $op ] = true;
		$entry['overflow']   = true;
		$entry['ids']        = array();
		unset( $entry );
		self::arm();
	}

	public static function promoted( string $collection, array $pks ): void {
		$spec = db()->schema()->collections()[ $collection ] ?? null;
		if ( null === $spec ) {
			return;
		}
		$store = db()->store();
		if ( array() !== $pks && $store instanceof \SpacePress\Wp\CompositeStore ) {
			\SpacePress\Live\Versions::touch( $store->db, $collection, true );
		}
		$pk = $spec['primaryKey'] ?? 'id';
		foreach ( $pks as $id ) {
			self::written( 'update', $collection, array( $pk => $id ), null );
		}
	}

	public static function flush(): void {
		$pending       = self::$pending;
		self::$pending = array();
		self::$armed   = false;
		if ( array() === $pending ) {
			return;
		}
		$collections = db()->schema()->collections();
		$changes     = array();
		foreach ( $pending as $collection => $entry ) {
			$ops = array_keys( $entry['ops'] );
			sort( $ops );
			$key             = (string) ( $collections[ $collection ]['key'] ?? $collection );
			$changes[ $key ] = array(
				'collection' => $key,
				'ops'        => $ops,
				'ids'        => $entry['overflow'] ? null : array_values( $entry['ids'] ),
			);
		}
		ksort( $changes );
		$at = Js::iso( Js::now() );
		foreach ( array_chunk( array_values( $changes ), self::MAX_COLLECTIONS ) as $chunk ) {
			self::emit(
				array(
					'id'      => bin2hex( random_bytes( 12 ) ),
					'at'      => $at,
					'changes' => $chunk,
				)
			);
		}
	}

	private static function emit( array $notice ): void {
		if ( function_exists( 'do_action' ) ) {
			try {
				do_action( self::ACTION, $notice );
			} catch ( \Throwable $e ) {
				error_log( '[spacepress] a ' . self::ACTION . ' listener failed: ' . $e->getMessage() );
			}
		}
		foreach ( self::$publishers as $publisher ) {
			try {
				$publisher->publish( $notice );
			} catch ( \Throwable $e ) {
				error_log( '[spacepress] realtime publisher ' . $publisher::class . ' failed: ' . $e->getMessage() );
			}
		}
	}

	public static function shared( array $notice ): array {
		$by_key = array();
		foreach ( db()->schema()->collections() as $table => $spec ) {
			$by_key[ (string) ( $spec['key'] ?? $table ) ] = $spec;
		}
		foreach ( $notice['changes'] as $i => $change ) {
			$spec   = $by_key[ $change['collection'] ] ?? null;
			$public = null !== $spec && ! ( $spec['drafts'] ?? false )
				&& \SpacePress\Access::collectionRules( $spec )['read'] === array( 'role' => 'anyone' ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			if ( ! $public ) {
				$notice['changes'][ $i ]['ids'] = null;
			}
		}

		return $notice;
	}

	public static function reset(): void {
		self::$publishers = array();
		self::$pending    = array();
		self::$armed      = false;
	}
}
