<?php

declare(strict_types=1);
namespace SpacePress\Wp\Legacy;

use SpacePress\HttpError;
use SpacePress\Schema;
use SpacePress\Wp\Connection;
use SpacePress\Wp\PostMetaShadow;

/** Cross-prefix copies under the host's publication fence; source rows are never changed. */
final class Spacefast {

	/** The member column migrated apps read `ctx.auth.userId` from (`spacepress migrate app --users`). */
	public const SUBJECT_COLUMN = 'spacefastSubject';
	private const SUBJECT_META  = \SpacePress\Wp\WpUserStore::META . self::SUBJECT_COLUMN;
	/** Source usermeta the copier leaves behind. */
	private const UNCOPIED_META = array( Model::APP_USER_META, Users::MIGRATED_META, self::SUBJECT_META );
	/** The identity plugin's tables (`sfi_<name>` in the source, `sp_identity_<name>` in the target). */
	private const IDENTITY_TABLES = array( 'accounts', 'emails', 'providers' );

	/** @var array<string, array{fields: array<string, true>, keys: list<string>}> target table → its columns, per run */
	private array $columns = array();

	public function __construct( private readonly Connection $db, private readonly Schema $schema ) {}

	public function run( string $space, string $source, string $target, bool $dry, bool $verify = false ): array {
		if ( '' === $space || ! preg_match( '/\A[A-Za-z0-9_]{1,32}\z/', $source )
			|| $target !== 'sfz_' . substr( hash( 'sha256', $space ), 0, 24 ) . '_' || $source === $target
			|| $this->db->prefix() !== $target ) {
			throw new HttpError( 400, 'invalid_command', 'Bind WordPress to the Space target prefix before migrate-spacefast; source and target must be distinct and target must match the Space.', '/target-prefix' );
		}
		if ( $this->db->inTransaction() ) {
			throw new \LogicException( 'Spacefast migration requires its own per-group transactions' );
		}
		$lock = 'spacepress-spacefast-' . substr( hash( 'sha256', $target ), 0, 40 );
		if ( 1 !== (int) ( $this->db->run( 'SELECT GET_LOCK(?, 10) AS acquired', array( $lock ) )[0]['acquired'] ?? 0 ) ) {
			throw new HttpError( 409, 'migration_busy', 'Another Space data migration is running.' );
		}
		try {
			return $this->copy( $space, $source, $target, $dry, $verify );
		} finally {
			$this->db->run( 'SELECT RELEASE_LOCK(?)', array( $lock ) );
		}
	}

