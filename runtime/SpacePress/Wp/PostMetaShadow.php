<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;

/**
 * 1:1 shadow index tables (`{prefix}sp__meta_<kind>`) for post-backed `collection()` meta fields.
 *
 * Keeps `wp_postmeta` writes intact for full WordPress/SCF/Gutenberg compatibility while mirroring
 * declared custom fields into a single typed InnoDB table keyed by `post_id BIGINT UNSIGNED PRIMARY KEY`
 * (plus `_live TINYINT(1) DEFAULT 1` so SQL `UNIQUE` indexes scope cleanly to active posts).
 *
 * Existing sites migrating from `wp_postmeta` backfill small tables inline during migration and
 * schedule batched Action Scheduler (or WP-Cron fallback) jobs for large tables, falling back to
 * `wp_postmeta` reads until backfill completes.
 */
final class PostMetaShadow {

	public const BACKFILL_HOOK         = 'sp_backfill_meta_shadow';
	public const DEFAULT_BATCH_SIZE    = 200;
	public const INLINE_BACKFILL_LIMIT = 500;
	private const INACTIVE_STATUSES    = array( 'trash', 'auto-draft', 'inherit' );

	/** @var array<string, bool> `prefix:table` => exists */
	private static array $table_exists = array();

	/** @var array<string, array<string, array>> `prefix:option` => per-collection state */
	private static array $state_cache = array();

	public function __construct(
		private readonly Connection $db,
		private readonly Schema $schema,
	) {
	}

	/** Clear process-local table-existence and readiness caches (after migrations or in tests). */
	public static function forget_cache(): void {
		self::$table_exists = array();
		self::$state_cache  = array();
	}

	/** Full prefixed physical shadow table name for `$collection`, or null when it has none. */
	public function table( string $collection ): ?string {
		$name = $this->schema->meta_table( $collection );

		return null === $name ? null : $this->db->prefix() . $name;
	}

	/** True when `{prefix}sp__meta_<kind>` physically exists in the database. */
	public function has_table( string $collection ): bool {
		$table = $this->table( $collection );
		if ( null === $table ) {
			return false;
		}
		$key = $this->db->prefix() . ':' . $table;
		if ( array_key_exists( $key, self::$table_exists ) ) {
			return self::$table_exists[ $key ];
		}
		$rows                       = $this->db->run(
			'SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
			array( $table )
		);
		self::$table_exists[ $key ] = array() !== $rows;

		return self::$table_exists[ $key ];
	}

	/**
	 * True when `{prefix}sp__meta_<kind>` exists AND has completed backfill for the collection's
	 * current declared shadow columns. Reads only switch to the single shadow join when ready.
	 */
	public function is_ready( string $collection ): bool {
		if ( ! $this->has_table( $collection ) ) {
			return false;
		}
		$state = $this->state();
		$entry = $state[ $collection ] ?? null;

		return is_array( $entry )
			&& 'ready' === ( $entry['status'] ?? null )
			&& ( $entry['signature'] ?? null ) === $this->signature( $collection );
	}

	/** Deterministic fingerprint of `$collection`'s compiled shadow columns. */
	public function signature( string $collection ): string {
		$spec  = $this->schema->collection( $collection );
		$parts = array();
		foreach ( Schema::shadow_columns( $spec ) as $col => $def ) {
			$phys    = (string) ( $def['column'] ?? $col );
			$parts[] = $col . ':' . $phys . ':' . (string) ( $def['type'] ?? 'text' );
		}
		sort( $parts, SORT_STRING );

		return hash( 'sha256', $collection . "\0" . implode( ',', $parts ) );
	}

	/** Physical column name in `{prefix}sp__meta_<kind>` for logical column `$col`. */
	public static function physical_column( array $spec, string $col ): string {
		return (string) ( $spec['columns'][ $col ]['column'] ?? $col );
	}

	/** `_live` marker: 1 for active posts, null for trashed/auto-draft/inherit posts. */
	public static function live_flag( string $post_status ): ?int {
		return in_array( $post_status, self::INACTIVE_STATUSES, true ) ? null : 1;
	}

