<?php

declare(strict_types=1);

namespace SpacePress\Search;

use SpacePress\App;
use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Viewer;

use function SpacePress\db;

final class Module {

	public const LIMIT = 10;

	private static bool $registered = false;

	public static function register(): void {
		if ( self::$registered ) {
			return;
		}
		self::$registered = true;
		Index::register();
		Extensions::route( 'search', self::route( ... ) );
	}

	public static function guard( string $collection, string $search, ?Viewer $viewer, ?array $only = null ): array {
		$predicate = Index::predicate( $collection, $search, $viewer, $only );

		return array( $predicate ?? new \SpacePress\SqlPredicate( '1 = 0' ) );
	}

	public static function route( string $method, array $segments, array $query, string $body, Viewer $viewer ): array {
		if ( count( $segments ) !== 1 ) {
			throw HttpError::notFound( 'No such search route' );
		}
		App::allow( $method, array( 'GET', 'HEAD' ) );
		$q = $query['q'] ?? null;
		if ( ! is_string( $q ) || Index::terms( $q ) === array() ) {
			throw HttpError::invalidQuery( 'q must hold at least one word', '/q' );
		}
		$limit = self::LIMIT;
		if ( isset( $query['limit'] ) ) {
			if ( ! is_string( $query['limit'] ) || ! preg_match( '/^\d{1,3}$/D', $query['limit'] ) || (int) $query['limit'] < 1 ) {
				throw HttpError::invalidQuery( 'limit must be a positive integer', '/limit' );
			}
			$limit = min( (int) $query['limit'], 50 );
		}
		$kinds = Index::kinds();
		if ( isset( $query['kinds'] ) ) {
			if ( ! is_string( $query['kinds'] ) ) {
				throw HttpError::invalidQuery( 'kinds is a comma-separated list', '/kinds' );
			}
			$asked = array_values( array_filter( array_map( 'trim', explode( ',', $query['kinds'] ) ), static fn ( string $k ): bool => '' !== $k ) );
			$kinds = array_values( array_intersect( $kinds, $asked ) );
		}
		$results = array();
		foreach ( $kinds as $kind ) {
			try {
				$rows = db()->findMany(
					$kind,
					array(
						'search' => $q,
						'limit'  => $limit,
					) + self::every_locale( $kind ),
					$viewer
				);
			} catch ( HttpError $e ) {
				if ( in_array( $e->status, array( 401, 403 ), true ) ) {
					continue;
				}
				throw $e;
			}
			if ( array() !== $rows ) {
				$results[] = array(
					'kind' => $kind,
					'rows' => array_map( static fn ( array $row ) => \SpacePress\Wp\PostMeta::values( $kind, $row, array_map( 'strval', array_keys( $row ) ) ), $rows ),
				);
			}
		}

		return array(
			200,
			array(
				'q'       => $q,
				'results' => $results,
			),
		);
	}

	private static function every_locale( string $kind ): array {
		return \SpacePress\Locale\Module::localized( $kind ) ? array( 'locale' => '*' ) : array();
	}
}
