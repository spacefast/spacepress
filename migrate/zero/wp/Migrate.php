<?php

declare(strict_types=1);

namespace SpacePress\Wp\Legacy;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;
use SpacePress\Wp\Connection;
use SpacePress\Wp\PostMetaShadow;
use SpacePress\Wp\Scf;

/**
 * `wp spacepress migrate-legacy <content-model.php> [--dry-run]`: turn an original Zero (0.8) site into
 * the new app's post types in place.
 *
 * Each post tagged `zero_collection` keeps its id, so references, media ids, revisions, comments
 * and links that name it stay valid: its `post_type` becomes `sp_<table>`, the term is removed,
 * and its `_zero_<resource>_<field>` rows become the new `sp_<column>` meta in the storage form
 * WpPostStore reads, plus SCF's field-key reference. Status, dates and author are the post row's
 * own and stay untouched. Revisions keep their parent, author and date; they gain the record's
 * field values (see revisionValues), so restoring one changes the title as it did before.
 *
 * Every record is decoded and validated by Zero's codecs and rules before anything is written, and
 * the run is one transaction (the CLI's). A value Zero would reject (an unknown option, a dangling
 * reference or media id, a missing required value, a unique clash) refuses the run with the record
 * and field as an RFC 6901 pointer, `/records/<post id>/<field>`, and nothing changes. A migrated
 * post no longer carries the term, so a second run finds nothing to do; a failed run rolled back,
 * so re-running starts over cleanly.
 */
final class Migrate {

	/** Post statuses that are records. Trash, auto-drafts and inherit rows are left alone. */
	private const STATUSES = array( 'publish', 'future', 'draft', 'pending', 'private' );
	/** The store's own live-row predicate (WpPostStore): trash, auto-drafts and revisions aren't rows. */
	private const LIVE = "post_status NOT IN ('trash', 'auto-draft', 'inherit')";

	private readonly PostMetaShadow $shadow;

	public function __construct( private readonly Connection $db, private readonly Schema $schema ) {
		$this->shadow = new PostMetaShadow( $this->db, $this->schema );
	}

	/**
	 * @param array<string, mixed> $release the original release (`require content-model.php`)
	 * @param ?string $space the original Space id, required when the site hosted several
	 * @return array{dryRun: bool, collections: array<string, array{records: list<int>, revisions: int}>, skipped: list<array{id: int, status: string}>, review: list<array{pointer: string, reason: string}>}
	 */
	public function run( array $release, bool $dryRun, ?string $space = null ): array {
		$model = Model::map( $release, $this->schema );
		$this->requireTransactionalTables();
		$space   = $this->space( $model, $space );
		$native  = $this->nativePosts( $space );
		$plan    = array();
		$skipped = array();
		$review  = array();
		foreach ( $model->collections as $resource => $map ) {
			$plan[ $resource ] = array();
			$posts             = array();
			foreach ( $this->postsOf( $resource, $space ) as $post ) {
				if ( in_array( $post['post_status'], self::STATUSES, true ) ) {
					$posts[] = $post;
				} else {
					$skipped[] = array(
						'id'     => (int) $post['ID'],
						'status' => (string) $post['post_status'],
					);
				}
			}
			$revisions = $this->revisionsOf( array_map( 'intval', array_column( $posts, 'ID' ) ) );
			$meta      = $this->legacyMeta( array_merge( array_map( 'intval', array_column( $posts, 'ID' ) ), ...array_values( $revisions ) ) );
			foreach ( $posts as $post ) {
				$id = (int) $post['ID'];
				if ( in_array( $post['post_status'], array( 'pending', 'private' ), true ) ) {
					$review[] = array(
						'pointer' => "/records/$id",
						'reason'  => "WordPress status {$post['post_status']} is kept; Zero reads it as draft (not public)",
					);
				}
				$values                   = $this->values( $map, $id, $post, $meta[ $id ] ?? array(), "/records/$id" );
				$plan[ $resource ][ $id ] = array(
					'title'     => (string) $post['post_title'],
					'status'    => (string) $post['post_status'],
					'values'    => $values,
					'revisions' => array(),
				);
				foreach ( $revisions[ $id ] ?? array() as $rid ) {
					$plan[ $resource ][ $id ]['revisions'][ $rid ] = $this->revisionValues( $map, $rid, $meta[ $rid ] ?? array(), "/records/$id/revisions/$rid", $values );
				}
			}
		}
		$this->checkReferences( $model, $plan );
		$this->checkUnique( $model, $plan );
		$report = array(
			'dryRun'      => $dryRun,
			'collections' => array(),
			'skipped'     => $skipped,
			'review'      => $review,
		);
		// The terms this run's posts carry; their counts are recomputed after the writes.
		$touched = $this->collectionTerms( array_merge( array(), ...array_map( 'array_keys', array_values( $plan ) ) ) );
		$this->requireKnownTermCounts( $touched );
		foreach ( $plan as $resource => $records ) {
			foreach ( $records as $id => $record ) {
				if ( ! $dryRun ) {
					$this->write( $model->collections[ $resource ], $id, $record );
				}
			}
			$report['collections'][ $resource ] = array(
				'records'   => array_keys( $records ),
				'revisions' => array_sum( array_map( static fn ( array $r ) => count( $r['revisions'] ), $records ) ),
			);
		}
		if ( null !== $native ) {
			[$spec, $ids, $statuses] = $native;
			foreach ( $ids as $id ) {
				if ( ! $dryRun ) {
					$this->retype( 'posts', $spec['wp']['postType'], $id, array(), $statuses[ $id ] ?? 'publish' );
				}
			}
			$report['collections']['posts'] = array(
				'records'   => $ids,
				'revisions' => array_sum( array_map( 'count', $this->revisionsOf( $ids ) ) ),
			);
		}
		if ( ! $dryRun ) {
			$this->recount( $touched );
		}

		return $report;
	}

