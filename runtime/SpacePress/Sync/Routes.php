<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\Access;
use SpacePress\App;
use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Response;
use SpacePress\Viewer;

use function SpacePress\db;

/**
 * `/sync/{collection}` (§5.3): paged reads of every record, guarded writes keyed by uid with an expected
 * digest, trash, and the two pure helpers the CLI delegates to (body conversion and three-way merge).
 */
final class Routes {

	private const PAGE  = 100;
	private const BATCH = 100;

	/** @return array{int, mixed}|Response */
	public static function dispatch( string $method, array $segments, array $query, string $body, Viewer $viewer, array $files, array $form ): array|Response {
		$n = count( $segments );
		if ( $n < 2 || $n > 3 ) {
			throw HttpError::notFound( 'No such sync route' );
		}
		$collection = $segments[1];
		$spec       = db()->schema()->collection( $collection );
		if ( ( $spec['sync'] ?? null ) === null || ! empty( $spec['seedOnly'] ) ) {
			throw HttpError::notFound( "$collection does not sync with files" );
		}
		$action = $segments[2] ?? null;
		if ( null === $action ) {
			App::allow( $method, array( 'GET', 'POST' ) );
			if ( 'GET' === $method ) {
				self::require_sync_read( $spec, $viewer, $collection );

				return array( 200, self::page( $collection, $spec, $query, $viewer ) );
			}

			$decoded = self::decode( $body );
			return self::apply( $collection, $spec, \SpacePress\Seam::sync( $collection, $decoded ), $decoded, $viewer );
		}
		App::allow( $method, array( 'POST' ) );

		return match ( $action ) {
			'trash' => self::trash( $collection, $spec, self::input( $collection, $body ), $viewer ),
			'convert' => array( 200, self::batch( $spec, self::input( $collection, $body ), $viewer, $collection, self::convert( ... ) ) ),
			'merge' => array( 200, self::batch( $spec, self::input( $collection, $body ), $viewer, $collection, self::merge( ... ) ) ),
			default => throw HttpError::notFound( 'No such sync route' ),
		};
	}

	private static function page( string $collection, array $spec, array $query, Viewer $viewer ): array {
		$after = self::int_param( $query, 'after', 0, PHP_INT_MAX ) ?? 0;
		$first = self::int_param( $query, 'first', 1, self::PAGE ) ?? self::PAGE;
		$pk    = $spec['primaryKey'];
		$rows  = self::rows(
			$collection,
			array(
				'where'   => array( $pk => array( 'gt' => $after ) ),
				'orderBy' => array( $pk => 'asc' ),
				'limit'   => $first + 1,
			),
			$viewer
		);
		$items = array();
		foreach ( Wire::encode( $collection, $rows ) as $i => $item ) {
			$items[] = array(
				$rows[ $i ][ $pk ],
				isset( $item['record'] )
					? array(
						'record'  => $item['record'],
						'digest'  => $item['digest'],
						'trashed' => false,
					)
					: $item + array( 'trashed' => false ),
			);
		}
		foreach ( Trash::listed( $collection, $spec, $after, $first + 1 ) as $id => $uid ) {
			$items[] = array(
				$id,
				array(
					'uid'     => $uid,
					'record'  => null,
					'digest'  => null,
					'trashed' => true,
				),
			);
		}
		usort( $items, static fn ( array $a, array $b ): int => $a[0] <=> $b[0] );
		$more  = count( $items ) > $first;
		$items = array_slice( $items, 0, $first );

		return array(
			'records' => array_column( $items, 1 ),
			'next'    => $more ? $items[ $first - 1 ][0] : null,
		);
	}

	/** Sync reads every status the viewer may export. */
	private static function rows( string $collection, array $opts, ?Viewer $viewer ): array {
		// Apply the native post visibility and collection read rule before the page limit.
		if ( null !== $viewer && ( db()->schema()->collection( $collection )['native'] ?? false ) ) {
			return Module::ensureUids( $collection, Module::find( $collection, $opts, $viewer ) );
		}
		$rows = Module::ensureUids( $collection, Module::find( $collection, $opts ) );

		return Extensions::read( $rows, $collection, $viewer );
	}

