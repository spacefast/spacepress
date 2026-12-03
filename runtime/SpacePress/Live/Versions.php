<?php

declare(strict_types=1);

namespace SpacePress\Live;

use SpacePress\Extensions;
use SpacePress\SystemTables;
use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\Connection;

use function SpacePress\db;

/**
 * Change counters for reactive queries (docs/decisions/2026-11-13-reactive-queries.md), in one
 * table, `sp__versions`. Each kind has up to two:
 *
 * - `all` counts every committed transaction that wrote a row of the kind;
 * - `published` (kinds with drafts) counts only those that wrote a row which is published before
 *   or after the write, so a visitor who reads published rows only never has a counter that moves
 *   for a draft.
 *
 * Every pipeline write reports through Extensions::onWritten inside its transaction: API and
 * action writes, hooks, jobs, the CLI, wp-admin and core REST saves. The counters are written as
 * that transaction's last statements, just before COMMIT. They commit or roll back with the
 * write, and a kind's counter row is locked only while the commit runs, so a slow handler never
 * makes other writers of the kind wait. Kinds are taken in name order, so transactions that wrote
 * the same kinds can't deadlock on their counters.
 *
 * The numbers never leave the server in the clear: Token seals them.
 */
final class Versions {

	public const ALL         = 'all';
	public const PUBLISHED   = 'published';
	public const CACHE_GROUP = 'sp_live_revisions';

	/** @var array<string, bool> collection => whether its `published` counter moves too */
	private static array $pending = array();
	private static bool $armed    = false;

	/** @var array<string, int> "kind\0scope" => committed revision bumped during this HTTP request */
	private static array $request_bumps = array();

	public static function register(): void {
		$text = 'COLLATE utf8mb4_bin';
		SystemTables::register(
			'__sp_versions',
			array(
				"CREATE TABLE IF NOT EXISTS `{prefix}sp__versions` (`kind` VARCHAR(191) $text NOT NULL, `scope` VARCHAR(16) $text NOT NULL, `version` BIGINT UNSIGNED NOT NULL, PRIMARY KEY (`kind`, `scope`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin",
			)
		);
		Extensions::onWritten( self::written( ... ) );
		if ( function_exists( 'add_action' ) ) {
			// Moving a post to the trash or out of it is a status change WordPress makes without
			// SpacePress's write path (the editor's save hooks skip trashed posts): count it here.
			add_action( 'transition_post_status', array( self::class, 'trashed' ), 10, 3 );
		}
	}

	/** `transition_post_status`: a post of a SpacePress kind moved into or out of the trash. */
	public static function trashed( string $new, string $old, \WP_Post $post ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.newFound -- Preserve the existing PHP parameter name.
		if ( $new === $old || ( 'trash' !== $new && 'trash' !== $old ) ) {
			return;
		}
		$collection = \SpacePress\Wp\CoreAccess::collection( $post->post_type );
		$store      = null === $collection ? null : db()->store();
		if ( null === $collection || ! $store instanceof CompositeStore ) {
			return;
		}
		self::touch( $store->db, $collection, 'publish' === $new || 'publish' === $old );
	}

	/** Extensions::onWritten: inside the write's transaction. */
	public static function written( string $op, string $collection, array $row, ?array $previous ): void {
		$db    = db();
		$spec  = $db->schema()->collections()[ $collection ] ?? null;
		$store = $db->store();
		if ( null === $spec || ! $store instanceof CompositeStore ) {
			return;
		}
		// Published before or after. A row whose status can't be told counts as published: a
		// counter may move once too often, never once too rarely. A kind without drafts has no
		// `published` counter.
		$draft = static fn ( ?array $r ): bool => null === $r || ( array_key_exists( 'status', $r ) && 'published' !== $r['status'] );
		self::touch( $store->db, $collection, ( $spec['drafts'] ?? false ) && ( ! $draft( $row ) || ! $draft( $previous ) ) );
	}