	private function nativePosts( ?string $space ): ?array {
		if ( ! $this->schema->hasCollection( 'posts' ) ) {
			return null; }
		if ( null === $space || '' === $space ) {
			throw Model::refuse( '/space', 'native posts adoption requires --space' ); }
		$spec = $this->schema->collection( 'posts' );
		if ( ! isset( $spec['wp']['postType'] ) || 'title' !== $spec['title'] || ( $spec['content'] ?? null ) !== 'content' ) {
			throw Model::refuse( '/collections/posts', 'native posts need a post-backed title and content collection' );
		}
		$w     = $this->db->wpdb();
		$posts = $this->db->run(
			"SELECT p.* FROM `{$w->posts}` p WHERE p.post_type = 'post'"
			. " AND EXISTS (SELECT 1 FROM `{$w->postmeta}` m WHERE m.post_id=p.ID AND m.meta_key=? AND m.meta_value=?)"
			. " AND NOT EXISTS (SELECT 1 FROM `{$w->term_relationships}` tr JOIN `{$w->term_taxonomy}` tt ON tt.term_taxonomy_id=tr.term_taxonomy_id JOIN `{$w->termmeta}` tm ON tm.term_id=tt.term_id WHERE tr.object_id=p.ID AND tt.taxonomy=? AND tm.meta_key=? AND tm.meta_value <> 'posts') ORDER BY p.ID",
			array( Model::SPACE_META, $space, Model::TAXONOMY, Model::RESOURCE_META )
		);
		foreach ( $posts as $post ) {
			foreach ( array_intersect_key( Model::NATIVE_COLUMNS, array_flip( array( 'title', 'content' ) ) ) as $column => $native ) {
				$def   = $spec['columns'][ $column ];
				$ptr   = '/records/' . $post['ID'] . '/' . $column;
				$value = Schema::normalize( $def, $post[ $native ], $column, $ptr );
				Schema::checkRules(
					$def,
					$value,
					$column,
					$ptr,
					array(
						'data' => array( $column => $value ),
						'user' => null,
					),
					$spec['columns']
				);
			}
		}
		$statuses = array_map( 'strval', array_column( $posts, 'post_status', 'ID' ) );

		return array( $spec, array_map( 'intval', array_column( $posts, 'ID' ) ), $statuses );
	}

	/**
	 * The one original Space this run migrates. An installation could host several Spaces, each
	 * with its own collection terms; then the Space must be named, even if each collection
	 * happens to exist in only one of them.
	 */
	private function space( Model $model, ?string $space ): ?string {
		if ( null !== $space ) {
			return $space;
		}
		$w         = $this->db->wpdb();
		$resources = array_keys( $model->collections );
		if ( array() === $resources ) {
			return null;
		}
		$marks  = Model::marks( $resources );
		$spaces = array_values(
			array_unique(
				array_map(
					static fn ( array $r ) => (string) $r['space'],
					$this->db->run(
						"SELECT COALESCE(sm.meta_value, '') AS space FROM `{$w->term_taxonomy}` tt"
						. " JOIN `{$w->termmeta}` tm ON tm.term_id = tt.term_id AND tm.meta_key = ? AND tm.meta_value IN ($marks)"
						. " LEFT JOIN `{$w->termmeta}` sm ON sm.term_id = tt.term_id AND sm.meta_key = ?"
						. ' WHERE tt.taxonomy = ?',
						array( Model::RESOURCE_META, ...$resources, Model::SPACE_META, Model::TAXONOMY ),
					)
				)
			)
		);
		if ( count( $spaces ) > 1 ) {
			throw Model::refuse( '', 'the site holds collections of several original Spaces (' . implode( ', ', $spaces ) . '); pass --space=<id>' );
		}

		return null;
	}