	private function copy( string $space, string $source, string $target, bool $dry, bool $verify ): array {
		$receipts              = $target . 'sp_spacefast_migrations';
		[$posts, $ids, $users] = $this->scope( $space, $source );
		if ( array() !== $ids && $this->db->run( "SELECT comment_ID FROM `{$source}comments` WHERE comment_post_ID IN ({$this->marks($ids)}) LIMIT 1", $ids ) !== array() ) {
			throw new HttpError( 409, 'sp_spacefast_unsupported_comments', 'This Space has comments; migrate-spacefast does not copy comments.', '/comments' );
		}
		if ( ! $dry && ! $verify ) {
			$this->db->run( "CREATE TABLE IF NOT EXISTS `$receipts` (space_id varchar(191) NOT NULL, table_group varchar(20) NOT NULL, completed_at bigint NOT NULL, fingerprint varchar(128) NOT NULL, PRIMARY KEY(space_id,table_group)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4" );
		}
		if ( $this->exists( $receipts ) ) {
			$this->transactional( $receipts ); }
		$groups = array(
			'posts' => array( 'posts', 'postmeta', 'terms', 'termmeta', 'term_taxonomy', 'term_relationships' ),
			'users' => array( 'users', 'usermeta' ),
		);
		foreach ( $groups as $tables ) {
			foreach ( $tables as $table ) {
				$this->transactional( $source . $table );
				$this->transactional( $target . $table ); }
		}
		foreach ( self::IDENTITY_TABLES as $table ) {
			if ( array() !== $users && $this->exists( $source . 'sfi_' . $table ) ) {
				$this->transactional( $source . 'sfi_' . $table );
				$this->transactional( $target . 'sp_identity_' . $table );
			}
		}
		$report = array(
			'space'        => $space,
			'sourcePrefix' => $source,
			'targetPrefix' => $target,
			'dryRun'       => $dry,
			'groups'       => array(),
		);
		foreach ( array( 'posts', 'users' ) as $group ) {
			try {
				$report['groups'][ $group ] = $this->db->transaction(
					function () use ( $space, $source, $target, $dry, $verify, $group, $receipts ) {
						$stored                = $this->exists( $receipts ) ? $this->db->run( "SELECT fingerprint FROM `$receipts` WHERE space_id=? AND table_group=?" . ( $verify ? '' : ' FOR UPDATE' ), array( $space, $group ) ) : array();
						[$posts, $ids, $users] = $this->scope( $space, $source );
						// A users receipt written before the candidate carried subjects would otherwise hide
						// that no subject was copied, and every ctx.auth.userId would silently read wp:<id>.
						// Checked before the fingerprint, so a stale receipt reports what it is missing.
						$missing = 'users' === $group && array() !== $stored ? $this->uncopiedSubjects( $space, $source, $target, $users ) : array();
						if ( $verify ) {
							$fingerprint = $stored[0]['fingerprint'] ?? null;
							$current     = $this->fingerprint( $this->sourceRows( $group, $space, $source, $posts, $users ) );
							$status      = match ( true ) {
								null === $fingerprint => 'missing',
								array() !== $missing => 'incomplete',
								hash_equals( $fingerprint, $current ) => 'verified',
								default => 'drifted',
							};
							return array(
								'status'  => $status,
								'stored'  => $fingerprint,
								'current' => $current,
							);
						}
						if ( array() !== $missing ) {
							throw new HttpError( 409, 'sp_spacefast_subjects_missing', "Users were copied before this candidate carried Space Users subjects. Restore the target's users and usermeta from the backup taken before the copy, delete the `$receipts` row for space_id '$space' and table_group 'users', and rerun.", '/users/' . $missing[0] );
						}
						if ( array() !== $stored ) {
							return array(
								'copied' => 0,
								'status' => 'already-migrated',
							);
						}
						// One read of the source rows: the receipt's fingerprint and the copy share it.
						$rows    = $this->sourceRows( $group, $space, $source, $posts, $users );
						$current = $this->fingerprint( $rows );
						$count   = match ( $group ) {
							'posts' => $this->posts( $target, $posts, $ids, $rows ),
							'users' => $this->users( $source, $target, $users, $rows ),
						};
						if ( $dry ) {
							throw new DryRun(
								array(
									'copied' => $count,
									'status' => 'dry-run',
								)
							); }
						$this->db->run( "INSERT INTO `$receipts` (space_id,table_group,completed_at,fingerprint) VALUES (?,?,?,?)", array( $space, $group, time(), $current ) );
						return array(
							'copied' => $count,
							'status' => 'copied',
						);
					}
				);
			} catch ( DryRun $rollback ) {
				$report['groups'][ $group ] = $rollback->report; }
		}
		if ( $verify && array_filter( $report['groups'], static fn ( $g ) => 'verified' !== $g['status'] ) !== array() ) {
			throw new SpacefastDrift( $report['groups'] );
		}
		return $verify ? array( 'groups' => $report['groups'] ) : $report;
	}