	/**
	 * Counts one change to $collection in $connection's open transaction, or at once when none is
	 * open; $published also moves the `published` counter of a kind with drafts. For writes that
	 * don't pass the write pipeline (scheduled promotion).
	 */
	public static function touch( Connection $connection, string $collection, bool $published = false ): void {
		self::$pending[ $collection ] = ( $published || ( self::$pending[ $collection ] ?? false ) );
		if ( self::$armed ) {
			return;
		}
		self::$armed = true;
		if ( ! $connection->inTransaction() ) {
			$committed = array();
			$connection->transaction(
				static function () use ( $connection, &$committed ): void {
					$committed = self::flush( $connection );
				}
			);
			self::bump_cache( $connection, $committed );

			return;
		}
		$committed = array();
		$connection->onRollback(
			static function () use ( &$committed ): void {
				self::$pending = array();
				self::$armed   = false;
				$committed     = array();
			}
		);
		$connection->beforeCommit(
			static function () use ( $connection, &$committed ): void {
				$committed = self::flush( $connection );
			}
		);
		$connection->afterCommit(
			static function () use ( $connection, &$committed ): void {
				if ( array() !== $committed ) {
					self::bump_cache( $connection, $committed );
				}
			}
		);
	}

	/**
	 * The committing transaction's last statements.
	 *
	 * @return list<array{string, string}> committed [kind, scope] pairs
	 */
	private static function flush( Connection $connection ): array {
		$pending       = self::$pending;
		self::$pending = array();
		self::$armed   = false;
		ksort( $pending, SORT_STRING );
		$table     = self::table( $connection );
		$committed = array();
		foreach ( $pending as $kind => $published ) {
			foreach ( $published ? array( self::ALL, self::PUBLISHED ) : array( self::ALL ) as $scope ) {
				$connection->run( "INSERT INTO $table (`kind`, `scope`, `version`) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE `version` = `version` + 1", array( (string) $kind, $scope ) );
				$committed[] = array( (string) $kind, $scope );
			}
		}

		return $committed;
	}

	/**
	 * Bump object-cache revisions after a transaction commits (using `wp_cache_incr` with DB
	 * synchronization on cold cache), and record the committed revisions for response piggybacking.
	 *
	 * @param list<array{string, string}> $pairs [kind, scope]
	 */
	private static function bump_cache( Connection $connection, array $pairs ): void {
		if ( array() === $pairs ) {
			return;
		}
		$has_cache = function_exists( 'wp_cache_incr' ) && function_exists( 'wp_cache_set' );
		$cold      = array();
		$bumped    = array();
		foreach ( $pairs as $i => [$kind, $scope] ) {
			$cache_key = self::cache_key( $kind, $scope );
			$next      = $has_cache ? wp_cache_incr( $cache_key, 1, self::CACHE_GROUP ) : false;
			if ( is_int( $next ) && $next > 0 ) {
				$bumped[ $i ] = $next;
			} else {
				$cold[ $i ] = array( $kind, $scope );
			}
		}
		if ( array() !== $cold ) {
			$from_db = self::read( $connection, array_values( $cold ) );
			$idx     = 0;
			foreach ( $cold as $i => [$kind, $scope] ) {
				$version      = $from_db[ $idx++ ] ?? 1;
				$bumped[ $i ] = $version;
				if ( $has_cache ) {
					$cache_key = self::cache_key( $kind, $scope );
					$added     = function_exists( 'wp_cache_add' ) && wp_cache_add( $cache_key, $version, self::CACHE_GROUP );
					if ( ! $added ) {
						$found    = false;
						$existing = function_exists( 'wp_cache_get' ) ? wp_cache_get( $cache_key, self::CACHE_GROUP, true, $found ) : false;
						if ( ! $found || ! is_numeric( $existing ) || $version > (int) $existing ) {
							wp_cache_set( $cache_key, $version, self::CACHE_GROUP );
						}
					}
				}
			}
		}
		foreach ( $pairs as $i => [$kind, $scope] ) {
			$key                         = "$kind\0$scope";
			self::$request_bumps[ $key ] = max( (int) ( self::$request_bumps[ $key ] ?? 0 ), (int) ( $bumped[ $i ] ?? 1 ) );
		}
	}