	/** @return ?array{record?: array, digest?: string, refused?: string, message?: string, row: array} */
	private static function current( string $collection, string $uid, ?Viewer $viewer ): ?array {
		$row = self::rows(
			$collection,
			array(
				'where' => array( 'uid' => $uid ),
				'limit' => 1,
			),
			$viewer
		)[0] ?? null;

		return null === $row ? null : Wire::encode( $collection, array( $row ) )[0] + array( 'row' => $row );
	}

	/**
	 * Trusted spacepress-sync apply used by the publish seed; HTTP dispatch always supplies a viewer.
	 *
	 * A `seed:` file may name `updatedAt`, which is WordPress's own modified date: a save sets it to now,
	 * so an import would date every item by the deploy. It is not part of the record or its digest. The
	 * seed remembers the date it left ({@see WpPostStore::SEED_MODIFIED_META}). While the file changes
	 * nothing else, it replaces only that date, so a save on the site keeps its own; a file change that
	 * is applied brings the file's date with it. An item seeded before dates were remembered has the date
	 * it holds at its next seed remembered, unless its content was edited.
	 */
	public static function seedRecord( string $collection, array $spec, mixed $record ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$record = \SpacePress\Seam::container( $record );
		if ( ! is_array( $record ) || ! Uid::valid( $record['uid'] ?? null ) ) {
			throw HttpError::invalidInput( 'seed record.uid must match zr_ + 20 hex characters', '/uid' );
		}
		unset( $record['path'] );
		$modified = null;
		$fields   = \SpacePress\Seam::container( $record['fields'] ?? array() );
		if ( is_array( $fields ) && array_key_exists( 'updatedAt', $fields ) && self::seeds_modified( $spec ) ) {
			$modified = null === $fields['updatedAt'] ? null : \SpacePress\Schema::normalize( $spec['columns']['updatedAt'], $fields['updatedAt'], 'updatedAt', '/fields/updatedAt' );
			// WordPress stores whole seconds.
			$modified = null === $modified ? null : substr( $modified, 0, 19 ) . '.000Z';
			unset( $fields['updatedAt'] );
			$record['fields'] = $fields;
		}
		$uid     = $record['uid'];
		$current = self::current( $collection, $uid, null );
		if ( null === $current && Trash::trashed( $spec, $uid ) !== null ) {
			return 'trashed_skipped';
		}
		if ( null !== $current ) {
			$seed_footnotes = null;
			$data           = Wire::decode( $collection, $record, false, current: $current['row'], footnotes: $seed_footnotes );
			$same           = true;
			foreach ( $data as $field => $value ) {
				$normalized = \SpacePress\Schema::normalize( $spec['columns'][ $field ], $value, $field, '/fields' . HttpError::seg( $field ) );
				if ( Canon::json( $normalized ) !== Canon::json( $current['row'][ $field ] ?? null ) ) {
					$same = false;
				}
			}
			if ( $same && self::footnotes_differ( $spec, $seed_footnotes, $current['row'] ) ) {
				$same = false;
			}
			if ( $same ) {
				return self::seeds_modified( $spec ) ? self::seed_date( $collection, $spec, $current, $modified ) : 'unchanged';
			}
			if ( ( ( $spec['editor'] ?? true ) || isset( $spec['commerce'] ) || ( $spec['taxonomy'] ?? false ) )
				&& ! self::seed_untouched( $spec, $current ) ) {
				return 'skipped_existing';
			}
		}
		$decoded = array(
			'record' => $record,
			'expect' => $current['digest'] ?? 'absent',
		);
		$result  = self::apply( $collection, $spec, \SpacePress\Seam::sync( $collection, $decoded ), $decoded, null );
		if ( $result instanceof Response || $result[0] >= 400 ) {
			throw new HttpError( 409, 'sync_stale', "Seed record $collection $uid changed while publishing; retry the publish." );
		}
		$stored = self::current( $collection, $uid, null );
		if ( null !== $stored && isset( $stored['digest'] ) ) {
			self::write_seed_digest( $spec, $stored['row'][ $spec['primaryKey'] ], $stored['digest'] );
			if ( self::seeds_modified( $spec ) ) {
				\SpacePress\Wp\WpPostStore::seed_modified( $collection, (int) $stored['row'][ $spec['primaryKey'] ], $modified );
			}
		}

		return null === $current ? 'created' : 'updated';
	}