	private function scope( string $space, string $source ): array {
		$seed  = array_map( 'intval', array_column( $this->db->run( "SELECT DISTINCT post_id FROM `{$source}postmeta` WHERE meta_key=? AND meta_value=?", array( Model::SPACE_META, $space ) ), 'post_id' ) );
		$posts = array() === $seed ? array() : $this->db->run( "SELECT * FROM `{$source}posts` WHERE ID IN ({$this->marks($seed)}) OR (post_parent IN ({$this->marks($seed)}) AND post_type IN ('revision','attachment')) ORDER BY ID", array( ...$seed, ...$seed ) );
		$ids   = array_column( $posts, 'ID' );
		$users = array_map( 'intval', array_column( $this->db->run( "SELECT DISTINCT user_id FROM `{$source}usermeta` WHERE meta_key=? AND meta_value=?", array( Model::APP_USER_META, $space ) ), 'user_id' ) );
		$users = array_values( array_unique( array( ...$users, ...array_filter( array_map( 'intval', array_column( $posts, 'post_author' ) ) ) ) ) );
		return array( $posts, $ids, $users );
	}

	/** Every source row a group copies (or reads), keyed by table. */
	private function sourceRows( string $group, string $space, string $source, array $posts, array $users ): array {
		return match ( $group ) {
			'posts' => $this->postRows( $source, $posts ),
			'users' => $this->userRows( $source, $users ) + $this->subjectRows( $source, $space, $users ),
		};
	}

	/**
	 * Digest of every source row a group copies, so --verify sees any change to copied data.
	 * Rows are hashed as an order-independent multiset per table, with values as stored bytes.
	 */
	private function fingerprint( array $tables ): string {
		$digest = hash_init( 'sha256' );
		foreach ( $tables as $table => $rows ) {
			// serialize() keeps binary columns (account IDs and hashes) byte-exact; drivers differ on int/string.
			$lines = array_map( static fn ( array $row ) => serialize( array_map( static fn ( $v ) => null === $v ? null : (string) $v, $row ) ), $rows );
			sort( $lines, SORT_STRING );
			hash_update( $digest, $table . "\n" . count( $lines ) . "\n" . implode( "\n", $lines ) . "\n" );
		}
		return hash_final( $digest );
	}

	/** The source rows the posts group copies, keyed by table. */
	private function postRows( string $source, array $posts ): array {
		$ids           = array_column( $posts, 'ID' );
		$relationships = $this->rows( $source . 'term_relationships', 'object_id', $ids );
		$taxonomies    = $this->rows( $source . 'term_taxonomy', 'term_taxonomy_id', array_column( $relationships, 'term_taxonomy_id' ) );
		do {
			$parents    = array_values( array_diff( array_filter( array_column( $taxonomies, 'parent' ) ), array_column( $taxonomies, 'term_id' ) ) );
			$ancestors  = $this->rows( $source . 'term_taxonomy', 'term_id', $parents );
			$taxonomies = array( ...$taxonomies, ...$ancestors );
		} while ( array() !== $ancestors );
		$terms = $this->rows( $source . 'terms', 'term_id', array_column( $taxonomies, 'term_id' ) );
		return array(
			'posts'              => $posts,
			'postmeta'           => $this->rows( $source . 'postmeta', 'post_id', $ids ),
			'term_relationships' => $relationships,
			'term_taxonomy'      => $taxonomies,
			'terms'              => $terms,
			'termmeta'           => $this->rows( $source . 'termmeta', 'term_id', array_column( $terms, 'term_id' ) ),
		);
	}

	/** The source rows the users group copies (or reads, for verified emails), keyed by table. */
	private function userRows( string $source, array $ids ): array {
		$tables = array(
			'users'    => $this->rows( $source . 'users', 'ID', $ids ),
			'usermeta' => array_values( array_filter( $this->rows( $source . 'usermeta', 'user_id', $ids ), static fn ( $row ) => ! in_array( $row['meta_key'], self::UNCOPIED_META, true ) ) ),
		);
		foreach ( self::IDENTITY_TABLES as $table ) {
			$tables[ 'sfi_' . $table ] = $this->identityRows( $source, $table, $ids ); }
		return $tables;
	}