	/**
	 * Convert a raw `wp_postmeta` value into SpacePress storage form for `{prefix}sp__meta_<kind>`.
	 */
	public static function meta_to_shadow_value( array $def, mixed $raw ): int|float|string|null {
		$type = (string) ( $def['type'] ?? 'text' );
		if ( null === $raw ) {
			return null;
		}
		if ( false === $raw ) {
			return 'boolean' === $type ? 0 : null;
		}
		if ( '' === $raw ) {
			if ( in_array( $type, array( 'select', 'mediaList' ), true ) && ( $def['notNull'] ?? false ) ) {
				return '[]';
			}

			return null;
		}

		return match ( $type ) {
			'integer', 'media', 'file' => is_numeric( $raw ) ? (int) $raw : null,
			'real' => is_numeric( $raw ) ? (float) $raw : null,
			'boolean' => match ( true ) {
				is_bool( $raw ) => $raw ? 1 : 0,
				1 === $raw, '1' === $raw, 'true' === $raw => 1,
				0 === $raw, '0' === $raw, 'false' === $raw => 0,
				default => null,
			},
			'date' => is_string( $raw ) && preg_match( '/^(\d{4})(\d{2})(\d{2})$/D', $raw, $m ) === 1
				? "{$m[1]}-{$m[2]}-{$m[3]}"
				: ( is_string( $raw ) ? $raw : null ),
			'timestamp' => is_string( $raw ) && preg_match( '/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/D', $raw ) === 1
				? str_replace( ' ', 'T', $raw ) . '.000Z'
				: ( is_string( $raw ) ? $raw : null ),
			'select', 'mediaList' => WpPostStore::serializedToJson( $raw, 'mediaList' === $type ),
			'json' => is_string( $raw ) ? $raw : Js::jsonStringify( $raw ),
			default => is_scalar( $raw ) ? (string) $raw : null,
		};
	}

	/**
	 * Normalize a SpacePress storage value for `{prefix}sp__meta_<kind>`.
	 */
	public static function storage_to_shadow_value( array $def, mixed $stored ): int|float|string|null {
		if ( null === $stored ) {
			return null;
		}
		$type = (string) ( $def['type'] ?? 'text' );

		return match ( $type ) {
			'integer', 'media', 'file' => is_numeric( $stored ) ? (int) $stored : null,
			'real' => is_numeric( $stored ) ? (float) $stored : null,
			'boolean' => (int) ( (bool) $stored ),
			'select', 'mediaList' => is_string( $stored )
				? WpPostStore::serializedToJson( $stored, 'mediaList' === $type )
				: Js::jsonStringify( $stored ),
			'json', 'group', 'repeater', 'blocks' => is_string( $stored ) ? $stored : Js::jsonStringify( $stored ),
			default => (string) $stored,
		};
	}

	/** Read one declared shadow column's canonical storage value for `$post_id` from `wp_postmeta` / SCF. */
	public function read_column_from_meta( array $spec, int $post_id, string $col, array $def ): int|float|string|null {
		$meta_key = (string) $spec['wp']['metaPrefix'] . $col;
		$type     = (string) ( $def['type'] ?? 'text' );
		if ( in_array( $type, array( 'group', 'repeater', 'blocks' ), true ) ) {
			if ( ! metadata_exists( 'post', $post_id, $meta_key ) ) {
				return null;
			}
			if ( ! function_exists( 'get_field' ) ) {
				return null;
			}
			$field_key = (string) $spec['wp']['fieldKeyPrefix'] . $col;
			if ( function_exists( 'acf_get_field' ) && ! acf_get_field( $field_key ) ) {
				Scf::register( $this->schema );
			}
			++Scf::$io;
			try {
				$raw = get_field( $field_key, $post_id, false );
			} finally {
				--Scf::$io;
			}
			$decoded = Scf::fromScf( $def, $raw, $field_key );

			return Schema::store( $def, $decoded ?? ( 'group' === $type ? null : array() ) );
		}
		if ( ! metadata_exists( 'post', $post_id, $meta_key ) ) {
			return null;
		}

		return self::meta_to_shadow_value( $def, get_post_meta( $post_id, $meta_key, true ) );
	}

	// ================================================================ write-through sync

