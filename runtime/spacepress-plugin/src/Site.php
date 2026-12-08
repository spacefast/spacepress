<?php
declare(strict_types=1);

namespace SpacePressPlugin;

final class Site {

	public const PROTOCOL = 1;
	public const REST     = 'spacepress-deploy/v1';
	public const LIVE = 'sp_live_build';
	public const HISTORY = 'sp_deployments';
	public const PENDING = 'sp_pending_deployments';
	public const PREPARED = 'sp_prepared_build';

	public const KEY = 'sp_store_key';
	public const CAPABILITY = 'sp_deploy';
	public const CLI = '0d1f6c5e-3b55-4f0e-9c2a-6a1e5f1b7a10';

	public static function register(): void {
		add_filter(
			'map_meta_cap',
			static fn ( array $caps, string $cap, int $user ): array => self::CAPABILITY === $cap
			? array( self::deployer( $user ) ? 'exist' : 'do_not_allow' )
			: $caps,
			10,
			3
		);
	}

	public static function root(): ?string {
		if ( defined( 'SP_STORE_DIR' ) && is_string( SP_STORE_DIR ) && SP_STORE_DIR !== '' ) {
			return rtrim( SP_STORE_DIR, '/' ) . ( is_multisite() ? '/site-' . get_current_blog_id() : '' );
		}
		$key = get_option( self::KEY );

		return is_string( $key ) && preg_match( '/\A[0-9a-f]{32}\z/D', $key ) === 1 ? WP_CONTENT_DIR . '/spacepress-store-' . $key : null;
	}

	public static function store(): string {
		$root = self::root();
		if ( null === $root ) {
			add_option( self::KEY, bin2hex( random_bytes( 16 ) ), '', true );
			wp_cache_delete( self::KEY, 'options' );
			wp_cache_delete( 'alloptions', 'options' );
			$root = self::root() ?? throw new \RuntimeException( 'Cannot create the SpacePress build store: the ' . self::KEY . ' option holds something else' );
		}

		return $root;
	}

	/**
	 * What to tell the site's owner about where the store is, or null. The store holds PHP, schema
	 * snapshots, migrations and seed content. Under the web root, what keeps it from being served is
	 * its `.htaccess`, which Apache and LiteSpeed read and nginx does not; a random directory name
	 * no URL carries is the only thing left on the others. A site that can keeps it outside the web
	 * root with `SP_STORE_DIR`.
	 */
	public static function exposure(): ?string {
		$root  = self::root() ?? WP_CONTENT_DIR . '/spacepress-store-<random>';
		$store = self::real( $root );
		$web   = self::real( ABSPATH );
		$content = self::real( WP_CONTENT_DIR );
		$inside  = static fn ( string $base ): bool => '' !== $base && ( $store === $base || str_starts_with( $store, $base . '/' ) );
		if ( ! $inside( $web ) && ! $inside( $content ) ) {
			return null;
		}
		$server = (string) ( $_SERVER['SERVER_SOFTWARE'] ?? '' );
		if ( preg_match( '/apache|litespeed/i', $server ) === 1 ) {
			return null;
		}

		return 'SpacePress keeps this site\'s builds (PHP, database migrations, seed content) in ' . $root
			. ', which is inside the folder the web server serves. '
			. ( '' === $server ? 'This server' : 'This server (' . preg_replace( '/[^A-Za-z0-9 ._\/-]/', '', substr( $server, 0, 40 ) ) . ')' )
			. ' may not read the .htaccess file that blocks it, so only the folder\'s random name keeps those files private.'
			. ' Set SP_STORE_DIR in wp-config.php to a folder outside the web root, or have the server deny that folder.';
	}

	private static function real( string $path ): string {
		$real = realpath( $path );

		return rtrim( str_replace( '\\', '/', false === $real ? $path : $real ), '/' );
	}

	public static function assets(): string {
		if ( defined( 'SP_ASSETS_DIR' ) && is_string( SP_ASSETS_DIR ) && SP_ASSETS_DIR !== '' ) {
			return rtrim( SP_ASSETS_DIR, '/' );
		}

		return WP_CONTENT_DIR . '/spacepress-assets';
	}