	/**
	 * Date an item whose content already is the file's.
	 *
	 * @param array{digest?: string, row: array} $current
	 */
	private static function seed_date( string $collection, array $spec, array $current, ?string $modified ): string {
		$pk     = $current['row'][ $spec['primaryKey'] ];
		$now    = (string) $current['row']['updatedAt'];
		$seeded = \SpacePress\Wp\WpPostStore::seeded_at( (int) $pk );
		// The usual repeat: nothing to write, so no lock.
		if ( $seeded === $now && ( null === $modified || $modified === $now ) ) {
			return 'unchanged';
		}
		// Saved on the site since the seed dated it, or edited before dates were remembered.
		if ( $seeded !== $now && ( null !== $seeded || ! self::seed_untouched( $spec, $current ) ) ) {
			return 'unchanged';
		}
		if ( ! Lock::fresh( $collection, $pk ) ) {
			throw new HttpError( 409, 'sync_stale', "Seed record $collection {$current['uid']} changed while publishing; retry the publish." );
		}

		return \SpacePress\Wp\WpPostStore::seed_modified( $collection, (int) $pk, $modified ) ? 'updated' : 'unchanged';
	}

	/** Whether this kind's seed files may date their items: WordPress posts seeded one way, not synced back. */
	private static function seeds_modified( array $spec ): bool {
		return ( $spec['seedOnly'] ?? false ) && isset( $spec['wp']['postType'] ) && ! isset( $spec['commerce'] )
			&& ( $spec['columns']['updatedAt']['system'] ?? false );
	}

	/** One instant for the whole apply: the create rule previews the same `now` defaults the write stores. */
	private static function apply( string $collection, array $spec, array $in, mixed $decoded, ?Viewer $viewer ): array|Response {
		return Js::atInstant( static fn () => self::apply_at( $collection, $spec, $in, $decoded, $viewer ) );
	}