	/**
	 * Insert a new shadow row for a newly inserted post.
	 * Uses a plain `INSERT` (never `ON DUPLICATE KEY UPDATE`) so secondary `UNIQUE` key collisions
	 * always raise `1062` (`unique_violation`) instead of silently overwriting another row.
	 *
	 * @param array<string, mixed> $values Storage-form values keyed by logical column name.
	 */
	public function insert_row( string $collection, int $post_id, array $values, string $post_status = 'publish' ): void {
		$table = $this->table( $collection );
		if ( null === $table || ! $this->has_table( $collection ) ) {
			return;
		}
		$spec   = $this->schema->collection( $collection );
		$shadow = Schema::shadow_columns( $spec );
		$row    = array(
			'post_id' => $post_id,
			'_live'   => self::live_flag( $post_status ),
		);
		foreach ( $shadow as $col => $def ) {
			if ( array_key_exists( $col, $values ) ) {
				$row[ self::physical_column( $spec, $col ) ] = self::storage_to_shadow_value( $def, $values[ $col ] );
			}
		}
		try {
			$this->execute_insert( $table, $row );
		} catch ( DbError $e ) {
			throw $this->map_error( $collection, $e );
		}
	}

	/**
	 * Upsert a subset of columns (and `_live`) for an existing post in `{prefix}sp__meta_<kind>`.
	 * If the post has no shadow row yet, hydrates all shadow columns from `wp_postmeta` overlaid with
	 * `$values` before inserting so existing fields are preserved.
	 *
	 * @param array<string, mixed> $values Storage-form values keyed by logical column name.
	 */
	public function upsert_columns( string $collection, int $post_id, array $values, ?string $post_status = null ): void {
		$table = $this->table( $collection );
		if ( null === $table || ! $this->has_table( $collection ) ) {
			return;
		}
		$spec   = $this->schema->collection( $collection );
		$shadow = Schema::shadow_columns( $spec );
		$status = null !== $post_status ? $post_status : (string) get_post_status( $post_id );
		if ( '' === $status ) {
			return;
		}
		$live    = self::live_flag( $status );
		$changes = array( '_live' => $live );
		foreach ( $values as $col => $stored ) {
			$col = (string) $col;
			if ( ! isset( $shadow[ $col ] ) ) {
				continue;
			}
			$changes[ self::physical_column( $spec, $col ) ] = self::storage_to_shadow_value( $shadow[ $col ], $stored );
		}
		try {
			if ( $this->row_exists( $table, $post_id ) ) {
				$this->execute_update( $table, $post_id, $changes );

				return;
			}
			$full = $this->hydrate_row( $spec, $post_id, $live, $values );
			try {
				$this->execute_insert( $table, $full );
			} catch ( DbError $e ) {
				if ( self::is_primary_key_duplicate( $e ) ) {
					$this->execute_update( $table, $post_id, $changes );

					return;
				}
				throw $e;
			}
		} catch ( DbError $e ) {
			throw $this->map_error( $collection, $e );
		}
	}

	/** Fully synchronize one post's row from `wp_posts` + `wp_postmeta` into `{prefix}sp__meta_<kind>`. */
	public function sync_post( string $collection, int $post_id, ?bool $live_override = null ): void {
		$table = $this->table( $collection );
		if ( null === $table || ! $this->has_table( $collection ) ) {
			return;
		}
		$status = get_post_status( $post_id );
		if ( false === $status || '' === $status ) {
			$this->delete_row( $collection, $post_id );

			return;
		}
		$spec = $this->schema->collection( $collection );
		$live = null !== $live_override ? ( $live_override ? 1 : null ) : self::live_flag( (string) $status );
		$row  = $this->hydrate_row( $spec, $post_id, $live, array() );
		$sets = $row;
		unset( $sets['post_id'] );
		try {
			if ( $this->row_exists( $table, $post_id ) ) {
				$this->execute_update( $table, $post_id, $sets );

				return;
			}
			try {
				$this->execute_insert( $table, $row );
			} catch ( DbError $e ) {
				if ( self::is_primary_key_duplicate( $e ) ) {
					$this->execute_update( $table, $post_id, $sets );

					return;
				}
				throw $e;
			}
		} catch ( DbError $e ) {
			throw $this->map_error( $collection, $e );
		}
	}