	public static function url(): string {
		if ( defined( 'SP_ASSETS_URL' ) && is_string( SP_ASSETS_URL ) && SP_ASSETS_URL !== '' ) {
			return rtrim( SP_ASSETS_URL, '/' );
		}

		return content_url( 'spacepress-assets' );
	}

	public static function route(): ?string {
		$uri = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		// WordPress reads the path as sent. One that starts `//` would be read here as a host and a
		// path below it, and WordPress serves it as a page.
		if ( str_starts_with( $uri, '//' ) ) {
			return null;
		}
		$path = (string) ( wp_parse_url( $uri, PHP_URL_PATH ) ?? '/' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && str_starts_with( $path, $base . '/' ) ) {
			$path = substr( $path, strlen( $base ) );
		}
		if ( str_starts_with( $path, '/index.php/' ) ) {
			$path = substr( $path, strlen( '/index.php' ) );
		}
		$prefix = '/' . rest_get_url_prefix();
		// WordPress takes `rest_route` from the body, then the query, then the path (WP::parse_request).
		if ( isset( $_POST['rest_route'] ) ) {
			return null;
		}
		if ( str_starts_with( $path, $prefix . '/' ) ) {
			if ( isset( $_GET['rest_route'] ) ) {
				return null;
			}
			$route = substr( $path, strlen( $prefix ) );
		} elseif ( ( '/' === $path || '/index.php' === $path ) && is_string( $_GET['rest_route'] ?? null ) ) {
			$route = $_GET['rest_route'];
		} else {
			return null;
		}
		$namespace = '/' . self::REST;
		// Core's REST server drops a trailing slash before it matches a route.
		$route = rtrim( $route, '/' );

		return $route === $namespace || str_starts_with( $route, $namespace . '/' ) ? substr( $route, strlen( $namespace ) ) : null;
	}

