<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\ColumnRef;
use SpacePress\Dialect;
use SpacePress\HttpError;
use SpacePress\Schema;
use SpacePress\Source;
use SpacePress\Store;

/**
 * The `auth: true` collection on WordPress (§6.2): its rows ARE WordPress users, so every other
 * plugin sees members as normal users. `id` ↔ `wp_users.ID`, `email` ↔ `user_email`, `name` ↔
 * `display_name` (when the collection has a `name` column), `role` ↔ the WP role
 * (`admin` = administrator, `guest` = sp_guest), `suspendedAt` from spacepress-identity's account
 * status; every other column is usermeta `sp_<col>`. The password never touches this store: it
 * goes through `wp_set_password` (PendingPassword).
 */
final class WpUserStore implements Store {

	use ConnectionStore;

	public function readGuards( string $collection, \SpacePress\Viewer $viewer, bool $forSelect = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return array();
	}

	/**
	 * WordPress's Users screen shows every user's email to whoever may list users, so for them a
	 * taken email is nothing new. Only `email`: usermeta columns are not on that screen. Not on a
	 * network, where the screen lists one site's users and the email is unique across all of them
	 * (a super admin sees them all). Not for a scoped application password, which can't create
	 * users or change its own email ({@see AgentScope}).
	 */
	public function showsUnique( string $collection, string $column, \SpacePress\Viewer $viewer ): bool {
		$id = (int) ( $viewer->user['id'] ?? 0 );

		return 'email' === $column && $id > 0 && user_can( $id, 'list_users' )
			&& ( ! is_multisite() || is_super_admin( $id ) )
			&& AgentScope::current() === null;
	}

	public const META   = 'sp_';
	private const ROLES = array(
		'guest'      => 'sp_guest',
		'subscriber' => 'subscriber',
		'author'     => 'author',
		'editor'     => 'editor',
		'admin'      => 'administrator',
	);
	/** @var array<string, Source> */
	private array $sources = array();

	public function __construct(
		private readonly Connection $db,
		private readonly Schema $schema,
		private readonly Dialect $dialect,
		private readonly WpTableStore $tables,
	) {
	}

