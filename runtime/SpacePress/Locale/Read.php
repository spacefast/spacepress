<?php

declare(strict_types=1);

namespace SpacePress\Locale;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Viewer;

use function SpacePress\db;

final class Read {

	public static function query( string $collection, array &$opts, ?Viewer $viewer, string $ptr ): void {
		$schema = db()->schema();
		if ( $schema->locales() === null || ! $schema->hasCollection( $collection ) ) {
			return;
		}
		$has    = array_key_exists( 'locale', $opts );
		$locale = $opts['locale'] ?? null;
		unset( $opts['locale'] );
		$localized = Module::localized( $collection );
		if ( $has && ! $localized ) {
			throw HttpError::invalidQuery( "$collection is not localized", $ptr . '/locale' );
		}
		$locales = $schema->locales();
		if ( $has && '*' !== $locale && ! ( is_string( $locale ) && in_array( $locale, $locales['all'], true ) ) ) {
			throw HttpError::invalidQuery( 'locale must be one of ' . implode( ', ', $locales['all'] ) . ' or *', $ptr . '/locale' );
		}
		$spec = $schema->collection( $collection );
		if ( is_array( $opts['with'] ?? null ) ) {
			foreach ( $opts['with'] as $name => &$nested ) {
				$rel = $spec['relations'][ $name ] ?? null;
				if ( null === $rel || ! Module::localized( $rel['collection'] ) || ( true !== $nested && ! is_array( $nested ) )
					|| ( is_array( $nested ) && array_key_exists( 'locale', $nested ) ) ) {
					continue;
				}
				if ( 'many' === $rel['kind'] && $localized ) {
					continue;
				}
				$follow = 'many' === $rel['kind'] && $has;
				$nested = ( true === $nested ? array() : $nested ) + array( 'locale' => $follow ? $locale : '*' );
			}
			unset( $nested );
		}
		if ( ! $localized ) {
			return;
		}
		$pinned = self::pinned( $opts['where'] ?? null, $spec['primaryKey'] );
		if ( ! $has ) {
			if ( null === $viewer || null !== $pinned ) {
				return;
			}
			$locale = $locales['default'];
		}
		if ( '*' === $locale ) {
			return;
		}
		$filter        = new Filter( $locale, ( $locales['fallback'] ?? true ) ? $locales['default'] : null, $pinned );
		$opts['where'] = null !== $pinned || ! isset( $opts['where'] ) ? array( 'locale' => $filter ) : array( 'AND' => array( $opts['where'], array( 'locale' => $filter ) ) );
	}

	public static function read( array $rows, string $collection, ?Viewer $viewer ): array {
		if ( array() === $rows || ! Module::localized( $collection ) ) {
			return $rows;
		}
		$order   = array_flip( db()->schema()->locales()['all'] );
		$pk      = db()->schema()->collection( $collection )['primaryKey'];
		$current = Module::polylang( $collection ) ? null : self::groups( $collection, $rows, $pk );
		foreach ( $rows as &$row ) {
			if ( ! array_key_exists( 'locale', $row ) ) {
				continue;
			}
			$members = null === $current ? Module::members( $row, $pk ) : ( $current[ Js::str( $row[ $pk ] ) ] ?? array( $row['locale'] => $row[ $pk ] ) );
			uksort( $members, static fn ( $a, $b ) => ( $order[ $a ] ?? PHP_INT_MAX ) <=> ( $order[ $b ] ?? PHP_INT_MAX ) );
			$row['translations'] = $members;
			if ( null !== $viewer ) {
				unset( $row['translationGroup'] );
			}
		}
		unset( $row );

		return $rows;
	}

	private static function groups( string $collection, array $rows, string $pk ): array {
		$ids = array_values( array_unique( array_column( $rows, $pk ) ) );
		if ( array() === $ids ) {
			return array();
		}
		$select   = static fn ( array $where ) => db()->store()->select( $collection, \SpacePress\Sql::select( db()->schema(), db()->store(), $collection, array( 'where' => $where ) ) );
		$pk_col   = db()->schema()->collection( $collection )['columns'][ $pk ];
		$key      = static fn ( mixed $v ) => \SpacePress\Schema::decode( $pk_col, $v );
		$group_of = array();
		foreach ( $select( array( $pk => array( 'in' => $ids ) ) ) as $raw ) {
			$group_of[ Js::str( $key( $raw[ $pk ] ) ) ] = $raw['translationGroup'];
		}
		$by_group = array();
		$groups   = array_values( array_unique( array_filter( $group_of, static fn ( $g ) => null !== $g ) ) );
		foreach ( array() === $groups ? array() : $select( array( 'translationGroup' => array( 'in' => $groups ) ) ) as $raw ) {
			$by_group[ (string) $raw['translationGroup'] ][ (string) $raw['locale'] ] = $key( $raw[ $pk ] );
		}
		$out = array();
		foreach ( $group_of as $id => $group ) {
			if ( null !== $group && isset( $by_group[ $group ] ) ) {
				$out[ $id ] = $by_group[ $group ];
			}
		}

		return $out;
	}

	private static function pinned( mixed $where, string $pk ): int|string|null {
		if ( ! is_array( $where ) || array_keys( $where ) !== array( $pk ) ) {
			return null;
		}
		$v = $where[ $pk ];

		return is_int( $v ) || is_string( $v ) ? $v : null;
	}
}