	/**
	 * The Space Users subjects the users group copies, as a table of their own. Absent when there
	 * are none, so a Space without subjects hashes exactly as it did before subjects were copied.
	 */
	private function subjectRows( string $source, string $space, array $ids ): array {
		$rows = array();
		foreach ( $this->subjects( $source, $space, $ids ) as $id => $subject ) {
			$rows[] = array(
				'user_id' => $id,
				'subject' => $subject,
			); }
		return array() === $rows ? array() : array( 'subjects' => $rows );
	}

	private function identityRows( string $source, string $table, array $ids ): array {
		return $this->exists( $source . 'sfi_' . $table ) ? $this->rows( $source . 'sfi_' . $table, 'wp_user_id', $ids ) : array();
	}

	private function posts( string $target, array $posts, array $ids, array $rows ): int {
		if ( array() === $ids ) {
			return 0; }
		['postmeta' => $postmeta, 'term_relationships' => $relationships, 'term_taxonomy' => $taxonomies, 'terms' => $terms, 'termmeta' => $termmeta] = $rows;
		// Each post's collection: its zero_collection term's resource meta. Indexed by id (as strings:
		// database ids arrive as integers or decimal strings), visited in the same order as a nested
		// scan, so the last matching row still wins.
		$terms_of = array();
		foreach ( $taxonomies as $taxonomy ) {
			if ( Model::TAXONOMY === $taxonomy['taxonomy'] ) {
				$terms_of[ (string) $taxonomy['term_taxonomy_id'] ][] = (string) $taxonomy['term_id']; }
		}
		$resources_of = array();
		foreach ( $termmeta as $meta ) {
			if ( Model::RESOURCE_META === $meta['meta_key'] ) {
				$resources_of[ (string) $meta['term_id'] ][] = $meta['meta_value']; }
		}
		$resources = array();
		foreach ( $relationships as $relationship ) {
			foreach ( $terms_of[ (string) $relationship['term_taxonomy_id'] ] ?? array() as $term ) {
				foreach ( $resources_of[ $term ] ?? array() as $resource ) {
					$resources[ $relationship['object_id'] ] = $resource; }
			}
		}
		$targets = Model::targets( $this->schema );
		// Each post's meta rows, by index into $postmeta, so the loop below rewrites them in place.
		$meta_of = array();
		foreach ( $postmeta as $i => $field ) {
			$meta_of[ (string) $field['post_id'] ][] = $i;
		}
		$id_set         = array_flip( array_map( 'strval', $ids ) );
		$shadow_entries = array();
		foreach ( $posts as &$post ) {
			if ( 'attachment' === $post['post_type'] ) {
				continue; }
			if ( ! in_array( $post['post_type'], array( 'post', 'revision' ), true ) ) {
				throw Model::refuse( '/records/' . $post['ID'], 'only posts, revisions and attachments can be copied; port pages separately' );
			}
			$is_live_post = 'post' === $post['post_type'];
			$original     = 'revision' === $post['post_type'] ? $post['post_parent'] : $post['ID'];
			$resource     = $resources[ $original ] ?? 'posts';
			$spec         = isset( $targets[ $resource ] ) ? $this->schema->collection( $targets[ $resource ] ) : null;
			if ( ! isset( $spec['wp']['postType'] ) ) {
				throw Model::refuse( '/records/' . $post['ID'], "post collection $resource has no candidate mapping" ); }
			if ( $is_live_post ) {
				$post['post_type'] = $spec['wp']['postType']; }
			$values      = array( 'id' => (int) $post['ID'] );
			$stored_meta = array();
			foreach ( Model::NATIVE_COLUMNS as $designation => $native ) {
				$column = $spec[ $designation ] ?? null;
				if ( null === $column ) {
					continue; }
				$definition        = $spec['columns'][ $column ];
				$value             = Schema::normalize( $definition, $post[ $native ], $column, '/records/' . $post['ID'] . '/' . $column );
				$values[ $column ] = $value;
			}
			$prefix = '_zero_' . $resource . '_';
			foreach ( $meta_of[ (string) $post['ID'] ] ?? array() as $i ) {
				$field = &$postmeta[ $i ];
				if ( ! str_starts_with( $field['meta_key'], $prefix ) ) {
					continue; }
				$column = substr( $field['meta_key'], strlen( $prefix ) );
				if ( ! isset( $spec['columns'][ $column ] ) && isset( $spec['columns'][ $column . 'Id' ]['references'] ) ) {
					$column .= 'Id'; }
				if ( ! isset( $spec['columns'][ $column ] ) ) {
					throw Model::refuse( '/records/' . $post['ID'] . '/' . $column, 'legacy field has no candidate column' ); }
				if ( in_array( $column, array( $spec['title'] ?? null, $spec['content'] ?? null, $spec['slug'] ?? null ), true ) ) {
					continue; }
				$def   = $spec['columns'][ $column ];
				$value = maybe_unserialize( $field['meta_value'] );
				if ( ( $def['type'] ?? '' ) === 'boolean' ) {
					if ( ! in_array( $value, array( '1', 'true', 1, true, '0', 'false', 0, false, '' ), true ) ) {
						throw Model::refuse( '/records/' . $post['ID'] . '/' . $column, 'invalid legacy boolean' ); }
					$value = in_array( $value, array( '1', 'true', 1, true ), true );
				}
				if ( in_array( $def['type'] ?? '', array( 'integer', 'real' ), true ) && is_numeric( $value ) ) {
					$value = 'integer' === $def['type'] ? (int) $value : (float) $value; }
				$value                  = Schema::normalize( $def, $value, $column, '/records/' . $post['ID'] . '/' . $column );
				$values[ $column ]      = $value;
				if ( null !== $value && isset( $def['references'] ) && ! isset( $id_set[ (string) $value ] ) ) {
					throw Model::refuse( '/records/' . $post['ID'] . '/' . $column, 'reference leaves the migrated Space' );
				}
				$stored                 = Schema::store( $def, $value );
				$field['meta_key']      = 'sp_' . $column;
				$field['meta_value']    = $stored;
				$stored_meta[ $column ] = $stored;
			}
			unset( $field );
			$data = $values + array_fill_keys( array_keys( $spec['columns'] ), null );
			foreach ( $values as $column => $value ) {
				Schema::checkRules(
					$spec['columns'][ $column ],
					$value,
					$column,
					'/records/' . $post['ID'] . '/' . $column,
					array(
						'data' => $data,
						'user' => null,
					),
					$spec['columns']
				);
			}
			if ( $is_live_post ) {
				$shadow_entries[] = array( $targets[ $resource ], (int) $post['ID'], $stored_meta, (string) $post['post_status'] );
			}
		}
		unset( $post );
		$count = 0;
		foreach ( array(
			'terms'              => $terms,
			'term_taxonomy'      => $taxonomies,
			'termmeta'           => $termmeta,
			'posts'              => $posts,
			'postmeta'           => $postmeta,
			'term_relationships' => $relationships,
		) as $table => $rows ) {
			foreach ( $rows as $row ) {
				$count += $this->insert( $target . $table, $row ); }
		}
		if ( array() !== $shadow_entries ) {
			$shadow = new PostMetaShadow( $this->db, $this->schema );
			foreach ( $shadow_entries as [$collection, $post_id, $stored_meta, $post_status] ) {
				$shadow->delete_row( $collection, $post_id );
				$shadow->insert_row( $collection, $post_id, $stored_meta, $post_status );
			}
		}
		return $count;
	}