	/**
	 * wp-admin's profile screens edit the usermeta columns through one SCF field group located on
	 * every user form (§6.2). Field names are the usermeta keys, so SCF and SpacePress share the values.
	 */
	public static function registerFields( Schema $schema ): void {
		$collection = $schema->auth()['collection'] ?? null;
		if ( null === $collection || ! function_exists( 'acf_add_local_field_group' ) ) {
			return;
		}
		$spec   = $schema->collection( $collection );
		$fields = array();
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			// Scalar columns, whose SCF form this store reads and writes, and group/repeater/blocks
			// columns, which ProfileForm reads and writes through SpacePress (json and media lists stay
			// API-only on user forms).
			if ( ! self::onProfile( $col, $def ) ) {
				continue;
			}
			// showIf (§4.3) works as on posts: rules on watched fields live, rules on core user
			// columns or unwatched types settled against the saved member when the profile renders.
			$fields[] = array( 'sp_member' => true ) + Scf::fieldFor( $schema, 'field_sp_member_' . $col, self::META . $col, $col, $def, $spec );
		}
		acf_add_local_field_group(
			array(
				'key'      => 'group_sp_' . $collection,
				'title'    => (string) ( $schema->collection( $collection )['label'] ?? $collection ),
				'fields'   => $fields,
				'location' => array(
					array(
						array(
							'param'    => 'user_form',
							'operator' => '==',
							'value'    => 'all',
						),
					),
				),
				'active'   => true,
			)
		);
	}

	/**
	 * WordPress users created outside SpacePress (hosted sign-up, wp-admin, other plugins) get the member
	 * columns' declared defaults, as a SpacePress create would give them (§6.2: rows are users).
	 */
	public static function fillDefaults( Schema $schema, int $userId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		\SpacePress\Js::atInstant( static fn () => self::fill_defaults_at( $schema, $userId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private static function fill_defaults_at( Schema $schema, int $userId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$collection = $schema->auth()['collection'] ?? null;
		if ( null === $collection ) {
			return;
		}
		foreach ( $schema->collection( $collection )['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( ( $def['system'] ?? false ) || ! isset( $def['default'] ) || in_array( $col, array( 'id', 'email', 'name' ), true )
				|| metadata_exists( 'user', $userId, self::META . $col ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				continue;
			}
			$stored = Schema::store( $def, Schema::generate( $def['default'], $def ) );
			if ( null === $stored ) {
				continue;
			}
			$value = self::metaForm( $def, $stored );
			update_user_meta( $userId, self::META . $col, wp_slash( $value ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
	}

	/** Storage form (§3.4) → the usermeta value SCF's own field would keep. */
	public static function metaForm( array $def, int|float|string $stored ): mixed {
		return match ( $def['type'] ?? '' ) {
			'select' => json_decode( (string) $stored, true ),   // an array; WordPress serializes it
			'boolean' => $stored ? '1' : '0',
			'timestamp' => substr( (string) $stored, 0, 10 ) . ' ' . substr( (string) $stored, 11, 8 ),
			'date' => str_replace( '-', '', (string) $stored ),
			default => is_float( $stored ) ? \SpacePress\Js::numStr( $stored ) : (string) $stored,
		};
	}

	public const ROLE_META           = 'sp_role';
	public const ROLE_VERSION_OPTION = 'sp_role_mapping_version';
	/** Bumped whenever WpAuth::map() changes so runtime-only upgrades recompute stored `sp_role` once. */
	public const ROLE_VERSION = 2;

	/**
	 * The ladder role every member row, filter and access rule reads: kept in `sp_role` usermeta
	 * and recomputed from WP_User::has_cap (WordPress's own ordered role/capability merge, exactly
	 * what authentication uses) whenever a user's roles or capabilities change.
	 *
	 * Returns true once the stored `sp_role` matches the mapped role (or the user no longer exists),
	 * and false if persistence failed so bulk backfills never mark stale roles current.
	 */
	public static function syncRole( int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$user = get_userdata( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! $user instanceof \WP_User ) {
			return true;
		}
		$expected = WpAuth::map( $user )['role'];
		$written  = update_user_meta( $userId, self::ROLE_META, $expected ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( false !== $written ) {
			return true;
		}
		// `update_user_meta()` returns false both when the value already matched and when the DB
		// write failed; compare against a fresh read to distinguish no-op from failure.
		wp_cache_delete( $userId, 'user_meta' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return get_user_meta( $userId, self::ROLE_META, true ) === $expected; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** Whether every user's stored `sp_role` reflects the current `WpAuth::map()` version. */
	public static function rolesCurrent( bool $fresh = false ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $fresh ) {
			wp_cache_delete( self::ROLE_VERSION_OPTION, 'options' );
		}

		return (int) get_option( self::ROLE_VERSION_OPTION, 0 ) >= self::ROLE_VERSION;
	}

	/** Record that stored `sp_role` values match the current `WpAuth::map()` version. */
	public static function markRolesCurrent(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		update_option( self::ROLE_VERSION_OPTION, self::ROLE_VERSION, true );
	}

	/** Recompute stored `sp_role` for all existing users and record the current mapping version. */
	public static function syncAllRoles(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::each_user(
			static function ( int $id ): void {
				if ( ! self::syncRole( $id ) ) {
					throw new \RuntimeException( 'Failed to synchronize sp_role for user #' . $id );
				}
			}
		);
		self::markRolesCurrent();
	}

	/** Run $fn for every user ID, priming user rows and usermeta in batches instead of two queries per user. */
	private static function each_user( callable $fn ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match the file's callback parameter name.
		$ids = get_users(
			array(
				'fields' => 'ID',
				'number' => -1,
			)
		);
		foreach ( array_chunk( array_map( 'intval', $ids ), 500 ) as $chunk ) {
			cache_users( $chunk );
			array_walk( $chunk, static fn ( int $id ) => $fn( $id ) );
		}
	}

	/** Keep `sp_role` current: role changes, capability edits, new users; backfill on activation. */
	public static function trackRoles(): void {
		$sync = static fn ( $userId ) => self::syncRole( (int) $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'set_user_role', $sync );
		add_action( 'add_user_role', $sync );
		add_action( 'remove_user_role', $sync );
		add_action( 'user_register', $sync, 20 );
		add_action( 'profile_update', $sync );
		// Direct capability edits write wp_capabilities; follow that meta key on any write path.
		$onMeta = static function ( $metaId, $userId, $key ) use ( $sync ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( str_ends_with( (string) $key, 'capabilities' ) ) {
				$sync( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
		};
		add_action( 'added_user_meta', $onMeta, 10, 3 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'updated_user_meta', $onMeta, 10, 3 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'deleted_user_meta', $onMeta, 10, 3 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- remove_all_caps().
		// A role definition changed (add_cap/remove_cap on a role, add_role/remove_role): every user's
		// ladder role may have moved. WP_Roles::$role_key, without building WP_Roles before core does.
		$roles    = $GLOBALS['wpdb']->get_blog_prefix() . 'user_roles';
		$everyone = static fn () => self::each_user( $sync );
		add_action( "update_option_$roles", $everyone );
	}

	/**
	 * Whether a member column is an SCF field on profile forms: scalar usermeta columns this store
	 * reads and writes in SCF's form, and group/repeater/blocks columns (ProfileForm, through SpacePress).
	 * Core user columns, system columns, references, json and media lists stay API-only there
	 * (ConditionalLogic settles rules on them against the saved member).
	 */
	public static function onProfile( string $col, array $def ): bool {
		return ! in_array( $col, array( 'id', 'email', 'name' ), true ) && ! ( $def['system'] ?? false ) && ! isset( $def['references'] )
			&& in_array( $def['type'], array( 'text', 'integer', 'real', 'boolean', 'select', 'email', 'url', 'date', 'timestamp', 'richText', 'group', 'repeater', 'blocks' ), true );
	}

	public static function wpRole( string $role ): string {
		return self::ROLES[ $role ] ?? 'subscriber';
	}

	/** The SpacePress role a WordPress role maps to, or null for any other role (including contributor). */
	public static function firstRole( string $wpRole ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return array_search( $wpRole, self::ROLES, true ) ?: null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.Operators.DisallowShortTernary.Found -- Preserve the existing PHP variable name. Keep the existing falsey fallback.
	}

	/** A member's login, as core's `username` asks (SpacePress generates one otherwise). Validated as core does. */
	public static function setLogin( Connection $db, int $id, string $login ): void {
		$login = sanitize_user( $login, true );
		if ( '' === $login || ! validate_username( $login ) || mb_strlen( $login ) > 60 ) {
			throw \SpacePress\HttpError::invalidInput( 'This username is invalid because it uses illegal characters', '/username' );
		}
		$owner = username_exists( $login );
		if ( false !== $owner && (int) $owner !== $id ) {
			throw new \SpacePress\HttpError( 409, 'unique_violation', 'Sorry, that username already exists!', '/username' );
		}
		$wpdb = $db->wpdb();
		// An author slug unique among users, with core's own `-2` suffixes (wp_insert_user's rule).
		$base     = mb_substr( sanitize_title( $login ), 0, 50 );
		$nicename = $base;
		if ( $db->run( "SELECT ID FROM `{$wpdb->users}` WHERE user_nicename = ? AND ID <> ? LIMIT 1", array( $base, $id ) ) !== array() ) {
			$prefix_cap = 500;
			$prefix     = mb_strlen( $base ) <= 45 ? $base . '-' : mb_substr( $base, 0, 45 );
			$rows       = $db->run(
				"SELECT user_nicename FROM `{$wpdb->users}` WHERE user_nicename LIKE ? AND ID <> ? LIMIT " . $prefix_cap,
				array( $wpdb->esc_like( $prefix ) . '%', $id )
			);
			$taken      = array();
			foreach ( $rows as $row ) {
				if ( isset( $row['user_nicename'] ) ) {
					$taken[ strtolower( (string) $row['user_nicename'] ) ] = true;
				}
			}
			$exhaustive = count( $rows ) < $prefix_cap;
			for ( $n = 2; ; $n++ ) {
				$candidate = mb_substr( $base, 0, 49 - strlen( (string) $n ) ) . '-' . $n;
				if ( isset( $taken[ strtolower( $candidate ) ] ) ) {
					continue;
				}
				if ( $exhaustive || $db->run( "SELECT ID FROM `{$wpdb->users}` WHERE user_nicename = ? AND ID <> ? LIMIT 1", array( $candidate, $id ) ) === array() ) {
					$nicename = $candidate;
					break;
				}
			}
		}
		$db->run( "UPDATE `{$wpdb->users}` SET user_login = ?, user_nicename = ? WHERE ID = ?", array( $login, $nicename, $id ) );
		clean_user_cache( $id );
	}

	/** Before a member's delete: their posts go to $to (core's `reassign`), not to no one. */
	public static function reassignPosts( Connection $db, int $from, int $to ): void {
		$wpdb  = $db->wpdb();
		$posts = array_map( 'intval', array_column( $db->run( "SELECT ID FROM `{$wpdb->posts}` WHERE post_author = ?", array( $from ) ), 'ID' ) );
		if ( array() === $posts ) {
			return;
		}
		$db->run( "UPDATE `{$wpdb->posts}` SET post_author = ? WHERE post_author = ?", array( $to, $from ) );
		foreach ( $posts as $post ) {
			$db->touchPost( $post );
			clean_post_cache( $post );
		}
	}

	public function source( string $collection ): Source {
		return $this->sources[ $collection ] ??= $this->build( $collection );
	}

	private function build( string $collection ): Source {
		$spec         = $this->schema->collection( $collection );
		$wpdb         = $this->db->wpdb();
		$meta         = static fn ( string $key ) => "LEFT JOIN `{$wpdb->usermeta}` {j} ON {j}.user_id = {a}.ID AND {j}.meta_key = '" . addslashes( $key ) . "'";
		$v            = "NULLIF({j}.meta_value, '')";
		$capabilities = $wpdb->get_blog_prefix() . 'capabilities';
		// A user without sp_role yet (created before tracking) reads as subscriber until backfilled.
		$role   = "COALESCE({j}.meta_value, 'subscriber')";
		$status = $wpdb->prefix . 'sp_identity_accounts';
		$refs   = array();
		foreach ( $spec['columns'] as $col => $def ) {
			$col          = (string) $col;
			$refs[ $col ] = match ( true ) {
				$col === $spec['primaryKey'] => new ColumnRef( '{a}.ID', '', '', 'scalar' ),
				'email' === $col => new ColumnRef( '{a}.user_email', '', '', 'scalar' ),
				'name' === $col => new ColumnRef( '{a}.display_name', '', '', 'scalar' ),
				'role' === $col => new ColumnRef( $role, $meta( self::ROLE_META ), '', 'scalar' ),
				'guest' === $col => new ColumnRef( "CASE WHEN {j}.meta_value LIKE '%\"sp_guest\"%' THEN 1 ELSE 0 END", $meta( $capabilities ), '', 'scalar' ),
				'passwordHash' === $col => new ColumnRef( 'NULL', '', '', 'scalar' ),
				'suspendedAt' === $col => $this->db->hasTable( $status )
					? new ColumnRef( "CASE WHEN {j}.status IN ('suspended','deletion_requested','deleted') THEN '1970-01-01T00:00:00.000Z' END", "LEFT JOIN `$status` {j} ON {j}.wp_user_id = {a}.ID", '', 'scalar' )
					: new ColumnRef( 'NULL', '', '', 'scalar' ),
				// SCF's own forms where its user-form fields edit the value (as on posts, §3.5.1): multiple
				// selects are PHP-serialized arrays, booleans '1'/'0', numbers numeric text. Structured
				// columns keep their storage form (§3.4), as custom tables do; no SCF field edits them.
				default => Scf::metaRef( $def['type'], $meta( self::META . $col ), $this->dialect )
					?? new ColumnRef( $v, $meta( self::META . $col ), ColumnRef::kindFor( $def['type'] ) === 'scalar' ? $v : '', ColumnRef::kindFor( $def['type'] ) ),
			};
		}

		return new Source( '`' . $wpdb->users . '`', '', $refs );
	}

	public function select( string $collection, array $q ): array {
		$rows = $this->db->select( $q );
		$spec = $this->schema->collection( $collection );
		\SpacePress\Extensions::lookup( $collection, array_column( $rows, $spec['primaryKey'] ) );
		foreach ( $spec['columns'] as $col => $def ) {
			if ( 'select' !== $def['type'] ) {
				continue;
			}
			foreach ( $rows as &$row ) {
				$v = $row[ $col ] ?? null;
				if ( null !== $v ) {
					$list        = is_serialized( $v ) ? @unserialize( $v, array( 'allowed_classes' => false ) ) : json_decode( (string) $v, true );
					$row[ $col ] = \SpacePress\Js::jsonStringify( array_values( array_map( 'strval', is_array( $list ) ? $list : array( $v ) ) ) );
				}
			}
			unset( $row );
		}

		return $rows;
	}

	public function insert( string $collection, array $values ): int|string {
		$spec  = $this->schema->collection( $collection );
		$email = (string) ( $values['email'] ?? '' );
		$guest = ( $values['role'] ?? null ) === 'guest';
		$claims = array( ...( $guest ? array() : array( $this->check_email( $email, 0 ) ) ), ...$this->check_unique( $spec, $values, 0 ) );
		$user  = array(
			'user_login'   => ( $guest ? 'zg_' : 'zm_' ) . bin2hex( random_bytes( 10 ) ),
			// Guests have no email yet: the generated placeholder is only the row's unique key.
			'user_email'   => $guest ? '' : $email,
			'user_pass'    => wp_generate_password( 32, true, true ),
			'display_name' => (string) ( $values['name'] ?? $email ),
			'role'         => self::wpRole( (string) ( $values['role'] ?? 'subscriber' ) ),
		);
		// Core recounts all users into one option on every new one. Two creates would meet on that row, so
		// it waits for the commit. A count that fails there is logged: the user is saved.
		$id = Hooks::with( 'enable_live_network_counts', static fn () => false, PHP_INT_MAX, 1, fn () => $this->db->core( static fn () => wp_insert_user( wp_slash( $user ) ) ) );
		if ( $id instanceof \WP_Error ) {
			throw new \RuntimeException( 'wp_insert_user failed: ' . $id->get_error_message() );
		}
		$this->forget_on_rollback( (int) $id );
		UniqueClaim::give( $this->db, $claims, (int) $id, true );
		$this->db->afterCommit( static fn () => Connection::settle( wp_maybe_update_user_counts( ... ) ) );
		$this->write_password( (int) $id, $values );
		$this->write_meta( $spec, (int) $id, $values );

		return (int) $id;
	}

	public function update( string $collection, int|string $pk, array $values ): void {
		$spec = $this->schema->collection( $collection );
		$id   = (int) $pk;
		$this->forget_on_rollback( $id );
		$claims = array();
		$core   = array();
		// The email first, as insert() does: writes that share several values queue instead of deadlocking.
		if ( array_key_exists( 'email', $values ) ) {
			$claims[]           = $this->check_email( (string) $values['email'], $id );
			$core['user_email'] = (string) $values['email'];
		}
		array_push( $claims, ...$this->check_unique( $spec, $values, $id ) );
		if ( array_key_exists( 'name', $values ) ) {
			$core['display_name'] = (string) ( $values['name'] ?? '' );
		}
		UniqueClaim::give( $this->db, $claims, $id, true );
		if ( array() !== $core ) {
			$r = $this->db->core( static fn () => wp_update_user( wp_slash( array( 'ID' => $id ) + $core ) ) );
			if ( $r instanceof \WP_Error ) {
				throw new \RuntimeException( 'wp_update_user failed: ' . $r->get_error_message() );
			}
		}
		if ( array_key_exists( 'role', $values ) ) {
			$this->db->core( static fn () => ( new \WP_User( $id ) )->set_role( self::wpRole( (string) $values['role'] ) ) );
		}
		$this->write_password( $id, $values );
		$this->write_meta( $spec, $id, $values );
		clean_user_cache( $id );
	}

	public function delete( string $collection, int|string $pk ): void {
		$this->forget_on_rollback( (int) $pk );
		self::deleteUser( $this->db, (int) $pk );
	}

	/**
	 * Delete a WordPress user inside SpacePress's transaction. Authored posts stay (reassigned to no one,
	 * like wp-admin's "attribute to"): their removal is for SpacePress's declared referential actions, not
	 * core's delete-everything default. spacepress-identity forgets the user through `delete_user`.
	 */
	public static function deleteUser( Connection $db, int $id ): void {
		require_once ABSPATH . 'wp-admin/includes/user.php';
		self::reassignPosts( $db, $id, 0 );
		$db->core( static fn () => wp_delete_user( $id ) );
	}

	/**
	 * A write-only password (PendingPassword) goes through wp_set_password, so
	 * WordPress hashes it and its `wp_set_password` hook runs for every plugin; on rollback the
	 * user's cache is cleared with the rest.
	 */
	private function write_password( int $id, array $values ): void {
		$password = PendingPassword::take( $values['passwordHash'] ?? null );
		if ( null === $password ) {
			return;
		}
		$this->db->core( static fn () => wp_set_password( $password, $id ) );
		clean_user_cache( $id );
	}

	/** Columns stored as `sp_<col>` usermeta. */
	private function write_meta( array $spec, int $id, array $values ): void {
		foreach ( $values as $col => $stored ) {
			$col = (string) $col;
			if ( in_array( $col, array( $spec['primaryKey'], 'email', 'name', 'role', 'guest', 'passwordHash', 'suspendedAt' ), true ) ) {
				continue;
			}
			$value = null === $stored ? null : self::metaForm( $spec['columns'][ $col ] ?? array(), $stored );
			$this->db->core(
				static fn () => null === $value
				? delete_user_meta( $id, self::META . $col )
				: update_user_meta( $id, self::META . $col, wp_slash( $value ) )
			);
		}
	}

	/** On rollback, WordPress's caches of this user (row and usermeta) must not outlive the SQL. */
	private function forget_on_rollback( int $id ): void {
		$this->db->onRollback(
			static function () use ( $id ): void {
				clean_user_cache( $id );
				wp_cache_delete( $id, 'user_meta' );
			}
		);
	}

	/**
	 * Declared unique usermeta columns hold no duplicate (email is wp_users' own, checked apart).
	 *
	 * @return list<string> for {@see UniqueClaim::give()} once the user has the values
	 */
	private function check_unique( array $spec, array $values, int $self ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.selfFound -- Preserve the existing PHP parameter name.
		$wpdb   = $this->db->wpdb();
		$claims = array();
		ksort( $values ); // Every write claims in one order, so two that share values queue.
		foreach ( $values as $col => $stored ) {
			$col = (string) $col;
			if ( null === $stored || 'email' === $col || ! ( $spec['columns'][ $col ]['unique'] ?? false ) || in_array( $col, array( $spec['primaryKey'], 'role' ), true ) ) {
				continue;
			}
			if ( 'name' === $col ) {
				$claim = $this->claim( $col, (string) $stored, "`{$wpdb->users}` u", 'u.display_name = ? AND u.ID <> ?', array( (string) $stored, $self ) );
			} else {
				$value = (string) maybe_serialize( self::metaForm( $spec['columns'][ $col ], $stored ) );
				$claim = $this->claim( $col, $value, "`{$wpdb->users}` u JOIN `{$wpdb->usermeta}` m ON m.user_id = u.ID", 'm.meta_key = ? AND m.meta_value = ? AND u.ID <> ?', array( self::META . $col, $value, $self ) );
			}
			$claims[] = $claim;
		}

		return $claims;
	}

	private function check_email( string $email, int $self ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.selfFound -- Preserve the existing PHP parameter name.
		return $this->claim( 'email', $email, '`' . $this->db->wpdb()->users . '` u', 'u.user_email = ? AND u.ID <> ?', array( $email, $self ) );
	}

	/** @param list<int|string> $params */
	private function claim( string $col, string $value, string $from, string $where, array $params ): string {
		return UniqueClaim::take( $this->db, "user:$col", $value, 'u.ID', $from, $where, $params, true )
			?? throw new HttpError( 409, 'unique_violation', "A row with this $col already exists", HttpError::seg( $col ) );
	}

	// ================================================================ the rest is shared with the custom-table store

	public function globalRead( string $name ): ?array {
		return $this->tables->globalRead( $name );
	}

	public function globalWrite( string $name, array $values ): void {
		$this->tables->globalWrite( $name, $values );
	}

	public function mapError( \Throwable $e ): \Throwable {
		return $this->tables->mapError( $e );
	}
}
