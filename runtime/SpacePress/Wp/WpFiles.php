<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Media\FileStorage;
use SpacePress\Media\Files;
use SpacePress\Media\LocalBlobs;
use SpacePress\Media\VerifiedDownload;

/**
 * Private files on WordPress: app-scoped rows in `{prefix}sp__files`, bytes in S3 or
 * local `uploads/spacepress-private/<app>/<bucket>/<uuid>`, denied by `.htaccess`.
 *
 * Nothing guarantees the web server reads `.htaccess` (nginx ignores it), so the runtime proves it:
 * on activation and daily on admin_init it writes a probe file and fetches its direct URL. Anything
 * but a refusal sets `sp_runtime_private_ok` false, and uploads answer 503 until a probe passes.
 *
 * A host that keeps the files outside its web root names the directory with `sp_private_dir`.
 * The host vouches that nothing serves it directly, so there is no `.htaccess` and no probe.
 */
final class WpFiles implements FileStorage {

	public const SECRET    = 'sp_runtime_secret';
	public const OK        = 'sp_runtime_private_ok';
	public const CHECKED   = 'sp_runtime_private_checked';
	private const DIR      = 'spacepress-private';
	private const HTACCESS = "# SpacePress private files: served only through signed download URLs.\n<IfModule mod_authz_core.c>\n\tRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n\tOrder deny,allow\n\tDeny from all\n</IfModule>\n";

	/**
	 * Re-entrant SQLite quota-lock descriptors held by the current PHP process, keyed by lock path.
	 *
	 * @var array<string, array{handle: resource, depth: int}>
	 */
	private static array $quota_locks = array();

	public function __construct( private readonly Connection $db, private readonly string $app ) {
	}

	/**
	 * Activation of any SpacePress plugin, and the runtime's table install/upgrade, write the deny rules,
	 * create the secret and probe; admin_init re-probes daily without rewriting anything, so a
	 * removed `.htaccess` is noticed, not hidden.
	 */
	public static function boot(): void {
		add_action( 'activated_plugin', static fn ( string $plugin ) => str_starts_with( $plugin, 'spacepress-' ) ? self::install() : null );
		// Sites upgraded in place (no reactivation) install protection when the runtime adds the table.
		add_action( 'sp_runtime_tables_installed', array( self::class, 'install' ) );
		// The daily re-probe: on wp-admin for a plugin-installed site; a managed build writes nothing on
		// a request, so its jobs maintenance (an existing schedule) runs it instead.
		add_action( 'admin_init', static fn () => Runtime::managed() ? null : self::recheck() );
		add_action( Jobs\ActionSchedulerQueue::MAINTAIN, static fn () => Runtime::managed() ? self::recheck() : null );
		// Editor saves (wp-admin and core REST `acf`) bypass the API pipeline: check file ids there too.
		// Top-level file fields are SCF numbers; nested ones are reached through their top-level
		// group/repeater/flexible_content field (SCF validates REST values per top-level field).
		foreach ( array( 'number', 'group', 'repeater', 'flexible_content' ) as $type ) {
			add_filter( "acf/validate_value/type=$type", static fn ( $valid, $value, $field ) => self::validate_editor( $valid, $value, $field, false ), 30, 3 );
			add_filter( "acf/validate_rest_value/type=$type", static fn ( $valid, $value, $field ) => self::validate_editor( $valid, $value, $field, true ), 30, 3 );
		}
	}