	/**
	 * Synchronize a single postmeta mutation (`added_post_meta` / `updated_post_meta` / `deleted_post_meta`)
	 * if `$meta_key` belongs to a declared shadow column of `$collection`.
	 */
	public function sync_meta_key( string $collection, int $post_id, string $meta_key ): void {
		if ( ! $this->has_table( $collection ) ) {
			return;
		}
		$spec   = $this->schema->collection( $collection );
		$prefix = (string) ( $spec['wp']['metaPrefix'] ?? 'sp_' );
		if ( ! str_starts_with( $meta_key, $prefix ) ) {
			return;
		}
		$shadow  = Schema::shadow_columns( $spec );
		$rest    = substr( $meta_key, strlen( $prefix ) );
		$matched = null;
		if ( isset( $shadow[ $rest ] ) ) {
			$matched = $rest;
		} else {
			foreach ( $shadow as $col => $def ) {
				if ( in_array( $def['type'] ?? '', array( 'group', 'repeater', 'blocks' ), true ) && str_starts_with( $rest, $col . '_' ) ) {
					$matched = $col;
					break;
				}
			}
		}
		if ( null === $matched ) {
			return;
		}
		$val = $this->read_column_from_meta( $spec, $post_id, $matched, $shadow[ $matched ] );
		$this->upsert_columns( $collection, $post_id, array( $matched => $val ) );
	}

	/** Toggle `_live` on `{prefix}sp__meta_<kind>` (trash sets NULL; restore sets 1 and enforces SQL UNIQUE). */
	public function set_live( string $collection, int $post_id, bool $live ): void {
		$table = $this->table( $collection );
		if ( null === $table || ! $this->has_table( $collection ) ) {
			return;
		}
		try {
			if ( $this->row_exists( $table, $post_id ) ) {
				$this->execute_update( $table, $post_id, array( '_live' => $live ? 1 : null ) );

				return;
			}
		} catch ( DbError $e ) {
			throw $this->map_error( $collection, $e );
		}
		$this->sync_post( $collection, $post_id, $live );
	}

	/** Delete the shadow row for `$post_id` (called on permanent post delete). */
	public function delete_row( string $collection, int $post_id ): void {
		$table = $this->table( $collection );
		if ( null === $table || ! $this->has_table( $collection ) ) {
			return;
		}
		$quoted = self::quote( $table );
		$this->db->run( "DELETE FROM $quoted WHERE `post_id` = ?", array( $post_id ) );
	}

	/** Map a SQL `1062` duplicate-key error on `{prefix}sp__meta_<kind>` to `HttpError(409, 'unique_violation')`. */
	public function map_error( string $collection, \Throwable $e ): \Throwable {
		if ( ! $e instanceof DbError || 1062 !== $e->getCode() ) {
			return $e;
		}
		$key     = preg_match( "/for key '(?:[^'.]*\\.)?([^']+)'/", $e->getMessage(), $m ) === 1 ? $m[1] : null;
		$logical = null === $key ? null : $this->resolve_unique_column( $collection, $key );

		return new HttpError(
			409,
			'unique_violation',
			'A row with this ' . ( $logical ?? 'value' ) . ' already exists',
			null === $logical ? null : HttpError::seg( $logical )
		);
	}

	// ================================================================ migration & backfill

