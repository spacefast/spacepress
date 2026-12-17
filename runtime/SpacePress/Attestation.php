<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * Revision-anchored editorial attestations (`f.attestation({ by?, tracks })`).
 *
 * Stored shape (JSON): `{ by: int|null, at: string, digest: string, revision: int|null }`.
 * Read shape: `{ by: int|array|null, at: string, revision: int|null, current: bool }`.
 *
 * `digest` is a canonical SHA-256 of the tracked columns (plus normalized WordPress `footnotes`
 * post meta when a post-backed collection tracks its `content` column). On every read, `current`
 * is computed dynamically as `hash_equals($stored['digest'], $live_digest)` and `digest` is
 * omitted from the returned row so tracked edits automatically flip `current` to `false` without
 * losing the attestation history (`by`, `at`, `revision`).
 */
final class Attestation {

	/** Optional revision post ID override when hydrating historical revisions. */
	private static ?int $footnotes_post_id = null;

	public static function register(): void {
		Extensions::onRead( self::hydrate( ... ), constraintSafe: true, reads: static fn (): array => array() );
	}

	/**
	 * Run `$fn` while reading WordPress `footnotes` post meta from `$post_id` (e.g. a revision
	 * post ID when hydrating a historical revision snapshot).
	 */
	public static function withFootnotesPostId( int $post_id, callable $fn ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match SpacePress camelCase public API and helper convention.
		$previous                = self::$footnotes_post_id;
		self::$footnotes_post_id = $post_id;
		try {
			return $fn();
		} finally {
			self::$footnotes_post_id = $previous;
		}
	}

	/**
	 * Strip internal stored-only fields (`digest`, `revision`) from an already-persisted
	 * attestation row value before re-running input validation/reference checks (e.g. in
	 * `EditorSave`). External inputs must NEVER be passed through this helper.
	 */
	public static function stripStored( mixed $value ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		if ( ! is_array( $value ) || ( array() !== $value && array_is_list( $value ) ) ) {
			return $value;
		}
		unset( $value['digest'], $value['revision'] );

		return $value;
	}

	/**
	 * Columns read by {@see hydrate()} so `columns` projections still fetch every tracked column
	 * needed to compute `current`.
	 *
	 * @return list<string>
	 */
	public static function read_columns( string $collection, ?Viewer $viewer ): array {
		unset( $viewer );
		$schema = db()->schema();
		if ( ! $schema->hasCollection( $collection ) ) {
			return array();
		}
		$spec  = $schema->collection( $collection );
		$extra = array();
		foreach ( $spec['columns'] ?? array() as $def ) {
			if ( 'attestation' !== ( $def['type'] ?? null ) ) {
				continue;
			}
			foreach ( $def['attestation']['tracks'] ?? array() as $tracked ) {
				$extra[] = (string) $tracked;
			}
		}

		return array_values( array_unique( $extra ) );
	}