	private static function apply_at( string $collection, array $spec, array $in, mixed $decoded, ?Viewer $viewer ): array|Response {
		$record = $in['record'] ?? null;
		if ( ! is_array( $record ) || ( array() !== $record && array_is_list( $record ) ) ) {
			throw HttpError::invalidInput( 'record must be an object', '/record' );
		}
		$uid = $record['uid'] ?? null;
		if ( ! Uid::valid( $uid ) ) {
			throw HttpError::invalidInput( 'record.uid must match zr_ + 20 hex characters', '/uid' );
		}
		$expect = self::expect( $in );
		// Digest the record as sent, objects kept: PHP arrays can't tell `{}` from `[]`, so a value the
		// runtime stores differently comes back as `normalized` instead of a digest the client can't reach.
		$raw          = \SpacePress\Seam::container( \SpacePress\Seam::container( $decoded )['record'] );
		$sent         = Wire::record( $uid, $raw['fields'] ?? array(), $raw['body'] ?? null, array_key_exists( 'body', $raw ) );
		$pk           = $spec['primaryKey'];
		$current      = self::current( $collection, $uid, $viewer );
		$trashed      = null === $current && 'absent' === $expect ? Trash::trashed( $spec, $uid ) : null;
		$soft_deleted = null === $current && null === $trashed && 'absent' === $expect && ! Trash::postBacked( $spec ) && ( $spec['softDelete'] ?? false )
			? ( db()->findFirst(
				$collection,
				array(
					'where'   => array( 'uid' => $uid ),
					'deleted' => 'only',
				)
			)[ $pk ] ?? null )
			: null;
		$op           = null === $current && null === $trashed && null === $soft_deleted ? 'create' : 'update';
		// A rule that refuses this viewer whatever the values refuses before anything is looked up.
		if ( null !== $viewer && Access::isShorthand( Access::collectionRules( $spec )[ $op ] ) && Access::evaluate( Access::collectionRules( $spec )[ $op ], $viewer, $op ) === false ) {
			throw Access::deny( $viewer->user, "$op $collection rows" );
		}
		// Reference lookups answer only after authorization, so they can't probe for uids either.
		$missing            = array();
		$incoming_footnotes = null;
		$data               = Wire::decode( $collection, $record, null === $current, $missing, $current['row'] ?? null, $viewer, $incoming_footnotes );
		// Authorize with the values the pipeline will see, before answering anything about the row.
		// Every stale answer comes before the first write: a returned 409 still commits the request.
		if ( null !== $trashed ) {
			self::authorize_restore( $collection, $spec, $viewer, $data );
			// It comes back as a draft; the update below asks again for the status it gets.
			if ( ( $spec['native'] ?? false ) && ! \SpacePress\Wp\NativePosts::removable( $viewer, $trashed ) ) {
				throw Access::deny( $viewer?->user, "restore $collection rows" );
			}
			self::raise_missing( $missing );
			if ( ! Lock::fresh( $collection, $trashed ) ) {
				return self::stale( $collection, $spec, $viewer, false, "$collection $uid changed while this request ran; read it again" );
			}
			Trash::restore( $trashed );
			$current = self::current( $collection, $uid, $viewer );
			// Decode again against the restored row, so a body it already holds isn't rewritten (and a
			// read-only one doesn't refuse the restore).
			$data = Wire::decode( $collection, $record, false, $missing, $current['row'] ?? null, $viewer, $incoming_footnotes );
		} elseif ( null !== $soft_deleted ) {
			self::authorize_restore( $collection, $spec, $viewer, $data );
			self::raise_missing( $missing );
			db()->restore( $collection, array( $pk => $soft_deleted ), false, $viewer );
			$current = self::current( $collection, $uid, $viewer );
			$data    = Wire::decode( $collection, $record, false, $missing, $current['row'] ?? null, $viewer, $incoming_footnotes );
		} elseif ( null === $current ) {
			if ( null !== $viewer ) {
				Access::require( Access::collectionRules( $spec )['create'], $viewer, 'create', self::create_data( $collection, $spec, array( 'uid' => $uid ) + $data, $viewer ), "create $collection rows", $spec['columns'] );
			}
			if ( 'absent' !== $expect ) {
				return self::stale( $collection, $spec, $viewer, null, "$collection $uid is not on the site" );
			}
			self::raise_missing( $missing );
		} else {
			self::authorize_row( $collection, $spec, 'update', $viewer, $current['row'][ $pk ], $data );
			if ( ! Lock::fresh( $collection, $current['row'][ $pk ] ) ) {
				return self::stale( $collection, $spec, $viewer, false, "$collection $uid changed while this request ran; read it again" );
			}
			if ( $expect !== self::digest_of( $current ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				return self::stale( $collection, $spec, $viewer, $current, "$collection $uid changed since it was read" );
			}
			if ( Canon::digest( $sent ) === $current['digest'] ) {
				return array(
					200,
					array(
						'uid'    => $uid,
						'digest' => $current['digest'],
						'status' => 'unchanged',
					),
				);
			}
			self::raise_missing( $missing );
			// `draft` also stands for WordPress statuses the collection has no name for, such as `private`:
			// sent back as it was read, it is not a change of status.
			if ( 'draft' === ( $data['status'] ?? null ) && 'draft' === ( $current['row']['status'] ?? null ) && Trash::postBacked( $spec )
				&& ! in_array( get_post_status( (int) $current['row'][ $pk ] ), array( 'draft', 'auto-draft' ), true ) ) {
				unset( $data['status'] );
			}
		}
		$content_col       = $spec['content'] ?? null;
		$can_store_fn      = null !== $content_col
			&& isset( $spec['wp']['postType'] )
			&& Wire::markdown( $spec )
			&& null !== $incoming_footnotes;
		$footnotes_json    = $can_store_fn ? $incoming_footnotes : '';
		$stored_footnotes  = $can_store_fn && null !== $current
			? self::stored_footnotes( $spec, $current['row'] )
			: '';
		$footnotes_changed = $can_store_fn
			&& ( null === $current ? '' !== $footnotes_json : $footnotes_json !== $stored_footnotes );
		// Enforce field-level update access on `$content_col` when footnotes change, even if `post_content`
		// itself is byte-identical (so `FieldAccess::guard()`'s `unchanged_visible()` cannot bypass it).
		if ( null !== $viewer && null !== $current && $footnotes_changed ) {
			$check_data                 = $data;
			$existing_content           = $current['row'][ $content_col ] ?? null;
			$check_data[ $content_col ] = null !== $existing_content ? ( (string) $existing_content ) . "\0" : "\0";
			\SpacePress\FieldAccess::checkWrite( 'update', $collection, $check_data, $current['row'], $viewer, array( $content_col => true ) );
		}
		// The pipeline authorizes the write itself again.
		db()->transaction(
			static function () use ( $collection, $spec, $pk, $uid, $data, $current, $viewer, $footnotes_changed, $footnotes_json ): void {
				if ( null === $current ) {
					db()->insert( $collection, array( 'uid' => $uid ) + $data, false, $viewer );
					if ( $footnotes_changed ) {
						// Trusted lookup inside the transaction so create-only viewers still persist footnotes.
						$created_id = Module::find(
							$collection,
							array(
								'where' => array( 'uid' => $uid ),
								'limit' => 1,
							)
						)[0][ $pk ] ?? null;
						if ( null !== $created_id ) {
							self::write_footnotes( (int) $created_id, $footnotes_json );
						}
					}
					return;
				}
				$post_id  = (int) $current['row'][ $pk ];
				$prev_rev = $footnotes_changed && ( $spec['revisions'] ?? false ) ? \SpacePress\Wp\RevisionVersions::latestId( $post_id ) : 0;
				db()->update( $collection, $data, array( $pk => $current['row'][ $pk ] ), true, $viewer )[0]
					?? throw HttpError::notFound( "No such $collection row" );
				if ( $footnotes_changed ) {
					self::write_footnotes( $post_id, $footnotes_json );
					if ( $spec['revisions'] ?? false ) {
						$new_rev = \SpacePress\Wp\RevisionVersions::latestId( $post_id );
						if ( $new_rev > 0 && $new_rev !== $prev_rev ) {
							self::write_revision_footnotes( $new_rev, $footnotes_json );
						}
					}
				}
			}
		);
		// The answer is what a pull by this viewer returns: same read transforms, same digest.
		$stored = self::current( $collection, $uid, $viewer ) ?? throw new \RuntimeException( "$collection $uid vanished after write" );
		if ( ! isset( $stored['record'] ) ) {
			throw new HttpError( 422, 'not_representable', $stored['message'] ?? 'The stored record cannot be written back' );
		}
		$normalized = $stored['digest'] !== Canon::digest( $sent ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
		$out        = array(
			'uid'    => $uid,
			'digest' => $stored['digest'],
			'status' => $normalized ? 'normalized' : 'applied',
		);
		if ( $normalized && self::may_sync_read( $collection, $spec, $viewer ) ) {
			$out['record'] = $stored['record'];
		}

		return array( null === $current ? 201 : 200, $out );
	}

	private static function trash( string $collection, array $spec, array $in, Viewer $viewer ): array|Response {
		$uid = $in['uid'] ?? null;
		if ( ! Uid::valid( $uid ) ) {
			throw HttpError::invalidInput( 'uid must match zr_ + 20 hex characters', '/uid' );
		}
		$expect = self::expect( $in );
		if ( Access::evaluate( Access::collectionRules( $spec )['delete'], $viewer, 'delete', null, $spec['columns'], $collection ) === false ) {
			throw Access::deny( $viewer->user, "trash $collection rows" );
		}
		$current = self::current( $collection, $uid, $viewer );
		if ( null === $current ) {
			return array(
				200,
				array(
					'uid'    => $uid,
					'status' => 'unchanged',
				),
			);
		}
		$pk = $spec['primaryKey'];
		$id = $current['row'][ $pk ];
		self::authorize_row( $collection, $spec, 'delete', $viewer, $id, null );
		if ( ! Lock::fresh( $collection, $id ) ) {
			return self::stale( $collection, $spec, $viewer, false, "$collection $uid changed while this request ran; read it again" );
		}
		if ( $expect !== self::digest_of( $current ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return self::stale( $collection, $spec, $viewer, $current, "$collection $uid changed since it was read" );
		}
		if ( ! Trash::trash( $collection, $spec, db()->editorRow( $collection, $id ), $viewer ) ) {
			db()->delete( $collection, array( $pk => $id ), false, $viewer );
		}

		return array(
			200,
			array(
				'uid'    => $uid,
				'status' => 'applied',
			),
		);
	}

	/** One item or `{ records: [...] }` (≤ 100), answered item by item. */
	private static function batch( array $spec, array $in, Viewer $viewer, string $collection, callable $one ): array {
		self::require_sync_read( $spec, $viewer, $collection );
		if ( ! array_key_exists( 'records', $in ) ) {
			return $one( $in, '' );
		}
		$items = $in['records'];
		if ( ! is_array( $items ) || ! array_is_list( $items ) || count( $items ) > self::BATCH ) {
			throw HttpError::invalidInput( 'records must be a list of at most ' . self::BATCH . ' items', '/records' );
		}
		$out = array();
		foreach ( $items as $i => $item ) {
			if ( ! is_array( $item ) ) {
				throw HttpError::invalidInput( 'Each item must be an object', "/records/$i" );
			}
			try {
				$out[] = $one( $item, "/records/$i" );
			} catch ( HttpError $e ) {
				if ( 'not_representable' !== $e->errorCode ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					throw $e;
				}
				$out[] = array(
					'refused' => 'not_representable',
					'message' => $e->getMessage(),
				);
			}
		}

		return array( 'records' => $out );
	}

	private static function convert( array $in, string $ptr ): array {
		$text      = self::text( $in, 'text', $ptr );
		$direction = $in['direction'] ?? null;
		if ( 'toBlocks' === $direction ) {
			$converted = Markdown::toBlocksWithFootnotes( $text );
			$out       = array( 'text' => $converted['blocks'] );
			if ( array() !== $converted['footnotes'] ) {
				$out['footnotes'] = $converted['footnotes'];
			}

			return $out;
		}
		if ( 'toMarkdown' === $direction ) {
			$footnotes = \SpacePress\Seam::toPhp( $in['footnotes'] ?? array() );
			if ( ! is_array( $footnotes ) && ! is_string( $footnotes ) ) {
				throw HttpError::invalidInput( 'footnotes must be an array or JSON string', "$ptr/footnotes" );
			}

			return array( 'text' => Markdown::fromBlocks( $text, $footnotes ) );
		}

		return array(
			'text' => match ( $direction ) {
				'toHtml' => Html::strip( $text ),
				'fromHtml' => Html::fromHtml( $text ),
				default => throw HttpError::invalidInput( 'direction must be toMarkdown, toBlocks, toHtml or fromHtml', "$ptr/direction" ),
			},
		);
	}

	private static function merge( array $in, string $ptr ): array {
		return Merge::bodies( self::text( $in, 'base', $ptr ), self::text( $in, 'ours', $ptr ), self::text( $in, 'theirs', $ptr ) );
	}

	/**
	 * Reading a collection as sync records (pull, conversions, the `current` record of a conflict) needs
	 * its update rule to allow every row: true, not a filter. Writes are authorized row by row instead.
	 */
	private static function may_sync_read( string $collection, array $spec, ?Viewer $viewer ): bool {
		return null === $viewer || Access::evaluate( Access::collectionRules( $spec )['update'], $viewer, 'update', null, $spec['columns'], $collection ) === true;
	}

	private static function require_sync_read( array $spec, Viewer $viewer, string $collection ): void {
		if ( ! self::may_sync_read( $collection, $spec, $viewer ) ) {
			throw Access::deny( $viewer->user, "sync $collection" );
		}
	}

	/**
	 * The viewer may restore a trashed or soft-deleted row: it is outside every filter, so restoring
	 * it needs an update rule that allows every row.
	 */
	private static function authorize_restore( string $collection, array $spec, ?Viewer $viewer, array $data ): void {
		if ( null !== $viewer && Access::evaluate( Access::collectionRules( $spec )['update'], $viewer, 'update', $data, $spec['columns'], $collection ) !== true ) {
			throw Access::deny( $viewer->user, "restore $collection rows" );
		}
	}

	/**
	 * The viewer may $op this existing row: its rule allows every row, or is a filter the row matches.
	 * A row outside the filter is masked as 404, as phase-1 item routes do.
	 */
	private static function authorize_row( string $collection, array $spec, string $op, ?Viewer $viewer, int|string $id, ?array $data ): void {
		if ( null === $viewer ) {
			return; }
		if ( ( $spec['native'] ?? false ) && ! \SpacePress\Wp\NativePosts::allows( $viewer, $op, (int) $id ) ) {
			throw HttpError::notFound( "No such $collection row" );
		}
		$rule = Access::evaluate( Access::collectionRules( $spec )[ $op ], $viewer, $op, $data, $spec['columns'], $collection );
		if ( false === $rule ) {
			throw Access::deny( $viewer->user, "$op $collection rows" );
		}
		$pk = $spec['primaryKey'];
		if ( is_array( $rule ) && Module::find(
			$collection,
			array(
				'where' => array( 'AND' => array( array( $pk => $id ), $rule ) ),
				'limit' => 1,
			)
		) === array() ) {
			throw HttpError::notFound( "No such $collection row" );
		}
	}

	/** A create's values as the pipeline's create rule sees them: column defaults and the default status filled. */
	private static function create_data( string $collection, array $spec, array $data, Viewer $viewer ): array {
		$data = db()->withDefaults( $collection, $data, $viewer );
		if ( $spec['drafts'] ?? false ) {
			// Db::draftRules: an absent status is published, and a published row without a date gets now.
			$data['status'] ??= 'published';
			if ( 'published' === $data['status'] && ( $data['publishedAt'] ?? null ) === null ) {
				$data['publishedAt'] = Js::iso( Js::now() );
			}
		}

		return $data;
	}

	/** @param list<HttpError> $missing */
	private static function raise_missing( array $missing ): void {
		if ( array() !== $missing ) {
			throw $missing[0];
		}
	}

	private static function digest_of( ?array $current ): string {
		return null === $current ? 'absent' : ( $current['digest'] ?? 'refused' );
	}

	private static function expect( array $in ): string {
		$expect = $in['expect'] ?? null;
		if ( 'absent' !== $expect && ! ( is_string( $expect ) && preg_match( '/^sha256:[0-9a-f]{64}$/D', $expect ) ) ) {
			throw HttpError::invalidInput( 'expect must be "absent" or "sha256:<64 hex>"', '/expect' );
		}

		return $expect;
	}

	/**
	 * 409 sync_stale with `current` (the record stored now, or null when absent) for callers who may
	 * pull. $current false = changed after this request's snapshot: unknown here, so it is left out.
	 */
	private static function stale( string $collection, array $spec, ?Viewer $viewer, array|false|null $current, string $detail ): Response {
		$problem = App::problem( new HttpError( 409, 'sync_stale', $detail ) );
		if ( false !== $current && self::may_sync_read( $collection, $spec, $viewer ) ) {
			$problem['current'] = null === $current ? null : array_diff_key(
				$current,
				array(
					'row' => true,
					'uid' => true,
				)
			);
		}

		return Response::raw( Js::jsonStringify( $problem ) ?? '{}', 409, array( 'Content-Type' => 'application/problem+json' ) );
	}

	private static function input( string $collection, string $body ): array {
		return \SpacePress\Seam::sync( $collection, self::decode( $body ) );
	}

	private static function decode( string $body ): mixed {
		$in = \SpacePress\App::parse_body( $body );
		if ( ! $in instanceof \SpacePress\JsObject && array() !== $in ) {
			throw HttpError::invalidInput( 'Body must be a JSON object', '' );
		}

		return $in;
	}

	private static function text( array $in, string $key, string $ptr ): string {
		return is_string( $in[ $key ] ?? null ) ? $in[ $key ] : throw HttpError::invalidInput( "$key must be a string", "$ptr/$key" );
	}

	private static function int_param( array $query, string $key, int $min, int $max ): ?int {
		if ( ! isset( $query[ $key ] ) ) {
			return null;
		}
		$v = $query[ $key ];
		if ( ! is_string( $v ) || ! preg_match( '/^\d{1,18}$/D', $v ) || (int) $v < $min || (int) $v > $max ) {
			throw HttpError::invalidQuery( "$key must be an integer from $min to $max", "/$key" );
		}

		return (int) $v;
	}

	/** True when an incoming Markdown record's footnotes differ from the post's stored `footnotes` meta. */
	private static function footnotes_differ( array $spec, ?string $incoming_footnotes, array $current_row ): bool {
		if ( ! isset( $spec['wp']['postType'] ) || ! Wire::markdown( $spec ) || null === $incoming_footnotes ) {
			return false;
		}
		return self::stored_footnotes( $spec, $current_row ) !== $incoming_footnotes;
	}

	/** A post's stored `footnotes` meta in canonical form, as an incoming record's footnotes are compared. */
	private static function stored_footnotes( array $spec, array $row ): string {
		return Markdown::encodeFootnotes( Markdown::decodeFootnotes( Wire::readFootnotes( $spec, $row ) ) );
	}

	/** Store or clear WordPress's native `footnotes` post meta inside the active write transaction. */
	private static function write_footnotes( int $post_id, string $footnotes_json ): void {
		if ( $post_id <= 0 || ! function_exists( 'update_post_meta' ) ) {
			return;
		}
		$write = static function () use ( $post_id, $footnotes_json ): void {
			if ( '' === $footnotes_json ) {
				delete_post_meta( $post_id, 'footnotes' );
			} else {
				update_post_meta( $post_id, 'footnotes', wp_slash( $footnotes_json ) );
			}
		};
		self::write_post_meta( $post_id, $write );
	}

	/**
	 * Runs $write, a post meta write, as WordPress core (the post touched first, so the write counts
	 * as a change to it), then drops the post's cached copy.
	 */
	private static function write_post_meta( int $post_id, callable $write ): void {
		$plugin = \SpacePress\Wp\Plugin::instance();
		if ( null !== $plugin ) {
			$plugin->connection()->touchPost( $post_id );
			$plugin->connection()->core( $write );
		} else {
			$write();
		}
		clean_post_cache( $post_id );
	}

	/** Sync `footnotes` meta on a newly created revision post inside the active write transaction. */
	private static function write_revision_footnotes( int $revision_id, string $footnotes_json ): void {
		if ( $revision_id <= 0 || ! function_exists( 'update_metadata' ) ) {
			return;
		}
		$write = static function () use ( $revision_id, $footnotes_json ): void {
			if ( '' === $footnotes_json ) {
				delete_metadata( 'post', $revision_id, 'footnotes' );
			} else {
				update_metadata( 'post', $revision_id, 'footnotes', wp_slash( $footnotes_json ) );
			}
		};
		self::write_post_meta( $revision_id, $write );
	}

	/**
	 * True when the live record still matches the digest written when seed last created or updated it
	 * (meaning nobody has edited the record in WordPress since the last seed).
	 *
	 * @param array{record?: array, digest?: string, row: array} $current
	 */
	private static function seed_untouched( array $spec, array $current ): bool {
		$digest = $current['digest'] ?? null;
		if ( ! is_string( $digest ) || '' === $digest ) {
			return false;
		}
		$last = self::read_seed_digest( $spec, $current['row'][ $spec['primaryKey'] ] ?? null );

		return '' !== $last && hash_equals( $last, $digest );
	}

	private static function read_seed_digest( array $spec, mixed $id ): string {
		if ( ! is_int( $id ) && ! is_numeric( $id ) ) {
			return '';
		}
		$pk  = (int) $id;
		$key = \SpacePress\Wp\WpPostStore::SEED_DIGEST_META;
		if ( isset( $spec['wp']['postType'] ) && function_exists( 'get_post_meta' ) ) {
			$raw = get_post_meta( $pk, $key, true );

			return is_string( $raw ) ? $raw : '';
		}
		if ( ( $spec['taxonomy'] ?? false ) && function_exists( 'get_term_meta' ) ) {
			$raw = get_term_meta( $pk, $key, true );

			return is_string( $raw ) ? $raw : '';
		}

		return '';
	}

	private static function write_seed_digest( array $spec, mixed $id, string $digest ): void {
		if ( ( ! is_int( $id ) && ! is_numeric( $id ) ) || '' === $digest ) {
			return;
		}
		$pk  = (int) $id;
		$key = \SpacePress\Wp\WpPostStore::SEED_DIGEST_META;
		if ( isset( $spec['wp']['postType'] ) && function_exists( 'update_post_meta' ) ) {
			self::write_post_meta( $pk, static fn () => update_post_meta( $pk, $key, $digest ) );
			return;
		}
		if ( ( $spec['taxonomy'] ?? false ) && function_exists( 'update_term_meta' ) ) {
			$plugin   = \SpacePress\Wp\Plugin::instance();
			$taxonomy = (string) ( $spec['wp']['taxonomy'] ?? '' );
			$write    = static fn () => update_term_meta( $pk, $key, $digest );
			if ( null !== $plugin ) {
				$plugin->connection()->touchTerm( $pk, $taxonomy );
				$plugin->connection()->core( $write );
			} else {
				$write();
			}
			clean_term_cache( $pk, $taxonomy );
		}
	}
}