	/**
	 * Called after schema migrations apply: for every post-backed collection whose `{prefix}sp__meta_<kind>`
	 * table exists, mark empty tables ready immediately, backfill small tables (`<= $inline_limit`)
	 * synchronously, and schedule batched Action Scheduler (or WP-Cron) jobs for large tables.
	 *
	 * @return array<string, array<string, mixed>>
	 */
	public function after_migrate( int $inline_limit = self::INLINE_BACKFILL_LIMIT ): array {
		self::forget_cache();
		$results = array();
		foreach ( $this->schema->collections() as $collection => $spec ) {
			$collection = (string) $collection;
			if ( ! $this->has_table( $collection ) ) {
				continue;
			}
			$sig   = $this->signature( $collection );
			$state = $this->state();
			$entry = $state[ $collection ] ?? null;
			if ( is_array( $entry ) && 'ready' === ( $entry['status'] ?? null ) && ( $entry['signature'] ?? null ) === $sig ) {
				$results[ $collection ] = array( 'status' => 'ready' );
				continue;
			}
			$post_type = (string) $spec['wp']['postType'];
			$posts_tbl = self::quote( $this->db->wpdb()->posts );
			$count_row = $this->db->run(
				"SELECT COUNT(*) AS n FROM $posts_tbl WHERE post_type = ? AND post_status NOT IN ('auto-draft', 'inherit')",
				array( $post_type )
			);
			$total     = (int) ( $count_row[0]['n'] ?? 0 );
			if ( 0 === $total ) {
				$this->save_collection_state(
					$collection,
					array(
						'status'      => 'ready',
						'signature'   => $sig,
						'synced'      => 0,
						'completedAt' => Js::iso( Js::now() ),
					)
				);
				$results[ $collection ] = array(
					'status' => 'ready',
					'synced' => 0,
				);
				continue;
			}
			if ( $total <= $inline_limit ) {
				$results[ $collection ] = $this->backfill_all( $collection, self::DEFAULT_BATCH_SIZE );
				continue;
			}
			$this->save_collection_state(
				$collection,
				array(
					'status'    => 'pending',
					'signature' => $sig,
					'cursor'    => 0,
					'total'     => $total,
					'synced'    => 0,
					'conflicts' => array(),
				)
			);
			self::schedule_batch( $this->schema->name(), $collection, 0, self::DEFAULT_BATCH_SIZE );
			$results[ $collection ] = array(
				'status' => 'scheduled',
				'total'  => $total,
			);
		}

		return $results;
	}

	/**
	 * Backfill one cursor batch (`ID > $after_id LIMIT $batch_size`) for `$collection`.
	 * When `$schedule_next` is true and more rows remain, enqueues the next Action Scheduler / WP-Cron batch.
	 *
	 * @return array{done: bool, status: string, processed: int, lastId: int, conflicts: list<int>}
	 */
	public function run_batch(
		string $collection,
		int $after_id = 0,
		int $batch_size = self::DEFAULT_BATCH_SIZE,
		bool $schedule_next = true,
	): array {
		if ( ! $this->has_table( $collection ) ) {
			return array(
				'done'      => true,
				'status'    => 'skipped',
				'processed' => 0,
				'lastId'    => $after_id,
				'conflicts' => array(),
			);
		}
		$spec       = $this->schema->collection( $collection );
		$post_type  = (string) $spec['wp']['postType'];
		$posts_tbl  = self::quote( $this->db->wpdb()->posts );
		$batch_size = max( 1, $batch_size );
		$rows       = $this->db->run(
			"SELECT ID, post_status FROM $posts_tbl WHERE post_type = ? AND post_status NOT IN ('auto-draft', 'inherit') AND ID > ? ORDER BY ID ASC LIMIT $batch_size",
			array( $post_type, $after_id )
		);
		$ids        = array_map( static fn ( array $r ): int => (int) $r['ID'], $rows );
		if ( array() !== $ids ) {
			update_meta_cache( 'post', $ids );
		}
		$sig        = $this->signature( $collection );
		$prev_state = $this->state()[ $collection ] ?? array();
		$prev_sync  = 0 === $after_id ? 0 : (int) ( $prev_state['synced'] ?? 0 );
		$conflicts  = 0 === $after_id ? array() : array_map( 'intval', (array) ( $prev_state['conflicts'] ?? array() ) );
		$synced     = 0;
		$last_id    = $after_id;

		foreach ( $rows as $row ) {
			$pid     = (int) $row['ID'];
			$last_id = $pid;
			try {
				$this->sync_post( $collection, $pid );
				++$synced;
			} catch ( HttpError $e ) {
				if ( 'unique_violation' === $e->errorCode ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					$conflicts[] = $pid;
					error_log( sprintf( '[spacepress] meta shadow backfill conflict on %s post #%d: %s', $collection, $pid, $e->getMessage() ) );
					continue;
				}
				throw $e;
			}
		}

		$conflicts = array_values( array_unique( $conflicts ) );
		$has_more  = count( $rows ) === $batch_size;
		if ( $has_more ) {
			$this->save_collection_state(
				$collection,
				array(
					'status'    => 'pending',
					'signature' => $sig,
					'cursor'    => $last_id,
					'synced'    => $prev_sync + $synced,
					'conflicts' => $conflicts,
				)
			);
			if ( $schedule_next ) {
				self::schedule_batch( $this->schema->name(), $collection, $last_id, $batch_size );
			}

			return array(
				'done'      => false,
				'status'    => 'pending',
				'processed' => $synced,
				'lastId'    => $last_id,
				'conflicts' => $conflicts,
			);
		}

		$final_status = array() === $conflicts ? 'ready' : 'conflict';
		$this->save_collection_state(
			$collection,
			array(
				'status'      => $final_status,
				'signature'   => $sig,
				'cursor'      => $last_id,
				'synced'      => $prev_sync + $synced,
				'conflicts'   => $conflicts,
				'completedAt' => Js::iso( Js::now() ),
			)
		);

		return array(
			'done'      => true,
			'status'    => $final_status,
			'processed' => $synced,
			'lastId'    => $last_id,
			'conflicts' => $conflicts,
		);
	}