	public static function overridden(): bool {
		return isset( $_GET['_method'] ) || isset( $_POST['_method'] ) || isset( $_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'] );
	}

	public static function validId( mixed $id ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return is_string( $id ) && preg_match( '/\A[0-9a-f]{64}\z/D', $id ) === 1;
	}

	public static function live(): ?string {
		$build = get_option( self::LIVE );

		return self::validId( $build ) ? $build : null;
	}

	public static function manifest( string $build ): ?array {
		if ( ! self::validId( $build ) ) {
			return null;
		}
		$root  = self::root();
		$bytes = null === $root ? false : @file_get_contents( $root . '/build/' . $build . '.json' );
		if ( ! is_string( $bytes ) ) {
			return null;
		}
		if ( ! hash_equals( $build, hash( 'sha256', $bytes ) ) ) {
			throw new \RuntimeException( "SpacePress build $build does not match its ID" );
		}

		return self::parseManifest( $bytes, stored: true );
	}

	public static function parseManifest( string $bytes, bool $stored = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$manifest = json_decode( $bytes, true, 16 );
		$format   = $manifest['format'] ?? null;
		if ( ! is_array( $manifest ) || ! ( 'spacepress.build.v1' === $format || ( $stored && Legacy::BUILD_FORMAT === $format ) )
			|| ! is_string( $manifest['name'] ?? null ) || preg_match( '/\A[a-z0-9-]+\z/D', $manifest['name'] ) !== 1
			|| ! self::validId( $manifest['runtime'] ?? null ) || ! self::validId( $manifest['app'] ?? null ) ) {
			throw new \RuntimeException( 'This is not a SpacePress build manifest' );
		}

		return $manifest;
	}

	public static function complete( array $manifest ): bool {
		$root = self::root();
		if ( Legacy::build( $manifest ) ) {
			return false;
		}

		return null !== $root && is_file( $root . '/runtime/' . $manifest['runtime'] . '/spacepress-loader.php' )
			&& is_dir( $root . '/app/' . $manifest['app'] . '/plugins/spacepress-app-' . $manifest['name'] );
	}

	public static function checkCommerce( array $manifest ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$path   = self::root() . '/app/' . $manifest['app'] . '/manifest.json';
		$hosted = json_decode( (string) @file_get_contents( $path ), true );
		if ( ! is_array( $hosted ) || ( $hosted['format'] ?? null ) !== 'spacepress.hosted.v1' ) {
			throw new \RuntimeException( 'The build is missing its hosted manifest. Upload it again.' );
		}
		if ( ! array_key_exists( 'woocommerce', $hosted['requires'] ?? array() ) ) {
			return;
		}
		global $wpdb;
		if ( strlen( $wpdb->prefix ) > 20 ) {
			throw new \RuntimeException( 'WooCommerce requires a WordPress table prefix of at most 20 characters.' );
		}
		$raw_constraint = is_string( $hosted['requires']['woocommerce'] ) ? $hosted['requires']['woocommerce'] : '';
		$min_version    = ltrim( trim( $raw_constraint ), '>=^~ ' );
		if ( '' === $min_version || preg_match( '/\A[0-9]+(?:\.[0-9]+)*\z/', $min_version ) !== 1 ) {
			$min_version = '11.3.0';
		}
		$wc_version = defined( 'WC_VERSION' ) && is_string( WC_VERSION ) ? WC_VERSION : null;
		if ( null === $wc_version ) {
			$wc = Requirements::installed()['woocommerce'] ?? null;
			if ( is_array( $wc ) && ! empty( $wc['active'] ) && is_string( $wc['version'] ?? null ) ) {
				$wc_version = $wc['version'];
			}
		}
		if ( null === $wc_version || version_compare( $wc_version, $min_version, '<' ) ) {
			throw new \RuntimeException( "This commerce build requires WooCommerce {$min_version} or later to be installed and active." );
		}
		$hpos_values = $wpdb->get_col(
			"SELECT option_value FROM {$wpdb->options} WHERE option_name IN ('woocommerce_custom_orders_table_enabled', 'woocommerce_custom_orders_table_data_sync_enabled')"
		);
		if ( '' !== $wpdb->last_error ) {
			throw new \RuntimeException( 'Unable to verify WooCommerce order storage.' );
		}
		if ( ( is_array( $hpos_values ) && in_array( 'yes', $hpos_values, true ) )
			|| 'yes' === get_option( 'woocommerce_custom_orders_table_enabled' )
			|| 'yes' === get_option( 'woocommerce_custom_orders_table_data_sync_enabled' ) ) {
			throw new \RuntimeException( 'SpacePress commerce requires legacy order storage with HPOS synchronization disabled. Change storage in WooCommerce after completing synchronization.' );
		}
	}

	public static function retainedBuilds( int $retain = 5 ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$root = self::root();
		if ( null === $root ) {
			return array();
		}
		$retain   = max( 1, $retain );
		$kept     = array();
		$eligible = static function ( mixed $id ) use ( $root ): bool {
			if ( ! self::validId( $id ) || ! is_file( $root . '/build/' . $id . '.json' ) ) {
				return false;
			}
			try {
				$manifest = self::manifest( (string) $id );

				return null !== $manifest && ! Legacy::build( $manifest );
			} catch ( \Throwable ) {
				return false;
			}
		};
		$add      = static function ( mixed $id ) use ( &$kept, $eligible ): void {
			if ( is_string( $id ) && ! isset( $kept[ $id ] ) && $eligible( $id ) ) {
				$kept[ $id ] = true;
			}
		};
		$add( self::live() );
		$add( self::baseline() );
		$add( self::prepared() );
		$history_kept = array();
		foreach ( array_reverse( self::history() ) as $entry ) {
			if ( count( $history_kept ) >= $retain ) {
				break;
			}
			$id = $entry['build'] ?? null;
			if ( is_string( $id ) && ! isset( $history_kept[ $id ] ) && $eligible( $id ) ) {
				$history_kept[ $id ] = true;
				$kept[ $id ]         = true;
			}
		}
		$now = time();
		foreach ( self::pending() as $record ) {
			if ( (int) ( $record['expires'] ?? 0 ) > $now ) {
				$add( $record['build'] ?? null );
			}
		}

		return array_keys( $kept );
	}

	public static function ready( string $build ): bool {
		$root = self::root();

		return null !== $root && self::validId( $build ) && is_file( $root . '/ready/' . $build . '.json' );
	}

	public static function history(): array {
		$history = get_option( self::HISTORY, array() );

		return is_array( $history ) ? array_values( array_filter( $history, 'is_array' ) ) : array();
	}

	public static function pending(): array {
		$pending = get_option( self::PENDING, array() );

		return is_array( $pending ) ? array_filter( $pending, 'is_array' ) : array();
	}

	public static function prepared(): ?string {
		$build = get_option( self::PREPARED );

		return self::validId( $build ) ? $build : null;
	}

	public static function baseline(): ?string {
		foreach ( array_reverse( self::history() ) as $entry ) {
			if ( ( $entry['kind'] ?? null ) === 'deploy' && self::validId( $entry['build'] ?? null ) ) {
				return $entry['build'];
			}
		}

		return self::live();
	}

	private static array $active_leases = array();

	public static function locked( callable $fn, string $name = 'deploy', int $seconds = 30, int $lease_seconds = 180, bool $store_lock = true ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		global $wpdb;
		$table = $wpdb->prefix . 'sp__locks';
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
		$created = $wpdb->query( "CREATE TABLE IF NOT EXISTS `$table` (`name` VARCHAR(191) NOT NULL, `owner` CHAR(32) NOT NULL, `acquired_at` BIGINT UNSIGNED NOT NULL, `expires_at` BIGINT UNSIGNED NOT NULL, PRIMARY KEY (`name`), KEY `expires_at` (`expires_at`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4" );
		if ( false === $created ) {
			$err = '' !== $wpdb->last_error ? $wpdb->last_error : 'database error';
			throw new \RuntimeException( "Cannot prepare SpacePress deployment lock table $table: $err" );
		}
		$lock_key   = 'spacepress:site:' . substr( hash( 'sha256', DB_NAME . ':' . $wpdb->prefix . ':' . $name ), 0, 40 );
		$owner      = bin2hex( random_bytes( 16 ) );
		$ttl        = max( $lease_seconds, $seconds + 60, 120 );
		$deadline   = microtime( true ) + max( 0, $seconds );
		$acquired   = false;
		$mysql_lock = false;
		$try_mysql  = ! ( $wpdb->dbh instanceof \PDO );
		$expires    = 0;
		while ( true ) {
			$got_mysql = false;
			if ( $try_mysql ) {
				$wait     = max( 0, (int) ceil( $deadline - microtime( true ) ) );
				$prev_sup = $wpdb->suppress_errors( true );
				try {
					$got = $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, %d)', $lock_key, $wait ) );
					$err = (string) $wpdb->last_error;
				} finally {
					$wpdb->suppress_errors( $prev_sup );
				}
				if ( '' !== $err || null === $got ) {
					$try_mysql = false;
				} elseif ( 1 !== (int) $got ) {
					if ( 0 === $wait || microtime( true ) >= $deadline ) {
						throw new LockBusy( 'Another SpacePress deployment operation is currently in progress; try again shortly.' );
					}
					usleep( 50_000 );
					continue;
				} else {
					$got_mysql = true;
				}
			}
			$now     = time();
			$expires = $now + $ttl;
			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
			$deleted = $wpdb->query( $wpdb->prepare( "DELETE FROM `$table` WHERE `name` = %s AND `expires_at` <= %d", $lock_key, $now ) );
			if ( false === $deleted ) {
				if ( $got_mysql ) {
					$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $lock_key ) );
				}
				$del_err = (string) $wpdb->last_error;
				if ( ! str_contains( $del_err, 'database is locked' ) && ! str_contains( $del_err, 'database table is locked' ) ) {
					throw new \RuntimeException( 'Cannot clean expired SpacePress deployment locks: ' . ( '' !== $del_err ? $del_err : 'database error' ) );
				}
			}
			$previous = $wpdb->suppress_errors( true );
			try {
				// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
				$inserted = $wpdb->query( $wpdb->prepare( "INSERT INTO `$table` (`name`, `owner`, `acquired_at`, `expires_at`) VALUES (%s, %s, %d, %d)", $lock_key, $owner, $now, $expires ) );
				$err      = (string) $wpdb->last_error;
				$errno    = $wpdb->dbh instanceof \mysqli ? (int) $wpdb->dbh->errno : 0;
			} finally {
				$wpdb->suppress_errors( $previous );
			}
			if ( 1 === $inserted ) {
				$acquired   = true;
				$mysql_lock = $got_mysql;
				break;
			}
			if ( $got_mysql ) {
				$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $lock_key ) );
			}
			$contention = 1062 === $errno
				|| str_contains( $err, 'Duplicate entry' )
				|| str_contains( $err, 'UNIQUE constraint failed' )
				|| str_contains( $err, 'PRIMARY KEY constraint failed' )
				|| str_contains( $err, 'database is locked' )
				|| str_contains( $err, 'database table is locked' );
			if ( ! $contention ) {
				throw new \RuntimeException( 'Cannot acquire SpacePress deployment lock: ' . ( '' !== $err ? $err : 'database error' ) );
			}
			if ( microtime( true ) >= $deadline ) {
				throw new LockBusy( 'Another SpacePress deployment operation is currently in progress; try again shortly.' );
			}
			usleep( 50_000 );
		}
		self::$active_leases[ $name ] = array(
			'table'   => $table,
			'key'     => $lock_key,
			'owner'   => $owner,
			'ttl'     => $ttl,
			'expires' => $expires,
			'lost'    => false,
		);
		$handle                       = null;
		try {
			if ( 'deploy' === $name && $store_lock ) {
				$root = self::root() ?? throw new \RuntimeException( 'This site has no SpacePress build store yet' );
				Trees::prepare( $root );
				$handle = fopen( $root . '/.lock', 'c' );
				if ( false === $handle || ! flock( $handle, LOCK_EX ) ) {
					throw new \RuntimeException( 'Cannot lock the SpacePress build store' );
				}
				self::assertLease( $name );
			}
			foreach ( array( self::LIVE, self::HISTORY, self::PENDING, self::PREPARED, 'alloptions', 'notoptions' ) as $cached ) {
				wp_cache_delete( $cached, 'options' );
			}

			return $fn();
		} finally {
			unset( self::$active_leases[ $name ] );
			if ( is_resource( $handle ) ) {
				flock( $handle, LOCK_UN );
				fclose( $handle );
			}
			if ( $acquired ) {
				// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
				$wpdb->query( $wpdb->prepare( "DELETE FROM `$table` WHERE `name` = %s AND `owner` = %s", $lock_key, $owner ) );
				if ( $mysql_lock ) {
					$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $lock_key ) );
				}
			}
		}
	}

	public static function assertLease( string $name = 'deploy', bool $renew = true ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
		if ( ! isset( self::$active_leases[ $name ] ) ) {
			return;
		}
		$lease = self::$active_leases[ $name ];
		if ( ! empty( $lease['lost'] ) ) {
			throw new \RuntimeException( "Lost SpacePress deployment lock lease ($name); another worker may have taken over." );
		}
		global $wpdb;
		$now   = time();
		$table = $lease['table'];
		if ( $renew && $now + $lease['ttl'] > $lease['expires'] ) {
			$new_expires = $now + $lease['ttl'];
			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
			$updated = $wpdb->query( $wpdb->prepare( "UPDATE `$table` SET `expires_at` = %d WHERE `name` = %s AND `owner` = %s AND `expires_at` > %d", $new_expires, $lease['key'], $lease['owner'], $now ) );
			if ( 1 !== $updated ) {
				self::$active_leases[ $name ]['lost'] = true;
				throw new \RuntimeException( "Lost SpacePress deployment lock lease ($name); another worker may have taken over." );
			}
			self::$active_leases[ $name ]['expires'] = $new_expires;

			return;
		}
		$suffix = $wpdb->dbh instanceof \PDO ? '' : ' FOR UPDATE';
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
		$still_held = $wpdb->get_var( $wpdb->prepare( "SELECT 1 FROM `$table` WHERE `name` = %s AND `owner` = %s AND `expires_at` > %d LIMIT 1$suffix", $lease['key'], $lease['owner'], $now ) );
		if ( null === $still_held ) {
			self::$active_leases[ $name ]['lost'] = true;
			throw new \RuntimeException( "Lost SpacePress deployment lock lease ($name); another worker may have taken over." );
		}
	}

	public static function reservePrepared( string $build ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
		self::assertLease( 'deploy' );
		$saved = update_option( self::PREPARED, $build, false );
		if ( ! $saved ) {
			wp_cache_delete( self::PREPARED, 'options' );
			wp_cache_delete( 'alloptions', 'options' );
			if ( self::prepared() !== $build ) {
				throw new \RuntimeException( 'Cannot persist SpacePress prepared build reservation.' );
			}
		}
	}

	public static function makeLive( string $build, array $manifest, string $kind ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( 'rollback' === $kind && self::prepared() === $build ) {
			throw new \RuntimeException( "Build $build has prepared migrations awaiting finalization and must be finalized through deployment activation, not rollback." );
		}
		global $wpdb;
		$history   = self::history();
		$history[] = array(
			'build'    => $build,
			'name'     => (string) $manifest['name'],
			'compiler' => (string) ( $manifest['compiler'] ?? '' ),
			'at'       => gmdate( 'c' ),
			'user'     => get_current_user_id(),
			'kind'     => $kind,
		);
		$own_tx    = ! ( $wpdb->dbh instanceof \PDO && $wpdb->dbh->inTransaction() );
		if ( $own_tx ) {
			$started = $wpdb->query( 'START TRANSACTION' );
			if ( false === $started ) {
				throw new \RuntimeException( 'Cannot start database transaction to publish SpacePress build.' );
			}
		}
		try {
			if ( isset( self::$active_leases['deploy'] ) ) {
				$lease = self::$active_leases['deploy'];
				if ( ! empty( $lease['lost'] ) ) {
					throw new \RuntimeException( 'Lost SpacePress deployment lock lease (deploy); another worker may have taken over.' );
				}
				$now   = time();
				$table = $lease['table'];
				if ( $wpdb->dbh instanceof \PDO ) {
					$new_expires = max( $now + $lease['ttl'], $lease['expires'] );
					// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
					$updated = $wpdb->query( $wpdb->prepare( "UPDATE `$table` SET `expires_at` = %d WHERE `name` = %s AND `owner` = %s AND `expires_at` > %d", $new_expires, $lease['key'], $lease['owner'], $now ) );
					if ( 1 !== $updated ) {
						self::$active_leases['deploy']['lost'] = true;
						throw new \RuntimeException( 'Lost SpacePress deployment lock lease (deploy); another worker may have taken over.' );
					}
					self::$active_leases['deploy']['expires'] = $new_expires;
				} else {
					// InnoDB X-lock on the lease row excludes takeover until COMMIT.
					// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name is derived from $wpdb->prefix.
					$row = $wpdb->get_row( $wpdb->prepare( "SELECT `owner`, `expires_at` FROM `$table` WHERE `name` = %s FOR UPDATE", $lease['key'] ), ARRAY_A );
					if ( ! is_array( $row ) || ( $row['owner'] ?? null ) !== $lease['owner'] || (int) ( $row['expires_at'] ?? 0 ) <= $now ) {
						self::$active_leases['deploy']['lost'] = true;
						throw new \RuntimeException( 'Lost SpacePress deployment lock lease (deploy); another worker may have taken over.' );
					}
				}
			}

			$history_ok = update_option( self::HISTORY, $history, false );
			if ( ! $history_ok ) {
				wp_cache_delete( self::HISTORY, 'options' );
				wp_cache_delete( 'alloptions', 'options' );
				if ( self::history() !== $history ) {
					throw new \RuntimeException( 'Cannot record SpacePress deployment history; prepared state preserved.' );
				}
			}
			$live_ok = update_option( self::LIVE, $build, true );
			if ( ! $live_ok ) {
				wp_cache_delete( self::LIVE, 'options' );
				wp_cache_delete( 'alloptions', 'options' );
				if ( self::live() !== $build ) {
					throw new \RuntimeException( 'Cannot update live SpacePress build; prepared state preserved.' );
				}
			}
			if ( 'deploy' === $kind ) {
				delete_option( self::PREPARED );
			}
			if ( $own_tx ) {
				$committed = $wpdb->query( 'COMMIT' );
				if ( false === $committed ) {
					throw new \RuntimeException( 'Cannot commit SpacePress build publication.' );
				}
			}
		} catch ( \Throwable $e ) {
			if ( $own_tx ) {
				$wpdb->query( 'ROLLBACK' );
			}
			foreach ( array( self::LIVE, self::HISTORY, self::PREPARED, 'alloptions', 'notoptions' ) as $cached ) {
				wp_cache_delete( $cached, 'options' );
			}
			throw $e;
		}
		if ( method_exists( \SpacePress\Wp\Purges::class, 'everything' ) ) {
			\SpacePress\Wp\Purges::everything();
		}
	}

	public static function mayDeploy(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return current_user_can( self::CAPABILITY );
	}

	public static function suspended( int $user ): bool {
		global $wpdb;
		$table = $wpdb->prefix . 'sp_identity_accounts';
		if ( $user <= 0 ) {
			return false;
		}
		if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $table ) ) ) !== $table ) {
			$table = Legacy::accounts();
			if ( null === $table ) {
				return false;
			}
		}
		$status = $wpdb->get_var( $wpdb->prepare( "SELECT status FROM `$table` WHERE wp_user_id = %d", $user ) ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- The account table is derived internally and the user ID is bound.

		return null !== $status && 'active' !== $status;
	}

	public static function deployer( int $user ): bool {
		$account = get_userdata( $user );
		if ( ! $account instanceof \WP_User ) {
			return false;
		}
		if ( is_multisite() ) {
			return is_super_admin( $user );
		}
		$granted = apply_filters( 'user_has_cap', $account->allcaps, array( 'install_plugins' ), array( 'install_plugins', $user ), $account );

		return is_array( $granted ) && ! empty( $granted['install_plugins'] );
	}

	private static ?bool $file_mods = null;

	public static function fileMods(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$file_mods ??= wp_is_file_mod_allowed( 'capability_update_core' );
	}

	public static function closed(): ?string {
		if ( ! self::fileMods() ) {
			return 'This site does not allow file changes (DISALLOW_FILE_MODS, or a file_mod_allowed filter), so it cannot take a deployment. Deploy the build with the site\'s own code instead.';
		}
		$reason = apply_filters( 'sp_deploy_closed', null );

		return is_string( $reason ) && '' !== $reason ? $reason : null;
	}

	public static function conflict(): ?string {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		foreach ( array_keys( get_plugins() ) as $file ) {
			if ( ( str_starts_with( $file, 'spacepress-runtime/' ) || str_starts_with( $file, 'spacepress-app-' ) ) && is_plugin_active( $file ) ) {
				return 'This site already runs SpacePress from separately installed plugins (' . dirname( $file ) . '). Deactivate the SpacePress Runtime and SpacePress app plugins before deploying here.';
			}
		}

		return null;
	}

	public static function existing(): ?string {
		if ( self::live() !== null ) {
			return null;
		}
		global $wpdb;
		$privacy = (int) get_option( 'wp_page_for_privacy_policy' );
		$rows    = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT p.post_type, COUNT(*) AS n FROM {$wpdb->posts} p WHERE p.post_type IN ('post', 'page')"
				. " AND p.post_status IN ('publish', 'future', 'draft', 'pending', 'private')"
				. " AND NOT ((p.post_name IN ('hello-world', 'sample-page') OR p.ID = %d) AND p.post_modified_gmt = p.post_date_gmt"
				. " AND NOT EXISTS (SELECT 1 FROM {$wpdb->posts} r WHERE r.post_parent = p.ID AND r.post_type = 'revision'))"
				. ' GROUP BY p.post_type ORDER BY p.post_type DESC',
				$privacy,
			),
			ARRAY_A
		);
		$found   = array();
		foreach ( is_array( $rows ) ? $rows : array() as $row ) {
			$n       = (int) $row['n'];
			$found[] = $n . ' ' . ( 'post' === $row['post_type'] ? ( 1 === $n ? 'post' : 'posts' ) : ( 1 === $n ? 'page' : 'pages' ) );
		}
		if ( array() === $found ) {
			return null;
		}

		return 'This site already has content (' . implode( ', ', $found ) . '). Deploying an app keeps it, and changes how WordPress serves it:'
			. ' comments close, author archives go away, permalinks become /%postname%/, and an app with a home page takes over the front page.'
			. ' Try the app on a copy of this site first.';
	}

	/** Core accepts application passwords over HTTPS, or on a site whose environment type is `local`. */
	public static function passwords(): bool {
		return function_exists( 'wp_is_application_passwords_available' ) && wp_is_application_passwords_available();
	}
}

// phpcs:ignore Generic.Files.OneObjectStructurePerFile.MultipleFound -- Keep the existing autoload and declaration layout.
final class LockBusy extends \RuntimeException {
}
