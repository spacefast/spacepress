<?php

declare(strict_types=1);

namespace SpacePress\Wp;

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
 * - Hard safety guards for Atomic's `X-Accel-Redirect` 5-header limit and 18-extension client-URL rewrite.
 */
final class NginxStatic {

	public const OWNERSHIP_MARKER = '.spacepress-managed';
	public const MARKER_CONTENTS  = "spacepress-nginx-v1\n";

	/**
	 * Exact 18 file extensions rewritten by Atomic/WP Cloud Nginx to 10-year public cache + `ACAO: *`
	 * based on the CLIENT URL extension (even across `X-Accel-Redirect`).
	 */
	public const PROVIDER_ASSET_EXTENSIONS = array(
		'avif',
		'css',
		'eot',
		'gif',
		'jpeg',
		'jpg',
		'js',
		'mp3',
		'mp4',
		'otf',
		'pdf',
		'png',
		'svg',
		'ttf',
		'webm',
		'webp',
		'woff',
		'woff2',
	);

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

	/** Whether this site is eligible to expose public static files via the Nginx uploads mirror. */
	public static function allowsPublicMirror( ?Plugin $plugin = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		if ( Runtime::inspecting() ) {
			return false;
		}
		if ( class_exists( Preview::class, false ) && Preview::on() ) {
			return false;
		}
		// Never materialize restricted / private / coming-soon sites into publicly served uploads.
		if ( (int) get_option( 'blog_public', 1 ) < 0 || get_option( 'wpcom_public_coming_soon' ) || get_option( 'wpcom_coming_soon' ) ) {
			return false;
		}
		$privacy = defined( 'AT_PRIVACY_MODEL' ) ? strtolower( (string) AT_PRIVACY_MODEL ) : strtolower( (string) ( getenv( 'AT_PRIVACY_MODEL' ) ?: '' ) );
		if ( '' !== $privacy && 'public' !== $privacy ) {
			return false;
		}
		$env_enabled = ( defined( 'SP_NGINX_STATIC_MIRROR' ) && SP_NGINX_STATIC_MIRROR )
			|| in_array( strtolower( (string) ( getenv( 'SP_NGINX_STATIC_MIRROR' ) ?: '' ) ), array( '1', 'true', 'yes' ), true );
		$enabled     = function_exists( 'apply_filters' )
			? (bool) apply_filters( 'sp_nginx_static_mirror', $env_enabled, $plugin )
			: $env_enabled;
		return $enabled;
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
	 * Unwrap a rewritten Atomic Nginx miss (`/wp-content/uploads/c/...`) back to its canonical
	 * SpacePress app path when `static_file_404=wordpress` falls back to PHP.
	 *
	 * Handles:
	 * - `/wp-content/uploads/c/index.html` -> `/`
	 * - `/wp-content/uploads/c/about/index.html` -> `/about/`
	 * - `/wp-content/uploads/c/about.html` -> `/about`
	 * - `/wp-content/uploads/c/blog/post` -> `/blog/post`
	 */
	public static function unwrapRewrittenPath( string $path ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$prefix = '/wp-content/uploads/c';
		if ( $path !== $prefix && ! str_starts_with( $path, $prefix . '/' ) ) {
			return null;
		}
		$rest = substr( $path, strlen( $prefix ) );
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

	/**
	 * Whether Atomic/WP Cloud Nginx `X-Accel-Redirect` is safe for this response:
	 * - Never for HTML, XML, or SVG documents (Nginx drops CSP, X-Content-Type-Options, X-Robots-Tag, ETag).
	 * - Never for private responses on any of the 18 provider asset extensions (Nginx rewrites client-URL
	 *   matches to 10-year `max-age=315360000` + `ACAO: *` even across `X-Accel-Redirect`).
	 */
	public static function canUseXAccel( string $clientPath, string $contentType, bool $isPublic ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		$mime = strtolower( trim( explode( ';', $contentType, 2 )[0] ) );
		if ( 'text/html' === $mime || 'application/xml' === $mime || 'text/xml' === $mime || str_ends_with( $mime, '+xml' ) ) {
			return false;
		}
		if ( ! $isPublic ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
			$ext = strtolower( pathinfo( (string) ( parse_url( $clientPath, PHP_URL_PATH ) ?? '' ), PATHINFO_EXTENSION ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
			if ( '' !== $ext && in_array( $ext, self::PROVIDER_ASSET_EXTENSIONS, true ) ) {
				return false;
			}
		}
		return true;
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
		return false !== @file_put_contents( $dir . '/' . self::OWNERSHIP_MARKER, self::MARKER_CONTENTS );
	}

	/** Strict build identifier: letters, digits, hyphens, underscores only (never `.` or `..`). */
	public static function isValidBuildId( string $build ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		return preg_match( '/\A[a-zA-Z0-9_-]{1,128}\z/D', $build ) === 1;
	}

	/**
	 * Mirror a single public static HTML page into `<mirrorRoot>/v/<build>/<path>/index.html`
	 * (plus `.html.gz` for Nginx `gzip_static on`), using atomic temp-file + `rename(2)`.
	 */
	public static function writePage( Plugin $plugin, string $build, string $urlPath, string $html ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		if ( ! self::allowsPublicMirror( $plugin ) || ! self::isValidBuildId( $build ) ) {
			return false;
		}
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return false;
		}
		$v_root = $root . '/v';
		if ( ! self::ensureOwnedDir( $v_root ) ) {
			return false;
		}
		$v_real = realpath( $v_root );
		if ( false === $v_real ) {
			return false;
		}
		$trimmed = trim( $urlPath, '/' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
		$rel     = '' === $trimmed ? 'index.html' : $trimmed . '/index.html';
		if ( ! self::isSafeRelativePath( $rel ) ) {
			return false;
		}
		$target = $v_real . '/' . $build . '/' . $rel;
		$dir    = dirname( $target );
		if ( ! is_dir( $dir ) && ! @mkdir( $dir, 0755, true ) && ! is_dir( $dir ) ) {
			return false;
		}
		$dir_real = realpath( $dir );
		if ( false === $dir_real || ! str_starts_with( $dir_real . DIRECTORY_SEPARATOR, $v_real . DIRECTORY_SEPARATOR . $build . DIRECTORY_SEPARATOR ) ) {
			return false;
		}
		$tmp = $dir_real . '/' . basename( $target ) . '.tmp-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
		if ( @file_put_contents( $tmp, $html ) === false || ! @rename( $tmp, $dir_real . '/' . basename( $target ) ) ) {
			@unlink( $tmp );
			return false;
		}
		if ( function_exists( 'gzencode' ) && strlen( $html ) >= 512 ) {
			$gz = @gzencode( $html, 6 );
			if ( is_string( $gz ) && strlen( $gz ) < strlen( $html ) ) {
				$tmp_gz = $dir_real . '/' . basename( $target ) . '.gz.tmp-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
				if ( @file_put_contents( $tmp_gz, $gz ) === false || ! @rename( $tmp_gz, $dir_real . '/' . basename( $target ) . '.gz' ) ) {
					@unlink( $tmp_gz );
				}
			}
		}
		return true;
	}

	/**
	 * Atomically point `<mirrorRoot>/c` at `v/<build>` using a relative symlink + single `rename(2)`.
	 */
	public static function activateBuild( string $build ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( ! self::isValidBuildId( $build ) || null === $root ) {
			return false;
		}
		$v_root = $root . '/v';
		if ( ! is_file( $v_root . '/' . self::OWNERSHIP_MARKER ) ) {
			return false;
		}
		$v_real     = realpath( $v_root );
		$build_real = realpath( $v_root . '/' . $build );
		if ( false === $v_real || false === $build_real || ! is_dir( $build_real )
			|| ! str_starts_with( $build_real . DIRECTORY_SEPARATOR, $v_real . DIRECTORY_SEPARATOR ) ) {
			return false;
		}
		$c = $root . '/c';
		// Never overwrite a non-symlink foreign directory at uploads/c.
		if ( file_exists( $c ) && ! is_link( $c ) ) {
			return false;
		}
		$tmp = $root . '/.c-tmp-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
		if ( ! @symlink( 'v/' . $build, $tmp ) ) {
			return false;
		}
		if ( ! @rename( $tmp, $c ) ) {
			@unlink( $tmp );
			return false;
		}
		return true;
	}

	/**
	 * Atomic single-unlink kill-switch: immediately revokes live Nginx static HTML delivery by
	 * unlinking `<mirrorRoot>/c` (e.g. when a site transitions to private or coming-soon).
	 */
	public static function revoke(): bool {
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return false;
		}
		$c = $root . '/c';
		if ( is_link( $c ) ) {
			return @unlink( $c );
		}
		return true;
	}

	/**
	 * Mirror immutable content-hashed SpacePress assets (`sp/app/assets/*`, `sp/app/client/*`)
	 * into `<mirrorRoot>/a/sp/` so Atomic Nginx serves them directly with 10-year immutable cache.
	 */
	public static function publishAssetPool( Plugin $plugin ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		if ( ! self::allowsPublicMirror( $plugin ) ) {
			return 0;
		}
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return 0;
		}
		$a_dir  = $root . '/a';
		$sp_dir = $a_dir . '/sp';
		if ( ! self::ensureOwnedDir( $a_dir ) || ! self::ensureOwnedDir( $sp_dir ) ) {
			return 0;
		}
		$count = 0;
		foreach ( array( 'assets' => 'sp/app/assets', 'client' => 'sp/app/client' ) as $bucket => $rel_src ) {
			$src_dir = $plugin->dir . '/' . $rel_src;
			if ( ! is_dir( $src_dir ) ) {
				continue;
			}
			$dst_dir = $sp_dir . '/' . $bucket;
			if ( ! is_dir( $dst_dir ) && ! @mkdir( $dst_dir, 0755, true ) && ! is_dir( $dst_dir ) ) {
				continue;
			}
			foreach ( @scandir( $src_dir ) ?: array() as $entry ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found
				if ( '.' === $entry || '..' === $entry || ! self::isSafeRelativePath( $entry ) ) {
					continue;
				}
				$from = $src_dir . '/' . $entry;
				$to   = $dst_dir . '/' . $entry;
				if ( ! is_file( $from ) || is_file( $to ) ) {
					continue;
				}
				if ( @link( $from, $to ) || @copy( $from, $to ) ) {
					++$count;
				}
			}
		}
		return $count;
	}

	/** Whether a live `<mirrorRoot>/c` static symlink currently exists on disk. */
	public static function hasActiveMirror(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		return null !== $root && is_link( $root . '/c' );
	}

	/** Remove invalidated static HTML mirrors on `sp_purge_urls`. */
	public static function purgePaths( array $paths ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$root = self::mirrorRoot();
		if ( null === $root ) {
			return;
		}
		$c = $root . '/c';
		if ( ! is_link( $c ) ) {
			return;
		}
		if ( in_array( '/*', $paths, true ) ) {
			self::revoke();
			return;
		}
		$v_root = $root . '/v';
		if ( ! is_file( $v_root . '/' . self::OWNERSHIP_MARKER ) ) {
			return;
		}
		$v_real     = realpath( $v_root );
		$target_dir = realpath( $c );
		if ( false === $v_real || false === $target_dir || ! is_dir( $target_dir )
			|| ! str_starts_with( $target_dir . DIRECTORY_SEPARATOR, $v_real . DIRECTORY_SEPARATOR ) ) {
			return;
		}
		$base = function_exists( 'home_url' )
			? rtrim( (string) ( parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '' ), '/' )
			: '';
		foreach ( $paths as $path ) {
			if ( ! is_string( $path ) || str_contains( $path, '?' ) ) {
				continue;
			}
			if ( '' !== $base && ( $path === $base || str_starts_with( $path, $base . '/' ) ) ) {
				$path = substr( $path, strlen( $base ) ) ?: '/';
			}
			$trimmed = trim( $path, '/' );
			$rel     = '' === $trimmed ? 'index.html' : $trimmed . '/index.html';
			if ( ! self::isSafeRelativePath( $rel ) ) {
				continue;
			}
			$file = $target_dir . '/' . $rel;
			if ( is_file( $file ) ) {
				@unlink( $file );
			}
			if ( is_file( $file . '.gz' ) ) {
				@unlink( $file . '.gz' );
			}
		}
	}
}