	/** Synchronously backfill all posts for `$collection` in cursor batches (for CLI and small tables). */
	public function backfill_all( string $collection, int $batch_size = self::DEFAULT_BATCH_SIZE ): array {
		$cursor    = 0;
		$total     = 0;
		$conflicts = array();
		$status    = 'ready';
		while ( true ) {
			$batch     = $this->run_batch( $collection, $cursor, $batch_size, false );
			$total    += $batch['processed'];
			$cursor    = $batch['lastId'];
			$conflicts = $batch['conflicts'];
			$status    = $batch['status'];
			if ( $batch['done'] ) {
				break;
			}
		}

		return array(
			'status'    => $status,
			'synced'    => $total,
			'conflicts' => $conflicts,
		);
	}

	/** Synchronously backfill every post-backed collection that has a shadow table (for WP-CLI). */
	public function backfill_all_collections( int $batch_size = self::DEFAULT_BATCH_SIZE ): array {
		$out = array();
		foreach ( array_keys( $this->schema->collections() ) as $collection ) {
			$collection = (string) $collection;
			if ( $this->has_table( $collection ) ) {
				$out[ $collection ] = $this->backfill_all( $collection, $batch_size );
			}
		}

		return $out;
	}

	/** Schedule one backfill batch via Action Scheduler (preferred) or stock WP-Cron fallback. */
	public static function schedule_batch( string $app, string $collection, int $after_id, int $batch_size = self::DEFAULT_BATCH_SIZE ): void {
		$group = 'spacepress-' . $app;
		$args  = array(
			'collection' => $collection,
			'after_id'   => $after_id,
			'batch_size' => $batch_size,
		);
		if ( function_exists( 'as_schedule_single_action' ) ) {
			$enqueue = static function () use ( $args, $group ): void {
				if ( function_exists( 'as_has_scheduled_action' ) && as_has_scheduled_action( self::BACKFILL_HOOK, $args, $group ) ) {
					return;
				}
				as_schedule_single_action( time(), self::BACKFILL_HOOK, $args, $group, true );
			};
			if ( did_action( 'action_scheduler_init' ) ) {
				$enqueue();
			} else {
				add_action( 'action_scheduler_init', $enqueue, 20, 0 );
			}

			return;
		}
		if ( function_exists( 'wp_schedule_single_event' ) && ! wp_next_scheduled( self::BACKFILL_HOOK, array( $collection, $after_id, $batch_size ) ) ) {
			wp_schedule_single_event( time(), self::BACKFILL_HOOK, array( $collection, $after_id, $batch_size ) );
		}
	}

	/** @return array<string, array<string, mixed>> */
	public function status(): array {
		return $this->state();
	}

	// ================================================================ internals