	/**
	 * How WordPress counts a taxonomy's terms (wp_update_term_count_now): its update_count_callback,
	 * else post counting when every registered object type is a post type, else generic counting.
	 * Post counting (_update_post_term_count) counts the taxonomy's registered post types,
	 * attachments separately; zero_collection, unregistered once the original runtime is gone,
	 * counts native posts. Returns null for a callback this command can't reproduce.
	 *
	 * @return null|array{0: 'generic'}|array{0: 'post', 1: list<string>, 2: bool} [mode, post types, count attachments]
	 */
	private static function countPlan( string $taxonomy ): ?array {
		$object = get_taxonomy( $taxonomy );
		if ( false === $object ) {
			return array( 'post', array( 'post' ), false );
		}
		$callback = $object->update_count_callback ?? '';
		if ( '' !== $callback ) {
			$mode = match ( $callback ) {
				'_update_post_term_count' => 'post',
				'_update_generic_term_count' => 'generic',
				default => null,
			};
		} else {
			$types = array_map( static fn ( string $t ) => str_starts_with( $t, 'attachment:' ) ? 'attachment' : $t, (array) $object->object_type );
			$mode  = array_filter( $types, 'post_type_exists' ) === $types ? 'post' : 'generic';
		}
		if ( 'post' !== $mode ) {
			return null === $mode ? null : array( 'generic' );
		}
		$types = array_values( array_filter( array_unique( array_map( static fn ( string $t ) => explode( ':', $t )[0], (array) $object->object_type ) ), 'post_type_exists' ) );

		return array( 'post', array_values( array_diff( $types, array( 'attachment' ) ) ), in_array( 'attachment', $types, true ) );
	}

	/**
	 * Every term this run's posts carry is recounted inside the transaction, so a taxonomy with its
	 * own counting callback refuses the run before anything is written (dry run included).
	 *
	 * @param list<int> $terms term_taxonomy ids
	 */
	private function requireKnownTermCounts( array $terms ): void {
		if ( array() === $terms ) {
			return;
		}
		$w = $this->db->wpdb();
		foreach ( array_column( $this->db->run( "SELECT DISTINCT taxonomy FROM `{$w->term_taxonomy}` WHERE term_taxonomy_id IN (" . Model::marks( $terms ) . ')', $terms ), 'taxonomy' ) as $taxonomy ) {
			if ( self::countPlan( (string) $taxonomy ) === null ) {
				throw Model::refuse( '', "taxonomy $taxonomy counts its terms with its own callback; the migration can't recount it in its transaction" );
			}
		}
	}

	/**
	 * Every table this run writes must roll back with the transaction. The app's activation checks
	 * posts and postmeta; this command also writes taxonomy rows.
	 */
	private function requireTransactionalTables(): void {
		$w      = $this->db->wpdb();
		$tables = array( $w->posts, $w->postmeta, $w->term_relationships, $w->term_taxonomy );
		$bad    = array_column(
			$this->db->run(
				'SELECT TABLE_NAME AS t FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN (' . Model::marks( $tables ) . ") AND ENGINE <> 'InnoDB'",
				$tables,
			),
			't'
		);
		if ( array() !== $bad ) {
			throw Model::refuse( '', 'these tables are not InnoDB, so a failed migration could not roll back: ' . implode( ', ', $bad ) );
		}
	}

	/** Posts carrying this collection's term (in one Space), in id order. @return list<array<string, string>> */
	private function postsOf( string $resource, ?string $space ): array {
		$w = $this->db->wpdb();

		return $this->db->run(
			"SELECT p.ID, p.post_status, p.post_title, p.post_content, p.post_date_gmt FROM `{$w->posts}` p"
			. " JOIN `{$w->term_relationships}` tr ON tr.object_id = p.ID"
			. " JOIN `{$w->term_taxonomy}` tt ON tt.term_taxonomy_id = tr.term_taxonomy_id AND tt.taxonomy = ?"
			. " JOIN `{$w->termmeta}` tm ON tm.term_id = tt.term_id AND tm.meta_key = ? AND tm.meta_value = ?"
			. ( null === $space ? '' : " JOIN `{$w->termmeta}` sm ON sm.term_id = tt.term_id AND sm.meta_key = ? AND sm.meta_value = ?" )
			. " WHERE p.post_type = 'post' ORDER BY p.ID",
			array( Model::TAXONOMY, Model::RESOURCE_META, $resource, ...( null === $space ? array() : array( Model::SPACE_META, $space ) ) ),
		);
	}

