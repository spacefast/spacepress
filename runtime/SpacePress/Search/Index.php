<?php

declare(strict_types=1);

namespace SpacePress\Search;

use SpacePress\Extensions;
use SpacePress\FieldAccess;
use SpacePress\HttpError;
use SpacePress\Jobs\Jobs;
use SpacePress\Schema;
use SpacePress\SqlPredicate;
use SpacePress\Viewer;

use function SpacePress\db;

final class Index {

	public const TABLE = 'sp__search';
	public const JOB   = 'spacepress.search.reindex';
	public const MAX_QUERY = 200;
	public const MAX_TERMS = 8;
	public const BATCH = 200;
	private const SHAPE = 'sp_search_shape';

	private static bool $registered = false;

	public static function register(): void {
		if ( self::$registered ) {
			return;
		}
		self::$registered = true;
		\SpacePress\SystemTables::register(
			'__' . self::TABLE,
			array(
				// `kind`, `item` and `field` are bytes: a row's id is matched exactly as stored (`a` is not
				// `A`), and comparing them involves no collation to clash with the connection's.
				'CREATE TABLE IF NOT EXISTS `{prefix}' . self::TABLE . '` (`kind` VARBINARY(64) NOT NULL, `item` VARBINARY(764) NOT NULL, `field` VARBINARY(64) NOT NULL, '
				. '`body` LONGTEXT NOT NULL, PRIMARY KEY (`kind`, `item`, `field`), FULLTEXT KEY `body` (`body`)) '
				. 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci',
			)
		);
		Extensions::onWritten( self::written( ... ) );
		if ( function_exists( 'add_action' ) ) {
			add_action( 'sp_runtime_tables_installed', static fn () => delete_option( self::SHAPE ) );
			add_action( 'wp_loaded', static fn () => \SpacePress\Wp\Runtime::installs() ? self::reindexChanged() : null );
			// Users written outside SpacePress's pipeline (wp_insert_user, wp_update_user, the profile
			// form, identity's sign-up) report nothing: the member's entries follow core's user
			// hooks instead, re-read from the stored row. Inside a SpacePress write this repeats what
			// its own report does.
			add_action( 'user_register', static fn ( int $id ) => self::user( $id ), PHP_INT_MAX );
			add_action( 'profile_update', static fn ( int $id ) => self::user( $id ), PHP_INT_MAX );
			add_action( 'deleted_user', static fn ( int $id ) => self::user( $id ), PHP_INT_MAX );
		}
	}

	public static function user( int $id ): void {
		$plugin     = \SpacePress\Wp\Plugin::instance();
		$collection = $plugin?->schema->auth()['collection'] ?? null;
		if ( null === $collection || $plugin->unavailable() !== null || ! $plugin->migrated() ) {
			return;
		}
		$plugin->app();
		$schema = db()->schema();
		if ( ! $schema->hasCollection( $collection ) || ! Storage::ready() ) {
			return;
		}
		$spec   = $schema->collection( $collection );
		$fields = self::fields( $spec );
		if ( array() !== $fields ) {
			self::refresh( $collection, $spec, $id, $fields );
		}
	}

	public static function jobSpec(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return array(
			'input'   => array(
				'kind'       => array(
					'type'    => 'text',
					'notNull' => true,
				),
				'after'      => array( 'type' => 'text' ),
				'generation' => array( 'type' => 'text' ),
			),
			'handler' => array( self::class, 'rebuild' ),
			'retries' => 5,
			'agents'  => false,
		);
	}