	/**
	 * Hydrate every declared shadow column for `$post_id` from `wp_postmeta`, overlaid with `$overrides`.
	 *
	 * @param array<string, mixed> $overrides Storage-form overrides keyed by logical column name.
	 * @return array<string, int|float|string|null> Keyed by physical column name.
	 */
	private function hydrate_row( array $spec, int $post_id, ?int $live, array $overrides ): array {
		$row = array(
			'post_id' => $post_id,
			'_live'   => $live,
		);
		foreach ( Schema::shadow_columns( $spec ) as $col => $def ) {
			$phys = self::physical_column( $spec, $col );
			if ( array_key_exists( $col, $overrides ) ) {
				$row[ $phys ] = self::storage_to_shadow_value( $def, $overrides[ $col ] );
			} else {
				$row[ $phys ] = $this->read_column_from_meta( $spec, $post_id, $col, $def );
			}
		}

		return $row;
	}

	private function row_exists( string $table, int $post_id ): bool {
		$quoted = self::quote( $table );

		return $this->db->run( "SELECT 1 FROM $quoted WHERE `post_id` = ? LIMIT 1", array( $post_id ) ) !== array();
	}

	/** @param array<string, int|float|string|null> $row */
	private function execute_insert( string $table, array $row ): void {
		$quoted = self::quote( $table );
		$cols   = implode( ', ', array_map( self::quote( ... ), array_keys( $row ) ) );
		$marks  = implode( ', ', array_fill( 0, count( $row ), '?' ) );
		$this->db->run( "INSERT INTO $quoted ($cols) VALUES ($marks)", array_values( $row ) );
	}

	/** @param array<string, int|float|string|null> $changes */
	private function execute_update( string $table, int $post_id, array $changes ): void {
		if ( array() === $changes ) {
			return;
		}
		$quoted = self::quote( $table );
		$assign = implode( ', ', array_map( static fn ( string $c ): string => self::quote( $c ) . ' = ?', array_keys( $changes ) ) );
		$this->db->run(
			"UPDATE $quoted SET $assign WHERE `post_id` = ?",
			array( ...array_values( $changes ), $post_id )
		);
	}

	private static function is_primary_key_duplicate( DbError $e ): bool {
		if ( 1062 !== $e->getCode() ) {
			return false;
		}
		if ( preg_match( "/for key '(?:[^'.]*\\.)?([^']+)'/", $e->getMessage(), $m ) !== 1 ) {
			return false;
		}

		return 'PRIMARY' === $m[1] || 'post_id' === $m[1];
	}

	private function resolve_unique_column( string $collection, string $key ): ?string {
		if ( 'PRIMARY' === $key || 'post_id' === $key ) {
			return null;
		}
		if ( str_ends_with( $key, '__live' ) ) {
			$key = substr( $key, 0, -strlen( '__live' ) );
		}
		if ( preg_match( '/^(?:.*__)?([A-Za-z0-9_]+)_unique$/', $key, $m ) === 1 ) {
			$key = $m[1];
		} elseif ( str_starts_with( $key, 'idx_' ) ) {
			$key = substr( $key, 4 );
		}
		$spec = $this->schema->collection( $collection );
		foreach ( Schema::shadow_columns( $spec ) as $col => $def ) {
			if ( $col === $key || ( $def['column'] ?? $col ) === $key ) {
				return (string) $col;
			}
		}

		return $key;
	}

	private function option_name(): string {
		return 'sp_' . $this->schema->name() . '_meta_shadow';
	}

	/** @return array<string, array<string, mixed>> */
	private function state(): array {
		$opt = $this->option_name();
		$key = $this->db->prefix() . ':' . $opt;
		if ( isset( self::$state_cache[ $key ] ) ) {
			return self::$state_cache[ $key ];
		}
		$raw                       = get_option( $opt, array() );
		self::$state_cache[ $key ] = is_array( $raw ) ? $raw : array();

		return self::$state_cache[ $key ];
	}

	/** @param array<string, mixed> $entry */
	private function save_collection_state( string $collection, array $entry ): void {
		$opt                  = $this->option_name();
		$key                  = $this->db->prefix() . ':' . $opt;
		$state                = $this->state();
		$state[ $collection ] = $entry;
		update_option( $opt, $state, false );
		self::$state_cache[ $key ] = $state;
	}

	private static function quote( string $ident ): string {
		return '`' . str_replace( '`', '``', $ident ) . '`';
	}
}