	private function users( string $source, string $target, array $ids, array $rows ): int {
		$count = 0;
		// Each user's primary email when it is verified, which becomes user_email.
		$verified = array();
		if ( array() !== $ids && $this->exists( $source . 'sfi_accounts' ) ) {
			foreach ( $this->db->run( "SELECT a.wp_user_id,e.normalized,e.verified_at FROM `{$source}sfi_accounts` a JOIN `{$source}sfi_emails` e ON e.id=a.primary_email_id AND e.wp_user_id=a.wp_user_id WHERE a.wp_user_id IN ({$this->marks($ids)})", $ids ) as $email ) {
				$verified[ (string) $email['wp_user_id'] ] ??= (int) $email['verified_at'] > 0 ? $email['normalized'] : false;
			}
		}
		// Identity versions with fixed-cost verification must know imported hash profiles
		// before the first sign-in, including a sign-in for a missing account.
		$remember = is_callable( array( \SpacePress\Identity\Accounts::class, 'rememberPasswordHash' ) );
		foreach ( $rows['users'] as $row ) {
			$email = $verified[ (string) $row['ID'] ] ?? false;
			if ( false !== $email ) {
				$row['user_email'] = $email; }
			$count += $this->insert( $target . 'users', $row );
			if ( $remember ) {
				$this->db->touchOption( 'sp_identity_password_profiles' );
				\SpacePress\Identity\Accounts::rememberPasswordHash( $row['user_pass'] );
			}
		}
		foreach ( $this->rows( $source . 'usermeta', 'user_id', $ids ) as $row ) {
			if ( str_starts_with( $row['meta_key'], $source ) ) {
				$row['meta_key'] = $target . substr( $row['meta_key'], strlen( $source ) ); }
			if ( in_array( $row['meta_key'], self::UNCOPIED_META, true ) ) {
				continue; }
			$count += $this->insert( $target . 'usermeta', $row );
		}
		// 0.8 handlers saw a Space User as its random `usr_` subject. A migrated app reads it back from
		// the member's hidden `spacefastSubject` column, so rows owned by that subject keep their owner.
		if ( $this->carriesSubjects() ) {
			foreach ( array_column( $rows['subjects'] ?? array(), 'subject', 'user_id' ) as $id => $subject ) {
				$existing = $this->db->run( "SELECT meta_value FROM `{$target}usermeta` WHERE user_id=? AND meta_key=? FOR UPDATE", array( $id, self::SUBJECT_META ) );
				$stored   = array() === $existing ? null : (string) $existing[0]['meta_value'];
				if ( null !== $stored && $stored !== $subject ) {
					throw new HttpError( 409, 'sp_spacefast_conflict', "Target user $id already has a different Space subject; nothing in this group was committed.", '/users/' . $id ); }
				if ( null === $stored ) {
					$this->db->run( "INSERT INTO `{$target}usermeta` (user_id, meta_key, meta_value) VALUES (?, ?, ?)", array( $id, self::SUBJECT_META, $subject ) );
					++$count;
				}
			}
		}
		foreach ( self::IDENTITY_TABLES as $table ) {
			foreach ( $rows[ 'sfi_' . $table ] as $row ) {
				$count += $this->insert( $target . 'sp_identity_' . $table, $row ); }
		}
		return $count;
	}