	/** True when `$spec` declares at least one attestation column. */
	public static function has_columns( array $spec ): bool {
		foreach ( $spec['columns'] ?? array() as $def ) {
			if ( 'attestation' === ( $def['type'] ?? null ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Canonical SHA-256 hex digest of `$row`'s tracked column values (and normalized WordPress
	 * `footnotes` post meta when `$spec` is post-backed and tracks its `content` column).
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @param list<string>         $tracks
	 */
	public static function digest( array $spec, array $row, array $tracks ): string {
		$payload = array();
		foreach ( $tracks as $col ) {
			$col             = (string) $col;
			$payload[ $col ] = self::canon( $row[ $col ] ?? null );
		}
		if ( self::tracks_post_footnotes( $spec, $tracks ) ) {
			$pk        = (string) ( $spec['primaryKey'] ?? 'id' );
			$post_id   = self::$footnotes_post_id ?? ( isset( $row[ $pk ] ) && is_numeric( $row[ $pk ] ) ? (int) $row[ $pk ] : 0 );
			$footnotes = array();
			if ( $post_id > 0 && function_exists( 'get_post_meta' ) ) {
				$raw       = get_post_meta( $post_id, 'footnotes', true );
				$footnotes = Sync\Markdown::decodeFootnotes( is_string( $raw ) ? $raw : '' );
			}
			$payload['_footnotes'] = self::canon( $footnotes );
		}
		ksort( $payload, SORT_STRING );

		return hash( 'sha256', (string) Js::jsonStringify( $payload ) );
	}

	/**
	 * Produce the stored attestation object for a write to an attestation column.
	 *
	 * @param array<string, mixed>  $spec
	 * @param array<string, mixed>  $col
	 * @param array<string, mixed>  $input Normalized input (`{ by?, at? }`).
	 * @param array<string, mixed>  $row   Full post-update decoded row.
	 * @param ?array<string, mixed> $actor Current acting user.
	 * @return array{by: ?int, at: string, digest: string, revision: ?int}
	 */
	public static function stamp( array $spec, array $col, array $input, array $row, ?array $actor, ?int $revision = null ): array {
		$by_target = $col['attestation']['by'] ?? null;
		if ( array_key_exists( 'by', $input ) ) {
			$by = null === $input['by'] ? null : (int) $input['by'];
		} elseif ( null === $by_target && isset( $actor['id'] ) && is_numeric( $actor['id'] ) ) {
			$by = (int) $actor['id'];
		} else {
			$by = null;
		}
		$at     = is_string( $input['at'] ?? null ) && '' !== $input['at'] ? $input['at'] : Js::iso( Js::now() );
		$tracks = is_array( $col['attestation']['tracks'] ?? null ) ? $col['attestation']['tracks'] : array();

		return array(
			'by'       => $by,
			'at'       => $at,
			'digest'   => self::digest( $spec, $row, $tracks ),
			'revision' => $revision,
		);
	}

	/**
	 * `Extensions::onRead`: compute `current` dynamically and omit internal `digest` on every
	 * attestation column of `$rows`.
	 *
	 * @param list<array<string, mixed>> $rows
	 * @return list<array<string, mixed>>
	 */
	public static function hydrate( array $rows, string $collection, ?Viewer $viewer ): array {
		unset( $viewer );
		if ( array() === $rows ) {
			return $rows;
		}
		$schema = db()->schema();
		if ( ! $schema->hasCollection( $collection ) ) {
			return $rows;
		}
		$spec = $schema->collection( $collection );
		if ( ! self::has_columns( $spec ) ) {
			return $rows;
		}
		self::prime_footnotes_cache( $spec, $rows );
		foreach ( $rows as &$row ) {
			$row = self::hydrateRow( $spec, $row );
		}
		unset( $row );

		return $rows;
	}

	/**
	 * Hydrate every attestation column in a single decoded row (idempotent).
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>
	 */
	public static function hydrateRow( array $spec, array $row ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		foreach ( $spec['columns'] ?? array() as $name => $def ) {
			$name = (string) $name;
			if ( 'attestation' !== ( $def['type'] ?? null ) || ! array_key_exists( $name, $row ) || ! is_array( $row[ $name ] ) ) {
				continue;
			}
			$val = $row[ $name ];
			if ( array_key_exists( 'current', $val ) && ! array_key_exists( 'digest', $val ) ) {
				continue;
			}
			$stored_digest = is_string( $val['digest'] ?? null ) ? $val['digest'] : '';
			$tracks        = is_array( $def['attestation']['tracks'] ?? null ) ? $def['attestation']['tracks'] : array();
			$live_digest   = '' === $stored_digest ? '' : self::digest( $spec, $row, $tracks );
			$current       = '' !== $stored_digest && hash_equals( $stored_digest, $live_digest );
			$revision      = $val['revision'] ?? null;
			$row[ $name ]  = array(
				'by'       => $val['by'] ?? null,
				'at'       => (string) ( $val['at'] ?? '' ),
				'revision' => is_int( $revision ) ? $revision : ( is_numeric( $revision ) ? (int) $revision : null ),
				'current'  => $current,
			);
		}

		return $row;
	}

	/**
	 * WordPress 7.2 Ability `<app>/<kind>-attest`: verify write access on the attestation field
	 * and stamp the attestation on the current revision.
	 *
	 * @param array<string, mixed> $input
	 * @return array<string, mixed>
	 */
	public static function ability( string $collection, array $input, Viewer $viewer ): array {
		$plugin = Wp\Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$spec   = $plugin->schema->hasCollection( $collection ) ? $plugin->schema->collection( $collection ) : null;
		if ( null === $spec || ! self::has_columns( $spec ) || ! ( $spec['api']['update'] ?? true ) ) {
			throw HttpError::notFound( "$collection has no attestation fields" );
		}
		[$input, $rev, $takeover] = Wp\Rev::split( $input );
		$allowed_keys             = array( 'id', 'field', 'by', 'at' );
		foreach ( array_keys( $input ) as $key ) {
			if ( ! in_array( (string) $key, $allowed_keys, true ) ) {
				throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( (string) $key ) );
			}
		}
		$id = $input['id'] ?? null;
		if ( ! is_int( $id ) && ! ( is_string( $id ) && '' !== $id ) ) {
			throw HttpError::invalidInput( 'id is required', '/id' );
		}
		$field = $input['field'] ?? null;
		if ( ! is_string( $field ) || '' === $field ) {
			throw HttpError::invalidInput( 'field is required', '/field' );
		}
		$col = $spec['columns'][ $field ] ?? null;
		if ( null === $col || 'attestation' !== ( $col['type'] ?? null ) || ( $col['hidden'] ?? false ) ) {
			throw HttpError::invalidInput( "'$field' is not an attestation field on $collection", '/field' );
		}
		// Fail closed for anonymous callers and contributors.
		if ( null === $viewer->user ) {
			throw Access::deny( null, "attest $collection" );
		}
		if ( Access::contributes( $spec['access']['update'] ?? array(), $viewer ) ) {
			throw Access::deny( $viewer->user, "attest $collection" );
		}
		$attest_input = array();
		if ( array_key_exists( 'by', $input ) ) {
			$attest_input['by'] = $input['by'];
		}
		if ( array_key_exists( 'at', $input ) && null !== $input['at'] ) {
			$attest_input['at'] = $input['at'];
		}

		$db    = $plugin->db();
		$pk    = (string) $spec['primaryKey'];
		$patch = array( $field => $attest_input );

		$row = $db->transaction(
			static function () use ( $db, $spec, $collection, $pk, $id, $patch, $rev, $takeover, $viewer ): array {
				if ( Wp\Rev::enabled( $spec ) ) {
					Wp\Rev::require( $collection, $id, $rev, $takeover, $viewer, staged: false, data: $patch );
				}
				$previous = $db->actor();
				$db->setActor( $viewer->user );
				try {
					$updated = $db->update( $collection, $patch, array( $pk => $id ), true, $viewer )[0]
						?? throw HttpError::notFound( "No $collection row with $pk $id" );
				} finally {
					$db->setActor( $previous );
				}

				return $updated;
			}
		);

		$row = Wp\Rev::attach( $collection, $row );
		if ( is_array( $row ) && ( $spec['editor'] ?? false ) ) {
			return Wp\PostMeta::values( $collection, $row, array_map( 'strval', array_keys( $row ) ) );
		}

		return is_array( $row ) ? $row : array();
	}

	/**
	 * True when `$spec` is post-backed with a `content` column included in `$tracks`.
	 *
	 * @param array<string, mixed> $spec
	 * @param list<string>         $tracks
	 */
	private static function tracks_post_footnotes( array $spec, array $tracks ): bool {
		$content = $spec['content'] ?? null;

		return ( $spec['editor'] ?? false )
			&& ( $spec['wp'] ?? null ) !== null
			&& is_string( $content )
			&& in_array( $content, $tracks, true );
	}

	/**
	 * Prime the WordPress postmeta cache once for a batch of rows when any attestation tracks `content`.
	 *
	 * @param array<string, mixed>       $spec
	 * @param list<array<string, mixed>> $rows
	 */
	private static function prime_footnotes_cache( array $spec, array $rows ): void {
		if ( ! function_exists( 'update_meta_cache' ) || null !== self::$footnotes_post_id ) {
			return;
		}
		$sample     = $rows[0] ?? array();
		$needs_meta = false;
		foreach ( $spec['columns'] ?? array() as $col_name => $def ) {
			if ( 'attestation' === ( $def['type'] ?? null )
				&& array_key_exists( (string) $col_name, $sample )
				&& self::tracks_post_footnotes( $spec, $def['attestation']['tracks'] ?? array() ) ) {
				$needs_meta = true;
				break;
			}
		}
		if ( ! $needs_meta ) {
			return;
		}
		$pk  = (string) ( $spec['primaryKey'] ?? 'id' );
		$ids = array();
		foreach ( $rows as $row ) {
			if ( isset( $row[ $pk ] ) && is_numeric( $row[ $pk ] ) && (int) $row[ $pk ] > 0 ) {
				$ids[] = (int) $row[ $pk ];
			}
		}
		if ( array() !== $ids ) {
			update_meta_cache( 'post', array_values( array_unique( $ids ) ) );
		}
	}

	/** Deterministic canonical value representation (key-order independent, preserving list vs object). */
	private static function canon( mixed $v ): mixed {
		if ( $v instanceof JsArray ) {
			return array( 'l' => array_map( self::canon( ... ), $v->a ) );
		}
		if ( $v instanceof JsObject ) {
			$o = array_map( self::canon( ... ), $v->p );
			ksort( $o, SORT_STRING );

			return array( 'o' => array_map( null, array_map( 'strval', array_keys( $o ) ), array_values( $o ) ) );
		}
		if ( $v instanceof \stdClass ) {
			$o = array_map( self::canon( ... ), get_object_vars( $v ) );
			ksort( $o, SORT_STRING );

			return array( 'o' => array_map( null, array_map( 'strval', array_keys( $o ) ), array_values( $o ) ) );
		}
		if ( ! is_array( $v ) ) {
			return $v;
		}
		if ( array() !== $v && array_is_list( $v ) ) {
			return array( 'l' => array_map( self::canon( ... ), $v ) );
		}
		$o = array_map( self::canon( ... ), $v );
		ksort( $o, SORT_STRING );

		return array( 'o' => array_map( null, array_map( 'strval', array_keys( $o ) ), array_values( $o ) ) );
	}
}