	/**
	 * A record's new storage-form values, validated the way a Zero write would validate them.
	 *
	 * @param array<string, string> $meta legacy meta key → raw value
	 * @return array<string, int|float|string|null> column → storage form (null = no value)
	 */
	private function values( array $map, int $id, array $post, array $meta, string $base ): array {
		$spec = $this->schema->collection( $map['collection'] );
		// The title is wp_posts' own, but it is still a column with Zero's codec (enums included).
		$row = array( $spec['title'] => Schema::normalize( $spec['columns'][ $spec['title'] ], (string) $post['post_title'], $spec['title'], $base . HttpError::seg( $spec['title'] ) ) );
		// The post's content is wp_posts' own too: it stays where it is (never in $out), but its
		// column's codec and rules apply, as they would on a write.
		if ( ( $spec['content'] ?? null ) !== null ) {
			$content         = $spec['content'];
			$row[ $content ] = Schema::normalize( $spec['columns'][ $content ], (string) $post['post_content'], $content, $base . HttpError::seg( $content ) );
		}
		$out = array();
		foreach ( $map['fields'] as $name => $f ) {
			$col                 = $spec['columns'][ $f['column'] ];
			$at                  = $base . HttpError::seg( (string) $name );
			$js                  = self::decode( $f, $col, $meta[ $f['key'] ] ?? null, $at );
			$norm                = null === $js ? null : Schema::normalize( $col, $js, (string) $name, $at );
			$row[ $f['column'] ] = $norm;
			$out[ $f['column'] ] = Schema::store( $col, $norm );
		}
		foreach ( $spec['columns'] as $column => $col ) {
			$column = (string) $column;
			if ( ( $col['system'] ?? false ) || $column === $spec['primaryKey'] ) {
				continue;
			}
			$at = $base . HttpError::seg( self::sourceName( $map, $column ) );
			if ( ! array_key_exists( $column, $row ) ) {
				// A column the original app never had takes its declared default, normalized and
				// checked like any written value (Model::map refused defaults it can't write).
				if ( isset( $col['default'] ) ) {
					$row[ $column ] = Schema::normalize( $col, Schema::generate( $col['default'], $col ), $column, $at );
					$out[ $column ] = Schema::store( $col, $row[ $column ] );
				} elseif ( $col['notNull'] ?? false ) {
					throw HttpError::invalidInput( "$column is required in the new app and has no original field", $at );
				}
				continue;
			}
			if ( null === $row[ $column ] && ( $col['notNull'] ?? false ) ) {
				throw HttpError::invalidInput( "$column is required in the new app but record $id has no value", $at );
			}
		}
		// Validators see the whole row the new app will read, as on any write (Db::checkValues):
		// the id, and status/publishedAt as WpPostStore maps them.
		$full = $row + array( $spec['primaryKey'] => $id );
		if ( $spec['columns']['status']['system'] ?? false ) {
			$full['status'] = match ( $post['post_status'] ) {
				'publish' => 'published', 'future' => 'scheduled', default => 'draft' };
		}
		if ( $spec['columns']['publishedAt']['system'] ?? false ) {
			$full['publishedAt'] = '0000-00-00 00:00:00' === $post['post_date_gmt'] ? null : str_replace( ' ', 'T', (string) $post['post_date_gmt'] ) . '.000Z';
		}
		$full += array_fill_keys( array_keys( $spec['columns'] ), null );
		foreach ( $spec['columns'] as $column => $col ) {
			$column = (string) $column;
			if ( array_key_exists( $column, $row ) && $column !== $spec['primaryKey'] && ! ( $col['system'] ?? false ) ) {
				Schema::checkRules(
					$col,
					$row[ $column ],
					$column,
					$base . HttpError::seg( self::sourceName( $map, $column ) ),
					array(
						'data' => $full,
						'user' => null,
					),
					$spec['columns']
				);
			}
		}

		return $out;
	}

	/**
	 * A revision's values: the fields it carries, decoded (not rule-checked: a revision records what
	 * was). Original Zero stored none on revisions, and restoring one changed only the title and
	 * content; the record's own values fill the rest, so a restore keeps them as it did.
	 *
	 * @param array<string, int|float|string|null> $current the record's migrated values
	 * @return array<string, int|float|string|null>
	 */
	private function revisionValues( array $map, int $rid, array $meta, string $base, array $current ): array {
		$spec = $this->schema->collection( $map['collection'] );
		$out  = $current;
		foreach ( $map['fields'] as $name => $f ) {
			if ( ! array_key_exists( $f['key'], $meta ) ) {
				continue;
			}
			$col                 = $spec['columns'][ $f['column'] ];
			$at                  = $base . HttpError::seg( (string) $name );
			$js                  = self::decode( $f, $col, $meta[ $f['key'] ], $at );
			$out[ $f['column'] ] = null === $js ? null : Schema::store( $col, Schema::normalize( $col, $js, (string) $name, $at ) );
		}

		return $out;
	}

	/** The release field a column came from, for pointers; the column itself when none did. */
	private static function sourceName( array $map, string $column ): string {
		return $map['names'][ $column ] ?? $column;
	}

	/**
	 * @param list<int> $ids
	 * @return array<int, array<string, string>> post id → legacy meta key → raw value (only `_zero_` keys; the last row wins)
	 */
	private function legacyMeta( array $ids ): array {
		$w   = $this->db->wpdb();
		$out = array();
		foreach ( array_chunk( $ids, 1000 ) as $chunk ) {
			foreach ( $this->db->run( "SELECT post_id, meta_key, meta_value FROM `{$w->postmeta}` WHERE post_id IN (" . Model::marks( $chunk ) . ") AND meta_key LIKE '\\_zero\\_%' ORDER BY meta_id", $chunk ) as $r ) {
				$out[ (int) $r['post_id'] ][ (string) $r['meta_key'] ] = (string) $r['meta_value'];
			}
		}

		return $out;
	}