	/** Every file id in an editor value (top-level or nested) must name a file in its bucket. */
	private static function validate_editor( mixed $valid, mixed $value, mixed $field, bool $rest ): mixed {
		$def = is_array( $field ) ? ( $field['spacepress'] ?? null ) : null;
		if ( ( true !== $valid && 1 !== $valid ) || ! is_array( $def ) || empty( $field['sp_top'] ) || null === $value || '' === $value ) {
			return $valid;
		}
		if ( ! in_array( $def['type'], array( 'file', 'group', 'repeater', 'blocks' ), true ) ) {
			return $valid;
		}
		try {
			$refs = Files::refs( $def, Scf::fromScf( $def, $value, (string) $field['key'] ), '' );
		} catch ( \Throwable ) {
			return $valid; // shape errors are Scf's to report
		}
		if ( array() === $refs ) {
			return $valid;
		}
		Runtime::plugin()?->app(); // editor saves run before any First request has booted the app
		foreach ( $refs as [$id, $bucket] ) {
			if ( ( $message = Files::missing( $id, $bucket ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return $rest ? new \WP_Error( 'rest_invalid_param', $message, array( 'status' => 400 ) ) : $message;
			}
		}

		return $valid;
	}

	/** The secret, and with local storage the deny rules and a probe: activation, and a managed build's initialize. */
	public static function install(): void {
		// A pre-release site's private root is decided by its move ({@see BrandUpgrade::privateDir()}):
		// nothing is written under either name before it.
		if ( BrandUpgrade::pending() ) {
			return;
		}
		self::ensureSecret();
		if ( ! Uploads::active() && null === self::hosted() ) {
			self::protect();
			self::probe();
		}
	}

	/** Probe again when the last probe is a day old. */
	private static function recheck(): void {
		// Nothing under either private root before a pre-release site's move decides which it keeps.
		if ( BrandUpgrade::pending() ) {
			return;
		}
		if ( ! Uploads::active() && null === self::hosted() && (int) get_option( self::CHECKED, 0 ) < time() - DAY_IN_SECONDS ) {
			self::probe();
		}
	}

	/** The runtime secret, created once (activation, or first use). */
	public static function ensureSecret(): string {
		$secret = get_option( self::SECRET );
		if ( ! is_string( $secret ) || strlen( $secret ) !== 64 ) {
			$secret = bin2hex( random_bytes( 32 ) );
			update_option( self::SECRET, $secret, false );
		}

		return $secret;
	}

	/**
	 * The host's directory from `sp_private_dir`, else `WP_CONTENT_DIR/uploads/spacepress-private`
	 * exactly, whatever the media upload directory is.
	 */
	public static function root(): string {
		return self::hosted() ?? WP_CONTENT_DIR . '/uploads/' . self::dir();
	}

	/** A private local store only where the host or the runtime's HTTP probe verifies it. */
	public static function private_root(): ?string {
		return self::hosted() ?? ( '1' === get_option( self::OK ) ? WP_CONTENT_DIR . '/uploads/' . self::dir() : null );
	}

	/** The directory a host keeps private files in, outside anything its web server serves. */
	private static function hosted(): ?string {
		$dir = apply_filters( 'sp_private_dir', null );
		if ( ! is_string( $dir ) ) {
			return null;
		}
		$dir = rtrim( $dir, '/\\' );
		if ( '' === $dir ) {
			return null;
		}
		if ( ! str_starts_with( $dir, '/' ) && 1 !== preg_match( '/^[A-Za-z]:[\/\\\\]/', $dir ) ) {
			return null;
		}

		return $dir;
	}

	/**
	 * The private root's directory under uploads: a site installed by a pre-release build keeps the
	 * one it has ({@see BrandUpgrade::privateDir()}): its files stay at the URL and under the deny
	 * rules they have always had.
	 */
	private static function dir(): string {
		return BrandUpgrade::privateDir() ?? self::DIR;
	}

	/** Write the deny rules (and an empty index) into the private root. */
	public static function protect(): void {
		$root = self::root();
		if ( ! is_dir( $root ) && ! wp_mkdir_p( $root ) ) {
			throw new \RuntimeException( "Cannot create $root" );
		}
		if ( null !== self::hosted() ) {
			return;
		}
		// The runtime's rules where it made the directory. A pre-release site's kept root has the rules
		// its owner and server already rely on: a different `.htaccess` there is theirs and stays
		// (the probe tells whether the directory is denied).
		if ( BrandUpgrade::privateDir() === null ? @file_get_contents( "$root/.htaccess" ) !== self::HTACCESS : ! file_exists( "$root/.htaccess" ) && ! is_link( "$root/.htaccess" ) ) {
			file_put_contents( "$root/.htaccess", self::HTACCESS );
		}
		if ( ! is_file( "$root/index.php" ) ) {
			file_put_contents( "$root/index.php", "<?php\n// Silence is golden.\n" );
		}
	}

	/**
	 * Fetch a probe file through the web server. Only a 401/403/404 counts as protected; a 200,
	 * another status or a failed request leaves uploads closed. Returns the stored verdict.
	 */
	public static function probe(): bool {
		if ( null !== self::hosted() ) {
			return true;
		}
		if ( ! is_dir( self::root() ) && ! wp_mkdir_p( self::root() ) ) {
			update_option( self::OK, '0', true );

			return false;
		}
		$name = 'probe-' . bin2hex( random_bytes( 8 ) ) . '.txt';
		$file = self::root() . '/' . $name;
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- The write probe checks the return value and reports failure itself.
		if ( @file_put_contents( $file, 'first' ) !== 5 ) {
			// No probe file means no proof: a 404 for a missing file says nothing about the web server.
			update_option( self::OK, '0', true );
			update_option( self::CHECKED, time(), false );

			return false;
		}
		try {
			$url      = self::url( $name );
			$response = wp_remote_get(
				self::loopback( $url ),
				array(
					'timeout'     => 3,
					'redirection' => 0,
					'sslverify'   => false,
				)
			);
			$code     = is_wp_error( $response ) ? 0 : (int) wp_remote_retrieve_response_code( $response );
			$ok       = in_array( $code, array( 401, 403, 404 ), true );
		} finally {
			@unlink( $file );
		}
		update_option( self::OK, $ok ? '1' : '0', true );
		update_option( self::CHECKED, time(), false );

		return $ok;
	}

	/** Direct URL of a path below the private root. */
	public static function url( string $rel ): string {
		return content_url( 'uploads/' . self::dir() . '/' . $rel );
	}

	/** `sp_private_probe_url` lets a host route the probe (e.g. a container's internal name). */
	private static function loopback( string $url ): string {
		return (string) apply_filters( 'sp_private_probe_url', $url );
	}

	public function secret(): string {
		return self::ensureSecret();
	}

	public function unavailable(): ?string {
		if ( Uploads::active() ) {
			Uploads::store();
			return null;
		}
		if ( null !== self::private_root() ) {
			return null;
		}

		return 'private files are reachable at ' . self::url( '' ) . '; deny ' . (string) wp_parse_url( self::url( '' ), PHP_URL_PATH ) . ' in your web server config';
	}

	public function store( string $source, array $row ): void {
		if ( Uploads::active() ) {
			$key = Uploads::fileKey( $row['path'] );
			Uploads::store()->put( $key, $source, $row['mime'] );
			$this->db->onRollback( static fn () => Uploads::discard( $key ) );
			@unlink( $source );
			return;
		}
		self::protect();
		$dest = $this->absolute( $row['path'] );
		if ( ! is_dir( dirname( $dest ) ) && ! wp_mkdir_p( dirname( $dest ) ) ) {
			throw new \RuntimeException( 'Cannot create the private files directory' );
		}
		$publish = LocalBlobs::store( $source, $dest, $row['size'], $row['sha256'] );
		$this->db->onRollback( static fn () => @unlink( $dest ) );
		if ( null !== $publish ) {
			$this->db->afterCommit( $publish );
		}
	}

	public function insert( array $row ): int {
		if ( Uploads::active() ) {
			$row['path'] = 's3:' . Uploads::fileKey( $row['path'] );
		}
		$this->db->run(
			'INSERT INTO `' . $this->table() . '` (`app`, `bucket`, `filename`, `mime`, `size`, `path`, `ownerId`, `createdAt`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
			array( $this->app, $row['bucket'], $row['filename'], $row['mime'], $row['size'], $row['path'], $row['ownerId'], $row['createdAt'] ),
		);

		$id = $this->db->insertId();
		$this->db->run(
			'INSERT INTO `' . $this->state_table() . '` (`id`, `sha256`, `object_key`) VALUES (?, ?, ?)',
			array( $id, $row['sha256'], $row['key'] ?? null )
		);

		return $id;
	}

	public function getMany( array $ids, bool $including_retired = false ): array {
		$ids = array_values( array_unique( array_map( 'intval', $ids ) ) );
		if ( array() === $ids ) {
			return array();
		}
		$out = array();
		// Rows belong to one app: another app on the same site (or a replaced one) never resolves them.
		$visible = $including_retired ? '' : ' AND (s.retired = 0 OR s.retired IS NULL)';
		$sql     = 'SELECT f.*, s.sha256, s.retired, s.object_key FROM `' . $this->table() . '` f LEFT JOIN `' . $this->state_table() . '` s ON s.id = f.id WHERE f.app = ? AND f.id IN (' . implode( ', ', array_fill( 0, count( $ids ), '?' ) ) . ')' . $visible;
		foreach ( $this->db->run( $sql, array( $this->app, ...$ids ) ) as $r ) {
			$out[ (int) $r['id'] ] = Files::normalizeRow( $r ) + array( 'retired' => (bool) $r['retired'] );
		}

		return $out;
	}

	public function findByKey( string $bucket, string $key ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.
		$sql = 'SELECT f.*, s.sha256, s.retired, s.object_key FROM `' . $this->table() . '` f INNER JOIN `' . $this->state_table() . '` s ON s.id = f.id WHERE f.app = ? AND f.bucket = ? AND s.object_key = ? AND (s.retired = 0 OR s.retired IS NULL) ORDER BY f.id DESC';
		foreach ( $this->db->run( $sql, array( $this->app, $bucket, $key ) ) as $r ) {
			if ( (string) ( $r['object_key'] ?? '' ) === $key ) {
				return Files::normalizeRow( $r ) + array( 'retired' => (bool) $r['retired'] );
			}
		}

		return null;
	}

	public function listByPrefix( string $bucket, string $prefix = '', int $limit = 100, ?int $owner_id = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.
		$limit  = max( 1, min( $limit, 1000 ) );
		$sql    = 'SELECT f.*, s.sha256, s.retired, s.object_key FROM `' . $this->table() . '` f INNER JOIN `' . $this->state_table() . '` s ON s.id = f.id WHERE f.app = ? AND f.bucket = ? AND s.object_key IS NOT NULL AND (s.retired = 0 OR s.retired IS NULL)';
		$params = array( $this->app, $bucket );
		if ( null !== $owner_id ) {
			$sql     .= ' AND f.ownerId = ?';
			$params[] = $owner_id;
		}
		if ( '' !== $prefix ) {
			$sql     .= ' AND s.object_key LIKE ?';
			$params[] = addcslashes( $prefix, '\\_%' ) . '%';
		}
		$sql .= ' ORDER BY s.object_key ASC, f.id DESC';

		$seen = array();
		$out  = array();
		foreach ( $this->db->run( $sql, $params ) as $r ) {
			$object_key = (string) ( $r['object_key'] ?? '' );
			if ( '' === $object_key || isset( $seen[ $object_key ] ) ) {
				continue;
			}
			if ( '' !== $prefix && ! str_starts_with( $object_key, $prefix ) ) {
				continue;
			}
			$seen[ $object_key ] = true;
			$out[]               = Files::normalizeRow( $r ) + array( 'retired' => (bool) $r['retired'] );
			if ( count( $out ) >= $limit ) {
				break;
			}
		}

		return $out;
	}

	public function usedBytes( ?string $bucket = null, bool $for_update = false ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.
		$where  = 'FROM `' . $this->table() . '` f LEFT JOIN `' . $this->state_table() . '` s ON s.id = f.id WHERE f.app = ? AND (s.retired = 0 OR s.retired IS NULL)';
		$params = array( $this->app );
		if ( null !== $bucket ) {
			$where   .= ' AND f.bucket = ?';
			$params[] = $bucket;
		}
		if ( $for_update && ! $this->db->sqlite() ) {
			// MySQL 8.0 forbids FOR UPDATE with aggregate functions; sum row sizes after a locking current read.
			$total = 0;
			foreach ( $this->db->run( 'SELECT f.size ' . $where . ' FOR UPDATE', $params ) as $r ) {
				$total += (int) ( $r['size'] ?? 0 );
			}
			return $total;
		}
		$rows = $this->db->run( 'SELECT COALESCE(SUM(f.size), 0) AS total ' . $where, $params );

		return (int) ( $rows[0]['total'] ?? 0 );
	}

	public function withQuotaLock( callable $fn ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match sibling getMany() and Connection::transaction() naming.
		if ( $this->db->sqlite() ) {
			return $this->with_sqlite_quota_lock( $fn );
		}
		$lock_and_run = function () use ( $fn ): mixed {
			// Sentinel id=0 (retired=1) never matches any auto-increment sp__files row and
			// serializes concurrent bucket and space quota checks across InnoDB transactions.
			$this->db->run(
				'INSERT IGNORE INTO `' . $this->state_table() . '` (`id`, `sha256`, `retired`) VALUES (0, NULL, 1)'
			);
			$this->db->run(
				'SELECT `id` FROM `' . $this->state_table() . '` WHERE `id` = 0 FOR UPDATE'
			);
			return $fn();
		};
		if ( $this->db->inTransaction() ) {
			return $lock_and_run();
		}

		return $this->db->transaction( $lock_and_run );
	}

	/** Serialize concurrent SQLite quota writers via an exclusive process-shared file lock. */
	private function with_sqlite_quota_lock( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match withQuotaLock().
		$lock_path = $this->sqlite_quota_lock_path();
		if ( isset( self::$quota_locks[ $lock_path ] ) ) {
			++self::$quota_locks[ $lock_path ]['depth'];
		} else {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Report a structured 503 if the lock file cannot be opened.
			$handle = @fopen( $lock_path, 'c+' );
			if ( false === $handle || ! flock( $handle, LOCK_EX ) ) {
				if ( is_resource( $handle ) ) {
					fclose( $handle );
				}
				throw new \SpacePress\HttpError( 503, 'quota_busy', 'Cannot acquire storage quota lock' );
			}
			self::$quota_locks[ $lock_path ] = array(
				'handle' => $handle,
				'depth'  => 1,
			);
		}

		$released = false;
		$release  = static function () use ( $lock_path, &$released ): void {
			if ( $released || ! isset( self::$quota_locks[ $lock_path ] ) ) {
				return;
			}
			$released = true;
			--self::$quota_locks[ $lock_path ]['depth'];
			if ( self::$quota_locks[ $lock_path ]['depth'] <= 0 ) {
				$handle = self::$quota_locks[ $lock_path ]['handle'];
				unset( self::$quota_locks[ $lock_path ] );
				if ( is_resource( $handle ) ) {
					flock( $handle, LOCK_UN );
					fclose( $handle );
				}
			}
		};

		if ( $this->db->inTransaction() ) {
			$this->db->afterCommit( $release );
			$this->db->onRollback( $release );
			return $fn();
		}

		try {
			return $fn();
		} finally {
			$release();
		}
	}

	private function sqlite_quota_lock_path(): string {
		$db_id = '';
		if ( defined( 'FQDB' ) && is_string( FQDB ) && '' !== FQDB ) {
			$db_id = FQDB;
		} elseif ( defined( 'DB_PATH' ) && is_string( DB_PATH ) && '' !== DB_PATH ) {
			$db_id = DB_PATH;
		} elseif ( defined( 'DB_DIR' ) && defined( 'DB_FILE' ) ) {
			$db_id = rtrim( (string) DB_DIR, '/\\' ) . '/' . ltrim( (string) DB_FILE, '/\\' );
		} elseif ( ! $this->db->inTransaction() ) {
			$dbh = $this->db->wpdb()->dbh;
			if ( $dbh instanceof \PDO ) {
				$rows = $dbh->query( 'PRAGMA database_list' )?->fetchAll( \PDO::FETCH_ASSOC );
				if ( is_array( $rows ) && isset( $rows[0]['file'] ) && '' !== (string) $rows[0]['file'] ) {
					$db_id = (string) $rows[0]['file'];
				}
			}
		}
		if ( '' === $db_id ) {
			$db_id = 'sqlite';
		}

		return sys_get_temp_dir() . '/sp-files-quota-' . hash( 'sha256', $db_id . ':' . $this->db->prefix() . ':' . $this->app ) . '.lock';
	}

	public function set_retired( int $id, bool $retired ): void {
		// Rows uploaded before digest tracking acquire a state row on their first unlink.
		$this->db->run( 'INSERT INTO `' . $this->state_table() . '` (`id`, `retired`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `retired` = VALUES(`retired`)', array( $id, (int) $retired ) );
	}

	public function intact( array $row ): bool {
		if ( str_starts_with( $row['path'], 's3:' ) ) {
			if ( ! Uploads::active() ) {
				throw \SpacePress\Media\S3::unavailable();
			}
			return Uploads::store()->intact( substr( $row['path'], 3 ), $row['size'], $row['sha256'] );
		}
		return LocalBlobs::intact( $this->absolute( $row['path'] ), $row['size'], $row['sha256'] );
	}

	private function state_table(): string {
		return $this->db->prefix() . 'sp__file_state';
	}

	private function absolute( string $rel ): string {
		return self::root() . '/' . BrandUpgrade::privateApp( $this->app ) . '/' . $rel;
	}

	public function stream( string $rel, ?array $verify = null, bool $head = false ): string|\Closure {
		if ( str_starts_with( $rel, 's3:' ) ) {
			if ( ! Uploads::active() ) {
				throw \SpacePress\Media\S3::unavailable();
			}
			return Uploads::store()->stream( substr( $rel, 3 ), $verify, $head );
		}
		if ( Uploads::active() ) {
			throw new \SpacePress\HttpError( 503, 'uploads_migration_required', 'This file must be migrated before enabling S3 uploads' );
		}
		$path = $this->absolute( $rel );
		if ( ! is_file( $path ) ) {
			throw \SpacePress\HttpError::notFound( 'No such file' );
		}
		// Hold the same descriptor through verification and emission even if the path changes.
		$in = fopen( $path, 'rb' );
		if ( false === $in ) {
			throw \SpacePress\HttpError::notFound( 'No such file' );
		}
		if ( null !== $verify ) {
			$hash = hash_init( 'sha256' );
			if ( hash_update_stream( $hash, $in ) !== $verify['size'] || hash_final( $hash ) !== $verify['sha256'] || ! rewind( $in ) ) {
				fclose( $in );
				throw VerifiedDownload::unavailable();
			}
		}

		if ( $head ) {
			fclose( $in );
			return '';
		}
		return VerifiedDownload::stream( $in );
	}

	public function apiUrl( string $route ): string {
		return Facade::url( $route );
	}

	public function describe(): array {
		if ( Uploads::active() ) {
			return array(
				'backend'   => 's3',
				'protected' => true,
				'checkedAt' => null,
			);
		}
		if ( null !== self::hosted() ) {
			return array(
				'protected' => true,
				'checkedAt' => null,
			);
		}
		return array(
			'protected' => get_option( self::OK ) === '1',
			'checkedAt' => (int) get_option( self::CHECKED, 0 ) ?: null, // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		);
	}

	private function table(): string {
		return $this->db->prefix() . 'sp__files';
	}
}