	/**
	 * Read topic revisions fast from the WordPress object cache (`wp_cache_get`), falling back to
	 * the `sp__versions` database table on misses and warming the cache.
	 *
	 * When `$bypass_local_cache` is true on hosts without a persistent external object cache, reads
	 * go straight to the DB so long-lived streams (SSE) observe writes from other PHP workers. On
	 * hosts with an external object cache, `$force = true` bypasses the drop-in's per-request PHP
	 * array cache so SSE reads fresh values from Redis/Memcached.
	 *
	 * @param list<array{string, string}> $pairs [kind, scope]
	 * @return list<int>
	 */
	public static function read_fast( Connection $connection, array $pairs, bool $bypass_local_cache = false ): array {
		if ( array() === $pairs ) {
			return array();
		}
		$ext_cache = function_exists( 'wp_using_ext_object_cache' ) && wp_using_ext_object_cache();
		$use_cache = function_exists( 'wp_cache_get' ) && ( $ext_cache || ! $bypass_local_cache );
		if ( ! $use_cache ) {
			return self::read( $connection, $pairs );
		}
		$out     = array();
		$missing = array();
		foreach ( $pairs as $i => [$kind, $scope] ) {
			$found = false;
			$val   = wp_cache_get( self::cache_key( $kind, $scope ), self::CACHE_GROUP, $bypass_local_cache, $found );
			if ( $found && is_numeric( $val ) ) {
				$out[ $i ] = (int) $val;
			} else {
				$missing[ $i ] = array( $kind, $scope );
			}
		}
		if ( array() !== $missing ) {
			$from_db = self::read( $connection, array_values( $missing ) );
			$idx     = 0;
			foreach ( $missing as $i => [$kind, $scope] ) {
				$version   = $from_db[ $idx++ ] ?? 0;
				$out[ $i ] = $version;
				if ( function_exists( 'wp_cache_add' ) ) {
					wp_cache_add( self::cache_key( $kind, $scope ), $version, self::CACHE_GROUP );
				} elseif ( function_exists( 'wp_cache_set' ) ) {
					wp_cache_set( self::cache_key( $kind, $scope ), $version, self::CACHE_GROUP );
				}
			}
		}
		ksort( $out );

		return array_values( $out );
	}

	/**
	 * Committed topic bumps observed during this PHP request (`"kind\0scope" => version`).
	 *
	 * @return array<string, int>
	 */
	public static function request_bumps(): array {
		return self::$request_bumps;
	}

	/**
	 * Merge previously captured per-request bumps back into the current ledger (for nested dispatches).
	 *
	 * @param array<string, int> $bumps
	 */
	public static function merge_request_bumps( array $bumps ): void {
		foreach ( $bumps as $key => $version ) {
			self::$request_bumps[ $key ] = max( (int) ( self::$request_bumps[ $key ] ?? 0 ), (int) $version );
		}
	}

	/** Reset the per-request committed bump ledger (used between isolated requests and tests). */
	public static function reset_request_bumps(): void {
		self::$request_bumps = array();
	}

	/** Object-cache key for one `(kind, scope)` monotonic revision counter. */
	public static function cache_key( string $kind, string $scope ): string {
		return 'rev:' . $kind . ':' . $scope;
	}

	/**
	 * The counters of $pairs as they stand now, 0 for one never written, in $pairs' order.
	 *
	 * @param list<array{string, string}> $pairs [kind, scope]
	 * @return list<int>
	 */
	public static function read( Connection $connection, array $pairs ): array {
		if ( array() === $pairs ) {
			return array();
		}
		$where  = array();
		$params = array();
		foreach ( $pairs as [$kind, $scope] ) {
			$where[]  = '(`kind` = ? AND `scope` = ?)';
			$params[] = $kind;
			$params[] = $scope;
		}
		$found = array();
		foreach ( $connection->run( 'SELECT `kind`, `scope`, `version` FROM ' . self::table( $connection ) . ' WHERE ' . implode( ' OR ', $where ), $params ) as $row ) {
			$found[ $row['kind'] . "\0" . $row['scope'] ] = (int) $row['version'];
		}

		return array_map( static fn ( array $pair ): int => $found[ $pair[0] . "\0" . $pair[1] ] ?? 0, $pairs );
	}

	private static function table( Connection $connection ): string {
		return '`' . $connection->prefix() . 'sp__versions`';
	}
}