	/** Raw legacy meta → Zero's JS form for the target column. Absent or empty reads as null. */
	private static function decode( array $f, array $col, ?string $raw, string $at ): mixed {
		if ( null === $raw || '' === $raw ) {
			return null;
		}
		$list = static function () use ( $raw, $at ): array {
			$v = is_serialized( $raw ) ? @unserialize( $raw, array( 'allowed_classes' => false ) ) : json_decode( $raw, true );
			if ( ! is_array( $v ) ) {
				throw HttpError::invalidInput( 'stored list is not a serialized array', $at );
			}

			return array_values( array_filter( $v, static fn ( $x ) => '' !== $x && null !== $x ) );
		};
		$id   = static fn ( mixed $x ): int => is_int( $x ) || ( is_string( $x ) && ctype_digit( $x ) )
			? (int) $x
			: throw HttpError::invalidInput( 'stored id is ' . Js::jsonStringify( $x ), $at );

		return match ( $f['kind'] ) {
			'scalar' => match ( $col['type'] ) {
				'real', 'integer' => is_numeric( $raw ) ? $raw + 0 : throw HttpError::invalidInput( "stored number is '$raw'", $at ),
				default => $raw,
			},
			'boolean' => match ( $raw ) {
				'1' => true,
				'0' => false,
				default => throw HttpError::invalidInput( "stored boolean is '$raw'", $at ),
			},
			'timestamp' => $raw,
			// A stored empty array stays [] (the original read it back as []); only absent meta is null.
			'list' => $list(),
			// SCF stores an unset post_object/file field as 0.
			'media', 'reference' => $id( $raw ) ?: null,
			'mediaList' => array_map( $id, $list() ),
			default => throw new \LogicException( 'unknown legacy kind ' . $f['kind'] ),
		};
	}

	/**
	 * Every reference and media value about to be written (mapped from the original app or
	 * filled from a default) must name a live record of its target or an attachment: Zero has no
	 * dangling ids.
	 */
	private function checkReferences( Model $model, array $plan ): void {
		$w         = $this->db->wpdb();
		$resources = array_flip( array_map( static fn ( array $map ): string => $map['collection'], $model->collections ) );
		$uploads   = null;
		foreach ( $plan as $resource => $records ) {
			$map  = $model->collections[ $resource ];
			$spec = $this->schema->collection( $map['collection'] );
			foreach ( $spec['columns'] as $column => $col ) {
				$column = (string) $column;
				$target = $col['references']['collection'] ?? null;
				$media  = in_array( $col['type'], array( 'media', 'mediaList' ), true );
				if ( null === $target && ! $media ) {
					continue;
				}
				$values = array_filter( array_map( static fn ( array $record ) => $record['values'][ $column ] ?? null, $records ), static fn ( $v ) => null !== $v );
				if ( null !== $target ) {
					// One lookup per column for the values that aren't themselves being migrated.
					$planned  = $plan[ $resources[ $target ] ] ?? array();
					$existing = array_flip( $this->rowsOf( $target, array_values( array_unique( array_filter( array_map( 'intval', $values ), static fn ( int $v ) => ! isset( $planned[ $v ] ) ) ) ) ) );
					foreach ( $values as $id => $v ) {
						if ( ! isset( $planned[ (int) $v ] ) && ! isset( $existing[ (int) $v ] ) ) {
							throw new HttpError( 409, 'reference_violation', "record $id references $v, which is not a $target record", "/records/$id" . HttpError::seg( self::sourceName( $map, $column ) ) );
						}
					}
					continue;
				}
				$lists = array_map( static fn ( $v ) => 'media' === $col['type'] ? array( (int) $v ) : json_decode( (string) $v, true ), $values );
				$mimes = $this->attachmentMimes( array_merge( array(), ...array_values( $lists ) ) );
				foreach ( $lists as $id => $ids ) {
					$at = "/records/$id" . HttpError::seg( self::sourceName( $map, $column ) );
					foreach ( $ids as $i => $mid ) {
						$ptr = 'media' === $col['type'] ? $at : "$at/$i";
						if ( ! isset( $mimes[ $mid ] ) ) {
							throw HttpError::invalidInput( "record $id names media $mid, which is not an attachment", $ptr );
						}
						// The same rule a Zero write applies (Db::checkValues).
						if ( ( $col['accept'] ?? 'any' ) === 'image' && ! str_starts_with( $mimes[ $mid ], 'image/' ) ) {
							throw HttpError::invalidInput( "record $id names media $mid, which is not an image", $ptr );
						}
						// A Space-scoped original site kept upload bytes in its private storage root,
						// not in wp-content/uploads; without the original runtime WordPress can't
						// serve them. The file must be where WordPress now looks.
						// Inside the uploads directory, not merely somewhere on disk: an absolute
						// _wp_attached_file into the private root would exist but get no public URL.
						$file      = get_attached_file( (int) $mid, true );
						$uploads ??= realpath( wp_upload_dir()['basedir'] );
						$real      = is_string( $file ) ? realpath( $file ) : false;
						if ( false === $real || false === $uploads || ! str_starts_with( $real, $uploads . DIRECTORY_SEPARATOR ) || ! is_file( $real ) ) {
							throw HttpError::invalidInput( "media $mid's file isn't in this site's uploads (" . (string) get_post_meta( (int) $mid, '_wp_attached_file', true ) . '); copy the original Space\'s content-media files into wp-content/uploads first', $ptr );
						}
					}
				}
			}
		}
	}