	private function insert( string $table, array $row ): int {
		// The target tables don't change during a run: read each one's columns once.
		if ( ! isset( $this->columns[ $table ] ) ) {
			$columns                 = $this->db->run( "SHOW COLUMNS FROM `$table`" );
			$this->columns[ $table ] = array(
				'fields' => array_fill_keys( array_column( $columns, 'Field' ), true ),
				'keys'   => array_column( array_filter( $columns, static fn ( $c ) => 'PRI' === $c['Key'] ), 'Field' ),
			);
		}
		['fields' => $fields, 'keys' => $keys] = $this->columns[ $table ];
		$names                                 = array_keys( $row );
		if ( array_diff_key( $row, $fields ) !== array() || array() === $keys ) {
			throw Model::refuse( '/tables/' . $table, 'source and target columns do not match' ); }
		$where    = implode( ' AND ', array_map( static fn ( $key ) => "`$key` <=> ?", $keys ) );
		$existing = $this->db->run( "SELECT * FROM `$table` WHERE $where FOR UPDATE", array_map( static fn ( $key ) => $row[ $key ], $keys ) );
		if ( array() !== $existing ) {
			foreach ( $row as $key => $value ) {
				if ( ( null === $existing[0][ $key ] ) !== ( null === $value ) || (string) $existing[0][ $key ] !== (string) $value ) {
					throw new HttpError( 409, 'sp_spacefast_conflict', "Target row conflicts in $table; nothing in this group was committed.", '/tables/' . $table ); }
			}
			return 0;
		}
		$this->db->run( "INSERT INTO `$table` (`" . implode( '`,`', $names ) . "`) VALUES ({$this->marks($names)})", array_values( $row ) );
		return 1;
	}

