<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Loader\Loader;
use SpacePress\Loader\Store;
use SpacePress\Preview;
use SpacePress\Render\RoutePlan;

/**
 * Native Atomic / WP Cloud Nginx static serving support.
 *
 * Implements the live-verified Atomic / WP Cloud Nginx serving model:
 * - Content-hashed immutable assets mirrored under `<uploads>/a/sp/` (matching WP Cloud's
 *   18 provider asset extensions for automatic 10-year `max-age=315360000` + `ACAO: *` + zero PHP).
 * - Versioned public HTML pages mirrored under `<uploads>/v/<build>/<path>/index.html` with
 *   relative symlink `<uploads>/c -> v/<build>` flipped in one atomic `rename(2)` syscall.
 * - Ownership safety marker (`.spacepress-managed`) so foreign directories are never adopted or deleted.
 * - Single-unlink kill-switch (`revoke()`) when a site becomes private, coming-soon, or restricted.
 * - Rewritten-miss fallback (`unwrapRewrittenPath()`) when `static_file_404=wordpress` sends a
 *   missing `/wp-content/uploads/c/...` rewrite target back to PHP.
 * Atomic forbids X-Accel-Redirect. Only public files served directly by Nginx bypass PHP.
 */
final class NginxStatic {

	public const OWNERSHIP_MARKER = '.spacepress-managed';
	public const MARKER_CONTENTS  = "spacepress-nginx-v1\n";
	public const LOCK_FILE        = '.spacepress-lock';
	public const FENCE_FILE       = '.spacepress-fence';

	/** Extensions that must never be materialized into web-served static trees. */
	private const REFUSED_EXTENSIONS = array(
		'php',
		'phtml',
		'phar',
		'php3',
		'php4',
		'php5',
		'php7',
		'php8',
		'phps',
		'htaccess',
		'htpasswd',
		'ini',
		'user.ini',
	);

	/**
	 * Wire immediate revocation hooks so flipping a site private or coming-soon revokes the live
	 * Nginx symlink immediately and bumps the publication fence against any in-flight build.
	 * Registers callbacks only; adds zero SQL queries to frontend requests.
	 */
	public static function register(): void {
		if ( ! function_exists( 'add_action' ) ) {
			return;
		}
		foreach (
			array(
				'update_option_blog_public',
				'update_option_wpcom_public_coming_soon',
				'add_option_wpcom_public_coming_soon',
				'update_option_wpcom_coming_soon',
				'add_option_wpcom_coming_soon',
			) as $hook
		) {
			add_action( $hook, array( self::class, 'onVisibilityChange' ), 10, 0 );
		}
	}