	/**
	 * unique() columns, the title included: Zero refuses a second row with the same value, among the
	 * migrated records and against the collection's existing live rows. Values are compared by
	 * MySQL, as WpPostStore's own unique check compares them.
	 */
	private function checkUnique( Model $model, array $plan ): void {
		$w = $this->db->wpdb();
		foreach ( $plan as $resource => $records ) {
			$map  = $model->collections[ $resource ];
			$spec = $this->schema->collection( $map['collection'] );
			$live = 'p.post_type = ? AND p.' . self::LIVE;
			foreach ( $spec['columns'] as $column => $col ) {
				$column = (string) $column;
				if ( ! ( $col['unique'] ?? false ) || $column === $spec['primaryKey'] || array() === $records ) {
					continue;
				}
				$title  = $column === $spec['title'];
				$values = array();
				foreach ( $records as $id => $record ) {
					$v = $title ? $record['title'] : ( $record['values'][ $column ] ?? null );
					if ( null !== $v ) {
						$values[ $id ] = $title ? (string) $v : self::metaValue( $col, $v );
					}
				}
				if ( array() === $values ) {
					continue;
				}
				// One derived table of the planned values, joined against itself and the live rows.
				$union  = implode( ' UNION ALL ', array_fill( 0, count( $values ), 'SELECT ? AS id, ? AS v' ) );
				$params = array();
				foreach ( $values as $id => $v ) {
					array_push( $params, $id, $v );
				}
				$existing        = $title
					? "SELECT p.ID AS id, p.post_title AS v FROM `{$w->posts}` p WHERE $live"
					: "SELECT m.post_id AS id, m.meta_value AS v FROM `{$w->postmeta}` m JOIN `{$w->posts}` p ON p.ID = m.post_id WHERE m.meta_key = ? AND $live";
				$existing_params = $title ? array( $spec['wp']['postType'] ) : array( $spec['wp']['metaPrefix'] . $column, $spec['wp']['postType'] );
				// Planned records clash with an earlier planned one, or with any existing live row
				// that isn't itself being migrated (whatever its id).
				$planned = Model::marks( $values );
				$clash   = $this->db->run(
					"SELECT a.id AS id, b.id AS other FROM ($union) a JOIN ("
					. "SELECT x.id, x.v, 1 AS planned FROM ($union) x UNION ALL SELECT e.id, e.v, 0 FROM ($existing) e WHERE e.id NOT IN ($planned)"
					. ') b ON b.v = a.v AND (b.planned = 0 OR b.id < a.id) ORDER BY a.id LIMIT 1',
					array( ...$params, ...$params, ...$existing_params, ...array_keys( $values ) ),
				);
				if ( array() !== $clash ) {
					$id = (int) $clash[0]['id'];
					throw new HttpError( 409, 'unique_violation', "records {$clash[0]['other']} and $id share the unique $column value", "/records/$id" . HttpError::seg( $title ? $column : self::sourceName( $map, $column ) ) );
				}
			}
		}
	}

	/**
	 * @param list<int> $ids
	 * @return list<int> those of $ids that are live rows of $collection
	 */
	private function rowsOf( string $collection, array $ids ): array {
		$w     = $this->db->wpdb();
		$type  = $this->schema->collection( $collection )['wp']['postType'];
		$found = array();
		foreach ( array_chunk( $ids, 1000 ) as $chunk ) {
			$rows  = $this->db->run( "SELECT ID FROM `{$w->posts}` WHERE ID IN (" . Model::marks( $chunk ) . ') AND post_type = ? AND ' . self::LIVE, array( ...$chunk, $type ) );
			$found = array( ...$found, ...array_map( 'intval', array_column( $rows, 'ID' ) ) );
		}

		return $found;
	}