	/** Space Users subjects, keyed by user ID, from the source site's options. */
	private function subjects( string $source, string $space, array $ids ): array {
		if ( array() === $ids ) {
			return array(); }
		$names = array_map( static fn ( $id ) => 'spacefast_app_subject_' . (int) $id . '_' . $space, $ids );
		$out   = array();
		foreach ( $this->db->run( "SELECT option_name, option_value FROM `{$source}options` WHERE option_name IN ({$this->marks($names)})", $names ) as $row ) {
			if ( preg_match( '/\Ausr_[a-f0-9]{64}\z/', (string) $row['option_value'] ) !== 1 ) {
				throw Model::refuse( '/options/' . $row['option_name'], 'Space Users subject is not usr_<64 hex>' );
			}
			$out[ (int) substr( $row['option_name'], strlen( 'spacefast_app_subject_' ) ) ] = (string) $row['option_value'];
		}
		ksort( $out );
		return $out;
	}

	/** User IDs whose source subject is absent from the target, when the candidate carries subjects. */
	private function uncopiedSubjects( string $space, string $source, string $target, array $ids ): array {
		if ( ! $this->carriesSubjects() ) {
			return array(); }
		$subjects = $this->subjects( $source, $space, $ids );
		$stored   = array();
		if ( array() !== $subjects ) {
			$users = array_keys( $subjects );
			foreach ( $this->db->run( "SELECT user_id, meta_value FROM `{$target}usermeta` WHERE meta_key=? AND user_id IN ({$this->marks($users)}) ORDER BY umeta_id", array( self::SUBJECT_META, ...$users ) ) as $row ) {
				$stored[ (int) $row['user_id'] ] ??= (string) $row['meta_value']; }
		}
		$missing = array();
		foreach ( $subjects as $id => $subject ) {
			if ( ( $stored[ $id ] ?? null ) !== $subject ) {
				$missing[] = $id; }
		}
		return $missing;
	}

	/** True when the candidate's member projection declares the migrated subject column. */
	private function carriesSubjects(): bool {
		$collection = $this->schema->auth()['collection'] ?? null;
		return null !== $collection && isset( $this->schema->collection( $collection )['columns'][ self::SUBJECT_COLUMN ] );
	}

	private function marks( array $values ): string {
		return implode( ',', array_fill( 0, count( $values ), '?' ) ); }
	private function rows( string $table, string $key, array $ids ): array {
		return array() === $ids ? array() : $this->db->run( "SELECT * FROM `$table` WHERE `$key` IN ({$this->marks($ids)})", $ids ); }
	private function exists( string $table ): bool {
		return $this->db->hasTable( $table, true ); }
	private function transactional( string $table ): void {
		$row = $this->db->run( 'SELECT ENGINE FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME=?', array( $table ) );
		if ( ( $row[0]['ENGINE'] ?? '' ) !== 'InnoDB' ) {
			throw Model::refuse( '/tables/' . $table, 'migration requires existing InnoDB source and target tables' ); }
	}
}

final class SpacefastDrift extends HttpError {

	public function __construct( public readonly array $groups ) {
		parent::__construct( 409, 'sp_spacefast_drift', 'Source data differs from the migration receipts.', '/groups' );
	}
}