	/** Option hook callback: revoke immediately whenever the site is no longer publicly mirrorable. */
	public static function onVisibilityChange(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return;
		}
		$has_mirror = is_link( $root . '/c' ) || is_file( $root . '/v/' . self::OWNERSHIP_MARKER );
		if ( $has_mirror && ! self::allowsPublicMirror() ) {
			self::revoke();
		}
	}

	/** Whether this site is eligible to expose public static files via the Nginx uploads mirror. */
	public static function allowsPublicMirror( ?Plugin $plugin = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		return self::mirrorEnabled( $plugin ) && self::allowsPath( '/' );
	}

	private static function allowsPath( string $path ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		return ! function_exists( 'apply_filters' ) || apply_filters( 'sp_prebuilt_serve', true, $path );
	}

	private static function mirrorEnabled( ?Plugin $plugin ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$env_raw     = getenv( 'SP_NGINX_STATIC_MIRROR' );
		$env_enabled = ( defined( 'SP_NGINX_STATIC_MIRROR' ) && SP_NGINX_STATIC_MIRROR )
			|| in_array( strtolower( is_string( $env_raw ) ? $env_raw : '' ), array( '1', 'true', 'yes' ), true );
		$enabled     = function_exists( 'apply_filters' )
			? (bool) apply_filters( 'sp_nginx_static_mirror', $env_enabled, $plugin )
			: $env_enabled;
		if ( ! $enabled ) {
			return false;
		}
		if ( Runtime::inspecting() ) {
			return false;
		}
		if ( class_exists( Preview::class, false ) && Preview::on() ) {
			return false;
		}
		// The web server would answer without the app's own request rules.
		if ( array() !== ( ( $plugin ?? Plugin::instance() )?->schema->requests() ?? array() ) ) {
			return false;
		}
		// Never materialize restricted / private / coming-soon sites into publicly served uploads.
		if ( ! RoutePlan::sitePublic() ) {
			return false;
		}
		$privacy_env = getenv( 'AT_PRIVACY_MODEL' );
		$privacy     = defined( 'AT_PRIVACY_MODEL' ) ? strtolower( (string) AT_PRIVACY_MODEL ) : strtolower( is_string( $privacy_env ) ? $privacy_env : '' );
		return '' === $privacy || 'public' === $privacy;
	}

	/**
	 * Read visibility options directly from `$wpdb` (bypassing PHP's in-process `alloptions`
	 * cache) so a long-running background build sees a concurrent private/coming-soon toggle
	 * made by another request even on the very first build before `v/` exists.
	 */
	private static function isPublicInDatabase(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		global $wpdb;
		if ( ! isset( $wpdb ) || ! is_object( $wpdb ) || ! isset( $wpdb->options ) || ! method_exists( $wpdb, 'get_results' ) ) {
			return RoutePlan::sitePublic();
		}
		$rows = $wpdb->get_results(
			"SELECT option_name, option_value FROM {$wpdb->options} WHERE option_name IN ('blog_public', 'wpcom_public_coming_soon', 'wpcom_coming_soon')",
			ARRAY_A
		);
		if ( ! is_array( $rows ) ) {
			return false;
		}
		foreach ( $rows as $row ) {
			$name  = (string) ( $row['option_name'] ?? '' );
			$value = $row['option_value'] ?? '';
			if ( 'blog_public' === $name && (int) $value < 0 ) {
				return false;
			}
			if ( ( 'wpcom_public_coming_soon' === $name || 'wpcom_coming_soon' === $name ) && ! empty( $value ) ) {
				return false;
			}
		}
		return true;
	}

	/** Base directory for the `{a/sp, v/<build>, c}` mirror (defaults to `wp-content/uploads`). */
	public static function mirrorRoot(): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$override = function_exists( 'apply_filters' ) ? apply_filters( 'sp_nginx_static_dir', null ) : null;
		if ( is_string( $override ) && '' !== $override ) {
			return rtrim( $override, '/\\' );
		}
		if ( function_exists( 'wp_get_upload_dir' ) ) {
			$uploads = wp_get_upload_dir();
			$base    = $uploads['basedir'] ?? '';
			if ( is_string( $base ) && '' !== $base ) {
				return rtrim( $base, '/\\' );
			}
		}
		return defined( 'WP_CONTENT_DIR' ) ? rtrim( (string) WP_CONTENT_DIR, '/\\' ) . '/uploads' : null;
	}

	/**
	 * Unwrap a rewritten Atomic Nginx miss (`/wp-content/uploads/c/...` or Spacefast's isolated
	 * `/wp-content/uploads/sp/c/...`) back to its canonical SpacePress app path when
	 * `static_file_404=wordpress` falls back to PHP.
	 *
	 * Handles:
	 * - `/wp-content/uploads/c/index.html` -> `/`
	 * - `/wp-content/uploads/sp/c/index.html` -> `/`
	 * - `/wp-content/uploads/c/about/index.html` -> `/about/`
	 * - `/wp-content/uploads/c/about.html` -> `/about`
	 * - `/wp-content/uploads/c/blog/post` -> `/blog/post`
	 */
	public static function unwrapRewrittenPath( string $path ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$rest = null;
		foreach ( array( '/wp-content/uploads/sp/c', '/wp-content/uploads/c' ) as $prefix ) {
			if ( $path === $prefix || str_starts_with( $path, $prefix . '/' ) ) {
				$rest = substr( $path, strlen( $prefix ) );
				break;
			}
		}
		if ( null === $rest ) {
			return null;
		}
		if ( '' === $rest || '/' === $rest || '/index.html' === $rest ) {
			return '/';
		}
		if ( str_ends_with( $rest, '/index.html' ) ) {
			return substr( $rest, 0, -strlen( 'index.html' ) );
		}
		if ( str_ends_with( $rest, '.html' ) ) {
			$stem = substr( $rest, 0, -5 );
			return '' === $stem ? '/' : $stem;
		}
		return $rest;
	}

	/** Whether a relative path is safe to materialize into the web-served static mirror. */
	public static function isSafeRelativePath( string $rel ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$rel = ltrim( $rel, '/' );
		if ( '' === $rel || str_contains( $rel, "\0" ) || str_contains( $rel, '\\' ) ) {
			return false;
		}
		foreach ( explode( '/', $rel ) as $segment ) {
			if ( '' === $segment || '.' === $segment || '..' === $segment ) {
				return false;
			}
			if ( str_starts_with( $segment, '.' ) && '.well-known' !== $segment ) {
				return false;
			}
		}
		$ext = strtolower( pathinfo( $rel, PATHINFO_EXTENSION ) );
		return ! in_array( $ext, self::REFUSED_EXTENSIONS, true );
	}

	/**
	 * Ensure `<dir>` either does not exist yet or carries our ownership marker so we never adopt,
	 * overwrite, or delete a foreign plugin's directory inside `wp-content/uploads/`.
	 */
	private static function ensureOwnedDir( string $dir ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		if ( is_link( $dir ) ) {
			return false;
		}
		if ( is_dir( $dir ) ) {
			return is_file( $dir . '/' . self::OWNERSHIP_MARKER );
		}
		if ( ! @mkdir( $dir, 0755, true ) && ! is_dir( $dir ) ) {
			return false;
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Best-effort marker write on host storage.
		return false !== @file_put_contents( $dir . '/' . self::OWNERSHIP_MARKER, self::MARKER_CONTENTS );
	}

	/** Strict build identifier: letters, digits, hyphens, underscores only (never `.` or `..`). */
	public static function isValidBuildId( string $build ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		return preg_match( '/\A[a-zA-Z0-9_-]{1,128}\z/D', $build ) === 1;
	}

	/**
	 * Mirror a single public static HTML page into `<mirrorRoot>/v/<build>/<path>/index.html`.
	 * Link the private prebuild when available. The four-argument API also accepts standalone HTML.
	 */
	public static function writePage( Plugin $plugin, string $build, string $urlPath, string $html, ?string $prebuilt = null, ?int $expected_fence = null, ?float $started = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		if ( ! self::mirrorEnabled( $plugin ) || ! self::isValidBuildId( $build ) ) {
			return false;
		}
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return false;
		}
		// Apply the same URL gate as Prebuilt::serve(), including the site-wide root veto.
		$allowed = self::allowsPath( '/' ) && ( '/' === $urlPath || self::allowsPath( $urlPath ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		$v_root  = $root . '/v';
		if ( ( ! $allowed && ! is_dir( $v_root ) ) || ! self::ensureOwnedDir( $v_root ) ) {
			return false;
		}
		$v_real = realpath( $v_root );
		if ( false === $v_real ) {
			return false;
		}
		$rel = self::pageRel( $urlPath ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		if ( ! self::isSafeRelativePath( $rel ) ) {
			return false;
		}
		$target = $v_real . '/' . $build . '/' . $rel;
		$dir    = dirname( $target );
		if ( ! is_dir( $dir ) && ( ! $allowed || ( ! @mkdir( $dir, 0755, true ) && ! is_dir( $dir ) ) ) ) {
			return false;
		}
		$dir_real = realpath( $dir );
		if ( false === $dir_real || ! str_starts_with( $dir_real . DIRECTORY_SEPARATOR, $v_real . DIRECTORY_SEPARATOR . $build . DIRECTORY_SEPARATOR ) ) {
			return false;
		}
		$target = $dir_real . '/index.html';
		$path   = $urlPath; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		return self::withLock(
			$v_real,
			static function () use ( $v_real, $expected_fence, $prebuilt, $target, $html, $allowed, $path, $started ): bool {
				if ( null !== $started && ! \SpacePress\Render\Prebuilt::current( $path, $started ) ) {
					return false;
				}
				if ( ( null !== $expected_fence && self::readFence( $v_real ) !== $expected_fence ) || ! self::isPublicInDatabase() ) {
					return false;
				}
				if ( ! $allowed ) {
					@unlink( $target . '.gz' );
					@unlink( $target );
					return false;
				}
				return self::publishPage( $target, $html, $prebuilt );
			}
		);
	}

	/** Publish both representations under the same lock as activation and revocation. */
	private static function publishPage( string $target, string $html, ?string $prebuilt ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$tmp = $target . '.tmp-' . bin2hex( random_bytes( 16 ) );
		if ( null !== $prebuilt ) {
			// Pin and verify the inode in private storage. A competing render may already have
			// replaced our path. Never expose its bytes or overwrite its matching gzip with ours.
			clearstatcache( true, $prebuilt );
			$pin = $prebuilt . '.tmp-' . bin2hex( random_bytes( 16 ) );
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Invalidation can remove the file at any time.
			$ready = function_exists( 'link' ) && ! is_link( $prebuilt ) && is_file( $prebuilt ) && @link( $prebuilt, $pin );
			if ( $ready ) {
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A concurrent purge may remove the pin.
				$verified = ! is_link( $pin ) && is_file( $pin ) && hash( 'sha256', $html ) === @hash_file( 'sha256', $pin );
				if ( ! $verified && ! is_link( $pin ) && is_file( $pin ) && ! is_link( $target ) && is_file( $target ) ) {
					$source = stat( $pin );
					$live   = stat( $target );
					if ( $source && $live && $source['dev'] === $live['dev'] && $source['ino'] === $live['ino'] ) {
						@unlink( $pin );
						return false;
					}
				}
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Cross-device links leave serving to WordPress.
				$ready = $verified && @link( $pin, $tmp );
				@unlink( $pin );
			}
		} else {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Storage can be read-only.
			$ready = @file_put_contents( $tmp, $html ) === strlen( $html );
		}
		$gz_target = $target . '.gz';
		// Remove the old encoding first so a reader can never get it with the new HTML.
		if ( is_file( $gz_target ) && ! @unlink( $gz_target ) ) {
			$ready = false;
		}
		if ( ! $ready || ! @rename( $tmp, $target ) ) {
			@unlink( $tmp );
			@unlink( $target );
			return false;
		}
		// POSIX rename is a no-op if both names already refer to the same inode.
		if ( is_file( $tmp ) ) {
			@unlink( $tmp );
		}
		if ( function_exists( 'gzencode' ) && strlen( $html ) >= 512 ) {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Optional pre-compressed gzip sibling.
			$gz = @gzencode( $html, 6 );
			if ( is_string( $gz ) && strlen( $gz ) < strlen( $html ) ) {
				$tmp_gz = $gz_target . '.tmp-' . bin2hex( random_bytes( 16 ) );
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Serve plain HTML if compression cannot be stored.
				if ( @file_put_contents( $tmp_gz, $gz ) !== strlen( $gz ) || ! @rename( $tmp_gz, $gz_target ) ) {
					@unlink( $tmp_gz );
				}
			}
		}
		return true;
	}

	/**
	 * Monotonic revocation fence token stored in `<mirrorRoot>/v/.spacepress-fence`.
	 * Captured before a build starts and verified under `LOCK_EX` inside `activateBuild()` so a
	 * concurrent `revoke()` (e.g. site toggled private) can never be undone by an in-flight build.
	 */
	public static function fenceToken(): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return 0;
		}
		return self::readFence( $root . '/v' );
	}

	private static function readFence( string $v_root ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$path = $v_root . '/' . self::FENCE_FILE;
		if ( ! is_file( $path ) ) {
			return 0;
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing or unreadable fence defaults to 0.
		$raw = @file_get_contents( $path );
		return is_string( $raw ) && is_numeric( trim( $raw ) ) ? (int) trim( $raw ) : 0;
	}

	private static function bumpFence( string $v_root ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$next = self::readFence( $v_root ) + 1;
		$path = $v_root . '/' . self::FENCE_FILE;
		$tmp  = $path . '.tmp-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Atomic fence update under LOCK_EX.
		if ( @file_put_contents( $tmp, (string) $next . "\n" ) !== false && @rename( $tmp, $path ) ) {
			return $next;
		}
		@unlink( $tmp );
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Fallback fence write when atomic rename fails.
		@file_put_contents( $path, (string) $next . "\n" );
		return $next;
	}

	/**
	 * Execute `$callback` while holding an exclusive `flock(LOCK_EX)` on `<v_root>/.spacepress-lock`.
	 * Fails closed (returns `false`) if the lock file cannot be opened or locked.
	 *
	 * @template T
	 * @param callable(): T $callback
	 * @return T|false
	 */
	public static function withLock( string $v_root, callable $callback ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Lock file open fails closed on read-only storage.
		$handle = @fopen( $v_root . '/' . self::LOCK_FILE, 'c+b' );
		if ( false === $handle ) {
			return false;
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Exclusive lock fails closed if unavailable.
		if ( ! @flock( $handle, LOCK_EX ) ) {
			fclose( $handle );
			return false;
		}
		try {
			return $callback();
		} finally {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Best-effort unlock before close.
			@flock( $handle, LOCK_UN );
			fclose( $handle );
		}
	}

	/**
	 * Atomically point `<mirrorRoot>/c` at `v/<build>` using a relative symlink + single `rename(2)`,
	 * synchronized with `revoke()` via `flock(LOCK_EX)` and `.spacepress-fence`.
	 *
	 * When `$expected_fence` is supplied, activation is refused if a concurrent `revoke()` bumped the
	 * fence since the build began. When `$plugin` is supplied, public-mirror eligibility is re-checked
	 * under the lock right before flipping the symlink.
	 */
	public static function activateBuild( string $build, ?int $expected_fence = null, ?Plugin $plugin = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( ! self::isValidBuildId( $build ) || null === $root ) {
			return false;
		}
		$v_real     = self::ownedVRoot( $root );
		$build_real = null === $v_real ? null : self::ownedBuild( $v_real, $build );
		if ( null === $build_real ) {
			return false;
		}
		$activated = self::withLock(
			$v_real,
			static function () use ( $root, $v_real, $build, $expected_fence, $plugin ): bool {
				if ( null !== $expected_fence && self::readFence( $v_real ) !== $expected_fence ) {
					return false;
				}
				if ( ! self::isPublicInDatabase() ) {
					return false;
				}
				if ( null !== $plugin && ! self::allowsPublicMirror( $plugin ) ) {
					return false;
				}
				$c = $root . '/c';
				// Never overwrite a non-symlink or foreign symlink at uploads/c.
				if ( is_link( $c ) ) {
					$existing = readlink( $c );
					if ( ! is_string( $existing ) || ! str_starts_with( $existing, 'v/' ) ) {
						return false;
					}
				} elseif ( file_exists( $c ) ) {
					return false;
				}
				$tmp = $root . '/.c-tmp-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Symlink creation may be restricted by host filesystem.
				if ( ! function_exists( 'symlink' ) || ! @symlink( 'v/' . $build, $tmp ) ) {
					return false;
				}
				if ( ! @rename( $tmp, $c ) ) {
					@unlink( $tmp );
					return false;
				}
				self::sweepOldBuilds( $v_real, $build, $c );
				return true;
			}
		);
		return true === $activated;
	}

	/**
	 * Remove a specific `<mirrorRoot>/v/<build>` directory under `LOCK_EX` (used by `Prebuilt::forget()`
	 * so subsequent single-path `stale()` runs can never re-activate stale pre-`forget()` HTML files).
	 * Without a name, every build's.
	 */
	public static function purgeBuild( ?string $build = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( ( null !== $build && ! self::isValidBuildId( $build ) ) || null === $root ) {
			return;
		}
		$v_real = self::ownedVRoot( $root );
		if ( null === $v_real ) {
			return;
		}
		self::withLock(
			$v_real,
			static function () use ( $v_real, $build ): void {
				foreach ( self::buildDirectories( $v_real ) as $entry => $dir ) {
					if ( null === $build || (string) $entry === $build ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Name the entry first.
						self::removeTree( $dir );
					}
				}
			}
		);
	}

	/**
	 * Atomic single-unlink kill-switch: immediately revokes live Nginx static HTML delivery by
	 * incrementing `.spacepress-fence` and unlinking `<mirrorRoot>/c` under `LOCK_EX` so no
	 * concurrent `activateBuild()` can re-publish a stale build afterward.
	 */
	public static function revoke(): bool {
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return false;
		}
		$c        = $root . '/c';
		$unlink_c = static function () use ( $c ): bool {
			if ( is_link( $c ) ) {
				$existing = readlink( $c );
				if ( ! is_string( $existing ) || ! str_starts_with( $existing, 'v/' ) ) {
					return false;
				}
				return @unlink( $c );
			}
			return true;
		};
		$v_real   = self::ownedVRoot( $root );
		if ( null !== $v_real ) {
			return true === self::withLock(
				$v_real,
				static function () use ( $v_real, $unlink_c ): bool {
					self::bumpFence( $v_real );
					return $unlink_c();
				}
			);
		}
		return $unlink_c();
	}

	/** Remove superseded `<mirrorRoot>/v/<old-build>` directories while holding `LOCK_EX`. */
	private static function sweepOldBuilds( string $v_real, string $keep_build, string $c_link ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$live_target = is_link( $c_link ) ? readlink( $c_link ) : false;
		$live_build  = is_string( $live_target ) && str_starts_with( $live_target, 'v/' ) ? substr( $live_target, 2 ) : '';
		foreach ( self::buildDirectories( $v_real ) as $entry => $dir ) {
			if ( (string) $entry !== $keep_build && (string) $entry !== $live_build ) {
				self::removeTree( $dir );
			}
		}
	}

	/** Owned builds only, including the one still being rendered before activation. */
	private static function buildDirectories( string $v_real ): \Generator { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$scanned = @scandir( $v_real );
		foreach ( is_array( $scanned ) ? $scanned : array() as $entry ) {
			$dir = $v_real . '/' . $entry;
			if ( self::isValidBuildId( $entry ) && ! is_link( $dir ) && is_dir( $dir ) ) {
				yield $entry => $dir;
			}
		}
	}

	/** Deletes a directory and everything under it. @internal */
	public static function removeTree( string $dir ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $dir, \FilesystemIterator::SKIP_DOTS ), \RecursiveIteratorIterator::CHILD_FIRST ) as $f ) {
			$f->isDir() ? @rmdir( $f->getPathname() ) : @unlink( $f->getPathname() );
		}
		@rmdir( $dir );
	}

	/** The real path of `<root>/v` when SpacePress's ownership marker is in it, or null. */
	private static function ownedVRoot( string $root ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$v_root = $root . '/v';
		if ( ! is_file( $v_root . '/' . self::OWNERSHIP_MARKER ) ) {
			return null;
		}
		$v_real = realpath( $v_root );

		return false === $v_real ? null : $v_real;
	}

	/** The real path of build directory $build inside the owned `$v_real`, or null when it isn't one there. */
	private static function ownedBuild( string $v_real, string $build ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$build_real = realpath( $v_real . '/' . $build );

		return false === $build_real || ! is_dir( $build_real ) || ! str_starts_with( $build_real . DIRECTORY_SEPARATOR, $v_real . DIRECTORY_SEPARATOR ) ? null : $build_real;
	}

	/** The mirrored file of a URL path, relative to a build directory: `index.html` or `<path>/index.html`. */
	private static function pageRel( string $urlPath ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		$trimmed = trim( $urlPath, '/' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase

		return '' === $trimmed ? 'index.html' : $trimmed . '/index.html';
	}

	/**
	 * Prune stale mirrored HTML files inside `<mirrorRoot>/v/<build>` whose URL paths are no
	 * longer in `$listed` (e.g. when `staticParams` drops an item without changing `build_id()`).
	 *
	 * @param list<string> $listed
	 */
	public static function pruneBuild( string $build, array $listed ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( ! self::isValidBuildId( $build ) || null === $root ) {
			return;
		}
		$v_real     = self::ownedVRoot( $root );
		$build_real = null === $v_real ? null : self::ownedBuild( $v_real, $build );
		if ( null === $build_real ) {
			return;
		}
		$keep = array();
		foreach ( $listed as $path ) {
			$rel = self::pageRel( (string) $path );
			if ( self::isSafeRelativePath( $rel ) ) {
				$full                  = $build_real . '/' . $rel;
				$keep[ $full ]         = true;
				$keep[ $full . '.gz' ] = true;
			}
		}
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $build_real, \FilesystemIterator::SKIP_DOTS ) ) as $f ) {
			if ( $f->isFile() && ! isset( $keep[ $f->getPathname() ] ) ) {
				@unlink( $f->getPathname() );
			}
		}
	}

	/**
	 * Mirror immutable content-hashed SpacePress assets (`sp/app/assets/*`, `sp/app/client/*`)
	 * into `<mirrorRoot>/a/sp/` so Atomic Nginx serves them directly with 10-year immutable cache.
	 */
	public static function publishAssetPool( Plugin $plugin ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$loaded = class_exists( Loader::class, false ) ? Loader::loaded() : null;
		// A host supplying assetUrl owns publication, access checks and withdrawal.
		if ( ! empty( $loaded['hostAssets'] ) ) {
			return 0;
		}
		if ( ! self::allowsPublicMirror( $plugin ) ) {
			return 0;
		}
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return 0;
		}
		$inventory = null;
		if ( null !== $loaded && method_exists( Store::class, 'browser_assets' ) ) {
			$inventory = Store::browser_assets( $loaded['root'], $loaded['manifest'] );
		}
		$a_dir  = $root . '/a';
		$sp_dir = $a_dir . '/sp';
		if ( ! self::ensureOwnedDir( $a_dir ) || ! self::ensureOwnedDir( $sp_dir ) ) {
			return 0;
		}
		$count   = 0;
		$buckets = array(
			'assets' => 'sp/app/assets',
			'client' => 'sp/app/client',
		);
		foreach ( $buckets as $bucket => $rel_src ) {
			$src_dir = $plugin->dir . '/' . $rel_src;
			if ( is_link( $src_dir ) || ! is_dir( $src_dir ) ) {
				continue;
			}
			$dst_dir = $sp_dir . '/' . $bucket;
			if ( is_link( $dst_dir ) || ( ! is_dir( $dst_dir ) && ! @mkdir( $dst_dir, 0755, true ) && ! is_dir( $dst_dir ) ) ) {
				continue;
			}
			$scanned = @scandir( $src_dir );
			foreach ( is_array( $scanned ) ? $scanned : array() as $entry ) {
				if ( '.' === $entry || '..' === $entry || ! self::isSafeRelativePath( $entry ) ) {
					continue;
				}
				$from = $src_dir . '/' . $entry;
				$to   = $dst_dir . '/' . $entry;
				if ( is_link( $from ) || ! is_file( $from ) || is_link( $to ) || is_file( $to )
					|| array_intersect( explode( '.', strtolower( $entry ) ), self::REFUSED_EXTENSIONS ) ) {
					continue;
				}
				if ( null !== $inventory ) {
					$path = 'app/plugins/spacepress-app-' . $loaded['manifest']['name'] . "/$rel_src/$entry";
					if ( ! isset( $inventory[ $path ] ) || hash_file( 'sha256', $from ) !== $inventory[ $path ] ) {
						continue;
					}
				}
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Prefer hardlink, fall back to copy across mounts.
				if ( @link( $from, $to ) || @copy( $from, $to ) ) {
					++$count;
				}
			}
		}
		return $count;
	}

	/** Whether a live `<mirrorRoot>/c` static symlink currently exists on disk. */
	public static function hasActiveMirror(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		// Avoid calling wp_get_upload_dir() (which queries non-autoloaded upload_path /
		// upload_url_path options on cold requests) on single-site installs without a custom filter.
		if ( ! ( function_exists( 'has_filter' ) && has_filter( 'sp_nginx_static_dir' ) !== false )
			&& ! ( function_exists( 'is_multisite' ) && is_multisite() ) ) {
			if ( ! defined( 'WP_CONTENT_DIR' ) ) {
				return false;
			}
			$uploads = rtrim( (string) WP_CONTENT_DIR, '/\\' ) . '/uploads';
			return is_link( $uploads . '/c' ) || is_link( $uploads . '/sp/c' );
		}
		$root = self::mirrorRoot();
		return null !== $root && is_link( $root . '/c' );
	}

	/** Remove invalidated static HTML mirrors on `sp_purge_urls`. */
	public static function purgePaths( array $paths ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return;
		}
		if ( in_array( '/*', $paths, true ) ) {
			self::revoke();
			return;
		}
		$v_real = self::ownedVRoot( $root );
		if ( null === $v_real ) {
			return;
		}
		$base = function_exists( 'home_url' )
			? rtrim( (string) ( parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '' ), '/' )
			: '';
		// Run after any in-flight publication, including its gzip write.
		self::withLock(
			$v_real,
			static function () use ( $v_real, $base, $paths ): void {
				// A later batch can activate an already rendered page even if c is absent.
				foreach ( self::buildDirectories( $v_real ) as $dir ) {
					self::removePages( $dir, $base, $paths );
				}
			}
		);
	}

	private static function removePages( string $target_dir, string $base, array $paths ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		foreach ( $paths as $path ) {
			if ( ! is_string( $path ) || str_contains( $path, '?' ) ) {
				continue;
			}
			if ( '' !== $base && ( $path === $base || str_starts_with( $path, $base . '/' ) ) ) {
				$stripped = substr( $path, strlen( $base ) );
				$path     = '' !== $stripped ? $stripped : '/';
			}
			$rel = self::pageRel( $path );
			if ( ! self::isSafeRelativePath( $rel ) ) {
				continue;
			}
			$file = $target_dir . '/' . $rel;
			// A symlink in a nested page path must never redirect a purge outside this build.
			if ( realpath( dirname( $file ) ) !== dirname( $file ) ) {
				continue;
			}
			if ( is_file( $file ) ) {
				@unlink( $file );
			}
			if ( is_file( $file . '.gz' ) ) {
				@unlink( $file . '.gz' );
			}
		}
	}
}