	/**
	 * @param list<int> $ids
	 * @return array<int, string> attachment id → mime type, for those of $ids that are attachments
	 */
	private function attachmentMimes( array $ids ): array {
		$w   = $this->db->wpdb();
		$out = array();
		foreach ( array_chunk( array_values( array_unique( $ids ) ), 1000 ) as $chunk ) {
			foreach ( $this->db->run( "SELECT ID, post_mime_type AS mime FROM `{$w->posts}` WHERE ID IN (" . Model::marks( $chunk ) . ") AND post_type = 'attachment'", $chunk ) as $r ) {
				$out[ (int) $r['ID'] ] = (string) $r['mime'];
			}
		}

		return $out;
	}

	/**
	 * @param list<int> $ids
	 * @return array<int, list<int>> post id → its revision ids, in id order (posts without revisions are absent)
	 */
	private function revisionsOf( array $ids ): array {
		$w   = $this->db->wpdb();
		$out = array();
		foreach ( array_chunk( $ids, 1000 ) as $chunk ) {
			foreach ( $this->db->run( "SELECT ID, post_parent FROM `{$w->posts}` WHERE post_parent IN (" . Model::marks( $chunk ) . ") AND post_type = 'revision' ORDER BY ID", $chunk ) as $r ) {
				$out[ (int) $r['post_parent'] ][] = (int) $r['ID'];
			}
		}

		return $out;
	}

	/** Give post $id its new post type and replace its row in the collection's shadow index. */
	private function retype( string $collection, string $postType, int $id, array $values, string $status ): void {
		$this->db->run( "UPDATE `{$this->db->wpdb()->posts}` SET post_type = ? WHERE ID = ?", array( $postType, $id ) );
		$this->db->touchPost( $id );
		$this->shadow->delete_row( $collection, $id );
		$this->shadow->insert_row( $collection, $id, $values, $status );
	}

	/** Move one record: post type, the meta rewrite on it and its revisions, and the term. */
	private function write( array $map, int $id, array $record ): void {
		$spec = $this->schema->collection( $map['collection'] );
		$w    = $this->db->wpdb();
		$this->retype( $map['collection'], $spec['wp']['postType'], $id, $record['values'], (string) ( $record['status'] ?? 'publish' ) );
		$this->replaceMeta( $spec, $map, $id, $record['values'] );
		foreach ( $record['revisions'] as $rid => $values ) {
			$this->replaceMeta( $spec, $map, $rid, $values );
		}
		// Only the collection term goes. Other terms (categories, tags) stay with the post, so
		// nothing a site assigned is lost even though the new post type doesn't show them.
		$this->db->run(
			"DELETE tr FROM `{$w->term_relationships}` tr JOIN `{$w->term_taxonomy}` tt ON tt.term_taxonomy_id = tr.term_taxonomy_id WHERE tr.object_id = ? AND tt.taxonomy = ?",
			array( $id, Model::TAXONOMY ),
		);
	}

	/** Delete exactly the legacy keys (and SCF's `_<key>` references), then write the new ones. */
	private function replaceMeta( array $spec, array $map, int $post, array $values ): void {
		$w = $this->db->wpdb();
		$this->db->touchPost( $post );
		$keys = array();
		foreach ( $map['fields'] as $f ) {
			array_push( $keys, $f['key'], '_' . $f['key'] );
		}
		// The new keys, each with its value and SCF's field-key reference, in column order.
		$rows = array();
		foreach ( $values as $column => $stored ) {
			if ( null === $stored ) {
				continue;
			}
			$name = $spec['wp']['metaPrefix'] . $column;
			array_push( $rows, array( $post, $name, self::metaValue( $spec['columns'][ $column ], $stored ) ), array( $post, '_' . $name, $spec['wp']['fieldKeyPrefix'] . $column ) );
			array_push( $keys, $name, '_' . $name );
		}
		if ( array() !== $keys ) {
			$this->db->run( "DELETE FROM `{$w->postmeta}` WHERE post_id = ? AND meta_key IN (" . Model::marks( $keys ) . ')', array( $post, ...$keys ) );
		}
		if ( array() !== $rows ) {
			$this->db->run( "INSERT INTO `{$w->postmeta}` (post_id, meta_key, meta_value) VALUES " . implode( ', ', array_fill( 0, count( $rows ), '(?, ?, ?)' ) ), array_merge( ...$rows ) );
		}
		$this->db->afterCommit( static fn () => clean_post_cache( $post ) );
	}

	/**
	 * Storage form → the meta row value WpPostStore reads: SCF's own forms (Scf::metaScalar; dates
	 * `Ymd`, timestamps `Y-m-d H:i:s`, booleans 1/0), PHP-serialized arrays for lists, and the JSON
	 * text for json columns.
	 */
	private static function metaValue( array $col, int|float|string $stored ): string {
		return match ( $col['type'] ) {
			'select' => serialize( array_values( array_map( 'strval', Schema::decode( $col, $stored ) ) ) ),
			'mediaList' => serialize( array_values( array_map( 'intval', Schema::decode( $col, $stored ) ) ) ),
			'json' => (string) $stored,
			default => Scf::metaScalar( $col, $stored ),
		};
	}