	public static function fields( array $spec ): array {
		if ( ( $spec['taxonomy'] ?? false ) || ( $spec['commerce'] ?? '' ) === 'order' ) {
			return array();
		}
		$chosen = false;
		foreach ( $spec['columns'] as $col ) {
			if ( ( $col['searchable'] ?? null ) === true ) {
				$chosen = true;
				break;
			}
		}
		$out = array();
		foreach ( $spec['columns'] as $name => $col ) {
			$name       = (string) $name;
			$designated = $name === ( $spec['title'] ?? null ) || $name === ( $spec['content'] ?? null ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			if ( ( $col['hidden'] ?? false ) || ( $col['system'] ?? false ) && ! $designated ) {
				continue;
			}
			$searchable = $col['searchable']
				?? ( $designated || ! $chosen && in_array( $col['type'], array( 'text', 'richText' ), true ) && ! isset( $col['enum'] ) );
			if ( $searchable ) {
				$out[] = $name;
			}
		}

		return $out;
	}

	public static function readable( array $spec, ?Viewer $viewer ): array {
		return array_values( array_filter( self::fields( $spec ), static fn ( string $f ): bool => null === $viewer || ! FieldAccess::mayHide( $spec['columns'][ $f ], $viewer ) ) );
	}

	public static function written( string $op, string $collection, array $row, ?array $previous ): void {
		$schema = db()->schema();
		if ( ! $schema->hasCollection( $collection ) || ! Storage::ready() ) {
			return;
		}
		$spec   = $schema->collection( $collection );
		$fields = self::fields( $spec );
		if ( array() === $fields ) {
			return;
		}
		$id = $row[ $spec['primaryKey'] ] ?? $previous[ $spec['primaryKey'] ] ?? null;
		if ( ! is_int( $id ) && ! is_string( $id ) ) {
			return;
		}
		if ( 'delete' === $op ) {
			Storage::run( 'DELETE FROM {search} WHERE "kind" = ? AND "item" = ?', array( Storage::bytes( $collection ), Storage::bytes( (string) $id ) ) );

			return;
		}
		if ( 'update' === $op && null !== $previous && ! self::changed( $fields, $row, $previous ) ) {
			return;
		}
		self::refresh( $collection, $spec, $id, $fields );
	}

	private static function changed( array $fields, array $row, array $previous ): bool {
		foreach ( $fields as $field ) {
			if ( ! array_key_exists( $field, $row ) || ! array_key_exists( $field, $previous ) || $row[ $field ] !== $previous[ $field ] ) {
				return true;
			}
		}

		return false;
	}

	private static function refresh( string $collection, array $spec, int|string $id, array $fields ): void {
		$stored = db()->findFirst(
			$collection,
			array(
				'where'   => array( $spec['primaryKey'] => $id ),
				'columns' => array_fill_keys( array( $spec['primaryKey'], ...$fields ), true ),
			)
			+ self::every_locale( $collection )
		);
		if ( null === $stored ) {
			Storage::run( 'DELETE FROM {search} WHERE "kind" = ? AND "item" = ?', array( Storage::bytes( $collection ), Storage::bytes( (string) $id ) ) );

			return;
		}
		self::put( $collection, (string) $id, $fields, $stored );
	}

	/**
	 * The row's entries, replaced: each field with text is written in place (an upsert on the row's
	 * own key), then the entries of the fields that have none now are deleted by key.
	 *
	 * Deleting the row's whole key range first and inserting after deadlocked under concurrent
	 * creates on InnoDB: a DELETE that matches no rows takes a gap lock, and two new rows whose ids
	 * fall in the same gap then each waited on the other's INSERT. Every statement here names an
	 * exact key, so no gap is locked.
	 *
	 * @param list<string> $fields
	 */
	private static function put( string $collection, string $id, array $fields, array $row ): void {
		$kind = Storage::bytes( $collection );
		$item = Storage::bytes( $id );
		foreach ( $fields as $field ) {
			$text = self::text( $row[ $field ] ?? null );
			if ( '' === $text ) {
				Storage::run( 'DELETE FROM {search} WHERE "kind" = ? AND "item" = ? AND "field" = ?', array( $kind, $item, Storage::bytes( $field ) ) );
			} else {
				Storage::run( Storage::upsert(), array( $kind, $item, Storage::bytes( $field ), $text ) );
			}
		}
		$keep = array_map( static fn ( string $f ) => Storage::bytes( $f ), $fields );
		Storage::run( 'DELETE FROM {search} WHERE "kind" = ? AND "item" = ?' . ( array() === $keep ? '' : ' AND "field" NOT IN (' . implode( ', ', array_fill( 0, count( $keep ), '?' ) ) . ')' ), array( $kind, $item, ...$keep ) );
	}

	public static function text( mixed $value ): string {
		if ( ! is_string( $value ) || '' === $value ) {
			return '';
		}
		$text = preg_replace( '/<!--.*?-->/s', ' ', $value ) ?? $value;
		$text = preg_replace( '/<[^>]*>/', ' ', $text ) ?? $text;
		$text = html_entity_decode( strip_tags( $text ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );

		return trim( (string) preg_replace( '/\s+/u', ' ', $text ) );
	}

	public static function rebuild( array $input, array $ctx = array() ): void {
		$kind   = (string) $input['kind'];
		$schema = db()->schema();
		if ( ! $schema->hasCollection( $kind ) || ! Storage::ready() ) {
			return;
		}
		$spec       = $schema->collection( $kind );
		$pk         = $spec['primaryKey'];
		$fields     = self::fields( $spec );
		$after      = $input['after'] ?? null;
		$generation = (string) ( $input['generation'] ?? self::generation( $kind, $fields ) );
		if ( $generation !== self::generation( $kind, $fields ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return;
		}
		db()->transaction(
			static function () use ( $kind, $spec, $pk, $fields, $after, $generation ): void {
				$where = null === $after ? array() : array( 'where' => array( $pk => array( 'gt' => is_numeric( $after ) && 'integer' === $spec['columns'][ $pk ]['type'] ? (int) $after : $after ) ) );
				$ids   = array_column(
					db()->findMany(
						$kind,
						$where + array(
							'columns' => array( $pk => true ),
							'orderBy' => array( $pk => 'asc' ),
							'limit'   => self::BATCH,
						) + self::every_locale( $kind )
					),
					$pk
				);
				foreach ( $ids as $id ) {
					Storage::lock( $kind, (string) $id );
					self::refresh( $kind, $spec, $id, $fields );
				}
				if ( count( $ids ) === self::BATCH ) {
					$last = (string) $ids[ count( $ids ) - 1 ];
					Jobs::enqueue(
						self::JOB,
						array(
							'kind'       => $kind,
							'after'      => $last,
							'generation' => $generation,
						),
						array( 'key' => substr( hash( 'sha256', "$generation:$last" ), 0, 40 ) )
					);

					return;
				}
				$in = array() === $fields ? '' : ' AND "field" NOT IN (' . implode( ', ', array_fill( 0, count( $fields ), '?' ) ) . ')';
				Storage::run( 'DELETE FROM {search} WHERE "kind" = ?' . $in, array( Storage::bytes( $kind ), ...array_map( Storage::bytes( ... ), $fields ) ) );
				Storage::removeMissing( $kind, $spec );
			}
		);
	}

	private static function generation( string $kind, array $fields ): string {
		return substr( hash( 'sha256', $kind . ':' . implode( ',', $fields ) ), 0, 32 );
	}

	public static function shapeChanged(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = \SpacePress\Wp\Plugin::instance();
		if ( null === $plugin ) {
			return false;
		}
		$previous = get_option( self::SHAPE, null );

		return ( is_array( $previous ) ? $previous : array() ) !== self::shape( $plugin->schema->collections() );
	}

	private static function shape( array $collections ): array {
		$shape = array();
		foreach ( $collections as $name => $spec ) {
			$fields = self::fields( $spec );
			if ( array() !== $fields ) {
				$shape[ (string) $name ] = $fields;
			}
		}

		return $shape;
	}

	public static function reindexChanged(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = \SpacePress\Wp\Plugin::instance();
		if ( null === $plugin || $plugin->unavailable() !== null ) {
			return;
		}
		$shape    = self::shape( $plugin->schema->collections() );
		$previous = get_option( self::SHAPE, null );
		$previous = is_array( $previous ) ? $previous : array();
		if ( $previous === $shape ) {
			return;
		}
		$plugin->app();
		if ( ! Storage::ready() || ! $plugin->migrated() ) {
			return;
		}
		db()->transaction(
			static function () use ( $shape, $previous ): void {
				foreach ( $shape as $kind => $fields ) {
					if ( ( $previous[ $kind ] ?? null ) !== $fields && db()->count( $kind, null, null, self::every_locale( $kind ) ) > 0 ) {
						$generation = self::generation( $kind, $fields );
						Jobs::enqueue(
							self::JOB,
							array(
								'kind'       => $kind,
								'after'      => null,
								'generation' => $generation,
							),
							array( 'key' => $generation )
						);
					}
				}
				foreach ( array_keys( array_diff_key( $previous, $shape ) ) as $gone ) {
					Storage::run( 'DELETE FROM {search} WHERE "kind" = ?', array( Storage::bytes( (string) $gone ) ) );
				}
				update_option( self::SHAPE, $shape, false );
			}
		);
	}

	public static function predicate( string $collection, string $search, ?Viewer $viewer, ?array $only = null ): ?SqlPredicate {
		$spec   = db()->schema()->collection( $collection );
		$fields = self::readable( $spec, $viewer );
		if ( null !== $only ) {
			$fields = array_values( array_intersect( $fields, $only ) );
		}
		$terms = self::terms( $search );
		if ( array() === $fields || array() === $terms ) {
			return null;
		}
		$key   = db()->store()->source( $collection )->columns[ $spec['primaryKey'] ]->expr;
		$table = Storage::table();
		$match = Storage::match( $terms );
		$in    = implode( ', ', array_fill( 0, count( $fields ), '?' ) );
		$sql    = array();
		$params = array();
		foreach ( $match as [$condition, $values] ) {
			$sql[] = "EXISTS (SELECT 1 FROM $table s WHERE s.`kind` = ? AND " . Storage::itemIs( $key ) . " AND s.`field` IN ($in) AND $condition)";
			array_push( $params, Storage::bytes( $collection ), ...array_map( Storage::bytes( ... ), $fields ), ...$values );
		}

		return new SqlPredicate( implode( ' AND ', $sql ), $params );
	}

	public static function terms( string $search ): array {
		if ( mb_strlen( $search, 'UTF-8' ) > self::MAX_QUERY ) {
			throw HttpError::invalidQuery( 'search is at most ' . self::MAX_QUERY . ' characters', '/search' );
		}
		preg_match_all( '/[\p{L}\p{N}]+/u', mb_strtolower( $search, 'UTF-8' ), $m );

		return array_slice( array_values( array_unique( $m[0] ) ), 0, self::MAX_TERMS );
	}

	private static function every_locale( string $kind ): array {
		return \SpacePress\Locale\Module::localized( $kind ) ? array( 'locale' => '*' ) : array();
	}

	public static function kinds(): array {
		$out = array();
		foreach ( db()->schema()->collections() as $name => $spec ) {
			if ( self::fields( $spec ) !== array() && ( $spec['api']['list'] ?? true ) ) {
				$out[] = (string) $name;
			}
		}

		return $out;
	}
}