	/** @param list<int> $posts @return list<int> every term_taxonomy id they carry (collection terms, categories, tags) */
	private function collectionTerms( array $posts ): array {
		if ( array() === $posts ) {
			return array();
		}
		$w = $this->db->wpdb();

		return array_map(
			'intval',
			array_column(
				$this->db->run(
					"SELECT DISTINCT tr.term_taxonomy_id AS tt FROM `{$w->term_relationships}` tr WHERE tr.object_id IN (" . Model::marks( $posts ) . ')',
					$posts,
				),
				'tt'
			)
		);
	}

	/**
	 * Every term the migrated posts carried is recounted, because the posts stopped being native
	 * `post`s: the collection terms (which stay, for the original app's rollback) and the
	 * categories/tags still attached. Each count follows _update_post_term_count (published
	 * posts of the post types registered for the taxonomy; for zero_collection, unregistered
	 * once the original runtime is gone, native posts) but is written through the transaction's
	 * own connection, so a failed write rolls the whole migration back instead of leaving a
	 * stale count behind a committed run.
	 *
	 * @param list<int> $terms term_taxonomy ids
	 */
	private function recount( array $terms ): void {
		if ( array() === $terms ) {
			return;
		}
		$w           = $this->db->wpdb();
		$by_taxonomy = array();
		foreach ( $this->db->run( "SELECT term_taxonomy_id AS tt, term_id AS term, taxonomy FROM `{$w->term_taxonomy}` WHERE term_taxonomy_id IN (" . Model::marks( $terms ) . ')', $terms ) as $r ) {
			$by_taxonomy[ (string) $r['taxonomy'] ][ (int) $r['tt'] ] = (int) $r['term'];
		}
		foreach ( $by_taxonomy as $taxonomy => $ids ) {
			$tts    = array_keys( $ids );
			$in     = 'tr.term_taxonomy_id IN (' . Model::marks( $tts ) . ')';
			$counts = array_fill_keys( $tts, 0 );
			$add    = static function ( array $rows ) use ( &$counts ): void {
				foreach ( $rows as $r ) {
					$counts[ (int) $r['tt'] ] += (int) $r['n'];
				}
			};
			$plan   = self::countPlan( $taxonomy ) ?? throw new \LogicException( "requireKnownTermCounts refuses taxonomy $taxonomy" );
			if ( 'generic' === $plan[0] ) {
				// Generic counting: every relationship counts, and the migration keeps them all.
				$add( $this->db->run( "SELECT tr.term_taxonomy_id AS tt, COUNT(*) AS n FROM `{$w->term_relationships}` tr WHERE $in GROUP BY tr.term_taxonomy_id", $tts ) );
			} else {
				[, $types, $attachments] = $plan;
				$object                  = get_taxonomy( $taxonomy );
				$statuses                = false === $object ? array( 'publish' ) : (array) apply_filters( 'update_post_term_count_statuses', array( 'publish' ), $object );
				if ( $attachments && array() !== $statuses ) {
					// Attachments count while they or their parent have a counted status.
					$add(
						$this->db->run(
							"SELECT tr.term_taxonomy_id AS tt, COUNT(*) AS n FROM `{$w->term_relationships}` tr JOIN `{$w->posts}` p1 ON p1.ID = tr.object_id"
							. " WHERE $in AND p1.post_type = 'attachment' AND (p1.post_status IN (" . Model::marks( $statuses ) . ')'
							. " OR (p1.post_status = 'inherit' AND p1.post_parent > 0 AND (SELECT p2.post_status FROM `{$w->posts}` p2 WHERE p2.ID = p1.post_parent) IN (" . Model::marks( $statuses ) . ')))'
							. ' GROUP BY tr.term_taxonomy_id',
							array( ...$tts, ...$statuses, ...$statuses ),
						)
					);
				}
				if ( array() !== $types && array() !== $statuses ) {
					$add(
						$this->db->run(
							"SELECT tr.term_taxonomy_id AS tt, COUNT(*) AS n FROM `{$w->term_relationships}` tr JOIN `{$w->posts}` p ON p.ID = tr.object_id WHERE $in"
							. ' AND p.post_status IN (' . Model::marks( $statuses ) . ')'
							. ' AND p.post_type IN (' . Model::marks( $types ) . ')'
							. ' GROUP BY tr.term_taxonomy_id',
							array( ...$tts, ...$statuses, ...$types ),
						)
					);
				}
			}
			foreach ( $counts as $tt => $count ) {
				$this->db->run( "UPDATE `{$w->term_taxonomy}` SET count = ? WHERE term_taxonomy_id = ?", array( $count, $tt ) );
			}
		}
		$this->db->afterCommit(
			static function () use ( $by_taxonomy ): void {
				foreach ( $by_taxonomy as $taxonomy => $ids ) {
					clean_term_cache( array_values( $ids ), $taxonomy );
				}
			}
		);
	}
}
